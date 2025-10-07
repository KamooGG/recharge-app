// Claves utilizadas para almacenar datos en localStorage.
const TOKEN_KEY = "pr_token";      // Clave para el token de autenticación.
const EXP_KEY = "pr_token_exp";    // Clave para la expiración del token.
const TX_KEY = "pr_tx_history";    // Clave para el historial de transacciones.

/**
 * Guarda el token de autenticación y su fecha de expiración en localStorage.
 * @param token - Token JWT recibido tras autenticación.
 * @param expISO - Fecha de expiración en formato ISO.
 */
export function saveToken(token: string, expISO: string) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(EXP_KEY, expISO);
}

/**
 * Obtiene el token de autenticación desde localStorage.
 * Si el token ha expirado, lo elimina y retorna null.
 * @returns El token si está vigente, o null si ha expirado/no existe.
 */
export function getToken(): string | null {
    const exp = localStorage.getItem(EXP_KEY);
    // Verifica si la fecha de expiración ya pasó.
    if (exp && Date.now() > new Date(exp).getTime()) {
        clearToken();
        return null;
    }
    return localStorage.getItem(TOKEN_KEY);
}

/**
 * Elimina el token y su fecha de expiración de localStorage.
 * Se utiliza al cerrar sesión o cuando el token expira.
 */
export function clearToken() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EXP_KEY);
}

/**
 * Agrega una transacción al historial en localStorage.
 * Mantiene solo las 200 transacciones más recientes.
 * @param tx - Objeto de transacción a almacenar.
 */
export function pushTx(tx: any) {
    const arr = JSON.parse(localStorage.getItem(TX_KEY) || "[]");
    arr.unshift(tx); // Agrega la nueva transacción al inicio del arreglo.
    localStorage.setItem(TX_KEY, JSON.stringify(arr.slice(0, 200)));
}

/**
 * Lee el historial de transacciones almacenado en localStorage.
 * @returns Un arreglo con las transacciones guardadas.
 */
export function readTx(): any[] {
    return JSON.parse(localStorage.getItem(TX_KEY) || "[]");
}
