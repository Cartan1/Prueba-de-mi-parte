import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; // Importa RouterProvider
import App from './App.jsx';
import LoginPage from './routes/LoginPage.jsx';
import HomePage from './routes/HomePage.jsx';
import RegistroPage from './routes/RegistroPage.jsx';
import OlvidePasswordPage from './routes/OlvidePasswordPage.jsx';
import ResetPasswordPage from './routes/ResetPasswordPage.jsx';
import { UserProvider } from './context/UserContext.jsx';
import UserDashboardPage from './routes/UserDashboardPage.jsx';
import './index.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />, // La página de Login se mostrará en la ruta principal
  },
  {
    path: "/inicio",
    element: <App />,
  },
  {
    path: "/registro",
    element: <RegistroPage />,
  },
  {
    path: "/olvide-password",
    element: <OlvidePasswordPage />,
    
  },
  {
    path: "/reset-password/:email", // Ruta con parans dinámicos
    element: <ResetPasswordPage />,
  },
  {
    path : "/mi-cuenta",
    element: <UserDashboardPage />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
    <RouterProvider router={router} />
    </UserProvider> 
  </StrictMode>,
);