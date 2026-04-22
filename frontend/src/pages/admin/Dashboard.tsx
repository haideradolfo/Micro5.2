import { useQuery } from '@tanstack/react-query';
import { personnelApi } from '../../api/personnel';
import { platsApi } from '../../api/plats';
import { commandesApi } from '../../api/commandes';
import { reservationsApi } from '../../api/reservations';
import { PageSpinner } from '../../components/Spinner';
import type { Commande, Reservation } from '../../types';

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  color: string;
  icon: React.ReactNode;
}

function StatCard({ label, value, sub, color, icon }: StatCardProps) {
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-semibold text-mahogany-900">{value}</p>
        <p className="text-sm font-medium text-mahogany-800">{label}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: loadingStats } = useQuery({
    queryKey: ['personnel-stats'],
    queryFn: personnelApi.getStats,
  });

  const { data: plats, isLoading: loadingPlats } = useQuery({
    queryKey: ['plats'],
    queryFn: platsApi.getAll,
  });

  const { data: commandes, isLoading: loadingCommandes } = useQuery({
    queryKey: ['commandes'],
    queryFn: commandesApi.getAll,
  });

  const { data: reservations, isLoading: loadingRes } = useQuery({
    queryKey: ['reservations'],
    queryFn: reservationsApi.getAll,
  });

  if (loadingStats || loadingPlats || loadingCommandes || loadingRes) {
    return <PageSpinner />;
  }

  const today = new Date().toDateString();
  const commandesAujourdhui = (commandes ?? []).filter(
    (c: Commande) => new Date(c.dateCommande).toDateString() === today,
  ).length;

  const reservationsActives = (reservations ?? []).filter(
    (r: Reservation) => r.etat !== 'LIBRE',
  ).length;

  const chiffreAffaireTotal = (commandes ?? []).reduce(
    (sum: number, c: Commande) => sum + c.prixUnitaire * c.quantite,
    0,
  );

  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-6">
        <h1 className="page-title">Tableau de bord</h1>
        <p className="text-sm text-gray-500 mt-1">
          {new Date().toLocaleDateString('fr-TN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Employés"
          value={stats?.total ?? 0}
          sub={`${stats?.actifs ?? 0} actifs`}
          color="bg-blue-100 text-blue-600"
          icon={
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM6 8a2 2 0 11-4 0 2 2 0 014 0zm10 6.5a2.5 2.5 0 00-5 0v.5h5v-.5zM4.5 15A2.5 2.5 0 002 17.5V18h5v-.5A2.5 2.5 0 004.5 15zM10 14a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
          }
        />
        <StatCard
          label="Plats au menu"
          value={plats?.length ?? 0}
          color="bg-olive-500/10 text-olive-600"
          icon={
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zm10 0a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
          }
        />
        <StatCard
          label="Commandes aujourd'hui"
          value={commandesAujourdhui}
          sub={`${commandes?.length ?? 0} total`}
          color="bg-terracotta-100 text-terracotta-600"
          icon={
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
            </svg>
          }
        />
        <StatCard
          label="Réservations actives"
          value={reservationsActives}
          color="bg-purple-100 text-purple-600"
          icon={
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path
                fillRule="evenodd"
                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                clipRule="evenodd"
              />
            </svg>
          }
        />
      </div>

      {/* CA + répartition personnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-mahogany-800 mb-3">Chiffre d'affaires cumulé</h2>
          <p className="text-3xl font-semibold text-terracotta-500">
            {chiffreAffaireTotal.toFixed(3)}{' '}
            <span className="text-sm font-normal text-gray-400">TND</span>
          </p>
        </div>

        <div className="card p-5">
          <h2 className="text-sm font-semibold text-mahogany-800 mb-3">Répartition par rôle</h2>
          {stats?.parRole ? (
            <div className="space-y-2">
              {Object.entries(stats.parRole).map(([role, count]) => (
                <div key={role} className="flex items-center justify-between">
                  <span className="text-sm text-mahogany-800">{role}</span>
                  <span className="text-sm font-medium text-mahogany-900">{count as number}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400">Aucune donnée</p>
          )}
        </div>
      </div>
    </div>
  );
}
