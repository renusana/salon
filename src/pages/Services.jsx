// service page

import serviceimg from "../assets/images/serviceimg.png";
import haircut from "../assets/images/haircut.jpg";
import facial from "../assets/images/facial.avif";
import bridalmakeup from "../assets/images/bridalmakeup.png";
import spaimg from "../assets/images/spaimg.jpg";
import manicure from "../assets/images/manicure.jpg";
import haircolors from "../assets/images/haircolors.jpg";
import { Link } from "react-router-dom";

export default function Services() {

    const services = [
        {
            name: "Haircut",
            price: "₹500",
            duration: "30 mins",
            img: haircut
        },
        {
            name: "Facial",
            price: "₹1200",
            duration: "45 mins",
            img: facial
        },
        {
            name: "Bridal Makeup",
            price: "₹8000",
            duration: "2 hrs",
            img: bridalmakeup
        },
        {
            name: "Hair Coloring",
            price: "₹2500",
            duration: "1.5 hrs",
            img: haircolors
        },
        {
            name: "Spa Treatment",
            price: "₹3000",
            duration: "1 hr",
            img: spaimg
        },
        {
            name: "Manicure & Pedicure",
            price: "₹1500",
            duration: "1 hr",
            img: manicure
        },
    ];

    return (
        <>
            {/* Banner Section */}
            <div
                className="text-white d-flex align-items-center justify-content-center"
                style={{
                    backgroundImage: `url(${serviceimg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "80vh"
                }}
            >
            </div>

            {/* Services List */}
            <div className="container mt-5">
                <div className="row g-4">
                    {services.map((service, index) => (
                        <div key={index} className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={service.img}
                                    alt={service.name}
                                    className="card-img-top"
                                    style={{ height: "250px", objectFit: "cover" }}
                                />
                                <div className="card-body text-center">
                                    <h4>{service.name}</h4>
                                    <p className="text-warning fw-bold fs-5">
                                        {service.price} • {service.duration}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Why Choose Our Services */}
            <div className="container mt-5 bg-primary-subtle p-5 rounded">
                <h3 className="text-center mb-4">Why Choose Our Services</h3>

                <div className="row text-center g-4">

                    <div className="col-md-4">
                        <div className="p-4 bg-white rounded shadow-sm h-100">
                            <i className="bi bi-person-badge fs-1 text-primary mb-3"></i>
                            <h5>Expert Professionals</h5>
                            <p>Highly trained stylists with years of experience.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="p-4 bg-white rounded shadow-sm h-100">
                            <i className="bi bi-stars fs-1 text-primary mb-3"></i>
                            <h5>Premium Products</h5>
                            <p>We use only trusted and high-quality beauty products.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="p-4 bg-white rounded shadow-sm h-100">
                            <i className="bi bi-emoji-smile fs-1 text-primary mb-3"></i>
                            <h5>Customer Satisfaction</h5>
                            <p>Your comfort and satisfaction are our top priority.</p>
                        </div>
                    </div>

                </div>
            </div>


            {/* Call To Action */}
            <div className="bg-warning-subtle text-center p-5 mt-5">
                <h3>Ready to Transform Your Look?</h3>
                <p>Book your appointment today and experience premium beauty care.</p>
                <Link to="/salonbooking" className="btn btn-primary">
                    Book Now
                </Link>
            </div>
        </>
    );
}

