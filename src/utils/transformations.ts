import type { Carrier, SolicitudInformacion, TipoProducto } from '../types/models';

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

export function sumarCostosPorKg(carriers: Carrier[]): number {
  return carriers.reduce((total, carrier) => total + carrier.costoPorKg, 0);
}

export function promediarTasaEntregaATiempo(carriers: Carrier[]): number {
  if (carriers.length === 0) {
    return 0;
  }
  const sumaTasas = carriers.reduce(
    (total, carrier) => total + carrier.tasaEntregaATiempo,
    0,
  );
  return sumaTasas / carriers.length;
}

export function encontrarCarrierMasBarato(carriers: Carrier[]): Carrier | undefined {
  return carriers.reduce<Carrier | undefined>(
    (masBarato, carrier) =>
      masBarato === undefined || carrier.costoPorKg < masBarato.costoPorKg
        ? carrier
        : masBarato,
    undefined,
  );
}

export function encontrarCarrierMasCaro(carriers: Carrier[]): Carrier | undefined {
  return carriers.reduce<Carrier | undefined>(
    (masCaro, carrier) =>
      masCaro === undefined || carrier.costoPorKg > masCaro.costoPorKg
        ? carrier
        : masCaro,
    undefined,
  );
}