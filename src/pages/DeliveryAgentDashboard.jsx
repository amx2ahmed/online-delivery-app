import { useState, useEffect } from 'react';
import { MapPin, Package, Check, X, Truck, User, Phone, ToggleLeft, ToggleRight } from 'lucide-react';

function DeliveryAgentDashboard() {
    const [isOnline, setIsOnline] = useState(true);
    const [sharingLocation, setSharingLocation] = useState(false);
    const [hasVehicle, setHasVehicle] = useState(false);
    const [completedOrders, setCompletedOrders] = useState([]);
    const [requests, setRequests] = useState([]);
    const [activeOrders, setActiveOrders] = useState([]);

    const staffId = localStorage.getItem("staffId");

    // ================= LOAD REQUESTS =================
    const loadRequests = async () => {
        const res = await fetch("http://localhost:8080/onlinedelivery/delivery/available");
        const text = await res.text();
        const data = text ? JSON.parse(text) : [];
        setRequests(data);
    };

    // ================= LOAD ACTIVE =================
    const loadActiveOrders = async () => {
        const res = await fetch(`http://localhost:8080/onlinedelivery/delivery/my-deliveries?staffId=${staffId}`);
        const text = await res.text();
        const data = text ? JSON.parse(text) : [];

setActiveOrders(
  data.filter(o => o.status?.toUpperCase() !== "COMPLETED")
);

setCompletedOrders(
  data.filter(o => o.status?.toUpperCase() === "COMPLETED")
);
    };
  const checkVehicle = async () => {
  const res = await fetch(`http://localhost:8080/onlinedelivery/delivery/has-vehicle?staffId=${staffId}`);
  const data = await res.json();

  console.log("HAS VEHICLE:", data); // 👈 مهم

  setHasVehicle(data.hasVehicle);
};

    // ================= INIT =================
useEffect(() => {
    loadRequests();
    loadActiveOrders();
    checkVehicle(); // 👈 مهم جدًا
}, []);

    // ================= ACCEPT =================
const acceptOrder = async (order) => {
     

      if (!hasVehicle) {
    alert("❌ لازم تضيف بيانات العربية الأول");
    return;
  }
  const res = await fetch("http://localhost:8080/onlinedelivery/delivery/accept", {
    method: "POST",
    
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      orderId: order.id,
      staffId: localStorage.getItem("staffId")
    })
  });

  const text = await res.text();
  console.log("SERVER RESPONSE:", text); // 🔥 مهم

  alert("تم قبول الأوردر ✅");

  loadRequests();
  loadActiveOrders();
};

    // ================= REJECT =================
    const rejectOrder = (id) => {
            if (!hasVehicle) {
          alert("❌ لازم تضيف بيانات العربية الأول");
          return;
         }
        setRequests(requests.filter(r => r.id !== id));
    };

    // ================= UPDATE STATUS =================
const updateStatus = async (id, status) => {
    if (!hasVehicle) {
    alert("❌ لازم تضيف بيانات العربية الأول");
    return;
  }
  const fixedStatus = status.toUpperCase().replace(" ", "_");

  await fetch("http://localhost:8080/onlinedelivery/delivery/update-status", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      orderId: id,
      status: fixedStatus
    })
  });

  alert("تم التحديث ✅");

  // 🔥 تحديث UI مباشرة
  setActiveOrders(prev =>
    prev.map(o =>
      o.id === id ? { ...o, status: fixedStatus } : o
    )
  );

  // 🔁 sync مع السيرفر
  setTimeout(() => {
    loadActiveOrders();
  }, 300);
};

const completeDelivery = async (id) => {

  await fetch("http://localhost:8080/onlinedelivery/delivery/update-status", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      orderId: id,
      status: "COMPLETED"
    })
  });

  alert("تم إنهاء التوصيل ✅");

  // 🔥 هاته من active
  const completedOrder = activeOrders.find(o => o.id === id);

  // 🔥 شيله فورًا
  setActiveOrders(prev => prev.filter(o => o.id !== id));

  // 🔥 ضيفه تحت
  if (completedOrder) {
    setCompletedOrders(prev => [
      { ...completedOrder, status: "COMPLETED" },
      ...prev
    ]);
  }
};

   // ====== STATUSES (مكان واضح ومرتب) ======
   const statuses = [
     'ACCEPTED',
     'ON_THE_WAY',
     'ARRIVED'
   ];

    return (
        
        <div className="page-wrapper" style={styles.wrapper}>
            <div style={styles.header}>
                <div style={styles.headerContent}>
                    <div>
                        <h1 style={styles.title}>Agent Dashboard</h1>
                        <p style={styles.subtitle}>Manage your deliveries and status</p>
                    </div>
                         {!hasVehicle && (
          <div style={{ 
            background: "#ff4444", 
            padding: "10px", 
            borderRadius: "8px",
            marginBottom: "20px",
            textAlign: "center"
          }}>
            ❌ لازم تضيف بيانات العربية الأول
          </div>
        )}

        <div style={styles.content}></div>
                    <div style={styles.agentControls}>
                        <div style={styles.controlItem}>
                            <span style={styles.controlLabel}>Share Location</span>
                            <button
                                onClick={() => setSharingLocation(!sharingLocation)}
                                style={{ ...styles.toggleBtn, color: sharingLocation ? '#4ade80' : '#8b90b5' }}
                            >
                                {sharingLocation ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                            </button>
                        </div>

                        <div style={styles.controlItem}>
                            <span style={styles.controlLabel}>Status</span>
                            <button
                                onClick={() => setIsOnline(!isOnline)}
                                style={{
                                    ...styles.statusBadge,
                                    background: isOnline ? 'rgba(74, 222, 128, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                                    color: isOnline ? '#4ade80' : '#f87171'
                                }}
                            >
                                {isOnline ? 'Online' : 'Offline'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div style={styles.content}>

                {/* REQUESTS */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>New Requests</h2>

                    {requests.length === 0 ? (
                        <div style={styles.emptyState}>No new delivery requests</div>
                    ) : (
                        <div style={styles.grid}>
                            {requests.map(req => (
                                <div key={req.id} style={styles.card}>
                                    <p>Order #{req.id}</p>
                                    <p>{req.from} → {req.to}</p>
                                    <p style={styles.price}>💰 {req.price} EGP</p>
                                    <button 
                                          disabled={!hasVehicle}
                                          onClick={() => acceptOrder(req)}
                                         >
                                          Accept
                                         </button>
                                    <button 
                                          disabled={!hasVehicle}
                                          onClick={() => rejectOrder(req.id)}
                                            >
                                          Reject
                                            </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* ACTIVE */}
                <div style={styles.section}>
                    <h2 style={styles.sectionTitle}>Active Deliveries</h2>

                    {activeOrders.length === 0 ? (
                        <div style={styles.emptyState}>No active deliveries</div>
                    ) : (
                        <div style={styles.grid}>
                            {activeOrders
                                
                                .map(order => (
                                <div key={order.id + "-" + order.time + "-" + order.status} style={styles.card}>

  <p>Order #{order.id}</p>

  {/* 🔥 STATUS BADGE */}
  <div style={styles.statusBadgeNew}>
    {order.status}
  </div>

  <p>📍 {order.from} → {order.to}</p>

  <p style={styles.price}>💰 {order.price} EGP</p>

  <p style={styles.time}>
    ⏱ {new Date(order.time.replace(" ", "T")).toLocaleString()}
  </p>

  {/* 🔥 STEP STATUS */}
  <div style={styles.stepper}>
    {statuses.map((s, index) => {
      const currentIndex = statuses.indexOf(order.status);

      return (
        <div
          key={s}
          style={{
            ...styles.step,
            background: index <= currentIndex ? "#4ade80" : "#444",
          }}
          onClick={() => {
            if (!hasVehicle) return alert("❌ لازم تضيف عربية");
            if (index <= currentIndex) return;
            updateStatus(order.id, s);
          }}
        >
          {s}
        </div>
      );
    })}
  </div>

  <button
    style={styles.completeBtnNew}
    disabled={!hasVehicle || order.status !== 'ARRIVED'}
    onClick={() => completeDelivery(order.id)}
  >
    Complete Delivery
  </button>

</div>
                            ))}
                        </div>
                    )}
                </div>
{/* COMPLETED */}
<div style={styles.section}>
  <h2 style={styles.sectionTitle}>Completed Orders</h2>

  {completedOrders.length === 0 ? (
    <div style={styles.emptyState}>No completed orders</div>
  ) : (
    <div style={styles.grid}>
      {completedOrders.map(order => (
        <div key={order.id + "-" + order.time + "-" + order.status} style={styles.card}>

          <p>Order #{order.id}</p>

          <p style={{ color: "#4ade80", fontWeight: "bold" }}>
            ✅ COMPLETED
          </p>

          <p>📍 {order.from} → {order.to}</p>

          <p style={styles.price}>💰 {order.price} EGP</p>

          <p style={styles.time}>
            ⏱ {new Date(order.time.replace(" ", "T")).toLocaleString()}
          </p>

        </div>
      ))}
    </div>
  )}
</div>
            </div>
        </div>
        
    );
    
}


const styles = {
    
    wrapper: {
        padding: '100px 24px 60px',
        minHeight: '100vh',
        background: 'var(--gradient-bg)',
    },
    header: {
        maxWidth: '1200px',
        margin: '0 auto 40px',
        background: 'linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))',
        borderRadius: '20px',
        padding: '30px',
        border: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(10px)',
    },
    headerContent: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
    },
    title: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '2rem',
        fontWeight: 700,
        marginBottom: '8px',
        color: '#fff',
    },
    subtitle: {
        color: '#8b90b5',
        fontSize: '1rem',
    },
    agentControls: {
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
    },
    controlItem: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
    },
    controlLabel: {
        color: '#8b90b5',
        fontSize: '0.85rem',
        fontWeight: 500,
    },
    toggleBtn: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: 0,
        transition: 'color 0.3s ease',
    },
    statusBadgeNew: {
  background: "linear-gradient(135deg, #e8722a, #f58535)",
  color: "#fff",
  padding: "6px 12px",
  borderRadius: "20px",
  fontSize: "0.8rem",
  fontWeight: "600",
  width: "fit-content"
},

stepper: {
  display: "flex",
  gap: "8px",
  marginTop: "10px"
},

step: {
  flex: 1,
  padding: "8px",
  textAlign: "center",
  borderRadius: "8px",
  color: "#fff",
  fontSize: "0.7rem",
  cursor: "pointer"
},

completeBtnNew: {
  marginTop: "10px",
  padding: "12px",
  borderRadius: "10px",
  background: "linear-gradient(135deg, #4ade80, #22c55e)",
  border: "none",
  color: "#000",
  fontWeight: "700",
  cursor: "pointer"
},
    statusBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '0.9rem',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    },
    statusDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        boxShadow: '0 0 10px currentColor',
    },
    content: {
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
    },
    section: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    sectionTitle: {
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '1.4rem',
        fontWeight: 600,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    badge: {
        background: 'rgba(232, 114, 42, 0.1)',
        color: '#e8722a',
        padding: '2px 10px',
        borderRadius: '12px',
        fontSize: '0.9rem',
        fontWeight: 600,
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: '24px',
    },
    card: {
        background: 'linear-gradient(135deg, rgba(22, 27, 74, 0.5), rgba(17, 22, 64, 0.3))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        paddingBottom: '12px',
    },
    orderId: {
        fontWeight: 600,
        color: '#e4e6f0',
        fontSize: '1.1rem',
    },
    price: {
        color: '#4ade80',
        fontWeight: 700,
        fontSize: '1.1rem',
    },
    statusCurrent: {
        background: 'rgba(232, 114, 42, 0.15)',
        color: '#e8722a',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '0.85rem',
        fontWeight: 600,
    },
    route: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        position: 'relative',
        paddingLeft: '10px',
    },
    routePoint: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    routeIcon: {
        background: 'rgba(255,255,255,0.05)',
        padding: '6px',
        borderRadius: '50%',
        color: '#8b90b5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    routeText: {
        color: '#c0c4dc',
        fontSize: '0.95rem',
    },
    routeLine: {
        position: 'absolute',
        left: '23px',
        top: '28px',
        bottom: '28px',
        width: '2px',
        background: 'rgba(255,255,255,0.1)',
        borderStyle: 'dashed',
    },
    distance: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#8b90b5',
        fontSize: '0.9rem',
        background: 'rgba(255,255,255,0.03)',
        padding: '8px 12px',
        borderRadius: '8px',
        width: 'fit-content',
    },
    cardActions: {
        display: 'flex',
        gap: '12px',
        marginTop: '8px',
    },
    rejectBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '12px',
        background: 'rgba(248, 113, 113, 0.1)',
        color: '#f87171',
        border: '1px solid rgba(248, 113, 113, 0.2)',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 600,
        transition: 'all 0.3s ease',
    },
    acceptBtn: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '12px',
        background: '#e8722a',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: 600,
        boxShadow: '0 4px 15px rgba(232, 114, 42, 0.3)',
        transition: 'all 0.3s ease',
    },
    customerInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        background: 'rgba(255,255,255,0.03)',
        padding: '16px',
        borderRadius: '8px',
    },
    customerRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        color: '#c0c4dc',
        fontSize: '0.95rem',
    },
    statusUpdate: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginTop: '8px',
    },
    updateLabel: {
        color: '#8b90b5',
        fontSize: '0.9rem',
    },
    select: {
        width: '100%',
        padding: '12px 16px',
        background: 'rgba(10, 14, 39, 0.5)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '8px',
        color: '#e4e6f0',
        fontSize: '0.95rem',
        outline: 'none',
        cursor: 'pointer',
    },
    completeBtn: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '14px',
        background: '#4ade80',
        color: '#000',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 700,
        marginTop: '8px',
        transition: 'all 0.3s ease',
    },
    emptyState: {
        background: 'rgba(255,255,255,0.02)',
        border: '1px dashed rgba(255,255,255,0.1)',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        color: '#8b90b5',
        fontSize: '1.1rem',
    }
};

export default DeliveryAgentDashboard;
