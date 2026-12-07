
import React, { useState } from "react";

function Contact(props) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setResponseMessage("");
    setMessageType("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/v2/contact/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify(formData)
        }
      );

      const result = await response.json();

      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Something went wrong.");
      }

      setResponseMessage(
        result.message || "Your message has been sent successfully!"
      );
      setMessageType("success");

      setFormData({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact Form Error:", error);

      setResponseMessage(
        error.message || "Unable to send your message. Please try again."
      );
      setMessageType("danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <main>
        <section
          className="pt-5 pb-0"
          style={{
            backgroundImage: "url(assets/images/element/map.svg)",
            backgroundPosition: "center left",
            backgroundSize: "cover",
          }}
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-8 col-xl-6 text-center mx-auto">
                <h6 className="text-primary">Contact us</h6>
                <h1 className="mb-4">We're here to help!</h1>
              </div>
            </div>

            <div className="row g-4 g-md-5 mt-0 mt-lg-3">
              <div className="col-lg-4 mt-lg-0">
                <div className="card card-body bg-primary shadow py-5 text-center">
                  <h5 className="text-white mb-3">Customer Support</h5>
                  <ul className="list-inline mb-0">
                    <li className="list-item mb-3">
                      <a href="#" className="text-white">
                        <i className="fas fa-fw fa-map-marker-alt me-2 mt-1" />
                        Chicago HQ Estica Cop. Macomb, MI 48042
                      </a>
                    </li>
                    <li className="list-item mb-3">
                      <a href="#" className="text-white">
                        <i className="fas fa-fw fa-phone-alt me-2" />
                        (423) 733-8222
                      </a>
                    </li>
                    <li className="list-item mb-0">
                      <a href="#" className="text-white">
                        <i className="far fa-fw fa-envelope me-2" />
                        example@email.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4 mt-lg-0">
                <div className="card card-body shadow py-5 text-center">
                  <h5 className="mb-3">Contact Address</h5>
                  <ul className="list-inline mb-0">
                    <li className="list-item mb-3 h6 fw-light">
                      <a href="#">
                        <i className="fas fa-fw fa-map-marker-alt me-2 mt-1" />
                        2492 Centennial NW, Acworth, GA, 30102
                      </a>
                    </li>
                    <li className="list-item mb-3 h6 fw-light">
                      <a href="#">
                        <i className="fas fa-fw fa-phone-alt me-2" />
                        +896-789-546
                      </a>
                    </li>
                    <li className="list-item mb-0 h6 fw-light">
                      <a href="#">
                        <i className="far fa-fw fa-envelope me-2" />
                        example@email.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4 mt-lg-0">
                <div className="card card-body shadow py-5 text-center">
                  <h5 className="mb-3">Main Office Address</h5>
                  <ul className="list-inline mb-0">
                    <li className="list-item mb-3 h6 fw-light">
                      <a href="#">
                        <i className="fas fa-fw fa-map-marker-alt me-2 mt-1" />
                        2002 Horton Ford Rd, Eidson, TN, 37731
                      </a>
                    </li>
                    <li className="list-item mb-3 h6 fw-light">
                      <a href="#">
                        <i className="fas fa-fw fa-phone-alt me-2" />
                        (678) 324-1251
                      </a>
                    </li>
                    <li className="list-item mb-0 h6 fw-light">
                      <a href="#">
                        <i className="far fa-fw fa-envelope me-2" />
                        example@email.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="row g-4 g-lg-0 align-items-center">
              <div className="col-md-6 align-items-center text-center">
                <img
                  src="assets/images/element/contact.svg"
                  className="h-400px"
                  alt="Contact us"
                />

              
<div className="d-sm-flex align-items-center justify-content-center mt-2 mt-sm-4">
  <h5 className="mb-0">Follow us on:</h5>

  <div className="d-flex align-items-center gap-3 ms-sm-3 mt-2 mt-sm-0">
    <a href="#" aria-label="Facebook" style={{ color: "#1877F2", fontSize: "24px" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5z"/>
      </svg>
    </a>

    <a href="#" aria-label="Instagram" style={{ color: "#E4405F", fontSize: "24px" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    </a>

    <a href="#" aria-label="Twitter" style={{ color: "#111111", fontSize: "24px" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20z"/>
      </svg>
    </a>

    <a href="#" aria-label="LinkedIn" style={{ color: "#0A66C2", fontSize: "24px" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM3.3 9h3.8v12H3.3zm6.1 0H13v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.6V21h-3.8v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.4z"/>
      </svg>
    </a>

    <a href="#" aria-label="YouTube" style={{ color: "#FF0000", fontSize: "24px" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/>
      </svg>
    </a>
  </div>
</div>

              </div>

              <div className="col-md-6">
                <h2 className="mt-4 mt-md-0">Let's talk</h2>
                <p>
                  To request a quote or want to meet up for coffee, contact us
                  directly or fill out the form and we will get back to you
                  promptly
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4 bg-light-input">
                    <label htmlFor="yourName" className="form-label">
                      Your name *
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="yourName"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="mb-4 bg-light-input">
                    <label htmlFor="emailInput" className="form-label">
                      Email address *
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      id="emailInput"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-4 bg-light-input">
                    <label htmlFor="textareaBox" className="form-label">
                      Message *
                    </label>
                    <textarea
                      className="form-control"
                      id="textareaBox"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      required
                    />
                  </div>

                  {responseMessage && (
                    <div
                      className={`alert alert-${messageType}`}
                      role="alert"
                    >
                      {responseMessage}
                    </div>
                  )}

                  <div className="d-grid">
                    <button
                      className="btn btn-lg btn-primary mb-0"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>


        <section className="pt-0">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <iframe
                  className="w-100 h-400px grayscale rounded"
                  src="https://maps.google.com/maps?q=Surat%2C%20Gujarat%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  height={500}
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office location map"
                />
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Contact;
