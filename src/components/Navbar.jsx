import "../styles/navbar.css";

function Navbar(){
  return(
    <nav className="navbar">

      <div className="logo">
        Satyam | Developer
      </div>

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Work</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="https://github.com/">Source Code</a></li>
      </ul>

    </nav>
  )
}

export default Navbar