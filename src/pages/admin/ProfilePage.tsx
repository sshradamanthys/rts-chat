import FormProfile from "@/components/profile/FormProfile";
import { useUser } from "reactfire";

export const ProfilePage = () => {
  const { data: user } = useUser();

  if (!user) {
    return <div className="text-center">Loading user data...</div>;
  }
  return (
    <div>
      <h1 className="text-3xl text-center">Profile</h1>
      <FormProfile user={user} />
    </div>
  );
};
