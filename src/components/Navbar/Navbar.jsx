
import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 35);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Preserve and restore previous body overflow
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Escape key closes mobile menu
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const navClass = ({ isActive }) =>
    `nav-item ${isActive ? "active" : ""}`;

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container nav-inner">

        {/* Brand Logo */}
        <Link
          className="brand"
          to="/"
          onClick={closeMenu}
          aria-label="NEEM LEGAL Home"
        >
          <img
            className="brand-logo"
            src="/neem-legal-logo.png"
            alt="NEEM LEGAL"
            width="220"
            height="60"
          />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className={`hamb ${open ? "active" : ""}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          <i />
          <i />
        </button>

        {/* Main Navigation */}
        <nav
          id="main-navigation"
          className={`nav-links ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About
          </NavLink>

          <NavLink
            to="/practice-areas"
            className={navClass}
            onClick={closeMenu}
          >
            Practice Areas
          </NavLink>

          <NavLink
            to="/attorneys"
            className={navClass}
            onClick={closeMenu}
          >
            Advocate
          </NavLink>

          <NavLink to="/faq" className={navClass} onClick={closeMenu}>
            FAQ
          </NavLink>

          <NavLink to="/contact" className={navClass} onClick={closeMenu}>
            Contact
          </NavLink>

          {/* Consultation CTA */}
          <NavLink
            to="/consultation"
            className={({ isActive }) =>
              `nav-cta ${isActive ? "active" : ""}`
            }
            onClick={closeMenu}
          >
            <span>Consultation</span>
            <b aria-hidden="true">↗</b>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
