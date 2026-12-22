import { API_URL } from '../config/config';

function authHeaders() {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
}

export const authProvider = {
    login: async ({ email, password }) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            throw new Error(data?.message || 'Erreur de connexion');
        }
        // Cet espace est réservé au créateur du projet (admin).
        if (data?.user?.role !== 'admin') {
            throw new Error("Accès refusé : cet espace est réservé à l'administrateur");
        }
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        return { redirectTo: '/' };
    },
    logout: async () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return '/login';
    },
    checkAuth: async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('Non authentifié');
        }
        const res = await fetch(`${API_URL}/auth/me`, { headers: authHeaders() });
        if (!res.ok) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            throw new Error('Session expirée');
        }
        const user = await res.json();
        if (user?.role !== 'admin') {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            throw new Error("Accès refusé : cet espace est réservé à l'administrateur");
        }
        localStorage.setItem('user', JSON.stringify(user));
    },
    checkError: async (error) => {
        // Seul un 401 ferme la session. Un 403 veut dire « action interdite »,
        // pas « session finie » : on garde l'admin connecté.
        const status = error?.status || error?.response?.status;
        if (status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            throw new Error('Session expirée');
        }
    },
    getIdentity: async () => {
        const raw = localStorage.getItem('user');
        const user = raw ? JSON.parse(raw) : null;
        if (!user) {
            throw new Error('Non authentifié');
        }
        return {
            id: user.id,
            fullName: [user.firstName, user.lastName].filter(Boolean).join(' '),
            ...user,
        };
    },
    getPermissions: async () => {
        const raw = localStorage.getItem('user');
        const user = raw ? JSON.parse(raw) : null;
        return user?.role;
    },
};