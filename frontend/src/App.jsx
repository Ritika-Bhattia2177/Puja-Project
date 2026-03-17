import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Pujas from './pages/Pujas'
import Samagri from './pages/Samagri'
import About from './pages/About'
import Contact from './pages/Contact'
import Horoscope from './pages/Horoscope'
import Panchang from './pages/Panchang'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pujas" element={<Pujas />} />
        <Route path="/samagri" element={<Samagri />} />
        <Route path="/horoscope" element={<Horoscope />} />
        <Route path="/panchang" element={<Panchang />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  )
}

export default App
