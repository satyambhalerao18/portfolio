import "../styles/projectPage.css";
import { Link } from "react-router-dom";

function CrmProject() {
    return (

        <section className="project-page">
            <Link to="/" className="back-btn">
                ← Back to Work
            </Link>
            <h1>Customer Relationship Management (CRM) System</h1>

            <img src="/project1.png" alt="" />

            <p>
                The Customer Relationship Management (CRM) System is a web-based application designed to help businesses manage customer interactions, track leads, and streamline operational workflows. The system provides a centralized platform where administrators and users can efficiently manage customer information, bookings, and business operations through an intuitive dashboard.
<br/><br/>
                This application improves productivity by organizing customer data, monitoring activities, and simplifying the management of business processes. It allows administrators to oversee all operations, while users can easily interact with the system to manage bookings and track services. The CRM platform ensures better communication, improved data management, and enhanced decision-making for businesses.
<br/><br/>
                The project focuses on delivering a responsive and scalable web application with a clean user interface and efficient backend services. The frontend is developed using React.js, which provides a dynamic and responsive user interface. The backend is built with Node.js and Express, enabling secure API communication and server-side logic. MySQL is used as the database to store and manage structured data such as user details, booking information, and operational records.
            </p>

            <h3>Tech Stack</h3>

            <ul>
                <li>React.js – Used to build the interactive frontend and reusable UI components.</li>
                <li>Node.js – Handles backend server operations and application logic.</li>
                <li>Express.js – Manages API routes and server-side functionality.</li>
                <li>MySQL – Stores and manages application data in a structured relational database.</li>
            </ul>

            <h3>Features</h3>

            <ul>
                <li>User authentication</li>
                <li>Admin dashboard</li>
                <li>Crane booking management</li>
                <li>User management</li>
            </ul>

        </section>

    )
}

export default CrmProject;