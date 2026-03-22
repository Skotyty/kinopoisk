import { useState, useEffect } from 'react';
import {
  Box,
  Chip,
  Slider,
  Typography,
  Button,
  Paper,
  Stack,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import TuneIcon from '@mui/icons-material/Tune';
import { paletteColors } from '../theme/colors';
import { GENRES, DEFAULT_FILTERS, type MovieFilters as FiltersType } from '../types/movie';
import { MIN_YEAR, MIN_RATING, MAX_RATING } from '../constants/config';

interface MovieFiltersProps {
  filters: FiltersType;
  onApply: (filters: FiltersType) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export default function MovieFilters({ filters, onApply }: MovieFiltersProps) {
  const theme = useTheme();
  const [local, setLocal] = useState<FiltersType>(filters);

  useEffect(() => {
    setLocal(filters);
  }, [filters]);

  const toggleGenre = (genre: string) => {
    setLocal((prev) => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter((g) => g !== genre)
        : [...prev.genres, genre],
    }));
  };

  const handleRatingChange = (_: Event, value: number | number[]) => {
    if (Array.isArray(value)) {
      setLocal((prev) => ({ ...prev, ratingFrom: value[0], ratingTo: value[1] }));
    }
  };

  const handleYearChange = (_: Event, value: number | number[]) => {
    if (Array.isArray(value)) {
      setLocal((prev) => ({ ...prev, yearFrom: value[0], yearTo: value[1] }));
    }
  };

  const handleApply = () => onApply(local);
  const handleReset = () => onApply(DEFAULT_FILTERS);

  const chipUnselectedBg = alpha(theme.palette.primary.main, 0.08);
  const chipBorder = alpha(theme.palette.primary.main, 0.2);

  return (
    <Paper
      sx={{
        p: 2,
        mb: 3,
        position: 'sticky',
        top: 76,
      }}
      elevation={0}
    >
      <Stack spacing={2.5}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TuneIcon sx={{ color: 'primary.main', fontSize: 20 }} />
          <Typography variant="subtitle1" fontWeight={700}>
            Фильтры
          </Typography>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
            Жанры
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6 }}>
            {GENRES.map((genre) => {
              const selected = local.genres.includes(genre);
              return (
                <Chip
                  key={genre}
                  label={genre}
                  size="small"
                  onClick={() => toggleGenre(genre)}
                  sx={{
                    fontSize: '0.75rem',
                    transition: 'all 0.15s ease',
                    bgcolor: selected ? 'primary.main' : chipUnselectedBg,
                    color: selected ? paletteColors.ink : 'text.secondary',
                    border: '1px solid',
                    borderColor: selected ? 'primary.main' : chipBorder,
                    '&:hover': {
                      bgcolor: selected ? 'primary.dark' : alpha(theme.palette.primary.main, 0.14),
                    },
                  }}
                />
              );
            })}
          </Box>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 600 }}>
            Рейтинг: {local.ratingFrom} — {local.ratingTo}
          </Typography>
          <Box sx={{ px: 0.5 }}>
            <Slider
              value={[local.ratingFrom, local.ratingTo]}
              onChange={handleRatingChange}
              valueLabelDisplay="auto"
              min={MIN_RATING}
              max={MAX_RATING}
              step={0.5}
            />
          </Box>
        </Box>

        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 600 }}>
            Год выпуска: {local.yearFrom} — {local.yearTo}
          </Typography>
          <Box sx={{ px: 0.5 }}>
            <Slider
              value={[local.yearFrom, local.yearTo]}
              onChange={handleYearChange}
              valueLabelDisplay="auto"
              min={MIN_YEAR}
              max={CURRENT_YEAR}
              step={1}
            />
          </Box>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button variant="contained" color="primary" onClick={handleApply} fullWidth>
            Применить
          </Button>
          <Button
            variant="outlined"
            onClick={handleReset}
            fullWidth
            sx={{
              borderColor: chipBorder,
              color: 'text.secondary',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: alpha(theme.palette.primary.main, 0.06),
              },
            }}
          >
            Сбросить
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
