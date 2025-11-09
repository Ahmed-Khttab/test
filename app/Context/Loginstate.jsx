"use client";
import { createContext, useContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [loginState, setLoginState] = useState(false);

  return (
    <ThemeContext.Provider value={{ loginState, setLoginState }}>
      {children}
    </ThemeContext.Provider>
  );
}