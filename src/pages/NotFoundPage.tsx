import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 2, textAlign: 'center' }}>
      <SentimentDissatisfiedIcon sx={{ fontSize: 72, color: 'text.secondary', opacity: 0.3 }} />
      <Typography variant="h4" fontWeight={800} color="text.secondary">
        404
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Страница не найдена
      </Typography>
      <Button variant="contained" onClick={() => navigate('/')}>
        На главную
      </Button>
    </Box>
  );
}
