import { Button } from "@/components/ui/button";
import { useAuthActions } from "@/hooks/useAuthActions";
import { useUser } from "reactfire";

export const DashboardPage = () => {
  const { data: user } = useUser();
  const { logout } = useAuthActions();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  return (
    <div className="flex flex-col gap-2 py-8 px-16 rounded-md bg-stone-800 text-stone-100">
      <h1 className="text-center my-2">Dashboard</h1>
      <img
        src={user.photoURL || ""}
        width="100"
        alt=""
        className="rounded-full"
      />

      <h2>Welcome {user!.displayName}</h2>
      <p>Email: {user!.email} </p>
      <p>ID: {user!.uid}</p>

      <Button onClick={logout} variant={"destructive"} className="mt-4 mb-2">
        sign out
      </Button>
    </div>
  );
};
