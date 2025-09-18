import { Router } from 'express';

import authRoute from './authRoute';
import userRoute from './userRoute';
import pokemonRoute from './pokemonRoute';

const router = Router();

const defaultRoutes = [
    {
        path: '/auth',
        route: authRoute,
    },
    {
        path: '/users',
        route: userRoute,
    },
    {
        path: '/pokemon',
        route: pokemonRoute,
    },
];

defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});

export default router;
