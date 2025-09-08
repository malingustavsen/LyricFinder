import { Artist } from './artistService';
import { Song } from './lyricsService';

interface User {
  name: string;
  numberOfSearches: number;
  favoriteSongs: Song[];
  favoriteArtists: Artist[];
}

const getUserFromLocalStorage = (): User | null => {
  const userData = localStorage.getItem('user');
  return userData ? JSON.parse(userData) : null;
};

const setUserToLocalStorage = (userData: User) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

const createUserInLocalStorage = () => {
  let user: User | null = getUserFromLocalStorage();

  if (!user) {
    user = {
      name: 'Username',
      numberOfSearches: 0,
      favoriteSongs: [],
      favoriteArtists: [],
    };

    setUserToLocalStorage(user);
    console.log('User created in localStorage');
  } else {
    console.log('User already exists in localStorage');
  }
};

const fetchUsername = (): string => {
  const user = getUserFromLocalStorage();
  if (user && user.name) {
    return user.name;
  }
  throw new Error('No user or displayName found in localStorage');
};

const fetchNumberOfSearches = (): number => {
  const user = getUserFromLocalStorage();
  if (user) {
    return user.numberOfSearches || 0;
  } else {
    throw new Error('No user data found');
  }
};

const updateUserName = (newName: string): string => {
  const user = getUserFromLocalStorage();
  if (user) {
    user.name = newName;
    setUserToLocalStorage(user);
    return newName;
  } else {
    throw new Error('No user data found');
  }
};

const updateUserSearchCount = (newSearchCount: number) => {
  const user = getUserFromLocalStorage();
  if (user) {
    user.numberOfSearches = newSearchCount;
    setUserToLocalStorage(user);
    console.log('User search count updated in localStorage');
  } else {
    throw new Error('No user data found');
  }
};

const incrementUserSearchCount = () => {
  const user = getUserFromLocalStorage();
  if (user) {
    user.numberOfSearches = (user.numberOfSearches || 0) + 1;
    setUserToLocalStorage(user);
    console.log(`User search count incremented to ${user.numberOfSearches}`);
  } else {
    console.log('No user data found in localStorage');
  }
};

const addFavoriteSong = (song: Song) => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteSongs || [];

    const isAlreadyFavorite = checkFavoriteSong(song);

    if (!isAlreadyFavorite) {
      user.favoriteSongs = [...existingFavorites, song];
      setUserToLocalStorage(user);
      console.log(`Song "${song.title}" by ${song.artist} added to favorites.`);
    } else {
      console.log(`Song "${song.title}" by ${song.artist} is already in the favorites.`);
    }
  } else {
    console.error('No user found in localStorage');
  }
};

const removeFavoriteSong = (song: Song) => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteSongs || [];

    user.favoriteSongs = existingFavorites.filter(
      (favorite: Song) => !(favorite.title === song.title && favorite.artist.id === song.artist.id),
    );

    setUserToLocalStorage(user);
    console.log(`Song "${song.title}" by ${song.artist} removed from favorites.`);
  } else {
    console.error('No user found in localStorage');
  }
};

const checkFavoriteSong = (song: Song): boolean => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteSongs || [];

    const isAlreadyFavorite = existingFavorites.some(
      (favorite: Song) => favorite.title === song.title && favorite.artist.id === song.artist.id,
    );
    return isAlreadyFavorite;
  } else {
    console.error('No user found in localStorage');
    return false;
  }
};

const getFavoiruteSongs = (): Song[] => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteSongs || [];
    return existingFavorites;
  } else {
    console.error('No user found in localStorage');
    return [];
  }
};

const addFavoriteArtist = (artist: Artist) => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteArtists || [];

    const isAlreadyFavorite = existingFavorites.some((favorite: Artist) => favorite.id === artist.id);

    if (!isAlreadyFavorite) {
      user.favoriteArtists = [...existingFavorites, artist];
      setUserToLocalStorage(user);
      console.log(`Artist "${artist.name}" added to favorites.`);
    } else {
      console.log(`Artist "${artist.name}" is already in the favorites.`);
    }
  } else {
    console.error('No user found in localStorage');
  }
};

const removeFavoriteArtist = (artist: Artist) => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteArtists || [];

    user.favoriteArtists = existingFavorites.filter((favorite: Artist) => favorite.id !== artist.id);

    setUserToLocalStorage(user);
    console.log(`Artist "${artist.name}" removed from favorites.`);
  } else {
    console.error('No user found in localStorage');
  }
};

const checkFavoriteArtist = (artist: Artist): boolean => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteArtists || [];
    const isAlreadyFavorite = existingFavorites.some((favorite: Artist) => favorite.id === artist.id);
    return isAlreadyFavorite;
  } else {
    console.error('No user found in localStorage');
    return false;
  }
};

const getFavoiruteArtits = (): Artist[] => {
  const user = getUserFromLocalStorage();
  if (user) {
    const existingFavorites = user.favoriteArtists || [];
    return existingFavorites;
  } else {
    console.error('No user found in localStorage');
    return [];
  }
};

export {
  createUserInLocalStorage,
  fetchUsername,
  fetchNumberOfSearches,
  updateUserName,
  updateUserSearchCount,
  incrementUserSearchCount,
  addFavoriteSong,
  removeFavoriteSong,
  checkFavoriteSong,
  getFavoiruteSongs,
  addFavoriteArtist,
  removeFavoriteArtist,
  checkFavoriteArtist,
  getFavoiruteArtits,
};
