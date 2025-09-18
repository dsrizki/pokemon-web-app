"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = __importDefault(require("http-status"));
const responseHandler_1 = __importDefault(require("../helper/responseHandler"));
const uuid_1 = require("uuid");
const db_1 = require("../db/db");
class PokemonService {
    constructor() { }
    getTeams = async (userId) => {
        try {
            const db = await (0, db_1.initDB)();
            const teams = await db.all(`
                SELECT t.id as team_id, t.team_name, tp.pokemon_name
                FROM teams t
                LEFT JOIN team_pokemons tp ON t.id = tp.team_id
                WHERE t.user_id = ?
                ORDER BY t.id
            `, userId);
            const grouped = {};
            for (const row of teams) {
                if (!grouped[row.team_id]) {
                    grouped[row.team_id] = {
                        teamId: row.team_id,
                        name: row.name,
                        pokemons: [],
                    };
                }
                if (row.pokemon_name) {
                    grouped[row.team_id].pokemons.push(row.pokemon_name);
                }
            }
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Teams retrieved', Object.values(grouped));
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    getFavorites = async (userId) => {
        try {
            const db = await (0, db_1.initDB)();
            const select = await db.prepare(`
                SELECT pokemon_name FROM favorite_pokemons WHERE user_id = ?
            `);
            const favorites = await select.all(userId);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Favorites retrieved', favorites);
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    addFavorite = async (userId, pokemonName) => {
        try {
            const db = await (0, db_1.initDB)();
            const check = await db.prepare(`
                SELECT 1 FROM favorite_pokemons WHERE user_id = ? AND pokemon_name = ?
            `);
            const exists = await check.get(userId, pokemonName);
            if (exists) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.CONFLICT, 'Pokemon already in favorites');
            }
            const insert = await db.prepare(`
                INSERT INTO favorite_pokemons (id, user_id, pokemon_name, created_at)
                VALUES (?, ?, ?, CURRENT_TIMESTAMP)
            `);
            await insert.run((0, uuid_1.v4)(), userId, pokemonName);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.CREATED, 'Pokemon added to favorites');
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    getTeam = async (userId) => {
        try {
            const db = await (0, db_1.initDB)();
            const rows = await db.all(`
                SELECT t.id as team_id, tp.pokemon_name
                FROM teams t
                LEFT JOIN team_pokemons tp ON t.id = tp.team_id
                WHERE t.user_id = ?
            `, userId);
            if (rows.length === 0) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Team retrieved', { teamId: null, pokemons: [] });
            }
            const teamId = rows[0].team_id;
            const pokemons = rows
                .filter((row) => row.pokemon_name)
                .map((row) => row.pokemon_name);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Team retrieved', { teamId, pokemons });
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    addPokemonToTeam = async (userId, pokemonName) => {
        try {
            const db = await (0, db_1.initDB)();
            // Check if user already has a team
            let team = await db.get(`SELECT id FROM teams WHERE user_id = ?`, userId);
            if (!team) {
                // Create a new team automatically
                const insertTeam = await db.prepare(`
                    INSERT INTO teams (id, user_id, team_name, created_at)
                    VALUES (?, ?, ?, CURRENT_TIMESTAMP)
                `);
                const teamId = (0, uuid_1.v4)();
                await insertTeam.run(teamId, userId, 'My Team');
                team = { id: teamId };
            }
            const teamId = team.id;
            // Count current pokemons in team
            const countRow = await db.get(`SELECT COUNT(*) as cnt FROM team_pokemons WHERE team_id = ?`, teamId);
            if (countRow.cnt >= 6) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_REQUEST, 'A team cannot have more than 6 Pokémon');
            }
            // Check for duplicate
            const exists = await db.get(`SELECT 1 FROM team_pokemons WHERE team_id = ? AND pokemon_name = ?`, teamId, pokemonName);
            if (exists) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.CONFLICT, 'Pokémon already in the team');
            }
            // Insert new Pokémon
            const insert = await db.prepare(`
                INSERT INTO team_pokemons (id, team_id, pokemon_name)
                VALUES (?, ?, ?)
            `);
            await insert.run((0, uuid_1.v4)(), teamId, pokemonName);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.CREATED, 'Pokémon added to team', { teamId, pokemonName });
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    deleteFavorite = async (userId, pokemonName) => {
        try {
            const db = await (0, db_1.initDB)();
            const result = await db.run(`DELETE FROM favorite_pokemons WHERE user_id = ? AND pokemon_name = ?`, userId, pokemonName);
            if (result.changes === 0) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.NOT_FOUND, 'Pokémon not found in favorites');
            }
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Pokémon removed from favorites');
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    deletePokemonFromTeam = async (userId, pokemonName) => {
        try {
            const db = await (0, db_1.initDB)();
            const team = await db.get(`SELECT id FROM teams WHERE user_id = ?`, userId);
            if (!team) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.NOT_FOUND, 'Team not found');
            }
            const result = await db.run(`DELETE FROM team_pokemons WHERE team_id = ? AND pokemon_name = ?`, team.id, pokemonName);
            if (result.changes === 0) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.NOT_FOUND, 'Pokémon not found in team');
            }
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Pokémon removed from team');
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    deleteTeam = async (userId) => {
        try {
            const db = await (0, db_1.initDB)();
            const team = await db.get(`SELECT id FROM teams WHERE user_id = ?`, userId);
            if (!team) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.NOT_FOUND, 'Team not found');
            }
            // Delete all pokemons in team first (FK safety)
            await db.run(`DELETE FROM team_pokemons WHERE team_id = ?`, team.id);
            // Delete team itself
            await db.run(`DELETE FROM teams WHERE id = ?`, team.id);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Team deleted successfully');
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
}
exports.default = PokemonService;
//# sourceMappingURL=PokemonService.js.map