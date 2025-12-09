// src/components/Pricing.jsx
import React from "react";

const Pricing = () => (
  <section id="PricingContainer">
    <section className="PricingSection" id="intro">
      <h1>Every Idea starts with a single image</h1>
    </section>

    <section className="PricingSection" id="sticky">
      <div className="sticky-header">
        <h1>three pillars with one purpose</h1>
      </div>

      <div className="card-container">
        <div className="card" id="card-1">
          <div className="card-front">
            <img className="PricingIMG" src="/img3.png" alt="" />
          </div>
          <div className="card-back">
            <span>( 01 )</span>
            <h1>Standard</h1>
            <p>Interactive Web Experience</p>
          </div>
        </div>

        <div className="card" id="card-2">
          <div className="card-front">
            <img className="PricingIMG" src="/img2.png" alt="" />
          </div>
          <div className="card-back">
            <span>( 02 )</span>
            <h1>Premium</h1>
            <p>Interactive Web Experience</p>
          </div>
        </div>

        <div className="card" id="card-3">
          <div className="card-front">
            <img className="PricingIMG" src="/img1.png" alt="" />
          </div>
          <div className="card-back">
            <span>( 03 )</span>
            <h1>Ultra</h1>
            <p>Interactive Web Experience</p>
          </div>
        </div>
      </div>
    </section>
     <section className="PricingSectionExtension" id="stickyExtension"></section>

    <section className="PricingSection" id="outro">
      <h1>Every transition leaves a trace</h1>
    </section>
  </section>
);

export default Pricing;
