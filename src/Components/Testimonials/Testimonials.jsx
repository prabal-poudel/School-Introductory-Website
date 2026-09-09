import React, { useRef } from "react";
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

function Testimonials() {
    const slider = useRef();
    let tx = 0;

    const slideForward = ()=>{
        if(tx > -50){
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }
    const slideBackward = ()=>{
        if(tx < 0){
            tx += 25;
        }
        slider.current.style.transform =  `translate(${tx}%)`
    }
    
    return(
        <div className="Testimonials" id="testimonials">
            <img src={next_icon} alt="" className="next-btn" onClick={slideForward} />
            <img src={back_icon} alt="" className="back-btn" onClick={slideBackward} />
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="" />
                                <div>
                                    <h3>William Jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>This institution has helped me grow both academically and personally. The teachers are very supportive and always ready to help. I feel confident about my future because of the skills I learned here.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="" />
                                <div>
                                    <h3>Robin Hood</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>The campus environment is very friendly and motivating. I enjoyed participating in different programs and activities. Studying here has been a great experience for me.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="" />
                                <div>
                                    <h3>Jason Mamowa</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>The courses are well-structured and easy to understand. The staff and faculty are professional and encouraging. I would highly recommend this place to new students.</p>
                        </div>
                    </li>

                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="" />
                                <div>
                                    <h3>Scarlet Whatson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>This learning experience has been truly valuable for my career growth. The guidance from instructors made complex topics easy to understand. I am grateful for the opportunities and support provided here.</p>
                        </div>
                    </li>

                </ul>
            </div>
        </div>
    )
}

export default Testimonials