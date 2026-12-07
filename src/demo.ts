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
import {
  filtrarSolicitudesValidas,
  validarCarrier,
  validarSolicitud,
} from './utils/validations';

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

// Validaciones
solicitudes.forEach((solicitud) => {
  const resultado = validarSolicitud(solicitud);
  console.log(
    `${solicitud.nombreEmpresa}: válida=${resultado.esValido}, errores=${resultado.errores.length}, advertencias=${resultado.advertencias.length}`,
  );
});
console.log('Errores de la solicitud inválida:', validarSolicitud(solicitudes[6]).errores);
console.log('Advertencia de Nube Ropa:', validarSolicitud(solicitudes[1]).advertencias);
console.log('Solicitudes válidas:', filtrarSolicitudesValidas(solicitudes).length);
console.log('Carriers del sample válidos:', carriers.every((c) => validarCarrier(c).esValido));
console.log(
  'Carrier inválido:',
  validarCarrier({ id: 0, nombre: '', paises: [], costoPorKg: -1, tasaEntregaATiempo: 120 }).errores,
);