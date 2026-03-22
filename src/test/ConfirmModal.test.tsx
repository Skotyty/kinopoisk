import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ConfirmModal from '../components/ConfirmModal';

const renderModal = (open = true, onConfirm = vi.fn(), onCancel = vi.fn()) =>
  render(
    <ConfirmModal
      open={open}
      title="Добавить в избранное"
      message="Добавить фильм?"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );

describe('ConfirmModal', () => {
  it('renders title and message when open', () => {
    renderModal();
    expect(screen.getByText('Добавить в избранное')).toBeInTheDocument();
    expect(screen.getByText('Добавить фильм?')).toBeInTheDocument();
  });

  it('calls onConfirm when confirm button clicked', async () => {
    const onConfirm = vi.fn();
    renderModal(true, onConfirm);
    await userEvent.click(screen.getByText('Подтвердить'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('calls onCancel when cancel button clicked', async () => {
    const onCancel = vi.fn();
    renderModal(true, vi.fn(), onCancel);
    await userEvent.click(screen.getByText('Отмена'));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('does not render content when closed', () => {
    renderModal(false);
    expect(screen.queryByText('Добавить в избранное')).not.toBeInTheDocument();
  });
});
