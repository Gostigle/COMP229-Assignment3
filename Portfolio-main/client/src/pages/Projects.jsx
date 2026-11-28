import CrudPage from '../components/CrudPage';

function Projects() {
    const fields = [
        { name: 'title', label: 'Project Title', required: true },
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
            title="My Projects"
            url="/api/projects"
            fields={fields}
        />
    );
}

export default Projects;