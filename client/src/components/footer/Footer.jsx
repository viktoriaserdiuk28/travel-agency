import "../footer/footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">
      <div className="footer-line"></div>
      <div className="footer-container">
        <div className="footer-container-main">
          <h2>Travel Agency</h2>
          <p>Discover the world. Create memories.</p>
        </div>
        <div className="footer-container-navigation">
          <p>Explore</p>
          <div className="footer-container-navigation-link">
            <Link to="/hotels">Popular Hotels</Link>
            <Link to="/tours">Popular Tours</Link>
          </div>
        </div>
      </div>

      <div className="footer-rights">
        <p>© 2026 Travel Agency. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Footer;
