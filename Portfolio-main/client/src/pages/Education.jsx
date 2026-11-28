import CrudPage from '../components/CrudPage';

function Education() {
    const fields = [
        { name: 'title', label: 'Qualification', required: true },
        { name: 'firstname', label: 'First Name' },
        { name: 'lastname', label: 'Last Name' },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'completion', label: 'Completion Date', type: 'date' },
        {
            name: 'description',
            label: 'Description',
            type: 'textarea',
            required: true
        }
    ];

    return (
        <CrudPage
            title="Education"
            url="/api/qualifications"
            fields={fields}
        />
    );
}

export default Education;