import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import Layout from './components/Layout';
import UserRegister from './components/User/UserRegister';
import DashboardLayout from './components/DashboardLayout';
import UserLogin from './components/User/UserLogin';
import UserProfile from './components/User/UserProfile';
import UserLogout from './components/User/UserLogout';
import PokemonList from './components/Pokemon/PokemonList';
import FavoritesList from './components/Pokemon/FavoritesList';
import TeamPage from './components/Pokemon/TeamList';

createRoot(document.getElementById('root') as HTMLElement).render(
    <BrowserRouter>
        <Routes>
            <Route element={<Layout />}>
                <Route path='/register' element={<UserRegister />} />
                <Route path='/login' element={<UserLogin />} />
            </Route>
            <Route path='/' element={<DashboardLayout />}>
                <Route path='users'>
                    <Route path='profile' element={<UserProfile />}></Route>
                    <Route path='favorites' element={<FavoritesList />}></Route>
                    <Route path='logout' element={<UserLogout />}></Route>
                    <Route path='team' element={<TeamPage />} />
                </Route>
                <Route path='pokemon'>
                    <Route index element={<PokemonList />}></Route>
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
);
