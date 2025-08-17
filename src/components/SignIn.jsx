import React from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase.js";



export default function SignIn() {
  const signInGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  return (
    <div style={{ padding: 16 }}>
      <h1>Sign In</h1>
      <button onClick={signInGoogle}>Sign in with Google</button>
    </div>
  );
}
