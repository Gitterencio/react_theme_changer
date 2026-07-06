import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ChatListPanel from './web-theme-app/components/chat/ChatListPanel'
import { ThemeProvider } from './web-theme-app/theme/ThemeProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  
   <ThemeProvider>
      <ChatListPanel />
    </ThemeProvider>

  </StrictMode>,
)
  