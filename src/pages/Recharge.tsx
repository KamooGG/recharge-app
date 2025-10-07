// Importa hooks de React para manejar estado y memorizar valores.
import { useMemo, useState } from "react";

// Importa el componente para seleccionar proveedor.
import SupplierSelect from "../components/SupplierSelect";

// Importa el componente para mostrar un esqueleto de carga mientras se obtienen los proveedores.
import LoadingSkeleton from "../components/LoadingSkeleton";

// Importa el modal para mostrar el ticket de la transacción.
import TicketModal from "../components/TicketModal";

// Importa el hook personalizado para obtener la lista de proveedores.
import { useSuppliers } from "../hooks/useSuppliers";

// Importa el hook personalizado para realizar la recarga.
import { useRecharge } from "../hooks/useRecharge";

// Importa el esquema de validación para los datos de recarga.
import { rechargeSchema } from "../utils/validation";

// Importa la función toast para mostrar notificaciones.
import { toast } from "sonner";

/**
 * Componente para realizar una nueva recarga.
 * Permite seleccionar proveedor, ingresar número de teléfono y monto, y envía la transacción.
 */
export default function Recharge() {
    // Obtiene variables de entorno necesarias para la transacción.
    const pointOfSale = import.meta.env.VITE_POINT_OF_SALE as string;
    const terminal = import.meta.env.VITE_TERMINAL as string;
    const transactionalPassword = import.meta.env.VITE_TX_PASSWORD as string;

    // Obtiene la lista de proveedores y el estado de carga/error.
    const {
        suppliers,
        loading: loadingSup,
        error: supError,
    } = useSuppliers(pointOfSale);

    // Obtiene funciones y estados para realizar la recarga.
    const { buy, loading, ticket, error } = useRecharge();

    // Estado para el código del proveedor seleccionado.
    const [supplierCode, setSupplierCode] = useState("");

    // Estado para el número de teléfono ingresado.
    const [phone, setPhone] = useState("");

    // Estado para el monto de la recarga.
    const [amount, setAmount] = useState<number | "">("");

    /**
     * Memoriza el proveedor seleccionado para mostrar el resumen.
     */
    const selected = useMemo(
        () => suppliers.find((s) => s.supplierCode === supplierCode),
        [suppliers, supplierCode]
    );

    /**
     * Maneja el envío del formulario de recarga.
     * Valida los datos, muestra errores si son inválidos y envía la transacción si todo está correcto.
     */
    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();

        // Valida los datos ingresados usando el esquema de validación.
        const parsed = rechargeSchema.safeParse({
            supplierCode,
            phone,
            amount: Number(amount),
        });
        if (!parsed.success) {
            const first = parsed.error.errors[0]?.message ?? "Datos inválidos";
            toast.error(first);
            return;
        }
        try {
            // Construye el cuerpo de la petición con los datos necesarios.
            const body = {
                pointOfSale: Number(pointOfSale),
                terminal: String(terminal),
                transactionalPassword: String(transactionalPassword),
                number: phone,
                amount: Number(amount),
                productCode: supplierCode,
                Ciudad: "110001",
                Latitud: "225;36,34.96",
                Longitud: "225;36,34.96",
            };
            // Realiza la compra/recarga.
            await buy(body);
            toast.success("Transacción enviada");
        } catch (e) {
            // Muestra error si la transacción falla.
            toast.error(error ?? "No se pudo procesar");
        }
    }

    return (
        <section className="grid md:grid-cols-2 gap-6">
            {/* Tarjeta para el formulario de recarga */}
            <div className="c-card">
                <h2 className="h2 mb-3">Nueva recarga</h2>
                {loadingSup ? (
                    // Muestra esqueleto de carga mientras se obtienen los proveedores.
                    <LoadingSkeleton lines={5} />
                ) : supError ? (
                    // Muestra error si no se pudieron cargar los proveedores.
                    <p className="c-error">{supError}</p>
                ) : (
                    // Formulario para ingresar datos de la recarga.
                    <form onSubmit={onSubmit} className="space-y-4">
                        {/* Selector de proveedor */}
                        <SupplierSelect
                            suppliers={suppliers}
                            value={supplierCode}
                            onChange={setSupplierCode}
                        />
                        <div>
                            <label className="c-label">
                                Número de teléfono
                            </label>
                            <input
                                className="c-input"
                                inputMode="numeric"
                                maxLength={10}
                                value={phone}
                                onChange={(e) =>
                                    setPhone(
                                        e.target.value.replace(/[^0-9]/g, "")
                                    )
                                }
                                placeholder="3xxxxxxxxx"
                            />
                            <p className="c-help">
                                Debe iniciar en 3 y tener 10 dígitos.
                            </p>
                        </div>
                        <div>
                            <label className="c-label">Valor de recarga</label>
                            <input
                                className="c-input"
                                inputMode="numeric"
                                value={String(amount)}
                                onChange={(e) => {
                                    const v = e.target.value.replace(
                                        /[^0-9]/g,
                                        ""
                                    );
                                    setAmount(v === "" ? "" : Number(v));
                                }}
                                placeholder="1000"
                            />
                            <p className="c-help">
                                Mínimo 1,000 – Máximo 100,000
                            </p>
                        </div>
                        <button
                            className="c-btn c-btn--primary c-btn--full"
                            disabled={loading}
                        >
                            {loading ? "Procesando…" : "Recargar"}
                        </button>
                    </form>
                )}
            </div>

            {/* Tarjeta para mostrar el resumen de la recarga */}
            <div className="c-card">
                <h2 className="h2 mb-3">Resumen</h2>
                {selected ? (
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            {/* Logo y descripción del proveedor seleccionado */}
                            <img
                                src={selected.supplierLogo}
                                className="c-logo"
                            />
                            <div>
                                <p className="font-semibold">
                                    {selected.supplierDescription}
                                </p>
                                <p className="text-sm text-muted">
                                    Código: {selected.supplierCode}
                                </p>
                            </div>
                        </div>
                        <div className="text-sm">
                            {/* Muestra el número de teléfono y el valor de la recarga */}
                            <p>
                                <span className="text-muted">Teléfono:</span>{" "}
                                {phone || "—"}
                            </p>
                            <p>
                                <span className="text-muted">Valor:</span>{" "}
                                {amount
                                    ? new Intl.NumberFormat("es-CO", {
                                          style: "currency",
                                          currency: "COP",
                                      }).format(Number(amount))
                                    : "—"}
                            </p>
                        </div>
                    </div>
                ) : (
                    // Mensaje si no se ha seleccionado proveedor.
                    <p className="text-muted">
                        Selecciona un proveedor para ver el resumen.
                    </p>
                )}
            </div>

            {/* Modal para mostrar el ticket de la transacción si existe */}
            {ticket && (
                <TicketModal
                    data={ticket}
                    onClose={() => window.location.reload()}
                />
            )}
        </section>
    );
}
