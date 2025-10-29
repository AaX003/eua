import "../css/Nav.css";
import { useState } from "react";

// LUCIDE ICONS
import { Menu } from "lucide-react";

function Nav() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <div className="container">
            <nav className="main-nav">
                <div className="nav-links">
                    <a href="#about">Features</a>
                    <a href="#subscriptions">Pricing</a>
                    <a href="#testimonials">Testimonials</a>
                    <a href="#newsletter">Contact</a>
                </div>
                <div className="hamburger-menu-wrapper">
                    <button 
                        id="menu-btn"
                        className="hamburger-menu-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <Menu />
                    </button>
                </div>
                
                <div 
                    id="supple-links" 
                    className={`supple-links ${menuOpen ? "is-open" : ""}`}
                    aria-hidden={!menuOpen}
                >
                    <a href="#about">Features</a>
                    <a href="#subscriptions">Pricing</a>
                    <a href="#testimonials">Testimonials</a>
                    <a href="#newsletter">Contact</a>
                    <button type="button" className="register-btn">Register Now →</button>
                </div>
            </nav>
        </div>
    );
}

export default Nav