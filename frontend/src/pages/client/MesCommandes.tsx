import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commandesApi } from '../../api/commandes';
import { clientsApi } from '../../api/clients';
import { platsApi } from '../../api/plats';
import { useAuth } from '../../auth/AuthContext';
import { PageSpinner } from '../../components/Spinner';
import ConfirmDialog from '../../components/ConfirmDialog';
import { useState } from 'react';
import type { Commande } from '../../types';

export default function MesCommandes() {
  const { email } = useAuth();
  const qc = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Commande | null>(null);

  const { data: client, isLoading: loadingClient } = useQuery({
    queryKey: ['my-client', email],
    queryFn: () => clientsApi.getByEmail(email!),
    enabled: !!email,
  });

  const { data: commandes = [], isLoading: loadingCommandes } = useQuery({
    queryKey: ['my-commandes', client?.id],
    queryFn: () => commandesApi.getByClient(client!.id),
    enabled: !!client?.id,
  });

  const { data: plats = [] } = useQuery({ queryKey: ['plats'], queryFn: platsApi.getAll });

  const deleteMut = useMutation({
    mutationFn: commandesApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-commandes'] });
      setDeleteTarget(null);
    },
  });

  const platName = (id: number) => plats.find((p) => p.id === id)?.nom ?? `Plat #${id}`;

  if (loadingClient || loadingCommandes) return <PageSpinner />;

  const total = commandes.reduce((s, c) => s + c.prixUnitaire * c.quantite, 0);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="page-title">Mes commandes</h1>
          <p className="text-sm text-gray-400 mt-1">
            {commandes.length} commande{commandes.length !== 1 ? 's' : ''}
            {commandes.length > 0 && (
              <> — Total cumulé :{' '}
                <span className="font-medium text-mahogany-800">{total.toFixed(3)} TND</span>
              </>
            )}
          </p>
        </div>
      </div>

      {commandes.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-3xl mb-3">🍽️</p>
          <p className="font-medium text-mahogany-800 mb-1">Aucune commande</p>
          <p className="text-sm text-gray-400">Vous n'avez pas encore passé de commande.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {[...commandes].reverse().map((cmd) => (
            <div key={cmd.id} className="card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-terracotta-100 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-terracotta-600">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-mahogany-900 truncate">{platName(cmd.idPlat)}</p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {cmd.quantite} × {cmd.prixUnitaire.toFixed(3)} TND •{' '}
                  {new Date(cmd.dateCommande).toLocaleString('fr-TN')}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-semibold text-terracotta-500">
                  {(cmd.prixUnitaire * cmd.quantite).toFixed(3)} TND
                </p>
                <button
                  className="text-xs text-red-500 hover:underline mt-1"
                  onClick={() => setDeleteTarget(cmd)}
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
        message={`Annuler la commande de "${platName(deleteTarget?.idPlat ?? 0)}" ?`}
        loading={deleteMut.isPending}
      />
    </div>
  );
}
