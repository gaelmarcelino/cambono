import { useState } from 'react';
import { Waves, Menu, X, UserRound } from 'lucide-react';
import '../styles/Header.css';
const enlaces = [['Inicio', 'inicio'], ['Nosotros', 'nosotros'], ['Productos', 'productos'], ['Origen', 'origen'], ['Contacto', 'contacto']];
export default function Header() {
    const [abierto, setAbierto] = useState(false);
    return (<header className="cabecera">
      <a className="logo" href="/#inicio">
        <Waves size={36}/>
        <span>CAMBOÑO<small>CONSERVAS DEL ATLÁNTICO</small>
        </span>
      </a>
      <button className="menu" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>{abierto ? <X /> : <Menu />}
      </button>
      <nav className={abierto ? 'nav abierto' : 'nav'}>{enlaces.map(([n, id]) => <a key={id} href={'/#' + id} onClick={() => setAbierto(false)}>{n}
        </a>)}
        <a className="nav-login" href="/login" onClick={() => setAbierto(false)}>
          <UserRound size={17}/> Iniciar sesión</a>
      </nav>
    </header>);
}
