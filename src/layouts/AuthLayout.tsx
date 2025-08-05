import { Outlet } from "react-router";

export const AuthLayout = () => {
  return (
    <div>
      <h2>Auth Layout</h2>
      <Outlet />
    </div>
  );
};
