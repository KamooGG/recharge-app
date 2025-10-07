import { Supplier } from "../types";

/**
 * Props del componente SupplierSelect:
 * - suppliers: Arreglo de proveedores disponibles para seleccionar.
 * - value: Código del proveedor actualmente seleccionado.
 * - onChange: Función que se llama cuando el usuario selecciona un proveedor diferente.
 */
type Props = {
    suppliers: Supplier[];
    value: string;
    onChange: (code: string) => void;
};

/**
 * Componente SupplierSelect.
 * Permite al usuario seleccionar un proveedor de recarga, mostrando un selector tipo <select>
 * y una cuadrícula de botones con los logos y nombres de los proveedores.
 */
export default function SupplierSelect({ suppliers, value, onChange }: Props) {
    return (
        <div>
            {/* Etiqueta para el selector de proveedor */}
            <label className="c-label">Proveedor</label>
            {/* Selector tipo <select> para elegir proveedor por lista desplegable */}
            <select
                className="c-input"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="">Selecciona…</option>
                {/* Opciones generadas a partir del arreglo de proveedores */}
                {suppliers.map((s) => (
                    <option value={s.supplierCode} key={s.supplierCode}>
                        {s.supplierDescription}
                    </option>
                ))}
            </select>

            {/* Cuadrícula de botones para seleccionar proveedor visualmente */}
            <div
                className="mt-3 c-supplier-grid"
                role="radiogroup"
                aria-label="Proveedor"
            >
                {suppliers.map((s) => {
                    // Determina si el proveedor está seleccionado
                    const selected = value === s.supplierCode;
                    return (
                        <button
                            type="button"
                            key={s.supplierCode}
                            className={`c-btn ${
                                selected ? "c-btn--pressed" : "c-btn--ghost"
                            }`}
                            onClick={() => onChange(s.supplierCode)}
                            aria-pressed={selected}
                            aria-label={s.supplierDescription}
                            title={s.supplierDescription}
                        >
                            {/* Logo del proveedor */}
                            <img
                                src={s.supplierLogo}
                                alt=""
                                className="c-logo"
                            />
                            {/* Nombre/Descripción del proveedor */}
                            <span className="text-sm">
                                {s.supplierDescription}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
