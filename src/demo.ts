import {
  sampleCarriers,
  sampleMovements,
  sampleProducts,
  sampleShipment,
  sampleShipments,
  solicitudes,
} from './data/sample';
import {
  filterLowStockProducts,
  filterProductsByCategory,
  filterProductsByWarehouse,
  ordenarPor,
  ordenarPorVariosCriterios,
  sortCarriersByReliability,
  sortProductsByStock,
} from './utils/collections';
import {
  binarySearchProductByWeight,
  findProductBySKU,
  findShipmentById,
} from './utils/search';
import {
  calculateAverageShipmentDistance,
  calculateShippingCost,
  calculateTotalInventoryValue,
  contarSolicitudesPorTipoProducto,
  countProductsByCategory,
  findHighestStockProduct,
  findLowestStockProduct,
  findTopCarriers,
  groupShipmentsByStatus,
  scoreCarrierForShipment,
  selectBestCarrier,
} from './utils/transformations';
import {
  validarSolicitud,
  validateCarrier,
  validateProduct,
  validateShipment,
} from './utils/validations';

console.log('=== Colecciones ===');
console.log('En Los Angeles:', filterProductsByWarehouse(sampleProducts, 'Los Angeles').map((p) => p.sku));
console.log('Electronics:', filterProductsByCategory(sampleProducts, 'Electronics').map((p) => p.sku));
console.log('Stock bajo:', filterLowStockProducts(sampleProducts).map((p) => p.sku));
console.log('Por stock asc:', sortProductsByStock(sampleProducts, 'asc').map((p) => p.stockQuantity));
console.log('Por stock desc:', sortProductsByStock(sampleProducts, 'desc').map((p) => p.stockQuantity));
console.log('Carriers por confiabilidad:', sortCarriersByReliability(sampleCarriers, 'desc').map((c) => c.name));
console.log(
  'Por almacén y stock desc:',
  ordenarPorVariosCriterios(sampleProducts, [
    { campo: 'warehouse', direccion: 'asc' },
    { campo: 'stockQuantity', direccion: 'desc' },
  ]).map((p) => p.sku),
);
console.log('El original no cambia:', sampleProducts.map((p) => p.stockQuantity));

console.log('\n=== Búsquedas ===');
const productosPorPeso = ordenarPor(sampleProducts, 'weightKg', 'asc');
console.log('SKU en minúsculas:', findProductBySKU(sampleProducts, 'shoe-blk-42')?.name);
console.log('SKU inexistente:', findProductBySKU(sampleProducts, 'NO-EXISTE'));
console.log('Envío por id:', findShipmentById(sampleShipments, 'SH-2024-8823')?.destination.city);
console.log('Envío inexistente:', findShipmentById(sampleShipments, 'SH-0'));
console.log('Binaria 2.3 kg:', binarySearchProductByWeight(productosPorPeso, 2.3));
console.log('Binaria 99 kg:', binarySearchProductByWeight(productosPorPeso, 99));
console.log('Binaria lista vacía:', binarySearchProductByWeight([], 1));

console.log('\n=== Transportistas ===');
const laptop = findProductBySKU(sampleProducts, sampleShipment.sku);
if (laptop !== null) {
  sampleCarriers.forEach((carrier) => {
    const score = scoreCarrierForShipment(carrier, sampleShipment, laptop);
    const cost = calculateShippingCost(sampleShipment, laptop, carrier);
    console.log(`${carrier.name}: puntaje=${score}, costo=${cost} USD`);
  });
  const mejor = selectBestCarrier(sampleCarriers, sampleShipment, laptop);
  console.log('Mejor transportista:', mejor?.carrier.name, mejor?.score, mejor?.cost);
  console.log('Sin transportistas:', selectBestCarrier([], sampleShipment, laptop));
}

console.log('\n=== Reportes ===');
console.log('Productos por categoría:', countProductsByCategory(sampleProducts));
console.log('Valor del inventario:', calculateTotalInventoryValue(sampleProducts));
console.log('Mayor stock:', findHighestStockProduct(sampleProducts)?.sku);
console.log('Menor stock:', findLowestStockProduct(sampleProducts)?.sku);
console.log('Menor stock lista vacía:', findLowestStockProduct([]));
console.log('Distancia promedio:', calculateAverageShipmentDistance(sampleShipments));
console.log('Distancia promedio lista vacía:', calculateAverageShipmentDistance([]));
console.log(
  'Envíos por estado:',
  Object.entries(groupShipmentsByStatus(sampleShipments)).map(([estado, envios]) => `${estado}: ${envios.length}`),
);
console.log('Top transportistas:', findTopCarriers(sampleShipments, 2));
console.log('Movimientos de inventario:', sampleMovements.map((m) => `${m.type} ${m.quantity} ${m.sku}`));

console.log('\n=== Validaciones ===');
console.log('Productos válidos:', sampleProducts.every((p) => validateProduct(p).valid));
console.log('Envíos válidos:', sampleShipments.every((s) => validateShipment(s).valid));
console.log('Carriers válidos:', sampleCarriers.every((c) => validateCarrier(c).valid));
console.log('Producto inválido:', validateProduct({ ...sampleProducts[0], sku: '', weightKg: 101, unitCostUSD: 0 }));
console.log('Envío inválido:', validateShipment({ ...sampleShipment, quantity: 0, declaredValueUSD: -1 }));
console.log('Carrier inválido:', validateCarrier({ ...sampleCarriers[0], onTimeRate: 120, operatesIn: [] }));

console.log('\n=== Solicitudes del Hito 1 ===');
console.log('Solicitudes por tipo:', contarSolicitudesPorTipoProducto(solicitudes));
solicitudes.forEach((solicitud) => {
  const { esValido, errores, advertencias } = validarSolicitud(solicitud);
  console.log(
    `${solicitud.nombreEmpresa}: válida=${esValido}, errores=${errores.length}, advertencias=${advertencias.length}`,
  );
});
