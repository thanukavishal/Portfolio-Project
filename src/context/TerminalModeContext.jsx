import React, { createContext, useContext, useState } from 'react';

const TerminalModeContext = createContext({
  terminalMode: false,
  toggleTerminalMode: () => {},
});

export function TerminalModeProvider({ children }) {
  const [terminalMode, setTerminalMode] = useState(false);

  const toggleTerminalMode = () => setTerminalMode((prev) => !prev);

  return (
    <TerminalModeContext.Provider value={{ terminalMode, toggleTerminalMode }}>
      {children}
    </TerminalModeContext.Provider>
  );
}

export function useTerminalMode() {
  return useContext(TerminalModeContext);
}
