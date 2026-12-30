// ==== Hito 1: formulario de solicitud ====

// ---- Opciones fijas ----
export type Pais = 'Estados Unidos' | 'España';

export type PaisOperacion = Pais | 'Ambos' | 'Otro';

export type TipoProducto =
  | 'Moda'
  | 'Electrónica'
  | 'Cosmética'
  | 'Alimentación'
  | 'Otro';

export type VolumenMensual =
  | '0-100'
  | '101-500'
  | '501-2000'
  | '2000+'
  | 'No estoy seguro';

export type ServicioInteres =
  | 'Almacenaje'
  | 'Última milla'
  | 'Logística inversa';

export type RespuestaTresPL = 'Sí' | 'No' | 'Estoy evaluando opciones';

// ---- Entidades ----
export interface SolicitudInformacion {
  nombreEmpresa: string;
  personaContacto: string;
  email: string;
  telefono: string;
  sitioWeb?: string;
  paisOperacion: PaisOperacion;
  tipoProducto: TipoProducto;
  volumenMensual: VolumenMensual;
  serviciosInteres: ServicioInteres[];
  trabajaConOtro3PL: RespuestaTresPL;
  comentarios?: string;
  aceptaPolitica: boolean;
}

// ==== Hito 2: almacén y transportistas ====

export interface Product {
  sku: string;
  name: string;
  category: ProductCategory;
  weightKg: number;
  dimensions: Dimensions;
  warehouse: WarehouseLocation;
  stockQuantity: number;
  minStockThreshold: number;
  unitCostUSD: number;
  isFragile: boolean;
  status: ProductStatus;
}

export interface Dimensions {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}

export type ProductCategory =
  | 'Fashion'
  | 'Electronics'
  | 'Cosmetics'
  | 'Home'
  | 'Other';
export type WarehouseLocation = 'Los Angeles' | 'Zaragoza';
export type ProductStatus = 'Active' | 'Low stock' | 'Out of stock' | 'Discontinued';

export interface Shipment {
  id: string;
  sku: string;
  quantity: number;
  origin: WarehouseLocation;
  destination: Destination;
  priority: ShipmentPriority;
  declaredValueUSD: number;
  carrier: string | null;
  status: ShipmentStatus;
  createdAt: Date;
}

export interface Destination {
  city: string;
  country: Country;
  postalCode: string;
  distanceKm: number;
}

export type Country = 'United States' | 'Spain';
export type ShipmentPriority = 'Standard' | 'Express' | 'Same-day';
export type ShipmentStatus =
  | 'Pending'
  | 'Assigned'
  | 'In transit'
  | 'Delivered'
  | 'Failed';

export interface Carrier {
  id: string;
  name: string;
  operatesIn: Country[];
  baseRateUSD: number;
  ratePerKgUSD: number;
  ratePerKmUSD: number;
  avgDeliveryDays: number;
  onTimeRate: number;
  maxWeightKg: number;
  handlesFragile: boolean;
  acceptsPriority: ShipmentPriority[];
}

export interface InventoryMovement {
  id: string;
  sku: string;
  warehouse: WarehouseLocation;
  type: MovementType;
  quantity: number;
  reason: string;
  timestamp: Date;
}

export type MovementType = 'Inbound' | 'Outbound' | 'Transfer' | 'Adjustment';
