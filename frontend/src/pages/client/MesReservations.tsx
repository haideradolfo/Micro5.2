import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reservationsApi } from '../../api/reservations';
import { clientsApi } from '../../api/clients';
import { useAuth } from '../../auth/AuthContext';
import { PageSpinner } from '../../components/Spinner';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useState } from 'react';
import type { Reservation } from '../../types';
import { Link } from 'react-router-dom';

const etatBadge: Record<string, string> = {
  LIBRE:    'badge-green',
  RESERVEE: 'badge-yellow',
  OCCUPEE:  'badge-red',
};

export default function MesReservations() {
  const { email } = useAuth();
  const qc = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Reservation | null>(null);

  const { data: client, isLoading: loadingClient } = useQuery({
    queryKey: ['my-client', email],
    queryFn: () => clientsApi.getByEmail(email!),
    enabled: !!email,
  });

  const { data: reservations = [], isLoading: loadingRes } = useQuery({
    queryKey: ['my-reservations', client?.id],
    queryFn: () => reservationsApi.getByClient(client!.id),
    enabled: !!client?.id,
  });

  const deleteMut = useMutation({
    mutationFn: reservationsApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-reservations'] });
      setDeleteTarget(null);
    },
  });

  if (loadingClient || loadingRes) return <PageSpinner />;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="page-title">Mes réservations</h1>
          <p className="text-sm text-gray-400 mt-1">
            {reservations.length} réservation{reservations.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Link to="/client/reserver" className="btn-primary">
          Nouvelle réservation
        </Link>
      </div>

      {reservations.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-3xl mb-3">🪑</p>
          <p className="font-medium text-mahogany-800 mb-1">Aucune réservation</p>
          <p className="text-sm text-gray-400 mb-6">
            Vous n'avez pas encore réservé de table.
          </p>
          <Link to="/client/reserver" className="btn-primary">
            Réserver maintenant
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reservations.map((r) => (
            <div key={r.id} className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-olive-500/10 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-olive-600">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-medium text-mahogany-900">Table n°{r.numeroTable}</p>
                <p className="text-xs text-gray-400 mt-0.5">{r.capacite} personne{r.capacite > 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className={etatBadge[r.etat] ?? 'badge-gray'}>{r.etat}</span>
                <button
                  className="text-xs text-red-500 hover:underline"
                  onClick={() => setDeleteTarget(r)}
                >
                  Annuler
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMut.mutate(deleteTarget.id)}
        message={`Annuler la réservation de la table n°${deleteTarget?.numeroTable} ?`}
        loading={deleteMut.isPending}
      />
    </div>
  );
}
