"use client";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/admin/login");
  };

  return (
    <div className="bg-gray-800 text-white p-4 flex justify-between">
      <span className="font-bold">Admin Catering</span>
      <button
        onClick={logout}
        className="bg-red-600 px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}
