"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  // REPAIR SERVICES
  const services = [
    {
      icon: "❄️",
      name: "AC Repair",
      desc: "Cooling problems and AC maintenance.",
      price: "Starting from ₹299",
    },
    {
      icon: "💻",
      name: "Laptop Repair",
      desc: "Laptop and computer repair services.",
      price: "Starting from ₹199",
    },
    {
      icon: "📱",
      name: "Mobile Repair",
      desc: "Mobile screen and hardware repair.",
      price: "Starting from ₹149",
    },
    {
      icon: "🫧",
      name: "Washing Machine",
      desc: "Washing machine repair and servicing.",
      price: "Starting from ₹249",
    },
    {
      icon: "🧊",
      name: "Refrigerator",
      desc: "Fridge cooling and maintenance.",
      price: "Starting from ₹299",
    },
    {
      icon: "⚡",
      name: "Electrician",
      desc: "Electrical installation and repair.",
      price: "Starting from ₹199",
    },
    {
      icon: "🔧",
      name: "Plumber",
      desc: "Pipe leakage and water solutions.",
      price: "Starting from ₹199",
    },
    {
      icon: "💧",
      name: "RO Repair",
      desc: "Water purifier repair and servicing.",
      price: "Starting from ₹199",
    },
  ];

  // SEARCH SERVICES
  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );

  // BOOKING NAVIGATION
  const handleBooking = (service) => {
    router.push(
      `/booking?service=${encodeURIComponent(service)}`
    );
  };

  // SEARCH BUTTON
  const handleSearch = () => {
    if (!search.trim()) {
      document.getElementById("services")?.scrollIntoView({
        behavior: "smooth",
      });
      return;
    }

    document.getElementById("services")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main style={styles.main}>

      {/* NAVBAR */}

      <header style={styles.navbar}>
        <h1 style={styles.logo}>
          🔧 Fixora
        </h1>

        <nav style={styles.navLinks}>
          <a href="#home" style={styles.navLink}>Home</a>
          <a href="#services" style={styles.navLink}>Services</a>
          <a href="#how" style={styles.navLink}>How It Works</a>

          <button
            style={styles.navButton}
            onClick={() => router.push("/dashboard")}
          >
            Customer Dashboard
          </button>

          <button
            style={styles.navButton}
            onClick={() => router.push("/technician")}
          >
            Technician
          </button>
        </nav>
      </header>

      {/* HERO SECTION */}

      <section id="home" style={styles.hero}>
        <div style={styles.heroContent}>

          <span style={styles.badge}>
            🔧 Trusted Local Repair Services
          </span>

          <h1 style={styles.heroTitle}>
            Find the Right Technician
            <br />
            <span style={{ color: "#facc15" }}>
              Near You!
            </span>
          </h1>

          <p style={styles.heroDescription}>
            Get reliable and affordable repair services
            for your home and electronic devices.
            Book trusted technicians easily with Fixora.
          </p>

          <div style={styles.searchBox}>

            <input
              type="text"
              placeholder="Search AC, Laptop, Mobile..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.searchInput}
            />

            <input
              type="text"
              placeholder="Enter your city"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={styles.searchInput}
            />

            <button
              style={styles.searchButton}
              onClick={handleSearch}
            >
              🔍 Search
            </button>

          </div>

          <div style={styles.heroFeatures}>
            <span>✓ Easy Booking</span>
            <span>✓ Trusted Technicians</span>
            <span>✓ Affordable Services</span>
          </div>

        </div>
      </section>

      {/* SERVICES SECTION */}

      <section id="services" style={styles.section}>

        <div style={styles.sectionHeader}>
          <h2 style={styles.heading}>
            Our Popular Repair Services
          </h2>

          <p style={styles.subheading}>
            Choose a service and book your technician today.
          </p>
        </div>

        <div style={styles.serviceGrid}>

          {filteredServices.map((service) => (

            <div key={service.name} style={styles.serviceCard}>

              <div style={styles.serviceIcon}>
                {service.icon}
              </div>

              <h3>{service.name}</h3>

              <p style={styles.serviceDescription}>
                {service.desc}
              </p>

              <p style={styles.price}>
                {service.price}
              </p>

              <button
                style={styles.bookButton}
                onClick={() => handleBooking(service.name)}
              >
                Book Service →
              </button>

            </div>

          ))}

        </div>

        {filteredServices.length === 0 && (
          <div style={styles.emptySearch}>
            <h3>No Services Found</h3>
            <p>Try searching for another repair service.</p>
          </div>
        )}

      </section>

      {/* HOW IT WORKS */}

      <section id="how" style={styles.howSection}>

        <h2 style={styles.heading}>
          How Fixora Works
        </h2>

        <p style={styles.subheading}>
          Get your repair service in three simple steps.
        </p>

        <div style={styles.stepsGrid}>

          <div style={styles.stepCard}>
            <div style={styles.stepIcon}>🔍</div>
            <h3>1. Find a Service</h3>
            <p>
              Select the repair service you need.
            </p>
          </div>

          <div style={styles.stepCard}>
            <div style={styles.stepIcon}>📅</div>
            <h3>2. Book a Technician</h3>
            <p>
              Fill in your details and schedule your booking.
            </p>
          </div>

          <div style={styles.stepCard}>
            <div style={styles.stepIcon}>🔧</div>
            <h3>3. Get Your Repair</h3>
            <p>
              Track your booking and get your repair completed.
            </p>
          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section style={styles.whySection}>

        <h2 style={styles.heading}>
          Why Choose Fixora?
        </h2>

        <div style={styles.whyGrid}>

          <div style={styles.whyCard}>
            <h3>👨‍🔧 Skilled Technicians</h3>
            <p>
              Connect with technicians for different repair services.
            </p>
          </div>

          <div style={styles.whyCard}>
            <h3>⚡ Quick Booking</h3>
            <p>
              Book your required repair service in just a few steps.
            </p>
          </div>

          <div style={styles.whyCard}>
            <h3>💰 Affordable Services</h3>
            <p>
              Find convenient repair services at reasonable prices.
            </p>
          </div>

          <div style={styles.whyCard}>
            <h3>📋 Booking Tracking</h3>
            <p>
              Check your booking status through your dashboard.
            </p>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer style={styles.footer}>

        <h2>🔧 Fixora</h2>

        <p>
          Your Local Repair Service Finder.
        </p>

        <div style={styles.footerLinks}>

          <button
            onClick={() => router.push("/dashboard")}
            style={styles.footerButton}
          >
            Customer Dashboard
          </button>

          <button
            onClick={() => router.push("/my-booking")}
            style={styles.footerButton}
          >
            My Bookings
          </button>

          <button
            onClick={() => router.push("/technician")}
            style={styles.footerButton}
          >
            Technician Dashboard
          </button>

        </div>

        <p style={styles.copyright}>
          © 2026 Fixora. All Rights Reserved.
        </p>

      </footer>

    </main>
  );
}


// ==============================
// STYLING
// ==============================

const styles = {

  main: {
    background: "#f4f7fc",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    padding: "18px 5%",
    background: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    gap: "15px",
  },

  logo: {
    color: "#2563eb",
    fontSize: "28px",
    margin: 0,
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "18px",
  },

  navLink: {
    textDecoration: "none",
    color: "#334155",
    fontWeight: "bold",
  },

  navButton: {
    padding: "11px 16px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  hero: {
    background: "linear-gradient(120deg, #1e40af, #2563eb)",
    color: "white",
    padding: "75px 6%",
  },

  heroContent: {
    maxWidth: "1100px",
    margin: "auto",
  },

  badge: {
    background: "rgba(255,255,255,0.15)",
    padding: "10px 16px",
    borderRadius: "30px",
    display: "inline-block",
    marginBottom: "15px",
  },

  heroTitle: {
    fontSize: "clamp(32px, 5vw, 55px)",
    lineHeight: 1.2,
    margin: "15px 0",
  },

  heroDescription: {
    fontSize: "18px",
    lineHeight: 1.7,
    maxWidth: "650px",
    color: "#dbeafe",
  },

  searchBox: {
    background: "white",
    padding: "12px",
    borderRadius: "12px",
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "30px",
    maxWidth: "900px",
  },

  searchInput: {
    flex: "1 1 200px",
    minWidth: "0",
    padding: "14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#1e293b",
  },

  searchButton: {
    padding: "14px 22px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  heroFeatures: {
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    marginTop: "25px",
    fontSize: "14px",
  },

  section: {
    padding: "65px 5%",
  },

  sectionHeader: {
    textAlign: "center",
    marginBottom: "35px",
  },

  heading: {
    fontSize: "30px",
    textAlign: "center",
    color: "#1e293b",
  },

  subheading: {
    color: "#64748b",
    textAlign: "center",
    marginBottom: "30px",
  },

  serviceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "22px",
    maxWidth: "1250px",
    margin: "auto",
  },

  serviceCard: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },

  serviceIcon: {
    fontSize: "42px",
    marginBottom: "15px",
  },

  serviceDescription: {
    color: "#64748b",
    minHeight: "42px",
    lineHeight: 1.5,
  },

  price: {
    color: "#2563eb",
    fontWeight: "bold",
  },

  bookButton: {
    width: "100%",
    padding: "13px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "12px",
  },

  emptySearch: {
    textAlign: "center",
    padding: "40px",
  },

  howSection: {
    padding: "65px 5%",
    background: "white",
  },

  stepsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px",
    maxWidth: "1100px",
    margin: "auto",
  },

  stepCard: {
    textAlign: "center",
    padding: "30px",
    background: "#f4f7fc",
    borderRadius: "15px",
  },

  stepIcon: {
    fontSize: "45px",
  },

  whySection: {
    padding: "65px 5%",
  },

  whyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    maxWidth: "1100px",
    margin: "auto",
  },

  whyCard: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
  },

  footer: {
    background: "#172554",
    color: "white",
    padding: "40px 20px",
    textAlign: "center",
  },

  footerLinks: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "15px",
    margin: "25px 0",
  },

  footerButton: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "11px 16px",
    borderRadius: "7px",
    cursor: "pointer",
  },

  copyright: {
    borderTop: "1px solid #334155",
    paddingTop: "20px",
    marginTop: "25px",
    color: "#cbd5e1",
  },

};
