import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Registro from './pages/Registro';
export default function App() {
    const ruta = window.location.pathname.replace(/\/$/, '');
    if (ruta === '/login')
        return <Login />;
    if (ruta === '/registro')
        return <Registro />;
    return <Inicio />;
}
