import { Request, Response } from 'express';
import httpStatus from 'http-status';
import PokemonService from '../service/PokemonService';

export default class PokemonController {
    private pokemonService: PokemonService;

    constructor() {
        this.pokemonService = new PokemonService();
    }

    addFavorite = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.addFavorite(
                <string>req['user'].id,
                req.body.name
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    getFavorites = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.getFavorites(
                <string>req['user'].id
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    createTeam = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.addPokemonToTeam(
                <string>req['user'].id,
                req.body.pokemon_name
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    getTeams = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.getTeams(
                <string>req['user'].id
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    deleteFavorite = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.deleteFavorite(
                <string>req['user'].id,
                req.params.name
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    deleteTeam = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.deleteTeam(
                <string>req['user'].id
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    deletePokemonFromTeam = async (req: Request, res: Response) => {
        try {
            const result = await this.pokemonService.deletePokemonFromTeam(
                <string>req['user'].id,
                req.params.name
            );

            const { code, message, data } = result.response;
            res.status(result.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };
}
