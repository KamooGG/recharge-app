import { z } from 'zod';

/**
 * Esquema de validación para el número de teléfono.
 * - Debe ser una cadena de solo números.
 * - Debe tener exactamente 10 dígitos.
 * - Debe iniciar con el número 3.
 */
export const phoneSchema = z
  .string()
  .regex(/^\d+$/, 'Solo números')
  .length(10, 'Debe tener 10 dígitos')
  .refine((v) => v.startsWith('3'), 'Debe iniciar en 3');

/**
 * Esquema de validación para el monto de la recarga.
 * - Debe ser un número entero.
 * - Mínimo permitido: 1,000.
 * - Máximo permitido: 100,000.
 */
export const amountSchema = z
  .number({ invalid_type_error: 'Monto inválido' })
  .int('Debe ser entero')
  .min(1000, 'Mínimo 1,000')
  .max(100000, 'Máximo 100,000');

/**
 * Esquema de validación para los datos de recarga.
 * - supplierCode: Debe ser una cadena no vacía.
 * - phone: Debe cumplir con el esquema de teléfono.
 * - amount: Debe cumplir con el esquema de monto.
 */
export const rechargeSchema = z.object({
  supplierCode: z.string().min(1, 'Selecciona un proveedor'),
  phone: phoneSchema,
  amount: amountSchema
});

/**
 * Tipo TypeScript inferido a partir del esquema de recarga.
 * Representa la forma de los datos válidos para una recarga.
 */
export type RechargeInput = z.infer<typeof rechargeSchema>;