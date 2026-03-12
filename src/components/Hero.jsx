import "../styles/hero.css";
import ComputerCanvas from "../canvas/Computer";

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-text">
                <h1>
                    Hi, I'm <span>Satyams</span>
                </h1>
                <h3>React Developer | Front End Developer | Backend Developer</h3>

                <p>I build modern, responsive web applications using
                    React.js, Node.js, and MySQL. I enjoy creating
                    efficient solutions and clean user interfaces.</p>
                <div className="hero-buttons">
                    <a href="#projects" className="btn-primary">View Projects</a>
                    <a href="/resume.pdf" className="btn-secondary">Download Resume</a>
                </div>

            </div>

            <div className="hero-model">

                <img
                    src="/Images/profile.png"
                    alt="Satyam Bhalerao"
                    className="hero-img"
                />

            </div>

        </section>
    );
}

export default Hero;