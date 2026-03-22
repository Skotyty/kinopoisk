import { createContext, useContext, useCallback, useMemo, useRef, type ReactNode } from 'react';
import type { Movie } from '../types/movie';

interface MovieCacheContextType {
  getCachedMovie: (id: number) => Movie | undefined;
  cacheMovie: (movie: Movie) => void;
}

const MovieCacheContext = createContext<MovieCacheContextType | null>(null);

export function MovieCacheProvider({ children }: { children: ReactNode }) {
  const cacheRef = useRef(new Map<number, Movie>());

  const getCachedMovie = useCallback((id: number) => cacheRef.current.get(id), []);
  const cacheMovie = useCallback((movie: Movie) => { cacheRef.current.set(movie.id, movie); }, []);

  const value = useMemo(() => ({ getCachedMovie, cacheMovie }), [getCachedMovie, cacheMovie]);

  return <MovieCacheContext.Provider value={value}>{children}</MovieCacheContext.Provider>;
}

export function useMovieCache() {
  const ctx = useContext(MovieCacheContext);
  if (!ctx) throw new Error('useMovieCache must be used within MovieCacheProvider');
  return ctx;
}
