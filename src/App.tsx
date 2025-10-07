// Importa el componente Outlet de react-router-dom para renderizar las rutas hijas.
import { Outlet } from "react-router-dom";

// Importa el componente Navbar que representa la barra de navegación superior.
import Navbar from "./components/Navbar";

// Importa los estilos globales de la aplicación.
import "./styles/index.css";

// Importa el componente Toaster de la librería sonner para mostrar notificaciones.
import { Toaster } from "sonner";

/**
 * Componente principal de la aplicación.
 * Renderiza la barra de navegación, el área principal de contenido y el sistema de notificaciones.
 */
export default function App() {
    return (
        <div>
            {/* Componente para mostrar notificaciones en la esquina superior derecha con colores enriquecidos */}
            <Toaster position="top-right" richColors />

            {/* Barra de navegación superior */}
            <Navbar />

            {/* Área principal donde se renderizan las rutas hijas definidas en react-router-dom */}
            <main className="c-container">
                <Outlet />
            </main>
        </div>
    );
}
