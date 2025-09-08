import { Trash } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import { Artist } from '../../services/artistService';
import { Song } from '../../services/lyricsService';
import {
  getFavoiruteArtits,
  getFavoiruteSongs,
  incrementUserSearchCount,
  removeFavoriteArtist,
  removeFavoriteSong,
} from '../../services/profileInformation';
import './FavoritePage.css';

export default function FavoritePage() {
  const [songs, setSongs] = useState<Song[]>(getFavoiruteSongs());
  const [artists, setArtists] = useState<Artist[]>(getFavoiruteArtits());
  const navigate = useNavigate();

  console.log(songs);

  function gotoArtist(artist: Artist) {
    incrementUserSearchCount();
    navigate(`/artist/${artist.id}?name=${encodeURIComponent(artist.name)}`);
  }

  const handleSongClick = (song: Song) => {
    navigate(`/songs/${song.title}`, {
      state: { song, artist: song.artist, songs },
    });
  };

  const removeSong = (song: Song, event: React.MouseEvent) => {
    event.stopPropagation();
    removeFavoriteSong(song);
    setSongs(getFavoiruteSongs());
  };

  const removeArtist = (artist: Artist, event: React.MouseEvent) => {
    event.stopPropagation();
    removeFavoriteArtist(artist);
    setArtists(getFavoiruteArtits());
  };

  return (
    <>
      <header>
        <Navbar />
      </header>

      <main className="favoritesOverview">
        <h1>My Favorites</h1>

        <div className="content">
          {}
          <section className="cardContainer">
            <h2>Artists</h2>
            {artists.length > 0 ? (
              <ul>
                {artists.map((artist) => (
                  <li
                    key={artist.id}
                    className="listItem"
                    onClick={() => gotoArtist(artist)}
                    role="button"
                    aria-label={`Go to ${artist.name}'s page`}
                  >
                    <span>{artist.name}</span>
                    <button
                      className="removeBtn"
                      onClick={(event) => removeArtist(artist, event)}
                      aria-label={`Remove ${artist.name} from favorites`}
                    >
                      <Trash size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="noItems">No favorite artists available</p>
            )}
          </section>

          {}
          <section className="cardContainer">
            <h2>Songs</h2>
            {songs.length > 0 ? (
              <ul>
                {songs.map((song) => (
                  <li key={song.title} className="listItem" onClick={() => handleSongClick(song)}>
                    <span>{`${song.title} - ${song.artist.name}`}</span> {}
                    <button className="removeBtn" onClick={(event) => removeSong(song, event)}>
                      <Trash size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="noItems">No favorite songs available</p>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
