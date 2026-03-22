import { describe, it, expect } from 'vitest';
import { MIN_RATING, MAX_RATING, MIN_YEAR } from '../constants/config';
import { DEFAULT_FILTERS } from '../types/movie';

describe('DEFAULT_FILTERS', () => {
  it('has correct default values', () => {
    expect(DEFAULT_FILTERS.ratingFrom).toBe(MIN_RATING);
    expect(DEFAULT_FILTERS.ratingTo).toBe(MAX_RATING);
    expect(DEFAULT_FILTERS.yearFrom).toBe(MIN_YEAR);
    expect(DEFAULT_FILTERS.genres).toEqual([]);
    expect(DEFAULT_FILTERS.search).toBe('');
  });
});

describe('config constants', () => {
  it('rating bounds are valid', () => {
    expect(MIN_RATING).toBeGreaterThanOrEqual(0);
    expect(MAX_RATING).toBeLessThanOrEqual(10);
    expect(MIN_RATING).toBeLessThan(MAX_RATING);
  });

  it('MIN_YEAR is 1990', () => {
    expect(MIN_YEAR).toBe(1990);
  });
});
