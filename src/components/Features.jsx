import { Clock, Zap, Calendar, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
    {
        icon: <Zap size={24} />,
        title: "Zero-Minute Response",
        description: "Instant replies to every inquiry. Engage leads while they are still interested."
    },
    {
        icon: <Calendar size={24} />,
        title: "Auto-Booking",
        description: "Qualify leads and book viewings directly into your calendar without lifting a finger."
    },
    {
        icon: <Clock size={24} />,
        title: "24/7 Availability",
        description: "Your digital agent never sleeps. Capture international or late-night leads effortlessly."
    },
    {
        icon: <MessageSquare size={24} />,
        title: "Smart Qualification",
        description: "Filter out unlikely tenants before they reach your inbox. Focus on high-quality leads."
    }
]

export default function Features() {
    return (
        <section id="features" className="section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>Why LetPilot?</h2>
                    <p>Supercharge your agency with intelligent automation.</p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="feature-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
