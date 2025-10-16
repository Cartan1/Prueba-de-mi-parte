import './Header.css'
import { useUser } from '../../context/UserContext';
import { Link } from 'react-router-dom';

const Header = () => {
    const { user } = useUser();
    return (
        <header>
            <div className="logo">GamePlay</div>
            
            <div className="busqueda">
                <input type="text" placeholder="Buscar productos..." />
                <button>Buscar</button>
            </div>
            
            <div className="opciones">
                <button className="carrito-boton">🛒 Carrito</button>
                {/* --- <button className="usuario-boton">👤 Usuario</button> --- */}
                <Link to={user ? "/mi-cuenta" : "/"} className="usuario-boton">
                    👤 Usuario
                </Link>
            </div>
        </header>
    );
}

export default Header;