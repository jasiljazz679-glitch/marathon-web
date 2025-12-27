import React from "react";
import img3 from "../assets/images/Img2.png";
import { blogList } from "../utilities/Bloglist";
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';


function Blogpage() {
  return (
    <section className="hero-card2">
      <div className="blog-grid">


        <div className="blog-left">
          <img src={img3} alt="Blog visual" />
          <div className="blog-overlay">
            <h2>Our Program & Survey</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Embark on the ultimate test of endurance and determination, where each stride is a journey of self-discovery.
            </p>
          </div>
        </div>


        <ul className="blog-right">
          {blogList.map((item) => (
            <li key={item.id}>
              <a
                href={item.link}
                className={`blog-info ${item.active ? "active" : ""}`}
              >
                <div>
                  <h3 className="third-head">{item.title}</h3>
                  <p className="pera">{item.description}</p>
                </div>
                <div className="arrowiv"> <ArrowOutwardIcon className="arrow" /></div>

              </a>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}

export default Blogpage;
