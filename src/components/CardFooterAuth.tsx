import { useAuthActions } from "@/hooks/useAuthActions";
import { Button } from "./ui/button";
import { CardFooter } from "./ui/card";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Link } from "react-router";

interface Props {
  type: "login" | "register";
  loading: boolean;
}

const CardFooterAuth = ({ type, loading }: Props) => {
  const { loginWithGoogle } = useAuthActions();
  const handleClick = async () => {
    const result = await loginWithGoogle();

    if (result.success) {
      console.log("Login successful");
    } else {
      console.error("Login failed: ", result.error);
      toast.error("Login failed");
    }
  };

  const isLogin = type === "login";
  return (
    <CardFooter className="gap-4 flex flex-col items-center">
      <Button onClick={handleClick} className="w-full" disabled={loading}>
        <Mail className="mr-2" />
        {isLogin ? "Login with Google" : "Register with Google"}
      </Button>
      <p className="text-sm text-muted-foreground text-center">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <Link
          to={isLogin ? "/auth/register" : "/auth/login"}
          className="text-primary underline-offset-4 hover:underline"
        >
          <Button variant="link" className="p-0 h-auto font-normal">
            {isLogin ? "Register" : "Login"}
          </Button>
        </Link>
      </p>
    </CardFooter>
  );
};

export default CardFooterAuth;
