import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reservationsApi } from '../../api/reservations';
import { clientsApi } from '../../api/clients';
import type { Reservation } from '../../types';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { PageSpinner } from '../../components/Spinner';

type ReservForm = Omit<Reservation, 'id'>;
const emptyForm: ReservForm = { numeroTable: 1, capacite: 2, etat: 'RESERVEE', idClient: undefined };

const etatBadge: Record<string, string> = {
  LIBRE:    'badge-green',
  RESERVEE: 'badge-yellow',
  OCCUPEE:  'badge-red',
};

export default function Reservations() {
  const qc = useQueryClient();
  const [modal, setModal] = useState<{ open: boolean; reserv?: Reservation }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<Reservation | null>(null);
  const [form, setForm] = useState<ReservForm>(emptyForm);

  const { data: reservations = [], isLoading } = useQuery({
    queryKey: ['reservations'],
    queryFn: reservationsApi.getAll,
  });

  const { data: clients = [] } = useQuery({ queryKey: ['clients'], queryFn: clientsApi.getAll });

  const createMut = useMutation({
    mutationFn: reservationsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['reservations'] }); close_(); },
  });

  const deleteMut = useMutation({
    mutationFn: reservationsApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['reservations'] }); setDeleteTarget(null); },
  });

  const close_ = () => setModal({ open: false });
  const openCreate = () => { setForm(emptyForm); setModal({ open: true }); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMut.mutate(form);
  };

  const clientName = (id?: number) => {
    if (!id) return '—';
    const c = clients.find((c) => c.id === id);
    return c ? `${c.nom} (${c.telephone})` : `Client #${id}`;
  };

  if (isLoading) return <PageSpinner />;

  const libre = reservations.filter((r) => r.etat === 'LIBRE').length;
  const reservee = reservations.filter((r) => r.etat === 'RESERVEE').length;
  const occupee = reservations.filter((r) => r.etat === 'OCCUPEE').length;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Réservations</h1>
          <p className="text-sm text-gray-400 mt-1">
            <span className="text-green-700 font-medium">{libre} libres</span>
            {' · '}
            <span className="text-yellow-700 font-medium">{reservee} réservées</span>
            {' · '}
            <span className="text-red-600 font-medium">{occupee} occupées</span>
          </p>
        </div>
        <button className="btn-primary" onClick={openCreate}>
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Nouvelle réservation
        </button>
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Table n°</th>
                <th>Capacité</th>
                <th>État</th>
                <th>Client</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {reservations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-400">
                    Aucune réservation
                  </td>
                </tr>
              ) : (
                reservations.map((r) => (
                  <tr key={r.id}>
                    <td className="text-gray-400 font-mono text-xs">#{r.id}</td>
                    <td className="font-semibold">Table {r.numeroTable}</td>
                    <td>{r.capacite} personnes</td>
                    <td>
                      <span className={etatBadge[r.etat] ?? 'badge-gray'}>{r.etat}</span>
                    </td>
                    <td>{clientName(r.idClient)}</td>
                    <td>
                      <button
                        className="px-2 py-1.5 rounded-lg text-xs text-red-600 hover:bg-red-50 transition-colors"
                        onClick={() => setDeleteTarget(r)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal.open} onClose={close_} title="Nouvelle réservation">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Numéro de table</label>
              <input
                className="input" type="number" min="1" required
                value={form.numeroTable}
                onChange={(e) => setForm((p) => ({ ...p, numeroTable: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label className="label">Capacité</label>
              <input
                className="input" type="number" min="1" required
                value={form.capacite}
                onChange={(e) => setForm((p) => ({ ...p, capacite: Number(e.target.value) }))}
              />
            </div>
          </div>
          <div>
            <label className="label">État</label>
            <select
              className="input"
              value={form.etat}
              onChange={(e) =>
                setForm((p) => ({ ...p, etat: e.target.value as Reservation['etat'] }))
              }
            >
              <option value="LIBRE">LIBRE</option>
              <option value="RESERVEE">RESERVEE</option>
              <option value="OCCUPEE">OCCUPEE</option>
            </select>
          </div>
          <div>
            <label className="label">Client (optionnel)</label>
            <select
              className="input"
              value={form.idClient ?? ''}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  idClient: e.target.value ? Number(e.target.value) : undefined,
                }))
              }
            >
              <option value="">— Aucun —</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom} ({c.telephone})
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-cream-100">
            <button type="button" className="btn-secondary" onClick={close_}>Annuler</button>
            <button type="submit" className="btn-primary" disabled={createMut.isPending}>
              {createMut.isPending ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMut.mutate(deleteTarget.id)}
        message={`Supprimer la réservation de la table ${deleteTarget?.numeroTable} ?`}
        loading={deleteMut.isPending}
      />
    </div>
  );
}
