import { Login, LoginForm, TextInput, PasswordInput, required } from 'react-admin';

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
        <div style={{ textAlign: 'center', marginTop: 8, marginBottom: 16, fontSize: 14 }}>
            Espace réservé à l'administrateur. Les autres comptes créés ici se connectent sur
            l'application TransGo.
        </div>
    </Login>
);
