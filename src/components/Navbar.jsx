// Navbar page

import { NavLink, Link } from "react-router-dom";
import salonlogo from "../assets/images/salonlogo.jpg";
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
            <div className="container">

                {/* Logo */}
                <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
                    <img
                        src={salonlogo}
                        alt="SalonBook Logo"
                        height="40"
                        className="rounded-circle"
                    />
                    <span className="fw-bold fst-italic text-warning">BeautySalon</span>
                </Link>

                {/* Hamburger */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-lg-3">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about" end>
                                About
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/services">
                                Services
                            </NavLink>
                        </li>
                         <li className="nav-item">
                            <NavLink className="nav-link" to="/salonbooking" end>
                                SalonBooking
                            </NavLink>
                        </li>
                         <li className="nav-item">
                            <NavLink className="nav-link" to="/contact" end>
                                Contact
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-btn login" to="/login">
                                Login
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-btn signup" to="/signup">
                                Signup
                            </NavLink>
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    );
}
