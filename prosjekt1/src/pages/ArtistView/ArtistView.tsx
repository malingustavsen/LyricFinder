import { useQuery } from '@tanstack/react-query';
import { MoveLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import ArtistCard from '../../components/ArtistCard/ArtistCard';
import Navbar from '../../components/Navbar/Navbar';
import { getArtistsSongs } from '../../services/artistService';
import { Song } from '../../services/lyricsService';
import './artistView.css';

export default function ArtistView() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const artistName = queryParams.get('name') as string;
  const artist = { id: parseInt(id || '0'), name: artistName };

  const [sort, setSort] = useState(() => localStorage.getItem('sortOption') || 'popularity');

  useEffect(() => {
    localStorage.setItem('sortOption', sort);
  }, [sort]);

  const {
    data: songs = [],
    isLoading,
    error,
  } = useQuery<Song[]>({
    queryKey: ['artistSongs', id, sort],
    queryFn: () => getArtistsSongs(Number(id), sort),
    enabled: !!id,
  });

  console.log(songs);

  if (error) {
    return <div>Error loading songs: {(error as Error).message}</div>;
  }

  return (
    <>
      <header>
        <Navbar />
      </header>

      <main className="artistView">
        <form action="/">
          <button className="arrow" name="BackButton" aria-label="Navigate back">
            <MoveLeft size="50px" />
          </button>
        </form>

        <ArtistCard
          artist={artist}
          sort={sort}
          setSort={setSort}
          songs={isLoading ? [{ title: 'loading...', artist: { id: 0, name: 'loading' } }] : songs}
          aria-label={`Songs by ${artist.name}`}
        />
      </main>
    </>
  );
}
