import Navbar from "./navbar";
import "./contact.css";
import '../index.css';
"use client";
import { useActionState } from "react";
export default function Contact() {



  return (
    <>
    <Navbar/>
    <section className="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h1>Contact Us</h1>
          <p>
            Have questions or want to plan your next adventure?  
            Our team is here to help you every step of the way.
          </p>

          <div className="info-item">
            <strong>📍 Location:</strong>
            <span>Addis Ababa, Ethiopia</span>
          </div>

          <div className="info-item">
            <strong>📞 Phone:</strong>
            <span>+251 909 224 433</span>
          </div>

          <div className="info-item">
            <strong>✉ Email:</strong>
            <span>homelandtour@gmail.com</span>
          </div>
        </div>

        <form 
        className="contact-form">
          <h2>Send Message</h2>

          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />

          <textarea rows="5" placeholder="Your Message" required />

          <button type="submit" >send</button>
        </form>
      </div>
    </section>
    </>
  );
}