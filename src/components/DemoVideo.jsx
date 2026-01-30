import { Play } from 'lucide-react'
import { motion } from 'framer-motion'

export default function DemoVideo() {
    return (
        <section id="demo" className="section-padding">
            <div className="container">
                <div className="section-header">
                    <h2>See LetPilot in Action</h2>
                    <p>Watch how we handle a lead from inquiry to booking in under 2 minutes.</p>
                </div>

                <motion.div
                    className="video-wrapper"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    style={{
                        maxWidth: '900px',
                        margin: '0 auto',
                        background: '#000',
                        aspectRatio: '16/9',
                        borderRadius: '16px',
                        position: 'relative',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden'
                    }}
                >
                    {/* Mock Video UI */}
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.6 }}>
                        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(45deg, #112240, #0a192f)' }}></div>
                    </div>

                    <button className="btn-play" style={{
                        background: 'rgba(100, 255, 218, 0.2)',
                        border: '2px solid #64ffda',
                        borderRadius: '50%',
                        width: '80px',
                        height: '80px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        zIndex: 10,
                        color: '#64ffda',
                        transition: 'transform 0.2s',
                    }}>
                        <Play size={40} fill="#64ffda" />
                    </button>
                </motion.div>
            </div>
        </section>
    )
}
