
import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);



function generateID(size = 8) 
{
  let id = ''

  const letters = 'abcdefghijklmnopqrstuvwxyz0123456789'

  for(let i =0; i < size; i++) 
  {
    const rand = Math.floor(Math.random()*letters.length)
    id += letters[rand]
  }

  return id;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(() => {
    const local = localStorage.getItem("kzl_users");

    return local ? JSON.parse(local) : [];
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem("kzl_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Check for existing session in localStorage
    localStorage.setItem("kzl_users", JSON.stringify(users));
  }, [users]);

  const login = (email, password) => {
    // Mock authentication - in production, this would call an API

    const foundUser = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (foundUser) {
      const userData = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
      };
      setUser(userData);
      localStorage.setItem("kzl_user", JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: "Invalid email or password" };
  };

  const register =  (email, password, name) => {

    const foundUser = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!foundUser) {
      const userData = {
        id: generateID(),
        email: email,
        name: name,
        password: password
      };

      setUsers([...users, userData])

      return {success: true, error: ""}
  }else 
  {

    return {success: false, error: "User already exists"}

  }
}

  const logout = () => {
    setUser(null);
    localStorage.removeItem("kzl_user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
