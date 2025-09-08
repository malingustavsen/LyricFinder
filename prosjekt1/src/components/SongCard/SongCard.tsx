import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { getLyrics, Song } from '../../services/lyricsService';
import {
  addFavoriteSong,
  removeFavoriteSong,
} from '../../services/profileInformation';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import './songCard.css';
import { Artist } from '../../services/artistService';

interface SongCardProps {
  song: Song;
  artist: Artist;
  isFavorite: boolean;
  setIsFavorite: (isFavorite: boolean) => void;
}

export default function SongCard({
  song,
  artist,
  isFavorite,
  setIsFavorite,
}: SongCardProps) {
  const [timeoutReached, setTimeoutReached] = useState(false);

  const query = useQuery({
    queryKey: ['lyrics', song.title, artist],
    queryFn: () => getLyrics(song.title, artist),
    staleTime: 60 * 1000,
  });

  const { data, isLoading } = query;

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isLoading && !data) {
      timer = setTimeout(() => {
        setTimeoutReached(true);
      }, 5000);
    } else if (data) {
      setTimeoutReached(false);
    }

    return () => clearTimeout(timer);
  }, [isLoading, data]);

  const handleFavoriteToggle = (isCurrentlyFavorite: boolean) => {
    if (isCurrentlyFavorite) {
      removeFavoriteSong(song);
      setIsFavorite(false);
    } else {
      addFavoriteSong(song);
      setIsFavorite(true);
    }
  };

  return (
    <div className="song-card">
      <div className="song-header">
        <img src={song.header_image} alt={`${song.title} album cover`} className="album-cover" />
        <div className="song-info">
          <h2 className="song-title">{song.title}</h2>
          <p className="song-artist">{artist.name}</p>
        </div>
        <div className="favorite-button">
          <FavoriteButton
            type="star"
            isInitiallyFavorite={isFavorite}
            onToggle={() =>
              handleFavoriteToggle(isFavorite)
            }
          />
        </div>
      </div>
      <div className="song-text">
        {isLoading && !timeoutReached && <p>Loading lyrics...</p>}
        {timeoutReached && !data && (
          <>
            <p>Lyrics not found by our API.</p>
            {song.url && (
              <p>
                You can find the lyrics at{' '}
                <a href={song.url} target="_blank" rel="noopener noreferrer">
                  genius
                </a>
                .
              </p>
            )}
          </>
        )}
        {data && <p>{data.lyrics || 'Lyrics not found by our API'}</p>}
      </div>
    </div>
  );
}
