# FlightSeatPicker 3D

A framework-independent, production-grade **3D Interactive Airplane Seat Selection Library** built with **Vanilla JavaScript (ES6+), HTML5, CSS3, and Three.js (WebGL)**.

Designed for airlines, OTAs, and travel booking platforms to embed an immersive, floating-above-the-clouds 3D aircraft cabin experience directly into any web application—without React, Vue, Angular, or backend lock-in.

---

## Key Features

- **8 Built-In Aircraft Presets**: Boeing 737-800, Boeing 737 MAX 8, Boeing 777-300ER, Boeing 787-9 Dreamliner, Airbus A320neo, Airbus A321LR, Airbus A330-900neo, Airbus A350-900.
- **Fully Custom Aircraft & Cabin Classes**: Define custom fuselage dimensions, custom classes (e.g. `Royal Suite`), irregular rows, missing seats, extra-legroom rows, exit rows, and arbitrary arrangements (`1-2-1`, `2-3-2`, `3-4-3`, `1-1`, etc.).
- **Immersive 3D Cabin & Sky Environment**: Procedural sky dome, drifting volumetric-looking `InstancedMesh` clouds, pierced beveled window frames with real exterior views of wings and clouds, overhead luggage bins, galleys, lavatories, bulkheads, and illuminated exit signs.
- **High-Performance Instanced Rendering**: Multi-part composite 3D seats grouped by seat type (`suite`, `lie-flat`, `recliner`, `standard`) rendered via `THREE.InstancedMesh` with dedicated layer-1 raycasting proxies.
- **Camera Choreography**: Cabin overview cutaway, aisle walk, exterior airliner view, smooth seat focus inspection, and passenger **Window View**.
- **Style & DOM Isolation**: Namespaced `.fsp-root` CSS with optional Shadow DOM (`useShadowDom: true`).

---

## Installation

```bash
npm install flight-seat-picker three
```

Build the standalone library bundle (`dist-lib/`):

```bash
npm run build:lib
```

---

## Quick Start

```javascript
import FlightSeatPicker from 'flight-seat-picker';
import 'flight-seat-picker/dist/style.css';

const picker = new FlightSeatPicker({
  container: '#seat-picker',
  flight: {
    number: 'SV123',
    airline: 'Saudi Airlines',
    departure: 'RUH',
    arrival: 'LHR',
    departureCity: 'Riyadh',
    arrivalCity: 'London',
    departureTime: '02:15',
    arrivalTime: '07:20',
    duration: '7h 05m',
    date: '15 Dec 2026',
    currency: 'USD',
  },
  aircraft: {
    preset: 'boeing-787',
  },
  passengers: {
    count: 2,
    maxSeatsPerPassenger: 1,
  },
  seats: [
    { id: '12A', row: 12, column: 'A', status: 'available', price: 220 },
    { id: '12B', row: 12, column: 'B', status: 'booked', price: 220 },
  ],
  callbacks: {
    onSeatSelect: (seat) => console.log('Selected:', seat),
    onSelectionChange: (seats) => console.log('Selection:', seats),
    onConfirm: (payload) => console.log('Confirmed JSON:', payload),
  },
});
```

---

## Plain HTML / Browser UMD Integration

```html
<link rel="stylesheet" href="../dist-lib/style.css" />
<div id="seat-picker" style="width: 100%; height: 680px;"></div>

<script type="importmap">
  { "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js" } }
</script>
<script type="module">
  import FlightSeatPicker from '../dist-lib/flight-seat-picker.es.js';
  const picker = new FlightSeatPicker({ container: '#seat-picker' });
</script>
```

---

## Public Methods

| Method | Description |
| --- | --- |
| `open()` | Opens the picker (useful in `mode: 'modal'`). |
| `close()` | Closes the picker without destroying WebGL context. |
| `destroy()` | Disposes all WebGL geometries, materials, textures, and DOM nodes. |
| `setSeats(seats)` | Replaces seat statuses/prices dynamically without rebuilding geometry. |
| `updateSeatStatus(seatId, status, extra)` | Updates a single seat's status (`available`, `booked`, `reserved`, `blocked`, `premium`, etc.). |
| `selectSeat(seatId)` | Programmatically selects a seat if available and within passenger limit. |
| `deselectSeat(seatId)` | Deselects a currently selected seat. |
| `getSelectedSeats()` | Returns array of selected seat JSON objects. |
| `resetSelection()` | Clears all selected seats. |
| `focusSeat(seatId)` | Smoothly flies camera to inspect the seat and opens its details card. |
| `lookOutWindow(seatId?)` | Moves camera to passenger eye level looking out the airplane window. |
| `setCameraMode(mode)` | Switches between `'overview'`, `'walk'`, `'exterior'`, and `'window'`. |
| `jumpToSection(sectionId)` | Flies camera to a cabin class section (`'first'`, `'business'`, `'economy'`). |
| `updateFlight(flightInfo)` | Updates route, airline, times, or currency without touching 3D scene. |
| `changeAircraft(aircraftConfig)` | Switches preset string or custom configuration object. |
| `updateConfiguration(config)` | Applies partial configuration updates dynamically. |
| `setTheme(theme)` | Switches `'dark'` or `'light'` UI theme. |
| `setQuality(quality)` | Switches `'low'`, `'medium'`, or `'high'` 3D rendering quality. |
| `on(event, fn)` / `off(event, fn)` | Subscribes or unsubscribes from events. |

---

## Custom Aircraft & Custom Cabin Class Example

```javascript
const picker = new FlightSeatPicker({
  container: '#seat-picker',
  aircraft: {
    customConfiguration: {
      id: 'vip-jet',
      manufacturer: 'AeroCustom',
      model: 'Executive 900',
      dimensions: { fuselageLength: 4200, fuselageRadius: 210, cabinWidth: 380, cabinHeight: 230 },
      irregularRows: {
        3: { missingSeats: ['B'], extraLegroom: true, legroom: '48 in' },
      },
    },
  },
  cabinClasses: [
    {
      id: 'royal-suite',
      name: 'Royal Suite',
      seatType: 'suite',
      rows: 2,
      arrangement: [1, 1],
      seatLetters: ['A', 'K'],
      seatWidth: 74,
      seatHeight: 124,
      rowSpacing: 170,
      price: 5500,
      color: '#d4af37',
    },
    {
      id: 'club',
      name: 'Club Lounge',
      seatType: 'recliner',
      rows: 6,
      arrangement: [2, 2],
      seatWidth: 50,
      seatHeight: 100,
      rowSpacing: 100,
      price: 980,
      color: '#0ea5e9',
    },
  ],
});
```

---

## Examples Included

- `examples/basic.html` — Standard embedded integration with Boeing 787-9 Dreamliner.
- `examples/custom-aircraft.html` — Custom aircraft geometry, irregular rows, and custom `"Royal Suite"` class.
- `examples/multiple-classes.html` — Widebody Boeing 777-300ER with 4 cabin classes (`1-2-1`, `2-4-2`, `3-4-3`).
- `examples/mobile.html` — Responsive touch-friendly modal integration triggered by a "Select Seats" button.
