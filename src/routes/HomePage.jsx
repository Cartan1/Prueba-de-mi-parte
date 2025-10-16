import { useUser } from "../context/UserContext";


const HomePage = () => {
    const { user, logout } = useUser(); 

    const handleCerrarSesion = () => {
        logout();
        // Funcion logout del contexto para cerrar sesion
    }

    if (!user) {
        return <p>Cargando...</p>;
    }

    return (
        <div>
            <h1>¡Bienvenido!, {user.username}</h1>
            <button onClick={() => handleCerrarSesion()}>Cerrar Sesion</button>
        </div>
    );
}
export default HomePage;