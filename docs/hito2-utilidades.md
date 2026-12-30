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

- **SolicitudInformacion:** campos, opciones y reglas tomados del formulario del `docs/briefings/hito1-sitio-web.md` (Hito 1).
- **Product, Shipment, Carrier e InventoryMovement:** modeladas con los nombres, campos y tipos del briefing del Hito 2 (`docs/briefings/hito2-utilidades.md`).

## Decisiones

- Las funciones son puras: devuelven arrays nuevos y no modifican sus entradas.
- `binarySearchProductByWeight` devuelve el índice o `-1`; `findProductBySKU` y `findShipmentById` devuelven el elemento o `null`.
- Con listas vacías: el promedio devuelve `0`; el máximo, el mínimo y `selectBestCarrier` devuelven `null`.
- `selectBestCarrier` aplica la regla literal del briefing (puntaje mínimo 50 y luego menor costo), por lo que puede elegir un transportista que no opera en el país de destino.
- La advertencia de bajo volumen (`0-100` en Moda, Electrónica o Cosmética) no invalida la solicitud: se informa aparte en `advertencias`.
