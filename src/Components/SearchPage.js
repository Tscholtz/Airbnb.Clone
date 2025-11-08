import React from "react";
import { Button } from "@mui/material";
import "./SearchPage.css";
import SearchResults from "./SearchResults";

const SearchPage = () => {
  return (
    <div className="searchPage">
      {/* Filter Header */}
      <div className="searchPage_info">
        <p>62 stays • 26 August to 30 August • 2 guests</p>
        <h1>Stays Nearby</h1>
        <div className="searchPage_filters">
          <Button variant="outlined">Cancellation Flexibility</Button>
          <Button variant="outlined">Type of Place</Button>
          <Button variant="outlined">Price</Button>
          <Button variant="outlined">Rooms and Beds</Button>
          <Button variant="outlined">More Filters</Button>
        </div>
      </div>

      {/* Listings */}
      <SearchResults
        img="https://tse4.mm.bing.net/th/id/OIP.RuRC-WksANP_OAwZByL3YAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
        location="Private room in the center of London"
        title="Stay at this spacious house"
        description="1 guest • 1 bedroom • 1 bed • 1.5 shared bathrooms • Wifi • Kitchen • Free parking"
        star={4.5}
        price="R500/night"
        total="R1500 total"
      />

      <SearchResults
        img="https://www.cathedralmountainlodge.com/wp-content/uploads/2017/06/SLIDER_3-2.jpg"
        location="Addo, Port Elizabeth"
        title="Elephant Walk Lodge"
        description="4 guests • 3 bedrooms • 4 beds • 2 bathrooms • Wifi • Pool • Free parking"
        star={4.3}
        price="R900/night"
        total="R2700 total"
      />

      <SearchResults
        img="https://u.realgeeks.media/floridanapleswaterfront/fl_beach4.jpg"
        location="Sea View Apartments"
        title="Blue Vibes Retreat"
        description="4 guests • 3 bedrooms • 3 bathrooms • Wifi • Kitchen • Free parking"
        star={4.8}
        price="R2000/night"
        total="R6000 total"
      />

      <SearchResults
        img="https://images.unsplash.com/photo-1590490359683-6586eaa743a0?auto=format&fit=crop&w=1200&q=60"
        location="Cape Town"
        title="Modern Apartment near the V&A Waterfront"
        description="2 guests • 1 bedroom • 1 bathroom • Wifi • Kitchen • Balcony with ocean view"
        star={4.9}
        price="R2200/night"
        total="R6600 total"
      />

      <SearchResults
        img="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=60"
        location="Durban"
        title="Beachfront Getaway Apartment"
        description="2 guests • 1 bedroom • Oceanfront • Wifi • Parking • Self check-in"
        star={4.7}
        price="R1800/night"
        total="R5400 total"
      />
    </div>
  );
};

export default SearchPage;
