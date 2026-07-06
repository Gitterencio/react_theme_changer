import React, { createContext, useState } from 'react';
// Importamos el Provider nativo de la librería
import { ThemeProvider as StyledProvider } from 'styled-components/native';
import { getThemeChange } from './theme';

export const ThemeContext = createContext<any>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [themeColor, setThemeColor] = useState('default');
  const [themeDark, setThemeDark] = useState(false);
  // Seleccionamos el objeto de colores correcto
  const getTheme = () => {
   return getThemeChange(themeColor,themeDark)
  };

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor,themeDark, setThemeDark }}>
      {/* Este componente envuelve la app y le pasa los colores a todos los hijos mágicamente */}
      <StyledProvider theme={getTheme()}>
        {children}
      </StyledProvider>
    </ThemeContext.Provider>
  );
};