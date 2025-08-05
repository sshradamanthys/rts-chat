import { Outlet } from "react-router";

export const RootLayout = () => {
  return (
    <div>
      <h2>Root Layout</h2>
      <Outlet />
    </div>
  );
};
