import React from "react";
import CarouselComponents from "./Carousel";
import "./CarouselStyle.css";
const Hero = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-md-3">
            <div className="heroList">
              <ul>
                <li>
                  <a href="#">Woman’s Fashion</a>
                </li>
                <li>
                  <a href="#">Men’s Fashion</a>
                </li>
                <li>
                  <a href="#">Electronics</a>
                </li>
                <li>
                  <a href="#">Home & Lifestyle</a>
                </li>
                <li>
                  <a href="#">Medicine</a>
                </li>
                <li>
                  <a href="#">Sports & Outdoor</a>
                </li>
                <li>
                  <a href="#">Baby’s & Toys</a>
                </li>
                <li>
                  <a href="#">Groceries & Pets</a>
                </li>
                <li>
                  <a href="#">Health & Beauty</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md-9">
            <CarouselComponents />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
