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
        setMensaje('');

        if (datos.get('password') !== datos.get('confirmar')) {
            setMensaje('Las contraseñas no coinciden.');
            return;
        }

        setCargando(true);
        try {
            const { data, error } = await supabase.auth.signUp({
                email: datos.get('email').trim(),
                password: datos.get('password'),
                options: {
                    data: { nombre: datos.get('nombre').trim() },
                    emailRedirectTo: window.location.origin + '/login'
                }
            });

            if (error) {
                setMensaje('No se pudo completar el registro. Revisa los datos o inténtalo más tarde.');
                return;
            }

            if (data.session) {
                window.location.assign('/');
            } else {
                setMensaje('Si el registro se ha completado, recibirás un correo para confirmar tu cuenta.');
            }
        } catch {
            setMensaje('No se pudo conectar. Inténtalo de nuevo.');
        } finally {
            setCargando(false);
        }
    }

    return (<AuthLayout>
      <div className="registro">
        <h1>Crear una cuenta</h1>
        <div className="auth-line"/>
        <p className="auth-sub">Forma parte de Camboño.</p>
        <form className="auth-form" onSubmit={registrar}>
          <label className="auth-label">Nombre completo<span className="auth-input">
              <UserRound size={19}/>
              <input name="nombre" autoComplete="name" placeholder="Tu nombre y apellidos" required/>
            </span>
          </label>
          <label className="auth-label">Correo electrónico<span className="auth-input">
              <Mail size={19}/>
              <input name="email" type="email" autoComplete="email" placeholder="Tu correo electrónico" required/>
            </span>
          </label>
          <CampoClave autoComplete="new-password"/>
          <CampoClave label="Confirmar contraseña" name="confirmar" autoComplete="new-password"/>
          <button className="auth-primary" type="submit" disabled={cargando}>{cargando ? 'Creando cuenta...' : 'Crear cuenta'} <ArrowRight size={19}/>
          </button>
        </form>
        <p className="auth-switch">¿Ya tienes una cuenta? <a href="/login">Inicia sesión</a>
        </p>
        {mensaje && <p className="auth-message" role="status">{mensaje}
        </p>}
      </div>
    </AuthLayout>);
}
