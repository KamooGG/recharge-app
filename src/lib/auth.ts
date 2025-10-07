import axios from "axios";
import { AuthRequest, AuthResponse } from "../types";
import { saveToken } from "./storage";

// Obtiene la URL base de la API desde las variables de entorno.
// Permite configurar la dirección de la API según el entorno (desarrollo, producción, etc.).
const baseURL = import.meta.env.VITE_API_BASE_URL as string;

/**
 * Función para realizar el proceso de login/autenticación.
 * Envía una petición POST a la API con las credenciales proporcionadas.
 * Si la autenticación es exitosa, guarda el token y su expiración en el almacenamiento local.
 *
 * @param req - Objeto parcial con los datos de autenticación (usuario, contraseña, comercio).
 * @returns La respuesta de la API con los datos de autenticación.
 */
export async function login(req: Partial<AuthRequest>) {
    // Valida que se hayan ingresado usuario, contraseña y comercio.
    if (
        !req?.username ||
        !req?.password ||
        typeof req?.commerce === "undefined"
    ) {
        throw new Error("Debes ingresar usuario, contraseña y commerce.");
    }

    // Construye el objeto de autenticación con los datos recibidos.
    const payload: AuthRequest = {
        username: req.username,
        password: req.password,
        commerce: Number(req.commerce),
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
