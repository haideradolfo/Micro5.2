import Modal from './Modal';

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message: string;
  loading?: boolean;
}

export default function ConfirmDialog({ open, onClose, onConfirm, message, loading }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Confirmer la suppression" size="sm">
      <p className="text-sm text-mahogany-800 mb-6">{message}</p>
      <div className="flex justify-end gap-2">
        <button className="btn-secondary" onClick={onClose} disabled={loading}>
          Annuler
        </button>
        <button className="btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? 'Suppression…' : 'Supprimer'}
        </button>
      </div>
    </Modal>
  );
}
