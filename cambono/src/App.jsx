
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Registro from './pages/Registro';
import MiCuenta from './pages/MiCuenta';

export default function App() {

    const ruta = window.location.pathname.replace(/\/$/, '');

    if (ruta === '/login')
        return <Login />;

    if (ruta === '/registro')
        return <Registro />;

    if (ruta === '/mi-cuenta')
        return <MiCuenta />;

    return <Inicio />;
}
