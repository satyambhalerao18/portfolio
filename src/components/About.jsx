import "../styles/about.css";
import { Link } from "react-router-dom";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-left">
        <h2>About Me</h2>

        <p>
          I am a Frontend Developer with experience in building modern and responsive web applications using <b>React.js, JavaScript, HTML, and CSS</b>. I enjoy creating clean user interfaces and improving user experience.
          </p><p>
          I have worked on projects like Crane Management System, Salon Booking System, CRM, and AI detection tools. I am always eager to learn new technologies and build applications that solve real-world problems.        </p>

          <Link to="/AboutInfo" className="read-more-btn">
            Read More
          </Link>
      </div>

      <div className="about-right">

        <div className="about-card">
          <h3>Frontend</h3>
          <p>React.js, JavaScript, HTML, CSS</p>
        </div>

        <div className="about-card">
          <h3>Backend</h3>
          <p>Node.js, Express</p>
        </div>

        <div className="about-card">
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code</p>
        </div>

      </div>

    </section>
  )
}

export default About