// import HalftoneHighlight from './effects/Halftone'
import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import useAnalytics from './hooks/useAnalytics'

const App = () => {
  useAnalytics() // tracks every page navigation automatically

  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/privacy-policy' element={<PrivacyPolicy />} />
    </Routes>
  )
}

export default App
