import Navbar from "@/components/Navbar";
import { useSigninCheck } from "reactfire";
import { Navigate, Outlet } from "react-router";

export const AdminLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  if (status === "loading" || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (status === "success" && !signInCheckResult.signedIn) {
    return <Navigate to="/auth/login" replace={true} />;
  }
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <Outlet />
      </div>
    </>
  );
};
