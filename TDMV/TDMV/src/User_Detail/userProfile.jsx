import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Ticket,
  Heart,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  X,
} from "lucide-react";

export default function UserProfile({ user, onLogout, open, setOpen }) {
  const navigate = useNavigate();

  const menuItems = [
    { name: "My Profile", path: "/profile", icon: UserRound },
    { name: "My Bookings", path: "/bookings", icon: Ticket },
    { name: "Wishlist", path: "/wishlist", icon: Heart },
    { name: "Notifications", path: "/notifications", icon: Bell },
    { name: "Account Settings", path: "/settings", icon: Settings },
    { name: "Help & Support", path: "/help", icon: HelpCircle },
  ];

  const handleLogout = () => {
    onLogout();
    setOpen(false);
    navigate("/");
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed right-0 top-0 z-50 h-full w-80 bg-slate-900 text-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-700 p-5">
          <h2 className="text-xl font-bold">My Account</h2>

          <button onClick={() => setOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="border-b border-slate-700 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600">
              <UserRound size={25} />
            </div>

            <div>
              <h3 className="font-semibold">
                {user?.username || "User"}
              </h3>
              <p className="text-sm text-slate-400">
                {user?.email || "Welcome to MovieHub"}
              </p>
            </div>
          </div>
        </div>

        <div className="p-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition hover:bg-indigo-600 hover:text-white"
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="absolute bottom-0 w-full border-t border-slate-700 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-400 hover:bg-red-500/10"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}