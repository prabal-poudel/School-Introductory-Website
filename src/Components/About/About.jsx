import React from "react";
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

function About ({setplayState}) {
    return(
        <div className="about" id="about">
            <div className="about-left">
                <img src={about_img} alt="" className="about-img" />
                <img src={play_icon} alt="" className="play-icon" onClick={()=>{
                    {setplayState(true)}
                }} />
            </div>

            <div className="about-right">
                <h3>ABOUT COLLEGE</h3>
                <h2>Nurturing Tomorrow's Leader Today</h2>
                <p>Our college is committed to providing high-quality education that empowers students with knowledge, skills, and values needed to succeed in a rapidly changing world. We focus on academic excellence, innovation, and holistic development to help students reach their full potential.</p>
                <p>With experienced faculty, modern infrastructure, and a student-centered learning environment, we encourage critical thinking, creativity, and collaboration. Our diverse range of programs is designed to meet global standards while addressing real-world challenges.</p>
                <p>Beyond academics, we emphasize character building, leadership, and social responsibility. Through extracurricular activities, research opportunities, and community engagement, we prepare our students to become confident professionals and responsible global citizens.</p>
            </div>
        </div>
    )
}

export default About
