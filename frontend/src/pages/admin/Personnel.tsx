import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { personnelApi } from '../../api/personnel';
import type { Employe, CreateEmployeDto, Role } from '../../types';
import Modal from '../../components/Modal';
import ConfirmDialog from '../../components/ConfirmDialog';
import { PageSpinner } from '../../components/Spinner';

const ROLES: Role[] = ['DIRECTEUR', 'MANAGER', 'ADMIN', 'EMPLOYE', 'STAGIAIRE'];

const roleBadge: Record<Role, string> = {
  DIRECTEUR: 'badge-blue',
  MANAGER:   'badge-yellow',
  ADMIN:     'badge-red',
  EMPLOYE:   'badge-green',
  STAGIAIRE: 'badge-gray',
};

const emptyForm: CreateEmployeDto = {
  nom: '', prenom: '', email: '', telephone: '', poste: '',
  role: 'EMPLOYE', salaire: 0, dateEmbauche: '', departement: '',
  actif: true, adresse: '',
};

export default function Personnel() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<{ open: boolean; employe?: Employe }>({ open: false });
  const [deleteTarget, setDeleteTarget] = useState<Employe | null>(null);
  const [form, setForm] = useState<CreateEmployeDto>(emptyForm);

  const { data: employes = [], isLoading } = useQuery({
    queryKey: ['personnel'],
    queryFn: personnelApi.getAll,
  });

  const createMut = useMutation({
    mutationFn: personnelApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['personnel'] }); closeModal(); },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateEmployeDto> }) =>
      personnelApi.update(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['personnel'] }); closeModal(); },
  });

  const deleteMut = useMutation({
    mutationFn: personnelApi.delete,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['personnel'] }); setDeleteTarget(null); },
  });

  const openCreate = () => { setForm(emptyForm); setModal({ open: true }); };
  const openEdit = (e: Employe) => {
    setForm({
      nom: e.nom, prenom: e.prenom, email: e.email, telephone: e.telephone,
      poste: e.poste, role: e.role, salaire: e.salaire,
      dateEmbauche: e.dateEmbauche.split('T')[0],
      departement: e.departement ?? '', actif: e.actif, adresse: e.adresse ?? '',
    });
    setModal({ open: true, employe: e });
  };
  const closeModal = () => setModal({ open: false });

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (modal.employe) {
      updateMut.mutate({ id: modal.employe._id, data: form });
    } else {
      createMut.mutate(form);
    }
  };

  const filtered = employes.filter(
    (e) =>
      `${e.nom} ${e.prenom} ${e.email} ${e.poste}`.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) return <PageSpinner />;

  const isPending = createMut.isPending || updateMut.isPending;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="page-title">Personnel</h1>
        <button className="btn-primary" onClick={openCreate}>
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Nouvel employé
        </button>
      </div>

      <div className="card">
        <div className="px-4 py-3 border-b border-cream-200">
          <input
            className="input max-w-xs"
            placeholder="Rechercher…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Employé</th>
                <th>Poste</th>
                <th>Département</th>
                <th>Rôle</th>
                <th>Salaire</th>
                <th>Statut</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-gray-400">
                    Aucun employé trouvé
                  </td>
                </tr>
              ) : (
                filtered.map((emp) => (
                  <tr key={emp._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center text-sm font-semibold shrink-0">
                          {emp.prenom[0]}{emp.nom[0]}
                        </div>
                        <div>
                          <p className="font-medium">{emp.prenom} {emp.nom}</p>
                          <p className="text-xs text-gray-400">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>{emp.poste}</td>
                    <td>{emp.departement ?? '—'}</td>
                    <td>
                      <span className={roleBadge[emp.role]}>{emp.role}</span>
                    </td>
                    <td className="font-medium">{emp.salaire.toLocaleString('fr-TN')} TND</td>
                    <td>
                      <span className={emp.actif ? 'badge-green' : 'badge-red'}>
                        {emp.actif ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          className="btn-ghost p-1.5 text-xs"
                          onClick={() => openEdit(emp)}
                        >
                          Modifier
                        </button>
                        <button
                          className="px-2 py-1.5 rounded-lg text-xs text-red-600 hover:bg-red-50 transition-colors"
                          onClick={() => setDeleteTarget(emp)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      <Modal
        open={modal.open}
        onClose={closeModal}
        title={modal.employe ? "Modifier l'employ\u00e9" : 'Nouvel employ\u00e9'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          {[
            { name: 'nom', label: 'Nom', type: 'text', required: true },
            { name: 'prenom', label: 'Prénom', type: 'text', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'telephone', label: 'Téléphone', type: 'text', required: true },
            { name: 'poste', label: 'Poste', type: 'text', required: true },
            { name: 'salaire', label: 'Salaire (TND)', type: 'number', required: true },
            { name: 'dateEmbauche', label: "Date d'embauche", type: 'date', required: true },
            { name: 'departement', label: 'Département', type: 'text' },
            { name: 'adresse', label: 'Adresse', type: 'text' },
          ].map((f) => (
            <div key={f.name} className={f.name === 'adresse' ? 'col-span-2' : ''}>
              <label className="label">{f.label}</label>
              <input
                className="input"
                type={f.type}
                required={f.required}
                value={String(form[f.name as keyof CreateEmployeDto] ?? '')}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    [f.name]: f.type === 'number' ? Number(e.target.value) : e.target.value,
                  }))
                }
              />
            </div>
          ))}

          <div>
            <label className="label">Rôle</label>
            <select
              className="input"
              value={form.role}
              onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value as Role }))}
            >
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2 pt-5">
            <input
              type="checkbox"
              id="actif"
              checked={form.actif ?? true}
              onChange={(e) => setForm((prev) => ({ ...prev, actif: e.target.checked }))}
              className="w-4 h-4 accent-terracotta-500"
            />
            <label htmlFor="actif" className="text-sm text-mahogany-800">Employé actif</label>
          </div>

          <div className="col-span-2 flex justify-end gap-2 pt-2 border-t border-cream-100">
            <button type="button" className="btn-secondary" onClick={closeModal}>Annuler</button>
            <button type="submit" className="btn-primary" disabled={isPending}>
              {isPending ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && deleteMut.mutate(deleteTarget._id)}
        message={`Supprimer ${deleteTarget?.prenom} ${deleteTarget?.nom} ?`}
        loading={deleteMut.isPending}
      />
    </div>
  );
}
