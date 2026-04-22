import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { platsApi } from '../../api/plats';
import { clientsApi } from '../../api/clients';
import { commandesApi } from '../../api/commandes';
import { useAuth } from '../../auth/AuthContext';
import { PageSpinner } from '../../components/Spinner';
import type { Plat } from '../../types';

export default function Commander() {
  const { email } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedPlatId, setSelectedPlatId] = useState<number | ''>(
    location.state?.platId ?? '',
  );
  const [quantite, setQuantite] = useState(1);
  const [success, setSuccess] = useState(false);

  const { data: plats = [], isLoading: loadingPlats } = useQuery({
    queryKey: ['plats'],
    queryFn: platsApi.getAll,
  });

  const { data: client, isLoading: loadingClient } = useQuery({
    queryKey: ['my-client', email],
    queryFn: () => clientsApi.getByEmail(email!),
    enabled: !!email,
  });

  const selectedPlat: Plat | undefined = plats.find((p) => p.id === selectedPlatId);
  const total = selectedPlat ? selectedPlat.prix * quantite : 0;

  useEffect(() => {
    if (location.state?.platId) setSelectedPlatId(location.state.platId);
  }, [location.state?.platId]);

  const createMut = useMutation({
    mutationFn: commandesApi.create,
    onSuccess: () => {
      setSuccess(true);
      setSelectedPlatId('');
      setQuantite(1);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!client || !selectedPlat) return;

    createMut.mutate({
      idClient: client.id,
      idPlat: selectedPlat.id,
      quantite,
      prixUnitaire: selectedPlat.prix,
    });
  };

  if (loadingPlats || loadingClient) return <PageSpinner />;

  if (!client) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center">
        <p className="text-mahogany-800 font-medium mb-2">Compte client introuvable</p>
        <p className="text-sm text-gray-400 mb-5">
          Votre profil client n'existe pas encore. Créez-le depuis votre espace profil.
        </p>
        <button className="btn-primary" onClick={() => navigate('/client/profile')}>
          Créer mon profil
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <h1 className="page-title mb-1">Passer une commande</h1>
      <p className="text-sm text-gray-400 mb-8">Commande pour : <span className="font-medium text-mahogany-800">{client.nom}</span></p>

      {success && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-start gap-3">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 shrink-0 text-green-500 mt-0.5">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="font-medium">Commande passée avec succès !</p>
            <button className="text-green-700 underline text-xs mt-1" onClick={() => navigate('/client/mes-commandes')}>
              Voir mes commandes
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div>
          <label className="label">Choisir un plat</label>
          <select
            className="input"
            required
            value={selectedPlatId}
            onChange={(e) => setSelectedPlatId(Number(e.target.value))}
          >
            <option value="">— Sélectionnez un plat —</option>
            {plats.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nom} — {p.prix.toFixed(3)} TND
              </option>
            ))}
          </select>
        </div>

        {selectedPlat && (
          <div className="p-3 rounded-lg bg-cream-100 text-sm text-mahogany-800">
            <p className="font-medium">{selectedPlat.nom}</p>
            <p className="text-gray-400 mt-0.5 text-xs">{selectedPlat.description}</p>
          </div>
        )}

        <div>
          <label className="label">Quantité</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="w-9 h-9 rounded-lg border border-cream-300 flex items-center justify-center text-mahogany-800 hover:bg-cream-200 transition-colors disabled:opacity-40"
              onClick={() => setQuantite((q) => Math.max(1, q - 1))}
              disabled={quantite <= 1}
            >
              −
            </button>
            <span className="text-lg font-semibold w-6 text-center">{quantite}</span>
            <button
              type="button"
              className="w-9 h-9 rounded-lg border border-cream-300 flex items-center justify-center text-mahogany-800 hover:bg-cream-200 transition-colors"
              onClick={() => setQuantite((q) => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        {selectedPlat && (
          <div className="flex items-center justify-between pt-3 border-t border-cream-200">
            <span className="text-sm font-medium text-mahogany-800">Total</span>
            <span className="text-xl font-semibold text-terracotta-500">{total.toFixed(3)} TND</span>
          </div>
        )}

        <button
          type="submit"
          className="btn-primary w-full py-3"
          disabled={!selectedPlat || createMut.isPending}
        >
          {createMut.isPending ? 'Envoi en cours…' : 'Confirmer la commande'}
        </button>
      </form>
    </div>
  );
}
