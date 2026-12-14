
import { useState, useEffect } from 'react';
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    LogOut,
    Save,
    ArrowLeft,
    CheckCircle
} from 'lucide-react';

import { supabase } from '../services/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/MiCuenta.css';

export default function MiCuenta() {

    const [usuario, setUsuario] = useState(null);
    const [nombre, setNombre] = useState('');
    const [telefono, setTelefono] = useState('');
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {

        async function cargarUsuario() {

            try {
                const { data, error } = await supabase.auth.getUser();

                if (error || !data.user) {
                    window.location.replace('/login');
                    return;
                }

                const user = data.user;

                setUsuario(user);

                setNombre(
                    user.user_metadata?.full_name ||
                    user.user_metadata?.name ||
                    ''
                );

                setTelefono(
                    user.user_metadata?.telefono || ''
                );

            } catch {
                setError('No se pudo cargar tu cuenta.');
            } finally {
                setCargando(false);
            }
        }

        cargarUsuario();

        const { data: { subscription } } =
            supabase.auth.onAuthStateChange((evento) => {
                if (evento === 'SIGNED_OUT') {
                    window.location.replace('/login');
                }
            });

        return () => subscription.unsubscribe();

    }, []);

    async function guardarCambios(e) {

        e.preventDefault();

        setGuardando(true);
        setMensaje('');
        setError('');

        try {

            const { data, error } = await supabase.auth.updateUser({
                data: {
                    full_name: nombre.trim(),
                    telefono: telefono.trim()
                }
            });

            if (error) {
                setError('No se pudieron guardar los cambios.');
                return;
            }

            setUsuario(data.user);
            setMensaje('Tus datos se han actualizado correctamente.');

        } catch {
            setError('Ha ocurrido un error. Inténtalo de nuevo.');

        } finally {
            setGuardando(false);
        }
    }

    async function cerrarSesion() {

        setError('');

        try {
            const { error } = await supabase.auth.signOut();

            if (error) {
                setError('No se pudo cerrar sesión.');
                return;
            }

            window.location.replace('/');

        } catch {
            setError('No se pudo cerrar sesión.');
        }
    }

    const foto =
        usuario?.user_metadata?.avatar_url ||
        usuario?.user_metadata?.picture;

    const inicial = (
        nombre.trim() ||
        usuario?.email ||
        'U'
    ).charAt(0).toUpperCase();

    if (cargando) {
        return (
            <div className="cuenta-cargando">
                Cargando tu cuenta...
            </div>
        );
    }

    if (!usuario) {
        return (
            <div className="cuenta-cargando">
                {error || 'No se pudo acceder a tu cuenta.'}
                <a href="/login">Volver al inicio de sesión</a>
            </div>
        );
    }

    return (

        <div className="cuenta-pagina">

            <div className="cuenta-cabecera">
                <Header />
            </div>

            <main className="cuenta-contenedor">

                <a href="/" className="cuenta-volver">
                    <ArrowLeft size={17} />
                    Volver al inicio
                </a>

                <div className="cuenta-titulo">
                    <span>ESPACIO PERSONAL</span>
                    <h1>Mi cuenta</h1>
                    <p>
                        Gestiona tu información personal
                        y los datos de tu cuenta.
                    </p>
                </div>

                <div className="cuenta-grid">

                    <aside className="cuenta-lateral">

                        <div className="cuenta-avatar">

                            {inicial}

                            {foto && (
                                <img
                                    src={foto}
                                    alt="Foto de perfil"
                                    referrerPolicy="no-referrer"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            )}

                        </div>

                        <h2>{nombre || 'Usuario'}</h2>

                        <p>{usuario.email}</p>

                        {usuario.email_confirmed_at && (
                            <span className="cuenta-verificada">
                                <CheckCircle size={15} />
                                Correo verificado
                            </span>
                        )}

                        <div className="cuenta-menu">

                            <a
                                href="#informacion"
                                className="cuenta-menu-activo"
                            >
                                <UserRound size={19} />
                                Mi perfil
                            </a>

                            <a href="#seguridad">
                                <ShieldCheck size={19} />
                                Seguridad
                            </a>

                            <button onClick={cerrarSesion}>
                                <LogOut size={19} />
                                Cerrar sesión
                            </button>

                        </div>

                    </aside>

                    <div className="cuenta-contenido">

                        <section
                            className="cuenta-tarjeta"
                            id="informacion"
                        >

                            <h2>Información personal</h2>

                            <p>
                                Consulta y actualiza tus datos.
                            </p>

                            <form
                                className="cuenta-formulario"
                                onSubmit={guardarCambios}
                            >

                                <label>
                                    Nombre completo

                                    <div className="cuenta-input">
                                        <UserRound size={19} />

                                        <input
                                            type="text"
                                            value={nombre}
                                            onChange={(e) =>
                                                setNombre(e.target.value)
                                            }
                                            placeholder="Tu nombre completo"
                                            maxLength={100}
                                            required
                                        />
                                    </div>
                                </label>

                                <label>
                                    Correo electrónico

                                    <div className="cuenta-input">
                                        <Mail size={19} />

                                        <input
                                            type="email"
                                            value={usuario.email || ''}
                                            readOnly
                                        />
                                    </div>

                                    <small>
                                        Correo asociado a tu cuenta.
                                    </small>
                                </label>

                                <label>
                                    Teléfono (opcional)

                                    <div className="cuenta-input">
                                        <Phone size={19} />

                                        <input
                                            type="tel"
                                            value={telefono}
                                            onChange={(e) =>
                                                setTelefono(e.target.value)
                                            }
                                            placeholder="Introduce tu teléfono"
                                            maxLength={25}
                                        />
                                    </div>
                                </label>

                                <button
                                    className="cuenta-guardar"
                                    type="submit"
                                    disabled={guardando}
                                >
                                    <Save size={18} />

                                    {guardando
                                        ? 'Guardando...'
                                        : 'Guardar cambios'}
                                </button>

                            </form>

                        </section>

                        <section
                            className="cuenta-tarjeta"
                            id="seguridad"
                        >

                            <h2>Seguridad de la cuenta</h2>

                            <p>
                                Información sobre tu método de acceso.
                            </p>

                            <div className="cuenta-seguridad">

                                <ShieldCheck size={25} />

                                <div>
                                    <strong>Método de acceso</strong>

                                    <p>
                                        {usuario.app_metadata?.provider === 'google'
                                            ? 'Google'
                                            : 'Correo electrónico'}
                                    </p>
                                </div>

                            </div>

                        </section>

                        {mensaje && (
                            <p className="cuenta-exito" role="status">
                                {mensaje}
                            </p>
                        )}

                        {error && (
                            <p className="cuenta-error" role="alert">
                                {error}
                            </p>
                        )}

                    </div>

                </div>

            </main>

            <Footer />

        </div>
    );
}
