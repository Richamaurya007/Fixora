"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function CustomerDashboard() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [bookings, setBookings] = useState([]);

  const services = [
    { icon: "❄️", name: "AC Repair", desc: "Cooling and AC maintenance" },
    { icon: "💻", name: "Laptop Repair", desc: "Laptop and computer problems" },
    { icon: "📱", name: "Mobile Repair", desc: "Mobile screen and hardware repair" },
    { icon: "🫧", name: "Washing Machine", desc: "Washing machine services" },
    { icon: "🧊", name: "Refrigerator", desc: "Fridge repair and maintenance" },
    { icon: "⚡", name: "Electrician", desc: "Electrical repair services" },
    { icon: "🔧", name: "Plumber", desc: "Pipe and water solutions" },
    { icon: "💧", name: "RO Repair", desc: "Water purifier services" },
  ];

  // Load bookings and refresh dashboard data
  useEffect(() => {
    const loadBookings = () => {
      try {
        const savedBookings = JSON.parse(
          localStorage.getItem("bookings") || "[]"
        );

        setBookings(
          Array.isArray(savedBookings) ? savedBookings : []
        );
      } catch (error) {
        console.error("Error loading bookings:", error);
        setBookings([]);
      }
    };

    loadBookings();

    // Refresh when customer returns to dashboard
    window.addEventListener("focus", loadBookings);

    // Refresh when localStorage changes in another tab
    window.addEventListener("storage", loadBookings);

    return () => {
      window.removeEventListener("focus", loadBookings);
      window.removeEventListener("storage", loadBookings);
    };
  }, []);

  // Dashboard statistics
  const totalBookings = bookings.length;

  const completedRepairs = bookings.filter(
    (booking) =>
      booking.status?.toLowerCase() === "completed"
  ).length;

  const activeRepairs = bookings.filter(
    (booking) =>
      ["pending", "confirmed", "accepted", "in progress"].includes(
        booking.status?.toLowerCase()
      )
  ).length;

  // Search services
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  // Open booking page
  const openBooking = (service) => {
    router.push(
      `/booking?service=${encodeURIComponent(service)}`
    );
  };

  return (
    <main style={styles.main}>

      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>Fixora</h1>
          <p style={styles.subtitle}>Customer Dashboard</p>
        </div>

        <div style={styles.headerButtons}>

          <button
            style={styles.bookingHistoryButton}
            onClick={() => router.push("/my-booking")}
          >
            📋 My Bookings
          </button>

          <button
            style={styles.homeButton}
            onClick={() => router.push("/")}
          >
            Back to Home
          </button>

        </div>
      </header>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div>
          <h1>Welcome Back! 👋</h1>

          <p>
            Find trusted technicians for your home and
            electronic repairs.
          </p>

          <button
            style={styles.heroButton}
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Find a Technician →
          </button>
        </div>
      </section>

      {/* DASHBOARD OVERVIEW */}
      <section>
        <h2 style={styles.heading}>Dashboard Overview</h2>

        <div style={styles.statsGrid}>

          <StatCard
            title="Total Bookings"
            number={totalBookings}
            icon="📋"
          />

          <StatCard
            title="Active Repairs"
            number={activeRepairs}
            icon="🔧"
          />

          <StatCard
            title="Completed Repairs"
            number={completedRepairs}
            icon="✅"
          />

        </div>
      </section>

      {/* REPAIR SERVICES */}
      <section id="services">

        <h2 style={styles.heading}>
          Popular Repair Services
        </h2>

        <input
          type="text"
          placeholder="Search AC, Laptop, Mobile..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        <div style={styles.serviceGrid}>

          {filteredServices.map((service) => (

            <div
              key={service.name}
              style={styles.serviceCard}
            >

              <div style={styles.serviceIcon}>
                {service.icon}
              </div>

              <h3>{service.name}</h3>

              <p style={styles.description}>
                {service.desc}
              </p>

              <button
                style={styles.bookButton}
                onClick={() => openBooking(service.name)}
              >
                Book Service →
              </button>

            </div>

          ))}

        </div>

        {filteredServices.length === 0 && (
          <p>No matching services found.</p>
        )}

      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>© 2026 Fixora. All rights reserved.</p>
      </footer>

    </main>
  );
}


// STATISTICS CARD
function StatCard({ title, number, icon }) {
  return (
    <div style={styles.statCard}>

      <div style={{ fontSize: "30px" }}>
        {icon}
      </div>

      <h3>{title}</h3>

      <h1 style={styles.statNumber}>
        {number}
      </h1>

    </div>
  );
}


// STYLING
const styles = {

  main: {
    minHeight: "100vh",
    background: "#f4f7fc",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "30px",
  },

  logo: {
    color: "#2563eb",
    margin: 0,
    fontSize: "30px",
  },

  subtitle: {
    margin: "5px 0",
    color: "#64748b",
  },

  headerButtons: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
  },

  homeButton: {
    padding: "11px 18px",
    background: "white",
    color: "#2563eb",
    border: "1px solid #2563eb",
    borderRadius: "8px",
    cursor: "pointer",
  },

  bookingHistoryButton: {
    padding: "11px 18px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  hero: {
    background: "linear-gradient(120deg, #2563eb, #1d4ed8)",
    color: "white",
    padding: "40px",
    borderRadius: "18px",
    marginBottom: "35px",
  },

  heroButton: {
    padding: "13px 22px",
    background: "white",
    color: "#2563eb",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "12px",
  },

  heading: {
    fontSize: "23px",
    marginBottom: "20px",
    marginTop: "30px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "18px",
    marginBottom: "35px",
  },

  statCard: {
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
  },

  statNumber: {
    color: "#2563eb",
    fontSize: "32px",
  },

  search: {
    width: "100%",
    maxWidth: "450px",
    padding: "14px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    marginBottom: "22px",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  serviceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "18px",
  },

  serviceCard: {
    background: "white",
    padding: "23px",
    borderRadius: "14px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
  },

  serviceIcon: {
    fontSize: "35px",
    marginBottom: "12px",
  },

  description: {
    color: "#64748b",
    minHeight: "40px",
  },

  bookButton: {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  footer: {
    textAlign: "center",
    marginTop: "50px",
    color: "#64748b",
  },

};