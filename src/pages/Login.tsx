import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { toast } from "sonner";

/**
 * Componente Login.
 * Permite al usuario autenticarse ingresando usuario, contraseña y comercio.
 * Utiliza el hook useAuth para gestionar el proceso de autenticación y muestra notificaciones según el resultado.
 */
export default function Login() {
    // Obtiene la función para realizar login y el estado de carga desde el hook useAuth.
    const { doLogin, loading } = useAuth();
    // Estado para el nombre de usuario ingresado.
    const [username, setUsername] = useState<string>("");
    // Estado para la contraseña ingresada.
    const [password, setPassword] = useState<string>("");
    // Estado para el identificador de comercio ingresado.
    const [commerce, setCommerce] = useState<string>("");

    /**
     * Maneja el envío del formulario de login.
     * Llama a la función de autenticación y muestra notificaciones según el resultado.
     * Si la autenticación es exitosa, redirige a la página de recargas.
     */
    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            await doLogin(
                username || undefined,
                password || undefined,
                commerce ? Number(commerce) : undefined
            );
            toast.success("¡Bienvenido! Autenticación correcta");
            setTimeout(() => {
                window.location.assign("/recharge");
            }, 300);
        } catch (e: any) {
            toast.error("Error de autenticación");
        }
    }

    return (
        // Sección centrada con el formulario de inicio de sesión.
        <section className="grid place-items-center">
            <form
                onSubmit={onSubmit}
                className="c-card w-full max-w-md space-y-4"
            >
                {/* Título del formulario */}
                <h1 className="h2">Iniciar sesión</h1>
                <div>
                    {/* Campo para ingresar el usuario */}
                    <label className="c-label">Usuario</label>
                    <input
                        className="c-input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Usuario"
                    />
                </div>
                <div>
                    {/* Campo para ingresar la contraseña */}
                    <label className="c-label">Contraseña</label>
                    <input
                        className="c-input"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Contraseña"
                    />
                </div>
                <div>
                    {/* Campo para ingresar el identificador de comercio */}
                    <label className="c-label">Comercio</label>
                    <input
                        className="c-input"
                        value={commerce}
                        onChange={(e) => setCommerce(e.target.value)}
                        placeholder="Código del comercio"
                    />
                </div>
                {/* Botón para enviar el formulario, muestra estado de carga si está autenticando */}
                <button
                    className="c-btn c-btn--primary c-btn--full"
                    disabled={loading}
                >
                    {loading ? "Autenticando…" : "Entrar"}
                </button>
            </form>
        </section>
    );
}
