
function Projects() {

  const projects = [
    {
      title: "Blood Donor Management",
      tech: "React JS, Bootstrap",
      description: "A website to connect blood donors with people who need blood."
    },
    {
      title: "AI Routine Fixer",
      tech: "Python, Streamlit",
      description: "An application that helps students plan their daily routines."
    },
    {
      title: "Attendance Manager",
      tech: "Java",
      description: "A system to track student attendance and attendance percentage."
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <div className="projects-container">

        {projects.map((project) => (
          <div className="project-card" key={project.title}>

            <h3>{project.title}</h3>

            <p>{project.tech}</p>

            <p>{project.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
