import { User } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './profileMenu.css';

function ProfileMenu() {
  const navigate = useNavigate();
  const [isOpen, setOpen] = useState(false);

  const clickDropdown = () => {
    setOpen(!isOpen);
  };

  return (
    <div className="dropdown-content" role="menu" aria-label="Profile Menu">
      <button
        className="profile-ikon"
        onClick={clickDropdown}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Open Profile Menu"
      >
        <User aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="dropdown-menu" role="menu" aria-label="Profile Menu Options">
          <ul>
            <li onClick={() => navigate('/profile')} role="menuitem" aria-label="Go to My Profile">
              My profile
            </li>
            <li onClick={() => navigate('/favorites')} role="menuitem" aria-label="Go to Favorites">
              Favorites
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
