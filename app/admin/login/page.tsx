"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { userService } from "@/lib/services/userService";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = userService.authenticate(username, password);
    
    if (user) {
      localStorage.setItem("admin_auth", "true");
      localStorage.setItem("current_user", JSON.stringify(user));
      router.push("/admin/dashboard");
    } else {
      setError("Usuário ou senha inválidos");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-5">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <Image
            src="/img/logo.png"
            alt="Vinícola Vale das Colinas"
            width={120}
            height={120}
            className="mb-4"
          />
          <h1 className="text-2xl font-bold text-[#3D0000]">Painel Administrativo</h1>
          <p className="text-gray-500 text-sm mt-1">Entre para gerenciar as novidades</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center font-medium">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Usuário
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DBB579] focus:border-transparent outline-none transition-all"
              placeholder="Digite seu usuário"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#DBB579] focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#3D0000] text-white font-bold py-2.5 rounded-lg hover:bg-[#2A0000] transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
