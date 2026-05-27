import { BrowserRouter } from 'react-router-dom'
import { ThemeSync } from './components/ThemeSync'
import { AppRoutes } from './routes'

function App() {
  return (
    <BrowserRouter>
      <ThemeSync />
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
