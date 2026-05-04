import { useState } from "react";

function AddVehicle() {

  const [form, setForm] = useState({
    type: "",
    plate: "",
    capacity: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addVehicle = async () => {

    console.log("CLICKED 🔥");

    const staffId = localStorage.getItem("staffId");
    console.log("staffId =", staffId);

    // ❌ مش لوجين
    if (!staffId) {
      alert("You are not logged in ❌");
      return;
    }

    // ❌ validation
    if (!form.type || !form.plate || !form.capacity) {
      alert("Fill all fields ❌");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8080/onlinedelivery/delivery/add-vehicle", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          type: form.type,
          plate: form.plate,
          capacity: form.capacity,
          staffId
        })
      });

      const text = await res.text();

      console.log("SERVER RESPONSE:", text);

      alert(text);

      // ✅ reset form
      setForm({
        type: "",
        plate: "",
        capacity: ""
      });

    } catch (err) {
      console.error("ERROR:", err);
      alert("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "100px 20px", color: "#fff" }}>

      <h2>Add Vehicle</h2>

      <input
        placeholder="Type (BIKE / CAR)"
        name="type"
        value={form.type}
        onChange={handleChange}
      />

      <input
        placeholder="Plate Number"
        name="plate"
        value={form.plate}
        onChange={handleChange}
      />

      <input
        placeholder="Capacity"
        name="capacity"
        value={form.capacity}
        onChange={handleChange}
      />

      <button onClick={addVehicle} disabled={loading}>
        {loading ? "Adding..." : "Add Vehicle"}
      </button>

    </div>
  );
}

export default AddVehicle;