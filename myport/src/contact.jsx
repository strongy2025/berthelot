import React, { useState } from "react";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      console.log('Form submitted:', formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section className="contact-container">
      <div className="contact-content">
        <h1 className="contact-title">Get In Touch</h1>
        <p className="contact-subtitle">Have a question or want to work together? I'd love to hear from you!</p>

        <div className="contact-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                rows="6"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-submit">Send Message</button>
          </form>

          <div className="contact-info">
            <div className="info-item">
              <h3>Email</h3>
              <p><a href="https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Faccounts.google.com%2F&dsh=S137424539%3A1768904544723093&followup=https%3A%2F%2Faccounts.google.com%2F&ifkv=AXbMIuBh21ch9j1ykonQSIcM52CWQvs0OPmCrCGSWLCYLDmM1aLiVVw2YxAVytK1S_7U8vF1o_am&passive=1209600&flowName=GlifWebSignIn&flowEntry=ServiceLogin">berthelotstrong@gmail.com</a></p>
            </div>
            <div className="info-item">
              <h3>Location</h3>
              <p>Gisenyi, Rwanda 🇷🇼</p>
            </div>
            <div className="info-item">
              <h3>Phone</h3>
              <p><a href="tel:+250700000000">+250 793589907</a></p>
            </div>
          </div>
        </div>

        {submitted && (
          <div className="success-message">
            ✓ Thank you! Your message has been sent successfully. I'll get back to you soon!
          </div>
        )}
      </div>
    </section>
  );
}

export default Contact;


