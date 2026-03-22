import { useState } from 'react';
import { Grid, Typography, Box, Pagination } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MovieCard from '../components/MovieCard';
import { useFavorites } from '../context/FavoritesContext';
import { FAVORITES_PER_PAGE } from '../constants/config';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(favorites.length / FAVORITES_PER_PAGE);
  const start = (page - 1) * FAVORITES_PER_PAGE;
  const visible = favorites.slice(start, start + FAVORITES_PER_PAGE);

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 112px)' }}>
      <Typography variant="h5" fontWeight={800} sx={{ mb: 3, color: 'primary.main' }}>
        Избранное
        {favorites.length > 0 && (
          <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1.5, fontWeight: 400 }}>
            {favorites.length} {favorites.length === 1 ? 'фильм' : favorites.length < 5 ? 'фильма' : 'фильмов'}
          </Typography>
        )}
      </Typography>

      {favorites.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <FavoriteBorderIcon sx={{ fontSize: 56, color: 'text.secondary', opacity: 0.25, mb: 1.5 }} />
          <Typography variant="body1" color="text.secondary" fontWeight={600}>
            Список избранных пуст
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Добавляйте фильмы нажатием на сердечко
          </Typography>
        </Box>
      ) : (
        <>
          <Grid container spacing={2}>
            {visible.map((movie) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={movie.id}>
                <MovieCard movie={movie} />
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 'auto', pt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                shape="rounded"
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
}
