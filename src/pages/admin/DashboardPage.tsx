import { useAuth, useUser } from "reactfire";

export const DashboardPage = () => {
  const auth = useAuth();
  const { data: user } = useUser();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  console.log("User data:", user.displayName);

  return (
    <div>
      <h1>DASHBOARD</h1>
      <p>Welcome, {user?.displayName || "Guest"}</p>
      <p>Email: {user?.email || "Not provided"}</p>
      <button onClick={() => auth.signOut()}>sign out</button>
    </div>
  );
};
