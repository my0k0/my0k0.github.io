import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page not-found">
      <span className="eyebrow">404</span>
      <h1>Page not found</h1>
      <p className="section-sub">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </section>
  );
}
