// /src/web-theme-app/components/chat/ChatListPanel.tsx
import React, { useContext } from 'react';
import styled from 'styled-components/native';
import { ThemeContext } from '../../theme/ThemeProvider';

// 1. Importas tus componentes globales
import { GlobalContainer, GlobalTitle, GlobalButton, GlobalButtonText } from '../../theme/ui/GlobalUI';
import { themeList } from '../../theme/theme';

// 2. MÉTODO A (Herencia): Creas un componente local basado en el global.
// Aquí tomamos el GlobalButton, pero le agregamos un margen inferior solo para este panel.
const LocalChatButton = styled(GlobalButton)`

  margin-bottom: 12px;
  /* Podrías incluso cambiar el color base aquí si lo necesitaras: */
     background-color: ${(props) => props.theme.secondary};
`;

export default function ChatListPanel() {
  const { themeColor, setThemeColor,themeDark, setThemeDark } = useContext(ThemeContext);

  const toggleDarkMode = () => {
    setThemeDark(!themeDark)
  };
  const toggleColorTheme = (color:string) => {
     setThemeColor(color);
  };

  return (
    <>
      {/* MÉTODO B (Estilo en línea): Usamos el GlobalTitle pero le inyectamos un margen rápido */}
      <GlobalTitle style={{ marginBottom: 24, textAlign: 'center' }}>
        Lista de Chats
      </GlobalTitle>

      {/* Usamos nuestro botón local que ya tiene el margen inferior incluido */}
      <GlobalButton onPress={toggleDarkMode}>
        <GlobalButtonText>Alternar Modo Oscuro</GlobalButtonText>
      </GlobalButton>

{Object.keys(themeList).map((themeKey) => (
  <LocalChatButton 
    key={themeKey} 
    onPress={() => toggleColorTheme(themeKey)}
  >
    <GlobalButtonText>Cambiar a Tema {themeKey}</GlobalButtonText>
  </LocalChatButton>
))}
     
    </>
  );
}