import React, { createContext, useState } from 'react';
// Importamos el Provider nativo de la librería
import { ThemeProvider as StyledProvider } from 'styled-components/native';
import { lightTheme, darkTheme, redTheme, darkRedTheme } from './theme';

export const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [themeMode, setThemeMode] = useState('light'); // 'light', 'dark', 'red'

  // Seleccionamos el objeto de colores correcto
  const getTheme = () => {
    if (themeMode === 'dark') return darkTheme;
    if (themeMode === 'red') return redTheme;
     if (themeMode === 'darkRed') return darkRedTheme;
    return lightTheme;
  };

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode }}>
      {/* Este componente envuelve la app y le pasa los colores a todos los hijos mágicamente */}
      <StyledProvider theme={getTheme()}>
        {children}
      </StyledProvider>
    </ThemeContext.Provider>
  );
};