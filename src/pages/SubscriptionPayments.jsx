import {
    List,
    Datagrid,
    TextField,
    NumberField,
    DateField,
    FunctionField,
    useUpdate,
    useRecordContext,
} from 'react-admin';
import { Button } from '@mui/material';

const statusLabels = {
    pending: 'En attente',
    confirmed: 'Confirmé',
    rejected: 'Refusé',
};

function PaymentActions() {
    const record = useRecordContext();
    const [update] = useUpdate();
    if (!record || record.status !== 'pending') return null;

    return (
        <div style={{ display: 'flex', gap: 8 }}>
            <Button
                size="small"
                variant="contained"
                color="success"
                onClick={(event) => {
                    event.stopPropagation();
                    update('subscription-payments', { id: record.id, data: { status: 'confirmed' } });
                }}
            >
                Confirmer
            </Button>
            <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={(event) => {
                    event.stopPropagation();
                    update('subscription-payments', { id: record.id, data: { status: 'rejected' } });
                }}
            >
                Refuser
            </Button>
        </div>
    );
}

export const SubscriptionPaymentList = () => (
    <List>
        <Datagrid rowClick={false}>
            <TextField source="id" />
            <TextField source="cooperativeId" label="Coopérative" />
            <NumberField source="amount" label="Montant" />
            <TextField source="reference" label="Référence" />
            <DateField source="periodStart" label="Début" />
            <DateField source="periodEnd" label="Fin" />
            <FunctionField
                label="Statut"
                render={(record) => statusLabels[record.status] ?? record.status}
            />
            <PaymentActions label="Actions" />
        </Datagrid>
    </List>
);
