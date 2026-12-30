import type {
  Carrier,
  Product,
  ProductCategory,
  SolicitudInformacion,
  TipoProducto,
  VolumenMensual,
  WarehouseLocation,
} from '../types/models';

export type DireccionOrden = 'asc' | 'desc';

export interface CriterioOrden<T> {
  campo: keyof T;
  direccion: DireccionOrden;
}

// ---- Filtros ----

export function filterProductsByWarehouse(
  products: Product[],
  warehouse: WarehouseLocation,
): Product[] {
  return products.filter((product) => product.warehouse === warehouse);
}

export function filterProductsByCategory(
  products: Product[],
  category: ProductCategory,
): Product[] {
  return products.filter((product) => product.category === category);
}

export function filterLowStockProducts(products: Product[]): Product[] {
  return products.filter((product) => product.stockQuantity <= product.minStockThreshold);
}

export function filtrarSolicitudesPorTipoProducto(
  solicitudes: SolicitudInformacion[],
  tipoProducto: TipoProducto,
): SolicitudInformacion[] {
  return solicitudes.filter((solicitud) => solicitud.tipoProducto === tipoProducto);
}

export function filtrarSolicitudesPorVolumen(
  solicitudes: SolicitudInformacion[],
  volumenMensual: VolumenMensual,
): SolicitudInformacion[] {
  return solicitudes.filter((solicitud) => solicitud.volumenMensual === volumenMensual);
}

// ---- Ordenamiento ----

function compararValores(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  return String(a).localeCompare(String(b));
}

function factorDireccion(direccion: DireccionOrden): number {
  return direccion === 'asc' ? 1 : -1;
}

export function ordenarPorVariosCriterios<T>(
  items: T[],
  criterios: CriterioOrden<T>[],
): T[] {
  return [...items].sort((a, b) => {
    for (const { campo, direccion } of criterios) {
      const resultado = compararValores(a[campo], b[campo]) * factorDireccion(direccion);
      if (resultado !== 0) {
        return resultado;
      }
    }
    return 0;
  });
}

export function ordenarPor<T>(
  items: T[],
  campo: keyof T,
  direccion: DireccionOrden,
): T[] {
  return ordenarPorVariosCriterios(items, [{ campo, direccion }]);
}

export function sortProductsByStock(products: Product[], order: DireccionOrden): Product[] {
  return ordenarPor(products, 'stockQuantity', order);
}

export function sortCarriersByReliability(carriers: Carrier[], order: DireccionOrden): Carrier[] {
  return ordenarPor(carriers, 'onTimeRate', order);
}
