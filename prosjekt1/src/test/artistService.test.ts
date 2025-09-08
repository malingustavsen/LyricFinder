import { describe, it, expect, vi } from 'vitest';
import { searchArtist, getArtistsSongs } from '../services/artistService';

const sessionStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  store: {} as Record<string, string>,
};

sessionStorageMock.getItem.mockImplementation((key: string) => sessionStorageMock.store[key] || null);
sessionStorageMock.setItem.mockImplementation((key: string, value: string) => {
  sessionStorageMock.store[key] = value;
});
sessionStorageMock.removeItem.mockImplementation((key: string) => {
  delete sessionStorageMock.store[key];
});
sessionStorageMock.clear.mockImplementation(() => {
  sessionStorageMock.store = {};
});

Object.defineProperty(global, 'sessionStorage', {
  value: sessionStorageMock,
});

describe('searchArtist', () => {
  it('should fetch artists based on the query and return a unique list of artists', async () => {
    const mockResponse = {
      response: {
        hits: [
          {
            result: {
              primary_artist: { name: 'Artist One', id: 123 },
            },
          },
          {
            result: {
              primary_artist: { name: 'Artist Two', id: 456 },
            },
          },
        ],
      },
    };

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const artists = await searchArtist('Artist');
    expect(artists).toEqual([
      { id: 123, name: 'Artist One' },
      { id: 456, name: 'Artist Two' },
    ]);

    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('https://api.genius.com/search?q=Artist&access_token='));
  });

  it('should throw an error if the response is not ok', async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      json: async () => ({ meta: { message: 'Error' } }),
    });

    await expect(searchArtist('Artist')).rejects.toThrow('data.meta.message');
  });
});

describe('getArtistsSongs', () => {
  it('should load songs from sessionStorage if they exist', async () => {
    const mockSongs = [
      {
        title: 'Song One',
        primary_artist: { name: 'Artist One' },
        id: 1,
        url: '/songs/1',
        release_date_for_display: '2020-01-01',
        header_image_url: 'http://example.com/song1.jpg',
      },
      {
        title: 'Song Two',
        primary_artist: { name: 'Artist One' },
        id: 2,
        url: '/songs/2',
        release_date_for_display: '2021-01-01',
        header_image_url: 'http://example.com/song2.jpg',
      },
    ];

    sessionStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockSongs));

    const songs = await getArtistsSongs(123, 'pop');
    expect(songs).toEqual(mockSongs);
    expect(sessionStorage.getItem).toHaveBeenCalledWith('artist_songs_123-sortpop');
  });

  it('should fetch songs from API if not in sessionStorage', async () => {
    const mockResponse = {
      response: {
        songs: [
          {
            id: 1,
            title: 'Song One',
            primary_artist: { name: 'Artist One', id: 123 },
            url: '/songs/1',
            header_image_url: 'http://example.com/song1.jpg',
            release_date_for_display: '2020-01-01',
          },
          {
            id: 2,
            title: 'Song Two',
            primary_artist: { name: 'Artist One', id: 123 },
            url: '/songs/2',
            header_image_url: 'http://example.com/song2.jpg',
            release_date_for_display: '2021-01-01',
          },
        ],
      },
    };

    sessionStorageMock.getItem.mockReturnValueOnce(null);

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const songs = await getArtistsSongs(123, 'pop');

    expect(songs).toEqual([
      {
        title: 'Song One',
        artist: { id: 123, name: 'Artist One' },
        id: 1,
        url: '/songs/1',
        release_date: '2020-01-01',
        header_image: 'http://example.com/song1.jpg',
      },
      {
        title: 'Song Two',
        artist: { id: 123, name: 'Artist One' },
        id: 2,
        url: '/songs/2',
        release_date: '2021-01-01',
        header_image: 'http://example.com/song2.jpg',
      },
    ]);

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('https://api.genius.com/artists/123/songs?access_token='),
    );

    expect(sessionStorage.setItem).toHaveBeenCalledWith('artist_songs_123-sortpop', JSON.stringify(songs));
  });

  it('should throw an error if the API response is not ok', async () => {
    sessionStorageMock.getItem.mockReturnValueOnce(null);

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      json: async () => ({ meta: { message: 'Error' } }),
    });

    await expect(getArtistsSongs(123, 'pop')).rejects.toThrow('data.meta.message');
  });
});
