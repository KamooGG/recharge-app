// Importa la librería axios para realizar peticiones HTTP.
import axios from "axios";

// Importa funciones para obtener y limpiar el token de autenticación desde el almacenamiento local.
import { getToken, clearToken } from "./storage";

/**
 * Instancia de axios configurada con la URL base obtenida de las variables de entorno.
 * Se utiliza para realizar todas las peticiones HTTP a la API.
 */
export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

/**
 * Interceptor de peticiones:
 * Antes de enviar cualquier petición, agrega el token de autenticación en el encabezado si existe.
 */
api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers = config.headers ?? {};
        // Agrega el token en el encabezado Authorization.
        config.headers["authorization"] = `Bearer ${token}`;
    }
    return config;
});

/**
 * Interceptor de respuestas:
 * Si la respuesta tiene un error 401 (no autorizado), limpia el token de autenticación.
 * Retorna el error para que pueda ser manejado por el código que hizo la petición.
 */
api.interceptors.response.use(
    (r) => r,
    (err) => {
        if (err?.response?.status === 401) {
            clearToken();
        }
        return Promise.reject(err);
    }
);
