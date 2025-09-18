export const pokemonList = async ({
    name,
    page = 1,
}: {
    name?: string;
    page?: number;
}) => {
    if (name) {
        const res = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );
        if (!res.ok) return { results: [], count: 0 };
        const data = await res.json();
        return { results: [data], count: 1 };
    }

    const limit = 100;
    const offset = (page - 1) * limit;
    const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;

    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    const data = await res.json();
    return { results: data.results, count: Math.ceil(data.count / limit) };
};

export const addFavorite = async (token: string, pokemon: any) => {
    const res = await fetch(
        `${import.meta.env.VITE_API_URL}/pokemon/favorites`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(pokemon),
        }
    );
    return res.json();
};

export const getFavorites = async (token: string) => {
    const res = await fetch(
        `${import.meta.env.VITE_API_URL}/pokemon/favorites`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return res.json();
};

export const removeFavorite = async (token: string, id: string) => {
    const res = await fetch(
        `${import.meta.env.VITE_API_URL}/pokemon/favorites/${id}`,
        {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return res.json();
};

export const pokemonListType = async (selectedType: string) => {
    const res = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`);

    const data = await res.json();

    return data;
};

export const getTeam = async (token: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/pokemon/teams`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    return res.json();
};

export const addToTeam = async (token: string, name: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/pokemon/teams`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ pokemon_name: name }),
    });

    return res.json();
};

export const removeFromTeam = async (token: string, name: string) => {
    const res = await fetch(
        `${import.meta.env.VITE_API_URL}/pokemon/teams/${name}`,
        {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
        }
    );

    return res.json();
};

export const deleteFavorite = async (token: string, name: string) => {
    const res = await fetch(
        `${import.meta.env.VITE_API_URL}/pokemon/favorites/${name}`,
        {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
        }
    );

    return res.json();
};

export const deleteTeam = async (token: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/pokemon/teams`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
    });

    return res.json();
};
