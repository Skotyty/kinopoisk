import { Grid, Typography, Box, Button } from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import MovieCard from '../components/MovieCard';
import { useHistory } from '../context/HistoryContext';

export default function HistoryPage() {
  const { history, clearHistory } = useHistory();

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" fontWeight={800} sx={{ color: 'primary.main' }}>
          История просмотров
          {history.length > 0 && (
            <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1.5, fontWeight: 400 }}>
              {history.length} {history.length === 1 ? 'фильм' : history.length < 5 ? 'фильма' : 'фильмов'}
            </Typography>
          )}
        </Typography>
        {history.length > 0 && (
          <Button
            size="small"
            startIcon={<DeleteOutlineIcon />}
            onClick={clearHistory}
            sx={{ color: 'text.secondary' }}
          >
            Очистить
          </Button>
        )}
      </Box>

      {history.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <HistoryIcon sx={{ fontSize: 56, color: 'text.secondary', opacity: 0.25, mb: 1.5 }} />
          <Typography variant="body1" color="text.secondary" fontWeight={600}>
            История пуста
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Здесь будут отображаться просмотренные фильмы
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {history.map((movie) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={movie.id}>
              <MovieCard movie={movie} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
