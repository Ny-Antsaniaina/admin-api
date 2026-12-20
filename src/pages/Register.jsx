import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
    Alert,
} from '@mui/material';
import { API_URL } from '../config/config';

export const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '',
        password: '',
        address: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers.Authorization = `Bearer ${token}`;
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers,
                body: JSON.stringify({ ...form, role: 'admin' }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data?.message || 'Erreur');
            }
            navigate('/login');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                display: 'flex',
                minHeight: '100vh',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2,
            }}
        >
            <Card sx={{ maxWidth: 480, width: '100%' }}>
                <CardContent>
                    <Typography variant="h5" gutterBottom>
                        Créer un compte
                    </Typography>
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}
                    <Box
                        component="form"
                        onSubmit={submit}
                        sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                    >
                        <TextField
                            name="firstName"
                            label="Prénom"
                            value={form.firstName}
                            onChange={onChange}
                            required
                        />
                        <TextField
                            name="lastName"
                            label="Nom"
                            value={form.lastName}
                            onChange={onChange}
                            required
                        />
                        <TextField
                            name="phoneNumber"
                            label="Téléphone"
                            value={form.phoneNumber}
                            onChange={onChange}
                            required
                        />
                        <TextField
                            name="email"
                            label="Email"
                            type="email"
                            value={form.email}
                            onChange={onChange}
                            required
                        />
                        <TextField
                            name="password"
                            label="Mot de passe"
                            type="password"
                            value={form.password}
                            onChange={onChange}
                            required
                        />
                        <TextField
                            name="address"
                            label="Adresse"
                            value={form.address}
                            onChange={onChange}
                        />
                        <Button type="submit" variant="contained" disabled={loading}>
                            {loading ? 'Envoi...' : "S'inscrire"}
                        </Button>
                        <Button component={Link} to="/login" variant="text">
                            Déjà un compte ? Se connecter
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};