// Login page

import { useState } from "react";
import loginimg from "../assets/images/loginimg.jpg";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.email === "admin@gmail.com" && form.password === "1234") {
            alert("Login successful");
        } else {
            setError("Invalid credentials");
        }
    };

    return (
        <div
            className="d-flex align-items-center justify-content-center"
            style={{
                backgroundImage: `
        linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
        url(${loginimg})
    `,
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "100vh",
            }}

        >
            <div className="card shadow-lg p-4 bg-transparent" style={{ width: "400px", backdropFilter: "blur(5px)" }}>
                <h2 className="text-center text-white mb-4">Login</h2>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>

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
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                    </div>

                    <button className="btn btn-outline-primary w-100 mt-2">
                        <i className="bi bi-box-arrow-in-right me-2"></i>
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
