import { BuyResponse } from "../types";

/**
 * Componente TicketModal.
 * Muestra un modal con la información del ticket generado tras una transacción exitosa.
 *
 * Props:
 * - data: Datos del ticket, incluyendo título, logo, encabezado, cuerpo y pie de página.
 * - onClose: Función que se ejecuta al cerrar el modal.
 */
export default function TicketModal({
    data,
    onClose,
}: {
    data: BuyResponse["data"];
    onClose: () => void;
}) {
    // Extrae el cuerpo del ticket, que contiene los campos principales de la transacción.
    const body = data.ticket.body;
    return (
        // Fondo semitransparente que cubre toda la pantalla y centra el modal.
        <div className="fixed inset-0 bg-black/40 grid place-items-center p-4 z-50">
            {/* Tarjeta principal del modal con contenido del ticket */}
            <div className="c-card max-w-lg w-full">
                {/* Encabezado del modal: título del ticket y botón para cerrar */}
                <div className="flex items-center justify-between">
                    <h3 className="h2">{data.ticket.title}</h3>
                    <button className="c-btn c-btn--ghost" onClick={onClose}>
                        Cerrar
                    </button>
                </div>
                {/* Sección superior: logo del proveedor y encabezado del ticket */}
                <div className="mt-4 flex gap-4 items-start">
                    <img src={data.ticket.logo} alt="logo" className="c-logo" />
                    <pre className="whitespace-pre-wrap text-sm">
                        {data.ticket.header}
                    </pre>
                </div>
                {/* Detalle del ticket: muestra cada campo del cuerpo con su valor */}
                <div className="mt-4 text-sm">
                    {Object.entries(body).map(([k, v]) => (
                        <div
                            key={k}
                            className="flex justify-between border-b border-neutral-200 py-1"
                        >
                            <span className="text-muted">{k}</span>
                            <span className="font-semibold">{v}</span>
                        </div>
                    ))}
                </div>
                {/* Pie de página del ticket, normalmente con información adicional o advertencias */}
                <p className="mt-4 text-sm whitespace-pre-wrap text-muted">
                    {data.ticket.footer}
                </p>
            </div>
        </div>
    );
}
