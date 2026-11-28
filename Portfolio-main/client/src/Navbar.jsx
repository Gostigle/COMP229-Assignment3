import { Link, useNavigate } from 'react-router-dom';
import auth from './lib/auth-helper';
import { signout } from './lib/api-auth';

function Navbar() {
    const navigate = useNavigate();
    const jwt = auth.isAuthenticated();

    const handleSignout = async () => {
        try {
            await signout();
        } finally {
            auth.clearJWT();
            navigate('/signin');
            window.location.reload();
        }
    };

    return (
        <nav>
            <div className="logo">RM</div>

            <div>
                <Link to="/">Home</Link>
                <Link to="/about">About Me</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/education">Education</Link>
                <Link to="/services">Services</Link>
                <Link to="/contact">Contact Me</Link>

                {!jwt && (
                    <>
                        <Link to="/signup">Sign Up</Link>
                        <Link to="/signin">Sign In</Link>
                    </>
                )}

                {jwt && (
                    <>
                        <span style={{
                            color: 'white',
                            marginLeft: '20px'
                        }}>
                            {jwt.user.name} ({jwt.user.role})
                        </span>

                        <button
                            className="button"
                            onClick={handleSignout}
                        >
                            Sign Out
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;