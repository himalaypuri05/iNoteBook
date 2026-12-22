import React from 'react';

const Contact = () => {
  return (
    <div className="container mt-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-md-9">
          <div className="card glass-card border-0 rounded-4 overflow-hidden">
            <div className="card-header text-center py-4 bg-primary text-white border-0" style={{ background: 'var(--green-gradient)' }}>
              <h2 className="mb-0 fw-bold"><i className="fa-solid fa-envelope-open-text me-3"></i>Get in Touch</h2>
              <p className="mb-0 mt-2 opacity-90 fs-5">We'd love to hear from you!</p>
            </div>
            <div className="card-body p-4 p-md-5">
              <div className="row text-center mb-5 mt-2">
                <div className="col-md-6 mb-4 mb-md-0 contact-card-wrapper">
                  <div className="p-4 bg-success bg-opacity-10 rounded-4 shadow-sm h-100 contact-card transition-all d-flex flex-column align-items-center justify-content-center border border-success border-opacity-25">
                    <div className="icon-circle bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3 shadow" style={{ width: '60px', height: '60px' }}>
                      <i className="fa-solid fa-phone fs-4"></i>
                    </div>
                    <h4 className="fw-bold text-success">Call Us</h4>
                    <p className="mb-0 fs-5 fw-semibold text-secondary">6260764761</p>
                  </div>
                </div>
                <div className="col-md-6 contact-card-wrapper">
                  <div className="p-4 bg-success bg-opacity-10 rounded-4 shadow-sm h-100 contact-card transition-all d-flex flex-column align-items-center justify-content-center border border-success border-opacity-25">
                    <div className="icon-circle bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3 shadow" style={{ width: '60px', height: '60px' }}>
                      <i className="fa-solid fa-at fs-4"></i>
                    </div>
                    <h4 className="fw-bold text-success">Email Us</h4>
                    <p className="mb-0 fs-5 fw-semibold"><a href="mailto:himalaypuri05@gmail.com" className="text-decoration-none text-success">himalaypuri05@gmail.com</a></p>
                  </div>
                </div>
              </div>

              <div className="position-relative mb-5 text-center">
                <hr className="text-success opacity-25" />
                <span className="position-absolute top-50 start-50 translate-middle px-3 text-secondary fw-semibold" style={{ background: 'var(--bg-secondary)', borderRadius: '12px' }}>Or send a message</span>
              </div>

              <form>
                <div className="row mb-3">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <label htmlFor="name" className="form-label fw-bold text-secondary">Your Name</label>
                    <input type="text" className="form-control custom-input" id="name" placeholder="John Doe" />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label fw-bold text-secondary">Your Email</label>
                    <input type="email" className="form-control custom-input" id="email" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="mb-4">
                  <label htmlFor="message" className="form-label fw-bold text-secondary">Message</label>
                  <textarea className="form-control custom-input" id="message" rows="5" placeholder="How can we help you today?"></textarea>
                </div>
                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-premium btn-lg rounded-pill fw-bold text-uppercase shadow-lg hover-scale">
                    <i className="fa-solid fa-paper-plane me-2"></i>Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-card {
          border: 2px solid transparent;
          transition: all 0.3s ease;
        }
        .contact-card-wrapper:hover .contact-card {
          transform: translateY(-10px);
          border-color: var(--bs-primary);
          box-shadow: 0 1rem 3rem rgba(0,0,0,.175)!important;
        }
        .contact-card-wrapper:hover .icon-circle {
          transform: scale(1.1);
          transition: transform 0.3s ease;
        }
        .hover-scale {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-scale:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
};

export default Contact;
