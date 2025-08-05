import { Outlet } from "react-router";

export const PublicLayout = () => {
  return (
    <div>
      <h2>Pubic Layout</h2>
      <Outlet />
    </div>
  );
};
