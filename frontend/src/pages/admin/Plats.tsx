import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { platsApi } from '../../api/plats';
import type { Plat } from '../../types';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { PageSpinner } from '../../components/Spinner';

type PlatForm = Omit<Plat, 'id'>;
const emptyForm: PlatForm = { nom: '', description: '', prix: 0 };

export default function Plats() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<{ open: boolean; plat?: Plat }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<Plat | null>(null);
  const [form, setForm] = useState<PlatForm>(emptyForm);

  const { data: plats = [], isLoading } = useQuery({
    queryKey: ['plats'],
    queryFn: platsApi.getAll,
  });

  const createMut = useMutation({
    mutationFn: platsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['plats'] }); close_(); },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }: { id: number; data: PlatForm }) => platsApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['plats'] }); close_(); },
  });

  const deleteMut = useMutation({
    mutationFn: platsApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['plats'] }); setDeleteTarget(null); },
  });

  const close_ = () => setModal({ open: false });
  const openCreate = () => { setForm(emptyForm); setModal({ open: true }); };
  const openEdit = (p: Plat) => {
    setForm({ nom: p.nom, description: p.description, prix: p.prix });
    setModal({ open: true, plat: p });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modal.plat) {
      updateMut.mutate({ id: modal.plat.id, data: form });
    } else {
      createMut.mutate(form);
    }
  };

  const filtered = plats.filter(
    (p) => `${p.nom} ${p.description}`.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) return <PageSpinner />;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">Menu & Plats</h1>
          <p className="text-sm text-gray-400 mt-1">{plats.length} plats au menu</p>
        </div>
        <button className="btn-primary" onClick={openCreate}>
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Ajouter un plat
        </button>
      </div>

      <div className="mb-4">
        <input
          className="input max-w-xs"
          placeholder="Rechercher un plat…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.length === 0 ? (
          <p className="col-span-full text-center py-16 text-gray-400">Aucun plat trouvé</p>
        ) : (
          filtered.map((plat) => (
            <div key={plat.id} className="card p-4 flex flex-col gap-3">
              <div className="h-2 w-10 rounded-full bg-terracotta-200" />
              <div>
                <p className="font-semibold text-mahogany-900">{plat.nom}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{plat.description}</p>
              </div>
              <p className="text-lg font-semibold text-terracotta-500 mt-auto">
                {plat.prix.toFixed(3)} TND
              </p>
              <div className="flex gap-2 pt-1 border-t border-cream-100">
                <button className="btn-ghost text-xs py-1.5 flex-1" onClick={() => openEdit(plat)}>
                  Modifier
                </button>
                <button
                  className="px-3 py-1.5 rounded-lg text-xs text-red-600 hover:bg-red-50 transition-colors flex-1"
                  onClick={() => setDeleteTarget(plat)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal
        open={modal.open}
        onClose={close_}
        title={modal.plat ? 'Modifier le plat' : 'Ajouter un plat'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Nom du plat</label>
            <input
              className="input" required
              value={form.nom}
              onChange={(e) => setForm((p) => ({ ...p, nom: e.target.value }))}
            />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea
              className="input min-h-[80px] resize-none"
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div>
            <label className="label">Prix (TND)</label>
            <input
              className="input" type="number" step="0.001" min="0" required
              value={form.prix}
              onChange={(e) => setForm((p) => ({ ...p, prix: Number(e.target.value) }))}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-cream-100">
            <button type="button" className="btn-secondary" onClick={close_}>Annuler</button>
            <button type="submit" className="btn-primary"
              disabled={createMut.isPending || updateMut.isPending}>
              {createMut.isPending || updateMut.isPending ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMut.mutate(deleteTarget.id)}
        message={`Supprimer le plat "${deleteTarget?.nom}" ?`}
        loading={deleteMut.isPending}
      />
    </div>
  );
}
