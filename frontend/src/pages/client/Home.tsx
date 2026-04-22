import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';

const highlights = [
  {
    icon: '🫕',
    title: 'Cuisine authentique',
    desc: 'Des recettes transmises de génération en génération, cuisinées avec des produits frais du terroir tunisien.',
  },
  {
    icon: '📋',
    title: 'Commande en ligne',
    desc: 'Consultez notre menu et passez votre commande directement depuis votre espace client.',
  },
  {
    icon: '🪑',
    title: 'Réservation de table',
    desc: 'Réservez votre table à l\'avance et profitez d\'un accueil privilégié.',
  },
];

const featured = [
  { name: 'Couscous au mouton', emoji: '🍲', desc: 'Le plat national, semoule fine & agneau mijoté' },
  { name: "Brik \u00e0 l'\u0153uf", emoji: '🥚', desc: 'Feuille de brick croustillante, thon & c\u00e2pres' },
  { name: 'Makroudh', emoji: '🍯', desc: 'Semoule aux dattes, nappée de miel doré' },
];

export default function Home() {
  const { fullName } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-mahogany-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #c1440e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #5c6b3a 0%, transparent 40%)',
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 py-20 lg:py-28">
          <p className="text-terracotta-400 text-sm font-medium mb-3 uppercase tracking-wider">
            Bienvenue{fullName ? `, ${fullName}` : ''}
          </p>
          <h1 className="text-4xl lg:text-6xl font-semibold leading-tight mb-5 tracking-tight">
            Dar Zitoun
            <br />
            <span className="text-terracotta-400">Cuisine Tunisienne</span>
          </h1>
          <p className="text-white/60 text-lg max-w-lg mb-8">
            Des saveurs authentiques au cœur de Tunis. Découvrez notre menu, passez commande ou
            réservez votre table.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/client/menu" className="btn-primary text-base px-6 py-3">
              Voir le menu
            </Link>
            <Link
              to="/client/reserver"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-white/20 text-white font-medium text-base hover:bg-white/10 transition-colors"
            >
              Réserver une table
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((h) => (
            <div key={h.title} className="card p-6">
              <div className="text-3xl mb-3">{h.icon}</div>
              <h3 className="font-semibold text-mahogany-900 mb-2">{h.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured dishes */}
      <section className="bg-cream-200 py-14">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-terracotta-500 text-sm font-medium mb-1 uppercase tracking-wider">
                À la une
              </p>
              <h2 className="text-2xl font-semibold text-mahogany-900">Nos spécialités</h2>
            </div>
            <Link to="/client/menu" className="text-sm text-terracotta-500 hover:underline font-medium">
              Tout le menu →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((f) => (
              <div
                key={f.name}
                className="card p-5 flex flex-col items-start gap-3 hover:shadow-md transition-shadow"
              >
                <div className="text-4xl">{f.emoji}</div>
                <div>
                  <p className="font-semibold text-mahogany-900">{f.name}</p>
                  <p className="text-sm text-gray-400 mt-1">{f.desc}</p>
                </div>
                <Link to="/client/commander" className="text-sm text-terracotta-500 font-medium hover:underline mt-auto">
                  Commander →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="card p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-terracotta-500 border-0 text-white">
          <div>
            <h3 className="text-xl font-semibold mb-1">Prêt à commander ?</h3>
            <p className="text-white/70 text-sm">
              Commandez depuis l'appli et récupérez votre repas sans attente.
            </p>
          </div>
          <Link
            to="/client/commander"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-terracotta-600 font-semibold text-sm hover:bg-cream-100 transition-colors whitespace-nowrap"
          >
            Passer une commande
          </Link>
        </div>
      </section>
    </div>
  );
}
