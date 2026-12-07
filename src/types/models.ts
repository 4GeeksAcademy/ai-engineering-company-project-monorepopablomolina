// ---- Opciones fijas ----
export type Pais = 'Estados Unidos' | 'España';

export type PaisOperacion = Pais | 'Ambos' | 'Otro';

export type TipoProducto =
  | 'Moda'
  | 'Electrónica'
  | 'Cosmética'
  | 'Alimentación'
  | 'Otro';

export type VolumenMensual =
  | '0-100'
  | '101-500'
  | '501-2000'
  | '2000+'
  | 'No estoy seguro';

export type ServicioInteres =
  | 'Almacenaje'
  | 'Última milla'
  | 'Logística inversa';

export type RespuestaTresPL = 'Sí' | 'No' | 'Estoy evaluando opciones';

// ---- Entidades ----
export interface SolicitudInformacion {
  nombreEmpresa: string;
  personaContacto: string;
  email: string;
  telefono: string;
  sitioWeb?: string;
  paisOperacion: PaisOperacion;
  tipoProducto: TipoProducto;
  volumenMensual: VolumenMensual;
  serviciosInteres: ServicioInteres[];
  trabajaConOtro3PL: RespuestaTresPL;
  comentarios?: string;
  aceptaPolitica: boolean;
}

export interface Carrier {
  id: number;
  nombre: string;
  paises: Pais[];
  costoPorKg: number;
  tasaEntregaATiempo: number; // porcentaje, 0 a 100
}