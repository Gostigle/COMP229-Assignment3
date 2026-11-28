import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../lib/api-auth';

function Signup() {
    const navigate = useNavigate();

    const [values, setValues] = useState({
        name: '',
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
            const data = await signup(values);

            if (data.error) {
                setError(data.error);
            } else {
                alert('Account created successfully!');
                navigate('/signin');
            }
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="page">
            <h1>Sign Up</h1>

            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name</label>
                    <input
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        required
                    />
                </div>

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
                        minLength={6}
                        required
                    />
                </div>

                {error && <p>{error}</p>}

                <button className="button">
                    Sign Up
                </button>
            </form>
        </div>
    );
}

export default Signup;