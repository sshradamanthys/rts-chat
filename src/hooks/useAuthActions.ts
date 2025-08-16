import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
} from "firebase/auth";

import type { AuthError } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
import { useAuth } from "reactfire";
import { useUserActions } from "./useUserActions";

interface AuthActionsResponse {
  success: boolean;
  error: AuthError | null;
}

export const useAuthActions = () => {
  const [loading, setLoading] = useState(false);

  const auth = useAuth();

  const { createOrUpdateUser } = useUserActions();

  const register = async (data: {
    email: string;
    password: string;
    displayName: string;
  }): Promise<AuthActionsResponse> => {
    setLoading(true);
    try {
      const currentUser = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      if (currentUser.user) {
        await updateProfile(currentUser.user, {
          displayName: data.displayName,
        });

        await createOrUpdateUser(currentUser.user);

        await currentUser.user.reload();
      }

      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;

      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  const login = async (data: {
    email: string;
    password: string;
  }): Promise<AuthActionsResponse> => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;

      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  // Logic to handle Google sign-in
  const loginWithGoogle = async (): Promise<AuthActionsResponse> => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const data = await signInWithPopup(auth, provider);

      await createOrUpdateUser(data.user);

      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;

      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<AuthActionsResponse> => {
    setLoading(true);
    try {
      await auth.signOut();
      return {
        success: true,
        error: null,
      };
    } catch (error) {
      const authError = error as AuthError;

      return {
        success: false,
        error: authError,
      };
    } finally {
      setLoading(false);
    }
  };

  return { loading, register, login, loginWithGoogle, logout };
};
