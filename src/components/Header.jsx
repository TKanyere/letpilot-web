import { useState } from 'react'

export default function Header() {
    return (
        <header className="header">
            <div className="logo">LetPilot</div>
            <nav>
                <a href="#features">Features</a>
                <a href="#demo">Demo</a>
                <a href="#booking">Pricing</a>
            </nav>
            <a href="#booking" className="btn btn-primary">Book a Demo</a>
        </header>
    )
}
