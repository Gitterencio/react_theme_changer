import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ChatListPanel from './web-theme-app/components/chat/ChatListPanel'
import { ThemeProvider } from './web-theme-app/theme/ThemeProvider'
import { GlobalContainer } from './web-theme-app/theme/ui/GlobalUI'
createRoot(document.getElementById('root')!).render(
  <StrictMode>  
   <ThemeProvider>
    <GlobalContainer>
      <ChatListPanel />
      </GlobalContainer>
    </ThemeProvider>
  </StrictMode>,
)
  