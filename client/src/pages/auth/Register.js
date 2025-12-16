import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Spinner from "../../components/shared/Spinner";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { handleRegister } from "../../services/authService";
import "./auth.css"; // Import the new CSS

const Register = () => {
  const { loading, error } = useSelector((state) => state.auth);
  const [role, setRole] = useState("donar");
  const [name, setName] = useState("");
  const [organisationName, setOrganisationName] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleRegister(
      e,
      name,
      role,
      email,
      password,
      phone,
      organisationName,
      address,
      hospitalName,
      website
    );
  };

  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <div className="auth-wrapper">
          <div className="auth-card">
            {/* Sidebar */}
            <div className="auth-sidebar">
              <h2>Join Us</h2>
              <p>
                Create an account to become part of our network. whether you are
                a donor, hospital, or organization.
              </p>
            </div>

            {/* Register Form */}
            <div className="auth-form-container">
              <div className="auth-header">
                <h3 className="auth-title">Register</h3>
                <p className="auth-subtitle">Create your new account</p>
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
                    Org
                  </div>
                  <div
                    className={`role-option ${role === "admin" ? "active" : ""}`}
                    onClick={() => setRole("admin")}
                  >
                    Admin
                  </div>
                </div>

                {/* Conditional Fields */}
                {(role === "donar" || role === "admin") && (
                  <div className="form-group-custom">
                    <label>Full Name</label>
                    <input
                      type="text"
                      className="form-input-custom"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Enter full name"
                    />
                  </div>
                )}

                {role === "hospital" && (
                  <div className="form-group-custom">
                    <label>Hospital Name</label>
                    <input
                      type="text"
                      className="form-input-custom"
                      value={hospitalName}
                      onChange={(e) => setHospitalName(e.target.value)}
                      required
                      placeholder="Enter hospital name"
                    />
                  </div>
                )}

                {role === "organisation" && (
                  <div className="form-group-custom">
                    <label>Organisation Name</label>
                    <input
                      type="text"
                      className="form-input-custom"
                      value={organisationName}
                      onChange={(e) => setOrganisationName(e.target.value)}
                      required
                      placeholder="Enter organisation name"
                    />
                  </div>
                )}

                {/* Common Fields */}
                <div className="row" style={{ display: 'flex', gap: '1rem' }}>
                  <div className="col-md-6" style={{ flex: 1 }}>
                    <div className="form-group-custom">
                      <label>Email</label>
                      <input
                        type="email"
                        className="form-input-custom"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="Enter email"
                      />
                    </div>
                  </div>
                  <div className="col-md-6" style={{ flex: 1 }}>
                    <div className="form-group-custom">
                      <label>Password</label>
                      <input
                        type="password"
                        className="form-input-custom"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Enter password"
                      />
                    </div>
                  </div>
                </div>

                <div className="row" style={{ display: 'flex', gap: '1rem' }}>
                  <div className="col-md-6" style={{ flex: 1 }}>
                    <div className="form-group-custom">
                      <label>Phone</label>
                      <input
                        type="text"
                        className="form-input-custom"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                  <div className="col-md-6" style={{ flex: 1 }}>
                    <div className="form-group-custom">
                      <label>Website (Optional)</label>
                      <input
                        type="text"
                        className="form-input-custom"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="Enter website URL"
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group-custom">
                  <label>Address</label>
                  <textarea
                    className="form-input-custom"
                    rows="2"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    placeholder="Enter full address"
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  REGISTER
                </button>
              </form>

              <div className="auth-footer">
                <p>
                  Already have an account?
                  <Link to="/login">Login Here</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Register;
