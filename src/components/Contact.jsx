import "../styles/contact.css";

function Contact(){
  return(
    <section id="contact" className="contact">

      <h2 className="contact-title">Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">

          <p><strong>Email:</strong> satyambhalerao09@gmail.com</p>

          <p><strong>Phone:</strong> +91 8796641492</p>

          <p><strong>Location:</strong> Pune, India</p>

          <p><strong>LinkedIn:</strong> linkedin.com/in/satyam</p>

          <p><strong>GitHub:</strong> github.com/satyam</p>

        </div>

        <form className="contact-form">

          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>

    </section>
  )
}

export default Contact