import { useAuth } from '../auth/AuthContext';

export default function Unauthorized() {
  const { logout } = useAuth();
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-100">
      <div className="card p-12 text-center max-w-sm">
        <p className="text-4xl mb-4">🔒</p>
        <p className="font-semibold text-mahogany-900 text-lg mb-2">Accès non autorisé</p>
        <p className="text-sm text-gray-400 mb-6">
          Vous n'avez pas les permissions requises pour accéder à cette page.
        </p>
        <button className="btn-secondary" onClick={logout}>
          Déconnexion
        </button>
      </div>
    </div>
  );
}
