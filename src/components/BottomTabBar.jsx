
import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function BottomTabBar() {
  const location = useLocation();
  
  const tabStyle = {
    flex: 1,
    textAlign: 'center',
    padding: '12px',
    textDecoration: 'none',
    color: '#666',
    borderTop: '2px solid transparent'
  };
  
  const activeTabStyle = {
    ...tabStyle,
    color: '#007bff',
    borderTopColor: '#007bff'
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'white',
      borderTop: '1px solid #ddd',
      display: 'flex',
      zIndex: 1000
    }}>
      <Link 
        to="/" 
        style={location.pathname === '/' ? activeTabStyle : tabStyle}
      >
        Home
      </Link>
      <Link 
        to="/add" 
        style={location.pathname === '/add' ? activeTabStyle : tabStyle}
      >
        Add Post
      </Link>
      <Link 
        to="/profile" 
        style={location.pathname === '/profile' ? activeTabStyle : tabStyle}
      >
        Profile
      </Link>
    </div>
  );
}
