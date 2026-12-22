import {
    List,
    Datagrid,
    TextField,
    BooleanField,
    DateField,
    FunctionField,
    useUpdate,
    useRecordContext,
} from 'react-admin';
import { Button } from '@mui/material';

function SuspendButton() {
    const record = useRecordContext();
    const [update] = useUpdate();
    if (!record) return null;
    return (
        <Button
            size="small"
            variant="outlined"
            color={record.isActive ? 'error' : 'success'}
            onClick={(event) => {
                event.stopPropagation();
                update('cooperatives', { id: record.id, data: { isActive: !record.isActive } });
            }}
        >
            {record.isActive ? 'Suspendre' : 'Réactiver'}
        </Button>
    );
}

export const CooperativeList = () => (
    <List>
        <Datagrid rowClick={false}>
            <TextField source="id" />
            <TextField source="name" label="Nom" />
            <TextField source="managerId" label="Manager" />
            <BooleanField source="isActive" label="Active" />
            <DateField source="createdAt" label="Créée le" showTime />
            <FunctionField label="Actions" render={() => <SuspendButton />} />
        </Datagrid>
    </List>
);
