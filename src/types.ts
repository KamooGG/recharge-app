/**
 * Tipo para la petición de autenticación.
 * Incluye usuario, contraseña y identificador de comercio.
 */
export type AuthRequest = { 
  username: string; 
  password: string; 
  commerce: number; 
};

/**
 * Tipo para la respuesta de autenticación.
 * Incluye estado, mensaje, código y datos con el token, tipo y expiración.
 */
export type AuthResponse = {
  state: boolean;
  message: string;
  code: string;
  data: { 
    token: string; 
    type: 'Bearer'; 
    expiration: string 
  };
};

/**
 * Tipo para un proveedor de recarga.
 * Incluye código, descripción y logo del proveedor.
 */
export type Supplier = { 
  supplierCode: string; 
  supplierDescription: string; 
  supplierLogo: string; 
};

/**
 * Tipo para la respuesta al buscar proveedores.
 * Incluye estado, mensaje, código y arreglo de proveedores.
 */
export type FindSuppliersResponse = {
  state: boolean;
  message: string;
  code: string;
  data: { suppliers: Supplier[] };
};

/**
 * Tipo para la petición de recarga.
 * Incluye datos del punto de venta, terminal, contraseña transaccional,
 * número de teléfono, monto, identificador de transacción, código de producto
 * y datos opcionales de ubicación.
 */
export type BuyRequest = {
  pointOfSale: number;
  terminal: string;
  transactionalPassword: string;
  number: string;
  amount: number;
  trace: string;
  productCode: string;
  Ciudad?: string;
  Latitud?: string;
  Longitud?: string;
};

/**
 * Tipo para la respuesta de recarga.
 * Incluye estado, mensaje, código y datos con fecha, mensaje, id de transacción,
 * código de autorización, identificador de transacción y ticket con detalles.
 */
export type BuyResponse = {
  state: boolean;
  message: string;
  code: string;
  data: {
    date: string;
    message: string;
    transactionId: number;
    authorizationCode: string;
    trace: string;
    ticket: {
      header: string;
      title: string;
      body: Record<string, string>;
      footer: string;
      logo: string;
    };
  };
};

/**
 * Tipo para una transacción almacenada localmente.
 * Incluye id, fecha, teléfono, código y descripción del proveedor, monto y ticket opcional.
 */
export type StoredTx = {
  id: string;
  date: string;
  phone: string;
  supplierCode: string;
  supplierDescription: string;
  amount: number;
  ticket?: BuyResponse['data']['ticket'];
};