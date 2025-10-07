import { useState } from "react";
import { login } from "../lib/auth";

/**
 * Hook personalizado useAuth.
 * Proporciona funcionalidad para manejar el proceso de autenticación de usuario,
 * incluyendo el estado de carga, manejo de errores y la función para iniciar sesión.
 *
 * Retorna:
 * - doLogin: Función asíncrona para realizar el login con usuario, contraseña y comercio.
 * - loading: Estado booleano que indica si la autenticación está en proceso.
 * - error: Mensaje de error si la autenticación falla.
 */
export function useAuth() {
    // Estado para indicar si la petición de login está en curso.
    const [loading, setLoading] = useState(false);
    // Estado para almacenar el mensaje de error en caso de fallo de autenticación.
    const [error, setError] = useState<string | null>(null);

    /**
     * Función para realizar el login.
     * Recibe usuario, contraseña y comercio, y llama a la función login del módulo de autenticación.
     * Maneja los estados de carga y error, y propaga el error si ocurre.
     */
    const doLogin = async (
        username?: string,
        password?: string,
        commerce?: number
    ) => {
        setLoading(true);
        setError(null);
        try {
            // Intenta iniciar sesión con los datos proporcionados.
            return await login({ username, password, commerce });
        } catch (e: any) {
            // Si ocurre un error, actualiza el estado de error con el mensaje recibido o uno genérico.
            setError(e?.response?.data?.message ?? "Error de autenticación");
            throw e;
        } finally {
            // Finaliza el estado de carga independientemente del resultado.
            setLoading(false);
        }
    };

    // Retorna la función de login y los estados asociados.
    return { doLogin, loading, error };
}
