import axios from "axios";
import { AuthRequest, AuthResponse } from "../types";
import { saveToken } from "./storage";

// Obtiene la URL base de la API desde las variables de entorno.
// Esto permite que la aplicación sea configurable según el entorno (desarrollo, producción, etc.).
const baseURL = import.meta.env.VITE_API_BASE_URL as string;

/**
 * Función para realizar el proceso de login/autenticación.
 * Envía una petición POST a la API con las credenciales proporcionadas o, si no se especifican,
 * utiliza las credenciales por defecto definidas en las variables de entorno.
 * Si la autenticación es exitosa, guarda el token y su expiración en el almacenamiento local.
 *
 * @param req - Objeto parcial con los datos de autenticación (usuario, contraseña, comercio).
 * @returns La respuesta de la API con los datos de autenticación.
 */
export async function login(req?: Partial<AuthRequest>) {
    // Construye el payload de autenticación usando los datos recibidos o los valores por defecto.
    const payload: AuthRequest = {
        username: req?.username ?? import.meta.env.VITE_USERNAME,
        password: req?.password ?? import.meta.env.VITE_PASSWORD,
        commerce: Number(req?.commerce ?? import.meta.env.VITE_COMMERCE),
    };

    // Realiza la petición POST a la API de autenticación.
    const { data } = await axios.post<AuthResponse>(`${baseURL}/auth`, payload);

    // Si la respuesta contiene un token y una expiración, los guarda en el almacenamiento local.
    if (data?.data?.token && data?.data?.expiration) {
        saveToken(data.data.token, data.data.expiration);
    }

    // Retorna la respuesta completa de la API.
    return data;
}
