import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getLyrics } from '../services/lyricsService';
import { Artist } from '../services/artistService';

// Properly mock sessionStorage with vi.fn()
const sessionStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

// Replace global sessionStorage with the mock
Object.defineProperty(global, 'sessionStorage', {
  value: sessionStorageMock,
});

describe('Lyrics Service', () => {
  const mockArtist: Artist = { name: 'Eminem', id: 1 }; // Mock artist object

  beforeEach(() => {
    sessionStorageMock.getItem.mockClear();
    sessionStorageMock.setItem.mockClear();
  });

  it('should fetch lyrics from API if not in sessionStorage', async () => {
    const songTitle = 'Rap God';
    const apiResponse = { lyrics: 'Fetched Lyrics' };
    const storageKey = `lyrics_${mockArtist.name}_${songTitle}`; // Make sure this uses mockArtist.name

    // Mocking sessionStorage to return null (i.e., not found)
    sessionStorageMock.getItem.mockReturnValueOnce(null);

    // Mock fetch to resolve with API response
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => apiResponse,
    });

    const result = await getLyrics(songTitle, mockArtist);

    expect(result.lyrics).toBe('Fetched Lyrics');
    expect(sessionStorageMock.getItem).toHaveBeenCalledWith(storageKey);
    expect(sessionStorageMock.setItem).toHaveBeenCalledWith(storageKey, JSON.stringify(result));
    expect(global.fetch).toHaveBeenCalledWith(
      `https://api.lyrics.ovh/v1/${mockArtist.name.replace(/ /g, '%20')}/${songTitle.replace(/ /g, '%20')}`,
    );
  });
});
