import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // REGISTER
  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
  };

  // LOGIN
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (user) => user.email === email && user.password === password,
    );

    if (!foundUser) return false;

    // create session
    const session = {
      user: foundUser,
      expiry: Date.now() + 5 * 60 * 1000,
    };

    localStorage.setItem("session", JSON.stringify(session));

    setUser(foundUser);

    return true;
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("session");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
