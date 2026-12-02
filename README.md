# FlightSeatPicker 3D

A framework-independent, production-grade **3D Interactive Airplane Seat Selection Library** built with **Vanilla JavaScript (ES6+), HTML5, CSS3, and Three.js (WebGL)**.

Designed for airlines, travel agencies, and flight booking platforms to embed an immersive, floating-above-the-clouds 3D aircraft cabin experience into **any web app**—plain HTML, React, Next.js, Vue, Angular, Svelte, or server-rendered sites—with zero framework dependencies and zero backend lock-in.

---

## Table of Contents

- [Key Features](#key-features)
- [Installation](#installation)
- [How to Use in Any Web App](#how-to-use-in-any-web-app)
  - [1. Plain HTML / Vanilla JavaScript (ESM)](#1-plain-html--vanilla-javascript-esm)
  - [2. Plain HTML / UMD Global Script](#2-plain-html--umd-global-script)
  - [3. Airline "Select Seats" Modal Workflow](#3-airline-select-seats-modal-workflow)
  - [4. React / Next.js Integration](#4-react--nextjs-integration)
  - [5. Vue 3 Integration](#5-vue-3-integration)
  - [6. Angular Integration](#6-angular-integration)
  - [7. CSS Isolation & Shadow DOM](#7-css-isolation--shadow-dom)
- [Built-In Aircraft Presets](#built-in-aircraft-presets)
- [Configuration API Reference](#configuration-api-reference)
- [Custom Aircraft, Irregular Rows & Custom Classes](#custom-aircraft-irregular-rows--custom-classes)
- [Seat Availability & Statuses](#seat-availability--statuses)
- [Public Methods](#public-methods)
- [Events & Structured JSON Output](#events--structured-json-output)
- [Performance & Browser Support](#performance--browser-support)
- [Included Examples](#included-examples)

---

## Key Features

- **8 Built-In Aircraft Presets**: Boeing 737-800, Boeing 737 MAX 8, Boeing 777-300ER, Boeing 787-9 Dreamliner, Airbus A320neo, Airbus A321LR, Airbus A330-900neo, and Airbus A350-900.
- **Custom Aircraft & Cabin Classes**: Define custom fuselage/cabin dimensions, custom classes (e.g. `Royal Suite`), irregular rows, missing seats, extra-legroom rows, exit rows, and arbitrary arrangements (`1-2-1`, `2-3-2`, `3-4-3`, `1-1`, etc.).
- **Immersive 3D Cabin & Sky Environment**: Atmospheric sky dome, drifting volumetric-looking `InstancedMesh` clouds, exterior airframe (nose, wings, winglets, turbofans, tail), cutaway roof, overhead luggage bins, galleys, lavatories, bulkheads, illuminated exit signs, and **pierced beveled windows** with real exterior views.
- **Camera Choreography**: Cabin overview cutaway, aisle walk, exterior sky view, smooth seat inspection focus, and passenger **Window View**.
- **High-Performance Rendering**: Multi-part composite 3D seats rendered via `THREE.InstancedMesh` with dedicated layer-1 raycasting proxies, WebGL context-loss recovery, and configurable rendering quality (`low`, `medium`, `high`).
- **Zero Style Interference**: Scoped `.fsp-root` CSS variables plus optional Shadow DOM (`useShadowDom: true`).

---

## Installation

### From npm (recommended for bundled apps)

```bash
npm install flight-seat-picker three
```

### Building the standalone library files from this repository

```bash
npm install
npm run build:lib
```

This generates:
- `dist-lib/flight-seat-picker.es.js` (ES Module bundle)
- `dist-lib/flight-seat-picker.umd.js` (Browser UMD global `FlightSeatPicker`)
- `dist-lib/style.css` (Scoped component stylesheet)
- `src/library/index.d.ts` (TypeScript declarations)

---

## How to Use in Any Web App

### 1. Plain HTML / Vanilla JavaScript (ESM)

Drop the library into any static HTML page without a bundler using `<script type="importmap">`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Airline Seat Selection</title>
    <link rel="stylesheet" href="./dist-lib/style.css" />
    <script type="importmap">
      {
        "imports": {
          "three": "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.js",
          "three/examples/jsm/": "https://cdn.jsdelivr.net/npm/three@0.174.0/examples/jsm/"
        }
      }
    </script>
  </head>
  <body>
    <div id="seat-picker" style="width: 100%; height: 680px;"></div>

    <script type="module">
      import FlightSeatPicker from './dist-lib/flight-seat-picker.es.js';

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
        aircraft: { preset: 'boeing-787' },
        passengers: { count: 2, maxSeatsPerPassenger: 1 },
        seats: [
          { id: '12A', row: 12, column: 'A', status: 'available', price: 220 },
          { id: '12B', row: 12, column: 'B', status: 'booked', price: 220 },
        ],
        callbacks: {
          onConfirm: (payload) => {
            console.log('Confirmed booking seats:', payload);
          },
        },
      });
    </script>
  </body>
</html>
```

### 2. Plain HTML / UMD Global Script

For legacy sites or CMS platforms without ES modules, include Three.js and the UMD bundle directly:

```html
<link rel="stylesheet" href="./dist-lib/style.css" />
<div id="seat-picker" style="width: 100%; height: 680px;"></div>

<script src="https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.min.js"></script>
<script src="./dist-lib/flight-seat-picker.umd.js"></script>
<script>
  const FlightSeatPickerClass = window.FlightSeatPicker.default || window.FlightSeatPicker;
  const picker = new FlightSeatPickerClass({
    container: '#seat-picker',
    aircraft: { preset: 'airbus-a350' },
  });
</script>
```

### 3. Airline "Select Seats" Modal Workflow

Most booking flows show a **"Select Seats"** button on the checkout page and open the 3D cabin as a full-screen modal overlay:

```html
<button id="select-seats-btn">Select Seats</button>
<div id="seat-picker-modal"></div>

<script type="module">
  import FlightSeatPicker from 'flight-seat-picker';
  import 'flight-seat-picker/dist/style.css';

  const picker = new FlightSeatPicker({
    container: '#seat-picker-modal',
    mode: 'modal',
    flight: {
      number: 'AF1204',
      airline: 'EuroSky',
      departure: 'CDG',
      arrival: 'FCO',
      departureCity: 'Paris',
      arrivalCity: 'Rome',
    },
    aircraft: { preset: 'airbus-a320' },
    passengers: { count: 2 },
    callbacks: {
      onConfirm: (payload) => {
        // Send payload.selectedSeats to your checkout API
        fetch('/api/booking/seats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        picker.close();
      },
    },
  });

  document.getElementById('select-seats-btn').addEventListener('click', () => {
    picker.open();
  });
</script>
```

### 4. React / Next.js Integration

Mount `FlightSeatPicker` inside a dedicated container `div` using `useRef` and `useEffect`, and call `destroy()` on unmount so WebGL resources are cleanly released.

```tsx
import { useEffect, useRef } from 'react';
import FlightSeatPicker, { type ConfirmPayload } from 'flight-seat-picker';
import 'flight-seat-picker/dist/style.css';

export function SeatSelectionStep({
  onSeatsConfirmed,
}: {
  onSeatsConfirmed: (payload: ConfirmPayload) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pickerRef = useRef<FlightSeatPicker | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const picker = new FlightSeatPicker({
      container: containerRef.current,
      flight: {
        number: 'EK073',
        airline: 'AeroVista',
        departure: 'DXB',
        arrival: 'CDG',
        departureCity: 'Dubai',
        arrivalCity: 'Paris',
      },
      aircraft: { preset: 'boeing-777-300er' },
      passengers: { count: 2 },
      callbacks: {
        onConfirm: onSeatsConfirmed,
      },
    });

    pickerRef.current = picker;
    return () => {
      picker.destroy();
      pickerRef.current = null;
    };
  }, [onSeatsConfirmed]);

  return <div ref={containerRef} style={{ width: '100%', height: '680px' }} />;
}
```

> **Next.js App Router Note**: Wrap the component with `'use client';` or load it via `next/dynamic(..., { ssr: false })` since Three.js and WebGL require browser DOM APIs.

### 5. Vue 3 Integration

```vue
<template>
  <div ref="pickerContainer" style="width: 100%; height: 680px"></div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import FlightSeatPicker from 'flight-seat-picker';
import 'flight-seat-picker/dist/style.css';

const pickerContainer = ref(null);
let picker = null;

onMounted(() => {
  picker = new FlightSeatPicker({
    container: pickerContainer.value,
    aircraft: { preset: 'airbus-a330' },
    passengers: { count: 2 },
    callbacks: {
      onConfirm: (payload) => console.log(payload),
    },
  });
});

onBeforeUnmount(() => {
  picker?.destroy();
});
</script>
```

### 6. Angular Integration

```typescript
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import FlightSeatPicker from 'flight-seat-picker';

@Component({
  selector: 'app-seat-picker',
  template: `<div #seatContainer style="width: 100%; height: 680px;"></div>`,
})
export class SeatPickerComponent implements AfterViewInit, OnDestroy {
  @ViewChild('seatContainer', { static: true }) seatContainer!: ElementRef<HTMLDivElement>;
  private picker?: FlightSeatPicker;

  ngAfterViewInit(): void {
    this.picker = new FlightSeatPicker({
      container: this.seatContainer.nativeElement,
      aircraft: { preset: 'boeing-737-max-8' },
      passengers: { count: 1 },
    });
  }

  ngOnDestroy(): void {
    this.picker?.destroy();
  }
}
```

### 7. CSS Isolation & Shadow DOM

All built-in styles are scoped to `.fsp-root` so they will not alter your website's typography, buttons, or layout. If your website uses aggressive global CSS resets (e.g. legacy Bootstrap rules or unlayered `* { ... }`), enable Shadow DOM isolation:

```javascript
const picker = new FlightSeatPicker({
  container: '#seat-picker',
  useShadowDom: true,
});
```

---

## Built-In Aircraft Presets

| Preset Key | Aircraft | Category | Cabin Sections & Default Arrangements |
| --- | --- | --- | --- |
| `boeing-737-800` | Boeing 737-800 | Narrowbody | Business (`2-2`), Economy (`3-3`) |
| `boeing-737-max-8` | Boeing 737 MAX 8 | Narrowbody | Business (`2-2`), Economy (`3-3`) |
| `boeing-777-300er` | Boeing 777-300ER | Widebody | First Suites (`1-2-1`), Business (`1-2-1`), Prem. Economy (`2-4-2`), Economy (`3-4-3`) |
| `boeing-787` | Boeing 787-9 Dreamliner | Widebody | Business (`1-2-1`), Prem. Economy (`2-3-2`), Economy (`3-3-3`) |
| `airbus-a320` | Airbus A320neo | Narrowbody | Business (`2-2`), Economy (`3-3`) |
| `airbus-a321` | Airbus A321LR | Narrowbody | Business Suites (`1-1`), Economy (`3-3`) |
| `airbus-a330` | Airbus A330-900neo | Widebody | Business (`1-2-1`), Prem. Economy (`2-3-2`), Economy (`2-4-2`) |
| `airbus-a350` | Airbus A350-900 | Widebody | Business Suites (`1-2-1`), Prem. Economy (`2-4-2`), Economy (`3-3-3`) |

---

## Configuration API Reference

```javascript
const picker = new FlightSeatPicker({
  container: '#seat-picker', // CSS selector or HTMLElement (required)
  mode: 'embedded',          // 'embedded' | 'modal'
  useShadowDom: false,       // true to isolate DOM & styles in ShadowRoot

  flight: {
    number: 'SV123',
    airline: 'Saudi Airlines',
    airlineLogo: '',         // Optional URL to airline logo image
    departure: 'RUH',
    arrival: 'LHR',
    departureAirport: 'King Khalid Intl',
    arrivalAirport: 'London Heathrow',
    departureCity: 'Riyadh',
    arrivalCity: 'London',
    date: '15 Dec 2026',
    departureTime: '02:15',
    arrivalTime: '07:20',
    duration: '7h 05m',
    aircraft: 'Boeing 787-9',
    currency: 'USD',
  },

  aircraft: {
    preset: 'boeing-787',
    customConfiguration: null, // Optional custom aircraft spec (merges or replaces preset)
  },

  passengers: {
    count: 2,
    maxSeatsPerPassenger: 1,
    // maxTotalSeats: 2,       // Optional explicit override
  },

  cabinClasses: null,        // Optional array of custom CabinClassConfig objects
  seats: [],                 // Optional array of seat status/price/metadata overrides

  appearance: {
    theme: 'dark',           // 'dark' | 'light'
    background: 'sky',       // 'sky' | 'sunset' | 'night' | 'studio'
    quality: 'high',         // 'low' | 'medium' | 'high'
    accentColor: '#0ea5e9',
    seatColors: {            // Override any status color
      available: '#22c55e',
      selected: '#2563eb',
      booked: '#dc2626',
    },
    enableAnimations: true,
    locale: 'en-US',
  },

  features: {
    enableCameraControls: true,
    enableSeatSelection: true,
    enableMultiSelection: true,
    enableWindowView: true,
    enableCloudEnvironment: true,
    enableSeatPricing: true,
    allowSelectUnavailable: false,
  },

  callbacks: {
    onReady: ({ layout }) => {},
    onSeatSelect: (seat) => {},
    onSeatDeselect: (seat) => {},
    onSelectionChange: (seats) => {},
    onSeatStatusChange: (seat) => {},
    onConfirm: (payload) => {},
    onCancel: ({ selectedSeats }) => {},
    onError: (error) => {},
  },
});
```

---

## Custom Aircraft, Irregular Rows & Custom Classes

You are not limited to built-in presets. You can define custom dimensions, custom classes such as `"Royal Suite"`, missing seats, and per-row variations:

```javascript
const picker = new FlightSeatPicker({
  container: '#seat-picker',
  aircraft: {
    customConfiguration: {
      id: 'executive-900',
      manufacturer: 'AeroCustom',
      model: 'Executive 900',
      dimensions: {
        fuselageLength: 4200,
        fuselageRadius: 215,
        cabinWidth: 390,
        cabinHeight: 232,
        wingSpan: 3800,
        wingSweep: 28,
      },
      irregularRows: {
        2: { missingSeats: ['B'], extraLegroom: true, legroom: '74 in' },
        5: { exitRow: true, extraLegroom: true, legroom: '46 in', priceMultiplier: 1.4 },
      },
    },
  },
  cabinClasses: [
    {
      id: 'royal-suite',
      name: 'Royal Suite',
      seatType: 'suite', // 'suite' | 'lie-flat' | 'recliner' | 'standard'
      rows: 2,
      arrangement: [1, 1],
      seatLetters: ['A', 'K'],
      seatWidth: 74,
      seatHeight: 124,
      rowSpacing: 170,
      legroom: '82 in (Private Suite)',
      price: 5400,
      color: '#d4af37',
      features: ['Private sliding suite', '180° bed', '27" 4K display'],
    },
    {
      id: 'club',
      name: 'Club Lounge',
      seatType: 'recliner',
      rows: 8,
      arrangement: [2, 2],
      seatLetters: ['A', 'C', 'D', 'F'],
      seatWidth: 52,
      seatHeight: 100,
      rowSpacing: 102,
      price: 1120,
      color: '#0ea5e9',
    },
  ],
});
```

---

## Seat Availability & Statuses

Supported statuses for every seat record:

- **Selectable by default**: `available`, `extra-legroom`, `exit-row`, `premium`
- **Non-selectable by default** (unless `features.allowSelectUnavailable: true`): `booked`, `occupied`, `reserved`, `blocked`, `unavailable`
- **Active state**: `selected`

```javascript
picker.setSeats([
  { id: '12A', row: 12, column: 'A', status: 'available', price: 220, metadata: { bassinet: true } },
  { id: '12B', row: 12, column: 'B', status: 'booked', price: 220 },
  { id: '14A', row: 14, column: 'A', status: 'exit-row', price: 310 },
]);
```

---

## Public Methods

| Method | Arguments | Description |
| --- | --- | --- |
| `open()` | — | Opens the picker (useful in `mode: 'modal'`). |
| `close()` | — | Closes the picker without destroying WebGL resources. |
| `destroy()` | — | Disposes all Three.js geometries, materials, textures, listeners, and DOM elements. |
| `setSeats(seats)` | `SeatData[]` | Replaces seat statuses/prices dynamically without rebuilding 3D cabin geometry. |
| `updateSeatStatus(seatId, status, extra?)` | `string, string, object` | Updates a single seat status & color immediately. |
| `selectSeat(seatId)` | `string` | Programmatically selects a seat if available and within passenger limits. |
| `deselectSeat(seatId)` | `string` | Programmatically deselects a seat. |
| `getSelectedSeats()` | — | Returns the currently selected seats in structured JSON format. |
| `resetSelection()` | — | Clears all selected seats. |
| `focusSeat(seatId)` | `string` | Smoothly glides the camera to inspect the seat and opens its detail card. |
| `lookOutWindow(seatId?)` | `string?` | Moves the camera to passenger eye level looking out through the cabin window. |
| `setCameraMode(mode)` | `'overview' \| 'walk' \| 'exterior' \| 'window'` | Switches camera perspective with smooth damping. |
| `jumpToSection(sectionId)` | `string` | Flies the camera smoothly to a cabin section (e.g. `'business'`, `'economy'`). |
| `updateFlight(flightInfo)` | `Partial<FlightInfo>` | Updates flight route, airline, times, or currency without touching the 3D scene. |
| `changeAircraft(aircraftConfig)` | `string \| object` | Switches to another aircraft preset key or custom aircraft configuration. |
| `updateConfiguration(config)` | `Partial<FlightSeatPickerConfig>` | Applies partial configuration updates dynamically. |
| `setTheme(theme)` | `'dark' \| 'light'` | Switches dark/light UI theme. |
| `setQuality(quality)` | `'low' \| 'medium' \| 'high'` | Adjusts 3D pixel ratio, shadows, and cloud density. |
| `on(event, handler)` / `off(event, handler)` | `string, Function` | Subscribes or unsubscribes from events. |

---

## Events & Structured JSON Output

You can subscribe via `callbacks` in the constructor or `.on(event, handler)`:

- `ready`, `open`, `close`, `destroy`
- `seat:hover`, `seat:select`, `seat:deselect`, `selection:change`, `seat:statusChange`
- `flight:update`, `aircraft:change`, `config:update`, `camera:change`
- `confirm`, `cancel`, `error`

### Example `confirm` Payload

```json
{
  "flight": {
    "number": "SV123",
    "airline": "Saudi Airlines",
    "departure": "RUH",
    "arrival": "LHR",
    "departureCity": "Riyadh",
    "arrivalCity": "London",
    "currency": "USD"
  },
  "aircraft": {
    "id": "boeing-787",
    "manufacturer": "Boeing",
    "model": "787-9 Dreamliner",
    "category": "Widebody"
  },
  "selectedSeats": [
    {
      "id": "12A",
      "row": 12,
      "column": "A",
      "class": "economy",
      "className": "Economy",
      "seatType": "standard",
      "status": "selected",
      "statusLabel": "Selected",
      "selectable": true,
      "price": 220,
      "currency": "USD",
      "position": "window",
      "side": "left",
      "legroom": "32 in",
      "isExitRow": false,
      "isExtraLegroom": false,
      "features": ["Ergonomic headrest", "USB-C fast charge", "11\" touchscreen"],
      "metadata": {}
    }
  ],
  "totalPrice": 220,
  "currency": "USD",
  "timestamp": "2026-12-02T12:00:00.000Z"
}
```

---

## Performance & Browser Support

- Uses `THREE.InstancedMesh` per seat class (`suite`, `lie-flat`, `recliner`, `standard`) and dedicated invisible raycasting proxies on layer 1 so even 300+ seat widebody cabins stay responsive.
- Automatically detects software WebGL renderers (such as SwiftShader/llvmpipe) to pace frames cleanly without starving the UI thread.
- Respects `prefers-reduced-motion` and provides a graceful fallback message when WebGL is unavailable, plus automatic `webglcontextlost` / `webglcontextrestored` recovery.
- Zero external texture or 3D model network requests—all textures and cabin geometries are generated procedurally.

---

## Included Examples

- `examples/basic.html` — Embedded Boeing 787-9 Dreamliner seat picker in plain HTML.
- `examples/custom-aircraft.html` — Custom aircraft geometry, irregular rows, and `"Royal Suite"` class.
- `examples/multiple-classes.html` — Widebody Boeing 777-300ER with 4 cabin classes (`1-2-1`, `2-4-2`, `3-4-3`).
- `examples/mobile.html` — Responsive touch-friendly modal integration triggered by a `"Select Seats"` button.

---

## License

MIT — see [LICENSE](./LICENSE).
