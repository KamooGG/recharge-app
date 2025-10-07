import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { FindSuppliersResponse, Supplier } from "../types";

/**
 * Hook personalizado useSuppliers.
 * Permite obtener la lista de proveedores disponibles para recarga desde la API,
 * gestionando el estado de carga, error y el arreglo de proveedores.
 *
 * Parámetro:
 * - pointOfSale: Identificador del punto de venta para filtrar los proveedores.
 *
 * Retorna:
 * - suppliers: Arreglo de proveedores obtenidos.
 * - loading: Estado booleano que indica si la petición está en curso.
 * - error: Mensaje de error si la petición falla.
 */
export function useSuppliers(pointOfSale: string | number) {
    // Estado para almacenar la lista de proveedores obtenidos.
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    // Estado para indicar si la petición está en curso.
    const [loading, setLoading] = useState(false);
    // Estado para almacenar el mensaje de error en caso de fallo.
    const [error, setError] = useState<string | null>(null);

    /**
     * Efecto que se ejecuta cuando cambia el punto de venta.
     * Realiza la petición a la API para obtener los proveedores y actualiza los estados correspondientes.
     */
    useEffect(() => {
        (async () => {
            setLoading(true);
            setError(null);
            try {
                // Realiza la petición POST a la API para obtener los proveedores.
                const { data } = await api.post<FindSuppliersResponse>(
                    "/recharge/find-suppliers",
                    { pointOfSale: String(pointOfSale) }
                );
                // Actualiza el estado con la lista de proveedores obtenidos.
                setSuppliers(data?.data?.suppliers ?? []);
            } catch (e: any) {
                // Si ocurre un error, actualiza el estado de error con el mensaje recibido o uno genérico.
                setError(
                    e?.response?.data?.message ??
                        "No se pudieron cargar proveedores"
                );
            } finally {
                // Finaliza el estado de carga independientemente del resultado.
                setLoading(false);
            }
        })();
    }, [pointOfSale]);

    // Retorna la lista de proveedores y los estados asociados.
    return { suppliers, loading, error };
}
