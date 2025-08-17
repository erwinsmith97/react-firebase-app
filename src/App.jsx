// src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "/src/firebase.js";

import Home from "./components/Home";
import Profile from "./components/Profile";
import AddPost from "./components/AddPost";
import SignIn from "./components/SignIn";
import WelcomeScreen from "./components/WelcomeScreen";
import BottomTabBar from "./components/BottomTabBar";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  return (
    <Router>
      {user ? (
        <>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddPost />} />
            <Route path="/profile" element={<Profile user={user} />} />
          </Routes>
          <BottomTabBar />
        </>
      ) : (
        <>
          <WelcomeScreen />
          <Routes>
            <Route path="/signin" element={<SignIn />} />
          </Routes>
        </>
      )}
    </Router>
  );
};

export default App;
