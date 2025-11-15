import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LevelSelect from './pages/LevelSelect'
import Game from './pages/Game'
import Results from './pages/Results'
import Tutorial from './pages/Tutorial'
import Layout from './components/layout/Layout'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<LevelSelect />} />
          <Route path="/game" element={<Game />} />
          <Route path="/results" element={<Results />} />
          <Route path="/tutorial" element={<Tutorial />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App

