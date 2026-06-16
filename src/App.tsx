import { Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { CustomCursor } from './effects/CustomCursor'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import useAnalytics from './hooks/useAnalytics'

const App = () => {
  useAnalytics() // tracks every page navigation automatically
  useSmoothScroll()

  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/privacy-policy' element={<PrivacyPolicy />} />
      </Routes>
    </>
  )
}

export default App
