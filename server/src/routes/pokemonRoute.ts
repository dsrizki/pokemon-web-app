import { Router } from 'express';
import PokemonController from '../controllers/PokemonController';
import { auth } from '../middlewares/auth';
import PokemonValidator from '../validator/PokemonValidator';

const router = Router();

const pokemonController = new PokemonController();
const pokemonValidator = new PokemonValidator();

router.use(auth);
router.post(
    '/favorites',
    pokemonValidator.addFavoriteValidator,
    pokemonController.addFavorite
);
router.delete('/favorites/:name', pokemonController.deleteFavorite);
router.get('/favorites', pokemonController.getFavorites);
router.post(
    '/teams',
    pokemonValidator.createTeamValidator,
    pokemonController.createTeam
);
router.get('/teams', pokemonController.getTeams);
router.delete('/teams/', pokemonController.deleteTeam);
router.delete('/teams/:name', pokemonController.deletePokemonFromTeam);

export default router;
