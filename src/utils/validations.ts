import type {
  Carrier,
  Pais,
  PaisOperacion,
  RespuestaTresPL,
  ServicioInteres,
  SolicitudInformacion,
  TipoProducto,
  VolumenMensual,
} from '../types/models';

export interface ResultadoValidacion {
  esValido: boolean;
  errores: string[];
  advertencias: string[];
}

const MAX_CARACTERES_COMENTARIOS = 500;
const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PATRON_TELEFONO = /^\+\d{1,3}\s\d[\d\s]{5,}$/;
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

// ---- Reglas de Carrier ----

export function validarIdCarrier(id: number): string | null {
  return Number.isInteger(id) && id > 0
    ? null
    : 'El id del carrier debe ser un entero positivo';
}

export function validarNombreCarrier(nombre: string): string | null {
  return nombre.trim().length > 0 ? null : 'El nombre del carrier no puede estar vacío';
}

export function validarPaisesCarrier(paises: Pais[]): string | null {
  return paises.length > 0 ? null : 'El carrier debe operar en al menos un país';
}

export function validarCostoPorKg(costoPorKg: number): string | null {
  return costoPorKg > 0 ? null : 'El costo por kg debe ser mayor que 0';
}

export function validarTasaEntregaATiempo(tasa: number): string | null {
  return tasa >= 0 && tasa <= 100
    ? null
    : 'La tasa de entrega a tiempo debe estar entre 0 y 100';
}

export function validarCarrier(carrier: Carrier): ResultadoValidacion {
  const errores = soloMensajes([
    validarIdCarrier(carrier.id),
    validarNombreCarrier(carrier.nombre),
    validarPaisesCarrier(carrier.paises),
    validarCostoPorKg(carrier.costoPorKg),
    validarTasaEntregaATiempo(carrier.tasaEntregaATiempo),
  ]);

  return { esValido: errores.length === 0, errores, advertencias: [] };
}