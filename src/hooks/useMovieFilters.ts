import { useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DEFAULT_FILTERS, type MovieFilters, type SortField, type SortOrder } from '../types/movie';
import { MIN_RATING, MAX_RATING, MIN_YEAR } from '../constants/config';

const VALID_SORT_FIELDS: SortField[] = ['rating.kp', 'year', 'name'];
const VALID_SORT_ORDERS: SortOrder[] = ['-1', '1'];

function parseFiltersFromParams(params: URLSearchParams): MovieFilters {
  const genres = params.getAll('genre');
  const ratingFrom = Number(params.get('ratingFrom')) || DEFAULT_FILTERS.ratingFrom;
  const ratingTo = Number(params.get('ratingTo')) || DEFAULT_FILTERS.ratingTo;
  const yearFrom = Number(params.get('yearFrom')) || DEFAULT_FILTERS.yearFrom;
  const yearTo = Number(params.get('yearTo')) || DEFAULT_FILTERS.yearTo;
  const search = params.get('q') ?? '';
  const sortFieldRaw = params.get('sortField') as SortField;
  const sortOrderRaw = params.get('sortOrder') as SortOrder;

  return {
    genres,
    ratingFrom: Math.max(MIN_RATING, Math.min(MAX_RATING, ratingFrom)),
    ratingTo: Math.max(MIN_RATING, Math.min(MAX_RATING, ratingTo)),
    yearFrom: Math.max(MIN_YEAR, yearFrom),
    yearTo: Math.min(new Date().getFullYear(), yearTo),
    search,
    sortField: VALID_SORT_FIELDS.includes(sortFieldRaw) ? sortFieldRaw : DEFAULT_FILTERS.sortField,
    sortOrder: VALID_SORT_ORDERS.includes(sortOrderRaw) ? sortOrderRaw : DEFAULT_FILTERS.sortOrder,
  };
}

function filtersToParams(filters: MovieFilters): URLSearchParams {
  const params = new URLSearchParams();

  filters.genres.forEach((g) => params.append('genre', g));

  if (filters.ratingFrom !== DEFAULT_FILTERS.ratingFrom)
    params.set('ratingFrom', String(filters.ratingFrom));
  if (filters.ratingTo !== DEFAULT_FILTERS.ratingTo)
    params.set('ratingTo', String(filters.ratingTo));
  if (filters.yearFrom !== DEFAULT_FILTERS.yearFrom)
    params.set('yearFrom', String(filters.yearFrom));
  if (filters.yearTo !== DEFAULT_FILTERS.yearTo)
    params.set('yearTo', String(filters.yearTo));
  if (filters.search)
    params.set('q', filters.search);
  if (filters.sortField !== DEFAULT_FILTERS.sortField)
    params.set('sortField', filters.sortField);
  if (filters.sortOrder !== DEFAULT_FILTERS.sortOrder)
    params.set('sortOrder', filters.sortOrder);

  return params;
}

export function useMovieFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => parseFiltersFromParams(searchParams), [searchParams]);

  const setFilters = useCallback(
    (newFilters: MovieFilters) => {
      setSearchParams(filtersToParams(newFilters), { replace: true });
    },
    [setSearchParams]
  );

  return { filters, setFilters };
}
