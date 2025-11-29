import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Import the provider
import { TodoProvider } from './context/TodoContext.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <TodoProvider>
      <App />
    </TodoProvider>
  </StrictMode>,
)
