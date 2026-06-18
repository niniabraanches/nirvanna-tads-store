import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(
    localStorage.getItem("usuario")
  );

  function login(email, senha) {
    if (
      (email === "nirvanna@rock.com" &&
        senha === "123456") ||
      (email === "cliente@rock.com" &&
        senha === "123456")
    ) {
      localStorage.setItem(
        "usuario",
        email
      );

      setUsuario(email);

      return true;
    }

    return false;
  }

  function logout() {
    localStorage.removeItem(
      "usuario"
    );

    setUsuario(null);
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        login,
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