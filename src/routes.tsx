// Importa funciones y componentes necesarios para el enrutamiento.
import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from './App';
import Login from './pages/Login';
import Recharge from './pages/Recharge';
import History from './pages/History';
import { getToken } from './lib/storage';

/**
 * Componente PrivateRoute.
 * Protege rutas que requieren autenticación.
 * Si el usuario está autenticado (existe token), renderiza el componente recibido.
 * Si no, redirige a la página de login.
 *
 * @param element - Componente a renderizar si el usuario está autenticado.
 */
function PrivateRoute({ element }: { element: JSX.Element }) {
  const isAuth = !!getToken();
  return isAuth ? element : <Navigate to="/login" replace />;
}

/**
 * Configuración de rutas de la aplicación usando createBrowserRouter.
 * Define las rutas principales y sus componentes asociados.
 * Algunas rutas están protegidas por PrivateRoute para requerir autenticación.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // Redirige la ruta raíz al formulario de recargas.
      { index: true, element: <Navigate to="/recharge" /> },
      // Ruta para el login.
      { path: 'login', element: <Login /> },
      // Ruta protegida para realizar recargas.
      { path: 'recharge', element: <PrivateRoute element={<Recharge />} /> },
      // Ruta protegida para ver el historial de transacciones.
      { path: 'history', element: <PrivateRoute element={<History />} /> }
    ]
  }
]);