"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = __importDefault(require("http-status"));
const PokemonService_1 = __importDefault(require("../service/PokemonService"));
class PokemonController {
    pokemonService;
    constructor() {
        this.pokemonService = new PokemonService_1.default();
    }
    addFavorite = async (req, res) => {
        try {
            const result = await this.pokemonService.addFavorite(req['user'].id, req.body.name);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    getFavorites = async (req, res) => {
        try {
            const result = await this.pokemonService.getFavorites(req['user'].id);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    createTeam = async (req, res) => {
        try {
            const result = await this.pokemonService.addPokemonToTeam(req['user'].id, req.body.pokemon_name);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    getTeams = async (req, res) => {
        try {
            const result = await this.pokemonService.getTeams(req['user'].id);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    deleteFavorite = async (req, res) => {
        try {
            const result = await this.pokemonService.deleteFavorite(req['user'].id, req.params.name);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    deleteTeam = async (req, res) => {
        try {
            const result = await this.pokemonService.deleteTeam(req['user'].id);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    deletePokemonFromTeam = async (req, res) => {
        try {
            const result = await this.pokemonService.deletePokemonFromTeam(req['user'].id, req.params.name);
            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
}
exports.default = PokemonController;
//# sourceMappingURL=PokemonController.js.map