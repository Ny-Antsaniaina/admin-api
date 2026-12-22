import { Admin, Resource, ListGuesser, EditGuesser, ShowGuesser } from 'react-admin';
import { authProvider } from './auth/authProvider';
import { dataProvider } from './data/dataProvider';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { SubscriptionPaymentList } from './pages/SubscriptionPayments';
import { CooperativeList } from './pages/Cooperatives';
import { UserCreate } from './pages/UserCreate';
import { UserList, UserEdit } from './pages/Users';

function App() {
    return (
        <Admin
            authProvider={authProvider}
            dataProvider={dataProvider}
            loginPage={LoginPage}
            dashboard={Dashboard}
            requireAuth
        >
            <Resource
                name="users"
                list={UserList}
                create={UserCreate}
                edit={UserEdit}
                show={ShowGuesser}
                options={{ label: 'Utilisateurs' }}
            />
            <Resource
                name="cooperatives"
                list={CooperativeList}
                show={ShowGuesser}
                options={{ label: 'Coopératives' }}
            />
            <Resource
                name="subscription-payments"
                list={SubscriptionPaymentList}
                show={ShowGuesser}
                options={{ label: 'Abonnements' }}
            />
            <Resource
                name="agencies"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Agences' }}
            />
            <Resource
                name="cars"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Voitures' }}
            />
            <Resource
                name="trips"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Voyages' }}
            />
            <Resource
                name="reservations"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Réservations' }}
            />
            <Resource
                name="parcels"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Colis' }}
            />
            <Resource
                name="driver-profiles"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Permis chauffeurs' }}
            />
            <Resource
                name="drivers"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Chauffeurs' }}
            />
            <Resource
                name="clients"
                list={ListGuesser}
                show={ShowGuesser}
                options={{ label: 'Clients' }}
            />
        </Admin>
    );
}

export default App;
