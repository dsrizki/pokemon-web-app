"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const PokemonController_1 = __importDefault(require("../controllers/PokemonController"));
const auth_1 = require("../middlewares/auth");
const PokemonValidator_1 = __importDefault(require("../validator/PokemonValidator"));
const router = (0, express_1.Router)();
const pokemonController = new PokemonController_1.default();
const pokemonValidator = new PokemonValidator_1.default();
router.use(auth_1.auth);
router.post('/favorites', pokemonValidator.addFavoriteValidator, pokemonController.addFavorite);
router.delete('/favorites/:name', pokemonController.deleteFavorite);
router.get('/favorites', pokemonController.getFavorites);
router.post('/teams', pokemonValidator.createTeamValidator, pokemonController.createTeam);
router.get('/teams', pokemonController.getTeams);
router.delete('/teams/', pokemonController.deleteTeam);
router.delete('/teams/:name', pokemonController.deletePokemonFromTeam);
exports.default = router;
//# sourceMappingURL=pokemonRoute.js.map