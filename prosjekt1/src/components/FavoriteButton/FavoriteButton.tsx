import { Heart, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import './favoriteButton.css';

interface FavoriteButtonProps {
  isInitiallyFavorite?: boolean;
  onToggle: (isFavorite: boolean, event: React.MouseEvent) => void;
  type: 'star' | 'heart';
}

export default function FavoriteButton({ isInitiallyFavorite = false, onToggle, type }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(isInitiallyFavorite);

  // Synchronize the favorite state with the prop when it changes
  useEffect(() => {
    setIsFavorite(isInitiallyFavorite);
  }, [isInitiallyFavorite]);

  const handleFavoriteClick = (event: React.MouseEvent) => {
    const newFavoriteStatus = !isFavorite;
    setIsFavorite(newFavoriteStatus);
    onToggle(newFavoriteStatus, event);
  };

  return type === 'star' ? (
    <Star
      fill={isFavorite ? '#FFD700' : 'none'}
      className="favoriteStar"
      onClick={handleFavoriteClick}
      aria-label={isFavorite ? 'Remove song from your favorite songs list' : 'Add song to your favorite songs list'}
      role="button"
      size={40}
    />
  ) : (
    <Heart
      fill={isFavorite ? '#FF0000' : 'none'}
      className="favoriteHeart"
      onClick={handleFavoriteClick}
      aria-label={
        isFavorite ? 'Remove artist from your favorite artists list' : 'Add song to your favorite artists list'
      }
      role="button"
      size={40}
    />
  );
}
