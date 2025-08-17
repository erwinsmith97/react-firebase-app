import React from "react";
import { auth } from "../firebase.js";

export default function Profile({ user }) {
  return (
    <div>
      <h1>Profile</h1>
      {user ? (
        <>
          <p>Display name: {user.displayName || "—"}</p>
          <p>Email: {user.email || "—"}</p>
        </>
      ) : (
        <p>No user</p>
      )}
    </div>
  );
}
