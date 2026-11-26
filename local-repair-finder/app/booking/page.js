"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Booking() {
  const router = useRouter();

  const services = [
    "AC Repair",
    "Laptop Repair",
    "Mobile Repair",
    "Washing Machine",
    "Refrigerator",
    "Electrician",
    "Plumber",
    "RO Repair",
  ];

  const [service, setService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    problem: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setService(params.get("service") || "");
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!service) {
      alert("Please select a repair service.");
      return;
    }

    const booking = {
      id: "LRF-" + Date.now(),
      service,
      ...form,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const oldBookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      if (!Array.isArray(oldBookings)) {
        throw new Error("Invalid booking data");
      }

      oldBookings.push(booking);

      localStorage.setItem(
        "bookings",
        JSON.stringify(oldBookings)
      );

      setSubmitted(true);
    } catch (error) {
      alert("Unable to save booking. Please try again.");
      console.error(error);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "13px",
    margin: "8px 0 18px",
    border: "1px solid #dce2ea",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "15px",
  };

  if (submitted) {
    return (
      <main style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f4f7fc",
        fontFamily: "Arial",
        padding: "20px",
      }}>
        <div style={{
          background: "white",
          padding: "40px",
          borderRadius: "16px",
          textAlign: "center",
          maxWidth: "450px",
        }}>
          <div style={{ fontSize: "55px" }}>✅</div>

          <h1 style={{ color: "#16a34a" }}>
            Booking Successful!
          </h1>

          <p>Your repair request has been submitted.</p>

          <p style={{ color: "#2563eb" }}>
            Service: {service}
          </p>

          <p>Status: Pending</p>

          <button
            onClick={() => router.push("/dashboard")}
            style={{
              background: "#2563eb",
              color: "white",
              padding: "13px 25px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "15px",
            }}
          >
            Go to Dashboard
          </button>
        </div>
      </main>
    );
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f4f7fc",
      padding: "40px 20px",
      fontFamily: "Arial, sans-serif",
    }}>

      <div style={{
        maxWidth: "650px",
        margin: "auto",
        background: "white",
        padding: "35px",
        borderRadius: "16px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.05)",
      }}>

        <h1 style={{ color: "#2563eb" }}>
          Book a Repair Service 🔧
        </h1>

        <p style={{ color: "#64748b" }}>
          Fill in your details to find a local technician.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Repair Service</label>

          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Select a service</option>

            {services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label>Customer Name</label>

          <input
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Mobile Number</label>

          <input
            name="phone"
            type="tel"
            maxLength="10"
            placeholder="Enter 10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Full Address</label>

          <input
            name="address"
            placeholder="House number, street, area"
            value={form.address}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>City</label>

          <input
            name="city"
            placeholder="Enter your city"
            value={form.city}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Describe Your Problem</label>

          <textarea
            name="problem"
            placeholder="Describe your repair problem..."
            value={form.problem}
            onChange={handleChange}
            required
            style={{
              ...inputStyle,
              height: "110px",
              resize: "vertical",
            }}
          />

          <label>Preferred Date</label>

          <input
            type="date"
            name="date"
            value={form.date}
            min={new Date().toLocaleDateString("en-CA")}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label>Preferred Time</label>

          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "15px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "15px",
            }}
          >
            Confirm Booking →
          </button>

        </form>
      </div>
    </main>
  );
}