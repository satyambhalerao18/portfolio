import "../styles/skills.css";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt } from "react-icons/fa";


function Skills() {
  return (
    <section id="skills" className="skills">

      <h2 className="skills-title">Tech Stack</h2>

      <div className="skills-container">

        <div className="skills-container">

          <div className="skill-card">
            <img src="/skills/react.png" alt="React" className="skill-img" />
            <h3>React.js</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/node.png" alt="Node" className="skill-img" />
            <h3>Node.js</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/mysql.png" alt="MySQL" className="skill-img" />
            <h3>MySQL</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/html.png" alt="HTML" className="skill-img" />
            <h3>HTML</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/css.png" alt="CSS" className="skill-img" />
            <h3>CSS</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/java.png" alt="JavaScript" className="skill-img" />
            <h3>JavaScript</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/mongodb.png" alt="JavaScript" className="skill-img" />
            <h3>MongoDB</h3>
          </div>

          <div className="skill-card">
            <img src="/skills/git.png" alt="JavaScript" className="skill-img" />
            <h3>JavaScript</h3>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Skills;