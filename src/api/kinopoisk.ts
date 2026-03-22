import axios from 'axios';
import type { Movie, MoviesResponse, MovieFilters } from '../types/movie';
import { MIN_YEAR } from '../constants/config';

const api = axios.create({
  baseURL: '/api/kp/v1.4',
  headers: {
    'X-API-KEY': import.meta.env.VITE_KINOPOISK_API_KEY,
  },
});

function buildFilterParams(filters: MovieFilters, page: number, limit: number): string {
  const params = new URLSearchParams();

  params.append('page', String(page));
  params.append('limit', String(limit));
  params.append('sortField', filters.sortField);
  params.append('sortType', filters.sortOrder);
  for (const t of ['movie', 'cartoon', 'anime']) {
    params.append('type', t);
  }

  for (const field of ['id', 'name', 'alternativeName', 'year', 'rating', 'poster', 'genres', 'countries', 'movieLength']) {
    params.append('selectFields', field);
  }

  if (filters.ratingFrom > 0 || filters.ratingTo < 10) {
    params.append('rating.kp', `${filters.ratingFrom}-${filters.ratingTo}`);
  }

  if (filters.yearFrom > MIN_YEAR || filters.yearTo < new Date().getFullYear()) {
    params.append('year', `${filters.yearFrom}-${filters.yearTo}`);
  }

  let query = params.toString();

  if (filters.genres.length > 0) {
    const genrePart = filters.genres
      .map((g) => `genres.name=%2B${encodeURIComponent(g)}`)
      .join('&');
    query = `${query}&${genrePart}`;
  }

  return query;
}

export async function fetchMovies(
  page: number,
  limit: number,
  filters: MovieFilters,
  signal?: AbortSignal
): Promise<MoviesResponse> {
  if (filters.search.trim()) {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
      query: filters.search.trim(),
    });
    const response = await api.get<MoviesResponse>(`/movie/search?${params}`, { signal });
    return response.data;
  }

  const queryString = buildFilterParams(filters, page, limit);
  const response = await api.get<MoviesResponse>(`/movie?${queryString}`, { signal });
  return response.data;
}

export async function fetchMovieById(id: number): Promise<Movie> {
  const response = await api.get<Movie>(`/movie/${id}`);
  return response.data;
}
