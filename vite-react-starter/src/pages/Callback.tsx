import { useUser } from "@clavex/react";
import { Navigate, Link } from "react-router-dom";

// ClavexProvider owns PKCE and state verification. Never redeem the code twice.
export default function Callback() {
  const { isSignedIn } = useUser();
  if (isSignedIn) return <Navigate to="/dashboard" replace />;
  return <p>Completing sign in… <Link to="/" replace>Return home</Link></p>;
}
