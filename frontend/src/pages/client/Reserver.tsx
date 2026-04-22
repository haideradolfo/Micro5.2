import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { reservationsApi } from '../../api/reservations';
import { clientsApi } from '../../api/clients';
import { useAuth } from '../../auth/AuthContext';
import { PageSpinner } from '../../components/Spinner';

const TABLES = Array.from({ length: 10 }, (_, i) => i + 1);

export default function Reserver() {
  const { email } = useAuth();
  const navigate = useNavigate();

  const [numeroTable, setNumeroTable] = useState<number>(1);
  const [capacite, setCapacite] = useState(2);
  const [availability, setAvailability] = useState<boolean | null>(null);
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [success, setSuccess] = useState(false);

  const { data: client, isLoading } = useQuery({
    queryKey: ['my-client', email],
    queryFn: () => clientsApi.getByEmail(email!),
    enabled: !!email,
  });

  const checkMut = useMutation({
    mutationFn: reservationsApi.checkDisponibilite,
    onMutate: () => { setCheckingAvail(true); setAvailability(null); },
    onSuccess: (v) => { setAvailability(v); setCheckingAvail(false); },
    onError: () => setCheckingAvail(false),
  });

  const createMut = useMutation({
    mutationFn: reservationsApi.create,
    onSuccess: () => setSuccess(true),
  });

  const handleCheck = () => checkMut.mutate(numeroTable);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!client || availability !== true) return;
    createMut.mutate({
      numeroTable,
      capacite,
      etat: 'RESERVEE',
      idClient: client.id,
    });
  };

  if (isLoading) return <PageSpinner />;

  if (!client) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center">
        <p className="text-mahogany-800 font-medium mb-2">Compte client introuvable</p>
        <p className="text-sm text-gray-400 mb-5">Créez votre profil avant de réserver.</p>
        <button className="btn-primary" onClick={() => navigate('/client/profile')}>
          Créer mon profil
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <h1 className="page-title mb-1">Réserver une table</h1>
      <p className="text-sm text-gray-400 mb-8">
        Réservation pour : <span className="font-medium text-mahogany-800">{client.nom}</span>
      </p>

      {success ? (
        <div className="card p-8 text-center">
          <div className="text-4xl mb-4">🎉</div>
          <p className="font-semibold text-mahogany-900 text-lg mb-2">Réservation confirmée !</p>
          <p className="text-sm text-gray-400 mb-6">
            Votre table n°{numeroTable} a bien été réservée.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              className="btn-secondary"
              onClick={() => { setSuccess(false); setAvailability(null); }}
            >
              Nouvelle réservation
            </button>
            <button className="btn-primary" onClick={() => navigate('/client/mes-reservations')}>
              Voir mes réservations
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card p-6 space-y-5">
          {/* Table selector */}
          <div>
            <label className="label">Numéro de table</label>
            <div className="grid grid-cols-5 gap-2">
              {TABLES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => { setNumeroTable(t); setAvailability(null); }}
                  className={`h-11 rounded-lg border text-sm font-medium transition-colors ${
                    numeroTable === t
                      ? 'bg-terracotta-500 text-white border-terracotta-500'
                      : 'bg-white border-cream-300 text-mahogany-800 hover:border-terracotta-300 hover:bg-terracotta-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Capacity */}
          <div>
            <label className="label">Nombre de personnes</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="w-9 h-9 rounded-lg border border-cream-300 flex items-center justify-center text-mahogany-800 hover:bg-cream-200 transition-colors disabled:opacity-40"
                onClick={() => setCapacite((c) => Math.max(1, c - 1))}
                disabled={capacite <= 1}
              >
                −
              </button>
              <span className="text-lg font-semibold w-6 text-center">{capacite}</span>
              <button
                type="button"
                className="w-9 h-9 rounded-lg border border-cream-300 flex items-center justify-center text-mahogany-800 hover:bg-cream-200 transition-colors"
                onClick={() => setCapacite((c) => c + 1)}
              >
                +
              </button>
              <span className="text-sm text-gray-400 ml-1">personne{capacite > 1 ? 's' : ''}</span>
            </div>
          </div>

          {/* Availability check */}
          <div>
            <button
              type="button"
              className="btn-secondary w-full"
              onClick={handleCheck}
              disabled={checkingAvail}
            >
              {checkingAvail ? 'Vérification…' : 'Vérifier la disponibilité'}
            </button>

            {availability === true && (
              <p className="mt-2 text-sm text-green-700 font-medium flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
                Table disponible
              </p>
            )}
            {availability === false && (
              <p className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1.5">
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                </svg>
                Table non disponible — choisissez une autre
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-3"
            disabled={availability !== true || createMut.isPending}
          >
            {createMut.isPending ? 'Réservation en cours…' : 'Confirmer la réservation'}
          </button>
        </form>
      )}
    </div>
  );
}
