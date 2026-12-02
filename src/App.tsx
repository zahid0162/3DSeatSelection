import { useEffect, useRef, useState } from 'react';
import FlightSeatPicker, {
  listAircraftPresets,
  type ConfirmPayload,
  type FlightInfo,
  type FlightSeatPickerConfig,
  type SelectedSeatPayload,
} from './library/index.js';

type ActiveTab = 'cabin' | 'booking' | 'api';

interface RouteOption {
  id: string;
  label: string;
  flight: FlightInfo;
}

const ROUTES: RouteOption[] = [
  {
    id: 'ruh-lhr',
    label: 'RUH → LHR · SV123',
    flight: {
      number: 'SV123',
      airline: 'Saudi Airlines',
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
      currency: 'USD',
    },
  },
  {
    id: 'jfk-hnd',
    label: 'JFK → HND · JL005',
    flight: {
      number: 'JL005',
      airline: 'Pacific Horizon',
      departure: 'JFK',
      arrival: 'HND',
      departureAirport: 'John F. Kennedy Intl',
      arrivalAirport: 'Tokyo Haneda',
      departureCity: 'New York',
      arrivalCity: 'Tokyo',
      date: '18 Dec 2026',
      departureTime: '13:25',
      arrivalTime: '16:40',
      duration: '14h 15m',
      currency: 'USD',
    },
  },
  {
    id: 'dxb-cdg',
    label: 'DXB → CDG · EK073',
    flight: {
      number: 'EK073',
      airline: 'AeroVista Intl',
      departure: 'DXB',
      arrival: 'CDG',
      departureAirport: 'Dubai International',
      arrivalAirport: 'Paris Charles de Gaulle',
      departureCity: 'Dubai',
      arrivalCity: 'Paris',
      date: '22 Dec 2026',
      departureTime: '08:20',
      arrivalTime: '13:10',
      duration: '7h 50m',
      currency: 'USD',
    },
  },
];

const SAMPLE_SEAT_OVERRIDES = [
  { id: '1A', row: 1, column: 'A', status: 'booked' },
  { id: '2A', row: 2, column: 'A', status: 'reserved' },
  { id: '3D', row: 3, column: 'D', status: 'occupied' },
  { id: '6A', row: 6, column: 'A', status: 'premium', price: 1890 },
  { id: '12B', row: 12, column: 'B', status: 'booked' },
  { id: '12C', row: 12, column: 'C', status: 'booked' },
  { id: '14A', row: 14, column: 'A', status: 'extra-legroom', price: 295 },
  { id: '14K', row: 14, column: 'K', status: 'extra-legroom', price: 295 },
  { id: '15D', row: 15, column: 'D', status: 'unavailable' },
  { id: '18E', row: 18, column: 'E', status: 'reserved' },
];

const CUSTOM_ROYAL_CONFIG: FlightSeatPickerConfig['aircraft'] & {
  cabinClasses: NonNullable<FlightSeatPickerConfig['cabinClasses']>;
} = {
  preset: 'boeing-787',
  customConfiguration: {
    id: 'royal-executive-900',
    manufacturer: 'AeroCustom',
    model: 'Executive 900',
    dimensions: {
      fuselageLength: 4200,
      fuselageRadius: 215,
      cabinWidth: 390,
      cabinHeight: 232,
      wingSpan: 3850,
      wingSweep: 28,
    },
    irregularRows: {
      2: { missingSeats: ['B'], extraLegroom: true, legroom: '74 in' },
      5: { exitRow: true, extraLegroom: true, legroom: '46 in', priceMultiplier: 1.4 },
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
      seatWidth: 72,
      seatHeight: 122,
      rowSpacing: 168,
      legroom: '82 in (Private Suite)',
      price: 5400,
      color: '#d4af37',
      features: ['Private sliding suite', '180° bed', '27" 4K display', 'Chauffeur service'],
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
      legroom: '42 in',
      price: 1120,
      color: '#0ea5e9',
      features: ['Deep recline', 'Calf rest', 'AC & USB-C power'],
    },
  ],
};

const PRESETS = listAircraftPresets();

export default function App() {
  const pickerMountRef = useRef<HTMLDivElement | null>(null);
  const modalMountRef = useRef<HTMLDivElement | null>(null);
  const pickerRef = useRef<FlightSeatPicker | null>(null);
  const modalPickerRef = useRef<FlightSeatPicker | null>(null);

  const [activeTab, setActiveTab] = useState<ActiveTab>('cabin');
  const [selectedPreset, setSelectedPreset] = useState<string>('boeing-787');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('ruh-lhr');
  const [passengerCount, setPassengerCount] = useState<number>(2);
  const [skyMode, setSkyMode] = useState<'sky' | 'sunset' | 'night'>('sky');

  const [selectedSeats, setSelectedSeats] = useState<SelectedSeatPayload[]>([]);
  const [confirmedPayload, setConfirmedPayload] = useState<ConfirmPayload | null>(null);
  const [eventLog, setEventLog] = useState<Array<{ event: string; data: unknown; time: string }>>([]);

  const pushLog = (event: string, data: unknown) => {
    setEventLog((prev) => [
      { event, data, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 14),
    ]);
  };

  // Mount the primary embedded Vanilla JS FlightSeatPicker once
  useEffect(() => {
    if (!pickerMountRef.current) return;
    const route = ROUTES.find((r) => r.id === selectedRouteId) || ROUTES[0];

    const instance = new FlightSeatPicker({
      container: pickerMountRef.current,
      mode: 'embedded',
      flight: route.flight,
      aircraft: { preset: selectedPreset },
      passengers: { count: passengerCount, maxSeatsPerPassenger: 1 },
      seats: SAMPLE_SEAT_OVERRIDES,
      appearance: {
        theme: 'dark',
        background: skyMode,
        quality: 'high',
        enableAnimations: true,
      },
      callbacks: {
        onSeatSelect: (seat) => pushLog('seat:select', seat),
        onSeatDeselect: (seat) => pushLog('seat:deselect', seat),
        onSelectionChange: (seats) => {
          setSelectedSeats(seats);
          pushLog('selection:change', seats.map((s) => s.id));
        },
        onSeatStatusChange: (seat) => pushLog('seat:statusChange', seat),
        onConfirm: (payload) => {
          setConfirmedPayload(payload);
          pushLog('confirm', payload);
        },
        onError: (err) => pushLog('error', err),
      },
    });

    pickerRef.current = instance;

    return () => {
      instance.destroy();
      pickerRef.current = null;
    };
    // Initialize once; subsequent changes use public library API methods
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync aircraft preset / custom configuration changes via public API
  const handleAircraftChange = (value: string) => {
    setSelectedPreset(value);
    const picker = pickerRef.current;
    if (!picker) return;
    if (value === 'custom-royal') {
      picker.updateConfiguration({
        aircraft: {
          preset: 'boeing-787',
          customConfiguration: CUSTOM_ROYAL_CONFIG.customConfiguration,
        },
        cabinClasses: CUSTOM_ROYAL_CONFIG.cabinClasses,
        seats: [
          { id: '1A', row: 1, column: 'A', status: 'premium', price: 5400 },
          { id: '4C', row: 4, column: 'C', status: 'booked' },
        ],
      });
    } else {
      picker.updateConfiguration({
        aircraft: { preset: value, customConfiguration: null },
        cabinClasses: null,
        seats: SAMPLE_SEAT_OVERRIDES,
      });
    }
  };

  const handleRouteChange = (routeId: string) => {
    setSelectedRouteId(routeId);
    const route = ROUTES.find((r) => r.id === routeId);
    if (route) {
      pickerRef.current?.updateFlight(route.flight);
    }
  };

  const handlePassengerChange = (count: number) => {
    setPassengerCount(count);
    pickerRef.current?.updateConfiguration({
      passengers: { count, maxSeatsPerPassenger: 1 },
    });
  };

  const handleSkyChange = (bg: 'sky' | 'sunset' | 'night') => {
    setSkyMode(bg);
    pickerRef.current?.updateConfiguration({
      appearance: { background: bg },
    });
  };

  // Modal "Select Seats" demo flow
  const openModalPicker = () => {
    if (!modalMountRef.current) return;
    if (!modalPickerRef.current) {
      const route = ROUTES.find((r) => r.id === selectedRouteId) || ROUTES[0];
      modalPickerRef.current = new FlightSeatPicker({
        container: modalMountRef.current,
        mode: 'modal',
        flight: route.flight,
        aircraft: { preset: selectedPreset === 'custom-royal' ? 'boeing-787' : selectedPreset },
        passengers: { count: passengerCount, maxSeatsPerPassenger: 1 },
        seats: SAMPLE_SEAT_OVERRIDES,
        appearance: { theme: 'dark', background: skyMode, quality: 'high' },
        callbacks: {
          onConfirm: (payload) => {
            setConfirmedPayload(payload);
            setSelectedSeats(payload.selectedSeats);
            pushLog('modal:confirm', payload);
            modalPickerRef.current?.close();
          },
        },
      });
    } else {
      const route = ROUTES.find((r) => r.id === selectedRouteId) || ROUTES[0];
      modalPickerRef.current.updateFlight(route.flight);
      modalPickerRef.current.updateConfiguration({
        passengers: { count: passengerCount },
        appearance: { background: skyMode },
      });
    }
    modalPickerRef.current.open();
  };

  useEffect(() => {
    return () => {
      modalPickerRef.current?.destroy();
      modalPickerRef.current = null;
    };
  }, []);

  const currentRoute = ROUTES.find((r) => r.id === selectedRouteId) || ROUTES[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="h-14 px-5 border-b border-slate-800/80 bg-slate-950 flex items-center justify-between gap-8 shrink-0">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('cabin');
          }}
          className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          FlightSeatPicker 3D
        </a>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('cabin')}
            className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'cabin'
                ? 'border-sky-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            3D Cabin Explorer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('booking')}
            className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'booking'
                ? 'border-sky-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Booking Checkout
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('api')}
            className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'api'
                ? 'border-sky-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Developer API
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openModalPicker}
            className="px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Select Seats
          </button>
        </div>
      </header>

      {/* Live Config Bar */}
      <div className="px-5 py-2.5 bg-slate-900/80 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-slate-400">
            <span className="whitespace-nowrap">Aircraft</span>
            <select
              value={selectedPreset}
              onChange={(e) => handleAircraftChange(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-md px-2.5 py-1 text-slate-100 font-medium"
            >
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.manufacturer} {p.model} ({p.category})
                </option>
              ))}
              <option value="custom-royal">Custom Jet — Royal Suite (1-1 / 2-2)</option>
            </select>
          </label>

          <label className="flex items-center gap-2 text-slate-400">
            <span className="whitespace-nowrap">Flight</span>
            <select
              value={selectedRouteId}
              onChange={(e) => handleRouteChange(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-md px-2.5 py-1 text-slate-100 font-medium"
            >
              {ROUTES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-slate-400">
            <span className="whitespace-nowrap">Passengers</span>
            <select
              value={passengerCount}
              onChange={(e) => handlePassengerChange(Number(e.target.value))}
              className="bg-slate-950 border border-slate-700 rounded-md px-2.5 py-1 text-slate-100 font-medium tabular-nums"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Passenger' : 'Passengers'}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-slate-400">
            <span className="whitespace-nowrap">Atmosphere</span>
            <select
              value={skyMode}
              onChange={(e) => handleSkyChange(e.target.value as 'sky' | 'sunset' | 'night')}
              className="bg-slate-950 border border-slate-700 rounded-md px-2.5 py-1 text-slate-100 font-medium"
            >
              <option value="sky">Daylight Sky</option>
              <option value="sunset">Golden Sunset</option>
              <option value="night">Starlight Night</option>
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3 text-slate-400 font-mono tabular-nums">
          <span>
            Selected: {selectedSeats.length > 0 ? selectedSeats.map((s) => s.id).join(', ') : 'None'}
          </span>
        </div>
      </div>

      {/* Main Content Area (keep 3D mount alive across tabs so WebGL never tears down) */}
      <main className="flex-1 relative">
        <div
          className={`w-full h-[calc(100vh-108px)] min-h-[560px] ${
            activeTab === 'cabin' ? 'block' : 'hidden'
          }`}
        >
          <div ref={pickerMountRef} className="w-full h-full" />
        </div>

        {activeTab === 'booking' && (
          <section className="max-w-4xl mx-auto px-6 py-10">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8">
              <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-slate-800">
                <div>
                  <p className="text-xs text-slate-400">
                    {currentRoute.flight.airline} · {currentRoute.flight.number} · {currentRoute.flight.date}
                  </p>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    {currentRoute.flight.departureCity} ({currentRoute.flight.departure}) →{' '}
                    {currentRoute.flight.arrivalCity} ({currentRoute.flight.arrival})
                  </h1>
                  <p className="text-sm text-slate-400 mt-2">
                    Departure {currentRoute.flight.departureTime} · Arrival {currentRoute.flight.arrivalTime} · Duration{' '}
                    {currentRoute.flight.duration}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openModalPicker}
                  className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Select Seats in 3D
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 pt-6">
                <div>
                  <h2 className="font-display text-sm font-semibold text-slate-300 mb-3">
                    Passenger Seat Assignments ({passengerCount} max)
                  </h2>
                  {selectedSeats.length === 0 ? (
                    <p className="text-sm text-slate-400">
                      No seats assigned yet. Click "Select Seats in 3D" to explore the cabin, inspect legroom, and pick your seats.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {selectedSeats.map((s, idx) => (
                        <li
                          key={s.id}
                          className="flex items-center justify-between py-2 px-3 rounded-lg bg-slate-950 border border-slate-800 text-sm"
                        >
                          <span>
                            Passenger {idx + 1} · <strong className="font-mono text-white">{s.id}</strong>{' '}
                            <span className="text-slate-400">
                              ({s.className} · {s.position})
                            </span>
                          </span>
                          <span className="font-mono tabular-nums text-sky-400">${s.price}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-sm font-semibold text-slate-300 mb-3">
                    Confirmed JSON Payload
                  </h2>
                  <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 overflow-auto max-h-56">
                    {confirmedPayload
                      ? JSON.stringify(confirmedPayload, null, 2)
                      : 'Click "Confirm Seats" inside the 3D cabin to receive structured JSON here.'}
                  </pre>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'api' && (
          <section className="max-w-6xl mx-auto px-6 py-8 grid lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-5">
              <div>
                <h1 className="font-display text-xl font-bold text-white">Developer Methods & Controls</h1>
                <p className="text-sm text-slate-400 mt-1">
                  Invoke public methods on the live 3D <code className="font-mono text-sky-400">FlightSeatPicker</code> instance, then switch to 3D Cabin Explorer to inspect.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    pickerRef.current?.selectSeat('12A');
                    setActiveTab('cabin');
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500 text-left text-xs font-mono text-slate-200 cursor-pointer"
                >
                  selectSeat('12A')
                </button>
                <button
                  type="button"
                  onClick={() => {
                    pickerRef.current?.focusSeat('14A');
                    setActiveTab('cabin');
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500 text-left text-xs font-mono text-slate-200 cursor-pointer"
                >
                  focusSeat('14A')
                </button>
                <button
                  type="button"
                  onClick={() => {
                    pickerRef.current?.lookOutWindow('12A');
                    setActiveTab('cabin');
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500 text-left text-xs font-mono text-slate-200 cursor-pointer"
                >
                  lookOutWindow('12A')
                </button>
                <button
                  type="button"
                  onClick={() => {
                    pickerRef.current?.setCameraMode('exterior');
                    setActiveTab('cabin');
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500 text-left text-xs font-mono text-slate-200 cursor-pointer"
                >
                  setCameraMode('exterior')
                </button>
                <button
                  type="button"
                  onClick={() => {
                    pickerRef.current?.updateSeatStatus('12D', 'booked');
                    pushLog('api:updateSeatStatus', { id: '12D', status: 'booked' });
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500 text-left text-xs font-mono text-slate-200 cursor-pointer"
                >
                  updateSeatStatus('12D', 'booked')
                </button>
                <button
                  type="button"
                  onClick={() => pickerRef.current?.resetSelection()}
                  className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-950 hover:border-sky-500 text-left text-xs font-mono text-slate-200 cursor-pointer"
                >
                  resetSelection()
                </button>
              </div>

              <div>
                <h2 className="text-xs font-semibold text-slate-400 mb-2">
                  Current getSelectedSeats() Output
                </h2>
                <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-sky-300 overflow-auto max-h-64">
                  {JSON.stringify(selectedSeats, null, 2)}
                </pre>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-base font-bold text-white">Callback Event Stream</h2>
                <button
                  type="button"
                  onClick={() => setEventLog([])}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="flex-1 rounded-xl bg-slate-950 border border-slate-800 p-3.5 overflow-auto max-h-[420px] space-y-2.5 font-mono text-xs">
                {eventLog.length === 0 ? (
                  <p className="text-slate-500">Interact with seats in the 3D cabin to inspect callback events.</p>
                ) : (
                  eventLog.map((item, idx) => (
                    <div key={idx} className="pb-2 border-b border-slate-800/80 last:border-none">
                      <div className="flex items-center justify-between text-sky-400">
                        <span>{item.event}</span>
                        <span className="text-slate-500">{item.time}</span>
                      </div>
                      <pre className="text-slate-300 mt-1 whitespace-pre-wrap break-all">
                        {JSON.stringify(item.data)}
                      </pre>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Modal Container for "Select Seats" Flow */}
      <div ref={modalMountRef} />
    </div>
  );
}
