
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StaysData } from "./StaysData";
import "./StayDetailsPage.css";
import StayFooter from "./StayFooter";

const StayDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const stay = StaysData.find((s) => s.id === Number(id));

  if (!stay) {
    return <div style={{ padding: "40px" }}>Stay not found.</div>;
  }

  const handleReserve = () => {
    if (!checkIn || !checkOut) {
      alert("Please select both check-in and check-out dates.");
      return;
    }

    const newReservation = {
      id: Date.now(),
      name: "Johann",
      property: stay.title,
      checkIn,
      checkOut,
    };

    const existing = JSON.parse(localStorage.getItem("reservations")) || [];
    const updated = [...existing, newReservation];
    localStorage.setItem("reservations", JSON.stringify(updated));

    alert("Reservation added!");
    navigate("/reservations");
  };

  return (
    <div className="stay-page">
      <div className="stay-heading-section">
        <h1 className="stay-main-title">{stay.title}</h1>
        <p className="stay-subtitle">
          ⭐ {stay.rating} ({stay.reviews} reviews) · {stay.location}
        </p>
      </div>

      <div className="stay-header">
        <img src={stay.img} alt={stay.title} className="stay-header-image" />
      </div>

      <div className="stay-body">
        <div className="stay-left">
          <h2>{stay.type} hosted by {stay.host}</h2>
          <p>{stay.guests} guests · {stay.bedrooms} bedrooms · {stay.bathrooms} bathrooms</p>

          <div className="stay-amenities">
            {stay.amenities.map((item, i) => (
              <div key={i} className="amenity">
                <span>✔️</span> {item}
              </div>
            ))}
          </div>

          <p className="stay-description">{stay.description}</p>

          <h3>Where You'll Sleep</h3>
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.BcXw5TK3wkGbvH978xUQZQHaFB?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Bedroom"
            className="bedroom-image"
          />

          <h3>What This Place Offers</h3>
          <div className="stay-amenities-list">
            {stay.placeAmenities.map((feature, index) => (
              <div key={index} className="amenity">
                <span>✔️</span> {feature}
              </div>
            ))}
            <button className="view-amenities-btn">View all amenities</button>
          </div>

          <h3 className="stay-section-heading">Select Your Dates</h3>
          <div className="stay-date-picker">
            <div className="date-input">
              <label htmlFor="check-in">Check-in</label>
              <input
                type="date"
                id="check-in"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div className="date-input">
              <label htmlFor="check-out">Check-out</label>
              <input
                type="date"
                id="check-out"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <h3 className="stay-section-heading">Guest Reviews</h3>
          <div className="stay-reviews">
            <div className="review-summary">
              <p>⭐ {stay.rating} · {stay.reviews} reviews</p>
              <ul className="review-categories">
                <li>Cleanliness: 5.0</li>
                <li>Communication: 5.0</li>
                <li>Check-in: 5.0</li>
                <li>Accuracy: 5.0</li>
                <li>Location: 4.9</li>
                <li>Value: 4.9</li>
              </ul>
            </div>

            <div className="individual-reviews">
              <div className="review">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Alka"
                  className="review-avatar"
                />
                <div className="review-content">
                  <strong>Alka</strong> · December 2022
                  <p>"Amazing place to stay. Well located. Great communication and easy check-in process."</p>
                </div>
              </div>

              <div className="review">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Dave"
                  className="review-avatar"
                />
                <div className="review-content">
                  <strong>Dave</strong> · December 2022
                  <p>"Amazing place to stay. Well located. Great communication and easy check-in process."</p>
                </div>
              </div>

              <div className="review">
                <img
                  src="https://randomuser.me/api/portraits/women/65.jpg"
                  alt="Dee"
                  className="review-avatar"
                />
                <div className="review-content">
                  <strong>Dee</strong> · December 2022
                  <p>"Amazing place to stay. Well located. Great communication and easy check-in process."</p>
                </div>
              </div>

              <button className="view-reviews-btn">View all reviews</button>
            </div>
          </div>

          <div className="host-info">
            <h4>Hosted by {stay.host}</h4>
            <p>Joined in 2022 · <span className="superhost-badge">🌟 Superhost</span></p>
            <p className="host-description">
              Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.
            </p>
          </div>

          <button className="contact-host-btn">Contact Host</button>

          <h3 className="stay-section-heading">Things to Know</h3>
          <div className="stay-policies">
            <div className="policy-block">
              <h4>House Rules</h4>
              <ul>
                <li>Check-in after 3:00 PM</li>
                <li>Checkout before 11:00 AM</li>
                <li>No smoking</li>
                <li>No pets</li>
              </ul>
            </div>

            <div className="policy-block">
              <h4>Health & Safety</h4>
              <ul>
                <li>Enhanced cleaning process</li>
                <li>Smoke alarm</li>
                <li>Carbon monoxide alarm</li>
              </ul>
            </div>

            <div className="policy-block">
              <h4>Cancellation Policy</h4>
              <p>Free cancellation before Feb 14. After that, standard Airbnb rules apply.</p>
            </div>
          </div>
        </div>

        <div className="stay-right">
          <div className="booking-card">
            <div className="booking-header">
              <h3>${stay.price} <span>/ night</span></h3>
              <p>⭐ {stay.rating} ({stay.reviews})</p>
            </div>

            <div className="booking-dates">
              <div className="date-input">
                <label>Check-in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
              </div>
              <div className="date-input">
                <label>Check-out</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            <button className="reserve-btn" onClick={handleReserve}>
              Reserve
            </button>
            <p className="booking-note">You won’t be charged yet</p>

            <div className="price-breakdown">
              <div>
                <span>${stay.price} × 4 nights</span>
                <span>${stay.price * 4}</span>
              </div>
              <div>
                <span>Cleaning fee</span>
                <span>$50</span>
              </div>
              <div>
                <span>Service fee</span>
                <span>$50</span>
              </div>
              <div>
                <span>Taxes</span>
                <span>$30</span>
              </div>
              <hr />
              <div className="total">
                <strong>Total</strong>
                <strong>${stay.price * 4 + 130}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StayFooter />
    </div>
  );
};

export default StayDetailsPage;
