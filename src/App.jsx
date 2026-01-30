import { useState } from 'react'
import Header from './components/Header' // I realized I didn't create Header.jsx separteley, I should.
// Wait, I put Header inside App.jsx originally. I'll extract it or keep it.
// I'll keep it in App for now to save a file, or better, extract it.
// Let's keep it clean and extract it.
import Hero from './components/Hero'
import Features from './components/Features'
import DemoVideo from './components/DemoVideo'
import Booking from './components/Booking'
import Footer from './components/Footer'

// Basic Header Component inline for now
function Header() {
    return (
        <header className="header">
            <div className="logo">LetPilot</div>
            <nav>
                <a href="#features">Features</a>
                <a href="#demo">Demo</a>
                <a href="#booking">Pricing</a> {/* Linking pricing to booking for now as CTA */}
            </nav>
            <a href="#booking" className="btn btn-primary">Book a Demo</a>
        </header>
    )
}

function App() {
    return (
        <div className="app-container">
            <Header />
            <main>
                <Hero />
                <Features />
                <DemoVideo />
                <Booking />
            </main>
            <Footer />
        </div>
    )
}

export default App
