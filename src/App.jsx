import { Admin, Resource, CustomRoutes, ListGuesser, EditGuesser, ShowGuesser } from 'react-admin';
import { Route } from 'react-router-dom';
import { authProvider } from './auth/authProvider';
import { dataProvider } from './data/dataProvider';
import { LoginPage } from './pages/LoginPage';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { DriverApplicationsList } from './pages/DriverApplications';

function App() {
    return (
        <Admin
            authProvider={authProvider}
            dataProvider={dataProvider}
            loginPage={LoginPage}
            dashboard={Dashboard}
            requireAuth
        >
            <CustomRoutes noLayout>
                <Route path="/register" element={<Register />} />
            </CustomRoutes>
            <Resource
                name="users"
                list={ListGuesser}
                edit={EditGuesser}
                show={ShowGuesser}
                options={{ label: 'Utilisateurs' }}
            />
            <Resource
                name="shipments"
                list={ListGuesser}
                edit={EditGuesser}
                show={ShowGuesser}
                options={{ label: 'Commandes / Colis' }}
            />
            <Resource
                name="missions"
                list={ListGuesser}
                edit={EditGuesser}
                show={ShowGuesser}
                options={{ label: 'Missions' }}
            />
            <Resource
                name="vehicles"
                list={ListGuesser}
                edit={EditGuesser}
                show={ShowGuesser}
                options={{ label: 'Véhicules' }}
            />
            <Resource
                name="drivers"
                list={ListGuesser}
                edit={EditGuesser}
                show={ShowGuesser}
                options={{ label: 'Chauffeurs' }}
            />
            <Resource
                name="clients"
                list={ListGuesser}
                edit={EditGuesser}
                show={ShowGuesser}
                options={{ label: 'Clients' }}
            />
            <Resource
                name="driver-applications"
                list={DriverApplicationsList}
                options={{ label: 'Candidatures chauffeurs' }}
            />
        </Admin>
    );
}

export default App;