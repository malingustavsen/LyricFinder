import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import SearchBar from '../components/SearchBar/SearchBar';
import { useQuery } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { Artist } from '../services/artistService';

vi.mock('@tanstack/react-query', () => ({
  useQuery: vi.fn(),
}));

vi.mock('../services/profileInformation', () => ({
  incrementUserSearchCount: vi.fn(),
}));

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = (await importOriginal()) as object;
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('SearchBar Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should match snapshot', () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: [] as Artist[],
      isLoading: false,
    });

    const { asFragment } = render(
      <BrowserRouter>
        <SearchBar />
      </BrowserRouter>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  it('should render loading state when searching', () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: [] as Artist[],
      isLoading: true,
    });

    render(
      <BrowserRouter>
        <SearchBar />
      </BrowserRouter>,
    );

    expect(screen.getByText('loading...')).toBeInTheDocument();
  });

  it('should update search results when typing', async () => {
    const mockArtists: Artist[] = [
      { id: 1, name: 'Artist One' },
      { id: 2, name: 'Artist Two' },
    ];

    (useQuery as jest.Mock).mockReturnValue({
      data: mockArtists,
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <SearchBar />
      </BrowserRouter>,
    );

    const input = screen.getByPlaceholderText('Find artist');

    fireEvent.change(input, { target: { value: 'artist' } });

    await waitFor(() => {
      expect(screen.getByText('Artist One')).toBeInTheDocument();
      expect(screen.getByText('Artist Two')).toBeInTheDocument();
    });
  });

  it('should navigate when clicking on a search result', async () => {
    const mockArtists: Artist[] = [{ id: 1, name: 'Artist One' }];

    (useQuery as jest.Mock).mockReturnValue({
      data: mockArtists,
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <SearchBar />
      </BrowserRouter>,
    );

    const input = screen.getByPlaceholderText('Find artist');
    fireEvent.change(input, { target: { value: 'artist' } });

    await waitFor(() => {
      fireEvent.click(screen.getByText('Artist One'));
    });

    expect(mockNavigate).toHaveBeenCalledWith('/artist/1?name=Artist%20One');
  });

  it('should handle keyboard navigation in search results', async () => {
    const mockArtists: Artist[] = [
      { id: 1, name: 'Artist One' },
      { id: 2, name: 'Artist Two' },
    ];

    (useQuery as jest.Mock).mockReturnValue({
      data: mockArtists,
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <SearchBar />
      </BrowserRouter>,
    );

    const input = screen.getByPlaceholderText('Find artist');
    fireEvent.change(input, { target: { value: 'artist' } });

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(screen.getByText('Artist One').closest('div')).toHaveClass('selected');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(screen.getByText('Artist Two').closest('div')).toHaveClass('selected');

    fireEvent.keyDown(input, { key: 'Enter' });

    expect(mockNavigate).toHaveBeenCalledWith('/artist/2?name=Artist%20Two');
  });
});
