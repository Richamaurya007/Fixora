"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {

  const [role, setRole] = useState("customer");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    location: "",
    skills: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleRegister(e) {
    e.preventDefault();

    alert(
      `${role} registration interface is working! Database connection will be added later.`
    );
  }

  return (
    <div className="auth-page">

      <div className="auth-card register-card">

        <Link href="/" className="auth-logo">
          🔧 Local<span>Repair</span>Finder
        </Link>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join our local repair service community.
        </p>

        <div className="role-selector">

          <button
            type="button"
            className={role === "customer" ? "active-role" : ""}
            onClick={() => setRole("customer")}
          >
            👤 Customer
          </button>

          <button
            type="button"
            className={role === "technician" ? "active-role" : ""}
            onClick={() => setRole("technician")}
          >
            🛠️ Technician
          </button>

        </div>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>

          <input
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter mobile number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Location</label>

          <input
            name="location"
            placeholder="Enter your city or PIN code"
            value={form.location}
            onChange={handleChange}
            required
          />

          {role === "technician" && (
            <>
              <label>Repair Skills</label>

              <input
                name="skills"
                placeholder="e.g. AC repair, plumbing"
                value={form.skills}
                onChange={handleChange}
                required
              />
            </>
          )}

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            required
          />

          <button className="auth-submit" type="submit">
            Register as {role === "customer" ? "Customer" : "Technician"}
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link href="/login">Login</Link>
        </p>

        <Link href="/" className="back-home">
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}