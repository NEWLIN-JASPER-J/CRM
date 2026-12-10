import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import CustomerList from "./components/CustomerList";
import CustomerRegistrationForm from "./components/CustomerRegistrationForm";
import CustomerDetails from "./components/CustomerDetails";
import AddInteractionForm from "./components/AddInteractionForm";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage"; 
import Analytics from "./components/Analytics";
import UserManagement from "./components/UserManagement";
import "./App.css";

function Home() {
  return (
    <div
      style={{
        height: "100vh",
        backgroundImage: `url('https://images.unsplash.com/photo-1521791055366-0d553872125f')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(20,20,20,0.6))",
          zIndex: 0,
        }}
      />
      <div
        style={{
          zIndex: 2,
          textAlign: "center",
          padding: "60px 70px",
          borderRadius: "25px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow: "0 12px 50px rgba(0,0,0,0.4)",
          animation: "fadeUp 1.8s ease-out",
          maxWidth: "900px",
        }}
      >
        <h1
          style={{
            fontSize: "4rem",
            marginBottom: "25px",
            fontWeight: "800",
            background:
              "linear-gradient(90deg, #ffb347, #ff6f91, #6a5acd)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "1.5px",
          }}
        >
          Welcome to <span style={{ color: "#fff" }}>SalesMate</span>
        </h1>

        <p
          style={{
            fontSize: "1.4rem",
            maxWidth: "700px",
            margin: "0 auto 35px",
            lineHeight: "1.9",
            color: "rgba(255,255,255,0.9)",
          }}
        >
          A <b>modern CRM platform</b> that helps you manage clients, track sales, and
          grow smarter. Designed to be fast, intuitive, and powerful for your business.
        </p>

        <button
          style={{
            padding: "14px 40px",
            fontSize: "1.2rem",
            borderRadius: "50px",
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(90deg, #ffb347, #ff6f91, #6a5acd)",
            color: "#fff",
            fontWeight: "600",
            boxShadow: "0 6px 25px rgba(255,255,255,0.25)",
            position: "relative",
            overflow: "hidden",
            transition: "all 0.4s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-4px)";
            e.target.style.boxShadow = "0 10px 35px rgba(255,255,255,0.45)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 6px 25px rgba(255,255,255,0.25)";
          }}
        >
          Get Started →
        </button>
      </div>

      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "140px",
          height: "140px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          animation: "float 8s ease-in-out infinite",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "8%",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          animation: "float 12s ease-in-out infinite",
          zIndex: 1,
        }}
      />
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(50px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
        `}
      </style>
    </div>
  );
}
function App() {
  const [role, setRole] = useState(null);

  const handleLogin = (userRole) => {
    setRole(userRole);
  };

  const handleLogout = () => {
    setRole(null);
  };

  return (
    <Router>
      {!role ? (
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignupPage onLogin={handleLogin} />} /> 
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        <div className="app-container" data-testid="app">
          <header className="app-header">
            <h1>SalesMate</h1>
            <nav>
              <ul style={{ listStyle: "none", display: "flex", gap: 30 }}>
                <li><Link to="/home" data-testid="nav-home">Home</Link></li>

                {(role === "ADMIN" || role === "SALES_REP") && (
                  <li><Link to="/" data-testid="nav-customers">Customers</Link></li>
                )}

                {role === "ADMIN" && (
                  <>
                    <li><Link to="/register" data-testid="nav-register">Register Customer</Link></li>
                    <li><Link to="/analytics">Analytics</Link></li>
                    <li><Link to="/users">User Management</Link></li>
                  </>
                )}

                {role === "ANALYST" && (
                  <li><Link to="/analytics">Analytics</Link></li>
                )}

                <li>
                  <button onClick={handleLogout} style={{ cursor: "pointer" }}>
                    Logout
                  </button>
                </li>
              </ul>
            </nav>
          </header>

          <main>
            <Routes>
              <Route path="/home" element={<Home />} />

              {(role === "ADMIN" || role === "SALES_REP") && (
                <>
                  <Route path="/" element={<CustomerList />} />
                  <Route path="/register" element={<CustomerRegistrationForm />} />
                  <Route path="/customers/:id" element={<CustomerDetails />} />
                  <Route path="/customers/:id/add-interaction" element={<AddInteractionForm />} />
                </>
              )}

              {(role === "ADMIN" || role === "ANALYST") && (
                <Route path="/analytics" element={<Analytics />} />
              )}

              {role === "ADMIN" && (
                <Route path="/users" element={<UserManagement />} />
              )}

              <Route path="*" element={<Navigate to="/home" />} />
            </Routes>
          </main>

          <footer style={{ background: "#6a5f5f", color: "white", textAlign: "center", padding: "1rem" }}>
            <p style={{ margin: 0 }}>
              © {new Date().getFullYear()} SalesMate CRM | Designed for E-commerce Businesses
            </p>
          </footer>
        </div>
      )}
    </Router>
  );
}

export default App;
