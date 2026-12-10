import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";  

function LoginPage({ onLogin }) {
  const [role, setRole] = useState("ADMIN");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      if (onLogin) onLogin(role);
      navigate("/home");   
    } else {
      alert("Enter valid credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="brand-wrap">
          <h1 className="brand">SalesMate</h1>
          <p className="tagline">Manage your business smarter 🚀</p>
        </div>

        <h2 className="card-title">Login</h2>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="role">Role</label>
            <div className="input-wrap">
              <span className="icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm-9 9a9 9 0 0 1 18 0v1H3Z" />
                </svg>
              </span>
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
              <span className="icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v.4l-10 6-10-6V6Zm0 3.2V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9.2l-9.3 5.6a2 2 0 0 1-2.1 0Z" />
                </svg>
              </span>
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
              <span className="icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M17 9h-1V7a4 4 0 1 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6 7v-2a1 1 0 1 1 2 0v2a1 1 0 1 1-2 0Zm3-7H10V7a2 2 0 1 1 4 0Z" />
                </svg>
              </span>
              <input
                id="password"
                type={showPwd ? "text" : "password"}
                className="input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="toggle"
                aria-label={showPwd ? "Hide password" : "Show password"}
                onClick={() => setShowPwd((s) => !s)}
              >
                {showPwd ? (
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M3 3l18 18M10.6 7.1A4.9 4.9 0 0 1 12 7a5 5 0 0 1 5 5 4.9 4.9 0 0 1-.1 1.4M9 13a3 3 0 0 0 4 4" />
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7a11.7 11.7 0 0 1-5.2-1.2" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10 4a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="row-between">
            <a className="muted-link" href="#forgot">Forgot password?</a>
          </div>

          <button type="submit" className="cta">Login</button>
        </form>

        <p className="signup">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>

      <footer className="login-footer">
        © {new Date().getFullYear()} MyCRM Portal. All rights reserved.
      </footer>
    </div>
  );
}

export default LoginPage;




