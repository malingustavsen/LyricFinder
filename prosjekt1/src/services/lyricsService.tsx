import { Artist } from './artistService';

interface Song {
  title: string;
  artist: Artist;
  lyrics?: string;
  url?: string;
  release_date?: string;
  header_image?: string;
}

async function getLyrics(songTitle: string, artist: Artist): Promise<Song> {
  const storageKey = `lyrics_${artist.name}_${songTitle}`;

  const cachedData = sessionStorage.getItem(storageKey);
  if (cachedData) {
    console.log(`Loaded lyrics for "${songTitle}" by ${artist.name} from sessionStorage`);
    return JSON.parse(cachedData);
  }

  const baseurl = `https://api.lyrics.ovh/v1/`;
  const formattedTitle = songTitle.replace(/ /g, '%20');
  const formattedArtist = artist.name.replace(/ /g, '%20');

  console.log(`${baseurl}${formattedArtist}/${formattedTitle}`);

  const response = await fetch(`${baseurl}${formattedArtist}/${formattedTitle}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error('data.meta.message');
  }

  const lyrics = data.lyrics;
  const songData: Song = { title: songTitle, artist: artist, lyrics };

  sessionStorage.setItem(storageKey, JSON.stringify(songData));
  console.log(`Stored lyrics for "${songTitle}" by ${artist.name} in sessionStorage`);

  return songData;
}

export { getLyrics };
export type { Song };
