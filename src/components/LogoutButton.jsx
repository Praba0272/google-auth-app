"use client";

import { destroyCookie } from "nookies";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FiLogOut } from "react-icons/fi";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    destroyCookie(null, "user_session");
    await signOut({ redirect: false });
    router.push("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-xl shadow-md transition-all"
    >
      <FiLogOut size={18} />
      Logout
    </button>
  );
}
