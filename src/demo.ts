import { carriers } from './data/sample';
import {
  filtrarCarriersPorPais,
  filtrarCarriersPorRangoDeCosto,
  ordenarPor,
  ordenarPorVariosCriterios,
} from './utils/collections';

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