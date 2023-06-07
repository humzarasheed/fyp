import React from "react";
import { Link } from "react-router-dom";

const Slider = () => {
  return (
    <section className="slider slider-bg">
      <div className="img-color-overlay">
        <div className="container">
          <div className="row section-separator">
            <div className="col-sm-6">
              <div className="basic-info">
                <div
                  className="wow fadeInUp"
                  data-wow-duration="0.8s"
                  data-wow-delay="0.1s"
                >
                  <span>The first car wash app</span>
                </div>

                <h2
                  className="wow fadeInUp"
                  data-wow-duration="0.8s"
                  data-wow-delay="0.2s"
                >
                  Welcome to Auto Glow
                </h2>
                <h4
                  className="wow fadeInUp text-primary-dark"
                  data-wow-duration="0.8s"
                  data-wow-delay="0.3s"
                >
                  Professional detailing is our priority
                </h4>

                <ul className="ps-3">
                  <li
                    className="wow fadeInUp"
                    data-wow-duration="0.8s"
                    data-wow-delay="0.4s"
                  >
                    <i className="fas fa-envelope"></i>
                    <Link to="mailto:">autoglow@gmail.com</Link>
                  </li>
                  <li
                    className="wow fadeInUp"
                    data-wow-duration="0.8s"
                    data-wow-delay="0.5s"
                  >
                    <i className="fas fa-phone"></i>
                    <Link to="callto:">+12 986 987 7867</Link>
                  </li>
                  <li
                    className="wow fadeInUp"
                    data-wow-duration="0.8s"
                    data-wow-delay="0.6s"
                  >
                    <i className="fas fa-map-marker"></i>
                    <address>37, Bio Park, BZU, Multan</address>
                  </li>
                </ul>

                <ul
                  className="social-icon wow fadeInUp"
                  data-wow-duration="0.8s"
                  data-wow-delay="0.7s"
                >
                  <li>
                    <Link to="/">
                      <i className="fa-brands fa-facebook"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/">
                      <i className="fa-brands fa-twitter"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/">
                      <i className="fa-brands fa-github"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/">
                      <i className="fa-brands fa-dribbble"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-sm-6"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;
