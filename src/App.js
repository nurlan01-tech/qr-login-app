import React, { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import QRGenerator from './components/QRGenerator';

function App() {
  const [showSignup, setShowSignup] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const toggleSignup = () => {
    setShowSignup(!showSignup);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>QR Login System</h1>

      {!isLoggedIn ? (
        showSignup ? (
          <Signup onBackToLogin={toggleSignup} />
        ) : (
          <div>
            <Login onLoginSuccess={handleLoginSuccess} />
            <p style={styles.text}>
              Don't have an account?{' '}
              <span style={styles.link} onClick={toggleSignup}>
                Sign Up
              </span>
            </p>
          </div>
        )
      ) : (
        <QRGenerator />
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '40px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh',
  },
  title: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '30px',
  },
  text: {
    marginTop: '20px',
    fontSize: '14px',
    color: '#555',
  },
  link: {
    color: '#007bff',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
};

export default App;
