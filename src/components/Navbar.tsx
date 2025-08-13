import {
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  User,
} from "lucide-react";
import { NavLink } from "react-router";
import { useAuthActions } from "../hooks/useAuthActions";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Chat", href: "/admin/chat", icon: MessageCircle },
  { name: "Profile", href: "/admin/profile", icon: User },
  { name: "Task", href: "/admin/task", icon: ClipboardCheck },
];

const Navbar = () => {
  const { logout } = useAuthActions();

  return (
    <header className="shadow-md border-b">
      <nav className="p-4 flex gap-4">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2",
                isActive ? "text-blue-400" : "text-muted-foreground"
              )
            }
            end
          >
            <item.icon />
            <span>{item.name}</span>
          </NavLink>
        ))}
        <Button onClick={logout} className="ml-auto">
          <LogOut />
          Logout
        </Button>
      </nav>
    </header>
  );
};
export default Navbar;
