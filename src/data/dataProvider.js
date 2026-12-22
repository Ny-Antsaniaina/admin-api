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

/** Ressources exposées par l'API. */
const RESOURCES = {
    users: { path: '/users', id: 'id' },
    cooperatives: { path: '/cooperatives', id: 'id' },
    'subscription-payments': { path: '/subscription-payments', id: 'id' },
    agencies: { path: '/agencies', id: 'id' },
    cars: { path: '/cars', id: 'plateNumber' },
    trips: { path: '/trips', id: 'id' },
    parcels: { path: '/parcels', id: 'id' },
    reservations: { path: '/reservations', id: 'id' },
    'driver-profiles': { path: '/driver-profiles', id: 'userId' },
    drivers: { path: '/users', id: 'id', filter: (user) => user.role === 'driver' },
    clients: { path: '/users', id: 'id', filter: (user) => user.role === 'client' },
};

function resourceConfig(resource) {
    const config = RESOURCES[resource];
    if (!config) {
        throw new Error(`Ressource inconnue : ${resource}`);
    }
    return config;
}

/** React-admin a besoin de « id » sur chaque ligne (voitures, permis). */
function withId(record, config) {
    if (config.id === 'id') return record;
    return { ...record, id: record[config.id] };
}

async function fetchAll(resource) {
    const config = resourceConfig(resource);
    const res = await fetch(`${API_URL}${config.path}`, { headers: authHeaders() });
    const data = await handleResponse(res);
    let items = Array.isArray(data) ? data : (data?.data ?? []);
    if (config.filter) {
        items = items.filter(config.filter);
    }
    if (resource === 'users') {
        items = items.filter((user) => user.role !== 'admin');
    }
    return items.map((item) => withId(item, config));
}

export const dataProvider = {
    getList: async (resource, params) => {
        let items = await fetchAll(resource);
        const { field = 'id', order = 'ASC' } = params?.sort || {};
        items = [...items].sort((a, b) => {
            if (a[field] === b[field]) return 0;
            const cmp = a[field] > b[field] ? 1 : -1;
            return order === 'ASC' ? cmp : -cmp;
        });
        const { page = 1, perPage = 10 } = params?.pagination || {};
        const start = (page - 1) * perPage;
        return { data: items.slice(start, start + perPage), total: items.length };
    },
    getOne: async (resource, params) => {
        const config = resourceConfig(resource);
        const items = await fetchAll(resource);
        const found = items.find((item) => String(item.id) === String(params.id));
        if (!found) {
            throw new Error("Élément non trouvé");
        }
        return { data: found };
    },
    getMany: async (resource, params) => {
        const items = await fetchAll(resource);
        const ids = params.ids.map(String);
        return { data: items.filter((item) => ids.includes(String(item.id))) };
    },
    getManyReference: async (resource, params) => {
        const items = await fetchAll(resource);
        const filtered = items.filter(
            (item) => String(item[params.target]) === String(params.id)
        );
        return { data: filtered, total: filtered.length };
    },
    create: async (resource, params) => {
        const config = resourceConfig(resource);
        if (resource === 'users') {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: authHeaders(),
                body: JSON.stringify(params.data),
            });
            const data = await handleResponse(res);
            return { data: { ...data.user, id: data.user.id } };
        }
        if (resource === 'driver-profiles') {
            throw new Error('Le chauffeur envoie lui-même son permis');
        }
        const res = await fetch(`${API_URL}${config.path}`, {
            method: 'POST',
            headers: authHeaders(),
            body: JSON.stringify(params.data),
        });
        const data = await handleResponse(res);
        return { data: withId(data, config) };
    },
    update: async (resource, params) => {
        const config = resourceConfig(resource);
        const { id, ...body } = params.data;
        if (body.password === '') delete body.password;
        if (resource === 'subscription-payments' && (body.status === 'confirmed' || body.status === 'rejected')) {
            const res = await fetch(
                `${API_URL}/subscription-payments/${params.id}/${body.status === 'confirmed' ? 'confirm' : 'reject'}`,
                { method: 'POST', headers: authHeaders() }
            );
            const data = await handleResponse(res);
            return { data: withId(data, config) };
        }
        if (resource === 'trips' || resource === 'reservations' || resource === 'parcels') {
            throw new Error('Modification non disponible pour cette ressource');
        }
        if (resource === 'driver-profiles') {
            throw new Error('Le chauffeur modifie lui-même son permis');
        }
        const res = await fetch(`${API_URL}${config.path}/${encodeURIComponent(params.id)}`, {
            method: 'PATCH',
            headers: authHeaders(),
            body: JSON.stringify(body),
        });
        const data = await handleResponse(res);
        return { data: withId(data, config) };
    },
    updateMany: async (resource, params) => {
        await Promise.all(
            params.ids.map((id) => dataProvider.update(resource, { id, data: params.data }))
        );
        return { data: params.ids };
    },
    delete: async (resource, params) => {
        const config = resourceConfig(resource);
        const res = await fetch(`${API_URL}${config.path}/${encodeURIComponent(params.id)}`, {
            method: 'DELETE',
            headers: authHeaders(),
        });
        await handleResponse(res);
        return { data: params.previousData || { id: params.id } };
    },
    deleteMany: async (resource, params) => {
        await Promise.all(
            params.ids.map((id) => dataProvider.delete(resource, { id }))
        );
        return { data: params.ids };
    },
};
