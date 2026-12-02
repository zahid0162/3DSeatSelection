import './styles/flight-seat-picker.css';
import FlightSeatPicker from './core/FlightSeatPicker.js';

export { FlightSeatPicker };
export { AIRCRAFT_PRESETS, DEFAULT_CABIN_CLASSES, listAircraftPresets } from './presets/aircraftPresets.js';
export { DEFAULT_STATUS_COLORS, STATUS_LABELS } from './seats/SeatStateManager.js';
export { AircraftConfigManager } from './aircraft/AircraftConfigManager.js';
export { SeatStateManager } from './seats/SeatStateManager.js';

export default FlightSeatPicker;
