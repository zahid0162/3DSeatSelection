export type SeatStatus =
  | 'available'
  | 'selected'
  | 'booked'
  | 'occupied'
  | 'reserved'
  | 'unavailable'
  | 'blocked'
  | 'extra-legroom'
  | 'exit-row'
  | 'premium';

export type SeatPosition = 'window' | 'middle' | 'aisle';
export type SeatType = 'suite' | 'lie-flat' | 'recliner' | 'standard';
export type CameraMode = 'overview' | 'walk' | 'exterior' | 'window';
export type RenderQuality = 'low' | 'medium' | 'high';
export type PickerTheme = 'dark' | 'light';

export interface FlightInfo {
  number?: string;
  airline?: string;
  airlineLogo?: string;
  departure?: string;
  arrival?: string;
  departureAirport?: string;
  arrivalAirport?: string;
  departureCity?: string;
  arrivalCity?: string;
  date?: string;
  departureTime?: string;
  arrivalTime?: string;
  duration?: string;
  aircraft?: string;
  currency?: string;
}

export interface CabinClassConfig {
  id: string;
  name: string;
  rows: number;
  arrangement: number[];
  seatLetters?: string[];
  seatWidth?: number;
  seatHeight?: number;
  seatDepth?: number;
  rowSpacing?: number;
  horizontalSpacing?: number;
  aisleWidth?: number;
  legroom?: string;
  reclineAngle?: number;
  price?: number;
  color?: string;
  seatType?: SeatType;
  features?: string[];
  orientation?: number;
}

export interface SeatData {
  id?: string;
  row: number;
  column: string;
  class?: string;
  status?: SeatStatus | string;
  price?: number;
  position?: SeatPosition;
  legroom?: string;
  seatWidth?: number;
  seatHeight?: number;
  seatDepth?: number;
  isExitRow?: boolean;
  isExtraLegroom?: boolean;
  features?: string[];
  metadata?: Record<string, unknown>;
}

export interface SelectedSeatPayload {
  id: string;
  row: number;
  column: string;
  class: string;
  className: string;
  seatType: SeatType;
  status: string;
  statusLabel: string;
  selectable: boolean;
  price: number;
  currency: string;
  position: SeatPosition;
  side: 'left' | 'right';
  legroom: string;
  isExitRow: boolean;
  isExtraLegroom: boolean;
  features: string[];
  metadata: Record<string, unknown>;
}

export interface ConfirmPayload {
  flight: FlightInfo;
  aircraft: { id: string; manufacturer: string; model: string; category: string };
  selectedSeats: SelectedSeatPayload[];
  totalPrice: number;
  currency: string;
  timestamp: string;
}

export interface CustomAircraftConfiguration {
  id?: string;
  manufacturer?: string;
  model?: string;
  category?: string;
  dimensions?: {
    fuselageLength?: number;
    fuselageRadius?: number;
    cabinWidth?: number;
    cabinHeight?: number;
    wingSpan?: number;
    wingSweep?: number;
    aisleWidth?: number;
    seatGap?: number;
  };
  cabinSections?: CabinClassConfig[];
  windows?: { spacing?: number; width?: number; height?: number; sillOffset?: number };
  exits?: Array<{ row?: number; afterRow?: number; side?: 'both' | 'left' | 'right'; label?: string }>;
  galleys?: Array<{ position?: 'front' | 'aft'; afterSection?: string; depth?: number; label?: string }>;
  irregularRows?: Record<
    number,
    {
      missingSeats?: string[];
      arrangement?: number[];
      seatLetters?: string[];
      extraLegroom?: boolean;
      exitRow?: boolean;
      legroom?: string;
      priceMultiplier?: number;
      rowSpacing?: number;
      seatWidth?: number;
    }
  >;
}

export interface FlightSeatPickerConfig {
  container: string | HTMLElement;
  mode?: 'embedded' | 'modal';
  useShadowDom?: boolean;
  flight?: FlightInfo;
  aircraft?: {
    preset?: string;
    customConfiguration?: CustomAircraftConfiguration | null;
  };
  passengers?: {
    count?: number;
    maxSeatsPerPassenger?: number;
    maxTotalSeats?: number;
  };
  cabinClasses?: CabinClassConfig[] | null;
  seats?: SeatData[];
  appearance?: {
    theme?: PickerTheme;
    background?: 'sky' | 'sunset' | 'night' | 'studio';
    quality?: RenderQuality;
    accentColor?: string;
    seatColors?: Partial<Record<SeatStatus | string, string>>;
    enableAnimations?: boolean;
    locale?: string;
  };
  features?: {
    enableCameraControls?: boolean;
    enableSeatSelection?: boolean;
    enableMultiSelection?: boolean;
    enableWindowView?: boolean;
    enableCloudEnvironment?: boolean;
    enableSeatPricing?: boolean;
    allowSelectUnavailable?: boolean;
  };
  callbacks?: {
    onReady?: (payload: { layout: unknown }) => void;
    onSeatSelect?: (seat: SelectedSeatPayload) => void;
    onSeatDeselect?: (seat: SelectedSeatPayload) => void;
    onSelectionChange?: (seats: SelectedSeatPayload[]) => void;
    onSeatStatusChange?: (seat: SelectedSeatPayload) => void;
    onConfirm?: (payload: ConfirmPayload) => void;
    onCancel?: (payload: { selectedSeats: SelectedSeatPayload[] }) => void;
    onError?: (error: { code: string; message: string; cause?: unknown }) => void;
  };
}

export declare const AIRCRAFT_PRESETS: Record<string, CustomAircraftConfiguration>;
export declare function listAircraftPresets(): Array<{
  id: string;
  manufacturer: string;
  model: string;
  category: string;
  totalRows: number;
  sections: string[];
}>;

export declare class FlightSeatPicker {
  static AIRCRAFT_PRESETS: Record<string, CustomAircraftConfiguration>;
  static listPresets: typeof listAircraftPresets;

  constructor(config: FlightSeatPickerConfig);
  open(): void;
  close(): void;
  destroy(): void;
  setSeats(seats: SeatData[]): void;
  updateSeatStatus(seatId: string, status: SeatStatus | string, extra?: Partial<SeatData>): boolean;
  selectSeat(seatId: string): boolean;
  deselectSeat(seatId: string): boolean;
  getSelectedSeats(): SelectedSeatPayload[];
  resetSelection(): void;
  focusSeat(seatId: string): boolean;
  lookOutWindow(seatId?: string): boolean;
  setCameraMode(mode: CameraMode): void;
  jumpToSection(sectionId: string): boolean;
  updateFlight(flightInformation: Partial<FlightInfo>): void;
  changeAircraft(aircraftConfiguration: string | FlightSeatPickerConfig['aircraft']): void;
  updateConfiguration(configuration: Partial<FlightSeatPickerConfig>): void;
  setTheme(theme: PickerTheme): void;
  setQuality(quality: RenderQuality): void;
  on(event: string, handler: (payload: any) => void): () => void;
  off(event: string, handler: (payload: any) => void): void;
}

export default FlightSeatPicker;
