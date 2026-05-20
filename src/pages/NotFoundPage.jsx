import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="page-wrapper" style={{ textAlign: "center", padding: "4rem 2rem" }}>
      <i className="ti ti-mood-sad" style={{ fontSize: 56, color: "#888" }} aria-hidden="true" />
      <h1 style={{ marginTop: "1rem" }}>Page not found</h1>
      <p style={{ color: "var(--color-text-secondary)", margin: "1rem 0 2rem" }}>
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="btn-primary" style={{ background: "#185FA5", color: "#fff", padding: "10px 24px", borderRadius: 8, textDecoration: "none" }}>
        Back to home
      </Link>
    </div>
  );
}
