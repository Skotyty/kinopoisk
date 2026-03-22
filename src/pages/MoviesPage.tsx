import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  Grid, Typography, CircularProgress, Box, Alert, Button,
  TextField, InputAdornment, Select, MenuItem, FormControl, IconButton,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import NorthIcon from '@mui/icons-material/North';
import SouthIcon from '@mui/icons-material/South';
import MovieCard from '../components/MovieCard';
import MovieCardSkeleton from '../components/MovieCardSkeleton';
import MovieFilters from '../components/MovieFilters';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useMovieFilters } from '../hooks/useMovieFilters';
import { useDebounce } from '../hooks/useDebounce';
import axios from 'axios';
import { fetchMovies } from '../api/kinopoisk';
import type { Movie, MovieFilters as FiltersType, SortField, SortOrder } from '../types/movie';
import { MOVIES_PER_PAGE, MIN_RATING, MAX_RATING, MIN_YEAR } from '../constants/config';

const SKELETON_COUNT = 8;

function getFilterKey(f: FiltersType) {
  return `${f.genres.join(',')}|${f.ratingFrom}|${f.ratingTo}|${f.yearFrom}|${f.yearTo}|${f.sortField}|${f.sortOrder}`;
}

interface MoviesPageProps {
  isVisible: boolean;
}

export default function MoviesPage({ isVisible }: MoviesPageProps) {
  const { filters, setFilters } = useMovieFilters();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchDraft, setSearchDraft] = useState(filters.search);
  const [activeSearch, setActiveSearch] = useState(filters.search);
  const debouncedSearch = useDebounce(searchDraft, 600);

  const filtersRef = useRef(filters);
  const activeSearchRef = useRef(activeSearch);
  const loadingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  const lastLoadedKeyRef = useRef<string | null>(null);
  const moviesRef = useRef<Movie[]>([]);

  useEffect(() => { filtersRef.current = filters; }, [filters]);
  useEffect(() => { activeSearchRef.current = activeSearch; }, [activeSearch]);
  useEffect(() => { moviesRef.current = movies; });

  useEffect(() => {
    setSearchDraft(filters.search);
    setActiveSearch(filters.search);
  }, [filters.search]);

  useEffect(() => {
    setActiveSearch(debouncedSearch.trim());
  }, [debouncedSearch]);

  const loadMovies = useCallback(async (
    pageNum: number,
    currentFilters: FiltersType,
    append: boolean,
  ) => {
    if (loadingRef.current && append) return;
    if (!append && abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    loadingRef.current = true;
    setLoading(true);
    if (!append) setInitialLoad(true);
    setError(null);
    try {
      const data = await fetchMovies(pageNum, MOVIES_PER_PAGE, currentFilters, controller.signal);
      setMovies((prev) => (append ? [...prev, ...(data.docs ?? [])] : (data.docs ?? [])));
      setHasMore(pageNum < data.pages);
    } catch (err) {
      if (axios.isCancel(err)) return;
      const message = err instanceof Error ? err.message : 'Ошибка загрузки фильмов';
      setError(message);
      setHasMore(false);
    } finally {
      setLoading(false);
      setInitialLoad(false);
      loadingRef.current = false;
    }
  }, []);

  const filterKey = useMemo(() => getFilterKey(filters), [filters]);

  useEffect(() => {
    if (!isVisible) return;

    const currentKey = `${filterKey}|search:${activeSearch}`;
    if (lastLoadedKeyRef.current === currentKey && moviesRef.current.length > 0) return;

    lastLoadedKeyRef.current = currentKey;
    setMovies([]);
    setPage(1);
    setHasMore(true);
    loadingRef.current = false;
    loadMovies(1, { ...filtersRef.current, search: activeSearch }, false);
  }, [filterKey, activeSearch, loadMovies, isVisible]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || !hasMore) return;
    const nextPage = page + 1;
    setPage(nextPage);
    loadMovies(nextPage, { ...filtersRef.current, search: activeSearchRef.current }, true);
  }, [page, hasMore, loadMovies]);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore && !error, loading);

  const handleRetry = () => {
    setError(null);
    setHasMore(true);
    lastLoadedKeyRef.current = null;
    loadMovies(page, { ...filtersRef.current, search: activeSearchRef.current }, page > 1);
  };

  const handleSearchClear = () => {
    setSearchDraft('');
    setActiveSearch('');
    setFilters({ ...filtersRef.current, search: '' });
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      const trimmed = searchDraft.trim();
      setActiveSearch(trimmed);
      setFilters({ ...filtersRef.current, search: trimmed });
    }
  };

  const handleSortChange = (e: SelectChangeEvent) => {
    const [field, order] = e.target.value.split('|') as [SortField, SortOrder];
    setFilters({ ...filtersRef.current, sortField: field, sortOrder: order });
  };

  const sortValue = `${filters.sortField}|${filters.sortOrder}`;
  const showSkeletons = initialLoad && loading;
  const isSearchPending = searchDraft.trim() !== activeSearch && !loading;
  const filtersIgnoredBySearch =
    activeSearch.trim() !== '' &&
    (filters.genres.length > 0 ||
      filters.ratingFrom > MIN_RATING ||
      filters.ratingTo < MAX_RATING ||
      filters.yearFrom > MIN_YEAR ||
      filters.yearTo < new Date().getFullYear());

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 3 }}>
        <MovieFilters filters={filters} onApply={setFilters} />
      </Grid>

      <Grid size={{ xs: 12, md: 9 }}>
        <Box sx={{ mb: 2.5, display: 'flex', gap: 1.5 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Поиск по названию…"
            value={searchDraft}
            onChange={(e) => setSearchDraft(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    {isSearchPending
                      ? <CircularProgress size={16} sx={{ color: 'text.disabled' }} />
                      : <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                    }
                  </InputAdornment>
                ),
                endAdornment: searchDraft ? (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={handleSearchClear} edge="end">
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              },
            }}
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
          />
          <FormControl size="small" sx={{ minWidth: 180, flexShrink: 0 }}>
            <Select
              value={sortValue}
              onChange={handleSortChange}
              sx={{ borderRadius: 3 }}
            >
              <MenuItem value="rating.kp|-1">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SouthIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  Рейтинг: выше
                </Box>
              </MenuItem>
              <MenuItem value="rating.kp|1">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <NorthIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  Рейтинг: ниже
                </Box>
              </MenuItem>
              <MenuItem value="year|-1">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SouthIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  Год: новее
                </Box>
              </MenuItem>
              <MenuItem value="year|1">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <NorthIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                  Год: старее
                </Box>
              </MenuItem>
              <MenuItem value="name|1">
                Название: <Box component="span" sx={{ fontSize: '0.75em', opacity: 0.6, ml: 0.5 }}>А – Я</Box>
              </MenuItem>
              <MenuItem value="name|-1">
                Название: <Box component="span" sx={{ fontSize: '0.75em', opacity: 0.6, ml: 0.5 }}>Я – А</Box>
              </MenuItem>
            </Select>
          </FormControl>
        </Box>

        {filtersIgnoredBySearch && (
          <Alert severity="info" sx={{ mb: 2, borderRadius: 3, alignItems: 'center' }}>
            При поиске по названию жанр, рейтинг и год не применяются — ограничение API
          </Alert>
        )}

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3, borderRadius: 4, alignItems: 'center' }}
            action={
              <Button color="inherit" size="small" onClick={handleRetry} sx={{ borderRadius: 2 }}>
                Повторить
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        <Grid container spacing={2.5}>
          {showSkeletons
            ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={i}>
                  <MovieCardSkeleton />
                </Grid>
              ))
            : movies.map((movie) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={movie.id}>
                  <MovieCard movie={movie} />
                </Grid>
              ))}
        </Grid>

        {loading && !showSkeletons && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress size={36} sx={{ color: 'primary.light' }} />
          </Box>
        )}

        {!loading && movies.length === 0 && !error && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" fontWeight={600}>
              Фильмы не найдены
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Попробуйте изменить параметры фильтров
            </Typography>
          </Box>
        )}

        <div ref={sentinelRef} style={{ height: 1 }} />
      </Grid>
    </Grid>
  );
}
