import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Collapse,
  Box,
  Button,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';
import { alpha, useTheme } from '@mui/material/styles';
import { useComparison } from '../context/ComparisonContext';
import { PLACEHOLDER_POSTER } from '../constants/placeholder';

export default function ComparisonPanel() {
  const theme = useTheme();
  const { compared, clearComparison, toggleCompare } = useComparison();
  const [expanded, setExpanded] = useState(true);

  if (compared.length === 0) return null;

  const rows = [
    { label: 'Название', values: compared.map((m) => m.name || m.alternativeName || '—') },
    { label: 'Год выпуска', values: compared.map((m) => (m.year ? String(m.year) : '—')) },
    { label: 'Рейтинг КП', values: compared.map((m) => (m.rating?.kp ? m.rating.kp.toFixed(1) : '—')) },
    { label: 'Жанры', values: compared.map((m) => ((m.genres ?? []).length > 0 ? (m.genres ?? []).map((g) => g.name).join(', ') : '—')) },
    { label: 'Длительность', values: compared.map((m) => (m.movieLength ? `${m.movieLength} мин.` : '—')) },
  ];

  const glassBg = alpha(theme.palette.background.paper, 0.94);
  const headerBg = alpha(theme.palette.background.paper, 0.98);

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        left: 0,
        right: 0,
        zIndex: 1200,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        px: 2,
      }}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 860,
          maxHeight: expanded ? '60vh' : 'auto',
          overflow: 'auto',
          pointerEvents: 'all',
          boxShadow:
            theme.palette.mode === 'light'
              ? '0 8px 40px rgba(48,55,80,0.14)'
              : '0 8px 40px rgba(0,0,0,0.45)',
          backdropFilter: 'blur(20px)',
          bgcolor: glassBg,
          borderRadius: 3,
        }}
        elevation={0}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            py: 1.8,
            borderBottom: expanded ? '1px solid' : 'none',
            borderColor: 'divider',
            position: 'sticky',
            top: 0,
            bgcolor: headerBg,
            zIndex: 1,
            borderRadius: expanded ? '12px 12px 0 0' : 3,
          }}
        >
          <Typography variant="subtitle1" fontWeight={700} color="primary.main">
            Сравнение ({compared.length}/2)
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconButton size="small" onClick={() => setExpanded(!expanded)} sx={{ color: 'text.secondary' }}>
              {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
            <Button
              size="small"
              onClick={clearComparison}
              startIcon={<CloseIcon sx={{ fontSize: 16 }} />}
              sx={{ color: 'text.secondary', fontSize: '0.8rem', '&:hover': { color: 'secondary.main' } }}
            >
              Очистить
            </Button>
          </Box>
        </Box>

        <Collapse in={expanded}>
          <TableContainer sx={{ px: 2.5, pb: 2.5, pt: 1 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, color: 'text.secondary', width: 160 }}>Параметр</TableCell>
                  {compared.map((m) => (
                    <TableCell key={m.id} sx={{ fontWeight: 700, verticalAlign: 'top' }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        <Box
                          component="img"
                          src={m.poster?.previewUrl || m.poster?.url || PLACEHOLDER_POSTER}
                          alt={m.name || ''}
                          sx={{ width: 72, borderRadius: 1.5, display: 'block' }}
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Typography variant="body2" fontWeight={700} sx={{ lineHeight: 1.3 }}>
                            {m.name || m.alternativeName || '—'}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => toggleCompare(m)}
                            sx={{ color: 'text.secondary', flexShrink: 0, '&:hover': { color: 'secondary.main' } }}
                          >
                            <CloseIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Box>
                      </Box>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.label} sx={{ '&:last-child td': { borderBottom: 'none' } }}>
                    <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>{row.label}</TableCell>
                    {row.values.map((val, idx) => (
                      <TableCell key={idx}>{val}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Collapse>
      </Paper>
    </Box>
  );
}
