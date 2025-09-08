import { ArrowLeftCircle, ArrowRightCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import SongCard from '../../components/SongCard/SongCard';
import { Artist } from '../../services/artistService';
import { Song } from '../../services/lyricsService';
import { addFavoriteSong, checkFavoriteSong, removeFavoriteSong } from '../../services/profileInformation';
import './songView.css';

interface StateType {
  song: Song;
  artist: Artist;
  songs: Song[];
  isFavorite: boolean;
}

function SongView() {
  const { state } = useLocation();
  const { song, artist, songs } = state as StateType;

  const [currentSong, setCurrentSong] = useState(song);
  const [isFavorite, setIsFavorite] = useState(checkFavoriteSong(song));
  const currentSongIndex: number = songs.indexOf(currentSong);

  const handlePrevious = () => {
    if (currentSongIndex > 0) {
      const previousSong = songs[currentSongIndex - 1];
      setCurrentSong(previousSong);
      setIsFavorite(checkFavoriteSong(previousSong));
    }
  };

  const handleNext = () => {
    if (currentSongIndex < songs.length - 1) {
      const nextSong = songs[currentSongIndex + 1];
      setCurrentSong(nextSong);
      setIsFavorite(checkFavoriteSong(nextSong));
    }
  };

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="song-card-container">
        <div className="button-container">
          <button
            className="back-button"
            onClick={handlePrevious}
            style={{ visibility: currentSongIndex === 0 ? 'hidden' : 'visible' }}
          >
            <ArrowLeftCircle size={45} />
          </button>

          <button
            className="small-screen-forward-button"
            name="previousButton"
            onClick={handleNext}
            style={{ visibility: currentSongIndex === songs.length - 1 ? 'hidden' : 'visible' }}
            aria-label="Previous Song"
          >
            <ArrowRightCircle size={45} />
          </button>
        </div>

        <SongCard
          song={currentSong}
          artist={artist}
          isFavorite={isFavorite}
          setIsFavorite={setIsFavorite}
        />

        <button
          className="forward-button"
          name="nextButton"
          onClick={handleNext}
          style={{ visibility: currentSongIndex === songs.length - 1 ? 'hidden' : 'visible' }}
          aria-label="Next Song"
        >
          <ArrowRightCircle size={45} />
        </button>
      </main>
    </>
  );
}

export default SongView;
