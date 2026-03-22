import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const theme = useTheme();
  const backdropColor = alpha(theme.palette.text.primary, theme.palette.mode === 'light' ? 0.2 : 0.45);
  const cancelHover = alpha(theme.palette.primary.main, 0.08);

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      slotProps={{
        backdrop: {
          sx: { backdropFilter: 'blur(6px)', bgcolor: backdropColor },
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 700, pb: 0.5 }}>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: 'text.secondary' }}>
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onCancel} sx={{ color: 'text.secondary', '&:hover': { bgcolor: cancelHover } }}>
          Отмена
        </Button>
        <Button onClick={onConfirm} variant="contained" color="primary" autoFocus>
          Подтвердить
        </Button>
      </DialogActions>
    </Dialog>
  );
}
