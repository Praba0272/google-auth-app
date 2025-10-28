import { cookies } from "next/headers";
import LogoutButton from "@/components/LogoutButton";
import { FcGoogle } from "react-icons/fc";

export default async function WelcomePage() {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get("user_session");
  const userData = userCookie ? JSON.parse(userCookie.value) : null;

  if (!userData?.email) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-blue-50">
        <div className="bg-white p-10 rounded-2xl shadow-2xl text-center border border-gray-100">
          <p className="text-gray-600 mb-4 text-lg">
            You are not logged in.
          </p>
          <a
            href="/login"
            className="inline-block bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition"
          >
            Go to Login
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-blue-50">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center border border-gray-100">
        <div className="flex justify-center mb-6">
          <FcGoogle size={48} />
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          Signed in as <span className="font-medium text-gray-800">{userData.email}</span>
        </p>

        <div className="flex justify-center">
          <LogoutButton />
        </div>

        <p className="mt-10 text-xs text-gray-400">
          You are authenticated via Google OAuth.
        </p>
      </div>
    </main>
  );
}
