import { useState } from "react";
import { useUser } from "reactfire";
import { updateProfile } from "firebase/auth";
import { useUserActions } from "./useUserActions";

export const useProfileActions = () => {
  const [loading, setLoading] = useState(false);
  const { data: user } = useUser();
  const { createOrUpdateUser } = useUserActions();

  const updateProfileData = async (data: {
    displayName?: string;
    photoURL?: string;
  }) => {
    if (!user) {
      throw new Error("User not found");
    }
    setLoading(true);

    try {
      await updateProfile(user, {
        displayName: data.displayName || user.displayName,
        photoURL: data.photoURL || user.photoURL,
      });

      await createOrUpdateUser({ ...user, ...data });

      return {
        success: true,
      };
    } catch (error) {
      console.error("Error updating profile: ", error);

      return {
        success: false,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    updateProfileData,
  };
};
