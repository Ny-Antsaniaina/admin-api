import { API_URL } from '../config/config';

function authHeaders() {
    const token = localStorage.getItem('token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    return headers;
}

async function handleResponse(res) {
    if (!res.ok && res.status !== 204) {
        const data = await res.json().catch(() => ({}));
        const error = new Error(data?.message || res.statusText);
        error.status = res.status;
        throw error;
    }
    if (res.status === 204) return null;
    return res.json();
}

export const dataProvider = {
    getList: async (resource, params) => {
        const userResources = ['users', 'drivers', 'clients'];
        if (!userResources.includes(resource)) {
            return { data: [], total: 0 };
        }
        const res = await fetch(`${API_URL}/users`, { headers: authHeaders() });
        const data = await handleResponse(res);
        let items = Array.isArray(data) ? data : (data?.data ?? []);
        if (resource === 'users') {
            items = items.filter((u) => u.role !== 'admin');
        } else if (resource === 'drivers') {
            items = items.filter((u) => u.role === 'driver');
        } else if (resource === 'clients') {
            items = items.filter((u) => u.role === 'client');
        }
        const { page = 1, perPage = 10 } = params?.pagination || {};
        const { field = 'id', order = 'ASC' } = params?.sort || {};
        items = [...items].sort((a, b) => {
            if (a[field] === b[field]) return 0;
            const cmp = a[field] > b[field] ? 1 : -1;
            return order === 'ASC' ? cmp : -cmp;
        });
        const start = (page - 1) * perPage;
        return { data: items.slice(start, start + perPage), total: items.length };
    },
    getOne: async (resource, params) => {
        const res = await fetch(`${API_URL}/users/${params.id}`, { headers: authHeaders() });
        const data = await handleResponse(res);
        return { data };
    },
    getMany: async (resource, params) => {
        const res = await fetch(`${API_URL}/users`, { headers: authHeaders() });
        const data = await handleResponse(res);
        const items = Array.isArray(data) ? data : (data?.data ?? []);
        return { data: items.filter((u) => params.ids.includes(u.id)) };
    },
    getManyReference: async () => ({ data: [], total: 0 }),
    create: async () => {
        throw new Error('Création non disponible');
    },
    update: async (resource, params) => {
        const res = await fetch(`${API_URL}/users/${params.id}`, {
            method: 'PATCH',
            headers: authHeaders(),
            body: JSON.stringify(params.data),
        });
        const data = await handleResponse(res);
        return { data };
    },
    updateMany: async () => ({ data: [] }),
    delete: async (resource, params) => {
        const res = await fetch(`${API_URL}/users/${params.id}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });
        await handleResponse(res);
        return { data: params.previousData || { id: params.id } };
    },
    deleteMany: async (resource, params) => {
        await Promise.all(
            params.ids.map((id) =>
                fetch(`${API_URL}/users/${id}`, { method: 'DELETE', headers: authHeaders() })
            )
        );
        return { data: params.ids };
    },
};