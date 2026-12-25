
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  ClipboardList,
  User,
  Mail,
  Lock,
  UserPlus,
} from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await register(formData);

      setMessage(
        response.message || "Registration successful!"
      );

      setTimeout(() => navigate("/"), 1200);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-brand">
          <ClipboardList size={34} />
        </div>

        <h1>IssueTracker</h1>

        <p className="auth-subtitle">
          Create your account to get started.
        </p>

        <h2>Create Account</h2>

        <form onSubmit={handleSubmit}>

          <div className="auth-input-group">
            <label>Username</label>
            <div className="auth-input-wrapper">
              <User size={18} />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label>Email</label>
            <div className="auth-input-wrapper">
              <Mail size={18} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label>Password</label>
            <div className="auth-input-wrapper">
              <Lock size={18} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 8 characters"
                minLength={8}
                required
              />
            </div>
          </div>

          {message && (
            <p className="auth-success">{message}</p>
          )}

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button
            type="submit"
            className="auth-submit-button"
            disabled={loading}
          >
            <UserPlus size={18} />
            {loading ? "Creating account..." : "Register"}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?
          {" "}
          <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
