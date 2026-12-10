import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function SignupPage({ onLogin }) {  
  const [role, setRole] = useState("ADMIN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      alert("Signup successful!");
      onLogin(role);  
      navigate("/home"); 
    } else {
      alert("Enter valid details");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="brand-wrap">
          <h1 className="brand">SalesMate</h1>
          <p className="tagline">Manage your business smarter 🚀</p>
        </div>

        <h2 className="card-title">Sign Up</h2>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="role">Role</label>
            <div className="input-wrap">
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="input"
                required
              >
                <option value="ADMIN">Admin</option>
                <option value="SALES_REP">Sales Rep</option>
                <option value="ANALYST">Analyst</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <div className="input-wrap">
              <input
                id="email"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="input-wrap">
              <input
                id="password"
                type={showPwd ? "text" : "password"}
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                className="toggle"
                onClick={() => setShowPwd((s) => !s)}
              >
                {showPwd ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button type="submit" className="cta">Sign Up</button>
        </form>

        <p className="signup">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      <footer className="login-footer">
        © {new Date().getFullYear()} MyCRM Portal. All rights reserved.
      </footer>
    </div>
  );
}

export default SignupPage;

