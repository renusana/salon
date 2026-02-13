// Footer page

import salonlogo from "../assets/images/salonlogo.jpg";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-dark text-white mt-5 pt-5">
            <div className="container">
                <div className="row">

                    {/* Logo & Brand */}
                    <div className="col-md-4 mb-4 text-center text-md-start">
                        <img
                            src={salonlogo}
                            alt="SalonBook Logo"
                            width="50"
                            className="mb-2 rounded-circle"
                        />
                        <p>Style that speaks. Book your beauty appointment in minutes.</p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4 text-center">
                        <h5 className="text-warning mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
                            <li><Link to="/about" className="text-white text-decoration-none">About Us</Link></li>
                            <li><Link to="/services" className="text-white text-decoration-none">Services</Link></li>
                            <li><Link to="/contact" className="text-white text-decoration-none">Contact</Link></li>
                            <li><Link to="/book" className="text-white text-decoration-none">Book Now</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-4 mb-4 text-center text-md-start">
                        <h5 className="text-warning mb-3">Contact Us</h5>
                        <p className="mb-1"><i className="bi bi-telephone-fill me-2"></i> +91 98765 43210</p>
                        <p className="mb-1"><i className="bi bi-envelope-fill me-2"></i> info@salonbook.com</p>
                        <p className="mb-1"><i className="bi bi-geo-alt-fill me-2"></i> 123 Main Street, Mumbai, India</p>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="text-center py-3 border-top border-secondary mt-3">
                    © 2026 SalonBook. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}
