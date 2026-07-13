import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

import qrCodeImg from '../../assets/qr-code.png';
import googlePlayImg from '../../assets/google-play.png';
import downloadAppstoreImg from '../../assets/download-appstore.png';

import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo" id="contact">
      <div className="page-section-inner">
        <div className="footer-grid">
          {/* Column 1: Eco-Mart + Subscribe */}
          <div className="footer-col">
            <h2 className="footer-logo">Eco-Mart</h2>
            <h3 className="footer-col-title">Subscribe</h3>
            <p className="footer-text">Get 10% off your first order</p>
            <form className="footer-subscribe" onSubmit={(e) => e.preventDefault()}>
              <div className="subscribe-input-wrap">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="subscribe-input"
                  id="footer-email-input"
                  aria-label="Email for newsletter subscription"
                />
                <button type="submit" className="subscribe-btn" aria-label="Subscribe to newsletter">
                  <FiSend size={16} />
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Support */}
          <div className="footer-col">
            <h3 className="footer-col-title">Support</h3>
            <address className="footer-address">
              <p>111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
              <p>
                <a href="mailto:exclusive@gmail.com" className="footer-link">
                  exclusive@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+8801588888999" className="footer-link">
                  +88015-88888-9999
                </a>
              </p>
            </address>
          </div>

          {/* Column 3: Account */}
          <div className="footer-col">
            <h3 className="footer-col-title">Account</h3>
            <nav aria-label="Account navigation">
              <ul className="footer-nav">
                {['My Account', 'Login / Register', 'Cart', 'Wishlist', 'Shop'].map((item) => (
                  <li key={item}>
                    <a href="#" className="footer-link">{item}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 4: Quick Link */}
          <div className="footer-col">
            <h3 className="footer-col-title">Quick Link</h3>
            <nav aria-label="Quick links navigation">
              <ul className="footer-nav">
                {['Privacy Policy', 'Terms Of Use', 'FAQ', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="footer-link">{item}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 5: Download App */}
          <div className="footer-col">
            <h3 className="footer-col-title">Download App</h3>
            <p className="footer-text footer-app-text">Save $3 with App New User Only</p>
            <div className="footer-app-row">
              {/* QR Code */}
              <img
                src={qrCodeImg}
                alt="QR Code"
                className="footer-qr-img"
              />

              {/* Store Badges */}
              <div className="footer-stores-col">
                <a href="#" aria-label="Get it on Google Play">
                  <img
                    src={googlePlayImg}
                    alt="Get it on Google Play"
                    className="footer-store-img footer-store-img--google"
                  />
                </a>
                <a href="#" aria-label="Download on App Store">
                  <img
                    src={downloadAppstoreImg}
                    alt="Download on App Store"
                    className="footer-store-img footer-store-img--apple"
                  />
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="footer-social d-flex gap-3 mt-3">
              {[
                { Icon: FaFacebook, label: 'Facebook', href: '#' },
                { Icon: FaTwitter, label: 'Twitter', href: '#' },
                { Icon: FaInstagram, label: 'Instagram', href: '#' },
                { Icon: FaLinkedin, label: 'LinkedIn', href: '#' },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="social-icon"
                  aria-label={`Follow us on ${label}`}
                  title={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright">
        <div className="container-fluid px-4">
          <p className="text-center mb-0">
            © Copyright test 2026. All right reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
