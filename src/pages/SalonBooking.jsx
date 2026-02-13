import { useState } from "react";
import bookbanner from "../assets/images/bookbanner.webp";

const staffList = [
    { id: 1, name: "Anjali", role: "Hair Stylist" },
    { id: 2, name: "Riya", role: "Makeup Artist" },
    { id: 3, name: "Sneha", role: "Spa Therapist" },
];

const services = [
    { id: 1, name: "Hair Cut", duration: "30 mins", price: 500 },
    { id: 2, name: "Hair Coloring", duration: "60 mins", price: 1500 },
    { id: 3, name: "Facial", duration: "45 mins", price: 800 },
];

const slots = ["10:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];


export default function SalonBooking() {
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [selectedService, setSelectedService] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState("");
    const [showModal, setShowModal] = useState(false);

    const handleConfirm = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedStaff(null);
        setSelectedService(null);
        setSelectedSlot("");
    };

    return (
        <>
            {/* Banner */}
            <div>
                <img
                    src={bookbanner}
                    alt="Salon Banner"
                    className="img-fluid w-100"
                    style={{ height: "450px", objectFit: "cover" }}
                />
            </div>

            <div className="container my-5">
                <h2 className="text-center mb-4">Salon Appointment Booking</h2>

                {/* Staff */}
                <div className="card mb-4">
                    <div className="card-header fw-bold p-4">1. Select Staff</div>
                    <div className="card-body row">
                        {staffList.map((staff) => (
                            <div className="col-md-4 mb-3" key={staff.id}>
                                <div
                                    className={`card h-100 ${selectedStaff?.id === staff.id ? "border-primary" : ""}`}
                                    onClick={() => setSelectedStaff(staff)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <div className="card-body text-center bg-warning-subtle">
                                        <h5>{staff.name}</h5>
                                        <p className="text-muted">{staff.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Service */}
                {selectedStaff && (
                    <div className="card mb-4">
                        <div className="card-header fw-bold p-4">2. Select Service</div>
                        <div className="card-body">
                            {services.map((service) => (
                                <div className="form-check mb-2 bg-warning-subtle p-2 rounded" key={service.id}>
                                    <input
                                        className="form-check-input"
                                        type="radio"
                                        name="service"
                                        onChange={() => setSelectedService(service)}
                                    />
                                    <label className="form-check-label">
                                        {service.name} — {service.duration} — ₹{service.price}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Slot */}
                {selectedService && (
                    <div className="card mb-4">
                        <div className="card-header fw-bold">3. Select Time Slot</div>
                        <div className="card-body bg-warning-subtle">
                            <select
                                className="form-select"
                                value={selectedSlot}
                                onChange={(e) => setSelectedSlot(e.target.value)}
                            >
                                <option value="">Choose a slot</option>
                                {slots.map((slot, index) => (
                                    <option key={index} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}

                {/* Show Summary Only When All Selected */}
                {selectedStaff && selectedService && selectedSlot && (
                    <div className="card p-4 shadow-sm bg-success-subtle">
                        <h5 className="mb-3">Booking Summary</h5>
                        <p><strong>Staff:</strong> {selectedStaff.name}</p>
                        <p><strong>Service:</strong> {selectedService.name}</p>
                        <p><strong>Time Slot:</strong> {selectedSlot}</p>
                        <button className="btn btn-outline-success mt-2" onClick={handleConfirm}>
                            Confirm Appointment
                        </button>
                    </div>
                )}
            </div>

            {/* Success Modal */}
            {showModal && (
                <div className="modal fade show d-block" tabIndex="-1">
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content text-center p-4">

                            <div className="modal-body">
                                <i className="bi bi-check-circle-fill text-success" style={{ fontSize: "60px" }}></i>
                                <h4 className="mt-3">Booking Successful!</h4>
                                <p>Your appointment has been confirmed.</p>
                                <button className="btn btn-success mt-3" onClick={closeModal}>
                                    OK
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
