import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from 'react';
import keycloak from './keycloak';

interface AuthState {
  initialized: boolean;
  authenticated: boolean;
  token: string | undefined;
  userId: string | undefined;
  email: string | undefined;
  fullName: string | undefined;
  isAdmin: boolean;
  isClient: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const initCalled = useRef(false);

  useEffect(() => {
    if (initCalled.current) return;
    initCalled.current = true;

    keycloak
      .init({
        onLoad: 'login-required',
        pkceMethod: 'S256',
        checkLoginIframe: false,
      })
      .then((auth) => {
        setAuthenticated(auth);
        setInitialized(true);

        // Token refresh every 4 minutes
        setInterval(() => {
          keycloak
            .updateToken(60)
            .catch(() => keycloak.logout());
        }, 240_000);
      })
      .catch(() => {
        setInitialized(true);
        setAuthenticated(false);
      });
  }, []);

  const token = keycloak.token;
  const parsed = keycloak.tokenParsed as Record<string, unknown> | undefined;

  const value: AuthState = {
    initialized,
    authenticated,
    token,
    userId: parsed?.sub as string | undefined,
    email: parsed?.email as string | undefined,
    fullName:
      (parsed?.name as string | undefined) ??
      [parsed?.given_name, parsed?.family_name].filter(Boolean).join(' ') ??
      undefined,
    isAdmin: keycloak.hasRealmRole('admin'),
    isClient: keycloak.hasRealmRole('client'),
    login: () => keycloak.login(),
    logout: () => keycloak.logout({ redirectUri: window.location.origin }),
  };

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-terracotta-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-mahogany-800">Connexion en cours…</p>
        </div>
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
