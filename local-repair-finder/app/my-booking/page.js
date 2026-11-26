"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MyBookings() {
  const router = useRouter();

  const [bookings, setBookings] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // LOAD BOOKINGS
  useEffect(() => {

    const loadBookings = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("bookings") || "[]"
        );

        setBookings(
          Array.isArray(saved) ? saved : []
        );

      } catch (error) {
        console.error("Error loading bookings:", error);
        setBookings([]);
      }

      setLoaded(true);
    };

    loadBookings();

    // AUTOMATIC UPDATE LISTENERS
    window.addEventListener("focus", loadBookings);
    window.addEventListener("storage", loadBookings);
    window.addEventListener("bookingsUpdated", loadBookings);

    return () => {
      window.removeEventListener("focus", loadBookings);
      window.removeEventListener("storage", loadBookings);
      window.removeEventListener("bookingsUpdated", loadBookings);
    };

  }, []);

  // CANCEL BOOKING
  const cancelBooking = (id) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {

      const saved = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      const updated = saved.map((booking) =>
        booking.id === id
          ? {
              ...booking,
              status: "Cancelled",
              updatedAt: new Date().toISOString(),
            }
          : booking
      );

      localStorage.setItem(
        "bookings",
        JSON.stringify(updated)
      );

      setBookings(updated);

      window.dispatchEvent(
        new Event("bookingsUpdated")
      );

      alert("Booking cancelled successfully!");

    } catch (error) {
      console.error(error);
      alert("Unable to cancel booking.");
    }
  };

  // STATUS COLORS
  const getStatusColor = (status) => {

    switch (status?.toLowerCase()) {

      case "pending":
        return "#d97706";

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

  // LOADING
  if (!loaded) {
    return <p>Loading bookings...</p>;
  }

  return (

    <main style={styles.main}>

      <div style={styles.container}>

        {/* HEADER */}

        <h1 style={styles.title}>
          My Bookings 📋
        </h1>

        <p style={styles.subtitle}>
          Manage and track your repair service requests.
        </p>

        {/* BOOKING CARDS */}

        <div style={styles.bookingGrid}>

          {bookings.length === 0 ? (

            <div style={styles.emptyBox}>

              <div style={{ fontSize: "50px" }}>
                📭
              </div>

              <h2>No Bookings Yet</h2>

              <p>
                You haven't booked any repair services.
              </p>

              <button
                onClick={() => router.push("/booking")}
                style={styles.primaryButton}
              >
                Book a Service
              </button>

            </div>

          ) : (

            bookings.map((booking) => (

              <div key={booking.id} style={styles.card}>

                {/* SERVICE AND STATUS */}

                <div style={styles.cardHeader}>

                  <h2 style={styles.serviceTitle}>
                    {booking.service}
                  </h2>

                  <span style={{
                    ...styles.statusBadge,
                    background:
                      getStatusColor(booking.status) + "20",
                    color: getStatusColor(booking.status),
                  }}>
                    {booking.status || "Pending"}
                  </span>

                </div>

                <hr style={styles.divider} />

                {/* BOOKING DETAILS */}

                <p>
                  <strong>Booking ID:</strong> {booking.id}
                </p>

                <p>
                  <strong>Name:</strong> {booking.name}
                </p>

                <p>
                  <strong>Phone:</strong> {booking.phone}
                </p>

                <p>
                  <strong>Address:</strong> {booking.address}
                </p>

                <p>
                  <strong>City:</strong> {booking.city}
                </p>

                <p>
                  <strong>Date:</strong> {booking.date}
                </p>

                <p>
                  <strong>Time:</strong> {booking.time}
                </p>

                <p>
                  <strong>Problem:</strong> {booking.problem}
                </p>

                {/* STATUS MESSAGE */}

                <div style={{
                  ...styles.statusMessage,
                  borderLeft:
                    "4px solid " + getStatusColor(booking.status),
                }}>

                  <strong>
                    Booking Status: {booking.status || "Pending"}
                  </strong>

                  <p style={{ marginBottom: 0 }}>
                    {booking.status?.toLowerCase() === "pending" &&
                      "Your booking is waiting for technician approval."}

                    {["accepted", "confirmed"].includes(
                      booking.status?.toLowerCase()
                    ) &&
                      "Your booking has been accepted by the technician."}

                    {booking.status?.toLowerCase() === "in progress" &&
                      "The technician is currently working on your repair."}

                    {booking.status?.toLowerCase() === "completed" &&
                      "Your repair service has been completed successfully."}

                    {booking.status?.toLowerCase() === "rejected" &&
                      "Unfortunately, your booking was rejected."}

                    {booking.status?.toLowerCase() === "cancelled" &&
                      "This booking has been cancelled."}
                  </p>

                </div>

                {/* CANCEL BUTTON */}

                {!["cancelled", "completed", "rejected"].includes(
                  booking.status?.toLowerCase()
                ) && (

                  <button
                    onClick={() => cancelBooking(booking.id)}
                    style={styles.cancelButton}
                  >
                    ✕ Cancel Booking
                  </button>

                )}

              </div>

            ))

          )}

        </div>

        {/* BACK BUTTON */}

        <button
          onClick={() => router.push("/dashboard")}
          style={styles.backButton}
        >
          ← Back to Dashboard
        </button>

      </div>

    </main>
  );
}


// STYLES

const styles = {

  main: {
    minHeight: "100vh",
    background: "#f4f7fc",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  container: {
    maxWidth: "1100px",
    margin: "auto",
  },

  title: {
    color: "#2563eb",
    fontSize: "32px",
    marginBottom: "5px",
  },

  subtitle: {
    color: "#64748b",
    marginBottom: "30px",
  },

  bookingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    overflowWrap: "anywhere",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },

  serviceTitle: {
    color: "#2563eb",
    fontSize: "22px",
  },

  statusBadge: {
    padding: "8px 13px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "bold",
  },

  divider: {
    border: "none",
    borderTop: "1px solid #e2e8f0",
    margin: "15px 0",
  },

  statusMessage: {
    background: "#f8fafc",
    padding: "15px",
    marginTop: "20px",
    borderRadius: "8px",
    lineHeight: "1.6",
  },

  cancelButton: {
    width: "100%",
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "13px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "18px",
  },

  emptyBox: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    textAlign: "center",
    gridColumn: "1 / -1",
  },

  primaryButton: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  backButton: {
    background: "#1e293b",
    color: "white",
    border: "none",
    padding: "13px 22px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "30px",
  },

};