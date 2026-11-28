import auth from './auth-helper';

const request = async (url, method, data) => {
    const jwt = auth.isAuthenticated();

    const headers = {
        'Content-Type': 'application/json'
    };

    if (jwt) {
        headers.Authorization = `Bearer ${jwt.token}`;
    }

    const response = await fetch(url, {
        method: method,
        headers: headers,
        body: data ? JSON.stringify(data) : undefined
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.error || result.message || 'Request failed'
        );
    }

    return result;
};

export const list = (url) => {
    return request(url, 'GET');
};

export const create = (url, data) => {
    return request(url, 'POST', data);
};

export const update = (url, id, data) => {
    return request(`${url}/${id}`, 'PUT', data);
};

export const remove = (url, id) => {
    return request(`${url}/${id}`, 'DELETE');
};