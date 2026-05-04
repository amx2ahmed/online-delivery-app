import { useEffect, useState } from "react";
import { User, MapPin, Phone, Lock, Save, Edit2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Account() {

  const roles = JSON.parse(localStorage.getItem("roles") || "[]");

 const userId =
  roles.includes("DELIVERY") || roles.includes("ADMIN")
    ? localStorage.getItem("staffId")
    : localStorage.getItem("userId");

// 🔥 CHECK مهم جدًا
if (!userId) {
  console.log("❌ NO USER ID FOUND");
}

  const [profile, setProfile] = useState({
    name: "",
    city: "",
    address: "",
    phone: ""
  });

  const [edit, setEdit] = useState({
    name: false,
    city: false,
    address: false,
    phone: false,
    password: false
  });

  const [form, setForm] = useState({
    name: "",
    city: "",
    address: "",
    phone: "",
    vehicleType: "",
    plateNumber: "",
    capacity: "",
    oldPassword: "",
    newPassword: ""
  });

  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [role, setRole] = useState("");

  // ================= LOAD PROFILE =================
  const loadProfile = async () => {
    try {
     if (!userId) {
  alert("Not logged in ❌");
  return;
}

const role = JSON.parse(localStorage.getItem("roles") || "[]")[0];

const res = await fetch(
  `http://localhost:8080/onlinedelivery/user/profile?id=${userId}&role=${role}`
);
      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      console.log("PROFILE DATA:", data); // 🔥 مهم

      setProfile(data);

      setForm({
        name: data.name || "",
        city: data.city || "",
        address: data.address || "",
        phone: data.phone || "",
        vehicleType: data.vehicleType || "",
        plateNumber: data.plateNumber || "",
        capacity: data.capacity || "",
        oldPassword: "",
        newPassword: ""
      });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };





  // ================= LOAD ORDERS =================
  const loadOrders = async () => {
    try {
      const res = await fetch(`http://localhost:8080/onlinedelivery/user/orders?id=${userId}`);
      const text = await res.text();
      const data = text ? JSON.parse(text) : [];

      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= INIT =================
  useEffect(() => {

    // 🔥 أهم سطر
    if (roles.length > 0) {
      setRole(roles[0]);
    }

    loadProfile();

    if (roles.includes("DELIVERY")) {
      loadOrders();
    }

  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateProfile = async () => {

    if (form.newPassword && form.newPassword.length < 8) {
      alert("Password must be at least 8 characters ❌");
      return;
    }

    if (role === "DELIVERY") {
      if (!form.vehicleType || !form.plateNumber || !form.capacity) {
        alert("لازم تضيف بيانات العربية الأول ❌");
        return;
      }
    }

    try {
      const res = await fetch("http://localhost:8080/onlinedelivery/user/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          id: userId,
          name: form.name,
          city: form.city,
          address: form.address,
          phone: form.phone,
          vehicleType: form.vehicleType,
          plateNumber: form.plateNumber,
          capacity: form.capacity,
          oldPassword: form.oldPassword,
          newPassword: form.newPassword
        })
      });

      const txt = await res.text();

      if (res.ok) {
        alert("Profile updated successfully ✅");
        loadProfile();
      } else {
        alert(txt || "Update failed ❌");
      }

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  const toggleEdit = (field) => {
    setEdit({ ...edit, [field]: !edit[field] });
  };
const navigate = useNavigate();
  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        
        <div style={styles.header}>
          <div style={styles.avatar}>
            <User size={40} color="#e8722a" />
          </div>
          <h2 style={styles.title}>My Account</h2>
          <p style={styles.subtitle}>Manage your personal information</p>
        </div>

        <div style={styles.card}>
          
          {/* NAME */}
          <div style={styles.field}>
            <div style={styles.fieldHeader}>
              <User size={18} color="#8b90b5" />
              <span style={styles.fieldLabel}>Full Name</span>
            </div>
            <div style={styles.fieldValue}>
              <span>{profile.name || "Not set"}</span>
              <button style={styles.editBtn} onClick={() => toggleEdit('name')}>
                <Edit2 size={14} />
              </button>
            </div>
          </div>
          <div style={styles.field}>
  <div style={styles.fieldHeader}>
    <User size={18} color="#8b90b5" />
    <span style={styles.fieldLabel}>Role</span>
  </div>
  <div style={styles.fieldValue}>
    <span>{role || "Unknown"}</span>
  </div>
</div>

          {/* PHONE */}
          <div style={styles.field}>
            <div style={styles.fieldHeader}>
              <Phone size={18} color="#8b90b5" />
              <span style={styles.fieldLabel}>Phone Number</span>
            </div>
            <input name="phone" value={form.phone} onChange={handleChange} style={styles.input}/>
          </div>

          {/* VEHICLE */}
          {role === "DELIVERY" && (
  <>
    
    {/* 🔥 رسالة الرفض */}
    {profile.vehicleStatus === "REJECTED" && (
      <div style={{
        background: "#ff4444",
        padding: "10px",
        borderRadius: "8px",
        marginBottom: "15px",
        color: "#fff",
        fontSize: "0.9rem"
      }}>
        ❌ يرجى إدخال بيانات صحيحة للعربة
      </div>
    )}

    {/* VEHICLE TYPE */}
    <div style={styles.field}>
      <span style={styles.fieldLabel}>Vehicle Type</span>
      <input
        name="vehicleType"
        value={form.vehicleType}
        onChange={handleChange}
        style={styles.input}
      />
    </div>

    {/* PLATE NUMBER */}
    <div style={styles.field}>
      <span style={styles.fieldLabel}>Plate Number</span>
      <input
        name="plateNumber"
        value={form.plateNumber}
        onChange={handleChange}
        style={styles.input}
      />
    </div>

    {/* CAPACITY */}
    <div style={styles.field}>
      <span style={styles.fieldLabel}>Capacity</span>
      <input
        name="capacity"
        value={form.capacity}
        onChange={handleChange}
        style={styles.input}
      />
    </div>

  </>
)}
{/* PASSWORD */}
<div style={styles.field}>
  <div style={styles.fieldHeader}>
    <Lock size={18} color="#8b90b5" />
    <span style={styles.fieldLabel}>Old Password</span>
  </div>
  <input
    type="password"
    name="oldPassword"
    value={form.oldPassword}
    onChange={handleChange}
    style={styles.input}
  />
</div>

<div style={styles.field}>
  <div style={styles.fieldHeader}>
    <Lock size={18} color="#8b90b5" />
    <span style={styles.fieldLabel}>New Password</span>
  </div>
  <input
    type="password"
    name="newPassword"
    value={form.newPassword}
    onChange={handleChange}
    style={styles.input}
  />
</div>
          <button style={styles.saveBtn} onClick={updateProfile}>
            <Save size={18} />
            Save Changes
          </button>

        </div>
      </div>
      {role === "DELIVERY" && (
          <button
            onClick={() => navigate("/add-vehicle")}
            style={{
              width: "100%",
              margin: "32px 0 0 0",
              padding: "16px 0",
              background: "linear-gradient(135deg, #2a7be8, #e8722a)",
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              fontSize: "1.1rem",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              boxShadow: "0 4px 16px rgba(42,123,232,0.08)",
              cursor: "pointer"
            }}
          >
            <span style={{fontSize:22,lineHeight:0}}>🚗</span> Add Vehicle
          </button>
        )}

      {/* عرض الطلبات بشكل جمالي */}
      {orders.length > 0 && (
        <div style={{
          maxWidth: 600,
          margin: "40px auto 0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 16
        }}>
          <h3 style={{color:'#e8722a',fontWeight:700,marginBottom:12,fontSize:'1.2rem'}}>My Orders</h3>
          {orders.map((o, i) => (
            <div key={o.id || i} style={{
              background: "linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 14,
              padding: 18,
              color: '#e4e6f0',
              boxShadow: '0 2px 8px rgba(17,22,64,0.08)'
            }}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
                <span style={{fontWeight:600}}>Order #{o.id}</span>
                <span style={{background:'#e8722a',color:'#fff',borderRadius:8,padding:'2px 12px',fontSize:'0.9rem',fontWeight:600}}>{o.status}</span>
              </div>
              <div style={{fontSize:'0.97rem',marginBottom:4}}>To: <span style={{color:'#fff'}}>{o.deliveryAddress || o.to || '-'}</span></div>
              <div style={{fontSize:'0.97rem',marginBottom:4}}>Date: <span style={{color:'#fff'}}>{o.date || '-'}</span></div>
              <div style={{fontSize:'0.97rem'}}>Price: <span style={{color:'#4ade80',fontWeight:600}}>{o.price || o.total || '-'} EGP</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
    );
}
const styles = {
  wrapper: {
    minHeight: "100vh",
    paddingTop: "100px",
    paddingBottom: "60px",
    background: "linear-gradient(135deg, #0a0e27 0%, #1a1f5a 100%)",
  },
  container: {
    maxWidth: "500px",
    margin: "0 auto",
    padding: "0 20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "rgba(232, 114, 42, 0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
  },
  title: {
    color: "#fff",
    fontSize: "1.8rem",
    fontWeight: "700",
    marginBottom: "8px",
    fontFamily: "Montserrat, sans-serif",
  },
  subtitle: {
    color: "#8b90b5",
    fontSize: "0.95rem",
  },
  card: {
    background: "linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))",
    border: "1px solid rgba(255, 255, 255, 0.06)",
    borderRadius: "20px",
    padding: "30px",
    backdropFilter: "blur(10px)",
  },
  field: {
    marginBottom: "24px",
  },
  fieldHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "10px",
  },
  fieldLabel: {
    color: "#8b90b5",
    fontSize: "0.85rem",
    fontWeight: "500",
  },
  fieldValue: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255, 255, 255, 0.05)",
    padding: "12px 16px",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "1rem",
  },
  passwordPlaceholder: {
    color: "#8b90b5",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid rgba(232, 114, 42, 0.3)",
    background: "rgba(255, 255, 255, 0.05)",
    color: "#fff",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
  },
  passwordGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  editBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 12px",
    background: "rgba(232, 114, 42, 0.1)",
    border: "1px solid rgba(232, 114, 42, 0.2)",
    borderRadius: "8px",
    color: "#e8722a",
    cursor: "pointer",
    fontSize: "0.85rem",
    transition: "all 0.2s",
  },
  cancelBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "8px 16px",
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    color: "#8b90b5",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
  saveBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #e8722a, #f58535)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
};

export default Account;