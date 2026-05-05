import { Routes, Route } from 'react-router-dom'
import SmoothProvider from './components/SmoothProvider.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Home from './pages/Home.jsx'
import VeloraPage from './pages/projects/VeloraPage.jsx'
import HeartDiseasePage from './pages/projects/HeartDiseasePage.jsx'
import DiaPredictPage from './pages/projects/DiaPredictPage.jsx'

export default function App() {
  return (
    <SmoothProvider>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/velora" element={<VeloraPage />} />
        <Route path="/projects/heart-disease" element={<HeartDiseasePage />} />
        <Route path="/projects/ai-proctoring" element={<DiaPredictPage />} />
      </Routes>
    </SmoothProvider>
  )
}
