import { useAuth } from "reactfire";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

export const RegisterPage = () => {
  const auth = useAuth();
  const handleClick = async () => {
    // Logic to handle Google sign-in
    console.log("Signin with Google clicked");
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);

      console.log("User signed in:");
    } catch (error) {
      console.error("Error signing in with Google:", error);
    }
  };

  return (
    <div>
      <h1>REGISTER</h1>
      <button onClick={handleClick}>signin with google</button>
    </div>
  );
};
