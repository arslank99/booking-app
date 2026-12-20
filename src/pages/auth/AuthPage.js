import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./AuthPage.css";

export default function AuthPage({ mode = "login" }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    setMessage("Frontend demo only: connect an authentication API to enable real accounts.");
  };
  return <><Navbar /><main className="authPage"><form className="authCard" onSubmit={submit}>
    <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
    <p>{isRegister ? "Sign up to manage your stays and bookings." : "Log in to continue to your account."}</p>
    {isRegister && <label>Full name<input name="name" value={form.name} onChange={update} required placeholder="Your name" /></label>}
    <label>Email address<input name="email" type="email" value={form.email} onChange={update} required placeholder="name@example.com" /></label>
    <label>Password<input name="password" type="password" value={form.password} onChange={update} required minLength="6" placeholder="At least 6 characters" /></label>
    <button className="authSubmit" type="submit">{isRegister ? "Create account" : "Log in"}</button>
    {message && <p className="authMessage" role="status">{message}</p>}
    <p className="authSwitch">{isRegister ? "Already have an account?" : "New to Booking App?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link></p>
    <button type="button" className="authBack" onClick={() => navigate(-1)}>Go back</button>
  </form></main><Footer /></>;
}
