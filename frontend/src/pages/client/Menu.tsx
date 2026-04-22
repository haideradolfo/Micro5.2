import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { platsApi } from '../../api/plats';
import { PageSpinner } from '../../components/Spinner';

export default function Menu() {
  const [search, setSearch] = useState('');

  const { data: plats = [], isLoading } = useQuery({
    queryKey: ['plats'],
    queryFn: platsApi.getAll,
  });

  const filtered = plats.filter(
    (p) =>
      p.nom.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()),
  );

  if (isLoading) return <PageSpinner />;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="page-title">Notre menu</h1>
        <p className="text-sm text-gray-400 mt-1">Cuisine tunisienne authentique — {plats.length} plats</p>
      </div>

      <div className="relative mb-8 max-w-sm">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        >
          <path
            fillRule="evenodd"
            d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
            clipRule="evenodd"
          />
        </svg>
        <input
          className="input pl-9"
          placeholder="Rechercher un plat…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">Aucun plat ne correspond à votre recherche.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((plat) => (
            <div
              key={plat.id}
              className="card p-5 flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <div className="h-1.5 w-8 rounded-full bg-terracotta-300" />
              <div className="flex-1">
                <p className="font-semibold text-mahogany-900">{plat.nom}</p>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">{plat.description}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-cream-100">
                <p className="text-lg font-semibold text-terracotta-500">
                  {plat.prix.toFixed(3)} <span className="text-sm font-normal text-gray-400">TND</span>
                </p>
                <Link
                  to="/client/commander"
                  state={{ platId: plat.id }}
                  className="btn-primary py-1.5 text-xs"
                >
                  Commander
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
