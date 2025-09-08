import { useEffect } from 'react';
import notes from '../../assets/notes.png';
import Profile from '../../components/ProfileMenu/ProfileMenu';
import SearchBar from '../../components/SearchBar/SearchBar';
import { createUserInLocalStorage } from '../../services/profileInformation';
import './homepage.css';

function Homepage() {
  useEffect(() => {
    createUserInLocalStorage();
  }, []);
  return (
    <>
      <main>
        <img src={notes} className="notes-image" />
        <div className="profileIcon">
          <Profile />
        </div>
        <section className="central-field">
          <h1>LyricFinder</h1>
          <h2>Discover songs, artists and albums</h2>
          <SearchBar />
        </section>
      </main>
    </>
  );
}

export default Homepage;
