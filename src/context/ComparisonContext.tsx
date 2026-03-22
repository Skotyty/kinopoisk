import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Movie } from '../types/movie';

interface ComparisonContextType {
  compared: Movie[];
  isCompared: (id: number) => boolean;
  toggleCompare: (movie: Movie) => void;
  clearComparison: () => void;
}

const ComparisonContext = createContext<ComparisonContextType | null>(null);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [compared, setCompared] = useState<Movie[]>([]);

  const isCompared = useCallback(
    (id: number) => compared.some((m) => m.id === id),
    [compared]
  );

  const toggleCompare = useCallback((movie: Movie) => {
    setCompared((prev) => {
      if (prev.some((m) => m.id === movie.id)) {
        return prev.filter((m) => m.id !== movie.id);
      }
      if (prev.length >= 2) {
        return [prev[1], movie];
      }
      return [...prev, movie];
    });
  }, []);

  const clearComparison = useCallback(() => {
    setCompared([]);
  }, []);

  return (
    <ComparisonContext.Provider value={{ compared, isCompared, toggleCompare, clearComparison }}>
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) throw new Error('useComparison must be used within ComparisonProvider');
  return ctx;
}
