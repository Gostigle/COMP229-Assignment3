import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signin } from '../lib/api-auth';
import auth from '../lib/auth-helper';

function Signin() {
    const navigate = useNavigate();

    const [values, setValues] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (event) => {
        setValues({
            ...values,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const data = await signin(values);

            if (data.error) {
                setError(data.error);
            } else {
                auth.authenticate(data);
                navigate('/');
                window.location.reload();
            }
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="page">
            <h1>Sign In</h1>

            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {error && <p>{error}</p>}

                <button className="button">
                    Sign In
                </button>
            </form>
        </div>
    );
}

export default Signin;