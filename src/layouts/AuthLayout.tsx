import { Outlet } from "react-router";
import { useSigninCheck } from "reactfire";
import { Navigate } from "react-router";
import { Toaster } from "@/components/ui/sonner";

export const AuthLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  if (status === "loading" || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (status === "success" && signInCheckResult.signedIn) {
    return <Navigate to="/admin" replace={true} />;
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-md w-full my-8">
        <Outlet />
        <Toaster position="top-right" richColors />
      </div>
    </div>
  );
};

const AutenticatedLayout = () => {
  return (
    <div className="max-w-md w-full my-8">
      <Outlet />
      <Toaster position="top-right" richColors />
    </div>
  );
};
