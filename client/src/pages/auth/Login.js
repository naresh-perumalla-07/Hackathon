import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Spinner from "./../../components/shared/Spinner";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { handleLogin } from "../../services/authService";
import "./auth.css"; // Import the new CSS

const Login = () => {
  const { loading, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("donar");

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role || !email || !password) {
      return toast.error("Please provide all fields");
    }
    handleLogin(e, email, password, role);
  };

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div className="auth-wrapper">
          <div className="auth-card">
            {/* Sidebar / Banner */}
            <div className="auth-sidebar">
              <h2>Blood Bank App</h2>
              <p>
                Join our community to save lives. Connect, donate, and make a
                difference today.
              </p>
            </div>

            {/* Login Form */}
            <div className="auth-form-container">
              <div className="auth-header">
                <h3 className="auth-title">Welcome Back</h3>
                <p className="auth-subtitle">
                  Please login to your account
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Role Selection */}
                <div className="role-selector">
                  <div
                    className={`role-option ${role === "donar" ? "active" : ""}`}
                    onClick={() => setRole("donar")}
                  >
                    Donar
                  </div>
                  <div
                    className={`role-option ${role === "hospital" ? "active" : ""}`}
                    onClick={() => setRole("hospital")}
                  >
                    Hospital
                  </div>
                  <div
                    className={`role-option ${role === "organisation" ? "active" : ""}`}
                    onClick={() => setRole("organisation")}
                  >
                    Organisation
                  </div>
                  <div
                    className={`role-option ${role === "admin" ? "active" : ""}`}
                    onClick={() => setRole("admin")}
                  >
                    Admin
                  </div>
                </div>

                <div className="form-group-custom">
                  <label>Email Address</label>
                  <input
                    type="email"
                    className="form-input-custom"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group-custom">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-input-custom"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  LOG IN
                </button>
              </form>

              <div className="auth-footer">
                <p>
                  Don't have an account?
                  <Link to="/register">Register Now</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
