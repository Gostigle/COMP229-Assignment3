import CrudPage from '../components/CrudPage';
import auth from '../lib/auth-helper';
import { Link } from 'react-router-dom';

function Contact() {
    const fields = [
        { name: 'firstname', label: 'First Name', required: true },
        { name: 'lastname', label: 'Last Name', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'contactNumber', label: 'Contact Number', type: 'tel' },
        { name: 'message', label: 'Message', type: 'textarea' }
    ];

    if (!auth.isAuthenticated()) {
        return (
            <div className="page">
                <h1>Contact Me</h1>
                <p>Please sign in to view contacts.</p>
                <Link className="button" to="/signin">
                    Sign In
                </Link>
            </div>
        );
    }

    return (
        <CrudPage
            title="Contact Me"
            url="/api/contacts"
            fields={fields}
        />
    );
}

export default Contact;