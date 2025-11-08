import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Search from "./Search";
import Banner from "./Banner";
import Cards from "./Cards";
import "./Home.css";
import { listListing } from "../Action/ListingAction";

const Home = () => {
  const dispatch = useDispatch();
  const listingList = useSelector((state) => state.listingList);
  const { loading, error, listings } = listingList;

  useEffect(() => {
    dispatch(listListing());
  }, [dispatch]);

  return (
    <>
      <div className="home">
        <div className="home_searchBar">
       <Search />
      </div>


        {/* Banner Section */}
        <Banner />

        {/* Inspiration Section */}
        <h2 className="section_heading">Inspiration for your next trip</h2>

        <div className="home_section">
          {loading ? (
            <h2>Loading...</h2>
          ) : error ? (
            <h3>{error}</h3>
          ) : (
            <div className="home_cardsRow">
              <Cards
                src="https://th.bing.com/th/id/OIP.54RmpGCUWV9JgeBRQFxVjAHaHo?rs=1&pid=ImgDetMain"
                title="Paris"
                description="France"
              />
              <Cards
                src="https://tse2.mm.bing.net/th/id/OIP.U0HjZzA9wtVfk8mtd6AmAQHaE7?rs=1&pid=ImgDetMain"
                title="New York"
                description="USA"
              />
              <Cards
                src="https://tse2.mm.bing.net/th/id/OIP.pEOA0GGuohq8GaI06hYNzQHaEh?rs=1&pid=ImgDetMain"
                title="Tokyo"
                description="Japan"
              />
              <Cards
                src="https://tse3.mm.bing.net/th/id/OIP.sMG4xlkxEWHMHq1UIl9yEwHaDt?rs=1&pid=ImgDetMain"
                title="Cape Town"
                description="South Africa"
              />
              <Cards
                src="https://tse3.mm.bing.net/th/id/OIP.kEnIkuwuVWqAPZ6YwppkBQHaE8?rs=1&pid=ImgDetMain"
                title="Phuket"
                description="Thailand"
              />
            </div>
          )}
        </div>

        {/* Airbnb Experiences Section */}
        <h2 className="experiences_heading">Discover Airbnb Experiences</h2>
        <div className="experiences_section">
          <div className="experiences_row">
            <div className="experience_card">
              <img
                src="https://th.bing.com/th/id/R.0ac5077c287abdb94b0457e6fd9a9240?rik=j7Id%2bdAhc4RZqA&riu=http%3a%2f%2fhdqwalls.com%2fwallpapers%2ftravel-hd.jpg&ehk=indohrm8WQpSQBXChWoge2tjR7NYsfZR3%2baMHMAkw9s%3d&risl=&pid=ImgRaw&r=0"
                alt="Things to do on your trip"
              />
              <div className="experience_text">
                <h3>Things to do on your trip</h3>
                <button>Experiences</button>
              </div>
            </div>

            <div className="experience_card">
              <img
                src="https://th.bing.com/th/id/R.2c2e8c16bc57d5e4c47279909392bfda?rik=T3xRa4IIUOLvzw&pid=ImgRaw&r=0"
                alt="Things to do from home"
              />
              <div className="experience_text">
                <h3>Things to do from home</h3>
                <button>Online Experiences</button>
              </div>
            </div>
          </div>
        </div>

        {/* Gift Card Section */}
        <div className="gift_section">
          <div className="gift_text">
            <h2 className="gift_heading">Shop Airbnb gift cards</h2>
            <button className="learn_more">Learn more</button>
          </div>

          <img
            src="https://tse2.mm.bing.net/th/id/OIP.taeSQzF9Ppf8iWaqxKym8QHaEZ?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Airbnb Gift Cards"
            className="gift_image"
          />
        </div>

        {/* Hosting Section */}
        <section className="hosting_section">
          <div className="hosting_content">
            <h2>Questions about hosting?</h2>
            <button className="hosting_btn">Ask a Superhost</button>
          </div>
        </section>

        {/* Getaways Section */}
        <div className="getaways">
          <h2 className="getaways_heading">Inspiration for future getaways</h2>
          <div className="getaways_tabs">
            <span>Destinations for arts and culture</span>
            <span>Destinations for outdoor adventure</span>
            <span>Mountain cabins</span>
            <span>Beach destinations</span>
            <span>Popular destinations</span>
            <span>Unique stays</span>
          </div>

          <div className="getaways_grid">
            <div>
              <h4>Eiffel Tower</h4>
              <p>Paris, France</p>
            </div>
            <div>
              <h4>Statue of Liberty</h4>
              <p>New York, USA</p>
            </div>
            <div>
              <h4>Shibuya Crossing</h4>
              <p>Tokyo, Japan</p>
            </div>
            <div>
              <h4>Big Ben</h4>
              <p>London, UK</p>
            </div>
            <div>
              <h4>Colosseum</h4>
              <p>Rome, Italy</p>
            </div>
            <div>
              <h4>Sagrada Familia</h4>
              <p>Barcelona, Spain</p>
            </div>
            <div>
              <h4>Great Wall</h4>
              <p>Beijing, China</p>
            </div>
            <div>
              <h4>Christ the Redeemer</h4>
              <p>Rio de Janeiro, Brazil</p>
            </div>
            <div>
              <h4>Sydney Opera House</h4>
              <p>Sydney, Australia</p>
            </div>
            <div>
              <h4>Santorini</h4>
              <p>Santorini, Greece</p>
            </div>
            <div>
              <h4>Table Mountain</h4>
              <p>Cape Town, South Africa</p>
            </div>
            <div>
              <h4>Grand Canyon</h4>
              <p>Arizona, USA</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer_container">
          <div className="footer_column">
            <h5>Support</h5>
            <ul>
              <li>Help Center</li>
              <li>Safety information</li>
              <li>Cancellation options</li>
              <li>Our COVID-19 Response</li>
              <li>Supporting people with disabilities</li>
              <li>Report a neighborhood concern</li>
            </ul>
          </div>

          <div className="footer_column">
            <h5>Community</h5>
            <ul>
              <li>Airbnb.org: disaster relief housing</li>
              <li>Support Afghan refugees</li>
              <li>Combating discrimination</li>
              <li>Join the LGBTQ+ community</li>
              <li>Guest Referrals</li>
              <li>Gift cards</li>
            </ul>
          </div>

          <div className="footer_column">
            <h5>Hosting</h5>
            <ul>
              <li>Try hosting</li>
              <li>AirCover: protection for Hosts</li>
              <li>Explore hosting resources</li>
              <li>Visit our community forum</li>
              <li>How to host responsibly</li>
              <li>Host an online experience</li>
            </ul>
          </div>

          <div className="footer_column">
            <h5>About</h5>
            <ul>
              <li>Newsroom</li>
              <li>Learn about new features</li>
              <li>Letter from our founders</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Airbnb Luxe</li>
            </ul>
          </div>
        </div>

        <div className="footer_bottom">
          <p>© 2025 Airbnb, Inc. · Privacy · Terms · Sitemap</p>
        </div>
      </footer>
    </>
  );
};

export default Home;
