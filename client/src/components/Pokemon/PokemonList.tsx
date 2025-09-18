import { useEffectOnce, useLocalStorage } from 'react-use';
import { useState } from 'react';
import { pokemonList, pokemonListType } from '../../lib/api/PokemonApi';
import { Link, useNavigate } from 'react-router';
import PokemonDetail from './PokemonDetail';
import { addToTeam } from '../../lib/api/PokemonApi';
import { alertError, alertSuccess } from '../../lib/alert';

export default function PokemonList() {
    const [type, setType] = useState('');
    const [types, setTypes] = useState<string[]>([]);
    const [token, _] = useLocalStorage('token', '');
    const [name, setName] = useState('');
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [allPokemons, setAllPokemons] = useState<any[]>([]);
    const [pokemons, setPokemons] = useState<any[]>([]);
    const [filteredPokemons, setFilteredPokemons] = useState<any[]>([]);
    const [selectedName, setSelectedName] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleAddToTeam = async (pokemonName: string) => {
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const res = await addToTeam(token, pokemonName);

            if (res.code !== 201) {
                await alertError(res.message);
                return;
            }

            await alertSuccess(`${pokemonName} added to your team!`);
        } catch (err) {
            await alertError('Failed to add Pokémon to team');
        }
    };

    const handleTypeChange = async (e: any) => {
        const selectedType = e.target.value;
        setType(selectedType);
        setPage(1);

        if (!selectedType) {
            // reset to all pokemons
            setFilteredPokemons(allPokemons);
            setPokemons(allPokemons.slice(0, 20));
            setTotalPage(Math.ceil(allPokemons.length / 20));
            return;
        }

        try {
            const data = await pokemonListType(selectedType);
            const typePokemons = data.pokemon.map((p: any) => p.pokemon.name);

            const filtered = allPokemons.filter((pokemon: any) =>
                typePokemons.includes(pokemon.name)
            );

            setFilteredPokemons(filtered);
            setPokemons(filtered.slice(0, 20));
            setTotalPage(Math.ceil(filtered.length / 20));
        } catch (err) {
            console.error(err);
        }
    };

    const fetchTypes = async () => {
        try {
            const res = await fetch('https://pokeapi.co/api/v2/type');
            const data = await res.json();
            const typeNames = data.results.map((t: any) => t.name);
            setTypes(typeNames);
        } catch (err) {
            console.error(err);
        }
    };

    const getPages = () => {
        const pages = [];
        for (let i = 1; i <= totalPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    const handleSearchName = (e: any) => {
        const value = e.target.value;
        setName(value);
        setPage(1);

        if (!value) {
            setFilteredPokemons(allPokemons);
            setPokemons(allPokemons.slice(0, 20));
            setTotalPage(Math.ceil(allPokemons.length / 20));
            return;
        }

        const filtered = allPokemons.filter((pokemon: any) =>
            pokemon.name.toLowerCase().includes(value.toLowerCase())
        );

        setFilteredPokemons(filtered);
        setPokemons(filtered.slice(0, 20));
        setTotalPage(Math.ceil(filtered.length / 20));
    };

    const handlePageChange = (page: number) => {
        setPage(page);
        const start = (page - 1) * 20;
        const end = start + 20;

        setPokemons(filteredPokemons.slice(start, end));
    };

    const fetchPokemon = async () => {
        const data = await pokemonList({ name: '' });
        setAllPokemons(data.results);
        setFilteredPokemons(data.results);
        setPokemons(data.results.slice(0, 20));
        setTotalPage(Math.ceil(data.results.length / 20));
    };

    useEffectOnce(() => {
        fetchPokemon().then(() => console.log('Pokémon fetched'));
        fetchTypes().then(() => console.log('Types fetched'));
    });

    return (
        <>
            <div className='flex items-center mb-6'>
                <i className='fas fa-users text-blue-400 text-2xl mr-3'></i>
                <h1 className='text-2xl font-bold text-white'>Pokémon List</h1>
            </div>

            {/* Search */}
            <div className='bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 p-6 mb-8 animate-fade-in'>
                <div className='flex items-center justify-between mb-4'>
                    <div className='flex items-center'>
                        <i className='fas fa-search text-blue-400 mr-3'></i>
                        <h2 className='text-xl font-semibold text-white'>
                            Search Pokémon
                        </h2>
                    </div>
                </div>
                <div className='mt-4'>
                    <input
                        type='text'
                        id='search_name'
                        name='search_name'
                        className='w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200'
                        placeholder='Search by name'
                        value={name}
                        onChange={handleSearchName}
                    />
                </div>
                {/* Type Filter */}
                <div className='mt-4'>
                    <select
                        value={type}
                        onChange={handleTypeChange}
                        className='w-full px-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200'
                    >
                        <option value=''>All Types</option>
                        {types.map((t) => (
                            <option key={t} value={t}>
                                {t.charAt(0).toUpperCase() + t.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Pokémon Cards */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {pokemons && pokemons.length > 0
                    ? pokemons.map((pokemon: any) => (
                          <div
                              key={pokemon.name}
                              className='bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 overflow-hidden card-hover animate-fade-in cursor-pointer'
                              onClick={() => setSelectedName(pokemon.name)}
                          >
                              <div className='p-6'>
                                  <h2 className='text-xl font-semibold text-white hover:text-blue-300 transition-colors duration-200 capitalize'>
                                      {pokemon.name}
                                  </h2>
                                  <button
                                      onClick={() =>
                                          handleAddToTeam(pokemon.name)
                                      }
                                      className='mt-3 w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition'
                                  >
                                      Add to Team
                                  </button>
                              </div>
                          </div>
                      ))
                    : []}
            </div>

            {/* Pagination */}
            {!name && (
                <div className='mt-10 flex justify-center'>
                    <nav className='flex items-center space-x-3 bg-gray-800 bg-opacity-80 rounded-xl shadow-custom border border-gray-700 p-3 animate-fade-in'>
                        {page > 1 && (
                            <a
                                href='#'
                                onClick={() => handlePageChange(page - 1)}
                                className='px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-all duration-200 flex items-center'
                            >
                                <i className='fas fa-chevron-left mr-2'></i>{' '}
                                Previous
                            </a>
                        )}
                        {getPages().map((value) => {
                            if (value === page) {
                                return (
                                    <a
                                        key={value}
                                        href='#'
                                        onClick={() => handlePageChange(value)}
                                        className='px-4 py-2 bg-gradient text-white rounded-lg shadow-md'
                                    >
                                        {value}
                                    </a>
                                );
                            } else {
                                return (
                                    <a
                                        key={value}
                                        href='#'
                                        onClick={() => handlePageChange(value)}
                                        className='px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600'
                                    >
                                        {value}
                                    </a>
                                );
                            }
                        })}
                        {page < totalPage && (
                            <a
                                href='#'
                                onClick={() => handlePageChange(page + 1)}
                                className='px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-all duration-200 flex items-center'
                            >
                                Next{' '}
                                <i className='fas fa-chevron-right ml-2'></i>
                            </a>
                        )}
                    </nav>
                </div>
            )}

            {/* Detail Modal */}
            {selectedName && (
                <PokemonDetail
                    name={selectedName}
                    onClose={() => setSelectedName(null)}
                />
            )}
        </>
    );
}
