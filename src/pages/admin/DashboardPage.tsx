import { useAuthActions } from "@/hooks/useAuthActions";
import { useUser } from "reactfire";

export const DashboardPage = () => {
  const { data: user } = useUser();
  const { logout } = useAuthActions();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  console.log("User data:", user.displayName);

  return (
    <div>
      <h1>DASHBOARD</h1>
      <p>Welcome, {user?.displayName || "Guest"}</p>
      <p>Email: {user?.email || "Not provided"}</p>
      <button onClick={logout}>sign out</button>
    </div>
  );
};
