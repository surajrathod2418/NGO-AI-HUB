import {
  FaEnvelope,
  FaPhone,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>NGO AI HUB</h3>
          <p>
            Connecting organizations, volunteers, and supporters with smarter,
            impact-first coordination.
          </p>
        </div>

        <div>
          <h4>Contact</h4>
          <p>
            <FaEnvelope /> hello@ngoaihub.org
          </p>
          <p>
            <FaPhone /> +1 (555) 123-4567
          </p>
        </div>

        <div>
          <h4>Follow</h4>
          <div className="social-links">
            <a href="#" aria-label="Twitter">
              <FaTwitter /> Twitter
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      </div>
      <p className="footer-note">
        Built to help communities scale impact with AI-assisted coordination.
      </p>
    </footer>
  );
}

export default Footer;
