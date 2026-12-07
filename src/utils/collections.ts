import type {
  Carrier,
  Pais,
  SolicitudInformacion,
  TipoProducto,
  VolumenMensual,
} from '../types/models';

export type DireccionOrden = 'asc' | 'desc';

export interface CriterioOrden<T> {
  campo: keyof T;
  direccion: DireccionOrden;
}

export interface CriteriosCarrier {
  pais?: Pais;
  costoMin?: number;
  costoMax?: number;
  tasaMinima?: number;
}

// ---- Filtros ----

export function filtrarCarriers(
  carriers: Carrier[],
  criterios: CriteriosCarrier,
): Carrier[] {
  const { pais, costoMin, costoMax, tasaMinima } = criterios;

  return carriers.filter(
    (carrier) =>
      (pais === undefined || carrier.paises.includes(pais)) &&
      (costoMin === undefined || carrier.costoPorKg >= costoMin) &&
      (costoMax === undefined || carrier.costoPorKg <= costoMax) &&
      (tasaMinima === undefined || carrier.tasaEntregaATiempo >= tasaMinima),
  );
}

export function filtrarCarriersPorPais(carriers: Carrier[], pais: Pais): Carrier[] {
  return filtrarCarriers(carriers, { pais });
}

export function filtrarCarriersPorRangoDeCosto(
  carriers: Carrier[],
  costoMin: number,
  costoMax: number,
): Carrier[] {
  return filtrarCarriers(carriers, { costoMin, costoMax });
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