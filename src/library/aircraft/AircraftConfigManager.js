import { AIRCRAFT_PRESETS, DEFAULT_CABIN_CLASSES } from '../presets/aircraftPresets.js';
import { deepMerge, generateSeatLetters } from '../utils/merge.js';

const CM_TO_M = 0.01;

/**
 * Pure business-logic layout engine.
 * Converts an aircraft preset (or customConfiguration), cabinClasses, and seats overrides
 * into a deterministic 3D coordinate layout without any Three.js dependency.
 */
export class AircraftConfigManager {
  /**
   * @param {Object} config
   */
  constructor(config = {}) {
    this.config = config;
    this.layout = null;
  }

  /**
   * Resolves the active aircraft specification and generates the complete cabin layout.
   * @param {Object} config
   * @returns {Object} Normalized cabin layout
   */
  buildLayout(config = this.config) {
    this.config = config;
    const aircraftCfg = config.aircraft || {};
    const presetKey = aircraftCfg.preset || 'boeing-787';
    const basePreset = AIRCRAFT_PRESETS[presetKey] || AIRCRAFT_PRESETS['boeing-787'];

    // Merge customConfiguration over basePreset if provided, or use custom directly
    const spec = aircraftCfg.customConfiguration
      ? deepMerge(basePreset, aircraftCfg.customConfiguration)
      : deepMerge({}, basePreset);

    // Resolve cabin sections: if developer passed config.cabinClasses, map/replace sections
    const rawSections =
      Array.isArray(config.cabinClasses) && config.cabinClasses.length > 0
        ? config.cabinClasses
        : spec.cabinSections;

    const dims = {
      fuselageLength: spec.dimensions?.fuselageLength || 5000,
      fuselageRadius: spec.dimensions?.fuselageRadius || 260,
      cabinWidth: spec.dimensions?.cabinWidth || 480,
      cabinHeight: spec.dimensions?.cabinHeight || 240,
      wingSpan: spec.dimensions?.wingSpan || 5200,
      wingSweep: spec.dimensions?.wingSweep ?? 28,
      aisleWidth: spec.dimensions?.aisleWidth || 50,
      seatGap: spec.dimensions?.seatGap ?? 4,
    };

    // Index developer-supplied seat overrides by ID (e.g. "12A")
    const seatOverrideMap = new Map();
    if (Array.isArray(config.seats)) {
      for (const s of config.seats) {
        if (!s) continue;
        const id = s.id || (s.row != null && s.column ? `${s.row}${s.column}` : null);
        if (id) {
          seatOverrideMap.set(String(id).toUpperCase(), s);
        }
      }
    }

    const irregularRows = spec.irregularRows || {};
    const sections = [];
    const seats = [];
    const aisles = [];
    const bulkheads = [];
    const serviceZones = [];

    // We lay out the cabin along the Z-axis in meters, starting forward (-Z) to aft (+Z).
    // Center of cabin will be shifted to z = 0 after calculating total cabin length.
    let cursorCm = 0;

    // Front galley / lavatory reserve
    const frontGalleys = (spec.galleys || []).filter((g) => g.position === 'front');
    const frontGalleyDepth = frontGalleys.reduce((max, g) => Math.max(max, g.depth || 150), 140);
    serviceZones.push({
      type: 'galley',
      label: frontGalleys[0]?.label || 'Forward Galley',
      zStartCm: cursorCm,
      zEndCm: cursorCm + frontGalleyDepth,
      side: 'full',
    });
    cursorCm += frontGalleyDepth + 35;

    let globalRowNumber = 1;
    let maxSectionWidthCm = dims.cabinWidth;

    rawSections.forEach((rawSec, secIdx) => {
      const defaultClass = DEFAULT_CABIN_CLASSES[rawSec.id] || DEFAULT_CABIN_CLASSES.economy;
      const arrangement = Array.isArray(rawSec.arrangement) && rawSec.arrangement.length > 0
        ? rawSec.arrangement
        : [3, 3];
      const totalCols = arrangement.reduce((a, b) => a + b, 0);
      const seatLetters =
        Array.isArray(rawSec.seatLetters) && rawSec.seatLetters.length >= totalCols
          ? rawSec.seatLetters
          : generateSeatLetters(totalCols);

      const sec = {
        id: rawSec.id || `class-${secIdx + 1}`,
        name: rawSec.name || defaultClass.name,
        seatType: rawSec.seatType || defaultClass.seatType || 'standard',
        rows: Number(rawSec.rows) || 10,
        startRow: rawSec.startRow || globalRowNumber,
        endRow: 0,
        arrangement,
        seatLetters,
        seatWidth: Number(rawSec.seatWidth) || defaultClass.seatWidth,
        seatHeight: Number(rawSec.seatHeight) || defaultClass.seatHeight,
        seatDepth: Number(rawSec.seatDepth) || defaultClass.seatDepth || 54,
        rowSpacing: Number(rawSec.rowSpacing) || defaultClass.rowSpacing,
        horizontalSpacing: Number(rawSec.horizontalSpacing ?? dims.seatGap),
        aisleWidth: Number(rawSec.aisleWidth ?? dims.aisleWidth),
        legroom: rawSec.legroom || defaultClass.legroom,
        reclineAngle: Number(rawSec.reclineAngle ?? defaultClass.reclineAngle),
        price: Number(rawSec.price ?? defaultClass.price),
        color: rawSec.color || defaultClass.color,
        features: Array.isArray(rawSec.features) ? rawSec.features : defaultClass.features,
        orientation: rawSec.orientation ?? 0,
        zStartCm: cursorCm,
        zEndCm: cursorCm,
      };
      sec.endRow = sec.startRow + sec.rows - 1;

      if (secIdx > 0) {
        // Check if there is a mid-cabin galley/lavatory after previous section
        const prevSecId = sections[secIdx - 1]?.id;
        const midGalley = (spec.galleys || []).find((g) => g.afterSection === prevSecId);
        if (midGalley) {
          const midDepth = midGalley.depth || 140;
          serviceZones.push({
            type: 'galley',
            label: midGalley.label || 'Mid Galley',
            zStartCm: cursorCm,
            zEndCm: cursorCm + midDepth,
            side: 'full',
          });
          cursorCm += midDepth + 35;
        }
        bulkheads.push({
          zCm: cursorCm - 18,
          sectionId: sec.id,
          sectionName: sec.name,
          afterRow: globalRowNumber - 1,
        });
        sec.zStartCm = cursorCm;
      }

      for (let r = 0; r < sec.rows; r++) {
        const rowNum = sec.startRow + r;
        const rowIrregular = irregularRows[rowNum] || {};
        const rowArr = Array.isArray(rowIrregular.arrangement)
          ? rowIrregular.arrangement
          : sec.arrangement;
        const rowTotalCols = rowArr.reduce((a, b) => a + b, 0);
        const rowLetters = Array.isArray(rowIrregular.seatLetters)
          ? rowIrregular.seatLetters
          : sec.seatLetters.length >= rowTotalCols
            ? sec.seatLetters
            : generateSeatLetters(rowTotalCols);

        const rowSpacing = rowIrregular.rowSpacing
          ? Number(rowIrregular.rowSpacing)
          : rowIrregular.extraLegroom
            ? sec.rowSpacing + 22
            : sec.rowSpacing;

        if (r === 0) {
          cursorCm += sec.seatDepth * 0.6;
        } else {
          cursorCm += rowSpacing;
        }

        const seatW = Number(rowIrregular.seatWidth || sec.seatWidth);
        const gap = sec.horizontalSpacing;
        const aisleCount = Math.max(0, rowArr.length - 1);

        // Auto-fit aisle width so seats never clip outside cabinWidth on custom configs
        const totalSeatSpan = rowTotalCols * seatW + Math.max(0, rowTotalCols - rowArr.length) * gap;
        const availableForAisles = dims.cabinWidth - 26 - totalSeatSpan;
        const aisleW =
          aisleCount > 0
            ? Math.max(34, Math.min(sec.aisleWidth, availableForAisles / aisleCount))
            : 0;

        const rowTotalWidth = totalSeatSpan + aisleCount * aisleW;
        if (rowTotalWidth + 30 > maxSectionWidthCm) {
          maxSectionWidthCm = rowTotalWidth + 30;
        }

        // Compute X positions centered around 0
        let xCursor = -rowTotalWidth / 2;
        let colCursor = 0;
        const missingSet = new Set(
          (rowIrregular.missingSeats || []).map((c) => String(c).toUpperCase())
        );

        rowArr.forEach((blockCount, blockIdx) => {
          for (let i = 0; i < blockCount; i++) {
            const letter = rowLetters[colCursor] || generateSeatLetters(colCursor + 1)[colCursor];
            const seatId = `${rowNum}${letter}`;
            const seatXCm = xCursor + seatW / 2;

            if (!missingSet.has(String(letter).toUpperCase())) {
              const isLeftWindow = blockIdx === 0 && i === 0;
              const isRightWindow = blockIdx === rowArr.length - 1 && i === blockCount - 1;
              const isAisle =
                (blockIdx > 0 && i === 0) ||
                (blockIdx < rowArr.length - 1 && i === blockCount - 1);

              const inferredPosition =
                isLeftWindow || isRightWindow ? 'window' : isAisle ? 'aisle' : 'middle';

              const override = seatOverrideMap.get(seatId.toUpperCase()) || {};

              const baseStatus = override.status
                ? String(override.status).toLowerCase()
                : rowIrregular.exitRow
                  ? 'exit-row'
                  : rowIrregular.extraLegroom
                    ? 'extra-legroom'
                    : 'available';

              const priceMult = rowIrregular.priceMultiplier || 1;
              const computedPrice =
                override.price !== undefined
                  ? Number(override.price)
                  : Math.round(sec.price * priceMult);

              const seatFeatures = [...sec.features];
              if (rowIrregular.extraLegroom && !seatFeatures.includes('Extra legroom')) {
                seatFeatures.unshift('Extra legroom');
              }
              if (rowIrregular.exitRow && !seatFeatures.includes('Emergency exit row')) {
                seatFeatures.unshift('Emergency exit row');
              }

              seats.push({
                id: seatId,
                row: rowNum,
                column: letter,
                class: override.class || sec.id,
                className: sec.name,
                seatType: override.seatType || sec.seatType,
                status: baseStatus,
                price: computedPrice,
                position: override.position || inferredPosition,
                side: seatXCm < 0 ? 'left' : 'right',
                legroom: override.legroom || rowIrregular.legroom || sec.legroom,
                reclineAngle: override.reclineAngle ?? sec.reclineAngle,
                isExitRow: Boolean(rowIrregular.exitRow || override.isExitRow),
                isExtraLegroom: Boolean(rowIrregular.extraLegroom || override.isExtraLegroom),
                features: Array.isArray(override.features) ? override.features : seatFeatures,
                metadata: override.metadata || {},
                // Exact physical coordinates in cm (converted to meters below)
                _xCm: seatXCm,
                _zCm: cursorCm,
                widthM: (Number(override.seatWidth) || seatW) * CM_TO_M,
                heightM: (Number(override.seatHeight) || sec.seatHeight) * CM_TO_M,
                depthM: (Number(override.seatDepth) || sec.seatDepth) * CM_TO_M,
                orientation: override.orientation ?? sec.orientation,
                sectionColor: sec.color,
              });
            }

            xCursor += seatW + (i < blockCount - 1 ? gap : 0);
            colCursor++;
          }

          // Record aisle center between blocks
          if (blockIdx < rowArr.length - 1) {
            const aisleXCm = xCursor + aisleW / 2;
            if (r === 0) {
              aisles.push({
                sectionId: sec.id,
                xM: aisleXCm * CM_TO_M,
                widthM: aisleW * CM_TO_M,
                zStartCm: sec.zStartCm,
              });
            }
            xCursor += aisleW;
          }
        });

        globalRowNumber = rowNum + 1;
      }

      sec.zEndCm = cursorCm + sec.seatDepth * 0.85;
      cursorCm = sec.zEndCm + 28;
      sections.push(sec);
    });

    // Aft galley / lavatory reserve
    const aftGalleys = (spec.galleys || []).filter((g) => g.position === 'aft');
    const aftGalleyDepth = aftGalleys.reduce((max, g) => Math.max(max, g.depth || 160), 150);
    serviceZones.push({
      type: 'galley',
      label: aftGalleys[0]?.label || 'Aft Galley',
      zStartCm: cursorCm,
      zEndCm: cursorCm + aftGalleyDepth,
      side: 'full',
    });
    cursorCm += aftGalleyDepth;

    const totalCabinLengthCm = cursorCm;
    const zCenterOffsetCm = totalCabinLengthCm / 2;

    // Normalize all Z coordinates around cabin center (z = 0)
    for (const seat of seats) {
      seat.x = seat._xCm * CM_TO_M;
      seat.y = 0;
      seat.z = (seat._zCm - zCenterOffsetCm) * CM_TO_M;
      delete seat._xCm;
      delete seat._zCm;
    }

    for (const sec of sections) {
      sec.zStart = (sec.zStartCm - zCenterOffsetCm) * CM_TO_M;
      sec.zEnd = (sec.zEndCm - zCenterOffsetCm) * CM_TO_M;
      sec.zCenter = (sec.zStart + sec.zEnd) / 2;
    }

    for (const bh of bulkheads) {
      bh.z = (bh.zCm - zCenterOffsetCm) * CM_TO_M;
    }

    for (const zone of serviceZones) {
      zone.zStart = (zone.zStartCm - zCenterOffsetCm) * CM_TO_M;
      zone.zEnd = (zone.zEndCm - zCenterOffsetCm) * CM_TO_M;
      zone.zCenter = (zone.zStart + zone.zEnd) / 2;
    }

    // Resolve exit Z positions
    const exits = (spec.exits || []).map((ex) => {
      let z = 0;
      if (ex.row != null) {
        const rowSeat = seats.find((s) => s.row === ex.row);
        z = rowSeat ? rowSeat.z - 0.35 : 0;
      } else if (ex.afterRow === 0) {
        z = -zCenterOffsetCm * CM_TO_M + 1.1;
      } else if (ex.afterRow != null) {
        const rowSeat = seats.find((s) => s.row === ex.afterRow);
        z = rowSeat ? rowSeat.z + 0.65 : zCenterOffsetCm * CM_TO_M - 1.1;
      }
      return { ...ex, z };
    });

    // Compute final cabin & exterior dimensions in meters
    const finalCabinWidthCm = Math.max(dims.cabinWidth, maxSectionWidthCm);
    const fuselageRadiusM = Math.max(dims.fuselageRadius, finalCabinWidthCm * 0.54) * CM_TO_M;
    const cabinLengthM = totalCabinLengthCm * CM_TO_M;
    const fuselageLengthM = Math.max(dims.fuselageLength * CM_TO_M, cabinLengthM + 12.0);

    // Map primary aisle X positions across the cabin
    const primaryAisles = aisles.filter((a) => a.sectionId === sections[sections.length - 1]?.id);
    const aisleXPositions =
      primaryAisles.length > 0 ? primaryAisles.map((a) => a.xM) : [0];

    this.layout = {
      aircraft: {
        id: spec.id || presetKey,
        manufacturer: spec.manufacturer || 'Custom',
        model: spec.model || 'Aircraft',
        category: spec.category || (aisleXPositions.length > 1 ? 'Widebody' : 'Narrowbody'),
      },
      dimensions: {
        cabinWidthM: finalCabinWidthCm * CM_TO_M,
        cabinHeightM: dims.cabinHeight * CM_TO_M,
        cabinLengthM,
        fuselageLengthM,
        fuselageRadiusM,
        wingSpanM: Math.max(dims.wingSpan * CM_TO_M, fuselageLengthM * 0.92),
        wingSweepDeg: dims.wingSweep,
        floorY: -fuselageRadiusM * 0.28,
      },
      windows: {
        spacingM: (spec.windows?.spacing || 54) * CM_TO_M,
        widthM: (spec.windows?.width || 27) * CM_TO_M,
        heightM: (spec.windows?.height || 38) * CM_TO_M,
        sillOffsetM: (spec.windows?.sillOffset || 42) * CM_TO_M,
      },
      sections,
      seats,
      aisleXPositions,
      bulkheads,
      serviceZones,
      exits,
    };

    return this.layout;
  }
}
