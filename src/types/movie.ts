import { MIN_RATING, MAX_RATING, MIN_YEAR } from '../constants/config';

export interface Movie {
  id: number;
  name: string | null;
  alternativeName: string | null;
  year: number | null;
  description: string | null;
  shortDescription: string | null;
  rating: {
    kp: number | null;
    imdb: number | null;
  } | null;
  poster: {
    url: string | null;
    previewUrl: string | null;
  } | null;
  genres: { name: string }[];
  countries: { name: string }[];
  movieLength: number | null;
  premiere?: {
    world?: string | null;
    russia?: string | null;
  } | null;
}

export interface MoviesResponse {
  docs: Movie[];
  total: number;
  limit: number;
  page: number;
  pages: number;
}

export type SortField = 'rating.kp' | 'year' | 'name';
export type SortOrder = '-1' | '1';

export interface MovieFilters {
  genres: string[];
  ratingFrom: number;
  ratingTo: number;
  yearFrom: number;
  yearTo: number;
  search: string;
  sortField: SortField;
  sortOrder: SortOrder;
}

export const GENRES = [
  'аниме',
  'биография',
  'боевик',
  'вестерн',
  'военный',
  'детектив',
  'детский',
  'документальный',
  'драма',
  'история',
  'комедия',
  'концерт',
  'короткометражка',
  'криминал',
  'мелодрама',
  'музыка',
  'мультфильм',
  'мюзикл',
  'новости',
  'приключения',
  'реальное тв',
  'семейный',
  'спорт',
  'ток-шоу',
  'триллер',
  'ужасы',
  'фантастика',
  'фильм-нуар',
  'фэнтези',
];

export const DEFAULT_FILTERS: MovieFilters = {
  genres: [],
  ratingFrom: MIN_RATING,
  ratingTo: MAX_RATING,
  yearFrom: MIN_YEAR,
  yearTo: new Date().getFullYear(),
  search: '',
  sortField: 'rating.kp',
  sortOrder: '-1',
};
