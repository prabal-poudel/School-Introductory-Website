import './App.css'
import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Videoplayer from './Components/Video Player/Videoplayer'

function App () {

    const [playState, setplayState] = useState(false);

    return (
        <div>
            <Navbar />
            <Hero />
            <div className='container'>
                <Title subtitle="Our PROGRAM" Title="What We Offer" />
                <Programs />
                <About setplayState={setplayState} />
                <Title subtitle="Gallery" Title="Campus Photos" />
                <Campus />
                <Title subtitle="TESTIMONIALS" Title="What Student Says" />
                <Testimonials />
                <Title subtitle="Contact Us" Title="Get in Touch" />
                <Contact />
                <Footer />
            </div>
            <Videoplayer playState = {playState} setplayState={setplayState} />
        </div>
    )
}

export default App