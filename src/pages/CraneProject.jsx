import "../styles/projectPage.css";
import { Link } from "react-router-dom";

function CraneProject() {

    return (

        <section className="project-page">

            <Link to="/" className="back-btn">
                ← Back to Work
            </Link>

            <h1>Crane Management System</h1>

            <img src="/project1.png" alt="" />

            <p>
                The Crane Management System is a web-based application designed to simplify and streamline crane rental and booking operations. The platform allows users to book cranes, track booking activities, and manage operational workflows through an organized digital system. It provides an efficient way for companies to manage crane availability, user information, and booking records from a centralized interface.
<br/><br/>
                The application improves the traditional crane rental process by digitizing booking management and reducing manual coordination. Through a user-friendly interface, customers can request crane services while administrators can monitor and manage all operations through a dedicated dashboard. The system ensures better tracking of bookings, efficient user management, and improved transparency in crane operations.
<br/><br/>
                The frontend of the application is built using React.js, which enables a responsive and dynamic user interface. The backend is powered by Node.js, handling server-side logic and API communication. MySQL is used as the database to store booking records, user information, and operational data. The system also uses JavaScript and CSS to ensure smooth functionality and a visually structured interface.
            </p>

            <h3>Tech Stack</h3>

            <ul>
                <li>React.js – Builds a dynamic and responsive frontend interface.</li>
                <li>Node.js – Handles backend operations and server logic.</li>
                <li>JavaScript – Enables application functionality and client-side interactions.</li>
                <li>CSS – Provides styling and responsive layout for the user interface.</li>
                <li>MySQL – Stores and manages user data, booking records, and system information.</li>
            </ul>

            <h3>Key Features</h3>

            <ul>
                <li>Crane booking management</li>
                <li>User authentication system</li>
                <li>Admin dashboard</li>
                <li>User management</li>
                <li>Booking tracking</li>
            </ul>

        </section>

    )
}

export default CraneProject