import { useState } from "react";
import { api } from "../lib/api";
import { BuyRequest, BuyResponse, StoredTx } from "../types";
import { pushTx } from "../lib/storage";

/**
 * Hook personalizado useRecharge.
 * Proporciona la funcionalidad para realizar una recarga, gestionar el estado de carga,
 * almacenar el ticket de la transacción y manejar errores.
 *
 * Retorna:
 * - buy: Función asíncrona para realizar la recarga.
 * - loading: Estado booleano que indica si la recarga está en proceso.
 * - ticket: Información del ticket generado tras una recarga exitosa.
 * - error: Mensaje de error si la recarga falla.
 */
export function useRecharge() {
    // Estado para indicar si la petición de recarga está en curso.
    const [loading, setLoading] = useState(false);
    // Estado para almacenar el ticket de la transacción exitosa.
    const [ticket, setTicket] = useState<BuyResponse["data"] | null>(null);
    // Estado para almacenar el mensaje de error en caso de fallo de recarga.
    const [error, setError] = useState<string | null>(null);

    /**
     * Función para realizar la recarga.
     * Recibe los datos de la recarga (sin el campo 'trace'), genera un identificador único,
     * envía la petición a la API y gestiona el almacenamiento local de la transacción.
     * Actualiza los estados de carga, ticket y error según el resultado.
     */
    async function buy(input: Omit<BuyRequest, "trace">) {
        setLoading(true);
        setError(null);
        setTicket(null);
        try {
            // Genera un identificador único para la transacción.
            const trace = crypto.randomUUID().slice(0, 12).replace(/-/g, "");
            // Construye el payload completo para la petición.
            const payload: BuyRequest = { ...input, trace };
            // Realiza la petición POST a la API para ejecutar la recarga.
            const { data } = await api.post<BuyResponse>(
                "/recharge/buy",
                payload
            );
            // Guarda el ticket recibido en el estado.
            setTicket(data.data);

            // Construye el objeto de transacción para almacenar localmente.
            const stored: StoredTx = {
                id: String(data.data.transactionId ?? trace),
                date: data.data.date,
                phone: input.number,
                supplierCode: String(input.productCode),
                supplierDescription: "",
                amount: input.amount,
                ticket: data.data.ticket,
            };
            // Almacena la transacción en el almacenamiento local.
            pushTx(stored);
            return data;
        } catch (e: any) {
            // Si ocurre un error, actualiza el estado de error con el mensaje recibido o uno genérico.
            setError(e?.response?.data?.message ?? "Error en la transacción");
            throw e;
        } finally {
            // Finaliza el estado de carga independientemente del resultado.
            setLoading(false);
        }
    }

    // Retorna la función de recarga y los estados asociados.
    return { buy, loading, ticket, error };
}
