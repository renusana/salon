// about page
import aboutbanner from "../assets/images/aboutbanner.avif";
import iso from "../assets/images/iso.avif";
import bridalimg from "../assets/images/bridalimg.webp";
import hair from "../assets/images/hair.jpg";
import haircolor from "../assets/images/haircolor.jpg";
import hairstyle from "../assets/images/hairstyle.avif";
import spa from "../assets/images/spa.avif";
import "./About.css";

export default function About() {
    const details = {
        name: "Glow Salon",
        experience: "10+ Years Experience",
        mission: "Deliver confidence through beauty",
    };

    const certifications = [
        { name: "ISO Certified", img: iso },
        { name: "Bridal Makeup Expert", img: bridalimg },
        { name: "Hair & Skin Specialist", img: hair },
        { name: "Professional Hair Coloring", img: haircolor },
        { name: "Advanced Hair Styling Techniques", img: hairstyle },
        { name: "Spa & Wellness Expert", img: spa }, 
    ];

    return (
        <>
            {/* About Banner Section */}
            <div className="container mb-4">
                <div className="row align-items-center p-5">
                    {/* Left Side - Text */}
                    <div className="col-md-6">
                        <h2 className="fw-bold">About Us</h2>
                        <p className="fs-5">
                            {details.mission}. Glow Salon has been delivering premium beauty services for over a decade. Our expert stylists ensure you look and feel your best every day.
                        </p>
                    </div>

                    {/* Right Side - Image */}
                    <div className="col-md-6 text-center">
                        <img
                            src={aboutbanner}
                            alt="About Banner"
                            className="img-fluid rounded-5"
                        />
                    </div>
                </div>
            </div>

            {/* Experience Section */}
            <div className="container mt-4">
                <p className="fs-4"><strong>{details.experience}</strong></p>
            </div>

            {/* Certifications Section */}
            <div className="container mt-3">
                <h2 className="mb-4 text-center">Certifications</h2>
                <div className="row g-4">
                    {certifications.map((cert, index) => (
                        <div key={index} className="col-md-4 col-sm-6 text-center">
                            <div className="cert-card p-3 rounded shadow-sm">
                                <img
                                    src={cert.img}
                                    alt={cert.name}
                                    className="img-fluid rounded mb-2 cert-img"
                                />
                                <h6>{cert.name}</h6>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

