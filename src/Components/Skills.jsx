
function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
    "Python",
    "Java"
  ];

  return (
    <section className="skills" id="skills">

      <h2>My Skills</h2>

      <div className="skills-container">

        {skills.map((skill) => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}

      </div>

    </section>
  );
}

export default Skills;
