import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TrackOrder() {

  const { orderId } = useParams();

  const [history, setHistory] = useState([]);
  const [delivery, setDelivery] = useState(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const loadHistory = async () => {
    const res = await fetch(`http://localhost:8080/onlinedelivery/order/history?orderId=${orderId}`);
    const data = await res.json();

    setHistory(data);
    setDelivery(data.delivery);
  };

  useEffect(() => {
    loadHistory();
  }, [orderId]);



  const sendFeedback = async () => {

    await fetch("http://localhost:8080/onlinedelivery/order/feedback", {
      method: "POST",
      
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        orderId,
        rating,
        comment,
        userId: localStorage.getItem("userId")
      })
    });

    alert("تم إضافة التقييم ✅");
  };

  const isDelivered = history.some(h => h.status === "COMPLETED");

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>

        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>Track Order #{orderId}</h2>
          <p style={styles.subtitle}>Follow your order status in real-time</p>
        </div>

        {/* HISTORY */}
        <div style={styles.card}>
          <h3 style={styles.sectionTitle}>Order History</h3>

          {history.map((h, i) => (
            <div key={h.time} style={styles.historyItem}>
              <div style={styles.status}>{h.status}</div>
              <div style={styles.time}>
               {new Date(h.time.replace(" ", "T")).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* DELIVERY INFO */}
        {delivery && (
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Delivery Info</h3>
            <p><b>Name:</b> {delivery.name}</p>
            <p><b>Phone:</b> {delivery.phone}</p>
          </div>
        )}

        {/* FEEDBACK */}
        {isDelivered && (
          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>Feedback</h3>

            <input
              type="number"
              value={rating}
              onChange={(e)=>setRating(e.target.value)}
              style={styles.input}
            />

            <textarea
              placeholder="Write your feedback"
              onChange={(e)=>setComment(e.target.value)}
              style={styles.textarea}
            />

            <button onClick={sendFeedback} style={styles.button}>
              Submit Feedback
            </button>
          </div>
        )}

      </div>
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
    maxWidth: "600px",
    margin: "0 auto",
    padding: "0 20px",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    color: "#fff",
    fontSize: "1.8rem",
    fontWeight: "700",
  },
  subtitle: {
    color: "#8b90b5",
    fontSize: "0.9rem",
  },
  card: {
    background: "linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "20px",
    backdropFilter: "blur(10px)",
    color: "#fff"
  },
  sectionTitle: {
    marginBottom: "15px",
    color: "#e8722a",
    fontSize: "1.2rem"
  },
  historyItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    borderBottom: "1px solid rgba(255,255,255,0.05)"
  },
  status: {
    fontWeight: "600"
  },
  time: {
    color: "#8b90b5",
    fontSize: "0.8rem"
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e8722a",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    marginBottom: "10px"
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #e8722a",
    background: "rgba(255,255,255,0.05)",
    color: "#fff",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(135deg, #e8722a, #f58535)",
    border: "none",
    borderRadius: "10px",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default TrackOrder;