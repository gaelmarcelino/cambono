
import { useState, useEffect, useRef } from 'react';
import {
    Waves,
    Menu,
    X,
    UserRound,
    ChevronDown,
    Package,
    Settings,
    LogOut
} from 'lucide-react';

import '../styles/Header.css';
import { supabase } from '../services/supabase';

const enlaces = [
    ['Inicio', 'inicio'],
    ['Nosotros', 'nosotros'],
    ['Productos', 'productos'],
    ['Origen', 'origen'],
    ['Contacto', 'contacto']
];

export default function Header() {

    const [abierto, setAbierto] = useState(false);
    const [perfilAbierto, setPerfilAbierto] = useState(false);
    const [sesion, setSesion] = useState(null);
    const [error, setError] = useState('');
    const [cargandoSesion, setCargandoSesion] = useState(true);
    const [cerrandoSesion, setCerrandoSesion] = useState(false);

    const perfilRef = useRef(null);

    useEffect(() => {

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange(
                (_evento, nuevaSesion) => {
                    setSesion(nuevaSesion);
                    setCargandoSesion(false);
                }
            );

        return () => subscription.unsubscribe();

    }, []);

    // Cerrar el desplegable al pulsar fuera
    useEffect(() => {

        function cerrarFuera(e) {
            if (
                perfilRef.current &&
                !perfilRef.current.contains(e.target)
            ) {
                setPerfilAbierto(false);
            }
        }

        function cerrarConEscape(e) {
            if (e.key === 'Escape') {
                setPerfilAbierto(false);
            }
        }

        document.addEventListener('pointerdown', cerrarFuera);
        document.addEventListener('keydown', cerrarConEscape);

        return () => {
            document.removeEventListener('pointerdown', cerrarFuera);
            document.removeEventListener('keydown', cerrarConEscape);
        };

    }, []);

    const usuario = sesion?.user;

    const nombre =
        usuario?.user_metadata?.full_name ||
        usuario?.user_metadata?.name ||
        usuario?.email?.split('@')[0] ||
        'Usuario';

    const primerNombre = nombre.trim().split(/\s+/)[0];

    const foto =
        usuario?.user_metadata?.avatar_url ||
        usuario?.user_metadata?.picture;

    async function cerrarSesion() {

        setError('');
        setCerrandoSesion(true);

        try {

            const { error } = await supabase.auth.signOut();

            if (error) {
                setError('No se pudo cerrar sesión.');
                return;
            }

            setPerfilAbierto(false);
            window.location.assign('/');

        } catch {
            setError('No se pudo cerrar sesión.');

        } finally {
            setCerrandoSesion(false);
        }
    }

    function Avatar({ grande = false }) {
        return (
            <span className={
                grande
                    ? 'perfil-avatar perfil-avatar-grande'
                    : 'perfil-avatar'
            }>
                {primerNombre.charAt(0).toUpperCase()}

                {foto && (
                    <img
                        src={foto}
                        alt=""
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                )}
            </span>
        );
    }

    return (
        <header className="cabecera">

            <a className="logo" href="/#inicio">
                <Waves size={36} />

                <span>
                    CAMBOÑO
                    <small>CONSERVAS DEL ATLÁNTICO</small>
                </span>
            </a>

            <button
                type="button"
                className="menu"
                aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={abierto}
                onClick={() => {
                    setAbierto(!abierto);
                    setPerfilAbierto(false);
                }}
            >
                {abierto ? <X /> : <Menu />}
            </button>

            <nav className={abierto ? 'nav abierto' : 'nav'}>

                {enlaces.map(([n, id]) => (
                    <a
                        key={id}
                        href={'/#' + id}
                        onClick={() => {
                            setAbierto(false);
                            setPerfilAbierto(false);
                        }}
                    >
                        {n}
                    </a>
                ))}

                {!cargandoSesion && (
                    sesion ? (

                        <div className="perfil" ref={perfilRef}>

                            <button
                                type="button"
                                className="perfil-boton"
                                aria-expanded={perfilAbierto}
                                aria-controls="perfil-desplegable"
                                onClick={() => {
                                    setPerfilAbierto(!perfilAbierto);
                                }}
                            >

                                <Avatar />

                                <span className="perfil-nombre">
                                    {primerNombre}
                                </span>

                                <ChevronDown
                                    size={16}
                                    className={
                                        perfilAbierto
                                            ? 'perfil-flecha girada'
                                            : 'perfil-flecha'
                                    }
                                />

                            </button>

                            {perfilAbierto && (

                                <div
                                    className="perfil-desplegable"
                                    id="perfil-desplegable"
                                >

                                    <div className="perfil-info">

                                        <Avatar grande />

                                        <div className="perfil-datos">
                                            <strong>{nombre}</strong>
                                            <span>{usuario?.email}</span>
                                        </div>

                                    </div>

                                    <div className="perfil-separador" />

                                    {/* Acceso a Mi perfil */}
                                    <button
                                        type="button"
                                        className="perfil-opcion"
                                        onClick={() => {
                                            setPerfilAbierto(false);
                                            setAbierto(false);
                                            window.location.assign('/mi-cuenta');
                                        }}
                                    >
                                        <UserRound size={18} />
                                        Mi perfil
                                    </button>

                                    <button
                                        type="button"
                                        className="perfil-opcion"
                                        disabled
                                    >
                                        <Package size={18} />
                                        Mis pedidos
                                    </button>

                                    <button
                                        type="button"
                                        className="perfil-opcion"
                                        disabled
                                    >
                                        <Settings size={18} />
                                        Configuración
                                    </button>

                                    <div className="perfil-separador" />

                                    <button
                                        type="button"
                                        className="perfil-opcion perfil-salir"
                                        onClick={cerrarSesion}
                                        disabled={cerrandoSesion}
                                    >
                                        <LogOut size={18} />

                                        {cerrandoSesion
                                            ? 'Cerrando sesión...'
                                            : 'Cerrar sesión'}
                                    </button>

                                    {error && (
                                        <span
                                            className="perfil-error"
                                            role="alert"
                                        >
                                            {error}
                                        </span>
                                    )}

                                </div>

                            )}

                        </div>

                    ) : (

                        <a
                            className="nav-login"
                            href="/login"
                            onClick={() => setAbierto(false)}
                        >
                            <UserRound size={17} />
                            Iniciar sesión
                        </a>

                    )
                )}

            </nav>

        </header>
    );
}
