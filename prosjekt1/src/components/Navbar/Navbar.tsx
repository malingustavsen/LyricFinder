import { MenuIcon, MoveLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileMenu from '../ProfileMenu/ProfileMenu';
import SearchBar from '../SearchBar/SearchBar';
import './navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleResize = () => {
    if (window.innerWidth > 768) {
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  });

  return (
    <nav aria-label="Main Navigation">
      <MoveLeft
        className="navbar-arrow"
        name="GoBackButton"
        onClick={() => navigate(-1)}
        size={40}
        aria-label="Go back"
        role="button"
      />
      <h1 onClick={() => navigate('/')} className="lyricFinder-text" aria-label="LyricFinder: Go to homepage">
        LyricFinder
      </h1>
      <div className={`group-right ${menuOpen ? 'open' : ''}`}>
        {menuOpen ? (
          <>
            <Link to="/" className="links">
              Home
            </Link>
            <Link to="/profile" className="links">
              Profile
            </Link>
            <Link to="/favorites" className="links">
              Favorites
            </Link>
          </>
        ) : (
          <>
            <SearchBar />
            <ProfileMenu />
          </>
        )}
      </div>
      <MenuIcon className="hamburger" onClick={toggleMenu} size={40} aria-label="Open menu" role="button" />
    </nav>
  );
}
