import React from "react";
import { Link, useLocation } from "react-router-dom";
import { auth } from "../firebase.js";


const Tab = ({ to, label }) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  return (
    <Link
      to={to}
      style={{
        padding: "10px 16px",
        textDecoration: "none",
        borderBottom: active ? "2px solid currentColor" : "2px solid transparent",
      }}
    >
      {label}
    </Link>
  );
};

export default function BottomTabBar() {
  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        gap: 16,
        justifyContent: "center",
        padding: 12,
        borderTop: "1px solid #eee",
        background: "#fff",
      }}
    >
      <Tab to="/" label="Home" />
      <Tab to="/add" label="Add" />
      <Tab to="/profile" label="Profile" />
    </nav>
  );
}
