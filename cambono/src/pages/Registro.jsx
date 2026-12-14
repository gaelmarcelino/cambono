
import { useState } from 'react';
import { supabase } from '../services/supabase';
import { Mail, UserRound, ArrowRight } from 'lucide-react';
import { AuthLayout, CampoClave } from './Login';
import '../styles/Registro.css';

export default function Registro() {

    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);

    async function registrar(e) {

        e.preventDefault();

        const datos = new FormData(e.currentTarget);

        const nombre = datos.get('nombre').trim();
        const email = datos.get('email').trim().toLowerCase();
        const password = datos.get('password');
        const confirmar = datos.get('confirmar');

        setMensaje('');

        if (!nombre) {
            setMensaje('Introduce tu nombre completo.');
            return;
        }

        if (password.length < 8) {
            setMensaje('La contraseña debe tener al menos 8 caracteres.');
            return;
        }

        if (password !== confirmar) {
            setMensaje('Las contraseñas no coinciden.');
            return;
        }

        setCargando(true);

        try {

            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: nombre
                    },
                    emailRedirectTo:
                        window.location.origin + '/login'
                }
            });

            if (error) {

                if (
                    error.code === 'user_already_exists' ||
                    error.code === 'email_exists'
                ) {
                    setMensaje(
                        'Ya existe una cuenta con este correo electrónico. Inicia sesión para continuar.'
                    );
                    return;
                }

                if (error.code === 'weak_password') {
                    setMensaje(
                        'La contraseña no es suficientemente segura.'
                    );
                    return;
                }

                if (
                    error.code === 'over_email_send_rate_limit' ||
                    error.status === 429
                ) {
                    setMensaje(
                        'Has realizado demasiados intentos. Espera unos minutos y vuelve a intentarlo.'
                    );
                    return;
                }

                setMensaje(
                    'No se pudo completar el registro. Revisa los datos o inténtalo más tarde.'
                );

                return;
            }

            // Supabase puede ocultar los registros duplicados
            if (
                data.user &&
                Array.isArray(data.user.identities) &&
                data.user.identities.length === 0
            ) {
                setMensaje(
                    'Si ya tienes una cuenta con este correo, inicia sesión. Si eres nuevo, revisa tu bandeja de entrada.'
                );
                return;
            }

            if (data.session) {

                window.location.assign('/');

            } else {

                setMensaje(
                    'Revisa tu correo electrónico para confirmar tu cuenta. Si ya estabas registrado, puedes iniciar sesión.'
                );

            }

        } catch {

            setMensaje(
                'No se pudo conectar. Inténtalo de nuevo.'
            );

        } finally {

            setCargando(false);

        }
    }

    return (

        <AuthLayout>

            <div className="registro">

                <h1>Crear una cuenta</h1>

                <div className="auth-line" />

                <p className="auth-sub">
                    Forma parte de Camboño.
                </p>

                <form
                    className="auth-form"
                    onSubmit={registrar}
                >

                    <label className="auth-label">

                        Nombre completo

                        <span className="auth-input">

                            <UserRound size={19} />

                            <input
                                name="nombre"
                                autoComplete="name"
                                placeholder="Tu nombre y apellidos"
                                maxLength={100}
                                required
                            />

                        </span>

                    </label>

                    <label className="auth-label">

                        Correo electrónico

                        <span className="auth-input">

                            <Mail size={19} />

                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="Tu correo electrónico"
                                required
                            />

                        </span>

                    </label>

                    <CampoClave
                        autoComplete="new-password"
                    />

                    <CampoClave
                        label="Confirmar contraseña"
                        name="confirmar"
                        autoComplete="new-password"
                    />

                    <button
                        className="auth-primary"
                        type="submit"
                        disabled={cargando}
                    >

                        {cargando
                            ? 'Creando cuenta...'
                            : 'Crear cuenta'}

                        <ArrowRight size={19} />

                    </button>

                </form>

                <p className="auth-switch">

                    ¿Ya tienes una cuenta?{' '}

                    <a href="/login">
                        Inicia sesión
                    </a>

                </p>

                {mensaje && (

                    <p
                        className="auth-message"
                        role="status"
                    >
                        {mensaje}
                    </p>

                )}

            </div>

        </AuthLayout>

    );
}
