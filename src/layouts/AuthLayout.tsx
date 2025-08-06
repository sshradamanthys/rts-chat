import { Outlet } from "react-router";
import { useSigninCheck } from "reactfire";
import { Navigate } from "react-router";

export const AuthLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  if (status === "loading" || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (status === "success" && signInCheckResult.signedIn) {
    return <Navigate to="/admin" replace={true} />;
  }
  return (
    <div>
      <h2>Auth Layout</h2>
      <Outlet />
    </div>
  );
};
