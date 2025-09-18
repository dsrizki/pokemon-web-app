import { useEffect, useState } from 'react';
import { deleteFavorite, getFavorites } from '../../lib/api/PokemonApi';
import { alertError } from '../../lib/alert';
import { useLocalStorage } from 'react-use';

interface Pokemon {
    id: number;
    name: string;
    sprites: { front_default: string };
}

const FavoritesList = () => {
    const [token] = useLocalStorage('token', '');
    const [favorites, setFavorites] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchFavorites = async () => {
        if (!token) {
            alertError('You must login first');
            setLoading(false);
            return;
        }
        try {
            setLoading(true);
            const res = await getFavorites(token);

            setFavorites(res.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (name: string) => {
        await deleteFavorite(token!, name);
        fetchFavorites();
    };

    useEffect(() => {
        fetchFavorites();
    }, []);

    if (loading) return <p className='p-4'>Loading favorites...</p>;

    if (!favorites.length) return <p className='p-4'>No favorites found.</p>;

    return (
        <div className='p-4'>
            <h2 className='text-xl font-bold mb-4'>My Favorite Pokémon</h2>
            <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4'>
                {favorites.map((pokemon: any) => (
                    <div
                        key={pokemon.pokemon_name}
                        className='border rounded-lg shadow-md p-4 flex flex-col items-center bg-white'
                    >
                        <p className='capitalize font-semibold text-gray-700'>
                            {pokemon.pokemon_name}
                        </p>
                        <button
                            className='px-3 py-1 text-sm bg-red-500 hover:bg-red-600 rounded-md'
                            onClick={() => handleDelete(pokemon.pokemon_name)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FavoritesList;
