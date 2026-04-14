"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { News, newsService } from "@/lib/services/newsService";
import { User, userService } from "@/lib/services/userService";
import dynamic from "next/dynamic";
import Image from "next/image";

// Load NewsEditor only on client-side
const NewsEditor = dynamic(
  () => import("@/components/admin/NewsEditor"),
  { ssr: false }
);

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"news" | "users">("news");
  const [news, setNews] = useState<News[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentNews, setCurrentNews] = useState<Partial<News>>({});
  const [currentUser, setCurrentUser] = useState<Partial<User>>({});
  const [isUserEditing, setIsUserEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    const userJson = localStorage.getItem("current_user");
    
    if (!auth || !userJson) {
      router.push("/admin/login");
    } else {
      setLoggedInUser(JSON.parse(userJson));
      Promise.resolve().then(() => {
        setNews(newsService.getNews());
        setUsers(userService.getUsers());
        setIsLoading(false);
      });
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    localStorage.removeItem("current_user");
    router.push("/admin/login");
  };

  // --- News Handlers ---
  const handleCreateNewNews = () => {
    setCurrentNews({
      id: crypto.randomUUID(),
      title: "",
      summary: "",
      date: new Date().toISOString(),
      author: loggedInUser?.username || "Admin",
      content: undefined,
      imageUrl: ""
    });
    setIsEditing(true);
  };

  const handleEditNews = (item: News) => {
    setCurrentNews({ ...item });
    setIsEditing(true);
  };

  const handleDeleteNews = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta notícia?")) {
      newsService.deleteNews(id);
      setNews(newsService.getNews());
    }
  };

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentNews.title) return;

    const newsToSave: News = {
      ...currentNews as News,
      slug: newsService.createSlug(currentNews.title),
      date: currentNews.date || new Date().toISOString()
    };

    newsService.saveNews(newsToSave);
    setNews(newsService.getNews());
    setIsEditing(false);
    alert("Notícia salva com sucesso!");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentNews(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  // --- User Handlers ---
  const handleCreateNewUser = () => {
    if (loggedInUser?.role !== "admin") {
      alert("Apenas administradores podem criar usuários");
      return;
    }
    setCurrentUser({
      id: crypto.randomUUID(),
      username: "",
      password: "",
      role: "editor",
      createdAt: new Date().toISOString()
    });
    setIsUserEditing(true);
  };

  const handleDeleteUser = (id: string) => {
    if (loggedInUser?.role !== "admin") {
      alert("Apenas administradores podem excluir usuários");
      return;
    }
    if (confirm("Tem certeza que deseja excluir este usuário?")) {
      try {
        userService.deleteUser(id);
        setUsers(userService.getUsers());
      } catch (e: any) {
        alert(e.message);
      }
    }
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser.username || !currentUser.password) return;

    try {
      userService.saveUser(currentUser as User);
      setUsers(userService.getUsers());
      setIsUserEditing(false);
      alert("Usuário salvo com sucesso!");
    } catch (e: any) {
      alert(e.message);
    }
  };

  if (isLoading) return <div className="p-10 text-center">Carregando...</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Image src="/img/logo.png" alt="Logo" width={40} height={40} />
            <h1 className="text-xl font-bold text-[#3D0000]">Dashboard Admin</h1>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-sm text-gray-500">Olá, <strong>{loggedInUser?.username}</strong> ({loggedInUser?.role})</span>
            <button 
              onClick={handleLogout}
              className="text-gray-600 hover:text-red-600 font-medium text-sm transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 mt-8">
        {/* Navigation Tabs */}
        {!isEditing && !isUserEditing && (
          <div className="flex gap-4 mb-8 border-b">
            <button
              onClick={() => setActiveTab("news")}
              className={`pb-2 px-4 font-medium transition-all ${activeTab === "news" ? "border-b-2 border-[#3D0000] text-[#3D0000]" : "text-gray-400 hover:text-gray-600"}`}
            >
              Notícias
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`pb-2 px-4 font-medium transition-all ${activeTab === "users" ? "border-b-2 border-[#3D0000] text-[#3D0000]" : "text-gray-400 hover:text-gray-600"}`}
            >
              Usuários
            </button>
          </div>
        )}

        {/* NEWS SECTION */}
        {activeTab === "news" && (
          !isEditing ? (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gerenciar Notícias</h2>
                <button
                  onClick={handleCreateNewNews}
                  className="bg-[#3D0000] text-white px-5 py-2.5 rounded-lg font-bold hover:bg-[#2A0000] transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-plus"></i> Nova Notícia
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600">Título</th>
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600">Data</th>
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {news.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="px-6 py-10 text-center text-gray-400">
                          Nenhuma notícia cadastrada ainda.
                        </td>
                      </tr>
                    ) : (
                      news.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-800">{item.title}</div>
                            <div className="text-xs text-gray-400 mt-0.5">/{item.slug}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {new Date(item.date).toLocaleDateString("pt-BR")}
                          </td>
                          <td className="px-6 py-4 text-right space-x-3">
                            <button
                              onClick={() => handleEditNews(item)}
                              className="text-[#DBB579] hover:text-[#C5A36D] font-medium text-sm"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteNews(item.id)}
                              className="text-red-500 hover:text-red-700 font-medium text-sm"
                            >
                              Excluir
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <div className="flex justify-between items-center mb-8 pb-4 border-b">
                <h2 className="text-2xl font-bold text-gray-800">
                  {currentNews.id && news.some(n => n.id === currentNews.id) ? "Editar Notícia" : "Nova Notícia"}
                </h2>
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <i className="fa-solid fa-xmark text-2xl"></i>
                </button>
              </div>

              <form onSubmit={handleSaveNews} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                      <input
                        type="text"
                        value={currentNews.title || ""}
                        onChange={(e) => setCurrentNews(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#DBB579] border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Resumo (Para o card)</label>
                      <textarea
                        value={currentNews.summary || ""}
                        onChange={(e) => setCurrentNews(prev => ({ ...prev, summary: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#DBB579] border-transparent h-24 resize-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Imagem de Destaque</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#DBB579]/10 file:text-[#3D0000] hover:file:bg-[#DBB579]/20 cursor-pointer"
                      />
                      {currentNews.imageUrl && (
                        <div className="mt-4 relative h-40 w-full rounded-lg overflow-hidden border">
                          <Image src={currentNews.imageUrl} alt="Preview" fill className="object-cover" />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-gray-700">Conteúdo da Notícia</label>
                    <NewsEditor 
                      initialContent={currentNews.content}
                      onChange={(content) => setCurrentNews(prev => ({ ...prev, content }))}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-6 border-t">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#3D0000] text-white rounded-lg font-bold hover:bg-[#2A0000] transition-colors"
                  >
                    Salvar Notícia
                  </button>
                </div>
              </form>
            </div>
          )
        )}

        {/* USERS SECTION */}
        {activeTab === "users" && (
          !isUserEditing ? (
            <>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Gerenciar Usuários</h2>
                <button
                  onClick={handleCreateNewUser}
                  className="bg-[#3D0000] text-white px-5 py-2.5 rounded-lg font-bold hover:bg-[#2A0000] transition-colors flex items-center gap-2 disabled:opacity-50"
                  disabled={loggedInUser?.role !== "admin"}
                >
                  <i className="fa-solid fa-user-plus"></i> Novo Usuário
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600">Usuário</th>
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600">Nível</th>
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600">Criação</th>
                      <th className="px-6 py-4 font-semibold text-sm text-gray-600 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-800">{item.username}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${item.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                            {item.role.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(item.id)}
                            className="text-red-500 hover:text-red-700 font-medium text-sm disabled:opacity-50"
                            disabled={loggedInUser?.role !== "admin" || item.id === loggedInUser?.id}
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-2xl mx-auto">
              <div className="flex justify-between items-center mb-8 pb-4 border-b">
                <h2 className="text-2xl font-bold text-gray-800">Novo Usuário</h2>
                <button
                  onClick={() => setIsUserEditing(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <i className="fa-solid fa-xmark text-2xl"></i>
                </button>
              </div>

              <form onSubmit={handleSaveUser} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                  <input
                    type="text"
                    value={currentUser.username || ""}
                    onChange={(e) => setCurrentUser(prev => ({ ...prev, username: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#DBB579] border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Senha Inicial</label>
                  <input
                    type="password"
                    value={currentUser.password || ""}
                    onChange={(e) => setCurrentUser(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#DBB579] border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nível de Acesso</label>
                  <select
                    value={currentUser.role || "editor"}
                    onChange={(e) => setCurrentUser(prev => ({ ...prev, role: e.target.value as any }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#DBB579] border-transparent"
                  >
                    <option value="editor">Editor (Só Notícias)</option>
                    <option value="admin">Administrador (Tudo)</option>
                  </select>
                  <p className="text-xs text-gray-400 mt-2">Apenas Administradores podem gerenciar outros usuários.</p>
                </div>

                <div className="flex justify-end gap-4 pt-6 border-t">
                  <button
                    type="button"
                    onClick={() => setIsUserEditing(false)}
                    className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#3D0000] text-white rounded-lg font-bold hover:bg-[#2A0000] transition-colors"
                  >
                    Salvar Usuário
                  </button>
                </div>
              </form>
            </div>
          )
        )}
      </main>
    </div>
  );
}
