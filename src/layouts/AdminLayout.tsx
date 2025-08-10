import Navbar from "@/components/Navbar";
import { useSigninCheck } from "reactfire";
import { Navigate, Outlet } from "react-router";
import { Toaster } from "@/components/ui/sonner";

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
      <div className="max-w-md w-full">
        <Outlet />
        <Toaster position="top-right" richColors />
      </div>
    </>
  );
};
