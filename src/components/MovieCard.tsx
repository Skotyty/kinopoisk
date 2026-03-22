import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Chip,
  Box,
  Tooltip,
  Rating,
  Badge,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import type { Movie } from '../types/movie';
import { useFavorites } from '../context/FavoritesContext';
import { useComparison } from '../context/ComparisonContext';
import { useToast } from '../context/ToastContext';
import { PLACEHOLDER_POSTER } from '../constants/placeholder';
import ConfirmModal from './ConfirmModal';

function getRatingColor(rating: number): { bg: string; fg: string } {
  if (rating >= 7) return { bg: '#3bb33b', fg: '#fff' };
  if (rating >= 5) return { bg: '#e6a817', fg: '#fff' };
  return { bg: '#d44242', fg: '#fff' };
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const theme = useTheme();
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { isCompared, toggleCompare, compared: comparisonList } = useComparison();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const { showToast } = useToast();
  const favorite = isFavorite(movie.id);
  const compared = isCompared(movie.id);
  const compareIndex = comparisonList.findIndex((m) => m.id === movie.id);
  const rating = movie.rating?.kp ?? 0;
  const displayName = movie.name || movie.alternativeName || 'Без названия';

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorite) {
      removeFavorite(movie.id);
      showToast(`«${displayName}» удалён из избранного`, 'info');
    } else {
      setConfirmOpen(true);
    }
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleCompare(movie);
  };

  const { bg: ratingBg, fg: ratingFg } = getRatingColor(rating);

  return (
    <>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          overflow: 'hidden',
          position: 'relative',
          animation: 'fadeInUp 0.3s ease both',
          '@keyframes fadeInUp': {
            from: { opacity: 0, transform: 'translateY(12px)' },
            to:   { opacity: 1, transform: 'translateY(0)' },
          },
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow:
              theme.palette.mode === 'light'
                ? '0 8px 24px rgba(48,55,80,0.12)'
                : '0 8px 24px rgba(0,0,0,0.35)',
            '& .card-poster': {
              transform: 'scale(1.03)',
            },
          },
        }}
        onClick={() => navigate(`/movie/${movie.id}`)}
      >
        {rating > 0 && (
          <Chip
            label={rating.toFixed(1)}
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              zIndex: 2,
              fontWeight: 800,
              fontSize: '0.78rem',
              bgcolor: ratingBg,
              color: ratingFg,
            }}
          />
        )}

        <CardMedia
          component="img"
          className="card-poster"
          image={movie.poster?.previewUrl || movie.poster?.url || PLACEHOLDER_POSTER}
          alt={displayName}
          loading="lazy"
          sx={{
            aspectRatio: '2 / 3',
            width: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            transition: 'transform 0.3s ease',
          }}
        />

        <CardContent sx={{ flexGrow: 1, pb: 0.5, pt: 1.5 }}>
          <Typography variant="subtitle1" fontWeight={700} noWrap title={displayName}>
            {displayName}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.3 }}>
            {movie.year && (
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                {movie.year}
              </Typography>
            )}
            {rating > 0 && (
              <Rating
                value={rating / 2}
                precision={0.1}
                size="small"
                readOnly
                sx={{ '& .MuiRating-iconFilled': { color: 'primary.main' } }}
              />
            )}
          </Box>
        </CardContent>

        <CardActions sx={{ justifyContent: 'space-between', px: 1.5, pb: 1, pt: 0 }}>
          <Tooltip title={favorite ? 'Убрать из избранного' : 'В избранное'} arrow>
            <IconButton
              onClick={handleFavoriteClick}
              size="small"
              sx={{
                color: favorite ? 'secondary.main' : 'text.secondary',
                transition: 'color 0.15s, transform 0.15s',
                '&:hover': { color: 'secondary.main', transform: 'scale(1.15)' },
              }}
            >
              {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title={compared ? 'Убрать из сравнения' : 'Сравнить'} arrow>
            <IconButton
              onClick={handleCompareClick}
              size="small"
              sx={{
                color: compared ? 'primary.main' : 'text.secondary',
                transition: 'color 0.15s, transform 0.15s',
                '&:hover': { color: 'primary.light', transform: 'scale(1.15)' },
              }}
            >
              <Badge
                badgeContent={compared ? compareIndex + 1 : 0}
                color="primary"
                sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 16, height: 16, p: 0 } }}
              >
                <CompareArrowsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </CardActions>
      </Card>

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
    </>
  );
}
