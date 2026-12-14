import { useState, useEffect } from 'react';
import { Waves, Menu, X, UserRound } from 'lucide-react';
import '../styles/Header.css';
import { supabase } from '../services/supabase';
const enlaces = [['Inicio', 'inicio'], ['Nosotros', 'nosotros'], ['Productos', 'productos'], ['Origen', 'origen'], ['Contacto', 'contacto']];
export default function Header() {
    const [abierto, setAbierto] = useState(false);
    const [sesion, setSesion] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_evento, nuevaSesion) => setSesion(nuevaSesion)
        );
        return () => subscription.unsubscribe();
    }, []);

    async function cerrarSesion() {
        const { error } = await supabase.auth.signOut();
        if (error) {
            setError('No se pudo cerrar sesión.');
            return;
        }
        window.location.assign('/');
    }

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
        {sesion ? (
          <button type="button" className="nav-login" onClick={cerrarSesion}>
            <UserRound size={17}/> Cerrar sesión
          </button>
        ) : (
          <a className="nav-login" href="/login" onClick={() => setAbierto(false)}>
            <UserRound size={17}/> Iniciar sesión
          </a>
        )}
        {error && <span role="alert">{error}</span>}
      </nav>
    </header>);
}
