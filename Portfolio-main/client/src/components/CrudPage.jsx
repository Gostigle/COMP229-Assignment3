import { useState, useEffect } from 'react';
import { list, create, update, remove } from '../lib/api-crud';
import auth from '../lib/auth-helper';

function CrudPage({ title, url, fields }) {
    const emptyForm = {};

    fields.forEach((field) => {
        emptyForm[field.name] = '';
    });

    const [items, setItems] = useState([]);
    const [values, setValues] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const admin = auth.isAdmin();

    const loadItems = async () => {
        try {
            const data = await list(url);
            setItems(data);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        loadItems();
    }, [url]);

    const handleChange = (event) => {
        setValues({
            ...values,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setMessage('');

        try {
            if (editId) {
                await update(url, editId, values);
                setMessage('Record updated successfully.');
            } else {
                await create(url, values);
                setMessage('Record created successfully.');
            }

            setValues(emptyForm);
            setEditId(null);
            loadItems();

        } catch (error) {
            setError(error.message);
        }
    };

    const handleEdit = (item) => {
        const form = {};

        fields.forEach((field) => {
            form[field.name] = item[field.name] || '';

            if (field.type === 'date' && form[field.name]) {
                form[field.name] =
                    form[field.name].substring(0, 10);
            }
        });

        setValues(form);
        setEditId(item._id);
        setMessage('');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this record?')) {
            return;
        }

        try {
            await remove(url, id);
            setMessage('Record deleted successfully.');

            if (editId === id) {
                setEditId(null);
                setValues(emptyForm);
            }

            loadItems();
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="page">
            <h1>{title}</h1>

            <p>
                Access: {admin ? 'Administrator' : 'Read Only'}
            </p>

            {admin && (
                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                >
                    <h2>
                        {editId ? 'Edit Record' : 'Add New Record'}
                    </h2>

                    {fields.map((field) => (
                        <div
                            className="form-group"
                            key={field.name}
                        >
                            <label>{field.label}</label>

                            {field.type === 'textarea' ? (
                                <textarea
                                    name={field.name}
                                    value={values[field.name]}
                                    onChange={handleChange}
                                    required={field.required}
                                />
                            ) : (
                                <input
                                    type={field.type || 'text'}
                                    name={field.name}
                                    value={values[field.name]}
                                    onChange={handleChange}
                                    required={field.required}
                                />
                            )}
                        </div>
                    ))}

                    <button className="button">
                        {editId ? 'Update' : 'Add'}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            className="button"
                            onClick={() => {
                                setEditId(null);
                                setValues(emptyForm);
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>
            )}

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {message && (
                <p style={{ color: 'green' }}>{message}</p>
            )}

            <h2>Saved Records</h2>

            {items.length === 0 && <p>No records found.</p>}

            {items.map((item) => (
                <div className="record-card" key={item._id}>
                    {fields.map((field) => (
                        <p key={field.name}>
                            <strong>{field.label}: </strong>

                            {field.type === 'date'
                                ? item[field.name]?.substring(0, 10)
                                : item[field.name]}
                        </p>
                    ))}

                    {admin && (
                        <>
                            <button
                                className="button"
                                onClick={() => handleEdit(item)}
                            >
                                Edit
                            </button>

                            <button
                                className="button delete-button"
                                onClick={() => handleDelete(item._id)}
                            >
                                Delete
                            </button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default CrudPage;