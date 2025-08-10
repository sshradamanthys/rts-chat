import { useAuthActions } from "@/hooks/useAuthActions";
import { useUser } from "reactfire";

export const DashboardPage = () => {
  const { data: user } = useUser();
  const { logout } = useAuthActions();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  return (
    <div>
      <h1>DASHBOARD</h1>
      <img src={user.photoURL || ""} width="100" alt="" />

      <pre>{JSON.stringify(user, null, 2)}</pre>

      <button onClick={logout}>sign out</button>
    </div>
  );
};
