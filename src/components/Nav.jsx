import './Nav.css'
import { Link } from 'react-router-dom'

function Nav() {
    return (
    <>  
            <div className="link">
            <Link to="/ALUNOS">ALUNOS</Link>
            <Link to="/PERSONAIS">PERSONAIS</Link>
            <Link to="/TREINOS">TREINOS</Link>
            </div>
    </>
    )
}

export default Nav;