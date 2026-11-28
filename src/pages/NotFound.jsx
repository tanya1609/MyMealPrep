import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container page" style={{ textAlign: "center", paddingTop: 120 }}>
      <p className="eyebrow">Error 404</p>
      <h1 style={{ marginTop: 12 }}>This page isn’t on the menu</h1>
      <p className="muted" style={{ marginTop: 12 }}>The page you’re looking for doesn’t exist or has been moved.</p>
      <div className="row" style={{ justifyContent: "center", marginTop: 24 }}>
        <Link to="/" className="btn btn-primary">Back to welcome</Link>
        <Link to="/explore" className="btn btn-ghost">Explore meals</Link>
      </div>
    </main>
  );
}

export default NotFound;
