import { useEffect, useState } from 'react';
import { useLocalStorage } from 'react-use';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { alertError, alertSuccess } from '../../lib/alert';
import { addFavorite } from '../../lib/api/PokemonApi';
import { useNavigate } from 'react-router';

type PokemonDetailProps = {
    name: string;
    onClose: () => void;
};

type PokemonDetailData = {
    name: string;
    sprites: { front_default: string };
    abilities: { ability: { name: string } }[];
    types: { type: { name: string } }[];
    stats: { base_stat: number; stat: { name: string } }[];
};

const PokemonDetail: React.FC<PokemonDetailProps> = ({ name, onClose }) => {
    const [pokemon, setPokemon] = useState<PokemonDetailData | null>(null);
    const [token] = useLocalStorage('token', '');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDetail = async () => {
            const res = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${name}`
            );
            const data = await res.json();
            setPokemon(data);
        };
        fetchDetail();
    }, [name]);

    if (!pokemon) {
        return (
            <div className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50'>
                <div className='bg-white rounded-xl shadow-lg p-6 max-w-md w-full text-center'>
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    const statsData = pokemon.stats
        .filter((s) => ['hp', 'attack', 'defense'].includes(s.stat.name))
        .map((s) => ({
            stat: s.stat.name.toUpperCase(),
            value: s.base_stat,
        }));

    const handleAddFavorite = async (pokemon: any) => {
        if (!token) return alertError('You must login first');
        const res = await addFavorite(token, {
            name: pokemon.name,
            url: pokemon.url,
        });
        if (res.code === 201) {
            alertSuccess(`${pokemon.name} added to favorites`);
        } else if (res.code === 401) {
            await navigate({
                pathname: '/login',
            });
            return;
        } else {
            alertError(res.message || 'Failed to add favorite');
        }
    };

    return (
        <div className='fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50'>
            <div className='bg-white rounded-xl shadow-lg p-6 max-w-md w-full relative'>
                <button
                    className='absolute top-2 right-2 text-gray-600 hover:text-black'
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2 className='text-xl font-bold capitalize mb-2'>
                    {pokemon.name}
                </h2>
                <img
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    className='mx-auto mb-4'
                />

                {/* Abilities */}
                <p className='mb-2'>
                    <strong>Abilities:</strong>{' '}
                    {pokemon.abilities.map((a) => a.ability.name).join(', ')}
                </p>

                {/* Types */}
                <p className='mb-4'>
                    <strong>Types:</strong>{' '}
                    {pokemon.types.map((t) => t.type.name).join(', ')}
                </p>

                {/* Stats Chart */}
                <h3 className='text-lg font-semibold mb-2'>Key Stats</h3>
                <div className='h-48'>
                    <ResponsiveContainer width='100%' height='100%'>
                        <BarChart data={statsData}>
                            <XAxis dataKey='stat' />
                            <YAxis />
                            <Tooltip />
                            <Bar
                                dataKey='value'
                                fill='#4F46E5'
                                radius={[6, 6, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <button
                    onClick={() => handleAddFavorite(pokemon)}
                    className='mt-4 px-6 py-2 bg-yellow-500 text-black rounded-lg shadow hover:bg-yellow-600'
                >
                    ⭐ Add to Favorites
                </button>
            </div>
        </div>
    );
};

export default PokemonDetail;
