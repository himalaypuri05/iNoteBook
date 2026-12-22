import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export const Navbar = (props) => {
  const [user, setUser] = useState(null);
  let location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const apiUrl = import.meta.env.VITE_API_URL || "";
          const response = await fetch(`${apiUrl}/api/auth/getuser`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "auth-token": token
            }
          });
          const json = await response.json();
          if (json && json.name) {
            setUser(json);
          }
        } catch (error) {
          console.error("Failed to fetch user details", error);
        }
      } else {
        setUser(null);
      }
    };
    fetchUser();
  }, [location.pathname]);

  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode === 'light' ? 'light' : 'dark'} navbar-custom sticky-top py-0`} style={{ minHeight: '48px' }}>
      <div className="container">
        <Link className={`navbar-brand d-flex align-items-center fs-5 fw-bold py-1 text-${props.mode === 'light' ? 'dark' : 'white'}`} to="/">
          <i className="fa-solid fa-book-open text-primary me-2"></i>
          iNotebook
        </Link>
        <button className="navbar-toggler border-0"
          type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${location.pathname === "/" || location.pathname === "/home" ? "active" : ""}`} to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${location.pathname === "/about" ? "active" : ""}`} to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link nav-link-custom ${location.pathname === "/contact" ? "active" : ""}`} to="/contact">Contact</Link>
            </li>
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>
              <input className="form-check-input" onClick={props.toggleMode} type="checkbox" role="switch" id="themeSwitch" checked={props.mode === 'dark'} readOnly style={{ cursor: 'pointer' }} />
              <label className="form-check-label" htmlFor="themeSwitch">
                <i className={`fa-solid ${props.mode === 'light' ? 'fa-sun text-warning' : 'fa-moon text-white'}`}></i>
              </label>
            </div>

            {!localStorage.getItem('token') ? (
              <div className="d-flex gap-2">
                {location.pathname !== '/login' && (
                  <Link className={`btn btn-sm ${props.mode === 'light' ? 'btn-outline-success' : 'btn-outline-light'} px-3 py-1 rounded-3 fw-semibold`} to="/login" role="button">Login</Link>
                )}
                {location.pathname !== '/signup' && (
                  <Link className="btn btn-sm btn-premium px-3 py-1" to="/signup" role="button">Signup</Link>
                )}
              </div>
            ) : (
              <div className="d-flex align-items-center gap-3">
                {user && (
                  <div className={`d-flex align-items-center gap-2 ${props.mode === 'light' ? 'bg-success bg-opacity-10 text-success' : 'bg-dark text-white'} px-3 py-1 rounded-pill border border-success border-opacity-25`}>
                    <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center text-white font-weight-bold" style={{ width: '26px', height: '26px', fontSize: '0.85rem' }}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="small d-none d-sm-inline fw-semibold">{user.name}</span>
                  </div>
                )}
                <button onClick={handleLogout} className="btn btn-sm btn-outline-danger px-3 py-1 rounded-3 fw-semibold">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;