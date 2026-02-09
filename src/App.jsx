import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DayNightCycle from './components/DayNightCycle';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Leadership from './sections/Leadership';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App() {
    return (
        <div className="App">
            <DayNightCycle />
            <Navbar />
            <Hero />
            <About />
            <Work />
            <Leadership />
            <Skills />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
