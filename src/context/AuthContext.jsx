import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Restore session
  useEffect(() => {
    const savedUser =
      localStorage.getItem("pwaniUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Login
  const login = (email, password) => {
    const fakeUser = {
      id: 1,
      name: "Abdalla Msema",
      email,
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

export function useAuth() {
  return useContext(AuthContext);
}