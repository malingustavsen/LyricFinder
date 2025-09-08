import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Artist, searchArtist } from '../../services/artistService';
import { incrementUserSearchCount } from '../../services/profileInformation';
import './searchBar.css';

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();
  const searchResultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const { data: searchResults = [], isLoading } = useQuery<Artist[]>({
    queryKey: ['searchArtist', debouncedSearchTerm],
    queryFn: () => searchArtist(debouncedSearchTerm),
    enabled: debouncedSearchTerm.length > 0,
  });

  useEffect(() => {
    if (searchResults.length > 0) {
      setSelectedIndex(-1);
    }
  }, [searchResults]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      setSelectedIndex((prevIndex) => (prevIndex < searchResults.length - 1 ? prevIndex + 1 : prevIndex));
    } else if (e.key === 'ArrowUp') {
      setSelectedIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      goto(searchResults[selectedIndex]);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (
      searchResultsRef.current &&
      searchResultsRef.current.contains(e.relatedTarget as Node)
    ) {
      return; // Ignore blur if clicking within the search results
    }
    setIsSearching(false);
  };

  function goto(artist: Artist) {
    incrementUserSearchCount();
    navigate(`/artist/${artist.id}?name=${encodeURIComponent(artist.name)}`);
  }

  const handleMouseEnter = (index: number) => {
    setSelectedIndex(index);
  };

  return (
    <div
      className={`searchBarField ${isSearching ? 'searching' : ''}`}
      onBlur={handleBlur}
      tabIndex={-1}
    >
      <form className="searchBar" onSubmit={(e) => e.preventDefault()}>
        <input
          className="inputsearch"
          type="text"
          placeholder="Find artist"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsSearching(true)}
          onKeyDown={handleKeyDown}
          aria-label="search bar"
        />
      </form>

      {isLoading ? (
        <div className="searchResults show">
          <div className="searchResult">
            <p>loading...</p>
          </div>
        </div>
      ) : (
        <div
          className={`searchResults ${searchResults.length > 0 ? 'show' : ''}`}
          ref={searchResultsRef}
        >
          {searchResults.map((result: Artist, index: number) => (
            <div
              className={`searchResult ${index === selectedIndex ? 'selected' : ''}`}
              key={result.id}
              onClick={() => goto(result)}
              onMouseEnter={() => handleMouseEnter(index)}
              tabIndex={0} // Allows focusing the result
              aria-label={result.name}
            >
              <p>{result.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
