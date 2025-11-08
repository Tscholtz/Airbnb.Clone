import React from "react";
import { useNavigate } from "react-router-dom";
import "./MyListings.css";

const listings = [
  {
    id: 2,
    title: "Sea View Apartment in Cape Town",
    location: "Cape Town",
    type: "Entire apartment",
    guests: 5,
    bedrooms: 2,
    bathrooms: 2,
    price: 200,
    rating: 4.9,
    reviews: 150,
    amenities: "wifi, balcony, air conditioning",
    image: "https://listing.pamgolding.co.za/images/properties/202311/352884/H/352884_H_38.jpg",
  },
];

const MyListings = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  return (
    <div className="listings-container">
      <h2>Welcome, {user?.name || "Host"}</h2>

      <div className="listings-actions-top">
        <button onClick={() => navigate("/reservations")}>View Reservations</button>
        <button onClick={() => navigate("/listings")}>View Listings</button>
        <button onClick={() => navigate("/create-listing")}>Create Listing</button>
      </div>

      <h3>My Listings</h3>

      {listings.map((listing) => (
        <div key={listing.id} className="listing-card">
          <div className="listing-left">
            <img src={listing.image} alt={listing.title} className="listing-image" />

            <div className="image-buttons">
              <button className="update-btn">Update</button>
              <button className="delete-btn">Delete</button>
            </div>
          </div>

          <div className="listing-right">
            <p className="listing-type">
              {listing.type} · {listing.location}
            </p>
            <h4>{listing.title}</h4>
            <p>
              {listing.guests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} bathrooms
            </p>
            <p>Amenities: {listing.amenities}</p>
            <p>⭐ {listing.rating} ({listing.reviews} reviews)</p>
            <p className="listing-price">${listing.price}/night</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyListings;
