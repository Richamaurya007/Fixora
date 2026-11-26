"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TechnicianDashboard() {
  const router = useRouter();

  const [available, setAvailable] = useState(true);
  const [jobs, setJobs] = useState([]);

  // LOAD CUSTOMER BOOKINGS
  useEffect(() => {
    const loadJobs = () => {
      try {
        const savedBookings = JSON.parse(
          localStorage.getItem("bookings") || "[]"
        );

        setJobs(
          Array.isArray(savedBookings) ? savedBookings : []
        );
      } catch (error) {
        console.error("Error loading bookings:", error);
        setJobs([]);
      }
    };

    loadJobs();

    window.addEventListener("focus", loadJobs);
    window.addEventListener("storage", loadJobs);

    return () => {
      window.removeEventListener("focus", loadJobs);
      window.removeEventListener("storage", loadJobs);
    };
  }, []);

 // UPDATE BOOKING STATUS
const updateStatus = (id, newStatus) => {
  try {
    const savedBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    const updatedBookings = savedBookings.map((booking) =>
      booking.id === id
        ? {
            ...booking,
            status: newStatus,
            updatedAt: new Date().toISOString(),
          }
        : booking
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    setJobs(updatedBookings);

    window.dispatchEvent(new Event("bookingsUpdated"));

    alert(`Booking successfully updated to ${newStatus}`);

  } catch (error) {
    console.error("Status update error:", error);
    alert("Unable to update booking status.");
  }
};
  // DASHBOARD STATISTICS
  const newRequests = jobs.filter(
    (job) => job.status?.toLowerCase() === "pending"
  ).length;

  const pendingJobs = jobs.filter(
    (job) =>
      ["accepted", "confirmed", "in progress"].includes(
        job.status?.toLowerCase()
      )
  ).length;

  const completedJobs = jobs.filter(
    (job) => job.status?.toLowerCase() === "completed"
  ).length;

  const totalJobs = jobs.length;

  // STATUS COLORS
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "#f59e0b";

      case "accepted":
      case "confirmed":
        return "#2563eb";

      case "in progress":
        return "#7c3aed";

      case "completed":
        return "#16a34a";

      case "rejected":
      case "cancelled":
        return "#dc2626";

      default:
        return "#64748b";
    }
  };

  return (
    <main style={styles.main}>

      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>
            Fixora 🔧
          </h1>

          <p>Technician Dashboard</p>
        </div>

        <button
          onClick={() => router.push("/")}
          style={styles.homeButton}
        >
          Back to Home
        </button>
      </header>

      {/* WELCOME SECTION */}
      <section style={styles.hero}>

        <div>
          <h1>Welcome, Technician! 🔧</h1>

          <p>
            Manage your repair jobs and customer requests.
          </p>
        </div>

        <button
          onClick={() => setAvailable(!available)}
          style={{
            ...styles.availabilityButton,
            background: available ? "#dcfce7" : "#fee2e2",
            color: available ? "#15803d" : "#dc2626",
          }}
        >
          {available
            ? "🟢 Available for Jobs"
            : "🔴 Currently Unavailable"}
        </button>

      </section>

      {/* WORK OVERVIEW */}
      <h2 style={styles.heading}>
        Work Overview
      </h2>

      <div style={styles.statsGrid}>

        <StatCard
          title="New Requests"
          value={newRequests}
          icon="📩"
        />

        <StatCard
          title="Active Jobs"
          value={pendingJobs}
          icon="🔧"
        />

        <StatCard
          title="Completed Jobs"
          value={completedJobs}
          icon="✅"
        />

        <StatCard
          title="Total Jobs"
          value={totalJobs}
          icon="📋"
        />

      </div>

      {/* REPAIR REQUESTS */}
      <h2 style={styles.heading}>
        Customer Repair Requests
      </h2>

      {jobs.length === 0 ? (

        <div style={styles.emptyBox}>
          <h2>📭 No Repair Requests Yet</h2>

          <p>
            New customer bookings will appear here automatically.
          </p>
        </div>

      ) : (

        <div style={styles.jobGrid}>

          {jobs.map((job) => (

            <div key={job.id} style={styles.jobCard}>

              <div style={styles.cardHeader}>

                <h2>{job.service}</h2>

                <span
                  style={{
                    ...styles.status,
                    background:
                      getStatusColor(job.status) + "20",
                    color: getStatusColor(job.status),
                  }}
                >
                  {job.status}
                </span>

              </div>

              <hr />

              <p>
                <strong>Booking ID:</strong> {job.id}
              </p>

              <p>
                <strong>Customer:</strong> {job.name}
              </p>

              <p>
                <strong>Phone:</strong> {job.phone}
              </p>

              <p>
                <strong>Address:</strong> {job.address}
              </p>

              <p>
                <strong>City:</strong> {job.city}
              </p>

              <p>
                <strong>Date:</strong> {job.date}
              </p>

              <p>
                <strong>Time:</strong> {job.time}
              </p>

              <div style={styles.problemBox}>
                <strong>Customer Problem:</strong>

                <p>{job.problem}</p>
              </div>

              {/* ACTION BUTTONS */}

              {job.status?.toLowerCase() === "pending" && (

                <div style={styles.buttonGroup}>

                  <button
                    style={styles.acceptButton}
                    disabled={!available}
                    onClick={() =>
                      updateStatus(job.id, "Accepted")
                    }
                  >
                    ✓ Accept Booking
                  </button>

                  <button
                    style={styles.rejectButton}
                    onClick={() =>
                      updateStatus(job.id, "Rejected")
                    }
                  >
                    ✕ Reject
                  </button>

                </div>

              )}

              {job.status?.toLowerCase() === "accepted" && (

                <button
                  style={styles.startButton}
                  onClick={() =>
                    updateStatus(job.id, "In Progress")
                  }
                >
                  🔧 Start Repair
                </button>

              )}

              {job.status?.toLowerCase() === "in progress" && (

                <button
                  style={styles.completeButton}
                  onClick={() =>
                    updateStatus(job.id, "Completed")
                  }
                >
                  ✓ Mark as Completed
                </button>

              )}

              {["completed", "rejected", "cancelled"].includes(
                job.status?.toLowerCase()
              ) && (

                <p style={{
                  color: getStatusColor(job.status),
                  fontWeight: "bold",
                }}>
                  {job.status === "Completed"
                    ? "✓ Job successfully completed"
                    : `Booking ${job.status}`}
                </p>

              )}

            </div>

          ))}

        </div>

      )}

    </main>
  );
}


// STATISTICS CARD

function StatCard({ title, value, icon }) {
  return (
    <div style={styles.statCard}>

      <div style={{ fontSize: "30px" }}>
        {icon}
      </div>

      <h3>{title}</h3>

      <h1 style={styles.statNumber}>
        {value}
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
  },

  logo: {
    color: "#2563eb",
    fontSize: "30px",
    margin: 0,
  },

  homeButton: {
    padding: "12px 20px",
    background: "white",
    color: "#2563eb",
    border: "1px solid #2563eb",
    borderRadius: "8px",
    cursor: "pointer",
  },

  hero: {
    background: "linear-gradient(120deg, #2563eb, #1d4ed8)",
    color: "white",
    padding: "35px",
    borderRadius: "16px",
    marginTop: "30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
  },

  availabilityButton: {
    padding: "13px 20px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  heading: {
    marginTop: "35px",
    marginBottom: "20px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
  },

  statCard: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
  },

  statNumber: {
    color: "#2563eb",
    fontSize: "32px",
  },

  jobGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },

  jobCard: {
    background: "white",
    padding: "23px",
    borderRadius: "14px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },

  status: {
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },

  problemBox: {
    background: "#f1f5f9",
    padding: "12px",
    borderRadius: "8px",
    marginTop: "15px",
    marginBottom: "15px",
  },

  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
    flexWrap: "wrap",
  },

  acceptButton: {
    flex: 1,
    padding: "12px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

   rejectButton: {
    padding: "12px 18px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  startButton: {
    width: "100%",
    padding: "13px",
    background: "#7c3aed",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "15px",
    fontWeight: "bold",
  },

  completeButton: {
    width: "100%",
    padding: "13px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "15px",
    fontWeight: "bold",
  },

  emptyBox: {
    background: "white",
    padding: "45px",
    textAlign: "center",
    borderRadius: "14px",
    color: "#64748b",
  },

};