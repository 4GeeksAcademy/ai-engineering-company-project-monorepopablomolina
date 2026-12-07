# Hito 2 — Utilidades de procesamiento de datos (TrackFlow)

Funciones TypeScript tipadas para gestionar colecciones, buscar, agregar y validar los datos de TrackFlow.

## Cómo validar y ejecutar

```bash
npm install          # solo la primera vez
npm run typecheck    # revisa tipos con tsc --noEmit
npm run demo         # ejecuta src/demo.ts con datos de ejemplo
```

## Estructura

```
src/
├── types/models.ts            # Interfaces y tipos
├── data/sample.ts             # Datos de ejemplo
├── utils/collections.ts       # Filtrado y ordenamiento
├── utils/search.ts            # Búsqueda lineal y binaria
├── utils/transformations.ts   # Conteos, sumas, promedios, máximos y mínimos
├── utils/validations.ts       # Validaciones de negocio
└── demo.ts                    # Pruebas manuales
```

## Entidades

- **SolicitudInformacion:** campos, opciones y reglas tomados del formulario del `BRIEFING.md` (Hito 1).
- **Carrier:** transportistas del briefing (UPS, FedEx, DHL, MRW, SEUR). Se agregaron `costoPorKg` y `tasaEntregaATiempo` porque `CONTEXT.md` indica que hoy no existen datos de tasa de entrega a tiempo ni coste por kg, y los reportes de agregación necesitan campos numéricos.

## Decisiones

- Las funciones son puras: devuelven arrays nuevos y no modifican sus entradas.
- Las búsquedas devuelven el índice, o `-1` si no encuentran el elemento.
- Con listas vacías: el promedio devuelve `0` y el máximo y el mínimo devuelven `undefined`.
- La advertencia de bajo volumen (`0-100` en Moda, Electrónica o Cosmética) no invalida la solicitud: se informa aparte en `advertencias`.