import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./ProfilePage.css";
export default function ProfilePage(){return <><Navbar/><main className="simplePage"><h1>Your account</h1><p>Sign in to view and manage your personal details, saved stays and reservations.</p><div className="simpleActions"><Link to="/login">Log in</Link><Link to="/register">Create account</Link></div><section className="profileTiles"><article><h2>Personal details</h2><p>Manage your name and contact information.</p></article><article><h2>Bookings</h2><p>View upcoming and previous reservations.</p></article><article><h2>Saved properties</h2><p>Keep your favourite places together.</p></article></section></main><Footer/></>}
