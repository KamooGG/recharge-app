/**
 * Componente LoadingSkeleton.
 * Muestra un conjunto de barras animadas simulando el contenido mientras se cargan datos.
 *
 * Props:
 * - lines (number, opcional): Número de líneas/barras a mostrar. Por defecto son 3.
 */
export default function LoadingSkeleton({ lines = 3 }: { lines?: number }) {
    return (
        // Contenedor con animación de "pulse" para indicar carga.
        <div className="animate-pulse space-y-3">
            {/* Genera un arreglo con la cantidad de líneas y renderiza una barra por cada elemento */}
            {Array.from({ length: lines }).map((_, i) => (
                // Cada barra tiene altura fija, color neutro y bordes redondeados.
                <div key={i} className="h-6 bg-neutral-200 rounded" />
            ))}
        </div>
    );
}
