// /src/web-theme-app/components/chat/ChatListPanel.tsx
import React, { useContext } from 'react';
import styled from 'styled-components/native';
import { ThemeContext } from '../../theme/ThemeProvider';

// 1. Importas tus componentes globales
import { GlobalContainer, GlobalTitle, GlobalButton, GlobalButtonText } from '../../theme/ui/GlobalUI';

// 2. MÉTODO A (Herencia): Creas un componente local basado en el global.
// Aquí tomamos el GlobalButton, pero le agregamos un margen inferior solo para este panel.
const LocalChatButton = styled(GlobalButton)`

  margin-bottom: 12px;
  /* Podrías incluso cambiar el color base aquí si lo necesitaras: */
     background-color: ${(props) => props.theme.secondary};
`;

export default function ChatListPanel() {
  const { themeMode, setThemeMode } = useContext(ThemeContext);

  const toggleDarkMode = () => {
    if (themeMode.includes('red') || themeMode === 'darkRed') {
      setThemeMode(themeMode === 'darkRed' ? 'red' : 'darkRed');
    } else {
      setThemeMode(themeMode === 'dark' ? 'light' : 'dark');
    }
  };

  const toggleRedTheme = () => {
    setThemeMode(themeMode.includes('dark') ? 'darkRed' : 'red');
  };

  return (
    <GlobalContainer>
      {/* MÉTODO B (Estilo en línea): Usamos el GlobalTitle pero le inyectamos un margen rápido */}
      <GlobalTitle style={{ marginBottom: 24, textAlign: 'center' }}>
        Lista de Chats
      </GlobalTitle>

      {/* Usamos nuestro botón local que ya tiene el margen inferior incluido */}
      <GlobalButton onPress={toggleDarkMode}>
        <GlobalButtonText>Alternar Modo Oscuro</GlobalButtonText>
      </GlobalButton>

      <LocalChatButton onPress={toggleRedTheme}>
        <GlobalButtonText>Cambiar a Tema Rojo</GlobalButtonText>
      </LocalChatButton>
    </GlobalContainer>
  );
}