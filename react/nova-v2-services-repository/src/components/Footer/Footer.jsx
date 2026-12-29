import "./Footer.css";
import { Link } from "react-router";
import logo from "../../assets/logo/nova-logo-on-dark.svg";
import instagramIcon from "../../assets/icons/instagram.svg";
import xIcon from "../../assets/icons/x.svg";
import facebookIcon from "../../assets/icons/facebook.svg";
import youtubeIcon from "../../assets/icons/youtube.svg";

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer_top">
                    <div className="footer_brand">
                        <Link to="/" className="footer_logo">
                            <img src={logo} alt="NOVA" />
                        </Link>
                        <p className="footer_description">
                            Modern essentials for everyday life. Thoughtfully designed products,
                            delivered fast and backed by people who care.
                        </p>
                        <div className="footer_social">
                            <a href="#" className="footer_social_link" aria-label="Instagram">
                                <img src={instagramIcon} alt="" width="18" height="18" />
                            </a>
                            <a href="#" className="footer_social_link" aria-label="X">
                                <img src={xIcon} alt="" width="18" height="18" />
                            </a>
                            <a href="#" className="footer_social_link" aria-label="Facebook">
                                <img src={facebookIcon} alt="" width="18" height="18" />
                            </a>
                            <a href="#" className="footer_social_link" aria-label="YouTube">
                                <img src={youtubeIcon} alt="" width="18" height="18" />
                            </a>
                        </div>
                    </div>

                    <div className="footer_columns">
                        <div className="footer_column">
                            <h3 className="footer_column_title">Shop</h3>
                            <ul className="footer_list">
                                <li><a href="#">New Arrivals</a></li>
                                <li><a href="#">Best Sellers</a></li>
                                <li><a href="#">Sale</a></li>
                                <li><a href="#">Gift Cards</a></li>
                            </ul>
                        </div>

                        <div className="footer_column">
                            <h3 className="footer_column_title">Company</h3>
                            <ul className="footer_list">
                                <li><a href="#">About NOVA</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Journal</a></li>
                                <li><a href="#">Press</a></li>
                            </ul>
                        </div>

                        <div className="footer_column">
                            <h3 className="footer_column_title">Support</h3>
                            <ul className="footer_list">
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">Shipping Info</a></li>
                                <li><a href="#">Returns</a></li>
                                <li><a href="#">Contact Us</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer_bottom">
                    <p>© 2026 NOVA Store. All rights reserved.</p>
                    <ul className="footer_legal">
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                        <li><a href="#">Cookies</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
