import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  createUserInLocalStorage,
  fetchUsername,
  fetchNumberOfSearches,
  updateUserName,
  updateUserSearchCount,
  incrementUserSearchCount,
  addFavoriteSong,
  removeFavoriteSong,
  addFavoriteArtist,
  removeFavoriteArtist,
} from '../services/profileInformation';
import { Song } from '../services/lyricsService';
import { Artist } from '../services/artistService';

// Properly mock localStorage with vi.fn()
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

// Replace global localStorage with the mock
Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
});

describe('User Service', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
  });

  it('should create a user in localStorage if none exists', () => {
    localStorageMock.getItem.mockReturnValueOnce(null);

    createUserInLocalStorage();

    const expectedUser = {
      name: 'Username',
      numberOfSearches: 0,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    expect(localStorageMock.setItem).toHaveBeenCalledWith('user', JSON.stringify(expectedUser));
  });

  it('should fetch username from localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 10,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    const username = fetchUsername();

    expect(username).toBe('John Doe');
  });

  it('should throw an error if no user is found when fetching username', () => {
    localStorageMock.getItem.mockReturnValueOnce(null);

    expect(() => fetchUsername()).toThrow('No user or displayName found in localStorage');
  });

  it('should fetch the number of searches from localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 10,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    const numberOfSearches = fetchNumberOfSearches();

    expect(numberOfSearches).toBe(10);
  });

  it('should update the user name in localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 10,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    const newName = updateUserName('Jane Doe');

    expect(localStorageMock.setItem).toHaveBeenCalledWith('user', JSON.stringify({ ...mockUser, name: 'Jane Doe' }));
    expect(newName).toBe('Jane Doe');
  });

  it('should update the user search count in localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 5,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    updateUserSearchCount(10);

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'user',
      JSON.stringify({ ...mockUser, numberOfSearches: 10 }),
    );
  });

  it('should increment the user search count in localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 5,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    incrementUserSearchCount();

    expect(localStorageMock.setItem).toHaveBeenCalledWith('user', JSON.stringify({ ...mockUser, numberOfSearches: 6 }));
  });

  it('should add a favorite song to the user in localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 5,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    const mockSong: Song = {
      title: 'Song Title',
      artist: 'Artist Name',
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    addFavoriteSong(mockSong);

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'user',
      JSON.stringify({
        ...mockUser,
        favoriteSongs: [mockSong],
      }),
    );
  });

  it('should remove a favorite song from the user in localStorage', () => {
    const mockSong: Song = {
      title: 'Song Title',
      artist: 'Artist Name',
    };

    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 5,
      favoriteSongs: [mockSong],
      favoriteArtists: [],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    removeFavoriteSong(mockSong);

    expect(localStorageMock.setItem).toHaveBeenCalledWith('user', JSON.stringify({ ...mockUser, favoriteSongs: [] }));
  });

  it('should add a favorite artist to the user in localStorage', () => {
    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 5,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    const mockArtist: Artist = {
      id: 1,
      name: 'Artist Name',
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    addFavoriteArtist(mockArtist);

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'user',
      JSON.stringify({
        ...mockUser,
        favoriteArtists: [mockArtist],
      }),
    );
  });

  it('should remove a favorite artist from the user in localStorage', () => {
    const mockArtist: Artist = {
      id: 1,
      name: 'Artist Name',
    };

    const mockUser = {
      name: 'John Doe',
      numberOfSearches: 5,
      favoriteSongs: [],
      favoriteArtists: [mockArtist],
    };

    localStorageMock.getItem.mockReturnValueOnce(JSON.stringify(mockUser));

    removeFavoriteArtist(mockArtist);

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'user',
      JSON.stringify({
        ...mockUser,
        favoriteArtists: [],
      }),
    );
  });
});
