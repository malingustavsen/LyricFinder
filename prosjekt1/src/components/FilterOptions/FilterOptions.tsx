import { ArrowDownUp } from 'lucide-react';
import './filterOptions.css';

interface FilterOptionsProps {
  setSortDropdown: React.Dispatch<React.SetStateAction<boolean>>;
  sort_dropdown: boolean;
  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;
}

export default function FilterOptions(FilterOptionsProps: FilterOptionsProps) {
  return (
    <div
      className="sort-options"
      onClick={() => FilterOptionsProps.setSortDropdown(!FilterOptionsProps.sort_dropdown)}
      role="button"
      aria-label="Toggle for sort options"
      tabIndex={7}
    >
      <ArrowDownUp size={40} />

      {FilterOptionsProps.sort_dropdown && (
        <div className="sort-dropdown">
          <div className={`dropdown-item`} onClick={() => FilterOptionsProps.setSort('popularity')}>
            <span className={`checkbox ${FilterOptionsProps.sort === 'popularity' ? 'selected' : ''}`}>✔</span>
            <label htmlFor="popularity" aria-label='Popularity'>Popularity</label>
          </div>

          <div className={`dropdown-item`} onClick={() => FilterOptionsProps.setSort('release_date')}>
            <span className={`checkbox ${FilterOptionsProps.sort === 'release_date' ? 'selected' : ''}`}>✔</span>
            <label htmlFor="release_date" aria-label='Release Date'>Release Date</label>
          </div>

          <div className={`dropdown-item`} onClick={() => FilterOptionsProps.setSort('title')}>
            <span className={`checkbox ${FilterOptionsProps.sort === 'title' ? 'selected' : ''}`}>✔</span>
            <label htmlFor="title" aria-label='Title'>Title</label>
          </div>
        </div>
      )}
    </div>
  );
}
