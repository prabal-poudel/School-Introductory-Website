import React from "react";
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

function Hero () {

    return (
        <div className="hero container" id="home">
            <div className="hero-text">
                <h1>We Ensure better education for a better world</h1>
                <p>Our cutting-edge curruculum is designed to empower student with the knowledge, skilld, and experiences needed to excel in the dynamic field of education</p>
                <button className="btn">Explore more<img src={dark_arrow} alt="" ></img></button>
            </div>
        </div>
    )
}

export default Hero