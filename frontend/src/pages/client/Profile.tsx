import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientsApi } from '../../api/clients';
import { useAuth } from '../../auth/AuthContext';
import { PageSpinner } from '../../components/Spinner';
import type { Client } from '../../types';

export default function Profile() {
  const { email, fullName } = useAuth();
  const qc = useQueryClient();

  const { data: client, isLoading } = useQuery({
    queryKey: ['my-client', email],
    queryFn: () => clientsApi.getByEmail(email!),
    enabled: !!email,
  });

  const [form, setForm] = useState({ nom: '', email: email ?? '', telephone: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (client) {
      setForm({ nom: client.nom, email: client.email, telephone: client.telephone });
    } else if (fullName) {
      setForm((f) => ({ ...f, nom: fullName }));
    }
  }, [client, fullName]);

  const createMut = useMutation({
    mutationFn: (data: Omit<Client, 'id'>) => clientsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-client', email] });
      setSaved(true);
    },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Omit<Client, 'id'> }) =>
      clientsApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-client', email] });
      setSaved(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);
    if (client) {
      updateMut.mutate({ id: client.id, data: form });
    } else {
      createMut.mutate(form);
    }
  };

  const isPending = createMut.isPending || updateMut.isPending;

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center text-2xl font-bold">
          {form.nom?.[0]?.toUpperCase() ?? '?'}
        </div>
        <div>
          <h1 className="page-title">{form.nom || 'Mon profil'}</h1>
          <p className="text-sm text-gray-400">{email}</p>
        </div>
      </div>

      {!client && (
        <div className="mb-6 p-4 rounded-xl bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm">
          Vous n'avez pas encore de profil client. Remplissez le formulaire ci-dessous pour en créer un.
        </div>
      )}

      {saved && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm font-medium">
          Profil mis à jour avec succès.
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div>
          <label className="label">Nom complet</label>
          <input
            className="input"
            required
            value={form.nom}
            onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))}
          />
        </div>
        <div>
          <label className="label">Email</label>
          <input
            className="input"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div>
          <label className="label">Téléphone</label>
          <input
            className="input"
            required
            placeholder="ex : +216 20 000 000"
            value={form.telephone}
            onChange={(e) => setForm((f) => ({ ...f, telephone: e.target.value }))}
          />
        </div>

        <button type="submit" className="btn-primary w-full py-3" disabled={isPending}>
          {isPending
            ? 'Enregistrement…'
            : client
            ? 'Mettre à jour le profil'
            : 'Créer mon profil'}
        </button>
      </form>

      {client && (
        <p className="text-xs text-gray-400 text-center mt-4">
          Identifiant client : #{client.id}
        </p>
      )}
    </div>
  );
}
