import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Alert,
  Button,
  Paper,
  Rating,
  IconButton,
  Tooltip,
  Grid,
  Breadcrumbs,
  Link,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import ShareIcon from '@mui/icons-material/Share';
import { fetchMovieById } from '../api/kinopoisk';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';
import { useToast } from '../context/ToastContext';
import { useHistory } from '../context/HistoryContext';
import { useMovieCache } from '../context/MovieCacheContext';
import { PLACEHOLDER_POSTER } from '../constants/placeholder';
import ConfirmModal from '../components/ConfirmModal';
import type { Movie } from '../types/movie';

function getRatingColor(rating: number): string {
  if (rating >= 7) return '#3bb33b';
  if (rating >= 5) return '#e6a817';
  return '#d44242';
}

export default function MovieDetailPage() {
  const theme = useTheme();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { isCompared, toggleCompare } = useComparison();
  const { showToast } = useToast();
  const { addToHistory } = useHistory();
  const { getCachedMovie, cacheMovie } = useMovieCache();

  const numId = id ? Number(id) : null;
  const cached = numId != null ? getCachedMovie(numId) : undefined;

  const [movie, setMovie] = useState<Movie | null>(cached ?? null);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (!numId) return;
    let cancelled = false;

    const fromCache = getCachedMovie(numId);
    if (fromCache) {
      addToHistory(fromCache);
    }

    fetchMovieById(numId)
      .then((m) => {
        if (cancelled) return;
        setMovie(m);
        cacheMovie(m);
        if (!fromCache) addToHistory(m);
      })
      .catch((err) => {
        if (cancelled || fromCache) return;
        setError(err instanceof Error ? err.message : 'Ошибка загрузки');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [numId, getCachedMovie, cacheMovie, addToHistory]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress sx={{ color: 'primary.main' }} />
      </Box>
    );
  }

  if (error || !movie) {
    return (
      <Box>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
          Назад
        </Button>
        <Alert severity="error">{error || 'Фильм не найден'}</Alert>
      </Box>
    );
  }

  const displayName = movie.name || movie.alternativeName || 'Без названия';
  const favorite = isFavorite(movie.id);
  const compared = isCompared(movie.id);
  const rating = movie.rating?.kp ?? 0;

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(movie.id);
      showToast(`«${displayName}» удалён из избранного`, 'info');
    } else {
      setConfirmOpen(true);
    }
  };

  const releaseDate =
    movie.premiere?.russia || movie.premiere?.world
      ? new Date(
          (movie.premiere.russia || movie.premiere.world)!
        ).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
      : movie.year
        ? String(movie.year)
        : '—';

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Tooltip title="Назад" arrow>
          <IconButton onClick={handleBack} size="small" sx={{ color: 'text.secondary' }}>
            <ArrowBackIcon />
          </IconButton>
        </Tooltip>
        <Breadcrumbs>
          <Link
            component={RouterLink}
            to="/"
            underline="hover"
            color="text.secondary"
            sx={{ fontSize: '0.875rem' }}
          >
            Фильмы
          </Link>
          <Typography color="text.primary" sx={{ fontSize: '0.875rem' }} noWrap>
            {displayName}
          </Typography>
        </Breadcrumbs>
      </Box>

      <Paper sx={{ p: { xs: 2, md: 3.5 } }} elevation={0}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              component="img"
              src={movie.poster?.url || movie.poster?.previewUrl || PLACEHOLDER_POSTER}
              alt={displayName}
              sx={{
                width: '100%',
                maxHeight: 560,
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow:
                  theme.palette.mode === 'light'
                    ? '0 4px 20px rgba(48,55,80,0.1)'
                    : '0 4px 20px rgba(0,0,0,0.35)',
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography variant="h4" fontWeight={800} sx={{ lineHeight: 1.2 }}>
                {displayName}
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0, ml: 2 }}>
                <Tooltip title={favorite ? 'Убрать из избранного' : 'Добавить в избранное'} arrow>
                  <IconButton
                    onClick={handleFavoriteClick}
                    sx={{
                      color: favorite ? 'secondary.main' : 'text.secondary',
                      '&:hover': { transform: 'scale(1.1)', color: 'secondary.main' },
                      transition: 'all 0.15s',
                    }}
                  >
                    {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Tooltip>
                <Tooltip title={compared ? 'Убрать из сравнения' : 'Добавить к сравнению'} arrow>
                  <IconButton
                    onClick={() => toggleCompare(movie)}
                    sx={{
                      color: compared ? 'primary.main' : 'text.secondary',
                      '&:hover': { transform: 'scale(1.1)' },
                      transition: 'all 0.15s',
                    }}
                  >
                    <CompareArrowsIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Скопировать ссылку" arrow>
                  <IconButton
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      showToast('Ссылка скопирована', 'info');
                    }}
                    sx={{ color: 'text.secondary', '&:hover': { transform: 'scale(1.1)' }, transition: 'all 0.15s' }}
                  >
                    <ShareIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {movie.alternativeName && movie.name && (
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1.5 }}>
                {movie.alternativeName}
              </Typography>
            )}

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5, flexWrap: 'wrap' }}>
              {rating > 0 && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Chip
                    label={rating.toFixed(1)}
                    sx={{
                      bgcolor: getRatingColor(rating),
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: '1rem',
                      height: 36,
                      px: 0.5,
                      borderRadius: 2,
                    }}
                  />
                  <Rating
                    value={rating / 2}
                    precision={0.1}
                    readOnly
                    sx={{ '& .MuiRating-iconFilled': { color: getRatingColor(rating) } }}
                  />
                </Box>
              )}
              {(movie.rating?.imdb ?? 0) > 0 && (() => {
                const imdb = movie.rating!.imdb!;
                return (
                  <Chip
                    label={`IMDb ${imdb.toFixed(1)}`}
                    size="small"
                    sx={{
                      bgcolor: alpha(getRatingColor(imdb), 0.15),
                      color: getRatingColor(imdb),
                      fontWeight: 700,
                      border: `1px solid ${alpha(getRatingColor(imdb), 0.3)}`,
                    }}
                  />
                );
              })()}
            </Box>

            <InfoRow label="Дата выхода" value={releaseDate} />
            {movie.movieLength && <InfoRow label="Длительность" value={`${movie.movieLength} мин.`} />}

            {movie.genres.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 0.5 }}>
                  Жанры
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {movie.genres.map((g) => (
                    <Chip
                      key={g.name}
                      label={g.name}
                      size="small"
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.12),
                        color: 'text.primary',
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            {movie.countries && movie.countries.length > 0 && (
              <InfoRow label="Страны" value={movie.countries.map((c) => c.name).join(', ')} />
            )}

            {movie.description && (
              <Box sx={{ mt: 2.5 }}>
                <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 0.5 }}>
                  Описание
                </Typography>
                <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                  {movie.description}
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Paper>

      <ConfirmModal
        open={confirmOpen}
        title="Добавить в избранное"
        message={`Добавить фильм «${displayName}» в список избранных?`}
        onConfirm={() => {
          addFavorite(movie);
          setConfirmOpen(false);
          showToast(`«${displayName}» добавлен в избранное`);
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </Box>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ mb: 0.2 }}>
        {label}
      </Typography>
      <Typography variant="body1">{value}</Typography>
    </Box>
  );
}
