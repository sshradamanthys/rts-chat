import { useState } from "react";
import { useUser } from "reactfire";
import { updateProfile } from "firebase/auth";

export const useProfileActions = () => {
  const [loading, setLoading] = useState(false);
  const { data: user } = useUser();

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

      await user.reload();

      return {
        success: true,
        error: null,
      };
    } catch (error) {
      console.error("Error updating profile: ", error);

      return {
        success: false,
        error,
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
