import React from "react";
import Header from "../components/header";
import heroData from "../utilities/herodata";
import sponsorsData from "../utilities/sponsorsData";
import Button from '@mui/material/Button';
import CountdownCard from "../components/ui/CountdownCard";
import Blogpage from "./Blogpage";
import image1 from "../assets/images/Img1.png"
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

function Homepage() {
  return (
    <div className="page-bg">
      <section className="hero-card">
        <Header />

        <div className="hero-grid">
          <div className="hero-left">
            <div className="cardone">
              <h1>
                {heroData.title} <br /> {heroData.subtitle}
              </h1>
              <p className="para">{heroData.description}</p>

              <Button
                component="a"
                href="/register"
                sx={{
                  backgroundColor: "#d6d6f7ff",
                  color: "#000",
                  padding: "5px 10px",
                  fontSize: "20px",
                  fontWeight: 500,
                  borderRadius: "15px",
                  textTransform: "none",
                  boxShadow: "none",
                  margin: "20px 0",
                  "&:hover": {
                    backgroundColor: "#fff",
                    boxShadow: "none",
                  },
                }}
              >
                Register Here
                <div className="day-icon">
                  <ArrowOutwardIcon className="arrow-icon"/>
                </div>
              </Button>

            </div>


            <div className="hero-left-images">
              <img src={heroData.image2} alt="runner small 1" />
              <CountdownCard
                countdown={{ days: 1, hours: 2, mins: 30, secs: 45 }}
                date="10 February 2026"
                time="7:00 AM"
              />

            </div>
          </div>


          <div className="hero-right">


            <div className="img-header" >
              <img src={image1} alt="" />
            </div>

          </div>




        </div>
        <div className="sponsor-section">
          <p className="sponsor-title">Our Title Sponsor</p>

          <div className="sponsor-logos">
            {sponsorsData.map((sponsor) => (
              <img
                key={sponsor.id}
                src={sponsor.logo}
                alt={sponsor.name}
              />
            ))}
          </div>
        </div>


      </section>



      <div className="blog-section">
        <Blogpage />
      </div>


    </div>
  );
}

export default Homepage;
