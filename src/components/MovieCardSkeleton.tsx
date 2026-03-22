import { Card, Skeleton, Box } from '@mui/material';

export default function MovieCardSkeleton() {
  return (
    <Card sx={{ height: '100%', overflow: 'hidden' }} elevation={0}>
      <Box sx={{ aspectRatio: '2 / 3', width: '100%', position: 'relative' }}>
        <Skeleton variant="rectangular" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </Box>
      <Box sx={{ p: 1.5, pb: 0.5 }}>
        <Skeleton variant="text" width="80%" height={24} />
        <Skeleton variant="text" width="50%" height={20} />
      </Box>
      <Box sx={{ px: 1.5, pb: 1.5, display: 'flex', justifyContent: 'space-between' }}>
        <Skeleton variant="circular" width={32} height={32} />
        <Skeleton variant="circular" width={32} height={32} />
      </Box>
    </Card>
  );
}
