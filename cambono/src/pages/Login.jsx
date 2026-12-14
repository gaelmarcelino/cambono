
import { useState } from 'react';
import { supabase } from '../services/supabase';
import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    Waves,
    Shell,
    Anchor
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Login.css';

export function CampoClave({
    label = 'Contraseña',
    autoComplete = 'current-password',
    name = 'password'
}) {
    const [visible, setVisible] = useState(false);

    return (
        <label className="auth-label">
            {label}

            <span className="auth-input">
                <LockKeyhole size={19} />

                <input
                    name={name}
                    type={visible ? 'text' : 'password'}
                    placeholder="Introduce tu contraseña"
                    autoComplete={autoComplete}
                    required
                    minLength={
                        autoComplete === 'new-password' ? 8 : undefined
                    }
                />

                <button
                    type="button"
                    aria-label={
                        visible ? 'Ocultar contraseña' : 'Mostrar contraseña'
                    }
                    onClick={() => setVisible(!visible)}
                >
                    {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
            </span>
        </label>
    );
}

export function AuthLayout({ children }) {
    return (
        <div className="auth-page">
            <Header />

            <main className="auth-hero">
                <div className="auth-grid">

                    <section className="auth-card">
                        {children}
                    </section>

                    <section className="auth-story">

                        <span className="auth-kicker">
                            MEJILLÓN GALLEGO · CONSERVAS DEL ATLÁNTICO
                        </span>

                        <h2>
                            Del mar de Aldán,<br />
                            a <em>tu mesa.</em>
                        </h2>

                        <p>
                            Descubre el sabor de nuestras rías
                            y forma parte de Camboño.
                        </p>

                        <div className="auth-values">
                            <div>
                                <Shell />
                                Mejillón gallego
                            </div>

                            <div>
                                <Waves />
                                Origen atlántico
                            </div>

                            <div>
                                <Anchor />
                                Tradición conservera
                            </div>
                        </div>

                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default function Login() {

    const [mensaje, setMensaje] = useState('');
    const [recuperar, setRecuperar] = useState(false);
    const [cargando, setCargando] = useState(false);

    // Inicio de sesión con correo y contraseña
    async function enviar(e) {
        e.preventDefault();

        const datos = new FormData(e.currentTarget);

        setCargando(true);
        setMensaje('');

        try {
            if (recuperar) {
                setMensaje(
                    'Configuraremos la recuperación de contraseña en el siguiente paso.'
                );
                return;
            }

            const { error } = await supabase.auth.signInWithPassword({
                email: datos.get('email').trim(),
                password: datos.get('password')
            });

            if (error) {
                setMensaje(
                    'No se pudo iniciar sesión. Revisa tus datos y confirma tu correo.'
                );
                return;
            }

            window.location.assign('/');

        } catch {
            setMensaje('No se pudo conectar. Inténtalo de nuevo.');

        } finally {
            setCargando(false);
        }
    }

    // Inicio de sesión con Google y selector de cuentas
    async function iniciarSesionGoogle() {

        setMensaje('');
        setCargando(true);

        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin + '/',
                    queryParams: {
                        prompt: 'select_account'
                    }
                }
            });

            if (error) {
                setMensaje(
                    'No se pudo iniciar sesión con Google.'
                );
            }

        } catch {
            setMensaje(
                'No se pudo conectar con Google. Inténtalo de nuevo.'
            );

        } finally {
            setCargando(false);
        }
    }

    return (
        <AuthLayout>

            <h1>
                {recuperar
                    ? 'Recuperar contraseña'
                    : 'Iniciar sesión'}
            </h1>

            <div className="auth-line" />

            <p className="auth-sub">
                {recuperar
                    ? 'Introduce el correo de tu cuenta.'
                    : 'Accede a tu cuenta de Camboño.'}
            </p>

            <form className="auth-form" onSubmit={enviar}>

                <label className="auth-label">
                    Correo electrónico

                    <span className="auth-input">
                        <Mail size={19} />

                        <input
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="Introduce tu correo electrónico"
                            required
                        />
                    </span>
                </label>

                {!recuperar && (
                    <>
                        <CampoClave />

                        <div className="auth-options">
                            <span>Sesión persistente</span>

                            <button
                                type="button"
                                onClick={() => {
                                    setRecuperar(true);
                                    setMensaje('');
                                }}
                            >
                                ¿Has olvidado tu contraseña?
                            </button>
                        </div>
                    </>
                )}

                <button
                    className="auth-primary"
                    type="submit"
                    disabled={cargando}
                >
                    {cargando
                        ? 'Cargando...'
                        : recuperar
                            ? 'Enviar enlace'
                            : 'Iniciar sesión'}

                    <ArrowRight size={19} />
                </button>

            </form>

            {recuperar ? (

                <button
                    className="auth-back"
                    type="button"
                    onClick={() => {
                        setRecuperar(false);
                        setMensaje('');
                    }}
                >
                    Volver a iniciar sesión
                </button>

            ) : (

                <>
                    <div className="auth-separator">
                        <span>o</span>
                    </div>

                    <button
                        className="auth-google"
                        type="button"
                        onClick={iniciarSesionGoogle}
                        disabled={cargando}
                    >
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 48 48"
                            aria-hidden="true"
                        >
                            <path
                                fill="#4285F4"
                                d="M43 24c0-1.5-.1-3-.4-4.4H24v8.3h10.7a9.2 9.2 0 0 1-4 6v5.3h6.5C41 35.6 43 30.3 43 24z"
                            />

                            <path
                                fill="#34A853"
                                d="M24 44c5.4 0 10-1.8 13.2-4.8l-6.5-5.3c-1.8 1.2-4 1.9-6.7 1.9-5.2 0-9.6-3.5-11.2-8.2H6v5.5A20 20 0 0 0 24 44z"
                            />

                            <path
                                fill="#FBBC05"
                                d="M12.8 27.6a12 12 0 0 1 0-7.2V15H6a20 20 0 0 0 0 18.1z"
                            />

                            <path
                                fill="#EA4335"
                                d="M24 12.2c3 0 5.6 1 7.7 3l5.8-5.8A19.2 19.2 0 0 0 24 4 20 20 0 0 0 6 15l6.8 5.4c1.6-4.7 6-8.2 11.2-8.2z"
                            />
                        </svg>

                        Continuar con Google
                    </button>

                    <p className="auth-switch">
                        ¿No tienes una cuenta?{' '}
                        <a href="/registro">Regístrate</a>
                    </p>
                </>
            )}

            {mensaje && (
                <p className="auth-message" role="status">
                    {mensaje}
                </p>
            )}

        </AuthLayout>
    );
}
