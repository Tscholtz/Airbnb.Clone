import React, { useState } from "react";
import "./ReservationsPage.css";

const initialReservations = [
  { id: 1, name: "Doe", property: "Paris", checkIn: "21/03/2024", checkOut: "23/03/2024" },
  { id: 2, name: "John", property: "Paris", checkIn: "24/03/2024", checkOut: "26/03/2024" },
];

const ReservationsPage = () => {
  const [reservations, setReservations] = useState(initialReservations);

  const handleDelete = (id) => {
    const updated = reservations.filter((r) => r.id !== id);
    setReservations(updated);
  };

  return (
    <div className="reservations-page">
      <h2>My Reservations</h2>
      <table>
        <thead>
          <tr>
            <th>Booked by</th>
            <th>Property name</th>
            <th>Check-in date</th>
            <th>Check-out date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.property}</td>
              <td>{r.checkIn}</td>
              <td>{r.checkOut}</td>
              <td>
                <button className="delete-btn" onClick={() => handleDelete(r.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReservationsPage;
