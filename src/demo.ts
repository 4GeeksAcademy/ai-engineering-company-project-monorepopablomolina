import { carriers, solicitudes } from './data/sample';
import {
  filtrarCarriersPorPais,
  filtrarCarriersPorRangoDeCosto,
  ordenarPor,
  ordenarPorVariosCriterios,
} from './utils/collections';
import { busquedaLineal, busquedaBinaria } from './utils/search';
import {
  contarSolicitudesPorTipoProducto,
  sumarCostosPorKg,
  promediarTasaEntregaATiempo,
  encontrarCarrierMasBarato,
  encontrarCarrierMasCaro,
} from './utils/transformations';

// Colecciones
console.log('Carriers de España:', filtrarCarriersPorPais(carriers, 'España').map((c) => c.nombre));
console.log('Costo entre 6 y 10:', filtrarCarriersPorRangoDeCosto(carriers, 6, 10).map((c) => c.nombre));
console.log('Ids ordenados:', ordenarPor(carriers, 'id', 'asc').map((c) => c.id));
console.log(
  'Por tasa desc y costo asc:',
  ordenarPorVariosCriterios(carriers, [
    { campo: 'tasaEntregaATiempo', direccion: 'desc' },
    { campo: 'costoPorKg', direccion: 'asc' },
  ]).map((c) => c.nombre),
);
console.log('Primer carrier original:', carriers[0].nombre);

// Búsquedas
const ordenados = ordenarPor(carriers, 'id', 'asc');
console.log('Lineal SEUR:', busquedaLineal(carriers, (c) => c.nombre === 'SEUR'));
console.log('Lineal inexistente:', busquedaLineal(carriers, (c) => c.nombre === 'Inexistente'));
console.log('Binaria id 1:', busquedaBinaria(ordenados, 1));
console.log('Binaria id 7:', busquedaBinaria(ordenados, 7));
console.log('Binaria id 4:', busquedaBinaria(ordenados, 4));
console.log('Binaria id 99:', busquedaBinaria(ordenados, 99));
console.log('Binaria array vacío:', busquedaBinaria([], 1));

// Transformaciones
console.log('Solicitudes por tipo:', contarSolicitudesPorTipoProducto(solicitudes));
console.log('Suma de costos:', sumarCostosPorKg(carriers));
console.log('Promedio de tasa:', promediarTasaEntregaATiempo(carriers));
console.log('Más barato:', encontrarCarrierMasBarato(carriers)?.nombre);
console.log('Más caro:', encontrarCarrierMasCaro(carriers)?.nombre);
console.log('Promedio con lista vacía:', promediarTasaEntregaATiempo([]));
console.log('Más barato con lista vacía:', encontrarCarrierMasBarato([]));