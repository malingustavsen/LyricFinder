import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Artist } from '../../services/artistService';
import { Song } from '../../services/lyricsService';
import {
  addFavoriteArtist,
  addFavoriteSong,
  checkFavoriteArtist,
  checkFavoriteSong,
  removeFavoriteArtist,
  removeFavoriteSong,
} from '../../services/profileInformation';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import FilterOptions from '../FilterOptions/FilterOptions';
import './artistCard.css';

export default function ArtistCard({
  artist,
  songs,
  sort,
  setSort,
}: {
  artist: Artist;
  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;
  songs: Song[];
}) {
  const navigate = useNavigate();
  const [sort_dropdown, setSortDropdown] = useState(false);

  const handleSongClick = (song: Song) => {
    navigate(`/songs/${song.title}`, { state: { song, artist, songs } });
  };

  const handleFavoriteSong = (isFavorite: boolean, song: Song, event: React.MouseEvent) => {
    event.stopPropagation();
    if (!isFavorite) {
      removeFavoriteSong(song);
      console.log();
    } else {
      console.log(song);
      addFavoriteSong(song);
    }
  };

  const handleFavoriteArtist = (isFavorite: boolean, event: React.MouseEvent) => {
    event.stopPropagation();
    if (!isFavorite) {
      removeFavoriteArtist(artist);
      console.log();
    } else {
      addFavoriteArtist(artist);
    }
  };

  return (
    <div className="artist-card">
      <div className="artist-card-top">
        {}
        <FavoriteButton
          type="heart"
          isInitiallyFavorite={checkFavoriteArtist(artist)}
          onToggle={(isFavorite: boolean, event: React.MouseEvent) => handleFavoriteArtist(isFavorite, event)}
        />

        {}
        <h1>{artist.name}</h1>

        {}
        <FilterOptions sort={sort} setSort={setSort} sort_dropdown={sort_dropdown} setSortDropdown={setSortDropdown} />
      </div>

      <div className="line"></div>

      <div className="song-list">
        {songs.map((song, index) => (
          <div className="song" key={index} onClick={() => handleSongClick(song)}>
            <img src={song.header_image} alt={`${song.title} album cover`} className="album-cover" />
            <div className="song-info">
              <h2 className="song-title">{song.title}</h2>
            </div>
            <FavoriteButton
              type="star"
              isInitiallyFavorite={checkFavoriteSong({ title: song.title, artist: artist })}
              onToggle={(isFavorite: boolean, event: React.MouseEvent) => handleFavoriteSong(isFavorite, song, event)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
