import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Zap, Shield, Clock, Truck, Globe } from 'lucide-react';

function Home() {

    // ✅ roles
    const roles = JSON.parse(localStorage.getItem("roles") || "[]");
    const isGuest = roles.length === 0;

    return (
        <div className="page-wrapper" style={{ paddingTop: 0 }}>

            {/* Hero Section */}
            <section style={styles.hero}>
                <div style={styles.heroOverlay} />
                <div className="container" style={styles.heroContent}>
                    <div style={styles.heroText}>

                        <span style={styles.heroBadge}>🚀 Lightning Fast Delivery</span>

                        <h1 style={styles.heroTitle}>
                            Deliver Anything,<br />
                            <span style={styles.heroAccent}>Anywhere.</span>
                        </h1>

                        <p style={styles.heroDesc}>
                            Experience seamless delivery with real-time tracking, competitive pricing, and guaranteed satisfaction.
                        </p>

                        {/* ✅ هنا التعديل */}
                        <div style={styles.heroBtns}>

                            {isGuest ? (
                                <>
                                    <Link to="/login" className="btn btn-primary btn-lg">
                                        Login <ArrowRight size={18} />
                                    </Link>

                                </>
                            ) : (
                                <>
                                    <Link to="/orders" className="btn btn-primary btn-lg">
                                        Place an Order <ArrowRight size={18} />
                                    </Link>

                                    <Link to="/order-confirmation" className="btn btn-secondary btn-lg">
                                        Track Order
                                    </Link>
                                </>
                            )}

                        </div>

                        <div style={styles.heroStats}>
                            <div style={styles.stat}>
                                <span style={styles.statNum}>10K+</span>
                                <span style={styles.statLabel}>Deliveries</span>
                            </div>

                            <div style={styles.statDivider} />

                            <div style={styles.stat}>
                                <span style={styles.statNum}>50+</span>
                                <span style={styles.statLabel}>Cities</span>
                            </div>

                            <div style={styles.statDivider} />

                            <div style={styles.stat}>
                                <span style={styles.statNum}>99%</span>
                                <span style={styles.statLabel}>On-Time</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="section" style={styles.featuresSection}>
                <div className="container">
                    <h2 className="section-title">Why Choose <span className="text-accent">Waslny</span>?</h2>
                    <p className="section-subtitle">We combine technology with reliability.</p>

                    <div className="grid-3">
                        {features.map((f, i) => (
                            <div key={i} className="card" style={styles.featureCard}>
                                <div style={styles.featureIcon}>{f.icon}</div>
                                <h3 style={styles.featureTitle}>{f.title}</h3>
                                <p style={styles.featureDesc}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section">
                <div className="container">
                    <h2 className="section-title">How It <span className="text-accent">Works</span></h2>

                    <div style={styles.stepsGrid}>
                        {steps.map((step, i) => (
                            <div key={i} style={styles.stepItem}>
                                <div style={styles.stepNumber}>{i + 1}</div>
                                <h4 style={styles.stepTitle}>{step.title}</h4>
                                <p style={styles.stepDesc}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <div style={styles.ctaCard}>
                        <h2 style={styles.ctaTitle}>Ready to Ship?</h2>

                        <p style={styles.ctaDesc}>
                            Join thousands of satisfied customers.
                        </p>

                        {/* ✅ نفس الفكرة هنا */}
                        {isGuest ? (
                            <Link to="/login" className="btn btn-primary btn-lg">
                                Get Started <ArrowRight size={18} />
                            </Link>
                        ) : (
                            <Link to="/orders" className="btn btn-primary btn-lg">
                                Place Order <ArrowRight size={18} />
                            </Link>
                        )}

                    </div>
                </div>
            </section>

        </div>
    );
}

const features = [
    {
        icon: <MapPin size={28} color="#e8722a" />,
        title: 'Live Tracking',
        desc: 'Follow your delivery in real-time on an interactive map. Know exactly where your package is at every moment.',
    },
    {
        icon: <Zap size={28} color="#e8722a" />,
        title: 'Fast Delivery',
        desc: 'Choose from standard, express, or rush delivery options. We guarantee speed without compromising safety.',
    },
    {
        icon: <Shield size={28} color="#e8722a" />,
        title: 'Secure Payments',
        desc: 'Multiple payment options with end-to-end encryption. Your transactions are always safe and protected.',
    },
    {
        icon: <Clock size={28} color="#e8722a" />,
        title: 'Flexible Scheduling',
        desc: 'Schedule deliveries at times that work for you. Morning, afternoon, or evening — we adapt to your needs.',
    },
    {
        icon: <Truck size={28} color="#e8722a" />,
        title: 'All Categories',
        desc: 'We deliver documents, food, electronics, fragile items, and more. Every package gets the care it deserves.',
    },
    {
        icon: <Globe size={28} color="#e8722a" />,
        title: 'Wide Coverage',
        desc: 'Available across 50+ cities and expanding. Wherever you are, our network reaches you.',
    },
];

const steps = [
    { title: 'Place Your Order', desc: 'Select pickup & delivery details, choose your category and speed.' },
    { title: 'We Pick It Up', desc: 'A driver arrives at your location to collect the package.' },
    { title: 'Real-Time Tracking', desc: 'Watch your delivery progress live on the map.' },
    { title: 'Delivered!', desc: 'Your package arrives safely. Rate your experience.' },
];

const styles = {
    hero: {
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        backgroundImage: 'url(/hero-bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundRepeat: 'no-repeat',
    },
    heroOverlay: {
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(90deg, rgba(10,14,39,0.92) 0%, rgba(10,14,39,0.75) 50%, rgba(10,14,39,0.3) 100%)',
        zIndex: 1,
    },
    heroContent: {
        position: 'relative',
        zIndex: 2,
        paddingTop: '80px',
    },
    heroText: {
        maxWidth: '620px',
    },
    heroBadge: {
        display: 'inline-block',
        padding: '6px 16px',
        borderRadius: '20px',
        background: 'rgba(232, 114, 42, 0.12)',
        color: '#e8722a',
        fontSize: '0.85rem',
        fontWeight: 600,
        marginBottom: '24px',
        border: '1px solid rgba(232, 114, 42, 0.2)',
    },
    heroTitle: {
        fontSize: '3.5rem',
        fontWeight: 800,
        lineHeight: 1.1,
        marginBottom: '20px',
        fontFamily: 'Montserrat, sans-serif',
    },
    heroAccent: {
        background: 'linear-gradient(135deg, #e8722a, #f5a623)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    heroDesc: {
        fontSize: '1.1rem',
        lineHeight: 1.7,
        color: '#c0c4dc',
        marginBottom: '32px',
    },
    heroBtns: {
        display: 'flex',
        gap: '16px',
        flexWrap: 'wrap',
        marginBottom: '48px',
    },
    heroStats: {
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
    },
    stat: {
        display: 'flex',
        flexDirection: 'column',
    },
    statNum: {
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 700,
        fontSize: '1.5rem',
        color: '#e4e6f0',
    },
    statLabel: {
        fontSize: '0.85rem',
        color: '#8b90b5',
    },
    statDivider: {
        width: '1px',
        height: '36px',
        background: 'rgba(255,255,255,0.1)',
    },
    featuresSection: {
        background: 'var(--gradient-bg)',
    },
    featureCard: {
        textAlign: 'center',
        padding: '36px 28px',
    },
    featureIcon: {
        width: '56px',
        height: '56px',
        borderRadius: '14px',
        background: 'rgba(232, 114, 42, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px',
    },
    featureTitle: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '1.15rem',
        marginBottom: '12px',
        fontWeight: 600,
    },
    featureDesc: {
        color: '#8b90b5',
        fontSize: '0.9rem',
        lineHeight: 1.7,
    },
    stepsGrid: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '24px',
        position: 'relative',
    },
    stepItem: {
        flex: 1,
        textAlign: 'center',
        position: 'relative',
    },
    stepNumber: {
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #e8722a, #f58535)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px',
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 700,
        fontSize: '1.1rem',
        color: '#fff',
        boxShadow: '0 0 20px rgba(232,114,42,0.2)',
    },
    stepTitle: {
        fontFamily: 'Montserrat, sans-serif',
        marginBottom: '8px',
        fontSize: '1.05rem',
    },
    stepDesc: {
        color: '#8b90b5',
        fontSize: '0.88rem',
        lineHeight: 1.6,
    },
    stepLine: {
        display: 'none', // simplified
    },
    ctaCard: {
        background: 'linear-gradient(135deg, rgba(22, 27, 74, 0.8), rgba(232, 114, 42, 0.08))',
        border: '1px solid rgba(232, 114, 42, 0.15)',
        borderRadius: '24px',
        padding: '60px 40px',
        textAlign: 'center',
    },
    ctaTitle: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '2.2rem',
        fontWeight: 700,
        marginBottom: '16px',
    },
    ctaDesc: {
        color: '#c0c4dc',
        maxWidth: '500px',
        margin: '0 auto 32px',
        fontSize: '1.05rem',
    },
};

export default Home;
