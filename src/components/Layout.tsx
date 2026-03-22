import { useRef, useEffect, useLayoutEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  Tooltip,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import MovieFilterIcon from '@mui/icons-material/MovieFilter';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HistoryIcon from '@mui/icons-material/History';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import ComparisonPanel from './ComparisonPanel';
import MoviesPage from '../pages/MoviesPage';
import { useComparison } from '../context/ComparisonContext';
import { useThemeMode } from '../context/ThemeModeContext';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { compared } = useComparison();
  const { mode, toggleMode } = useThemeMode();
  const theme = useTheme();
  const hoverBg = alpha(theme.palette.primary.main, 0.08);

  const isRoot = location.pathname === '/';

  const moviesScrollY = useRef(0);
  const prevIsRoot = useRef(isRoot);

  useEffect(() => {
    if (!isRoot) return;
    const onScroll = () => { moviesScrollY.current = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isRoot]);

  useLayoutEffect(() => {
    if (isRoot && !prevIsRoot.current) {
      window.scrollTo({ top: moviesScrollY.current, behavior: 'instant' as ScrollBehavior });
    }
    prevIsRoot.current = isRoot;
  }, [isRoot]);

  return (
    <Box sx={{ minHeight: '100vh', pb: compared.length > 0 ? '280px' : 0 }}>
      <AppBar position="sticky" elevation={0}>
        <Toolbar sx={{ gap: 0 }}>
          <MovieFilterIcon sx={{ mr: 0.5, color: 'primary.main' }} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              cursor: 'pointer',
              fontWeight: 800,
              color: 'primary.main',
            }}
            onClick={() => navigate('/')}
          >
            КиноПоиск
          </Typography>

          <Button
            onClick={() => navigate('/')}
            sx={{
              px: 1.5,
              color: isRoot ? 'primary.main' : 'text.secondary',
              fontWeight: isRoot ? 700 : 500,
              '&:hover': { bgcolor: hoverBg },
            }}
          >
            Фильмы
          </Button>
          <Button
            onClick={() => navigate('/favorites')}
            startIcon={<FavoriteIcon sx={{ fontSize: 16 }} />}
            sx={{
              px: 1.5,
              color: location.pathname === '/favorites' ? 'secondary.main' : 'text.secondary',
              fontWeight: location.pathname === '/favorites' ? 700 : 500,
              '&:hover': { bgcolor: alpha(theme.palette.secondary.main, 0.12) },
            }}
          >
            Избранное
          </Button>
          <Button
            onClick={() => navigate('/history')}
            startIcon={<HistoryIcon sx={{ fontSize: 16 }} />}
            sx={{
              px: 1.5,
              color: location.pathname === '/history' ? 'primary.main' : 'text.secondary',
              fontWeight: location.pathname === '/history' ? 700 : 500,
              '&:hover': { bgcolor: hoverBg },
            }}
          >
            История
          </Button>

          <Tooltip title={mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
            <IconButton
              onClick={toggleMode}
              color="inherit"
              sx={{ ml: 0.5, color: 'text.secondary' }}
              aria-label="переключить тему"
            >
              {mode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ display: isRoot ? 'block' : 'none' }}>
          <MoviesPage isVisible={isRoot} />
        </Box>

        {!isRoot && <Outlet />}
      </Container>

      <ComparisonPanel />
    </Box>
  );
}
