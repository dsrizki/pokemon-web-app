import { useEffect, useState } from 'react';
import { useLocalStorage } from 'react-use';
import { deleteTeam, getTeam, removeFromTeam } from '../../lib/api/PokemonApi';
import { alertError, alertSuccess } from '../../lib/alert';
import { useNavigate } from 'react-router';

interface Pokemon {
    id: number;
    name: string;
    sprites?: { front_default: string };
}

const TeamPage = () => {
    const [token] = useLocalStorage('token', '');
    const [team, setTeam] = useState<{
        teamId: string | null;
        pokemons: string[];
    }>({ teamId: null, pokemons: [] });

    const navigate = useNavigate();

    const fetchTeam = async () => {
        if (!token) return alertError('You must login first');
        try {
            const res = await getTeam(token);

            if (res.code === 401) {
                await navigate('/login');
                return;
            }

            setTeam(res.data[0] || { teamId: null, pokemons: [] });
        } catch (err) {
            console.error(err);

            alertError('Failed to fetch team');
        }
    };

    const handleRemove = async (name: string) => {
        try {
            if (!token) return;
            await removeFromTeam(token, name);
            fetchTeam();

            alertSuccess(`${name} removed from team`);
        } catch (err) {
            console.error(err);
            alertError('Failed to remove from team');
        }
    };

    const handleDeleteTeam = async () => {
        await deleteTeam(token!);
        fetchTeam();
    };

    useEffect(() => {
        fetchTeam();
    }, []);

    return (
        <div className='p-6'>
            <h2 className='text-2xl font-bold text-white mb-6'>
                My Pokémon Team
            </h2>

            {team.pokemons.length === 0 ? (
                <p className='text-gray-400'>
                    Your team is empty. Go add some Pokémon!
                </p>
            ) : (
                <div className='grid grid-cols-2 md:grid-cols-3 gap-6'>
                    {team.pokemons.map((pokemon: string) => (
                        <div
                            key={pokemon}
                            className='bg-gray-800 p-4 rounded-xl shadow-custom flex flex-col items-center'
                        >
                            <h3 className='text-lg text-white capitalize'>
                                {pokemon}
                            </h3>
                            <button
                                onClick={() => handleRemove(pokemon)}
                                className='mt-3 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition'
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        className='mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md'
                        onClick={handleDeleteTeam}
                    >
                        Delete Entire Team
                    </button>
                </div>
            )}
        </div>
    );
};

export default TeamPage;
