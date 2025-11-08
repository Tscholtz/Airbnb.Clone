import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./Components/Layout/Header";
import Home from "./Components/Home";
import Search from "./Components/Search";
import SearchPage from "./Components/SearchPage";
import Modal from "./Components/Modal";
import Footer from "./Components/Footer";
import LocationPage from "./Components/LocationPage";
import ReservationsPage from "./Components/ReservationsPage";
import StayDetailsPage from "./Components/StayDetailsPage";
import LoginPage from "./Components/LoginPage";
import MyListings from "./Components/MyListings";
import CreateListingPage from "./Components/CreateListingPage";
import React from "react";



const Layout = ({ children }) => {
  const location = useLocation();

  
  const hideSearch =
  location.pathname.startsWith("/stay/") ||
  location.pathname === "/reservations" ||
  location.pathname === "/login" ||
  location.pathname === "/listings" ||
  location.pathname === "/create-listing";



  return (
    <>
      <Header />

      
      {!hideSearch && (
  <div className="home_searchBar">
    <Search />
  </div>
)}
      

      <div style={{ marginTop: hideSearch ? "100px" : "160px" }}>{children}</div>

      <Footer />
    </>
  );
};

const App = () => {
  return (
    <div className="App">
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/modal" element={<Modal />} />
            <Route path="/location/:locationName" element={<LocationPage />} />
            <Route path="/stay/:id" element={<StayDetailsPage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/listings" element={<MyListings />} />
            <Route path="/create-listing" element={<CreateListingPage />} />
          </Routes>
        </Layout>
      </Router>
    </div>
  );
};

export default App;
