import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import DemoVideo from './components/DemoVideo'
import Booking from './components/Booking'
import Footer from './components/Footer'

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
