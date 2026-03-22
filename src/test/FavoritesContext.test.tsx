import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { FavoritesProvider, useFavorites } from '../context/FavoritesContext';
import type { Movie } from '../types/movie';

const mockMovie: Movie = {
  id: 1,
  name: 'Test Movie',
  alternativeName: null,
  year: 2020,
  description: 'desc',
  shortDescription: null,
  rating: { kp: 7.5, imdb: 7.0 },
  poster: null,
  genres: [{ name: 'драма' }],
  countries: [{ name: 'Россия' }],
  movieLength: 120,
};

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <FavoritesProvider>{children}</FavoritesProvider>
);

beforeEach(() => localStorage.clear());

describe('FavoritesContext', () => {
  it('starts empty', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    expect(result.current.favorites).toHaveLength(0);
  });

  it('adds a movie to favorites', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    act(() => result.current.addFavorite(mockMovie));
    expect(result.current.favorites).toHaveLength(1);
    expect(result.current.isFavorite(1)).toBe(true);
  });

  it('does not add duplicate movies', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    act(() => result.current.addFavorite(mockMovie));
    act(() => result.current.addFavorite(mockMovie));
    expect(result.current.favorites).toHaveLength(1);
  });

  it('removes a movie from favorites', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    act(() => result.current.addFavorite(mockMovie));
    act(() => result.current.removeFavorite(1));
    expect(result.current.favorites).toHaveLength(0);
    expect(result.current.isFavorite(1)).toBe(false);
  });

  it('persists favorites to localStorage', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    act(() => result.current.addFavorite(mockMovie));
    const stored = JSON.parse(localStorage.getItem('movie_favorites') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(1);
  });
});
