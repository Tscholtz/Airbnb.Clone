import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateListingPage.css"

const CreateListingPage = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Listing created: ${title} in ${location} for $${price}/night`);
    // You can save to localStorage or backend here
  };

  return (
    
    <div className="create-listing-page">
      <h2>Create New Listing</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Location</label>
        <input value={location} onChange={(e) => setLocation(e.target.value)} />

        <label>Price per night</label>
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />

        <button type="submit">Create Listing</button>
      </form>
      <div className="listing-buttons">
  <button type="submit" className="create-btn">Create</button>
  <button type="button" className="cancel-btn" onClick={() => navigate("/listings")}>
    Cancel
  </button>
  <button type="button" className="preview-btn" onClick={() => alert("Preview coming soon!")}>
    Preview
  </button>
</div>

    </div>
  );
};

export default CreateListingPage;
