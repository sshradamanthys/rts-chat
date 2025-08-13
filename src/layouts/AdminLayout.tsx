import Navbar from "@/components/Navbar";
import { useSigninCheck, useUser } from "reactfire";
import { Navigate, Outlet } from "react-router";
import { Toaster } from "@/components/ui/sonner";
import { Suspense } from "react";

export const AdminLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  if (status === "loading" || !hasEmitted) {
    return <div>Loading...</div>;
  }

  if (status === "success" && !signInCheckResult.signedIn) {
    return <Navigate to="/auth/login" replace={true} />;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthenticatedLayout />
    </Suspense>
  );
};

const AuthenticatedLayout = () => {
  useUser({
    suspense: true,
  });

  return (
    <div>
      <Navbar />
      <div className="max-w-md w-full mt-16 mx-auto">
        <Outlet />
        <Toaster position="top-right" richColors />
      </div>
    </div>
  );
};
