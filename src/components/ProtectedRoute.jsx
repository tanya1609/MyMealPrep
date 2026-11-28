import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
/** Redirects unauthenticated visitors to /login. */
export default function ProtectedRoute({ children }) {
    const { user, ready } = useApp();
    const navigate = useNavigate();
    useEffect(() => {
        if (ready && !user)
            navigate("/login");
    }, [ready, user, navigate]);
    if (!ready || !user) {
        return (<div className="container page">
        <p className="muted">Checking your session…</p>
      </div>);
    }
    return <>{children}</>;
}
