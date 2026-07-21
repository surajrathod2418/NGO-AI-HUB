import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">AI-powered NGO coordination</p>
        <h1>Empower impact with smarter NGO collaboration.</h1>
        <p className="hero-copy">
          Discover trusted organizations, connect with volunteers, and streamline outreach with a single intelligent platform.
        </p>
        <div className="hero-actions">
          <Link to="/register-ngo" className="btn btn-primary">
            Register NGO
          </Link>
          <Link to="/volunteers" className="btn btn-secondary">
            Become a Volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
