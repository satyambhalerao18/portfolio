import "../styles/projects.css";
import { Link } from "react-router-dom";

function Projects() {
  return (
    <section id="projects" className="projects">

      <h2 className="projects-title">My Projects</h2>

      <div className="projects-container">

        {/* CRM PROJECT */}

        <div className="project-card">
          <img src="/Images/crm.png" alt="CRM Project" />

          <h3>Customer Relationship Management</h3>

          <p>
            CRM application for managing customers, leads, and sales processes.
            Provides a centralized dashboard for better business insights.
          </p>

          <div className="project-tech">
            React • CSS • MySQL • Javascript
          </div>

          <Link to="/CrmProject" className="read-more-btn">
            Read More
          </Link>
        </div>


        {/* CRANE PROJECT */}

        <div className="project-card">
          <img src="/Images/Crane.png" alt="Crane Management System" />

          <h3>Crane Management System</h3>

          <p>
            Web application to manage crane bookings, users,
            and admin operations efficiently.
          </p>

          <div className="project-tech">
            React • Node.js • CSS • MySQL • Javascript
          </div>

          <Link to="/crane-project" className="read-more-btn">
            Read More
          </Link>
        </div>


        {/* AI DETECTOR */}

        <div className="project-card">
          <img src="/Images/Detector.png" alt="AI Detector" />

          <h3>AI Image & Video Detector</h3>

          <p>
            AI-powered tool that detects AI-generated images,
            videos, and text content with real-time analysis.
          </p>

          <div className="project-tech">
            React • Node.js • MySQL • CSS • Javascript • Express
          </div>

          <Link to="/ai-detector" className="read-more-btn">
            Read More
          </Link>
        </div>

      </div>

    </section>
  );
}

export default Projects;