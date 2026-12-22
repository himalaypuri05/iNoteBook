import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-gradient mb-3" style={{ fontSize: "3rem" }}>
          About <span className="text-primary">iNotebook</span>
        </h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: "600px" }}>
          Your notes, ideas, and tasks secured in the cloud and accessible anytime, anywhere.
        </p>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card glass-card p-4 h-100">
            <div className="d-flex align-items-center mb-3">
              <i className="fa-solid fa-cloud-arrow-up text-primary fs-3 me-3"></i>
              <h5 className="mb-0 fw-bold">Cloud Sync</h5>
            </div>
            <p className="text-secondary mb-0">
              Never worry about losing your notes. Everything is synchronized dynamically to the cloud in real-time.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card glass-card p-4 h-100">
            <div className="d-flex align-items-center mb-3">
              <i className="fa-solid fa-shield-halved text-success fs-3 me-3"></i>
              <h5 className="mb-0 fw-bold">Secure Access</h5>
            </div>
            <p className="text-secondary mb-0">
              Protected by state-of-the-art authentication mechanisms. Only you can view, edit, or manage your documents.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card glass-card p-4 h-100">
            <div className="d-flex align-items-center mb-3">
              <i className="fa-solid fa-magnifying-glass text-warning fs-3 me-3"></i>
              <h5 className="mb-0 fw-bold">Quick Filtering</h5>
            </div>
            <p className="text-secondary mb-0">
              Filter by tag keywords, search through title matches, or sort alphabetical arrays with immediate visual feedback.
            </p>
          </div>
        </div>
      </div>

      <div className="card glass-card p-5 text-center">
        <h3 className="fw-bold mb-3">Ready to structure your thoughts?</h3>
        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: "500px" }}>
          Join thousands of creators organizing their workflow with our fresh lite green & white productivity notebook.
        </p>
        <div>
          <Link to="/" className="btn btn-premium px-5 py-3 fs-5">
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;