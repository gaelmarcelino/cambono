
import { useState } from 'react';
import { supabase } from '../services/supabase';

import {
    Mail,
    UserRound,
    ArrowRight,
    UserRoundCheck
} from 'lucide-react';

import { AuthLayout, CampoClave } from './Login';
import '../styles/Registro.css';

export default function Registro() {

    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);
    const [cuentaExistente, setCuentaExistente] = useState(false);

    async function registrar(e) {

        e.preventDefault();

        const datos = new FormData(e.currentTarget);

        const nombre = datos.get('nombre').trim();
        const email = datos.get('email').trim().toLowerCase();
        const password = datos.get('password');
        const confirmar = datos.get('confirmar');

        setMensaje('');
        setCuentaExistente(false);

        if (!nombre) {
            setMensaje('Introduce tu nombre completo.');
            return;
        }

        if (password.length < 8) {
            setMensaje(
                'La contraseña debe tener al menos 8 caracteres.'
            );
            return;
        }

        if (password !== confirmar) {
            setMensaje('Las contraseñas no coinciden.');
            return;
        }

        setCargando(true);

        try {

            // Comprobar si el correo ya está registrado

            const { data: comprobacion, error: errorComprobacion } =
                await supabase.functions.invoke('check-email', {
                    body: { email }
                });

            if (!errorComprobacion && comprobacion?.exists === true) {
                setCuentaExistente(true);
                return;
            }

            // Registrar al usuario.
            // Si la comprobación no está disponible,
            // utilizamos el registro normal de Supabase.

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
                    setCuentaExistente(true);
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
                        'Has realizado demasiados intentos. Inténtalo más tarde.'
                    );
                    return;
                }

                setMensaje(
                    'No se pudo completar el registro. Inténtalo de nuevo.'
                );

                return;
            }

            if (data.session) {
                window.location.assign('/');
                return;
            }

            setMensaje(
                'Si todavía no tienes una cuenta, recibirás un correo para confirmar tu registro. Si ya estás registrado, inicia sesión.'
            );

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
                            ? 'Comprobando datos...'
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

                {cuentaExistente && (

                    <div
                        className="registro-existente"
                        role="status"
                    >

                        <div className="registro-existente-icono">
                            <UserRoundCheck size={28} />
                        </div>

                        <h3>
                            Correo electrónico ya registrado
                        </h3>

                        <p>
                            Ya tienes una cuenta en Camboño.
                            Inicia sesión para continuar.
                        </p>

                        <a
                            href="/login"
                            className="registro-acceder"
                        >
                            Acceder a mi cuenta
                            <ArrowRight size={18} />
                        </a>

                    </div>

                )}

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
