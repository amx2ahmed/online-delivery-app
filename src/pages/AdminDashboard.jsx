import { useEffect, useState } from "react";
import { Package, Users, ShoppingCart, Search, Plus, Trash2, Edit, X } from "lucide-react";

function AdminDashboard() {

  const [activeTab, setActiveTab] = useState("staff");

  const [staff, setStaff] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [staffOrders, setStaffOrders] = useState([]);
  const [selectedStaffId, setSelectedStaffId] = useState(null);

  const [search, setSearch] = useState("");

  const [vehicles, setVehicles] = useState([]);

  // ====== Forms ======
  const [staffForm, setStaffForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "delivery",
    managerId: "",
    salary: ""
  });

const [customerForm, setCustomerForm] = useState({
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  phone: ""
});

  const [editItem, setEditItem] = useState(null);

  // ====== FETCH ======
 const fetchStaff = async () => {
  try {
    const res = await fetch("http://localhost:8080/onlinedelivery/admin/all-staff");
    const data = await res.json();

    console.log("STAFF DATA:", data); // 👈 مهم جدًا
    setStaff(data);

  } catch (err) {
    console.error("FETCH ERROR:", err);
  }
};

  const fetchCustomers = async () => {
    const res = await fetch("http://localhost:8080/onlinedelivery/admin/all-customers");
    setCustomers(await res.json());
  };

  const fetchOrders = async () => {
    const res = await fetch("http://localhost:8080/onlinedelivery/admin/all-orders");
    setOrders(await res.json());
  };

  useEffect(() => {
    fetchStaff();
    fetchCustomers();
    fetchOrders();
  }, []);

  // ====== ADD ======
  const addStaff = async () => {

  // ✅ validation كامل
  if (
    !staffForm.firstName ||
    !staffForm.lastName ||
    !staffForm.email ||
    !staffForm.password ||
    !staffForm.salary
  ) {
    alert("Fill all required fields ❌");
    return;
  }

  try {
    const body = new URLSearchParams({
      firstName: staffForm.firstName,
      lastName: staffForm.lastName,
      email: staffForm.email,
      password: staffForm.password,
      role: staffForm.role,
      salary: staffForm.salary,
      managerId: staffForm.managerId || ""
    });

    const res = await fetch("http://localhost:8080/onlinedelivery/admin/add-staff", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body
    });

    const txt = await res.text();
    console.log(txt);

    if (res.ok) {
      alert("Staff added successfully ✅");

      setStaffForm({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        role: "delivery",
        managerId: "",
        salary: ""
      });

      fetchStaff();

    } else {
      alert("Error: " + txt);
    }

  } catch (err) {
    console.error(err);
    alert("Server error ❌");
  }
};

  const addCustomer = async () => {
    if (!customerForm.firstName || !customerForm.lastName || !customerForm.email || !customerForm.password) {
  alert("Fill required fields ❌");
  return;
}
    try {
      const res = await fetch("http://localhost:8080/onlinedelivery/admin/add-customer", {
        method: "POST",
        
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(customerForm)
      });
      if (res.ok) {
        alert("Customer added successfully ✅");
        setCustomerForm({
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  phone: ""
});
        fetchCustomers();
      } else {
        alert("Failed to add customer ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  // ====== DELETE ======
  const deleteStaff = async (id) => {
    if (!window.confirm("Are you sure you want to delete this staff member?")) return;
    try {
      await fetch(`http://localhost:8080/onlinedelivery/admin/delete-staff?id=${id}`);
      alert("Staff deleted ✅");
      fetchStaff();
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  const deleteCustomer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      await fetch(`http://localhost:8080/onlinedelivery/admin/delete-customer?id=${id}`);
      alert("Customer deleted ✅");
      fetchCustomers();
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  // ====== UPDATE ======
  const updateStaff = async () => {
    if (!editItem.name || !editItem.salary) {
      alert("Name and salary are required ❌");
      return;
    }

    try {
      console.log("editItem before update:", editItem);

      const body = new URLSearchParams({
        id: editItem.id,
        name: editItem.name,
        role: editItem.role,
        salary: editItem.salary,
        managerId: editItem.managerId || ""
      });

      const res = await fetch("http://localhost:8080/onlinedelivery/admin/update-staff", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });

      const txt = await res.text();
      console.log(txt);

      if (res.ok) {
        alert("Staff updated successfully ✅");
        setEditItem(null);
        fetchStaff();
      } else {
        alert("Error: " + txt);
      }
    } catch (err) {
      console.error("FETCH ERROR:", err);
      alert("Server error ❌");
    }
  };

  const updateOrder = async (id, status) => {
    try {
      const res = await fetch("http://localhost:8080/onlinedelivery/admin/update-order", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ id, status })
      });
      if (res.ok) {
        alert("Order status updated ✅");
        fetchOrders();
      } else {
        alert("Failed to update order ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  // ====== LOAD STAFF ORDERS ======
  const loadOrders = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/onlinedelivery/admin/staff-orders?id=${id}`);
      const data = await res.json();
      setStaffOrders(data);
      setSelectedStaffId(id);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders ❌");
    }
  };
// ====== loadVehicles  ======
  const loadVehicles = async () => {
  const res = await fetch("http://localhost:8080/onlinedelivery/admin/pending-vehicles");
  const data = await res.json();
  setVehicles(data);
};
useEffect(() => {
  if (activeTab === "vehicles") {
    loadVehicles();
  }
}, [activeTab]);
const approveVehicle = async (plate) => {
  await fetch("http://localhost:8080/onlinedelivery/admin/approve-vehicle", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ plate })
  });

  alert("Approved ✅");
  loadVehicles();
};
// 👇 تحت approveVehicle مباشرة
const rejectVehicle = async (plate) => {
  await fetch("http://localhost:8080/onlinedelivery/admin/reject-vehicle", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ plate })
  });

  alert("Rejected ❌");
  loadVehicles();
};


  // ====== FILTER ======
const filteredStaff = staff.filter(u =>
  (u.name || "").toLowerCase().includes(search.toLowerCase())
);

  const filteredCustomers = customers.filter(u =>
    (u.name || "").toLowerCase().includes(search.toLowerCase())
  );

  const tabs = [
    { id: "staff", label: "Staff", icon: <Users size={18} /> },
    { id: "customers", label: "Customers", icon: <Users size={18} /> },
    { id: "vehicles", label: "Pending Vehicles" },
 
  ];
  const groupedOrders = {};

staffOrders.forEach(o => {
  if (!groupedOrders[o.orderId]) {
    groupedOrders[o.orderId] = {
      orderId: o.orderId,
      customer: o.customer,
      phone: o.phone,
      timeline: []
    };
  }

  groupedOrders[o.orderId].timeline.push({
    status: o.status,
    time: o.time
  });
});

  return (
    <div className="page-wrapper" style={styles.wrapper}>
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerIcon}>
            <Package size={28} color="#e8722a" />
          </div>
          <div>
            <h2 style={styles.title}>Admin Dashboard</h2>
            <p style={styles.subtitle}>Manage your delivery platform</p>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              style={{
                ...styles.tab,
                ...(activeTab === tab.id ? styles.tabActive : {}),
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={styles.searchWrap}>
          <Search size={18} color="#8b90b5" style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search..."
            style={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ================= STAFF ================= */}
        {activeTab === "staff" && (
          <>
            {/* Add Staff Form */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                <Plus size={18} color="#e8722a" />
                Add New Staff
              </h3>
              <div style={styles.formGrid}>
                <input
                  placeholder="First Name"
                  style={styles.input}
                  value={staffForm.firstName}
                  onChange={(e) => setStaffForm({ ...staffForm, firstName: e.target.value })}
                />
                <input
                  placeholder="Last Name"
                  style={styles.input}
                  value={staffForm.lastName}
                  onChange={(e) => setStaffForm({ ...staffForm, lastName: e.target.value })}
                />
                <input
                  placeholder="Email"
                  style={styles.input}
                  value={staffForm.email}
                  onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                />
                <input
                  placeholder="Password"
                  type="password"
                  style={styles.input}
                  value={staffForm.password}
                  onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                />
                <select
                  style={styles.select}
                  value={staffForm.role}
                  onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                >
                  <option value="delivery">Delivery Agent</option>
                  <option value="admin">Admin</option>
                  <option value="support">Support</option>
                </select>
                <input
                  placeholder="Salary"
                  type="number"
                  style={styles.input}
                  value={staffForm.salary}
                  onChange={(e) => setStaffForm({ ...staffForm, salary: e.target.value })}
                />
                <input
                  placeholder="Manager ID (optional)"
                  type="number"
                  style={styles.input}
                  value={staffForm.managerId}
                  onChange={(e) => setStaffForm({ ...staffForm, managerId: e.target.value })}
                />
                <button className="btn btn-primary" onClick={addStaff}>
                  <Plus size={16} /> Add Staff
                </button>
              </div>
            </div>

            {/* Staff Table */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Staff Members</h3>
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Role</th>
                      <th>Salary</th>
                      <th>Manager</th>
                      <th>Orders</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStaff.map((u) => (
                      <tr key={u.id}>
                        <td>#{u.id}</td>
                        <td>{u.name}</td>
                        <td>
                          <span style={styles.badge}>{u.role}</span>
                        </td>
                        <td>{u.salary || '-'}</td>
                        <td>{u.manager || '-'}</td>
                        <td>
                          {u.role === "delivery" && (
                            <button
                              style={styles.ordersBtn}
                              onClick={() => loadOrders(u.id)}
                            >
                              {u.ordersCount || 0} Orders
                            </button>
                          )}
                        </td>
                        <td>
                          <div style={styles.actionBtns}>
                            <button
                              style={styles.actionBtn}
                              onClick={() => setEditItem(u)}
                            >
                              <Edit size={14} />
                            </button>
                            <button
                              style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                              onClick={() => deleteStaff(u.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Staff Orders Display */}
            {selectedStaffId && staffOrders.length > 0 && (
              <div style={styles.card}>
                <h3 style={styles.cardTitle}>Delivery Orders for Staff #{selectedStaffId}</h3>
                <div style={styles.ordersList}>
                 {Object.values(groupedOrders).map(order => (
  <div key={order.orderId} style={styles.orderItem}>

    <b>Order #{order.orderId}</b><br/>
    Customer: {order.customer}<br/>
    Phone: {order.phone}<br/><br/>

    {order.timeline.map((t, i) => (
      <div key={i}>
        <b>{t.status}</b> → {new Date(t.time.replace(" ", "T")).toLocaleString('en-US')}
      </div>
    ))}

  </div>
))}


                </div>
              </div>
            )}
            
          </>
        )}

        {/* ================= CUSTOMERS ================= */}
        {activeTab === "customers" && (
          <>
            {/* Add Customer Form */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                <Plus size={18} color="#e8722a" />
                Add New Customer
              </h3>
              <div style={styles.formGrid}>
               <input
  placeholder="First Name"
  style={styles.input}
  value={customerForm.firstName}
  onChange={(e) => setCustomerForm({ ...customerForm, firstName: e.target.value })}
/>

<input
  placeholder="Last Name"
  style={styles.input}
  value={customerForm.lastName}
  onChange={(e) => setCustomerForm({ ...customerForm, lastName: e.target.value })}
/>

<input
  placeholder="Email"
  style={styles.input}
  value={customerForm.email}
  onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })}
/>

<input
  placeholder="Password"
  type="password"
  style={styles.input}
  value={customerForm.password}
  onChange={(e) => setCustomerForm({ ...customerForm, password: e.target.value })}
/>

<input
  placeholder="Phone (optional)"
  style={styles.input}
  value={customerForm.phone}
  onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })}
/>
<button className="btn btn-primary" onClick={addCustomer}>
  <Plus size={16} /> Add Customer
</button>
              </div>
            </div>

            {/* Customers Table */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Customers</h3>
              <div style={styles.tableWrap}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map((c) => (
                      <tr key={c.id}>
                        <td>#{c.id}</td>
                        <td>{c.name}</td>
                        <td>{c.email}</td>
                        <td>
                          <button
                            style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                            onClick={() => deleteCustomer(c.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ================= ORDERS ================= */}
        {activeTab === "orders" && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>All Orders</h3>
            <div style={styles.tableWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td>#{o.id}</td>
                      <td>{o.customer}</td>
                      <td>
                        <select
                          style={styles.statusSelect}
                          value={o.status}
                          onChange={(e) => updateOrder(o.id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== EDIT MODAL ===== */}
        {editItem && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <div style={styles.modalHeader}>
                <h3 style={styles.modalTitle}>Edit Staff</h3>
                <button style={styles.closeBtn} onClick={() => setEditItem(null)}>
                  <X size={20} />
                </button>
              </div>
              <div style={styles.modalBody}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Name</label>
                  <input
                    style={styles.input}
                    value={editItem.name || ""}
                    onChange={(e) => setEditItem({ ...editItem, name: e.target.value })}
                    placeholder="Full Name"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Role</label>
                  <select
                    style={styles.select}
                    value={editItem.role || "delivery"}
                    onChange={(e) => setEditItem({ ...editItem, role: e.target.value })}
                  >
                    <option value="delivery">Delivery Agent</option>
                    <option value="admin">Admin</option>
                    <option value="support">Support</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Salary</label>
                  <input
                    style={styles.input}
                    type="number"
                    value={editItem.salary || ""}
                    onChange={(e) => setEditItem({ ...editItem, salary: e.target.value })}
                    placeholder="Salary"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Manager ID</label>
                  <input
                    style={styles.input}
                    type="number"
                    value={editItem.managerId || ""}
                    onChange={(e) => setEditItem({ ...editItem, managerId: e.target.value })}
                    placeholder="Manager ID"
                  />
                </div>
                <button className="btn btn-primary" onClick={updateStaff}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
        
{activeTab === "vehicles" && (
  <div style={styles.card}>
    <h3>Pending Vehicles</h3>

    {vehicles.map(v => (
      <div key={v.plate} style={styles.orderItem}>
        <p style={{fontWeight:'bold',fontSize:'1.1rem',color:'#e8722a',marginBottom:4}}>{v.plate}</p>
        <p style={{margin:'2px 0'}}>Type: <span style={{color:'#e4e6f0'}}>{v.type}</span></p>
        <p style={{margin:'2px 0'}}>Capacity: <span style={{color:'#e4e6f0'}}>{v.capacity}</span></p>
        <div style={{display:'flex',gap:12,marginTop:10}}>
          <button
            style={{
              background: 'linear-gradient(135deg, #4ade80, #22d3ee)',
              color: '#222',
              border: 'none',
              borderRadius: 8,
              padding: '8px 20px',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(34,211,238,0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
            onClick={() => approveVehicle(v.plate)}
          >
            <span style={{fontSize:18,lineHeight:0}}>✔️</span> Approve
          </button>
          <button
            style={{
              background: 'linear-gradient(135deg, #ef4444, #f87171)',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '8px 20px',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(239,68,68,0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
            onClick={() => rejectVehicle(v.plate)}
          >
            <span style={{fontSize:18,lineHeight:0}}>✖️</span> Reject
          </button>
        </div>
      </div>
    ))}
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
    background: "var(--gradient-bg)",
  },
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "0 24px 60px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "32px",
  },
  headerIcon: {
    width: "56px",
    height: "56px",
    borderRadius: "16px",
    background: "rgba(232, 114, 42, 0.1)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: "Montserrat, sans-serif",
    fontSize: "1.8rem",
    fontWeight: 700,
    color: "#e4e6f0",
    marginBottom: "4px",
  },
  subtitle: {
    color: "#8b90b5",
    fontSize: "0.9rem",
  },
  tabs: {
    display: "flex",
    background: "rgba(255,255,255,0.03)",
    borderRadius: "12px",
    padding: "4px",
    marginBottom: "24px",
  },
  tab: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 16px",
    borderRadius: "10px",
    background: "transparent",
    color: "#8b90b5",
    fontSize: "0.9rem",
    fontWeight: 500,
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  tabActive: {
    background: "rgba(232, 114, 42, 0.12)",
    color: "#e8722a",
  },
  searchWrap: {
    position: "relative",
    marginBottom: "24px",
  },
  searchIcon: {
    position: "absolute",
    left: "16px",
    top: "50%",
    transform: "translateY(-50%)",
  },
  searchInput: {
    width: "100%",
    padding: "14px 16px 14px 48px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#e4e6f0",
    fontSize: "0.95rem",
    outline: "none",
  },
  card: {
    background: "linear-gradient(135deg, rgba(22, 27, 74, 0.7), rgba(17, 22, 64, 0.5))",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "24px",
    backdropFilter: "blur(10px)",
  },
  cardTitle: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "1.1rem",
    fontWeight: 600,
    color: "#e4e6f0",
    marginBottom: "20px",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px",
    alignItems: "center",
  },
  input: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#e4e6f0",
    fontSize: "0.9rem",
    outline: "none",
  },
  select: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.03)",
    color: "#e4e6f0",
    fontSize: "0.9rem",
    outline: "none",
    cursor: "pointer",
  },
  tableWrap: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  badge: {
    padding: "4px 10px",
    borderRadius: "20px",
    background: "rgba(232, 114, 42, 0.1)",
    color: "#e8722a",
    fontSize: "0.8rem",
    fontWeight: 500,
  },
  actionBtns: {
    display: "flex",
    gap: "8px",
  },
  actionBtn: {
    padding: "8px",
    borderRadius: "8px",
    border: "none",
    background: "rgba(255,255,255,0.05)",
    color: "#8b90b5",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  deleteBtn: {
    background: "rgba(239, 68, 68, 0.1)",
    color: "#ef4444",
  },
  ordersBtn: {
    padding: "6px 12px",
    borderRadius: "8px",
    border: "none",
    background: "rgba(232, 114, 42, 0.1)",
    color: "#e8722a",
    fontSize: "0.8rem",
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  orderItem: {
    padding: "12px 16px",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.03)",
    color: "#e4e6f0",
    fontSize: "0.9rem",
  },
  statusSelect: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(255,255,255,0.05)",
    color: "#e4e6f0",
    fontSize: "0.85rem",
    cursor: "pointer",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    color: "#8b90b5",
    fontSize: "0.85rem",
    fontWeight: 500,
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "linear-gradient(135deg, rgba(22, 27, 74, 0.95), rgba(17, 22, 64, 0.9))",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "20px",
    padding: "24px",
    width: "90%",
    maxWidth: "400px",
  },
  modalHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  modalTitle: {
    fontSize: "1.2rem",
    fontWeight: 600,
    color: "#e4e6f0",
  },
  closeBtn: {
    background: "none",
    border: "none",
    color: "#8b90b5",
    cursor: "pointer",
    padding: "4px",
  },
  modalBody: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
};

export default AdminDashboard;