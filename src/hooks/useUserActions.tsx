import type { User } from "firebase/auth";
import { useFirestore } from "reactfire";
import { doc, setDoc } from "firebase/firestore";
import type { UserDb } from "@/schemas/UserSchema";

export const useUserActions = () => {
  const db = useFirestore();

  // User -> User Session (firebase)
  const createOrUpdateUser = async (user: User) => {
    if (!user) throw new Error("User not found");

    // Document Reference
    const userRef = doc(db, "users", user.uid);

    const userData: UserDb = {
      uid: user.uid,
      email: user.email || "",
      displayName: user.displayName || "",
      photoURL: user.photoURL || "",
    };

    return await setDoc(userRef, userData, {
      merge: true,
    });
  };

  return {
    createOrUpdateUser,
  };
};
