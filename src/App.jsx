import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import Account from './pages/Account';
import DeliveryAgentDashboard from './pages/DeliveryAgentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MyOrders from "./pages/MyOrders";
import Orders from "./pages/Orders";
import TrackOrder from "./pages/TrackOrder";

import ProtectedRoute from './components/ProtectedRoute';
import AddVehicle from "./pages/AddVehicle";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>

        {/* 🌍 Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* 👤 Account */}
        <Route
          path="/account"
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN", "DELIVERY"]}>
              <Account />
            </ProtectedRoute>
          }
        />
        

        {/* 📦 Create Order */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER"]}>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* 📄 My Orders */}
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER"]}>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        {/* 🔥 Track Order (المهم) */}
        <Route
          path="/track/:orderId"
          element={
            <ProtectedRoute allowedRoles={["CUSTOMER"]}>
              <TrackOrder />
            </ProtectedRoute>
          }
        />

        {/* 🚚 Delivery */}
        <Route
          path="/agent-dashboard"
          element={
            <ProtectedRoute allowedRoles={["DELIVERY"]}>
              <DeliveryAgentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/add-vehicle"
  element={
    <ProtectedRoute allowedRoles={["DELIVERY"]}>
      <AddVehicle />
    </ProtectedRoute>
  }
/>

        {/* 🛠 Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        

        {/* ❌ fallback */}
        <Route path="*" element={<Home />} />

      </Routes>

    </Router>
  );
}

export default App;