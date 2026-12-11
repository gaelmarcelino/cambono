import { useState } from 'react';
import { Mail, UserRound, ArrowRight } from 'lucide-react';
import { AuthLayout, CampoClave } from './Login';
import '../styles/Registro.css';
export default function Registro() {
    const [mensaje, setMensaje] = useState('');
    function registrar(e) {
        e.preventDefault();
        const datos = new FormData(e.currentTarget);
        setMensaje(datos.get('password') !== datos.get('confirmar') ? 'Las contraseñas no coinciden.' : 'Formulario validado. El registro estará disponible al conectar Supabase.');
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
          <button className="auth-primary" type="submit">Crear cuenta <ArrowRight size={19}/>
          </button>
        </form>
        <p className="auth-switch">¿Ya tienes una cuenta? <a href="/login">Inicia sesión</a>
        </p>
        {mensaje && <p className="auth-message" role="status">{mensaje}
        </p>}
      </div>
    </AuthLayout>);
}
