import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import "./Search.css";
import LocationDropdown from "./LocationDropdown";

const Search = () => {
  return (
    <div className="searchBarWrapper">
      <div className="searchBar">
        <div className="searchOption">
          <p className="searchLabel">Locations</p>
          <div className="searchSelect">
            <LocationDropdown />
          </div>
        </div>

        <div className="searchOption">
          <p className="searchLabel">Check in</p>
          <span className="searchSubText">Add dates</span>
        </div>

        <div className="searchOption">
          <p className="searchLabel">Check out</p>
          <span className="searchSubText">Add dates</span>
        </div>

        <div className="searchOption">
          <p className="searchLabel">Guests</p>
          <span className="searchSubText">Add guests</span>
        </div>

        <button className="searchButton">
          <SearchIcon />
        </button>
      </div>
    </div>
  );
};

export default Search;
