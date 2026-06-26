import {
  useState,
} from "react";

import AuthContext from "./authContextValue";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser =
      localStorage.getItem("pwaniUser");

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return null;
  });

  // Login
  const login = (email, password) => {
    const fakeUser = {
      id: 1,
      name: "Abdalla Msema",
      email,
      password,
    };

    setUser(fakeUser);

    localStorage.setItem(
      "pwaniUser",
      JSON.stringify(fakeUser)
    );
  };

  // Register
  const register = (name, email, password) => {
    const fakeUser = {
      id: 1,
      name,
      email,
      password,
    };

    setUser(fakeUser);

    localStorage.setItem(
      "pwaniUser",
      JSON.stringify(fakeUser)
    );
  };

  // Logout
  const logout = () => {
    setUser(null);

    localStorage.removeItem("pwaniUser");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
