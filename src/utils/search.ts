import type { Carrier } from '../types/models';

export function busquedaLineal<T>(
  items: T[],
  coincide: (item: T) => boolean,
): number {
  for (let i = 0; i < items.length; i++) {
    if (coincide(items[i])) {
      return i;
    }
  }
  return -1;
}

// Requiere que carriersOrdenados venga ordenado por id de menor a mayor.
export function busquedaBinaria(
  carriersOrdenados: Carrier[],
  idBuscado: number,
): number {
  let bajo = 0;
  let alto = carriersOrdenados.length - 1;

  while (bajo <= alto) {
    const medio = Math.floor((bajo + alto) / 2);
    const idMedio = carriersOrdenados[medio].id;

    if (idMedio === idBuscado) {
      return medio;
    }
    if (idMedio < idBuscado) {
      bajo = medio + 1;
    } else {
      alto = medio - 1;
    }
  }

  return -1;
}