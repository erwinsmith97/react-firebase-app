import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.js";

export default function Profile({ user }) {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const handleLogout = async () => {
    try {
      setLoading(true);
      setError(null);
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h1>Profile</h1>
      {user ? (
        <>
          <p>Display name: {user.displayName || "—"}</p>
          <p>Email: {user.email || "—"}</p>
          {error && (
            <div style={{ color: 'red', marginBottom: 16 }}>
              Error: {error}
            </div>
          )}
          <button 
            onClick={handleLogout} 
            disabled={loading}
            style={{
              padding: '10px 16px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '16px'
            }}
          >
            {loading ? 'Logging out...' : 'Logout'}
          </button>
        </>
      ) : (
        <p>No user</p>
      )}
    </div>
  );
}
  );
}
