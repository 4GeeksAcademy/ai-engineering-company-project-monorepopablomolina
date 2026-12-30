import type { Product, Shipment } from '../types/models';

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

export function findProductBySKU(products: Product[], sku: string): Product | null {
  const skuBuscado = sku.toLowerCase();
  const indice = busquedaLineal(products, (product) => product.sku.toLowerCase() === skuBuscado);
  return indice === -1 ? null : products[indice];
}

export function findShipmentById(shipments: Shipment[], id: string): Shipment | null {
  const indice = busquedaLineal(shipments, (shipment) => shipment.id === id);
  return indice === -1 ? null : shipments[indice];
}

// Requiere que sortedProducts venga ordenado por weightKg de menor a mayor.
export function binarySearchProductByWeight(
  sortedProducts: Product[],
  targetWeight: number,
): number {
  let bajo = 0;
  let alto = sortedProducts.length - 1;

  while (bajo <= alto) {
    const medio = Math.floor((bajo + alto) / 2);
    const pesoMedio = sortedProducts[medio].weightKg;

    if (pesoMedio === targetWeight) {
      return medio;
    }
    if (pesoMedio < targetWeight) {
      bajo = medio + 1;
    } else {
      alto = medio - 1;
    }
  }

  return -1;
}
