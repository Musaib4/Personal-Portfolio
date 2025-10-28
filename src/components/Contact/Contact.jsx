import React, { useRef } from "react";
import './Contact.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useInView } from "react-intersection-observer";

const Contact = () => {
  const ref = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate a fake delay
    toast.info("Sending message...", { theme: 'colored', autoClose: 1000 });

    setTimeout(() => {
      toast.success("✅ Message sent successfully!", { theme: 'colored', autoClose: 3000 });
      ref.current.reset();
    }, 1500);
  };

  const { ref: myTitleRef, inView: titleVisible } = useInView();

  return (
    <div className="form-container" id="contact">
      <h2 ref={myTitleRef} className={titleVisible ? "component-headings show" : "component-headings"}>
        Get in <span className="heading-highlight">touch</span> with me 💬
      </h2>
      <div className="underline"></div>
      <p>Fill up this form with correct details to connect with me</p>

      <form ref={ref} onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your name" required />
        <input type="email" name="email" placeholder="Your email" required />
        <textarea id="textarea" name="message" placeholder="Your message" required></textarea>
        <button className="submit-btn" type="submit">
          Submit
        </button>
        <ToastContainer />
      </form>
    </div>
  );
};

export default Contact;
