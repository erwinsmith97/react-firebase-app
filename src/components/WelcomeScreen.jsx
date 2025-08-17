import React from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase.js";


export default function WelcomeScreen() {
  return (
    <div style={{ padding: 16 }}>
      <h1>Welcome</h1>
      <p>Please <Link to="/signin">sign in</Link> to continue.</p>
    </div>
  );
}
