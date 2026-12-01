"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authService } from "../services/authService";

export default function Register() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");

  const register = async (e) => {
    e.preventDefault();

    console.log({ email, password, role });

    const result = await authService.register({ email, password, role });

    if (!result.status) {
      alert(result.message);
      return;
    }

    alert("Registration successful");

    router.push("/login");
  };

  return (
    <div
      className="
      flex
      min-h-screen
      items-center
      justify-center
      bg-gray-100"
    >
      <form
        onSubmit={register}
        className="
        w-96
        rounded-lg
        bg-white
        p-6
        shadow"
      >
        <h1
          className="
          mb-4
          text-2xl
          font-bold"
        >
          Register
        </h1>

        <input
          type="email"
          className="
          mb-3
          w-full
          rounded
          border
          p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="
          mb-3
          w-full
          rounded
          border
          p-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* <select
          className="
          mb-4
          w-full
          rounded
          border
          p-2"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="employee">Employee</option>
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select> */}

        <button
          type="submit"
          className="
          w-full
          rounded
          bg-green-600
          p-2
          text-white"
        >
          Register
        </button>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="
          mt-3
          w-full
          rounded
          bg-gray-600
          p-2
          text-white"
        >
          Back to Login
        </button>
      </form>
    </div>
  );
}
