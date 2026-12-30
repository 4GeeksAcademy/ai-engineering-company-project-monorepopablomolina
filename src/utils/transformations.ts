import type {
  Carrier,
  Product,
  ProductCategory,
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
  SolicitudInformacion,
  TipoProducto,
} from '../types/models';

export interface CarrierSelection {
  carrier: Carrier;
  score: number;
  cost: number;
}

export interface CarrierUsage {
  carrier: string;
  count: number;
}

const PUNTAJE_MINIMO = 50;

const RECARGO_POR_PRIORIDAD: Record<ShipmentPriority, number> = {
  Standard: 0,
  Express: 0.3,
  'Same-day': 0.6,
};

function redondearDosDecimales(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

// ---- Costos y selección de transportista ----

export function calculateShippingCost(
  shipment: Shipment,
  product: Product,
  carrier: Carrier,
): number {
  const costoPeso = product.weightKg * carrier.ratePerKgUSD * shipment.quantity;
  const costoDistancia = shipment.destination.distanceKm * carrier.ratePerKmUSD;
  const subtotal = carrier.baseRateUSD + costoPeso + costoDistancia;

  return redondearDosDecimales(subtotal * (1 + RECARGO_POR_PRIORIDAD[shipment.priority]));
}

export function scoreCarrierForShipment(
  carrier: Carrier,
  shipment: Shipment,
  product: Product,
): number {
  const pesoTotal = product.weightKg * shipment.quantity;

  const puntosPais = carrier.operatesIn.includes(shipment.destination.country) ? 20 : 0;
  const puntosPeso = pesoTotal <= carrier.maxWeightKg ? 20 : 0;
  const puntosPrioridad = carrier.acceptsPriority.includes(shipment.priority) ? 15 : 0;
  const puntosFragil = !product.isFragile || carrier.handlesFragile ? 15 : 0;
  const puntosConfiabilidad = carrier.onTimeRate * 0.3;

  return redondearDosDecimales(
    puntosPais + puntosPeso + puntosPrioridad + puntosFragil + puntosConfiabilidad,
  );
}

export function selectBestCarrier(
  carriers: Carrier[],
  shipment: Shipment,
  product: Product,
): CarrierSelection | null {
  return carriers
    .map((carrier) => ({
      carrier,
      score: scoreCarrierForShipment(carrier, shipment, product),
      cost: calculateShippingCost(shipment, product, carrier),
    }))
    .filter(({ score }) => score >= PUNTAJE_MINIMO)
    .reduce<CarrierSelection | null>(
      (mejor, opcion) => (mejor === null || opcion.cost < mejor.cost ? opcion : mejor),
      null,
    );
}

// ---- Reportes ----

export function countProductsByCategory(products: Product[]): Record<ProductCategory, number> {
  const conteoInicial: Record<ProductCategory, number> = {
    Fashion: 0,
    Electronics: 0,
    Cosmetics: 0,
    Home: 0,
    Other: 0,
  };

  return products.reduce(
    (conteo, product) => ({
      ...conteo,
      [product.category]: conteo[product.category] + 1,
    }),
    conteoInicial,
  );
}

export function calculateTotalInventoryValue(products: Product[]): number {
  const total = products.reduce(
    (suma, product) => suma + product.stockQuantity * product.unitCostUSD,
    0,
  );
  return redondearDosDecimales(total);
}

export function findHighestStockProduct(products: Product[]): Product | null {
  return products.reduce<Product | null>(
    (elegido, product) =>
      elegido === null || product.stockQuantity > elegido.stockQuantity ? product : elegido,
    null,
  );
}

export function findLowestStockProduct(products: Product[]): Product | null {
  return products.reduce<Product | null>(
    (elegido, product) =>
      elegido === null || product.stockQuantity < elegido.stockQuantity ? product : elegido,
    null,
  );
}

export function calculateAverageShipmentDistance(shipments: Shipment[]): number {
  if (shipments.length === 0) {
    return 0;
  }
  const total = shipments.reduce((suma, shipment) => suma + shipment.destination.distanceKm, 0);
  return redondearDosDecimales(total / shipments.length);
}

export function groupShipmentsByStatus(
  shipments: Shipment[],
): Record<ShipmentStatus, Shipment[]> {
  const gruposIniciales: Record<ShipmentStatus, Shipment[]> = {
    Pending: [],
    Assigned: [],
    'In transit': [],
    Delivered: [],
    Failed: [],
  };

  return shipments.reduce(
    (grupos, shipment) => ({
      ...grupos,
      [shipment.status]: [...grupos[shipment.status], shipment],
    }),
    gruposIniciales,
  );
}

export function findTopCarriers(shipments: Shipment[], topN: number): CarrierUsage[] {
  const conteo = new Map<string, number>();

  for (const { carrier } of shipments) {
    if (carrier !== null) {
      conteo.set(carrier, (conteo.get(carrier) ?? 0) + 1);
    }
  }

  return [...conteo]
    .map(([carrier, count]) => ({ carrier, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, Math.max(0, topN));
}

export function contarSolicitudesPorTipoProducto(
  solicitudes: SolicitudInformacion[],
): Record<TipoProducto, number> {
  const conteoInicial: Record<TipoProducto, number> = {
    Moda: 0,
    Electrónica: 0,
    Cosmética: 0,
    Alimentación: 0,
    Otro: 0,
  };

  return solicitudes.reduce(
    (conteo, solicitud) => ({
      ...conteo,
      [solicitud.tipoProducto]: conteo[solicitud.tipoProducto] + 1,
    }),
    conteoInicial,
  );
}
