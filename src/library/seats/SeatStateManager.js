/**
 * Pure business-logic manager for seat availability, selection limits,
 * customizable status colors, and structured JSON booking payloads.
 */

export const DEFAULT_STATUS_COLORS = {
  available: '#22c55e',
  selected: '#2563eb',
  booked: '#dc2626',
  occupied: '#dc2626',
  reserved: '#f59e0b',
  unavailable: '#64748b',
  blocked: '#475569',
  'extra-legroom': '#06b6d4',
  'exit-row': '#0ea5e9',
  premium: '#eab308',
};

export const NON_SELECTABLE_STATUSES = new Set([
  'booked',
  'occupied',
  'reserved',
  'blocked',
  'unavailable',
]);

export const STATUS_LABELS = {
  available: 'Available',
  selected: 'Selected',
  booked: 'Booked',
  occupied: 'Occupied',
  reserved: 'Reserved',
  unavailable: 'Unavailable',
  blocked: 'Blocked',
  'extra-legroom': 'Extra Legroom',
  'exit-row': 'Exit Row',
  premium: 'Premium Seat',
};

export class SeatStateManager {
  /**
   * @param {Object} options
   */
  constructor(options = {}) {
    /** @type {Map<string, Object>} */
    this.seatsById = new Map();
    /** @type {string[]} */
    this.orderedSeatIds = [];
    /** @type {Set<string>} */
    this.selectedIds = new Set();

    this.maxSeats = 1;
    this.allowMultiSelection = true;
    this.allowSelectUnavailable = false;
    this.statusColors = { ...DEFAULT_STATUS_COLORS };
    this.currency = 'USD';
    this.locale = 'en-US';

    this.configure(options);
  }

  /**
   * Updates selection constraints and color palette.
   * @param {Object} options
   */
  configure(options = {}) {
    const passengers = options.passengers || {};
    const count = Math.max(1, Number(passengers.count ?? 1));
    const perPax = Math.max(1, Number(passengers.maxSeatsPerPassenger ?? 1));
    this.maxSeats =
      options.passengers?.maxTotalSeats != null
        ? Math.max(1, Number(options.passengers.maxTotalSeats))
        : count * perPax;

    const features = options.features || {};
    this.allowMultiSelection = features.enableMultiSelection !== false;
    this.allowSelectUnavailable = Boolean(features.allowSelectUnavailable);
    if (!this.allowMultiSelection) {
      this.maxSeats = 1;
    }

    const customColors = options.appearance?.seatColors || {};
    this.statusColors = { ...DEFAULT_STATUS_COLORS, ...customColors };

    if (options.flight?.currency) {
      this.currency = options.flight.currency;
    }
    if (options.appearance?.locale) {
      this.locale = options.appearance.locale;
    }
  }

  /**
   * Loads normalized seat records from AircraftConfigManager.
   * Preserves valid existing selections if seat IDs still exist and remain selectable.
   * @param {Array<Object>} seats
   */
  loadSeats(seats = []) {
    const prevSelected = new Set(this.selectedIds);
    this.seatsById.clear();
    this.orderedSeatIds = [];
    this.selectedIds.clear();

    for (const raw of seats) {
      const id = String(raw.id).toUpperCase();
      const seat = { ...raw, id };
      this.seatsById.set(id, seat);
      this.orderedSeatIds.push(id);

      if (seat.status === 'selected') {
        this.selectedIds.add(id);
      } else if (prevSelected.has(id) && this.isSelectable(seat)) {
        this.selectedIds.add(id);
      }
    }
  }

  /**
   * Checks whether a seat can be selected by the user.
   * @param {Object} seat
   * @returns {boolean}
   */
  isSelectable(seat) {
    if (!seat) return false;
    if (this.allowSelectUnavailable) return true;
    return !NON_SELECTABLE_STATUSES.has(String(seat.status).toLowerCase());
  }

  /**
   * Returns effective visual status ('selected' takes precedence if in selectedIds).
   * @param {string} seatId
   * @returns {string}
   */
  getEffectiveStatus(seatId) {
    const id = String(seatId).toUpperCase();
    if (this.selectedIds.has(id)) return 'selected';
    const seat = this.seatsById.get(id);
    return seat ? seat.status : 'unavailable';
  }

  /**
   * Returns hex color string for a seat based on status and class.
   * @param {string} seatId
   * @returns {string}
   */
  getSeatColor(seatId) {
    const id = String(seatId).toUpperCase();
    const status = this.getEffectiveStatus(id);
    if (this.statusColors[status]) {
      return this.statusColors[status];
    }
    const seat = this.seatsById.get(id);
    if (seat?.sectionColor && status === 'available') {
      return seat.sectionColor;
    }
    return this.statusColors.available;
  }

  /**
   * Selects a seat by ID. Respects availability and passenger limits.
   * If single-selection mode or at capacity with count === 1, replaces previous selection smoothly.
   * @param {string} seatId
   * @returns {{ ok: boolean, reason?: string, seat?: Object, replacedSeat?: Object }}
   */
  select(seatId) {
    const id = String(seatId).toUpperCase();
    const seat = this.seatsById.get(id);
    if (!seat) {
      return { ok: false, reason: `Seat ${id} does not exist.` };
    }
    if (this.selectedIds.has(id)) {
      return { ok: true, seat: this.serializeSeat(seat), alreadySelected: true };
    }
    if (!this.isSelectable(seat)) {
      return {
        ok: false,
        reason: `Seat ${id} is ${STATUS_LABELS[seat.status] || seat.status} and cannot be selected.`,
      };
    }

    let replacedSeat = null;
    if (this.selectedIds.size >= this.maxSeats) {
      if (this.maxSeats === 1) {
        const prevId = [...this.selectedIds][0];
        this.selectedIds.delete(prevId);
        const prev = this.seatsById.get(prevId);
        if (prev) replacedSeat = this.serializeSeat(prev);
      } else {
        return {
          ok: false,
          reason: `Maximum of ${this.maxSeats} seat${this.maxSeats > 1 ? 's' : ''} allowed for this booking.`,
        };
      }
    }

    this.selectedIds.add(id);
    return {
      ok: true,
      seat: this.serializeSeat(seat),
      replacedSeat,
    };
  }

  /**
   * Deselects a seat by ID.
   * @param {string} seatId
   * @returns {{ ok: boolean, seat?: Object }}
   */
  deselect(seatId) {
    const id = String(seatId).toUpperCase();
    if (!this.selectedIds.has(id)) {
      return { ok: false };
    }
    this.selectedIds.delete(id);
    const seat = this.seatsById.get(id);
    return { ok: true, seat: seat ? this.serializeSeat(seat) : { id } };
  }

  /**
   * Toggles selection of a seat.
   * @param {string} seatId
   */
  toggle(seatId) {
    const id = String(seatId).toUpperCase();
    if (this.selectedIds.has(id)) {
      return { action: 'deselect', ...this.deselect(id) };
    }
    return { action: 'select', ...this.select(id) };
  }

  /**
   * Dynamically updates an individual seat's status or properties.
   * @param {string} seatId
   * @param {string} status
   * @param {Object} [extra={}]
   * @returns {{ ok: boolean, seat?: Object, deselected?: boolean }}
   */
  updateStatus(seatId, status, extra = {}) {
    const id = String(seatId).toUpperCase();
    const seat = this.seatsById.get(id);
    if (!seat) return { ok: false };

    const normalized = String(status).toLowerCase();
    seat.status = normalized;
    if (extra.price !== undefined) seat.price = Number(extra.price);
    if (extra.metadata) seat.metadata = { ...seat.metadata, ...extra.metadata };

    let deselected = false;
    if (normalized === 'selected') {
      if (this.selectedIds.size < this.maxSeats) {
        this.selectedIds.add(id);
      }
    } else if (this.selectedIds.has(id) && !this.isSelectable(seat)) {
      this.selectedIds.delete(id);
      deselected = true;
    }

    return { ok: true, seat: this.serializeSeat(seat), deselected };
  }

  /**
   * Clears all currently selected seats.
   * @returns {Array<Object>} Previously selected seats
   */
  resetSelection() {
    const previous = this.getSelectedSeats();
    this.selectedIds.clear();
    return previous;
  }

  /**
   * Returns a seat record by ID.
   * @param {string} seatId
   * @returns {Object|null}
   */
  getSeat(seatId) {
    if (!seatId) return null;
    const seat = this.seatsById.get(String(seatId).toUpperCase());
    return seat ? this.serializeSeat(seat) : null;
  }

  /**
   * Returns raw seat object including 3D coordinates.
   * @param {string} seatId
   */
  getRawSeat(seatId) {
    if (!seatId) return null;
    return this.seatsById.get(String(seatId).toUpperCase()) || null;
  }

  /**
   * Returns all currently selected seats in structured JSON format.
   * @returns {Array<Object>}
   */
  getSelectedSeats() {
    const list = [];
    for (const id of this.selectedIds) {
      const seat = this.seatsById.get(id);
      if (seat) list.push(this.serializeSeat(seat));
    }
    return list;
  }

  /**
   * Computes total price of selected seats.
   * @returns {number}
   */
  getTotalPrice() {
    let total = 0;
    for (const id of this.selectedIds) {
      const seat = this.seatsById.get(id);
      if (seat) total += Number(seat.price || 0);
    }
    return total;
  }

  /**
   * Produces a clean, parent-website-ready JSON representation of a seat.
   * @param {Object} seat
   * @returns {Object}
   */
  serializeSeat(seat) {
    const effectiveStatus = this.selectedIds.has(seat.id) ? 'selected' : seat.status;
    return {
      id: seat.id,
      row: seat.row,
      column: seat.column,
      class: seat.class,
      className: seat.className,
      seatType: seat.seatType,
      status: effectiveStatus,
      statusLabel: STATUS_LABELS[effectiveStatus] || effectiveStatus,
      selectable: this.isSelectable(seat),
      price: seat.price,
      currency: this.currency,
      position: seat.position,
      side: seat.side,
      legroom: seat.legroom,
      isExitRow: seat.isExitRow,
      isExtraLegroom: seat.isExtraLegroom,
      features: [...(seat.features || [])],
      metadata: { ...(seat.metadata || {}) },
    };
  }
}
