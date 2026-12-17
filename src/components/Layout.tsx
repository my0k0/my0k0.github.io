import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { profile } from "../data";
import { useReveal } from "../lib/useReveal";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Scroll to top on page change, or to the #section when a hash is present
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useReveal(pathname);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <header className="site-header">
        <nav className="nav container">
          <Link to="/" className="logo" aria-label="Home">
            {profile.initials}<span>.</span>
          </Link>
          <ul className="nav-links">
            <li><Link to="/#experience">Experience</Link></li>
            <li><Link to="/#projects">Projects</Link></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
          <ThemeToggle />
        </nav>
      </header>

      <main id="main-content" className="container">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React in {profile.location}.</p>
          <ul className="socials">
            <li><a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a></li>
            <li><a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a></li>
          </ul>
        </div>
      </footer>
    </>
  );
}
