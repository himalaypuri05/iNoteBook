import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = (props) => {
  const [credentials, setCredentials] = useState({ email: "himalaypuri05@gmail.com", password: "123456" });
  const [loading, setLoading] = useState(false);
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";
      const response = await fetch(`${apiUrl}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: credentials.email, password: credentials.password }),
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
        props.showAlert("Logged in Successfully", "success");
      } else {
        props.showAlert("Invalid credentials. Please try again.", "danger");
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
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card glass-card p-5" style={{ maxWidth: "450px", width: "100%" }}>
        <div className="text-center mb-4">
          <i className="fa-solid fa-lock text-primary mb-3" style={{ fontSize: "2.5rem" }}></i>
          <h2 className="fw-bold">Welcome Back</h2>
          <p className="text-secondary">Login to securely manage your cloud notes</p>
        </div>

        <form onSubmit={handleSubmit}>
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
                value={credentials.email}
                onChange={onChange}
                id="email"
                name="email"
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          <div className="mb-4">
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
                value={credentials.password}
                onChange={onChange}
                id="password"
                name="password"
                placeholder="Enter password"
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
              <i className="fa-solid fa-right-to-bracket"></i>
            )}
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="text-secondary mb-0">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary fw-semibold text-decoration-none">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
