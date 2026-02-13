// dashboard page

import { useState } from "react";

export default function MyAppointments() {
    const [appointments, setAppointments] = useState([
        {
            id: 1,
            service: "Haircut",
            date: "2026-02-15",
            time: "10:30 AM",
        },
        {
            id: 2,
            service: "Facial",
            date: "2026-02-18",
            time: "2:00 PM",
        },
    ]);

    const cancelAppointment = (id) => {
        setAppointments(appointments.filter((a) => a.id !== id));
    };

    return (
        <div className="container mt-4">
            <h2>My Appointments</h2>

            {appointments.length === 0 && (
                <p>No appointments found.</p>
            )}

            {appointments.map((app) => (
                <div key={app.id} className="card p-3 mb-3">
                    <h5>{app.service}</h5>
                    <p>{app.date} at {app.time}</p>
                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => cancelAppointment(app.id)}
                    >
                        Cancel
                    </button>
                </div>
            ))}
        </div>
    );
}
