const auth = {
    isAuthenticated() {
        const jwt = sessionStorage.getItem('jwt');

        if (jwt) {
            return JSON.parse(jwt);
        }

        return false;
    },

    authenticate(data) {
        sessionStorage.setItem('jwt', JSON.stringify(data));
    },

    clearJWT() {
        sessionStorage.removeItem('jwt');
    },

    isAdmin() {
        const jwt = this.isAuthenticated();

        return jwt && jwt.user.role === 'admin';
    }
};

export default auth;