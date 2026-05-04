import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, MapPin, Home as HomeIcon, Clock, Copy } from 'lucide-react';

const ORDER_ID = 'SD-2026-' + Math.floor(10000 + Math.random() * 90000);

const STATUSES = [
    { key: 'confirmed', label: 'Order Confirmed', icon: <CheckCircle size={20} />, desc: 'Your order has been received and confirmed.' },
    { key: 'in_progress', label: 'In Progress', icon: <Package size={20} />, desc: 'Your package is being prepared for pickup.' },
    { key: 'on_the_way', label: 'On The Way', icon: <Truck size={20} />, desc: 'Driver is en route to the delivery address.' },
    { key: 'delivered', label: 'Delivered', icon: <HomeIcon size={20} />, desc: 'Package has been delivered successfully!' },
];

function OrderConfirmation() {
    const [currentStatus, setCurrentStatus] = useState(0);
    const [copied, setCopied] = useState(false);

    // Demo: auto-advance status
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStatus((prev) => (prev < STATUSES.length - 1 ? prev + 1 : prev));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const copyOrderId = () => {
        navigator.clipboard?.writeText(ORDER_ID);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="page-wrapper" style={styles.wrapper}>
            <div className="container" style={{ maxWidth: '720px' }}>
                {/* Success Card */}
                <div style={styles.successCard}>
                    <div style={styles.successIcon}>
                        <CheckCircle size={48} color="#34d399" />
                    </div>
                    <h2 style={styles.successTitle}>Order Placed Successfully!</h2>
                    <p style={styles.successDesc}>
                        Your order has been received and is being processed. You can track your delivery in real-time below.
                    </p>

                    <div style={styles.orderIdBox}>
                        <span style={styles.orderIdLabel}>Order Number</span>
                        <div style={styles.orderIdRow}>
                            <span style={styles.orderId}>{ORDER_ID}</span>
                            <button style={styles.copyBtn} onClick={copyOrderId}>
                                <Copy size={14} />
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div style={styles.infoGrid}>
                        <div style={styles.infoItem}>
                            <Clock size={16} color="#e8722a" />
                            <div>
                                <span style={styles.infoLabel}>Estimated Delivery</span>
                                <span style={styles.infoValue}>1-2 hours</span>
                            </div>
                        </div>
                        <div style={styles.infoItem}>
                            <MapPin size={16} color="#e8722a" />
                            <div>
                                <span style={styles.infoLabel}>Destination</span>
                                <span style={styles.infoValue}>Cairo, Egypt</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tracking Timeline */}
                <div className="card" style={{ marginTop: '24px' }}>
                    <h3 style={styles.trackingTitle}>
                        <Truck size={20} color="#e8722a" />
                        Live Tracking
                    </h3>

                    <div style={styles.timeline}>
                        {STATUSES.map((status, i) => {
                            const isActive = i <= currentStatus;
                            const isCurrent = i === currentStatus;
                            return (
                                <div key={status.key} style={styles.timelineItem}>
                                    <div style={styles.timelineLeft}>
                                        <div style={{
                                            ...styles.timelineDot,
                                            ...(isActive ? styles.timelineDotActive : {}),
                                            ...(isCurrent ? styles.timelineDotCurrent : {}),
                                        }}>
                                            {status.icon}
                                        </div>
                                        {i < STATUSES.length - 1 && (
                                            <div style={{
                                                ...styles.timelineBar,
                                                background: i < currentStatus ? '#e8722a' : 'rgba(255,255,255,0.06)',
                                            }} />
                                        )}
                                    </div>
                                    <div style={styles.timelineContent}>
                                        <span style={{
                                            ...styles.timelineLabel,
                                            color: isActive ? '#e4e6f0' : '#8b90b5',
                                        }}>
                                            {status.label}
                                            {isCurrent && <span style={styles.currentBadge}>Current</span>}
                                        </span>
                                        <span style={styles.timelineDesc}>{status.desc}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Actions */}
                <div style={styles.actions}>
                    <Link to="/orders" className="btn btn-secondary">
                        Place Another Order
                    </Link>
                    <Link to="/" className="btn btn-primary">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        padding: '100px 0 60px',
        background: 'var(--gradient-bg)',
        minHeight: '100vh',
    },
    successCard: {
        background: 'linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        padding: '48px 36px',
        textAlign: 'center',
        backdropFilter: 'blur(10px)',
    },
    successIcon: {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: 'rgba(52, 211, 153, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px',
    },
    successTitle: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '1.75rem',
        fontWeight: 700,
        marginBottom: '12px',
    },
    successDesc: {
        color: '#8b90b5',
        fontSize: '1rem',
        maxWidth: '460px',
        margin: '0 auto 28px',
        lineHeight: 1.7,
    },
    orderIdBox: {
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '12px',
        padding: '16px 24px',
        display: 'inline-block',
        marginBottom: '28px',
    },
    orderIdLabel: {
        display: 'block',
        fontSize: '0.8rem',
        color: '#8b90b5',
        marginBottom: '6px',
    },
    orderIdRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    orderId: {
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 700,
        fontSize: '1.3rem',
        color: '#e8722a',
        letterSpacing: '1px',
    },
    copyBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '4px 10px',
        borderRadius: '6px',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        color: '#8b90b5',
        fontSize: '0.75rem',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },
    infoGrid: {
        display: 'flex',
        justifyContent: 'center',
        gap: '32px',
    },
    infoItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    infoLabel: {
        display: 'block',
        fontSize: '0.8rem',
        color: '#8b90b5',
    },
    infoValue: {
        display: 'block',
        fontSize: '0.9rem',
        fontWeight: 500,
        color: '#e4e6f0',
    },
    trackingTitle: {
        fontFamily: 'Montserrat, sans-serif',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '1.1rem',
        fontWeight: 600,
        marginBottom: '28px',
    },
    timeline: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
    },
    timelineItem: {
        display: 'flex',
        gap: '16px',
    },
    timelineLeft: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    timelineDot: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255,255,255,0.05)',
        color: '#8b90b5',
        border: '2px solid rgba(255,255,255,0.08)',
        transition: 'all 0.5s ease',
        flexShrink: 0,
    },
    timelineDotActive: {
        background: 'rgba(232, 114, 42, 0.1)',
        color: '#e8722a',
        borderColor: '#e8722a',
    },
    timelineDotCurrent: {
        background: 'linear-gradient(135deg, #e8722a, #f58535)',
        color: '#fff',
        borderColor: '#e8722a',
        boxShadow: '0 0 20px rgba(232,114,42,0.25)',
    },
    timelineBar: {
        width: '2px',
        height: '40px',
        margin: '4px 0',
        borderRadius: '2px',
        transition: 'all 0.5s ease',
    },
    timelineContent: {
        paddingBottom: '28px',
    },
    timelineLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: 600,
        fontSize: '0.95rem',
        marginBottom: '4px',
    },
    currentBadge: {
        padding: '2px 8px',
        borderRadius: '10px',
        background: 'rgba(232, 114, 42, 0.15)',
        color: '#e8722a',
        fontSize: '0.7rem',
        fontWeight: 600,
    },
    timelineDesc: {
        color: '#8b90b5',
        fontSize: '0.85rem',
    },
    actions: {
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        marginTop: '32px',
    },
};

export default OrderConfirmation;
