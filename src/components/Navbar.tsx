import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { clearToken, getToken } from "../lib/storage";
import { useEffect, useState } from "react";

/**
 * Componente Navbar.
 * Renderiza la barra de navegación principal de la aplicación.
 * Muestra enlaces a las páginas principales, gestiona el menú móvil y el estado de autenticación.
 * Oculta los enlaces de navegación cuando el usuario está en la página de login.
 */
export default function Navbar() {
    // Hook para navegar entre rutas.
    const navigate = useNavigate();
    // Hook para obtener la ruta actual.
    const location = useLocation();
    // Estado para controlar si el menú móvil está abierto.
    const [open, setOpen] = useState(false);
    // Determina si el usuario está autenticado verificando el token.
    const isAuth = !!getToken();
    // Determina si la ruta actual es la de login.
    const isLogin = location.pathname.startsWith("/login"); // ⬅️ aquí detectamos login

    /**
     * Efecto para cerrar el menú móvil si la ventana se redimensiona a escritorio.
     */
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768 && open) setOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [open]);

    /**
     * Maneja el cierre de sesión del usuario.
     * Limpia el token, cierra el menú y redirige al login.
     */
    const handleLogout = () => {
        clearToken();
        setOpen(false);
        navigate("/login");
    };

    /**
     * Componente auxiliar para renderizar un enlace de navegación.
     * Cierra el menú móvil al hacer clic.
     */
    const Item = ({
        to,
        children,
    }: {
        to: string;
        children: React.ReactNode;
    }) => (
        <NavLink
            to={to}
            className="c-btn c-btn--ghost"
            onClick={() => setOpen(false)}
        >
            {children}
        </NavLink>
    );

    return (
        // Barra de navegación principal con estructura responsive.
        <nav className="c-navbar" role="navigation" aria-label="Principal">
            <div className="c-navbar__inner relative">
                {/* Botón hamburguesa para abrir/cerrar menú móvil */}
                <button
                    className={`c-hamburger inline-flex md:hidden order-1 ${
                        open ? "is-open" : ""
                    }`}
                    aria-label="Abrir menú"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen((v) => !v)}
                >
                    <span className="c-hamburger__bar" />
                </button>

                {/* Marca/logo de la aplicación */}
                <Link to="/" className="c-navbar__brand order-2 md:order-1">
                    Puntored
                </Link>

                {/* Acciones para escritorio (md+). Oculta Recargas/Histórico en /login */}
                <div className="c-navbar__spacer hidden md:flex order-3">
                    {/* Enlaces de navegación solo si no está en login */}
                    {!isLogin && (
                        <>
                            <Item to="/recharge">Recargas</Item>
                            <Item to="/history">Histórico</Item>
                        </>
                    )}
                    {/* Botón para salir si está autenticado, o enlace a login si no */}
                    {isAuth ? (
                        <button
                            className="c-btn c-btn--primary"
                            onClick={handleLogout}
                        >
                            Salir
                        </button>
                    ) : (
                        !isLogin && (
                            <Item to="/login">Login</Item>
                        ) // opcional: no mostrar 'Login' si ya estás en login
                    )}
                </div>

                {/* Menú móvil desplegable */}
                <div
                    id="mobile-menu"
                    className={`c-mobile-menu md:hidden ${
                        open ? "is-open" : ""
                    }`}
                >
                    <div className="c-mobile-menu__inner">
                        {/* Enlaces de navegación solo si no está en login */}
                        {!isLogin && (
                            <>
                                <NavLink
                                    to="/recharge"
                                    className={({ isActive }) =>
                                        `c-btn ${
                                            isActive
                                                ? "c-btn--primary"
                                                : "c-btn--ghost"
                                        } c-mobile-menu__link`
                                    }
                                    onClick={() => setOpen(false)}
                                >
                                    Recargas
                                </NavLink>
                                <NavLink
                                    to="/history"
                                    className={({ isActive }) =>
                                        `c-btn ${
                                            isActive
                                                ? "c-btn--primary"
                                                : "c-btn--ghost"
                                        } c-mobile-menu__link`
                                    }
                                    onClick={() => setOpen(false)}
                                >
                                    Histórico
                                </NavLink>
                            </>
                        )}
                        {/* Botón para salir si está autenticado, o enlace a login si no */}
                        {isAuth ? (
                            <button
                                className="c-btn c-btn--primary c-mobile-menu__link"
                                onClick={handleLogout}
                            >
                                Salir
                            </button>
                        ) : (
                            !isLogin && (
                                <NavLink
                                    to="/login"
                                    className="c-btn c-btn--primary c-mobile-menu__link"
                                    onClick={() => setOpen(false)}
                                >
                                    Login
                                </NavLink>
                            )
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
