"use client";

import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { parseCookies, setCookie } from "nookies";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    const cookies = parseCookies();
    if (cookies.user_session) router.push("/welcome");

    if (session?.user) {
      const data = JSON.stringify({
        email: session.user.email,
        token: session.accessToken,
      });
      setCookie(null, "user_session", data, {
        maxAge: 60 * 60 * 24 * 1,
        path: "/",
        secure: process.env.NODE_ENV === "production",
      });
      router.push("/welcome");
    }
  }, [session, router]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-blue-50">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome Back 👋
        </h1>
        <p className="text-gray-500 mb-8">
          Please sign in with your Google account to continue
        </p>

        <button
          onClick={() => signIn("google")}
          className="flex items-center justify-center w-full gap-3 bg-white border border-gray-300 text-gray-700 py-3 rounded-xl hover:bg-gray-50 shadow-sm hover:shadow-md transition-all"
        >
          <FcGoogle size={24} />
          <span className="font-medium">Sign in with Google</span>
        </button>
      </div>
    </main>
  );
}
