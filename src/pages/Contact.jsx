// Contact page

import { useState } from "react";
import contactimg from "../assets/images/contactimg.jpg";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <div className="container my-5">
            <div className="row align-items-center shadow rounded-4 overflow-hidden bg-warning-subtle">

                {/* Left Side Image */}
                <div className="col-md-6 p-0">
                    <img
                        src={contactimg}
                        alt="Contact"
                        className="img-fluid h-100 w-100"
                        style={{ objectFit: "cover", minHeight: "500px" }}
                    />
                </div>

                {/* Right Side Form */}
                <div className="col-md-6 p-5">
                    <h2 className="mb-4 text-center">Contact Us</h2>

                    {submitted && (
                        <div className="alert alert-success">
                            Message sent successfully ✨✨!
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* Name */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-person-fill"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Your Name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="input-group mb-3">
                            
                            <span className="input-group-text">
                                <i className="bi bi-envelope-fill"></i>
                            </span>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email Address"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Message */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-chat-dots-fill"></i>
                            </span>
                            <textarea
                                className="form-control"
                                placeholder="Your Message"
                                name="message"
                                rows="4"
                                value={form.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button className="btn btn-primary w-100">
                            <i className="bi bi-send-fill me-2"></i>
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
