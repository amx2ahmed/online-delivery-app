import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Package, Phone } from 'lucide-react';

function Login() {
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState('customer');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        loginId: '',
        password: '',
        confirmPassword: '',
    });
const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ validation
    // ✅ password validation
if (!isLogin) {

    if (formData.password.length < 8) {
        alert("Password must be at least 8 characters ❌");
        return;
    }

    if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match ❌");
        return;
    }
}

    try {

        console.log("ROLE SENT =", role);

        const url = isLogin
            ? "http://localhost:8080/onlinedelivery/auth/login"
            : "http://localhost:8080/onlinedelivery/auth/register";

        const bodyData = isLogin
            ? new URLSearchParams({
                loginId: formData.loginId.trim(),
                password: formData.password.trim()
            })
            : new URLSearchParams({
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim(),
                password: formData.password.trim(),
                role: role,
                city: "Cairo",
                address: "Test Address"
            });

        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: bodyData
        });

        // ✅ مهم جدًا
        const data = await res.text();
        console.log("Response =", data);

        // ================= LOGIN =================
       if (isLogin) {

    if (data !== "FAIL") {

        const parts = data.split(":");

        const roles = parts[0]?.split(",") || [];
        const userId = parts[1] || null;
        const staffId = parts[2] || null;

        // 🔥 تنظيف القديم (مهم)
        localStorage.removeItem("staffId");

        localStorage.setItem("roles", JSON.stringify(roles));

        if (userId) {
            localStorage.setItem("userId", userId);
        }

        // 👇 أهم جزء
        if (staffId && staffId !== "0") {
            localStorage.setItem("staffId", staffId);
        }

        // 🔥 Debug (احذفه بعد ما تتأكد)
        console.log("LOGIN DATA:", {
            roles,
            userId,
            staffId
        });

        // redirect
        if (roles.includes("ADMIN")) navigate("/admin");
        else if (roles.includes("DELIVERY")) navigate("/agent-dashboard");
        else navigate("/account");

    } else {
        alert("Login failed ❌");
    }
}

        // ================= REGISTER =================
        else {

            if (data === "CUSTOMER_REGISTERED" || data === "DELIVERY_REGISTERED") {

                alert("Account created 🎉");
                navigate("/login");

            } else {
                alert(data);
            }
        }

    } catch (err) {
        console.error(err);
        alert("Server error ❌");
    }
};

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    return (
        <div className="page-wrapper" style={styles.wrapper}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <div style={styles.logoWrap}>
                        <Package size={32} color="#e8722a" />
                    </div>
                    <h2 style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p style={styles.subtitle}>
                        {isLogin
                            ? 'Sign in to manage your deliveries'
                            : 'Join Waslny and start shipping'}
                    </p>
                </div>

                <div style={styles.tabs}>
                    <button
                        style={{ ...styles.tab, ...(isLogin ? styles.tabActive : {}) }}
                        onClick={() => setIsLogin(true)}
                    >
                        Sign In
                    </button>
                    <button
                        style={{ ...styles.tab, ...(!isLogin ? styles.tabActive : {}) }}
                        onClick={() => setIsLogin(false)}
                    >
                        Sign Up
                    </button>
                </div>

                <div style={styles.roleToggle}>
                    <label style={styles.roleLabel}>I am a:</label>
                    <div style={styles.roleButtons}>
                        <button 
                            type="button"
                            style={{...styles.roleBtn, ...(role === 'customer' ? styles.roleBtnActive : {})}}
                            onClick={() => setRole('customer')}
                        >
                            Customer
                        </button>
                        <button 
                            type="button"
                            style={{...styles.roleBtn, ...(role === 'delivery' ? styles.roleBtnActive : {})}}
                            onClick={() => setRole('delivery')}
                        >
                            Delivery Agent
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <div className="form-group">
                                <label>First Name</label>
                                <div style={styles.inputWrap}>
                                    <User size={18} color="#8b90b5" style={styles.inputIcon} />
                                    <input
                                        className="form-input"
                                        type="text"
                                        name="firstName"
                                        placeholder="John"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        style={styles.inputWithIcon}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Last Name</label>
                                <div style={styles.inputWrap}>
                                    <User size={18} color="#8b90b5" style={styles.inputIcon} />
                                    <input
                                        className="form-input"
                                        type="text"
                                        name="lastName"
                                        placeholder="Doe"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        style={styles.inputWithIcon}
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <div style={styles.inputWrap}>
                                    <Phone size={18} color="#8b90b5" style={styles.inputIcon} />
                                    <input
                                        className="form-input"
                                        type="tel"
                                        name="phone"
                                        placeholder="+1 234 567 8900"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        style={styles.inputWithIcon}
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {isLogin ? (
                        <div className="form-group">
                            <label>Email or Phone Number</label>
                            <div style={styles.inputWrap}>
                                <User size={18} color="#8b90b5" style={styles.inputIcon} />
                                <input
                                    className="form-input"
                                    type="text"
                                    name="loginId"
                                    placeholder="Email or Phone Number"
                                    value={formData.loginId}
                                    onChange={handleChange}
                                    style={styles.inputWithIcon}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="form-group">
                            <label>Email Address</label>
                            <div style={styles.inputWrap}>
                                <Mail size={18} color="#8b90b5" style={styles.inputIcon} />
                                <input
                                    className="form-input"
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={styles.inputWithIcon}
                                />
                            </div>
                        </div>
                    )}

                    <div className="form-group">
                        <label>Password</label>
                        <div style={styles.inputWrap}>
                            <Lock size={18} color="#8b90b5" style={styles.inputIcon} />
                            <input
                                className="form-input"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                style={styles.inputWithIcon}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeBtn}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {!isLogin && (
                        <div className="form-group">
                            <label>Confirm Password</label>
                            <div style={styles.inputWrap}>
                                <Lock size={18} color="#8b90b5" style={styles.inputIcon} />
                                <input
                                    className="form-input"
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    style={styles.inputWithIcon}
                                />
                            </div>
                        </div>
                    )}

                    {isLogin && (
                        <div style={styles.forgot}>
                            <a href="#" style={styles.forgotLink}>Forgot password?</a>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <p style={styles.switchText}>
                    {isLogin ? "Don't have an account? " : 'Already have an account? '}
                    <button
                        style={styles.switchBtn}
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
    );
}

const styles = {
    wrapper: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '120px 24px 60px',
        background: 'var(--gradient-bg)',
    },
    card: {
        width: '100%',
        maxWidth: '440px',
        background: 'linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        padding: '40px 32px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 0 40px rgba(100, 80, 200, 0.06)',
    },
    header: {
        textAlign: 'center',
        marginBottom: '28px',
    },
    logoWrap: {
        width: '56px',
        height: '56px',
        borderRadius: '16px',
        background: 'rgba(232, 114, 42, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px',
    },
    title: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '1.6rem',
        fontWeight: 700,
        marginBottom: '8px',
    },
    subtitle: {
        color: '#8b90b5',
        fontSize: '0.9rem',
    },
    tabs: {
        display: 'flex',
        background: 'rgba(255,255,255,0.03)',
        borderRadius: '10px',
        padding: '4px',
        marginBottom: '28px',
    },
    tab: {
        flex: 1,
        padding: '10px',
        borderRadius: '8px',
        background: 'transparent',
        color: '#8b90b5',
        fontSize: '0.9rem',
        fontWeight: 500,
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },
    tabActive: {
        background: 'rgba(232, 114, 42, 0.12)',
        color: '#e8722a',
    },
    roleToggle: {
        marginBottom: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    roleLabel: {
        color: '#8b90b5',
        fontSize: '0.9rem',
    },
    roleButtons: {
        display: 'flex',
        gap: '12px',
    },
    roleBtn: {
        flex: 1,
        padding: '10px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '8px',
        color: '#8b90b5',
        cursor: 'pointer',
        fontSize: '0.9rem',
        transition: 'all 0.3s ease',
    },
    roleBtnActive: {
        background: 'rgba(232, 114, 42, 0.1)',
        borderColor: '#e8722a',
        color: '#e8722a',
        fontWeight: 600,
    },
    inputWrap: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
    },
    inputIcon: {
        position: 'absolute',
        left: '14px',
        zIndex: 1,
    },
    inputWithIcon: {
        paddingLeft: '44px',
    },
    eyeBtn: {
        position: 'absolute',
        right: '14px',
        background: 'none',
        border: 'none',
        color: '#8b90b5',
        cursor: 'pointer',
        padding: '4px',
    },
    forgot: {
        textAlign: 'right',
        marginBottom: '20px',
        marginTop: '-8px',
    },
    forgotLink: {
        color: '#e8722a',
        fontSize: '0.85rem',
        textDecoration: 'none',
    },
    submitBtn: {
        width: '100%',
        padding: '14px',
        fontSize: '1rem',
        marginTop: '8px',
    },
    switchText: {
        textAlign: 'center',
        marginTop: '24px',
        color: '#8b90b5',
        fontSize: '0.9rem',
    },
    switchBtn: {
        background: 'none',
        border: 'none',
        color: '#e8722a',
        fontSize: '0.9rem',
        fontWeight: 600,
        cursor: 'pointer',
    },
};

export default Login;
