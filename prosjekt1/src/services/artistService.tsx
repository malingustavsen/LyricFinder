import { Song } from './lyricsService';

interface Artist {
  id: number;
  name: string;
}

type HitResult = {
  result: {
    primary_artist: Artist;
  };
};

type SongResult = {
  id: number;
  title: string;
  primary_artist: Artist;
  url: string;
  header_image_url: string;
  release_date_for_display: string;
};

async function searchArtist(query: string): Promise<Artist[]> {
  const token = import.meta.env.VITE_GENIUS_API_TOKEN;
  const baseurl = `https://api.genius.com/search?q=`;

  const response = await fetch(`${baseurl}${query}&access_token=${token}&type=artist`);
  const data = await response.json();
  if (!response.ok) {
    throw new Error('data.meta.message');
  }

  const normalizedQuery = query.toLowerCase();
  const artists: Artist[] = data.response.hits
    .map((hit: HitResult) => {
      const name = hit.result.primary_artist.name;
      const id = hit.result.primary_artist.id;

      return { id, name };
    })
    .filter((artist: Artist) => artist.name.toLowerCase().includes(normalizedQuery));

  const uniqueArtists = Array.from(new Map(artists.map((artist) => [artist.name, artist])).values());

  return uniqueArtists;
}

async function getArtistsSongs(artistId: number, sort: string): Promise<Song[]> {
  const storageKey = `artist_songs_${artistId}-sort${sort}`;

  const cachedData = sessionStorage.getItem(storageKey);
  if (cachedData) {
    console.log(`Loaded songs for artist ${artistId} from sessionStorage`);
    return JSON.parse(cachedData);
  }

  const token = import.meta.env.VITE_GENIUS_API_TOKEN;
  const baseurl = `https://api.genius.com/artists/${artistId}/songs`;

  const response = await fetch(`${baseurl}?access_token=${token}&sort=${sort}`);
  const data = await response.json();

  console.log(data);
  if (!response.ok) {
    throw new Error('data.meta.message');
  }

  const songs: Song[] = data.response.songs.map((song: SongResult) => {
    const title = song.title;
    const id = song.id;
    const name = song.primary_artist.name;
    const artistID = song.primary_artist.id;
    const url = song.url;
    const releaseDate = song.release_date_for_display;
    const header = song.header_image_url;

    return {
      id,
      title,
      artist: { id: artistID, name: name },
      url: url,
      release_date: releaseDate,
      header_image: header,
    };
  });

  const uniqueSongs = Array.from(new Map(songs.map((song) => [song.title, song])).values());

  sessionStorage.setItem(storageKey, JSON.stringify(uniqueSongs));
  console.log(`Stored songs for artist ${artistId} in sessionStorage`);

  return uniqueSongs;
}

export { getArtistsSongs, searchArtist };
export type { Artist };
