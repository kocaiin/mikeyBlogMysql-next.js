"use client";
import { useState } from "react";

export default function Login() {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      document.cookie = `adminToken=1; path=/`;
      window.location.href = "/admin";
    } else {
      alert("Wrong password");
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h2 className="text-2xl mb-4">Admin Login</h2>
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        className="border px-4 py-2"
        placeholder="Admin password"
      />
      <button onClick={handleLogin} className="mt-4 bg-black text-white px-6 py-2">
        Login
      </button>
    </div>
  );
}
