import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = (props) => {
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });
  const [loading, setLoading] = useState(false);
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (credentials.password !== credentials.cpassword) {
      props.showAlert("Passwords do not match", "danger");
      return;
    }
    setLoading(true);
    const { name, email, password } = credentials;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";
      const response = await fetch(`${apiUrl}/api/auth/createuser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      
      let json;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        json = await response.json();
      } else {
        const text = await response.text();
        console.error("Server error response:", text);
        props.showAlert("A server error occurred. Please try again later.", "danger");
        return;
      }
      
      if (json.success) {
        localStorage.setItem("token", json.authtoken);
        navigate("/");
        props.showAlert("Account Created Successfully", "success");
      } else {
        props.showAlert(json.error || "Invalid Credentials", "danger");
      }
    } catch (error) {
      console.error(error);
      props.showAlert("Could not connect to the server", "danger");
    } finally {
      setLoading(false);
    }
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "85vh" }}>
      <div className="card glass-card p-5" style={{ maxWidth: "480px", width: "100%" }}>
        <div className="text-center mb-4">
          <i className="fa-solid fa-user-plus text-primary mb-3" style={{ fontSize: "2.5rem" }}></i>
          <h2 className="fw-bold">Create Account</h2>
          <p className="text-secondary">Get started with a free secure cloud notebook</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label text-secondary fw-semibold">
              Full Name
            </label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border-secondary border-opacity-25 text-secondary">
                <i className="fa-solid fa-user"></i>
              </span>
              <input
                type="text"
                className="form-control custom-input border-start-0"
                id="name"
                name="name"
                onChange={onChange}
                value={credentials.name}
                placeholder="Enter your name"
                minLength={3}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label text-secondary fw-semibold">
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border-secondary border-opacity-25 text-secondary">
                <i className="fa-solid fa-envelope"></i>
              </span>
              <input
                type="email"
                className="form-control custom-input border-start-0"
                id="email"
                name="email"
                onChange={onChange}
                value={credentials.email}
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label text-secondary fw-semibold">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border-secondary border-opacity-25 text-secondary">
                <i className="fa-solid fa-key"></i>
              </span>
              <input
                type="password"
                className="form-control custom-input border-start-0"
                id="password"
                name="password"
                onChange={onChange}
                value={credentials.password}
                placeholder="Minimum 5 characters"
                minLength={5}
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="cpassword" className="form-label text-secondary fw-semibold">
              Confirm Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border-secondary border-opacity-25 text-secondary">
                <i className="fa-solid fa-circle-check"></i>
              </span>
              <input
                type="password"
                className="form-control custom-input border-start-0"
                id="cpassword"
                name="cpassword"
                onChange={onChange}
                value={credentials.cpassword}
                placeholder="Confirm password"
                minLength={5}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-premium w-100 py-2.5 rounded-3 mb-3 d-flex align-items-center justify-content-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              <i className="fa-solid fa-user-plus"></i>
            )}
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="text-center mt-2">
          <p className="text-secondary mb-0">
            Already have an account?{" "}
            <Link to="/login" className="text-primary fw-semibold text-decoration-none">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
