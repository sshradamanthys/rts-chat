import { Navigate, Outlet } from "react-router";
import { useSigninCheck } from "reactfire";

export const AdminLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  if (status === "loading" || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (status === "success" && !signInCheckResult.signedIn) {
    return <Navigate to="/auth/login" replace={true} />;
  }
  return (
    <div>
      <h2>Admin Layout</h2>
      <Outlet />
    </div>
  );
};
