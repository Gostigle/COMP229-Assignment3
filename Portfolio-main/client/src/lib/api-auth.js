export const signup = async (user) => {
    const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });

    return response.json();
};

export const signin = async (user) => {
    const response = await fetch('/auth/signin', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });

    return response.json();
};

export const signout = async () => {
    const response = await fetch('/auth/signout');
    return response.json();
};