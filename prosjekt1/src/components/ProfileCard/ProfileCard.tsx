import { useQuery } from '@tanstack/react-query';
import { Heart, Pencil, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchNumberOfSearches, fetchUsername, updateUserName } from '../../services/profileInformation';
import './profileCard.css';

function ProfileCard() {
  const navigate = useNavigate();

  const { data: username } = useQuery({
    queryKey: ['username'],
    queryFn: fetchUsername,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState(username || '');
  const {
    data: numberOfSearches,
    error,
    isLoading,
  } = useQuery({
    queryKey: ['numberOfSeacrches'],
    queryFn: fetchNumberOfSearches,
  });

  useEffect(() => {
    setNewUsername(username ?? '');
  }, [username]);

  const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewUsername(event.target.value);
  };

  const handleUsernameSubmit = async () => {
    try {
      updateUserName(newUsername);
    } catch (error) {
      console.error('Failed to update username', error);
    }
    setIsEditing(!isEditing);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleUsernameSubmit();
    }
  };

  const handlePencilClick = () => {
    setIsEditing(!isEditing);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div className="profile-card" role="region" aria-label="User Profile">
      <div className="profile-picture" aria-label="User icon">
        <User className="userikon" aria-hidden="true" />
      </div>
      <form
        className="edit-username"
        onSubmit={(e) => {
          e.preventDefault();
          handleUsernameSubmit();
        }}
      >
        {isEditing ? (
          <input
            type="text"
            id="newUsername"
            className="username-input"
            value={newUsername}
            onChange={handleUsernameChange}
            onKeyDown={handleKeyDown}
            onBlur={handleUsernameSubmit}
            autoFocus
          />
        ) : (
          <h1 className="username"> {newUsername || 'Guest'} </h1>
        )}
        <Pencil className="pencil" onClick={handlePencilClick} role="button" aria-label="Edit Username" />
      </form>
      <div className="info-container">
        <div className="searches-info" role="region" aria-label="Number of Searches">
          <h2 className="number-of-searches">Number of Searches</h2>
          <p className="number-text">{numberOfSearches}</p>
        </div>

        <div className="favorites-info" role="region" aria-label="Favorites Section">
          <h2 className="favorites-text">Favorites</h2>
          <button className="heart-button" name="HeartButton" onClick={() => navigate('/favorites')}>
            <Heart className="heart-icon" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
