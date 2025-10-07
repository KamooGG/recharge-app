import { useEffect, useState } from "react";
import { readTx } from "../lib/storage";

/**
 * Componente History.
 * Muestra el historial de transacciones realizadas por el usuario.
 * Obtiene los datos almacenados en localStorage y los presenta en una tabla.
 */
export default function History() {
    // Estado para almacenar el arreglo de transacciones.
    const [items, setItems] = useState<any[]>([]);

    // Efecto que se ejecuta al montar el componente para cargar el historial desde localStorage.
    useEffect(() => {
        setItems(readTx());
    }, []);

    return (
        <section className="c-card overflow-x-auto">
            {/* Título de la sección */}
            <h2 className="h2 mb-3">Histórico</h2>
            {/* Si no hay transacciones, muestra un mensaje informativo */}
            {items.length === 0 ? (
                <p className="text-muted">Aún no hay transacciones.</p>
            ) : (
                // Tabla que muestra el historial de transacciones
                <table className="w-full text-sm">
                    <thead className="text-left text-muted">
                        <tr>
                            <th className="py-2">Fecha</th>
                            <th>Teléfono</th>
                            <th>Proveedor</th>
                            <th>Valor</th>
                            <th>ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Renderiza cada transacción como una fila en la tabla */}
                        {items.map((tx) => (
                            <tr
                                key={tx.id}
                                className="border-t border-neutral-200"
                            >
                                {/* Fecha de la transacción, formateada para Colombia */}
                                <td className="py-2">
                                    {new Date(tx.date).toLocaleString("es-CO")}
                                </td>
                                {/* Número de teléfono asociado a la transacción */}
                                <td>{tx.phone}</td>
                                {/* Código del proveedor */}
                                <td>{tx.supplierCode}</td>
                                {/* Valor de la transacción, formateado como moneda local */}
                                <td>
                                    {new Intl.NumberFormat("es-CO", {
                                        style: "currency",
                                        currency: "COP",
                                    }).format(Number(tx.amount))}
                                </td>
                                {/* Identificador único de la transacción */}
                                <td className="text-mono">{tx.id}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}
