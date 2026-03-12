import "../styles/projectPage.css";
import { Link } from "react-router-dom";

function AboutInfo() {

    return (

        <section className="project-page">

            <Link to="/" className="back-btn">
                ← Back to Work
            </Link>

            <h1>About Me</h1>

            <img src="/project3.png" alt="" />

            <p>
                I am a passionate Frontend Developer with a strong interest in building modern, responsive, and user-friendly web applications. I specialize in creating clean and efficient user interfaces using technologies such as React.js, JavaScript, HTML, and CSS. My focus is on developing intuitive designs and smooth user experiences that make web applications easy to use and visually appealing.
                I enjoy transforming ideas and requirements into interactive digital solutions. By using modern frontend frameworks and best development practices, I build applications that are scalable, maintainable, and optimized for performance across different devices and screen sizes.
                <br /><br />
                I also pay close attention to UI consistency, accessibility, and responsive design to ensure that users have a seamless experience on both desktop and mobile platforms.
                Throughout my learning and development journey, I have worked on several projects such as a Crane Management System, Customer Relationship Management (CRM) platform, Salon Booking System, and AI Image & Video Detector.
                <br /><br />
                These projects helped me gain practical experience in building frontend interfaces, integrating APIs, and working with backend technologies like Node.js, Express, and MySQL.
                I am always eager to improve my skills, explore new technologies, and stay updated with the latest trends in web development. My goal is to continue growing as a developer while contributing to meaningful projects that solve real-world problems and deliver great user experiences.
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

        </section>

    )
}

export default AboutInfo