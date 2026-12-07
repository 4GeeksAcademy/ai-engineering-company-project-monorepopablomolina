import { carriers } from './data/sample';
import {
  filtrarCarriersPorPais,
  filtrarCarriersPorRangoDeCosto,
  ordenarPor,
  ordenarPorVariosCriterios,
} from './utils/collections';
import { 
    busquedaLineal, busquedaBinaria 
} from './utils/search';
console.log(filtrarCarriersPorPais(carriers, 'España').map((c) => c.nombre));
console.log(filtrarCarriersPorRangoDeCosto(carriers, 6, 10).map((c) => c.nombre));
console.log(ordenarPor(carriers, 'id', 'asc').map((c) => c.id));
console.log(
  ordenarPorVariosCriterios(carriers, [
    { campo: 'tasaEntregaATiempo', direccion: 'desc' },
    { campo: 'costoPorKg', direccion: 'asc' },
  ]).map((c) => c.nombre),
);
console.log(carriers[0].nombre);


const ordenados = ordenarPor(carriers, 'id', 'asc');

console.log(busquedaLineal(carriers, (c) => c.nombre === 'SEUR'));
console.log(busquedaLineal(carriers, (c) => c.nombre === 'Inexistente'));
console.log(busquedaBinaria(ordenados, 1));
console.log(busquedaBinaria(ordenados, 7));
console.log(busquedaBinaria(ordenados, 4));
console.log(busquedaBinaria(ordenados, 99));
console.log(busquedaBinaria([], 1));