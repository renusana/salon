// Signup page

import { useState } from "react";
import signupimg from "../assets/images/signupimg.jpg"; 

export default function Signup() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Signup successful!");
        setForm({ name: "", email: "", password: "" });
    };

    return (
        <div
            className="d-flex align-items-center justify-content-center"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(0,0,0,0.6), rgba(42, 42, 42, 0.6)),
                    url(${signupimg})
                `,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
            }}
        >
            <div className="card shadow-lg p-4 bg-transparent" style={{ width: "420px", backdropFilter: "blur(6px)" }}>
                <h2 className="text-center mb-4 text-white">Create Account</h2>

                <form onSubmit={handleSubmit}>

                    {/* Name */}
                    <div className="mb-3">
                        <label className="form-label text-white">Full Name</label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-person-fill"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label text-white">Email Address</label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-envelope-fill"></i>
                            </span>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label text-white">Password</label>
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-lock-fill"></i>
                            </span>
                            <input
                                type="password"
                                className="form-control"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Create password"
                                required
                            />
                        </div>
                    </div>

                    <button className="btn btn-outline-success w-100 mt-3">
                        <i className="bi bi-person-plus-fill me-2"></i>
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
}
