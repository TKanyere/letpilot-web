import { Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Booking() {
    return (
        <section id="booking" className="section-padding bg-light">
            <div className="container">
                <div className="split-layout">
                    <motion.div
                        className="booking-content"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Automate Your Lettings?</h2>
                        <p>
                            Book a free consultation to see how LetPilot can save you 20+ hours a week and increase your viewing bookings.
                        </p>
                        <ul className="benefits-list">
                            <li>Save time on admin</li>
                            <li>Increase lead conversion</li>
                            <li>Better landlord retention</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        className="booking-form-wrapper"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="card booking-card">
                            <div className="card-header">
                                <h3>Book a Demo</h3>
                            </div>
                            {/* Placeholder for Calendly or Form */}
                            <div className="booking-placeholder">
                                <Calendar size={48} className="text-accent" />
                                <p>Calendar Integration Loading...</p>
                                <button className="btn btn-primary full-width">Schedule Now</button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
