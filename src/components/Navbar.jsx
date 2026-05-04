import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Package, User } from 'lucide-react';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const [roles, setRoles] = useState(() => JSON.parse(localStorage.getItem("roles") || "[]"));

    useEffect(() => {
        const storedRoles = JSON.parse(localStorage.getItem("roles") || "[]");
        setRoles(storedRoles);
    }, [location.pathname]);

    const isGuest = roles.length === 0;

    // ✅ Dynamic Links
    let navLinks = [
        { path: '/', label: 'Home' }
    ];

    // 👤 CUSTOMER
    if (roles.includes("CUSTOMER")) {
        navLinks.push(
            { path: '/orders', label: 'New Order' },
            { path: '/my-orders', label: 'My Orders' } // 🔥 بدل Track Order
        );
    }

    // 🚚 DELIVERY
    if (roles.includes("DELIVERY")) {
        navLinks.push(
            { path: '/agent-dashboard', label: 'Agent Hub' }
        );
    }

    // 🛠 ADMIN
    if (roles.includes("ADMIN")) {
        navLinks.push(
            { path: '/admin', label: 'Dashboard' }
        );
    }

    return (
        <nav style={styles.nav}>
            <div style={styles.container}>

                {/* Logo */}
                <Link to="/" style={styles.logo}>
                    <Package size={28} color="#e8722a" />
                    <span style={styles.logoText}>Waslny</span>
                </Link>

                {/* Links */}
                <div style={{ ...styles.links, ...(isOpen ? styles.linksMobile : {}) }}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            style={{
                                ...styles.link,
                                ...(location.pathname === link.path ? styles.linkActive : {}),
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Actions */}
                <div style={styles.actions}>

                    {isGuest ? (
                        <>
                            {/* Login */}
                            <Link to="/login" style={styles.accountBtn}>
                                <User size={18} />
                                <span>Login</span>
                            </Link>
                        </>
                    ) : (
                        <>
                            {/* Account */}
                            <Link to="/account" style={styles.accountBtn}>
                                <User size={18} />
                                <span>Account</span>
                            </Link>

                            {/* Logout */}
                            <button
                                style={styles.accountBtn}
                                onClick={() => {
                                    localStorage.removeItem("roles");
                                    window.location.href = "/login";
                                }}
                            >
                                <User size={18} />
                                <span>Logout</span>
                            </button>
                        </>
                    )}

                    {/* Mobile menu */}
                    <button
                        style={styles.menuBtn}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                </div>
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'rgba(10, 14, 39, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '72px',
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
    },
    logoText: {
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 700,
        fontSize: '1.4rem',
        color: '#e4e6f0',
    },
    links: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    linksMobile: {
        position: 'absolute',
        top: '72px',
        left: 0,
        right: 0,
        flexDirection: 'column',
        background: 'rgba(10, 14, 39, 0.95)',
        padding: '16px 24px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
    },
    link: {
        padding: '8px 16px',
        borderRadius: '8px',
        fontSize: '0.9rem',
        fontWeight: 500,
        color: '#c0c4dc',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
    },
    linkActive: {
        color: '#e8722a',
        background: 'rgba(232, 114, 42, 0.1)',
    },
    actions: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    accountBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 14px',
        borderRadius: '8px',
        fontSize: '0.9rem',
        color: '#c0c4dc',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
    },
    menuBtn: {
        display: 'none',
        background: 'none',
        border: 'none',
        color: '#e4e6f0',
        cursor: 'pointer',
        padding: '4px',
    },
};

export default Navbar;