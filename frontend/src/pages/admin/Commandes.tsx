import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commandesApi } from '../../api/commandes';
import { platsApi } from '../../api/plats';
import { clientsApi } from '../../api/clients';
import type { Commande } from '../../types';
import ConfirmDialog from '../../components/ConfirmDialog';
import { PageSpinner } from '../../components/Spinner';

export default function Commandes() {
  const qc = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Commande | null>(null);
  const [search, setSearch] = useState('');

  const { data: commandes = [], isLoading } = useQuery({
    queryKey: ['commandes'],
    queryFn: commandesApi.getAll,
  });

  const { data: plats = [] } = useQuery({ queryKey: ['plats'], queryFn: platsApi.getAll });
  const { data: clients = [] } = useQuery({ queryKey: ['clients'], queryFn: clientsApi.getAll });

  const deleteMut = useMutation({
    mutationFn: commandesApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['commandes'] }); setDeleteTarget(null); },
  });

  const platName = (id: number) => plats.find((p) => p.id === id)?.nom ?? `#${id}`;
  const clientName = (id: number) => {
    const c = clients.find((c) => c.id === id);
    return c ? c.nom : `Client #${id}`;
  };

  const filtered = commandes.filter((c) => {
    const q = search.toLowerCase();
    return (
      clientName(c.idClient).toLowerCase().includes(q) ||
      platName(c.idPlat).toLowerCase().includes(q) ||
      String(c.id).includes(q)
    );
  });

  const totalCA = filtered.reduce((s, c) => s + c.prixUnitaire * c.quantite, 0);

  if (isLoading) return <PageSpinner />;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Commandes</h1>
          <p className="text-sm text-gray-400 mt-1">
            {filtered.length} commande{filtered.length !== 1 ? 's' : ''} — CA total:{' '}
            <span className="font-medium text-mahogany-800">{totalCA.toFixed(3)} TND</span>
          </p>
        </div>
      </div>

      <div className="mb-4">
        <input
          className="input max-w-xs"
          placeholder="Rechercher par client ou plat…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Client</th>
                <th>Plat</th>
                <th>Qté</th>
                <th>Prix unit.</th>
                <th>Total</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-gray-400">Aucune commande</td>
                </tr>
              ) : (
                filtered.map((cmd) => (
                  <tr key={cmd.id}>
                    <td className="text-gray-400 font-mono text-xs">#{cmd.id}</td>
                    <td className="font-medium">{clientName(cmd.idClient)}</td>
                    <td>{platName(cmd.idPlat)}</td>
                    <td>{cmd.quantite}</td>
                    <td>{cmd.prixUnitaire.toFixed(3)} TND</td>
                    <td className="font-semibold text-terracotta-600">
                      {(cmd.prixUnitaire * cmd.quantite).toFixed(3)} TND
                    </td>
                    <td className="text-xs text-gray-500 whitespace-nowrap">
                      {new Date(cmd.dateCommande).toLocaleString('fr-TN')}
                    </td>
                    <td>
                      <button
                        className="px-2 py-1.5 rounded-lg text-xs text-red-600 hover:bg-red-50 transition-colors"
                        onClick={() => setDeleteTarget(cmd)}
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

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMut.mutate(deleteTarget.id)}
        message={`Supprimer la commande #${deleteTarget?.id} ?`}
        loading={deleteMut.isPending}
      />
    </div>
  );
}
