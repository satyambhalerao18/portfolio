import "../styles/projectPage.css";
import { Link } from "react-router-dom";

function AIDetector() {

    return (

        <section className="project-page">

            <Link to="/" className="back-btn">
                ← Back to Work
            </Link>

            <h1>AI Content Detector</h1>

            <img src="/project3.png" alt="AI Detector project" />

            <p>
                The AI Image & Video Detector is a web-based application designed to identify and analyze whether images or videos are generated using artificial intelligence. With the increasing use of AI-generated media, the platform helps users verify the authenticity of digital content quickly and efficiently. The system allows users to upload images, videos, or text and receive analysis results indicating whether the content may be AI-generated.
                <br /><br />
                The application provides a simple and user-friendly interface where users can easily upload files for analysis. Once the content is submitted, the system processes the input and generates detection results in real time. This helps users verify media authenticity and identify potential AI-generated content.
                <br /><br />
                The frontend of the system is developed using React.js, providing a responsive and interactive user interface. The backend is built with Node.js and Express.js, which manage the application logic and API communication. MySQL is used to store user data and analysis records, while JavaScript and CSS help deliver smooth functionality and a clean user experience.
            </p>

            <h3>Tech Stack</h3>

            <ul>
                <li>React.js – Frontend development for building the interactive user interface</li>
                <li>CSS – Styling and responsive design for the user interface</li>
                <li>Node.js – Backend runtime environment for server-side operations</li>
                <li>Express.js – Framework for creating APIs and handling server routes</li>
                <li>MySQL – Database used to store user data and detection records</li>
                <li>JavaScript – Core programming language for application logic</li>
            </ul>

            <h3>Key Features</h3>

            <ul>
                <li>Image Detector</li>
                <li>Video Detector</li>
                <li>AI-generated text detection</li>
                <li>User-friendly interface</li>
                <li>Fast content analysis</li>
                <li>Real-time detection results</li>
            </ul>

        </section>

    )
}

export default AIDetector