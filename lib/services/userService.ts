export interface User {
  id: string;
  username: string;
  password:  string; // Em um sistema real, nunca salvaríamos a senha em texto puro
  role: "admin" | "editor";
  createdAt: string;
}

const STORAGE_KEY = "vinicola_valedascolinas_users";

export const userService = {
  getUsers: (): User[] => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      // Inicializa com o usuário padrão se não houver nenhum
      const defaultUser: User = {
        id: "1",
        username: "admin",
        password: "vinicola2026",
        role: "admin",
        createdAt: new Date().toISOString()
      };
      const users = [defaultUser];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
      return users;
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Error parsing users from localStorage", e);
      return [];
    }
  },

  saveUser: (user: User): void => {
    if (typeof window === "undefined") return;
    const users = userService.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    
    if (index >= 0) {
      users[index] = user;
    } else {
      // Verifica se já existe um usuário com o mesmo nome
      if (users.some(u => u.username === user.username)) {
        throw new Error("Usuário já existe");
      }
      users.push(user);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  },

  deleteUser: (id: string): void => {
    if (typeof window === "undefined") return;
    const users = userService.getUsers();
    
    // Não permite excluir o último admin
    if (users.length <= 1) {
      throw new Error("Não é possível excluir o único usuário do sistema");
    }

    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  authenticate: (username: string, password: string): User | null => {
    const users = userService.getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    return user || null;
  }
};
