export interface UserRegisterRequest {
    username: string;
    name: string;
    password: string;
}

export interface UserLoginRequest {
    username: string;
    password: string;
}

export interface UserUpdateNameRequest {
    name: string;
}

export interface UserUpdatePasswordRequest {
    password: string;
}

export const userRegister = async ({
    username,
    name,
    password,
}: UserRegisterRequest) => {
    return await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            username,
            password,
            name,
        }),
    });
};

export const userLogin = async ({ username, password }: UserLoginRequest) => {
    return await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            username,
            password,
        }),
    });
};

export const userUpdateProfile = async (
    token: string,
    { name }: UserUpdateNameRequest
) => {
    return await fetch(`${import.meta.env.VITE_API_URL}/users/current`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            name,
        }),
    });
};

export const userUpdatePassword = async (
    token: string,
    { password }: UserUpdatePasswordRequest
) => {
    return await fetch(`${import.meta.env.VITE_API_URL}/users/current`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            password,
        }),
    });
};

export const userDetail = async (token: string) => {
    return await fetch(`${import.meta.env.VITE_API_URL}/users/current`, {
        method: 'GET',
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });
};

export const userLogout = async (token: string) => {
    return await fetch(`${import.meta.env.VITE_API_URL}/users/logout`, {
        method: 'DELETE',
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
        },
    });
};
