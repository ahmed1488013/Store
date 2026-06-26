import "./Footer.css";
import youtube from "../assets/youtube_icon.png";
import facebook from "../assets/facebook_icon.png";
import twitter from "../assets/twitter_icon.png";
import instagram from "../assets/instagram_icon.png";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light pt-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-4 text-center mb-3 mb-md-0">
            <div className="footer-icons d-flex justify-content-center">
              <a href="https://facebook.com" className="mx-2" aria-label="Facebook">
                <img src={facebook} alt="Facebook" className="social-icon" />
              </a>
              <a href="https://instagram.com" className="mx-2" aria-label="Instagram">
                <img src={instagram} alt="Instagram" className="social-icon" />
              </a>
              <a href="https://twitter.com" className="mx-2" aria-label="Twitter">
                <img src={twitter} alt="Twitter" className="social-icon" />
              </a>
              <a href="https://youtube.com" className="mx-2" aria-label="YouTube">
                <img src={youtube} alt="YouTube" className="social-icon" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="col-12 col-md-8">
            <ul className="footer-links list-unstyled d-flex flex-wrap justify-content-center justify-content-md-end">
              <li className="px-2"><a href="#">Audio Description</a></li>
              <li className="px-2"><a href="#">Help Center</a></li>
              <li className="px-2"><a href="#">Gift Cards</a></li>
              <li className="px-2"><a href="#">Media Center</a></li>
              <li className="px-2"><a href="#">Investor Relations</a></li>
              <li className="px-2"><a href="#">Jobs</a></li>
              <li className="px-2"><a href="#">Terms of Use</a></li>
              <li className="px-2"><a href="#">Privacy</a></li>
              <li className="px-2"><a href="#">Legal Notice</a></li>
              <li className="px-2"><a href="#">Cookie Preferences</a></li>
              <li className="px-2"><a href="#">Corporate Information</a></li>
              <li className="px-2"><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright Text */}
        <div className="row">
          <div className="col text-center mt-3">
            <p className="CopyRight-text">&copy; 1997-2024 Netflix, Inc.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
