import httpStatus from 'http-status';
import responseHandler from '../helper/responseHandler';
import { v4 as uuidv4 } from 'uuid';
import { initDB } from '../db/db';

export default class PokemonService {
    constructor() {}

    getTeams = async (userId: string) => {
        try {
            const db = await initDB();

            const teams = await db.all(
                `
                SELECT t.id as team_id, t.team_name, tp.pokemon_name
                FROM teams t
                LEFT JOIN team_pokemons tp ON t.id = tp.team_id
                WHERE t.user_id = ?
                ORDER BY t.id
            `,
                userId
            );

            const grouped: any = {};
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

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Teams retrieved',
                Object.values(grouped)
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    getFavorites = async (userId: string) => {
        try {
            const db = await initDB();

            const select = await db.prepare(`
                SELECT pokemon_name FROM favorite_pokemons WHERE user_id = ?
            `);
            const favorites = await select.all(userId);

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Favorites retrieved',
                favorites
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    addFavorite = async (userId: string, pokemonName: string) => {
        try {
            const db = await initDB();

            const check = await db.prepare(`
                SELECT 1 FROM favorite_pokemons WHERE user_id = ? AND pokemon_name = ?
            `);
            const exists = await check.get(userId, pokemonName);

            if (exists) {
                return responseHandler.returnApiResponse(
                    httpStatus.CONFLICT,
                    'Pokemon already in favorites'
                );
            }

            const insert = await db.prepare(`
                INSERT INTO favorite_pokemons (id, user_id, pokemon_name, created_at)
                VALUES (?, ?, ?, CURRENT_TIMESTAMP)
            `);
            await insert.run(uuidv4(), userId, pokemonName);

            return responseHandler.returnApiResponse(
                httpStatus.CREATED,
                'Pokemon added to favorites'
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    getTeam = async (userId: string) => {
        try {
            const db = await initDB();

            const rows = await db.all(
                `
                SELECT t.id as team_id, tp.pokemon_name
                FROM teams t
                LEFT JOIN team_pokemons tp ON t.id = tp.team_id
                WHERE t.user_id = ?
            `,
                userId
            );

            if (rows.length === 0) {
                return responseHandler.returnApiResponse(
                    httpStatus.OK,
                    'Team retrieved',
                    { teamId: null, pokemons: [] }
                );
            }

            const teamId = rows[0].team_id;
            const pokemons = rows
                .filter((row: any) => row.pokemon_name)
                .map((row: any) => row.pokemon_name);

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Team retrieved',
                { teamId, pokemons }
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    addPokemonToTeam = async (userId: string, pokemonName: string) => {
        try {
            const db = await initDB();

            // Check if user already has a team
            let team = await db.get(
                `SELECT id FROM teams WHERE user_id = ?`,
                userId
            );

            if (!team) {
                // Create a new team automatically
                const insertTeam = await db.prepare(`
                    INSERT INTO teams (id, user_id, team_name, created_at)
                    VALUES (?, ?, ?, CURRENT_TIMESTAMP)
                `);
                const teamId = uuidv4();
                await insertTeam.run(teamId, userId, 'My Team');
                team = { id: teamId };
            }

            const teamId = team.id;

            // Count current pokemons in team
            const countRow = await db.get(
                `SELECT COUNT(*) as cnt FROM team_pokemons WHERE team_id = ?`,
                teamId
            );

            if (countRow.cnt >= 6) {
                return responseHandler.returnApiResponse(
                    httpStatus.BAD_REQUEST,
                    'A team cannot have more than 6 Pokémon'
                );
            }

            // Check for duplicate
            const exists = await db.get(
                `SELECT 1 FROM team_pokemons WHERE team_id = ? AND pokemon_name = ?`,
                teamId,
                pokemonName
            );

            if (exists) {
                return responseHandler.returnApiResponse(
                    httpStatus.CONFLICT,
                    'Pokémon already in the team'
                );
            }

            // Insert new Pokémon
            const insert = await db.prepare(`
                INSERT INTO team_pokemons (id, team_id, pokemon_name)
                VALUES (?, ?, ?)
            `);

            await insert.run(uuidv4(), teamId, pokemonName);

            return responseHandler.returnApiResponse(
                httpStatus.CREATED,
                'Pokémon added to team',
                { teamId, pokemonName }
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    deleteFavorite = async (userId: string, pokemonName: string) => {
        try {
            const db = await initDB();

            const result = await db.run(
                `DELETE FROM favorite_pokemons WHERE user_id = ? AND pokemon_name = ?`,
                userId,
                pokemonName
            );

            if (result.changes === 0) {
                return responseHandler.returnApiResponse(
                    httpStatus.NOT_FOUND,
                    'Pokémon not found in favorites'
                );
            }

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Pokémon removed from favorites'
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    deletePokemonFromTeam = async (userId: string, pokemonName: string) => {
        try {
            const db = await initDB();

            const team = await db.get(
                `SELECT id FROM teams WHERE user_id = ?`,
                userId
            );
            if (!team) {
                return responseHandler.returnApiResponse(
                    httpStatus.NOT_FOUND,
                    'Team not found'
                );
            }

            const result = await db.run(
                `DELETE FROM team_pokemons WHERE team_id = ? AND pokemon_name = ?`,
                team.id,
                pokemonName
            );

            if (result.changes === 0) {
                return responseHandler.returnApiResponse(
                    httpStatus.NOT_FOUND,
                    'Pokémon not found in team'
                );
            }

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Pokémon removed from team'
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    deleteTeam = async (userId: string) => {
        try {
            const db = await initDB();

            const team = await db.get(
                `SELECT id FROM teams WHERE user_id = ?`,
                userId
            );
            if (!team) {
                return responseHandler.returnApiResponse(
                    httpStatus.NOT_FOUND,
                    'Team not found'
                );
            }

            // Delete all pokemons in team first (FK safety)
            await db.run(
                `DELETE FROM team_pokemons WHERE team_id = ?`,
                team.id
            );

            // Delete team itself
            await db.run(`DELETE FROM teams WHERE id = ?`, team.id);

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Team deleted successfully'
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };
}
