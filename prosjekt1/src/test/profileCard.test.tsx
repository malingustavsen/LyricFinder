import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProfileCard from '../components/ProfileCard/ProfileCard';
import { useQuery } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

// Mock the necessary services and hooks
vi.mock('@tanstack/react-query', () => ({
  useQuery: vi.fn(),
}));

vi.mock('../../services/profileInformation', () => ({
  fetchUsername: vi.fn(),
  fetchNumberOfSearches: vi.fn(),
  updateUserName: vi.fn(),
}));

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = (await importOriginal()) as object;
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('ProfileCard Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state when fetching data', () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: true,
    });

    render(
      <BrowserRouter>
        <ProfileCard />
      </BrowserRouter>,
    );

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('should display the username', async () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: 'TestUser',
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <ProfileCard />
      </BrowserRouter>,
    );

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('TestUser');
  });

  it('should allow editing the username', async () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: 'TestUser',
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <ProfileCard />
      </BrowserRouter>,
    );

    const pencilIcon = screen.getByLabelText('Edit Username');
    fireEvent.click(pencilIcon);

    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'NewUser' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('NewUser');
  });

  it('should display the number of searches', async () => {
    (useQuery as jest.Mock).mockReturnValueOnce({
      data: 5,
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <ProfileCard />
      </BrowserRouter>,
    );

    expect(screen.getByText('Number of Searches')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('should navigate to favorites when clicking the heart button', async () => {
    (useQuery as jest.Mock).mockReturnValue({
      data: 'TestUser',
      isLoading: false,
    });

    render(
      <BrowserRouter>
        <ProfileCard />
      </BrowserRouter>,
    );

    const heartButton = screen.getByRole('button', { name: '' });
    fireEvent.click(heartButton);

    expect(mockNavigate).toHaveBeenCalledWith('/favorites');
  });
});
