// Home page

import homebanner from "../assets/images/homebanner.avif";
import user1 from "../assets/images/user1.webp";
import user3 from "../assets/images/user3.avif";
import user4 from "../assets/images/user4.avif";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="container mt-4">
            {/* Hero */}
            <div className="bg-warning-subtle p-5 rounded container-fluid">
                <div className="row align-items-center">

                    {/* Banner Image */}
                    <div className="col-md-6 text-center">
                        <img
                            src={homebanner}
                            alt="Beauty Banner"
                            className="img-fluid rounded"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="col-md-6">
                        <h1>Style That Speaks</h1>
                        <p>Book your beauty appointment in minutes</p>
                        <p>Experience premium services from expert stylists who bring your vision to life.</p>
                        <Link to="/salonbooking" className="btn btn-primary">
                            Book Now
                        </Link>
                    </div>

                </div>
            </div>


            {/* Why Choose Us */}
            <div className="row mt-5 text-center">
                <div className="col-md-4 mb-4">
                    <div className="p-4 shadow-sm rounded bg-light h-100">
                        <i className="bi bi-scissors fs-1 text-primary mb-3"></i>
                        <h5>Expert Stylists</h5>
                        <p>Certified & experienced professionals</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="p-4 shadow-sm rounded bg-light h-100">
                        <i className="bi bi-gem fs-1 text-primary mb-3"></i>
                        <h5>Premium Products</h5>
                        <p>Only top-quality brands used</p>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="p-4 shadow-sm rounded bg-light h-100">
                        <i className="bi bi-calendar-check fs-1 text-primary mb-3"></i>
                        <h5>Easy Booking</h5>
                        <p>Quick & hassle-free appointments</p>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="mt-5">
                <h2 className="text-center mb-4">Testimonials</h2>

                <div className="row">
                    {/* Testimonial 1 */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm p-4 text-center h-100 bg-warning-subtle ">
                            <img
                                src={user1}
                                alt="Client 1"
                                className="rounded-circle mx-auto mb-3"
                                width="80"
                                height="80"
                            />
                            <h5 className="mb-1">Priya Sharma</h5>
                            <div className="text-warning mb-2">
                                ★★★★★
                            </div>
                            <p className="text-muted">
                                Amazing service and very friendly staff. I loved my new hairstyle!
                            </p>
                        </div>
                    </div>

                    {/* Testimonial 2 */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm p-4 text-center h-100 bg-warning-subtle">
                            <img
                                src={user3}
                                alt="Client 2"
                                className="rounded-circle mx-auto mb-3"
                                width="80"
                                height="80"
                            />
                            <h5 className="mb-1">Ananya Rao</h5>
                            <div className="text-warning mb-2">
                                ★★★★☆
                            </div>
                            <p className="text-muted">
                                Professional stylists and premium products. Highly recommend this salon!
                            </p>
                        </div>
                    </div>

                    {/* Testimonial 3 */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow-sm p-4 text-center h-100 bg-warning-subtle">
                            <img
                                src={user4}
                                alt="Client 3"
                                className="rounded-circle mx-auto mb-3"
                                width="80"
                                height="80"
                            />
                            <h5 className="mb-1">Meera Patel</h5>
                            <div className="text-warning mb-2">
                                ★★★★★
                            </div>
                            <p className="text-muted">
                                Booking was quick and hassle-free. Great experience every time!
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="mt-5">
                <h2 className="text-center mb-4">FAQ</h2>

                <div className="accordion" id="faqAccordion">
                    {/* FAQ 1 */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="faqHeadingOne">
                            <button
                                className="accordion-button"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#faqCollapseOne"
                                aria-expanded="true"
                                aria-controls="faqCollapseOne"
                            >
                                How can I book an appointment?
                            </button>
                        </h2>
                        <div
                            id="faqCollapseOne"
                            className="accordion-collapse collapse show"
                            aria-labelledby="faqHeadingOne"
                            data-bs-parent="#faqAccordion"
                        >
                            <div className="accordion-body bg-warning-subtle">
                                You can book an appointment easily through our website by selecting your desired service, staff, and time slot.
                            </div>
                        </div>
                    </div>

                    {/* FAQ 2 */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="faqHeadingTwo">
                            <button
                                className="accordion-button collapsed"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#faqCollapseTwo"
                                aria-expanded="false"
                                aria-controls="faqCollapseTwo"
                            >
                                What are your working hours?
                            </button>
                        </h2>
                        <div
                            id="faqCollapseTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="faqHeadingTwo"
                            data-bs-parent="#faqAccordion"
                        >
                            <div className="accordion-body bg-warning-subtle">
                                We are open Monday to Saturday from 10:00 AM to 8:00 PM. Closed on Sundays.
                            </div>
                        </div>
                    </div>

                    {/* FAQ 3 */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="faqHeadingThree">
                            <button
                                className="accordion-button collapsed"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#faqCollapseThree"
                                aria-expanded="false"
                                aria-controls="faqCollapseThree"
                            >
                                Do you use premium products?
                            </button>
                        </h2>
                        <div
                            id="faqCollapseThree"
                            className="accordion-collapse collapse"
                            aria-labelledby="faqHeadingThree"
                            data-bs-parent="#faqAccordion"
                        >
                            <div className="accordion-body bg-warning-subtle">
                                Yes! We only use top-quality, trusted brands to ensure the best results for your hair and skin.
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
}
