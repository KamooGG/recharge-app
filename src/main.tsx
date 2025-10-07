// Importa React y ReactDOM para renderizar la aplicación en el DOM.
import React from 'react';
import ReactDOM from 'react-dom/client';
// Importa RouterProvider para habilitar el enrutamiento en la aplicación.
import { RouterProvider } from 'react-router-dom';
// Importa la configuración de rutas definida en el proyecto.
import { router } from './routes';

// Punto de entrada principal de la aplicación.
// Renderiza el árbol de componentes dentro del elemento con id 'root'.
// Utiliza React.StrictMode para ayudar a detectar problemas potenciales en el desarrollo.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Proveedor de rutas que habilita la navegación entre páginas */}
    <RouterProvider router={router} />
  </React.StrictMode>
);