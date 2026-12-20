import { Login, LoginForm, TextInput, PasswordInput, required } from 'react-admin';
import { Link } from 'react-router-dom';

export const LoginPage = () => (
    <Login>
        <LoginForm>
            <TextInput
                source="email"
                label="Email"
                type="email"
                autoComplete="email"
                validate={required()}
            />
            <PasswordInput
                source="password"
                label="Mot de passe"
                autoComplete="current-password"
                validate={required()}
            />
        </LoginForm>
        <div style={{ textAlign: 'center', marginTop: 8, marginBottom: 16 }}>
            <Link to="/register" style={{ color: '#1976d2' }}>
                Créer un compte
            </Link>
        </div>
    </Login>
);