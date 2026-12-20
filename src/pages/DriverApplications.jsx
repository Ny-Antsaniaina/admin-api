import { useState, useEffect } from 'react';
import { API_URL } from '../config/config';
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Chip,
} from '@mui/material';

function authHeaders() {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
}

export const DriverApplicationsList = () => {
    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const load = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_URL}/driver-applications`, { headers: authHeaders() });
            const data = await res.json().catch(() => []);
            if (!res.ok) throw new Error(data?.message || 'Erreur');
            setApps(Array.isArray(data) ? data : []);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        load();
    }, []);

    const act = async (id, action) => {
        try {
            const res = await fetch(`${API_URL}/driver-applications/${id}/${action}`, {
                method: 'POST',
                headers: authHeaders(),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data?.message || 'Erreur');
            await load();
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h5" gutterBottom>
                Candidatures chauffeurs
            </Typography>
            {error && <Typography color="error">{error}</Typography>}
            {loading && <Typography>Chargement...</Typography>}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nom</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Téléphone</TableCell>
                            <TableCell>Permis</TableCell>
                            <TableCell>Statut</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {apps.map((a) => (
                            <TableRow key={a.id}>
                                <TableCell>
                                    {a.firstName} {a.lastName}
                                </TableCell>
                                <TableCell>{a.email}</TableCell>
                                <TableCell>{a.phoneNumber}</TableCell>
                                <TableCell>{a.licenseNumber || '-'}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={a.status}
                                        color={
                                            a.status === 'approved'
                                                ? 'success'
                                                : a.status === 'rejected'
                                                ? 'error'
                                                : 'default'
                                        }
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    {a.status === 'pending' && (
                                        <>
                                            <Button
                                                size="small"
                                                variant="contained"
                                                color="success"
                                                onClick={() => act(a.id, 'approve')}
                                                sx={{ mr: 1 }}
                                            >
                                                Valider
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="error"
                                                onClick={() => act(a.id, 'reject')}
                                            >
                                                Rejeter
                                            </Button>
                                        </>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                        {apps.length === 0 && !loading && (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    Aucune candidature
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};