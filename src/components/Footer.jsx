import { Link } from 'react-router-dom';
import { Package, Mail, Phone, MapPin } from 'lucide-react';

function Footer() {
    return (
        <footer style={styles.footer}>
            <div className="container">
                <div style={styles.grid}>
                    <div style={styles.brand}>
                        <div style={styles.logo}>
                            <Package size={24} color="#e8722a" />
                            <span style={styles.logoText}>Waslny</span>
                        </div>
                        <p style={styles.desc}>
                            Fast, reliable delivery at your fingertips. Track your orders in real-time and get packages delivered with care.
                        </p>
                    </div>

                    <div>
                        <h4 style={styles.heading}>Quick Links</h4>
                        <div style={styles.linkCol}>
                            <Link to="/" style={styles.link}>Home</Link>
                            <Link to="/orders" style={styles.link}>New Order</Link>
                            <Link to="/order-confirmation" style={styles.link}>Track Order</Link>
                            <Link to="/account" style={styles.link}>My Account</Link>
                        </div>
                    </div>

                    <div>
                        <h4 style={styles.heading}>Services</h4>
                        <div style={styles.linkCol}>
                            <span style={styles.link}>Document Delivery</span>
                            <span style={styles.link}>Food Delivery</span>
                            <span style={styles.link}>Package Delivery</span>
                            <span style={styles.link}>Express Delivery</span>
                        </div>
                    </div>

                    <div>
                        <h4 style={styles.heading}>Contact</h4>
                        <div style={styles.linkCol}>
                            <span style={styles.contactItem}>
                                <Mail size={14} color="#e8722a" />
                                support@waslny.com
                            </span>
                            <span style={styles.contactItem}>
                                <Phone size={14} color="#e8722a" />
                                +20 123 456 789
                            </span>
                            <span style={styles.contactItem}>
                                <MapPin size={14} color="#e8722a" />
                                Cairo, Egypt
                            </span>
                        </div>
                    </div>
                </div>

                <div style={styles.bottom}>
                    <p style={styles.copy}>© 2026 Waslny. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        background: 'linear-gradient(180deg, rgba(10,14,39,0) 0%, #0a0e27 100%)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '60px 0 24px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1fr',
        gap: '40px',
    },
    brand: {},
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '16px',
    },
    logoText: {
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 700,
        fontSize: '1.3rem',
        color: '#e4e6f0',
    },
    desc: {
        color: '#8b90b5',
        fontSize: '0.9rem',
        lineHeight: 1.7,
        maxWidth: '300px',
    },
    heading: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '1rem',
        fontWeight: 600,
        marginBottom: '20px',
        color: '#e4e6f0',
    },
    linkCol: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    link: {
        color: '#8b90b5',
        fontSize: '0.9rem',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
    },
    contactItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#8b90b5',
        fontSize: '0.85rem',
    },
    bottom: {
        marginTop: '40px',
        paddingTop: '24px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        textAlign: 'center',
    },
    copy: {
        color: '#5a5f80',
        fontSize: '0.85rem',
    },
};

export default Footer;
