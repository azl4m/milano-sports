import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { defaultBusinessType } from './config/themeConfig'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function ThemedLayout() {
  return (
    <ThemeProvider>
      <Layout />
    </ThemeProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* No niche specified yet — land on the default storefront */}
        <Route path="/" element={<Navigate to={`/${defaultBusinessType}`} replace />} />

        {/* :businessType drives the entire theme — try /sports or /tech */}
        <Route path="/:businessType" element={<ThemedLayout />}>
          <Route index element={<Home />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
