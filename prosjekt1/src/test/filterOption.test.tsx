import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FilterOptions from '../components/FilterOptions/FilterOptions';

describe('FilterOptions Component', () => {
  it('should render the component', () => {
    const setSortDropdown = vi.fn();
    const setSort = vi.fn();
    
    render(
      <FilterOptions
        setSortDropdown={setSortDropdown}
        sort_dropdown={false}
        sort="popularity"
        setSort={setSort}
      />
    );

    expect(screen.getByLabelText('Toggle for sort options')).toBeInTheDocument();
  });

  it('should toggle the dropdown when clicked', () => {
    const setSortDropdown = vi.fn();
    const setSort = vi.fn();

    render(
      <FilterOptions
        setSortDropdown={setSortDropdown}
        sort_dropdown={false}
        sort="popularity"
        setSort={setSort}
      />
    );

    const toggleButton = screen.getByLabelText('Toggle for sort options');
    fireEvent.click(toggleButton);

    expect(setSortDropdown).toHaveBeenCalledWith(true);
  });

  it('should display sort options when dropdown is toggled', () => {
    const setSortDropdown = vi.fn();
    const setSort = vi.fn();

    render(
      <FilterOptions
        setSortDropdown={setSortDropdown}
        sort_dropdown={true}
        sort="popularity"
        setSort={setSort}
      />
    );

    expect(screen.getByText('Popularity')).toBeInTheDocument();
    expect(screen.getByText('Release Date')).toBeInTheDocument();
    expect(screen.getByText('Title')).toBeInTheDocument();
  });

  it('should update the sort state when a dropdown item is clicked', () => {
    const setSortDropdown = vi.fn();
    const setSort = vi.fn();

    render(
      <FilterOptions
        setSortDropdown={setSortDropdown}
        sort_dropdown={true}
        sort="popularity"
        setSort={setSort}
      />
    );

    fireEvent.click(screen.getByLabelText('Release Date'));

    expect(setSort).toHaveBeenCalledWith('release_date');
  });

  it('should show the selected option with a checkmark', () => {
    const setSortDropdown = vi.fn();
    const setSort = vi.fn();
  
    render(
      <FilterOptions
        setSortDropdown={setSortDropdown}
        sort_dropdown={true}
        sort="release_date"
        setSort={setSort}
      />
    );
  
    const releaseDateItem = screen.getByText('Release Date').closest('.dropdown-item');

    // Check that the item is not null before querying for the checkbox
    expect(releaseDateItem).not.toBeNull(); // Ensure the dropdown item is found

    const releaseDateCheckbox = releaseDateItem?.querySelector('.checkbox');
    
    expect(releaseDateCheckbox).toHaveClass('selected');
    expect(releaseDateCheckbox).toBeInTheDocument();
  });
});
