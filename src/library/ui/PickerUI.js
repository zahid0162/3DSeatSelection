import { STATUS_LABELS } from '../seats/SeatStateManager.js';
import { escapeHtml, formatCurrency } from '../utils/merge.js';

/**
 * Framework-independent DOM UI controller for FlightSeatPicker.
 * Builds the top flight header, seat hover tooltip, seat inspector card,
 * collapsible bottom control dock, booking summary, loading, and fallback states.
 */
export class PickerUI {
  /**
   * @param {HTMLElement} mountTarget
   * @param {Object} handlers
   */
  constructor(mountTarget, handlers) {
    this.mountTarget = mountTarget;
    this.handlers = handlers;

    this.root = document.createElement('div');
    this.root.className = 'fsp-root';
    this.root.setAttribute('role', 'region');
    this.root.setAttribute('aria-label', '3D Airplane Seat Selection');

    this.canvasMount = null;
    this.els = {};
    this._toastTimer = null;
    this._collapsed = false;
    this._inspectedSeatId = null;

    this._renderShell();
    this.mountTarget.appendChild(this.root);
  }

  _renderShell() {
    this.root.innerHTML = `
      <div class="fsp-canvas-mount" data-fsp="canvas"></div>

      <header class="fsp-topbar" data-fsp="topbar">
        <div class="fsp-flight-brand">
          <div class="fsp-airline-logo" data-fsp="airlineLogo">AV</div>
          <div class="fsp-flight-meta">
            <div class="fsp-airline-name" data-fsp="airlineName">Airline</div>
            <div class="fsp-flight-sub">
              <span class="fsp-mono" data-fsp="flightNumber">FL100</span>
              <span aria-hidden="true">·</span>
              <span data-fsp="aircraftModel">Aircraft</span>
              <span aria-hidden="true">·</span>
              <span data-fsp="flightDate">Today</span>
            </div>
          </div>
        </div>

        <div class="fsp-route" data-fsp="route">
          <div class="fsp-route-city">
            <span class="fsp-airport-code" data-fsp="depCode">DEP</span>
            <span class="fsp-city-label" data-fsp="depCity">Departure</span>
          </div>
          <div class="fsp-route-track">
            <span class="fsp-route-duration" data-fsp="duration">0h 00m</span>
            <div class="fsp-route-line">
              <span class="fsp-route-plane" aria-hidden="true">✈</span>
            </div>
            <span class="fsp-route-times" data-fsp="times">--:-- → --:--</span>
          </div>
          <div class="fsp-route-city fsp-align-right">
            <span class="fsp-airport-code" data-fsp="arrCode">ARR</span>
            <span class="fsp-city-label" data-fsp="arrCity">Arrival</span>
          </div>
        </div>

        <div class="fsp-top-actions">
          <select class="fsp-select" data-fsp="qualitySelect" aria-label="Rendering quality">
            <option value="high">High 3D</option>
            <option value="medium">Medium 3D</option>
            <option value="low">Eco 3D</option>
          </select>
          <button type="button" class="fsp-icon-btn" data-fsp="themeBtn" aria-label="Toggle color theme">Theme</button>
          <button type="button" class="fsp-icon-btn" data-fsp="fullscreenBtn" aria-label="Toggle fullscreen">Expand</button>
          <button type="button" class="fsp-icon-btn" data-fsp="closeBtn" aria-label="Close seat selector" style="display:none">Close</button>
        </div>
      </header>

      <div class="fsp-toast" data-fsp="toast" role="status" aria-live="polite"></div>

      <aside class="fsp-inspector" data-fsp="inspector" aria-label="Selected seat details">
        <div class="fsp-inspector-head">
          <div>
            <div class="fsp-inspector-title" data-fsp="inspSeat">Seat 12A</div>
            <div class="fsp-inspector-sub" data-fsp="inspClass">Economy · Window</div>
          </div>
          <button type="button" class="fsp-close-sm" data-fsp="inspClose" aria-label="Close seat details">×</button>
        </div>
        <div class="fsp-inspector-grid">
          <div>
            <div class="fsp-kv-label">Status</div>
            <div class="fsp-kv-val fsp-status-inline">
              <span class="fsp-swatch" data-fsp="inspSwatch"></span>
              <span data-fsp="inspStatus">Available</span>
            </div>
          </div>
          <div>
            <div class="fsp-kv-label">Price</div>
            <div class="fsp-kv-val fsp-mono" data-fsp="inspPrice">$180</div>
          </div>
          <div>
            <div class="fsp-kv-label">Legroom</div>
            <div class="fsp-kv-val" data-fsp="inspLegroom">32 in</div>
          </div>
          <div>
            <div class="fsp-kv-label">Position</div>
            <div class="fsp-kv-val" data-fsp="inspPos">Window</div>
          </div>
        </div>
        <ul class="fsp-features-list" data-fsp="inspFeatures"></ul>
        <div class="fsp-inspector-actions">
          <button type="button" class="fsp-btn fsp-btn-primary" style="flex:1" data-fsp="inspToggleBtn">Select Seat</button>
          <button type="button" class="fsp-btn fsp-btn-secondary" data-fsp="inspWindowBtn">Window View</button>
        </div>
      </aside>

      <div class="fsp-tooltip" data-fsp="tooltip" role="tooltip"></div>

      <div class="fsp-dock-wrap" data-fsp="dockWrap">
        <button type="button" class="fsp-dock-toggle" data-fsp="dockToggle" aria-expanded="true">
          ▾ Hide Controls
        </button>
        <div class="fsp-dock">
          <div class="fsp-dock-row">
            <div class="fsp-seg-group" role="tablist" aria-label="Camera views" data-fsp="camModes">
              <button type="button" class="fsp-seg-btn fsp-active" data-cam="overview">Cabin View</button>
              <button type="button" class="fsp-seg-btn" data-cam="walk">Walk Aisle</button>
              <button type="button" class="fsp-seg-btn" data-cam="exterior">Exterior Sky</button>
              <button type="button" class="fsp-seg-btn" data-cam="window">Window View</button>
            </div>

            <div class="fsp-section-jumps" data-fsp="sectionJumps"></div>

            <div class="fsp-seg-group" aria-label="Move along cabin">
              <button type="button" class="fsp-seg-btn" data-fsp="dollyFwd" title="Move forward toward cockpit">▲ Forward</button>
              <button type="button" class="fsp-seg-btn" data-fsp="dollyAft" title="Move aft toward tail">▼ Aft</button>
            </div>
          </div>

          <div class="fsp-dock-divider"></div>

          <div class="fsp-dock-row">
            <div class="fsp-legend" data-fsp="legend"></div>

            <div class="fsp-summary">
              <div class="fsp-selected-list" data-fsp="selectedList"></div>
              <div class="fsp-total-box">
                <span class="fsp-total-label" data-fsp="paxCounter">0 / 1 Seats</span>
                <span class="fsp-total-price" data-fsp="totalPrice">$0</span>
              </div>
              <button type="button" class="fsp-btn fsp-btn-secondary" data-fsp="resetBtn">Reset</button>
              <button type="button" class="fsp-btn fsp-btn-primary" data-fsp="confirmBtn" disabled>Confirm Seats</button>
            </div>
          </div>
        </div>
      </div>

      <div class="fsp-overlay-state" data-fsp="loadingState">
        <div class="fsp-spinner" aria-hidden="true"></div>
        <div style="font-weight:600;font-size:15px;">Preparing 3D Aircraft Cabin</div>
        <div style="font-size:13px;color:var(--fsp-text-muted);">Building seats, windows, and atmospheric sky</div>
      </div>

      <div class="fsp-overlay-state fsp-hidden" data-fsp="errorState">
        <div style="font-weight:700;font-size:17px;" data-fsp="errorTitle">3D View Unavailable</div>
        <div style="font-size:13.5px;color:var(--fsp-text-muted);max-width:420px;" data-fsp="errorMessage">
          WebGL rendering could not be initialized in this browser environment.
        </div>
      </div>
    `;

    // Cache element references
    const nodes = this.root.querySelectorAll('[data-fsp]');
    nodes.forEach((el) => {
      this.els[el.getAttribute('data-fsp')] = el;
    });
    this.canvasMount = this.els.canvas;

    this._bindEvents();
  }

  _bindEvents() {
    this.els.themeBtn.addEventListener('click', () => {
      const next = this.root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      this.handlers.onThemeChange?.(next);
    });

    this.els.qualitySelect.addEventListener('change', (e) => {
      this.handlers.onQualityChange?.(e.target.value);
    });

    this.els.fullscreenBtn.addEventListener('click', () => {
      this.handlers.onFullscreenToggle?.();
    });

    this.els.closeBtn.addEventListener('click', () => {
      this.handlers.onClose?.();
    });

    this.els.dockToggle.addEventListener('click', () => {
      this._collapsed = !this._collapsed;
      this.els.dockWrap.classList.toggle('fsp-collapsed', this._collapsed);
      this.els.dockToggle.textContent = this._collapsed ? '▴ Show Controls' : '▾ Hide Controls';
      this.els.dockToggle.setAttribute('aria-expanded', String(!this._collapsed));
    });

    this.els.camModes.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cam]');
      if (!btn) return;
      const mode = btn.getAttribute('data-cam');
      this.setActiveCameraMode(mode);
      this.handlers.onCameraMode?.(mode);
    });

    this.els.dollyFwd.addEventListener('click', () => this.handlers.onDolly?.(-3.2));
    this.els.dollyAft.addEventListener('click', () => this.handlers.onDolly?.(3.2));

    this.els.inspClose.addEventListener('click', () => this.hideInspector());
    this.els.inspToggleBtn.addEventListener('click', () => {
      if (this._inspectedSeatId) {
        this.handlers.onToggleSeat?.(this._inspectedSeatId);
      }
    });
    this.els.inspWindowBtn.addEventListener('click', () => {
      if (this._inspectedSeatId) {
        this.handlers.onWindowViewSeat?.(this._inspectedSeatId);
      }
    });

    this.els.resetBtn.addEventListener('click', () => this.handlers.onReset?.());
    this.els.confirmBtn.addEventListener('click', () => this.handlers.onConfirm?.());
  }

  /**
   * Updates theme ('dark' | 'light') and modal display mode.
   */
  setAppearance(appearance = {}, isModal = false) {
    const theme = appearance.theme === 'light' ? 'light' : 'dark';
    this.root.setAttribute('data-theme', theme);
    this.els.themeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';

    if (appearance.quality) {
      this.els.qualitySelect.value = appearance.quality;
    }

    this.root.classList.toggle('fsp-modal', Boolean(isModal));
    this.els.closeBtn.style.display = isModal ? 'inline-flex' : 'none';
  }

  setModalOpen(open) {
    this.root.classList.toggle('fsp-hidden', !open);
  }

  /**
   * Updates flight header info dynamically without touching 3D scene.
   */
  updateFlight(flight = {}, aircraft = {}) {
    const airlineName = flight.airline || 'Airline';
    this.els.airlineName.textContent = airlineName;
    this.els.flightNumber.textContent = flight.number || 'FL001';
    this.els.aircraftModel.textContent =
      flight.aircraft || `${aircraft.manufacturer || ''} ${aircraft.model || ''}`.trim() || 'Jetliner';
    this.els.flightDate.textContent = flight.date || 'Direct Flight';

    if (flight.airlineLogo) {
      this.els.airlineLogo.innerHTML = `<img src="${escapeHtml(flight.airlineLogo)}" alt="${escapeHtml(airlineName)}" />`;
    } else {
      const initials = airlineName
        .split(/\s+/)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
      this.els.airlineLogo.textContent = initials || 'AV';
    }

    this.els.depCode.textContent = flight.departure || 'DEP';
    this.els.depCity.textContent = flight.departureCity || flight.departureAirport || 'Departure';
    this.els.arrCode.textContent = flight.arrival || 'ARR';
    this.els.arrCity.textContent = flight.arrivalCity || flight.arrivalAirport || 'Arrival';
    this.els.duration.textContent = flight.duration || 'Nonstop';

    if (flight.departureTime || flight.arrivalTime) {
      this.els.times.textContent = `${flight.departureTime || '--:--'} → ${flight.arrivalTime || '--:--'}`;
    } else {
      this.els.times.textContent = flight.departure && flight.arrival
        ? `${flight.departure} → ${flight.arrival}`
        : '';
    }
  }

  /**
   * Renders cabin class section jump buttons and status legend.
   */
  updateLayoutControls(layout, statusColors) {
    // Section quick-jump buttons
    const jumps = layout.sections.map((sec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fsp-jump-btn';
      btn.innerHTML = `<span class="fsp-swatch" style="background:${escapeHtml(sec.color)}"></span><span>${escapeHtml(sec.name)}</span>`;
      btn.addEventListener('click', () => {
        this.setActiveCameraMode('overview');
        this.handlers.onSectionJump?.(sec.id);
      });
      return btn;
    });
    this.els.sectionJumps.replaceChildren(...jumps);

    // Seat availability legend
    const legendItems = [
      { key: 'available', label: 'Available' },
      { key: 'selected', label: 'Selected' },
      { key: 'booked', label: 'Booked' },
      { key: 'reserved', label: 'Reserved' },
      { key: 'extra-legroom', label: 'Extra Legroom' },
      { key: 'premium', label: 'Premium' },
      { key: 'unavailable', label: 'Unavailable' },
    ];
    this.els.legend.innerHTML = legendItems
      .map(
        (item) => `
        <span class="fsp-legend-item">
          <span class="fsp-swatch" style="background:${escapeHtml(statusColors[item.key] || '#64748b')}"></span>
          <span>${escapeHtml(item.label)}</span>
        </span>
      `
      )
      .join('');
  }

  setActiveCameraMode(mode) {
    const btns = this.els.camModes.querySelectorAll('[data-cam]');
    btns.forEach((b) => {
      b.classList.toggle('fsp-active', b.getAttribute('data-cam') === mode);
    });
  }

  /**
   * Updates booking summary bar (selected seat chips, passenger count, total price).
   */
  updateSelectionSummary(stateManager, enablePricing = true) {
    const selected = stateManager.getSelectedSeats();
    const total = stateManager.getTotalPrice();

    this.els.paxCounter.textContent = `${selected.length} / ${stateManager.maxSeats} Selected`;
    this.els.totalPrice.textContent = enablePricing
      ? formatCurrency(total, stateManager.currency, stateManager.locale)
      : `${selected.length} Seat${selected.length === 1 ? '' : 's'}`;

    this.els.confirmBtn.disabled = selected.length === 0;
    this.els.resetBtn.disabled = selected.length === 0;

    const chips = selected.map((seat) => {
      const chip = document.createElement('span');
      chip.className = 'fsp-seat-chip';
      const priceLabel = enablePricing
        ? ` · ${formatCurrency(seat.price, stateManager.currency, stateManager.locale)}`
        : '';
      chip.innerHTML = `<span>${escapeHtml(seat.id)}${escapeHtml(priceLabel)}</span>`;
      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'fsp-chip-remove';
      rm.setAttribute('aria-label', `Remove seat ${seat.id}`);
      rm.textContent = '×';
      rm.addEventListener('click', () => this.handlers.onDeselectSeat?.(seat.id));
      chip.appendChild(rm);
      return chip;
    });
    this.els.selectedList.replaceChildren(...chips);

    // Keep inspector synced if currently open
    if (this._inspectedSeatId) {
      const inspected = stateManager.getSeat(this._inspectedSeatId);
      if (inspected) {
        this.showInspector(inspected, stateManager, enablePricing);
      }
    }
  }

  /**
   * Shows the floating seat inspector card with full seat details.
   */
  showInspector(seat, stateManager, enablePricing = true) {
    if (!seat) return;
    this._inspectedSeatId = seat.id;
    const isSelected = seat.status === 'selected';
    const color = stateManager.getSeatColor(seat.id);

    this.els.inspSeat.textContent = `Seat ${seat.id}`;
    this.els.inspClass.textContent = `${seat.className} · Row ${seat.row}`;
    this.els.inspSwatch.style.background = color;
    this.els.inspStatus.textContent = STATUS_LABELS[seat.status] || seat.status;
    this.els.inspPrice.textContent = enablePricing
      ? formatCurrency(seat.price, stateManager.currency, stateManager.locale)
      : 'Included';
    this.els.inspLegroom.textContent = seat.legroom || 'Standard';
    this.els.inspPos.textContent =
      seat.position.charAt(0).toUpperCase() + seat.position.slice(1);

    this.els.inspFeatures.innerHTML = (seat.features || [])
      .slice(0, 4)
      .map((f) => `<li>· ${escapeHtml(f)}</li>`)
      .join('');

    this.els.inspToggleBtn.textContent = isSelected
      ? 'Deselect Seat'
      : seat.selectable
        ? 'Select Seat'
        : 'Unavailable';
    this.els.inspToggleBtn.disabled = !isSelected && !seat.selectable;
    this.els.inspector.classList.add('fsp-open');
  }

  hideInspector() {
    this._inspectedSeatId = null;
    this.els.inspector.classList.remove('fsp-open');
  }

  /**
   * Positions and updates the hover tooltip over a 3D seat.
   */
  showTooltip(seat, clientX, clientY, stateManager, enablePricing = true) {
    if (!seat) {
      this.hideTooltip();
      return;
    }
    const rect = this.root.getBoundingClientRect();
    const x = Math.min(rect.width - 190, Math.max(12, clientX - rect.left + 14));
    const y = Math.min(rect.height - 80, Math.max(12, clientY - rect.top - 14));

    const priceText = enablePricing
      ? formatCurrency(seat.price, stateManager.currency, stateManager.locale)
      : '';
    const statusText = STATUS_LABELS[seat.status] || seat.status;
    const posText = seat.position.charAt(0).toUpperCase() + seat.position.slice(1);

    this.els.tooltip.innerHTML = `
      <div class="fsp-tooltip-row">
        <span class="fsp-tooltip-seat">Seat ${escapeHtml(seat.id)}</span>
        <span class="fsp-mono" style="font-weight:600">${escapeHtml(priceText)}</span>
      </div>
      <div class="fsp-tooltip-meta">
        ${escapeHtml(seat.className)} · ${escapeHtml(posText)} · ${escapeHtml(statusText)}
      </div>
    `;
    this.els.tooltip.style.left = `${x}px`;
    this.els.tooltip.style.top = `${y}px`;
    this.els.tooltip.classList.add('fsp-visible');
    this.canvasMount.classList.add('fsp-pointer');
  }

  hideTooltip() {
    this.els.tooltip.classList.remove('fsp-visible');
    this.canvasMount.classList.remove('fsp-pointer');
  }

  showToast(message, kind = 'info') {
    if (!message) return;
    clearTimeout(this._toastTimer);
    this.els.toast.textContent = message;
    this.els.toast.setAttribute('data-kind', kind);
    this.els.toast.classList.add('fsp-show');
    this._toastTimer = setTimeout(() => {
      this.els.toast.classList.remove('fsp-show');
    }, 3000);
  }

  setLoading(loading) {
    this.els.loadingState.classList.toggle('fsp-hidden', !loading);
  }

  showError(title, message) {
    this.els.loadingState.classList.add('fsp-hidden');
    this.els.errorTitle.textContent = title || 'Unable to render 3D cabin';
    this.els.errorMessage.textContent = message || 'WebGL is unavailable or encountered an error.';
    this.els.errorState.classList.remove('fsp-hidden');
  }

  hideError() {
    this.els.errorState.classList.add('fsp-hidden');
  }

  dispose() {
    clearTimeout(this._toastTimer);
    this.root.remove();
  }
}
