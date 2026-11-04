
function Projects() {
  return (
    <div className="page">
      <h1>My Projects</h1>

      <div className="projects">

        <div className="project-card">
          <h2>Hospital Management System</h2>

          <p>
            A Java application developed to manage
            hospital patients and medical staff using
            object-oriented programming.
          </p>

          <p>
            <strong>My Role:</strong> Java Developer.
          </p>

          <p>
            <strong>Outcome:</strong> Practiced inheritance,
            polymorphism, constructors, and abstract classes.
          </p>
        </div>

        <div className="project-card">
          <h2>AI Search Algorithms</h2>

          <p>
            A Python project implementing search
            algorithms such as BFS, DFS, and Uniform
            Cost Search to solve different problems.
          </p>

          <p>
            <strong>My Role:</strong> Python Developer.
          </p>

          <p>
            <strong>Outcome:</strong> Developed solutions
            for graph navigation and search problems.
          </p>
        </div>

        <div className="project-card">
          <h2>Portfolio Web Application</h2>

          <p>
            A full-stack portfolio application developed
            using React, Node.js, Express, and MongoDB.
          </p>

          <p>
            <strong>My Role:</strong> Full-Stack Developer.
          </p>

          <p>
            <strong>Outcome:</strong> Built a portfolio
            with frontend pages and REST API endpoints.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Projects;
