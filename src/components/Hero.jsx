import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Never Miss a <span className="highlight">Lead</span> Again.
                </motion.h1>
                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Zero-minute responses. 24/7 booking. The AI agent that works while you sleep, ensuring every potential tenant gets instant attention.
                </motion.p>
                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <a href="#booking" className="btn btn-primary">Start Automating</a>
                    <button className="btn btn-secondary flex-center">
                        <Play size={18} style={{ marginRight: '8px' }} /> Watch Demo
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
