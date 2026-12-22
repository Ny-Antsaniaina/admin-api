import { useGetIdentity, usePermissions } from 'react-admin';
import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
    const { data: identity } = useGetIdentity();
    const { permissions } = usePermissions();
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>
                Bonjour {identity?.fullName}
            </Typography>
            <Typography variant="body1" sx={{ mb: 2 }}>
                Rôle : {permissions}
            </Typography>
            {permissions === 'admin' && (
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button component={Link} to="/users" variant="contained">
                        Gérer les utilisateurs
                    </Button>
                    <Button component={Link} to="/cooperatives" variant="outlined">
                        Coopératives
                    </Button>
                    <Button component={Link} to="/subscription-payments" variant="outlined">
                        Abonnements
                    </Button>
                    <Button component={Link} to="/trips" variant="outlined">
                        Voyages
                    </Button>
                </Box>
            )}
        </Box>
    );
};