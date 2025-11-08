import { useNavigate } from "react-router-dom";
import "./LocationDropdown.css";

function LocationDropdown() {
  const navigate = useNavigate();

  const handleChange = (e) => {
    const location = e.target.value;

    // Only navigate if a real location is chosen
    if (location && location !== "Select a Location") {
      navigate(`/location/${location.toLowerCase().replace(/\s+/g, "")}`);
    }
  };

  return (
    <select className="locationDropdown" onChange={handleChange} defaultValue="">
      <option value="">Select a Location</option>
      <option value="all">All Locations</option>
      <option value="newyork">New York</option>
      <option value="paris">Paris</option>
      <option value="tokyo">Tokyo</option>
      <option value="capetown">Cape Town</option>
      <option value="phuket">Phuket</option>
    </select>
  );
}

export default LocationDropdown;
