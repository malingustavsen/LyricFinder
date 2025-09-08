import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ArtistView from './pages/ArtistView/ArtistView';
import FavoritePage from './pages/FavoritePage/FavoritePage';
import Homepage from './pages/Homepage/Homepage';
import MyProfile from './pages/MyProfile/MyProfile';
import SongView from './pages/SongView/SongView';

function App() {
  return (
    <>
      <BrowserRouter basename="/project1/">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/artist/:id" element={<ArtistView />} />
          <Route path="/profile" element={<MyProfile />} />

          <Route path="/favorites" element={<FavoritePage />} />

          <Route path="/songs/:id" element={<SongView />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
