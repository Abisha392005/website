import React, { useState } from 'react';
import '../styles/theme.css';

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your feedback ❤️");
    setForm({ name: "", email: "", message: "" });
  };
  return (
    <div className='contact-page'>
      <h1 className='contact-title'>Contact  Abi's Fast Food</h1>
      <div className='contact-container'>
        <div className='contact-info'>
          <h2>Get in Touch</h2>
         
          <p>
            <strong>Shop Name:</strong><br />
            Abi's Fast Food
          </p>

          <p>
            <strong>Phone:</strong><br />
            +91 9876543210
          </p>

          <p>
            <strong>Email:</strong><br />
            abisfastfood@gmail.com
          </p>
          <p>
            <strong>Address:</strong><br />
            123 Food Street,<br />
            Flavor Town, FT 56789
          </p>
          <p>
            <strong>Opening Hours:</strong><br />
            Mon-Sun: 10:00 AM - 10:00 PM
          </p>
        </div>
        <div className='contact-form'>
          <h2>Send Feedback </h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Submit Feedback</button>
          </form>
          </div>
      </div>


    </div>
  );
};

export default Contact;