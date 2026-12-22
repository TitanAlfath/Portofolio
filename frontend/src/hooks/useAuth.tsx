import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  signInWithEmailAndPassword, 
  signOut as fbSignOut, 
  onIdTokenChanged,
  getIdToken
} from 'firebase/auth';
import { auth } from '../services/firebase.js';
import { setApiAuthToken } from '../services/api.js';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false,
  login: async () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check local bypass token for offline dev test
    const localToken = localStorage.getItem('titan_admin_token');
    if (import.meta.env.DEV && localToken === 'dev-admin-bypass-token') {
      setIsAdmin(true);
      setApiAuthToken(localToken);
    }

    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const token = await getIdToken(currentUser);
          setApiAuthToken(token);
          localStorage.setItem('titan_admin_token', token);
          setIsAdmin(true);
        } catch {
          setIsAdmin(false);
        }
      } else if (!(import.meta.env.DEV && localStorage.getItem('titan_admin_token') === 'dev-admin-bypass-token')) {
        setApiAuthToken(null);
        localStorage.removeItem('titan_admin_token');
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      const token = await getIdToken(userCredential.user, true);
      setApiAuthToken(token);
      localStorage.setItem('titan_admin_token', token);
      setIsAdmin(true);
    } catch (err: any) {
      // Fallback dev demo login if firebase client config isn't registered yet
      if (import.meta.env.DEV && email === 'admin@titanalfatah.com' && pass === 'TitanAdmin2024!') {
        const demoToken = 'dev-admin-bypass-token';
        setApiAuthToken(demoToken);
        localStorage.setItem('titan_admin_token', demoToken);
        setIsAdmin(true);
        return;
      }
      throw err;
    }
  };

  const logout = async () => {
    try {
      await fbSignOut(auth);
    } catch {}
    setApiAuthToken(null);
    localStorage.removeItem('titan_admin_token');
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
