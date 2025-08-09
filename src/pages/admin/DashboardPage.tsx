import { useAuthActions } from "@/hooks/useAuthActions";
import { useUser } from "reactfire";

export const DashboardPage = () => {
  const { data: user } = useUser();
  const { logout } = useAuthActions();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  console.log(user?.toJSON());

  return (
    <div>
      <h1>DASHBOARD</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>

      <button onClick={logout}>sign out</button>
    </div>
  );
};
