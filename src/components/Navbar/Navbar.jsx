import './Navbar.css'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav>
            <a href="/treinos">Treinos</a>
            <a href="/personais">Personais</a>
            <a href="/alunos">Alunos</a>
        </nav>
    );
}

export default Navbar;