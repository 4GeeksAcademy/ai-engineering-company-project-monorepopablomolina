import type {
  Carrier,
  PaisOperacion,
  Product,
  RespuestaTresPL,
  ServicioInteres,
  Shipment,
  SolicitudInformacion,
  TipoProducto,
  VolumenMensual,
} from '../types/models';

export interface ResultadoValidacion {
  esValido: boolean;
  errores: string[];
  advertencias: string[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

const PESO_MAXIMO_KG = 100;
const DIMENSION_MAXIMA_CM = 200;
const MAX_CARACTERES_COMENTARIOS = 500;
const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PATRON_TELEFONO = /^\+\d{1,3}(?:[\s-]?\d){6,14}$/;
const PATRON_URL = /^https?:\/\/[^\s]+\.[^\s]+$/;

const PAISES_OPERACION: readonly PaisOperacion[] = ['Estados Unidos', 'España', 'Ambos', 'Otro'];
const TIPOS_PRODUCTO: readonly TipoProducto[] = ['Moda', 'Electrónica', 'Cosmética', 'Alimentación', 'Otro'];
const TIPOS_PRODUCTO_OBJETIVO: readonly TipoProducto[] = ['Moda', 'Electrónica', 'Cosmética'];
const VOLUMENES: readonly VolumenMensual[] = ['0-100', '101-500', '501-2000', '2000+', 'No estoy seguro'];
const RESPUESTAS_TRES_PL: readonly RespuestaTresPL[] = ['Sí', 'No', 'Estoy evaluando opciones'];

function esOpcionValida<T>(valor: T, opciones: readonly T[]): boolean {
  return opciones.includes(valor);
}

function soloMensajes(resultados: (string | null)[]): string[] {
  return resultados.filter((resultado): resultado is string => resultado !== null);
}

// ---- Reglas de SolicitudInformacion (devuelven el mensaje de error o null) ----

export function validarNombreEmpresa(nombreEmpresa: string): string | null {
  return nombreEmpresa.trim().length >= 2
    ? null
    : 'El nombre de la empresa debe tener al menos 2 caracteres';
}

export function validarPersonaContacto(personaContacto: string): string | null {
  const palabras = personaContacto.trim().split(/\s+/).filter((palabra) => palabra.length > 0);
  return palabras.length >= 2 ? null : 'Ingresa nombre y apellido del contacto';
}

export function validarEmail(email: string): string | null {
  return PATRON_EMAIL.test(email.trim())
    ? null
    : 'Ingresa un email corporativo válido (ejemplo: nombre@empresa.com)';
}

export function validarTelefono(telefono: string): string | null {
  return PATRON_TELEFONO.test(telefono.trim())
    ? null
    : 'El teléfono debe incluir código de país (ejemplo: +1 213 555 0147)';
}

export function validarSitioWeb(sitioWeb: string | undefined): string | null {
  if (sitioWeb === undefined || sitioWeb.trim() === '') {
    return null;
  }
  return PATRON_URL.test(sitioWeb.trim())
    ? null
    : 'Si incluyes sitio web, debe ser una URL válida';
}

export function validarPaisOperacion(pais: PaisOperacion): string | null {
  return esOpcionValida(pais, PAISES_OPERACION)
    ? null
    : 'Selecciona el país de operación principal';
}

export function validarTipoProducto(tipoProducto: TipoProducto): string | null {
  return esOpcionValida(tipoProducto, TIPOS_PRODUCTO)
    ? null
    : 'Selecciona el tipo de producto que manejas';
}

export function validarVolumenMensual(volumenMensual: VolumenMensual): string | null {
  return esOpcionValida(volumenMensual, VOLUMENES)
    ? null
    : 'Selecciona el volumen mensual estimado';
}

export function validarServiciosInteres(serviciosInteres: ServicioInteres[]): string | null {
  return serviciosInteres.length > 0
    ? null
    : 'Selecciona al menos un servicio de interés';
}

export function validarTrabajaConOtro3PL(respuesta: RespuestaTresPL): string | null {
  return esOpcionValida(respuesta, RESPUESTAS_TRES_PL)
    ? null
    : 'Indica si actualmente trabajas con otro proveedor logístico';
}

export function validarComentarios(comentarios: string | undefined): string | null {
  if (comentarios === undefined) {
    return null;
  }
  const exceso = comentarios.length - MAX_CARACTERES_COMENTARIOS;
  return exceso <= 0
    ? null
    : `Los comentarios no pueden exceder ${MAX_CARACTERES_COMENTARIOS} caracteres (excedes por ${exceso})`;
}

export function validarAceptaPolitica(aceptaPolitica: boolean): string | null {
  return aceptaPolitica
    ? null
    : 'Debes aceptar la política de privacidad para continuar';
}

export function generarAdvertenciaBajoVolumen(solicitud: SolicitudInformacion): string | null {
  const esVolumenBajo = solicitud.volumenMensual === '0-100';
  const esProductoObjetivo = esOpcionValida(solicitud.tipoProducto, TIPOS_PRODUCTO_OBJETIVO);
  return esVolumenBajo && esProductoObjetivo
    ? 'Para volúmenes menores a 100 envíos mensuales, nuestros servicios podrían no ser la solución más eficiente. ¿Seguro que quieres continuar?'
    : null;
}

// ---- Validación completa de una solicitud ----

export function validarSolicitud(solicitud: SolicitudInformacion): ResultadoValidacion {
  const errores = soloMensajes([
    validarNombreEmpresa(solicitud.nombreEmpresa),
    validarPersonaContacto(solicitud.personaContacto),
    validarEmail(solicitud.email),
    validarTelefono(solicitud.telefono),
    validarSitioWeb(solicitud.sitioWeb),
    validarPaisOperacion(solicitud.paisOperacion),
    validarTipoProducto(solicitud.tipoProducto),
    validarVolumenMensual(solicitud.volumenMensual),
    validarServiciosInteres(solicitud.serviciosInteres),
    validarTrabajaConOtro3PL(solicitud.trabajaConOtro3PL),
    validarComentarios(solicitud.comentarios),
    validarAceptaPolitica(solicitud.aceptaPolitica),
  ]);

  return {
    esValido: errores.length === 0,
    errores,
    advertencias: soloMensajes([generarAdvertenciaBajoVolumen(solicitud)]),
  };
}

export function filtrarSolicitudesValidas(
  solicitudes: SolicitudInformacion[],
): SolicitudInformacion[] {
  return solicitudes.filter((solicitud) => validarSolicitud(solicitud).esValido);
}

// ---- Reglas del Hito 2 ----

function esMayorQueCero(valor: number): boolean {
  return Number.isFinite(valor) && valor > 0;
}

function esCeroOMayor(valor: number): boolean {
  return Number.isFinite(valor) && valor >= 0;
}

function esDimensionValida(valor: number): boolean {
  return esMayorQueCero(valor) && valor <= DIMENSION_MAXIMA_CM;
}

function crearResultado(reglas: (string | null)[]): ValidationResult {
  const errors = soloMensajes(reglas);
  return { valid: errors.length === 0, errors };
}

export function validateProduct(product: Product): ValidationResult {
  const { lengthCm, widthCm, heightCm } = product.dimensions;

  return crearResultado([
    product.sku.trim() !== '' ? null : 'sku no debe estar vacío',
    esMayorQueCero(product.weightKg) && product.weightKg <= PESO_MAXIMO_KG
      ? null
      : 'weightKg debe ser mayor que 0 y menor o igual a 100',
    esDimensionValida(lengthCm) ? null : 'lengthCm debe ser mayor que 0 y menor o igual a 200',
    esDimensionValida(widthCm) ? null : 'widthCm debe ser mayor que 0 y menor o igual a 200',
    esDimensionValida(heightCm) ? null : 'heightCm debe ser mayor que 0 y menor o igual a 200',
    esCeroOMayor(product.stockQuantity) ? null : 'stockQuantity debe ser mayor o igual a 0',
    esCeroOMayor(product.minStockThreshold) ? null : 'minStockThreshold debe ser mayor o igual a 0',
    esMayorQueCero(product.unitCostUSD) ? null : 'unitCostUSD debe ser mayor que 0',
  ]);
}

export function validateShipment(shipment: Shipment): ValidationResult {
  return crearResultado([
    esMayorQueCero(shipment.quantity) ? null : 'quantity debe ser mayor que 0',
    esMayorQueCero(shipment.declaredValueUSD) ? null : 'declaredValueUSD debe ser mayor que 0',
    esCeroOMayor(shipment.destination.distanceKm) ? null : 'distanceKm debe ser mayor o igual a 0',
  ]);
}

export function validateCarrier(carrier: Carrier): ValidationResult {
  return crearResultado([
    esCeroOMayor(carrier.baseRateUSD) ? null : 'baseRateUSD debe ser mayor o igual a 0',
    esCeroOMayor(carrier.ratePerKgUSD) ? null : 'ratePerKgUSD debe ser mayor o igual a 0',
    esCeroOMayor(carrier.ratePerKmUSD) ? null : 'ratePerKmUSD debe ser mayor o igual a 0',
    esMayorQueCero(carrier.avgDeliveryDays) ? null : 'avgDeliveryDays debe ser mayor que 0',
    esCeroOMayor(carrier.onTimeRate) && carrier.onTimeRate <= 100
      ? null
      : 'onTimeRate debe estar entre 0 y 100',
    esMayorQueCero(carrier.maxWeightKg) ? null : 'maxWeightKg debe ser mayor que 0',
    carrier.operatesIn.length > 0 ? null : 'operatesIn debe contener al menos 1 país',
  ]);
}
