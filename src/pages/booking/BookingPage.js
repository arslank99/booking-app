import React from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./BookingPage.css";
export default function BookingPage(){const {id}=useParams();return <><Navbar/><main className="bookingPage"><h1>Complete your reservation</h1><p>Property reference: <strong>{id}</strong></p><p>This is the booking flow placeholder. Connect your availability, guest details, pricing and payment APIs to accept real reservations.</p><Link to={`/hotel/${id}`}>Back to property</Link></main><Footer/></>}
