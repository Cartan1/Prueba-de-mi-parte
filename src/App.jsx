import './App.css';
import HomePage from './routes/HomePage';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useUser } from './context/UserContext'; 
import Header from './components/Header/Header.jsx';

function App() {
  const navigate = useNavigate();
  const { user } = useUser(); //Obtener el usuario desde el contexto

  // Este useEffect ahora depende del 'user' del contexto
  useEffect(() => {
    // Si el usuario cambia a 'null' (por logout), esta condición se cumplirá
    if (!user) {
      console.log("No está autenticado, redirigiendo...");
      navigate("/"); // Redirigir al login si no hay usuario
    }
  }, [user, navigate]); // <-- Se volverá a ejecutar si 'user' o 'navigate' cambian

  // Si no hay usuario, no mostramos nada mientras se redirige para evitar parpadeos
  if (!user) {
    return null;
  }

  return (
    <>
      <Header />
      <HomePage />
    </>
  );
}

export default App;
