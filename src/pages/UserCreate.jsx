import {
    Create,
    SimpleForm,
    TextInput,
    SelectInput,
    PasswordInput,
    NumberInput,
    required,
    email,
    minLength,
} from 'react-admin';

/** L'admin crée les comptes (manager, agent, chauffeur, client). */
export const UserCreate = () => (
    <Create redirect="list">
        <SimpleForm>
            <TextInput source="firstName" label="Prénom" validate={required()} />
            <TextInput source="lastName" label="Nom" validate={required()} />
            <TextInput source="phoneNumber" label="Téléphone" validate={required()} />
            <TextInput source="email" label="Email" validate={[required(), email()]} />
            <PasswordInput source="password" label="Mot de passe" validate={[required(), minLength(8)]} />
            <SelectInput
                source="role"
                label="Rôle"
                defaultValue="manager"
                validate={required()}
                choices={[
                    { id: 'manager', name: 'Manager' },
                    { id: 'agent', name: 'Agent' },
                    { id: 'driver', name: 'Chauffeur' },
                    { id: 'client', name: 'Client' },
                    { id: 'admin', name: 'Admin' },
                ]}
            />
            <NumberInput source="agencyId" label="ID de l'agence (agent / chauffeur, facultatif)" />
            <TextInput source="address" label="Adresse (facultatif)" />
        </SimpleForm>
    </Create>
);
