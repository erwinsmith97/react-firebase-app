import React from "react";
export default function Home() {
  return <h1>Home</h1>;
}
import { auth } from "../firebase.js";

import React from "react";

export default function Home() {
  return (
    <div style={{ padding: 16, paddingBottom: 80 }}>
      <h1>Home</h1>
      <p>Welcome to your app! This is the home page.</p>
    </div>
  );
}
