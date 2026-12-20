import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import "./NotFound.css";
export default function NotFound(){return <><Navbar/><main className="notFound"><strong>404</strong><h1>Page not found</h1><p>The page you're looking for doesn't exist or may have moved.</p><Link to="/">Return to home</Link></main><Footer/></>}
