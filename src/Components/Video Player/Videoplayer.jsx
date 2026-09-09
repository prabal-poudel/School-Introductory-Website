import React, { useRef } from "react";
import './Videoplayer.css'

function Videoplayer({playState, setplayState}) {

    const player = useRef(null);
    const closePlayer = (e)=>{
        if (e.target === player.current){
            setplayState(false);
        }
    }

    return(
        <div className={`video-player ${playState?'':'hide'}`} ref={player} onClick={closePlayer}>
            <video src="https://youtu.be/VkBnNxneA_A?si=OLNaXEseAXVqtByJ"></video>
        </div>
    )
}

export default Videoplayer

// autoPlay muted controls