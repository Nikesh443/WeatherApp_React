import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formNotice, setFormNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormNotice(
      "Your details are valid, but this demo form isn't connected to a message service, so nothing was sent."
    );
  };

  return (
    <main className="contact-page">
      <section className="contact-card" aria-labelledby="contact-title">
        <div className="contact-intro">
          <p className="contact-eyebrow">We'd love to hear from you</p>
          <h1 id="contact-title">Get in touch.</h1>
          <p className="contact-description">
            Have a question or feedback about Weatherly? Leave us a message below.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="6" required />
          </label>
          <p className="contact-note">
            This form is a demo and does not send messages yet.
          </p>
          <button className="contact-submit" type="submit">Send message</button>
          {formNotice && (
            <p className="contact-notice" role="status">{formNotice}</p>
          )}
        </form>
      </section>
    </main>
  );
}
