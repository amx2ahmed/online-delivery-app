import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyOrders() {

  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    try {
      const res = await fetch(`http://localhost:8080/onlinedelivery/order/my-orders?id=${userId}`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // ✅ CANCEL FUNCTION
const cancelOrder = async (id) => {

  const res = await fetch("http://localhost:8080/onlinedelivery/order/cancel", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({ 
      orderId: id,
      userId: localStorage.getItem("userId")
    })
  }); // 👈 دي كانت ناقصة

  const text = await res.text();

  console.log("CANCEL RESPONSE:", text); // 🔥 debug مهم

  if (text === "CANNOT_CANCEL") {
    alert("❌ لا يمكن إلغاء الطلب بعد قبوله");
  } 
  else if (text === "UNAUTHORIZED") {
    alert("❌ غير مسموح لك بإلغاء هذا الطلب");
  }
  else if (text === "ALREADY_ASSIGNED") {
    alert("❌ الطلب تم تعيينه لدليفري بالفعل");
  }
  else {
    alert("✅ تم إلغاء الطلب");
    loadOrders();
  }
};
  return (
    <div style={{ padding: "100px 20px", color: "#fff" }}>
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders yet</p>}

      {orders.map(o => (
        <div key={o.id} style={{
          marginBottom: "15px",
          padding: "15px",
          background: "#1a1f5a",
          borderRadius: "10px"
        }}>

          <p><b>Order #{o.id}</b></p>

          <p>📍 {o.from} → {o.to}</p>

          <p>💰 {o.price} EGP</p>

          {/* 🔥 STATUS */}
          <p style={{color:"#e8722a"}}>
            Status: {o.status}
          </p>

          {/* TRACK */}
          <button
            style={{ marginTop: "10px", marginRight: "10px" }}
            onClick={() => navigate(`/track/${o.id}`)}
          >
            Track Order
          </button>

          {/* 🔥 CANCEL (بس لو PENDING) */}
          {o.status === "PENDING" && (
            <button
              style={{
                marginTop: "10px",
                background: "#ff4444",
                color: "#fff",
                border: "none",
                padding: "8px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
              onClick={() => cancelOrder(o.id)}
            >
              Cancel Order
            </button>
          )}

        </div>
      ))}
    </div>
  );
} 

export default MyOrders;