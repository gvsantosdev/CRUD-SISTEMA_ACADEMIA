import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Dashboard from './pages/dashboard/Dashboard.jsx'
import Treinos from './pages/Treinos/Treinos.jsx'
import Nav from './components/Nav.jsx'

function App() {

  return (
    <>
      <BrowserRouter>
      {/* O Menu fica fora do Routes para aparecer em todas as páginas */}
      <Nav />

      {/* O Routes decide qual tela mostrar dependendo da URL */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/personais" element={<Personais />} />
        <Route path="/treinos" element={<Treinos />} />
        <Route path="/alunos" element={<Alunos />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
