/*import React from "react";
import { useParams, Link } from "react-router-dom";
import "./LocationPage.css";

const staysData = [
  {
    id: 1,
    location: "newyork",
    title: "New York",
    guests: 4,
    type: "Entire apartment",
    price: 320,
    img: "https://i.pinimg.com/originals/9d/d5/be/9dd5bed70d44d56ebf4eea963b49ac00.jpg",
  },
  {
    id: 2,
    location: "paris",
    title: "Paris",
    guests: 6,
    type: "Entire home",
    price: 400,
    img: "https://tse1.mm.bing.net/th/id/OIP.VJkIfdCfBAy8nPThrIHkZAHaFC?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    location: "tokyo",
    title: "Tokyo",
    guests: 2,
    type: "Private room",
    price: 150,
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    location: "capetown",
    title: "Cape Town",
    guests: 5,
    type: "Entire apartment",
    price: 200,
    img: "https://listing.pamgolding.co.za/images/properties/202311/352884/H/352884_H_38.jpg",
  },
  {
    id: 5,
    location: "phuket",
    title: "Phuket",
    guests: 3,
    type: "Beach Villa",
    price: 250,
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
];

const LocationPage = () => {
  const { locationName } = useParams();

  // ✅ Filter stays based on location
  const filteredStays =
    locationName && locationName.toLowerCase() !== "all"
      ? staysData.filter(
          (stay) => stay.location === locationName.toLowerCase()
        )
      : staysData;

  return (
    <div className="location-page">
      <h2>
        {filteredStays.length} stays{" "}
        {locationName && locationName.toLowerCase() !== "all"
          ? `in ${locationName.charAt(0).toUpperCase() + locationName.slice(1)}`
          : "in all locations"}
      </h2>

      <div className="stays-container">
        {filteredStays.map((stay) => (
          <Link
            to={`/stay/${stay.id}`}
            key={stay.id}
            className="stay-card-link"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="stay-card">
              <img src={stay.img} alt={stay.title} />
              <div className="stay-info">
                <p>{stay.type}</p>
                <h3>{stay.title}</h3>
                <p>{stay.guests} guests</p>
                <h4>${stay.price} / night</h4>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LocationPage;
*/
import React from "react";
import { useParams, Link } from "react-router-dom";
import { StaysData } from "./StaysData"; 
import "./LocationPage.css";

const LocationPage = () => {
  const { locationName } = useParams();

  const filteredStays =
    locationName && locationName.toLowerCase() !== "all"
      ? StaysData.filter(
          (stay) => stay.location === locationName.toLowerCase()
        )
      : StaysData;

  return (
    <div className="location-page">
      <h2>
        {filteredStays.length} stays{" "}
        {locationName && locationName.toLowerCase() !== "all"
          ? `in ${locationName.charAt(0).toUpperCase() + locationName.slice(1)}`
          : "in all locations"}
      </h2>

      <div className="stays-container">
        {filteredStays.map((stay) => (
          <Link
            to={`/stay/${stay.id}`}
            key={stay.id}
            className="stay-card-link"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="stay-card">
              <img src={stay.img} alt={stay.title} />
              <div className="stay-info">
                <p>{stay.type}</p>
                <h3>{stay.title}</h3>
                <p>{stay.guests} guests</p>
                <h4>${stay.price} / night</h4>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LocationPage;
