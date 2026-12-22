import {
    List,
    Datagrid,
    TextField,
    FunctionField,
    Edit,
    SimpleForm,
    TextInput,
    SelectInput,
    PasswordInput,
    NumberInput,
    BooleanInput,
    useUpdate,
    useRecordContext,
    required,
    email,
} from 'react-admin';
import { Button } from '@mui/material';

const statusLabels = {
    pending: 'En attente',
    approved: 'Confirmé',
    rejected: 'Refusé',
};

const roleChoices = [
    { id: 'client', name: 'Client' },
    { id: 'driver', name: 'Chauffeur' },
    { id: 'agent', name: 'Agent' },
    { id: 'manager', name: 'Manager' },
    { id: 'admin', name: 'Admin' },
];

const statusChoices = [
    { id: 'pending', name: 'En attente' },
    { id: 'approved', name: 'Confirmé' },
    { id: 'rejected', name: 'Refusé' },
];

function StatusActions() {
    const record = useRecordContext();
    const [update] = useUpdate();
    if (!record) return null;
    if (record.status === 'approved') return null;
    return (
        <div style={{ display: 'flex', gap: 8 }}>
            <Button
                size="small"
                variant="contained"
                color="success"
                onClick={(event) => {
                    event.stopPropagation();
                    update('users', { id: record.id, data: { status: 'approved' } });
                }}
            >
                Confirmer
            </Button>
            {record.status !== 'rejected' && (
                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={(event) => {
                        event.stopPropagation();
                        update('users', { id: record.id, data: { status: 'rejected' } });
                    }}
                >
                    Refuser
                </Button>
            )}
        </div>
    );
}

export const UserList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="id" />
            <TextField source="firstName" label="Prénom" />
            <TextField source="lastName" label="Nom" />
            <TextField source="email" label="Email" />
            <TextField source="role" label="Rôle" />
            <FunctionField
                label="Statut"
                render={(record) => statusLabels[record.status] ?? record.status}
            />
            <StatusActions label="Confirmer / Refuser" />
        </Datagrid>
    </List>
);

export const UserEdit = () => (
    <Edit>
        <SimpleForm>
            <TextField source="id" />
            <TextInput source="firstName" label="Prénom" validate={required()} />
            <TextInput source="lastName" label="Nom" />
            <TextInput source="email" label="Email" validate={[required(), email()]} />
            <SelectInput source="role" label="Rôle" choices={roleChoices} validate={required()} />
            <SelectInput
                source="status"
                label="Statut du compte"
                choices={statusChoices}
                validate={required()}
            />
            <NumberInput source="agencyId" label="ID de l'agence (agent / chauffeur)" />
            <BooleanInput source="mustChangePassword" label="Doit changer le mot de passe" />
            <PasswordInput source="password" label="Nouveau mot de passe (facultatif)" />
        </SimpleForm>
    </Edit>
);
