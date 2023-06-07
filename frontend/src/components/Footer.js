import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="mh-footer mh-footer-3" id="mh-contact">
    <div className="container-fluid">
        <div className="row section-separator">
            <div className="col-sm-12 section-title wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <h3 className="text-center border-top py-2 pt-5">Get In Touch</h3>
            </div>
            <div className="map-image image-bg col-sm-12">
                <div className="container mt-30">
                    <div className="row">
                        <div className="col-sm-12 col-md-6 mh-footer-address">
                            <div className="col-sm-12 xs-no-padding">
                                <div className="mh-address-footer-item dark-bg shadow-1 media wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                    <div className="each-icon">
                                        <i className="fa fa-location-arrow"></i>
                                    </div>
                                    <div className="each-info media-body">
                                        <h6>Address</h6>
                                        <address>
                                            37, Bio Park, <br/> BZU Multan.
                                        </address>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-12 xs-no-padding">
                                <div className="mh-address-footer-item media dark-bg shadow-1 wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                    <div className="each-icon">
                                        <i className="fa fa-envelope"></i>
                                    </div>
                                    <div className="each-info media-body">
                                        <h6>Email</h6>
                                        <a href="mailto:humzaworkspace@gmail.com">autoglow@gmail.com</a><br/>
                                        <a href="mailto:hamzza.rasheed@gmail.com">info@autoglow.com</a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-12 xs-no-padding">
                                <div className="mh-address-footer-item media dark-bg shadow-1 wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.6s">
                                    <div className="each-icon">
                                        <i className="fa fa-phone"></i>
                                    </div>
                                    <div className="each-info media-body">
                                        <h6>Phone</h6>
                                        <a href="callto:923015656644">(92)-986 987 7867</a><br/>
                                        <a href="callto:923110626651">(92)-666 999 7777</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 col-md-6 wow fadeInUp mt-4" data-wow-duration="0.8s" data-wow-delay="0.2s">
                            <form method="POST" id="contactForm" className="single-form quate-form wow fadeInUp" data-toggle="validator">
                                <div id="msgSubmit" className="h3 text-center hidden"></div>
                                <input type="hidden" name="contact_url" id="contact_url" value="{{route('contact.store')}}"/>
                                <div className="row">
                                    <div className="col-sm-12">
                                        <input name="name" className="contact-name form-control" id="name" type="text" placeholder="Your Name" required/>
                                    </div>

                                    <div className="col-sm-12">
                                        <input name="email" className="contact-subject form-control" id="email" type="email" placeholder="Your Email" required/>
                                    </div>

                                    <div className="col-sm-12">
                                        <input name="subject" className="contact-email form-control" id="L_name" type="text" placeholder="Subject" required/>
                                    </div>

                                    <div className="col-sm-12">
                                        <textarea name="message" className="contact-message" id="message" rows="6" placeholder="Your Message" required></textarea>
                                    </div>

                                    <div className="btn-form col-sm-12">
                                        <button type="submit" className="btn btn-fill btn-block" id="form-submit">Send Message</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="col-sm-12 mh-copyright wow fadeInUp" data-wow-duration="0.8s" data-wow-delay="0.2s">
                            <div className="row">
                                <div className="col-sm-6">
                                    <div className="text-left text-xs-center">
                                        <p><a href="https://hamzarasheed.dev">Powered by IT Depart BZU.</a></p>
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <ul className="social-icon">
                                        <li><a href="https://www.facebook.com/humzaa.rasheed"><i className="fa-brands fa-facebook"></i></a></li>
                                        <li><a href="https://twitter.com/humzaa_rasheed?s=09"><i className="fa-brands fa-twitter"></i></a></li>
                                        <li><a href="https://github.com/humzarasheed"><i className="fa-brands fa-github"></i></a></li>
                                        <li><a href="https://www.linkedin.com/in/hamza-rasheed"><i className="fa-brands fa-linkedin"></i></a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</footer>
  );
};

export default Footer;
