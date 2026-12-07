import type { Carrier, SolicitudInformacion } from '../types/models';

// Datos ficticios para probar las funciones del Hito 2.
export const carriers: Carrier[] = [
  { id: 4, nombre: 'MRW', paises: ['España'], costoPorKg: 6.8, tasaEntregaATiempo: 92 },
  { id: 1, nombre: 'UPS', paises: ['Estados Unidos'], costoPorKg: 9.5, tasaEntregaATiempo: 96 },
  { id: 6, nombre: 'DHL', paises: ['Estados Unidos', 'España'], costoPorKg: 11.2, tasaEntregaATiempo: 94 },
  { id: 2, nombre: 'FedEx', paises: ['Estados Unidos'], costoPorKg: 10.1, tasaEntregaATiempo: 96 },
  { id: 5, nombre: 'SEUR', paises: ['España'], costoPorKg: 6.4, tasaEntregaATiempo: 88 },
  { id: 7, nombre: 'Reparto Local Zaragoza', paises: ['España'], costoPorKg: 5.2, tasaEntregaATiempo: 78 },
  { id: 3, nombre: 'Reparto Local Los Ángeles', paises: ['Estados Unidos'], costoPorKg: 8.0, tasaEntregaATiempo: 81 },
];

export const solicitudes: SolicitudInformacion[] = [

  {
    nombreEmpresa: 'Atelier Norte SL',
    personaContacto: 'Marta Ruiz',
    email: 'marta@ateliernorte.com',
    telefono: '+34 976 555 010',
    sitioWeb: 'https://ateliernorte.com',
    paisOperacion: 'España',
    tipoProducto: 'Moda',
    volumenMensual: '501-2000',
    serviciosInteres: ['Almacenaje', 'Última milla'],
    trabajaConOtro3PL: 'No',
    comentarios: 'Buscamos reducir tiempos de entrega.',
    aceptaPolitica: true,
  },
  // Moda con volumen bajo: tiene q  disparar la advertencia
  {
    nombreEmpresa: 'Nube Ropa',
    personaContacto: 'Julia Peña',
    email: 'julia@noperopa.com',
    telefono: '+1 213 555 0101',
    paisOperacion: 'Estados Unidos',
    tipoProducto: 'Moda',
    volumenMensual: '0-100',
    serviciosInteres: ['Almacenaje'],
    trabajaConOtro3PL: 'Estoy evaluando opciones',
    aceptaPolitica: true,
  },
  // Volumen bajo pero en Alimentación: no tiene q disparar la advertencia
  {
    nombreEmpresa: 'Sabores del Valle',
    personaContacto: 'Luis Ortega',
    email: 'luis@saboresdelvalle.com',
    telefono: '+34 600 123 456',
    paisOperacion: 'España',
    tipoProducto: 'Alimentación',
    volumenMensual: '0-100',
    serviciosInteres: ['Última milla'],
    trabajaConOtro3PL: 'Sí',
    aceptaPolitica: true,
  },
  // Electrónica, volumen alto, sin sitioWeb, tres servicios
  {
    nombreEmpresa: 'VoltTech Inc',
    personaContacto: 'Daniel Brooks',
    email: 'daniel@volttech.com',
    telefono: '+1 310 555 0188',
    paisOperacion: 'Ambos',
    tipoProducto: 'Electrónica',
    volumenMensual: '2000+',
    serviciosInteres: ['Almacenaje', 'Última milla', 'Logística inversa'],
    trabajaConOtro3PL: 'Estoy evaluando opciones',
    comentarios: 'Alto volumen de devoluciones en Navidad.',
    aceptaPolitica: true,
  },
  // Cosmética, sin comentarios
  {
    nombreEmpresa: 'Bella Piel Cosmetics',
    personaContacto: 'Sofía Lamas',
    email: 'sofia@bellapiel.com',
    telefono: '+1 424 555 0144',
    sitioWeb: 'https://bellapiel.com',
    paisOperacion: 'Estados Unidos',
    tipoProducto: 'Cosmética',
    volumenMensual: '101-500',
    serviciosInteres: ['Logística inversa'],
    trabajaConOtro3PL: 'Sí',
    aceptaPolitica: true,
  },
  // Moda con volumen incierto
  {
    nombreEmpresa: 'Hilos y Co',
    personaContacto: 'Carmen Vidal',
    email: 'carmen@hilosyco.com',
    telefono: '+34 976 555 020',
    paisOperacion: 'Otro',
    tipoProducto: 'Moda',
    volumenMensual: 'No estoy seguro',
    serviciosInteres: ['Última milla'],
    trabajaConOtro3PL: 'No',
    aceptaPolitica: true,
  },
  // Inválida a propósito: rompe casi todas las reglas
  {
    nombreEmpresa: 'A',
    personaContacto: 'Pedro',
    email: 'pedro-sin-arroba',
    telefono: '987654321',
    sitioWeb: 'trackflow.com',
    paisOperacion: 'Otro',
    tipoProducto: 'Otro',
    volumenMensual: '101-500',
    serviciosInteres: [],
    trabajaConOtro3PL: 'No',
    aceptaPolitica: false,
  },
];