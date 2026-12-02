import * as e from "three";
import { BackSide as t, BoxGeometry as n, BufferAttribute as r, BufferGeometry as i, Controls as a, InstancedMesh as o, MOUSE as s, MathUtils as c, Mesh as l, MeshLambertMaterial as u, MeshStandardMaterial as d, Object3D as f, Plane as p, PointLight as m, Quaternion as h, Ray as g, Scene as _, Spherical as v, TOUCH as y, Vector2 as b, Vector3 as x } from "three";
// src/library/presets/aircraftPresets.js
var S = {
	first: {
		id: "first",
		name: "First Class",
		seatType: "suite",
		seatWidth: 68,
		seatHeight: 118,
		seatDepth: 76,
		rowSpacing: 155,
		legroom: "78 in (Lie-Flat Suite)",
		reclineAngle: 180,
		price: 3200,
		color: "#d4af37",
		features: [
			"Private sliding suite",
			"180° full-flat bed",
			"24\" 4K display",
			"Direct aisle access"
		]
	},
	business: {
		id: "business",
		name: "Business Class",
		seatType: "lie-flat",
		seatWidth: 56,
		seatHeight: 108,
		seatDepth: 66,
		rowSpacing: 122,
		legroom: "60 in (Lie-Flat)",
		reclineAngle: 175,
		price: 1450,
		color: "#0284c7",
		features: [
			"Lie-flat bed",
			"Direct aisle access",
			"18\" HD screen",
			"AC & USB-C power"
		]
	},
	"premium-economy": {
		id: "premium-economy",
		name: "Premium Economy",
		seatType: "recliner",
		seatWidth: 49,
		seatHeight: 98,
		seatDepth: 56,
		rowSpacing: 96,
		legroom: "38 in",
		reclineAngle: 128,
		price: 540,
		color: "#0d9488",
		features: [
			"Articulated legrest",
			"Deep recline",
			"13\" seatback screen",
			"Universal power"
		]
	},
	economy: {
		id: "economy",
		name: "Economy",
		seatType: "standard",
		seatWidth: 44,
		seatHeight: 90,
		seatDepth: 50,
		rowSpacing: 79,
		legroom: "31 in",
		reclineAngle: 112,
		price: 180,
		color: "#22c55e",
		features: [
			"Ergonomic headrest",
			"USB-C fast charge",
			"11\" touchscreen"
		]
	}
}, C = {
	"boeing-737-800": {
		id: "boeing-737-800",
		manufacturer: "Boeing",
		model: "737-800",
		category: "Narrowbody",
		dimensions: {
			fuselageLength: 3950,
			fuselageRadius: 188,
			cabinWidth: 354,
			cabinHeight: 220,
			wingSpan: 3580,
			wingSweep: 25,
			aisleCount: 1,
			aisleWidth: 48,
			seatGap: 4
		},
		cabinSections: [{
			id: "business",
			name: "Business Class",
			rows: 3,
			arrangement: [2, 2],
			seatLetters: [
				"A",
				"C",
				"D",
				"F"
			],
			seatWidth: 54,
			seatHeight: 102,
			rowSpacing: 102,
			legroom: "40 in",
			price: 580,
			seatType: "recliner"
		}, {
			id: "economy",
			name: "Economy",
			rows: 27,
			arrangement: [3, 3],
			seatLetters: [
				"A",
				"B",
				"C",
				"D",
				"E",
				"F"
			],
			seatWidth: 43,
			seatHeight: 88,
			rowSpacing: 77,
			legroom: "30 in",
			price: 120,
			seatType: "standard"
		}],
		windows: {
			spacing: 52,
			width: 26,
			height: 36,
			sillOffset: 42
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "FWD EXIT"
			},
			{
				row: 14,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				row: 15,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				afterRow: 30,
				side: "both",
				label: "AFT EXIT"
			}
		],
		galleys: [{
			position: "front",
			depth: 150,
			label: "Forward Galley"
		}, {
			position: "aft",
			depth: 170,
			label: "Aft Galley"
		}],
		lavatories: [{
			position: "front",
			side: "left",
			depth: 105,
			label: "FWD LAV"
		}, {
			position: "aft",
			side: "both",
			depth: 110,
			label: "AFT LAV"
		}],
		irregularRows: {
			4: {
				extraLegroom: !0,
				legroom: "35 in (Bulkhead)",
				priceMultiplier: 1.35
			},
			14: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "38 in (Exit Row)",
				priceMultiplier: 1.45
			},
			15: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "38 in (Exit Row)",
				priceMultiplier: 1.45
			},
			30: {
				missingSeats: ["A", "F"],
				note: "Aft fuselage taper"
			}
		}
	},
	"boeing-737-max-8": {
		id: "boeing-737-max-8",
		manufacturer: "Boeing",
		model: "737 MAX 8",
		category: "Narrowbody",
		dimensions: {
			fuselageLength: 3952,
			fuselageRadius: 190,
			cabinWidth: 356,
			cabinHeight: 222,
			wingSpan: 3590,
			wingSweep: 26,
			aisleCount: 1,
			aisleWidth: 50,
			seatGap: 4
		},
		cabinSections: [{
			id: "business",
			name: "Business Class",
			rows: 4,
			arrangement: [2, 2],
			seatLetters: [
				"A",
				"C",
				"D",
				"F"
			],
			seatWidth: 55,
			seatHeight: 104,
			rowSpacing: 106,
			legroom: "42 in",
			price: 640,
			seatType: "recliner"
		}, {
			id: "economy",
			name: "Economy",
			rows: 28,
			arrangement: [3, 3],
			seatLetters: [
				"A",
				"B",
				"C",
				"D",
				"E",
				"F"
			],
			seatWidth: 44,
			seatHeight: 89,
			rowSpacing: 78,
			legroom: "31 in",
			price: 135,
			seatType: "standard"
		}],
		windows: {
			spacing: 52,
			width: 27,
			height: 37,
			sillOffset: 42
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "FWD EXIT"
			},
			{
				row: 15,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				row: 16,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				afterRow: 32,
				side: "both",
				label: "AFT EXIT"
			}
		],
		galleys: [{
			position: "front",
			depth: 155,
			label: "Sky Interior Galley"
		}, {
			position: "aft",
			depth: 175,
			label: "Aft Galley"
		}],
		lavatories: [{
			position: "front",
			side: "left",
			depth: 105,
			label: "FWD LAV"
		}, {
			position: "aft",
			side: "both",
			depth: 110,
			label: "AFT LAV"
		}],
		irregularRows: {
			5: {
				extraLegroom: !0,
				legroom: "35 in (Bulkhead)",
				priceMultiplier: 1.35
			},
			15: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "38 in (Exit Row)",
				priceMultiplier: 1.45
			},
			16: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "38 in (Exit Row)",
				priceMultiplier: 1.45
			}
		}
	},
	"boeing-777-300er": {
		id: "boeing-777-300er",
		manufacturer: "Boeing",
		model: "777-300ER",
		category: "Widebody",
		dimensions: {
			fuselageLength: 7390,
			fuselageRadius: 310,
			cabinWidth: 586,
			cabinHeight: 256,
			wingSpan: 6480,
			wingSweep: 31.6,
			aisleCount: 2,
			aisleWidth: 54,
			seatGap: 5
		},
		cabinSections: [
			{
				id: "first",
				name: "First Class Suites",
				rows: 2,
				arrangement: [
					1,
					2,
					1
				],
				seatLetters: [
					"A",
					"E",
					"F",
					"K"
				],
				seatWidth: 70,
				seatHeight: 120,
				rowSpacing: 165,
				legroom: "80 in (Private Suite)",
				price: 4200,
				seatType: "suite"
			},
			{
				id: "business",
				name: "Business Class",
				rows: 7,
				arrangement: [
					1,
					2,
					1
				],
				seatLetters: [
					"A",
					"D",
					"G",
					"K"
				],
				seatWidth: 58,
				seatHeight: 110,
				rowSpacing: 126,
				legroom: "62 in (Lie-Flat)",
				price: 1850,
				seatType: "lie-flat"
			},
			{
				id: "premium-economy",
				name: "Premium Economy",
				rows: 4,
				arrangement: [
					2,
					4,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"F",
					"G",
					"J",
					"K"
				],
				seatWidth: 49,
				seatHeight: 98,
				rowSpacing: 97,
				legroom: "38 in",
				price: 620,
				seatType: "recliner"
			},
			{
				id: "economy",
				name: "Economy",
				rows: 24,
				arrangement: [
					3,
					4,
					3
				],
				seatLetters: [
					"A",
					"B",
					"C",
					"D",
					"E",
					"F",
					"G",
					"H",
					"J",
					"K"
				],
				seatWidth: 43,
				seatHeight: 90,
				rowSpacing: 80,
				legroom: "32 in",
				price: 210,
				seatType: "standard"
			}
		],
		windows: {
			spacing: 54,
			width: 28,
			height: 39,
			sillOffset: 44
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "DOOR 1"
			},
			{
				afterRow: 9,
				side: "both",
				label: "DOOR 2"
			},
			{
				row: 24,
				side: "both",
				label: "DOOR 3 EXIT"
			},
			{
				afterRow: 37,
				side: "both",
				label: "DOOR 4"
			}
		],
		galleys: [
			{
				position: "front",
				depth: 185,
				label: "First Galley"
			},
			{
				afterSection: "business",
				depth: 160,
				label: "Mid Galley"
			},
			{
				position: "aft",
				depth: 200,
				label: "Aft Galley"
			}
		],
		lavatories: [
			{
				position: "front",
				side: "both",
				depth: 115,
				label: "FWD LAV"
			},
			{
				afterSection: "business",
				side: "both",
				depth: 110,
				label: "MID LAV"
			},
			{
				position: "aft",
				side: "both",
				depth: 120,
				label: "AFT LAV"
			}
		],
		irregularRows: {
			14: {
				extraLegroom: !0,
				legroom: "37 in (Bulkhead)",
				priceMultiplier: 1.35
			},
			24: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "42 in (Exit Row)",
				priceMultiplier: 1.5
			},
			36: {
				arrangement: [
					2,
					4,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"F",
					"G",
					"J",
					"K"
				],
				note: "Fuselage taper"
			},
			37: {
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"G",
					"J",
					"K"
				],
				note: "Fuselage taper"
			}
		}
	},
	"boeing-787": {
		id: "boeing-787",
		manufacturer: "Boeing",
		model: "787-9 Dreamliner",
		category: "Widebody",
		dimensions: {
			fuselageLength: 6280,
			fuselageRadius: 290,
			cabinWidth: 549,
			cabinHeight: 248,
			wingSpan: 6012,
			wingSweep: 32.2,
			aisleCount: 2,
			aisleWidth: 52,
			seatGap: 5
		},
		cabinSections: [
			{
				id: "business",
				name: "Business Class",
				rows: 6,
				arrangement: [
					1,
					2,
					1
				],
				seatLetters: [
					"A",
					"D",
					"G",
					"K"
				],
				seatWidth: 57,
				seatHeight: 110,
				rowSpacing: 124,
				legroom: "61 in (Lie-Flat)",
				price: 1650,
				seatType: "lie-flat"
			},
			{
				id: "premium-economy",
				name: "Premium Economy",
				rows: 4,
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"G",
					"J",
					"K"
				],
				seatWidth: 49,
				seatHeight: 98,
				rowSpacing: 96,
				legroom: "38 in",
				price: 560,
				seatType: "recliner"
			},
			{
				id: "economy",
				name: "Economy",
				rows: 22,
				arrangement: [
					3,
					3,
					3
				],
				seatLetters: [
					"A",
					"B",
					"C",
					"D",
					"E",
					"G",
					"H",
					"J",
					"K"
				],
				seatWidth: 44,
				seatHeight: 90,
				rowSpacing: 80,
				legroom: "32 in",
				price: 220,
				seatType: "standard"
			}
		],
		windows: {
			spacing: 56,
			width: 30,
			height: 47,
			sillOffset: 40
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "DOOR 1"
			},
			{
				afterRow: 6,
				side: "both",
				label: "DOOR 2"
			},
			{
				row: 20,
				side: "both",
				label: "DOOR 3 EXIT"
			},
			{
				afterRow: 32,
				side: "both",
				label: "DOOR 4"
			}
		],
		galleys: [
			{
				position: "front",
				depth: 175,
				label: "Forward Galley"
			},
			{
				afterSection: "business",
				depth: 150,
				label: "Mid Bar & Galley"
			},
			{
				position: "aft",
				depth: 190,
				label: "Aft Galley"
			}
		],
		lavatories: [
			{
				position: "front",
				side: "both",
				depth: 110,
				label: "FWD LAV"
			},
			{
				afterSection: "business",
				side: "both",
				depth: 110,
				label: "MID LAV"
			},
			{
				position: "aft",
				side: "both",
				depth: 115,
				label: "AFT LAV"
			}
		],
		irregularRows: {
			11: {
				extraLegroom: !0,
				legroom: "36 in (Bulkhead)",
				priceMultiplier: 1.35
			},
			20: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "41 in (Exit Row)",
				priceMultiplier: 1.45
			},
			31: {
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"G",
					"J",
					"K"
				],
				note: "Aft taper"
			},
			32: {
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"G",
					"J",
					"K"
				],
				note: "Aft taper"
			}
		}
	},
	"airbus-a320": {
		id: "airbus-a320",
		manufacturer: "Airbus",
		model: "A320neo",
		category: "Narrowbody",
		dimensions: {
			fuselageLength: 3757,
			fuselageRadius: 198,
			cabinWidth: 370,
			cabinHeight: 224,
			wingSpan: 3580,
			wingSweep: 25,
			aisleCount: 1,
			aisleWidth: 52,
			seatGap: 4
		},
		cabinSections: [{
			id: "business",
			name: "Business Class",
			rows: 3,
			arrangement: [2, 2],
			seatLetters: [
				"A",
				"C",
				"D",
				"F"
			],
			seatWidth: 54,
			seatHeight: 102,
			rowSpacing: 100,
			legroom: "39 in",
			price: 520,
			seatType: "recliner"
		}, {
			id: "economy",
			name: "Economy",
			rows: 25,
			arrangement: [3, 3],
			seatLetters: [
				"A",
				"B",
				"C",
				"D",
				"E",
				"F"
			],
			seatWidth: 45,
			seatHeight: 89,
			rowSpacing: 77,
			legroom: "30 in",
			price: 115,
			seatType: "standard"
		}],
		windows: {
			spacing: 52,
			width: 26,
			height: 36,
			sillOffset: 42
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "FWD EXIT"
			},
			{
				row: 12,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				row: 13,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				afterRow: 28,
				side: "both",
				label: "AFT EXIT"
			}
		],
		galleys: [{
			position: "front",
			depth: 145,
			label: "Forward Galley"
		}, {
			position: "aft",
			depth: 160,
			label: "Space-Flex Aft Galley"
		}],
		lavatories: [{
			position: "front",
			side: "left",
			depth: 105,
			label: "FWD LAV"
		}, {
			position: "aft",
			side: "both",
			depth: 105,
			label: "AFT LAV"
		}],
		irregularRows: {
			4: {
				extraLegroom: !0,
				legroom: "34 in (Front Row)",
				priceMultiplier: 1.3
			},
			12: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "38 in (Exit Row)",
				priceMultiplier: 1.45
			},
			13: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "38 in (Exit Row)",
				priceMultiplier: 1.45
			}
		}
	},
	"airbus-a321": {
		id: "airbus-a321",
		manufacturer: "Airbus",
		model: "A321LR",
		category: "Narrowbody",
		dimensions: {
			fuselageLength: 4451,
			fuselageRadius: 198,
			cabinWidth: 370,
			cabinHeight: 224,
			wingSpan: 3580,
			wingSweep: 25,
			aisleCount: 1,
			aisleWidth: 52,
			seatGap: 4
		},
		cabinSections: [{
			id: "business",
			name: "Business Mint Suites",
			rows: 5,
			arrangement: [1, 1],
			seatLetters: ["A", "F"],
			seatWidth: 58,
			seatHeight: 112,
			rowSpacing: 120,
			legroom: "60 in (Lie-Flat Suite)",
			price: 1390,
			seatType: "lie-flat"
		}, {
			id: "economy",
			name: "Economy",
			rows: 29,
			arrangement: [3, 3],
			seatLetters: [
				"A",
				"B",
				"C",
				"D",
				"E",
				"F"
			],
			seatWidth: 45,
			seatHeight: 89,
			rowSpacing: 79,
			legroom: "31 in",
			price: 155,
			seatType: "standard"
		}],
		windows: {
			spacing: 52,
			width: 26,
			height: 36,
			sillOffset: 42
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "DOOR 1"
			},
			{
				row: 16,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				row: 17,
				side: "both",
				label: "OVERWING EXIT"
			},
			{
				afterRow: 34,
				side: "both",
				label: "DOOR 4"
			}
		],
		galleys: [{
			position: "front",
			depth: 155,
			label: "Forward Galley"
		}, {
			position: "aft",
			depth: 170,
			label: "Aft Galley"
		}],
		lavatories: [{
			position: "front",
			side: "left",
			depth: 105,
			label: "FWD LAV"
		}, {
			position: "aft",
			side: "both",
			depth: 110,
			label: "AFT LAV"
		}],
		irregularRows: {
			6: {
				extraLegroom: !0,
				legroom: "36 in (Even More Space)",
				priceMultiplier: 1.35
			},
			16: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "40 in (Exit Row)",
				priceMultiplier: 1.45
			},
			17: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "40 in (Exit Row)",
				priceMultiplier: 1.45
			}
		}
	},
	"airbus-a330": {
		id: "airbus-a330",
		manufacturer: "Airbus",
		model: "A330-900neo",
		category: "Widebody",
		dimensions: {
			fuselageLength: 6366,
			fuselageRadius: 282,
			cabinWidth: 528,
			cabinHeight: 242,
			wingSpan: 6400,
			wingSweep: 30,
			aisleCount: 2,
			aisleWidth: 50,
			seatGap: 5
		},
		cabinSections: [
			{
				id: "business",
				name: "Business Class",
				rows: 6,
				arrangement: [
					1,
					2,
					1
				],
				seatLetters: [
					"A",
					"D",
					"G",
					"K"
				],
				seatWidth: 56,
				seatHeight: 110,
				rowSpacing: 122,
				legroom: "60 in (Lie-Flat)",
				price: 1550,
				seatType: "lie-flat"
			},
			{
				id: "premium-economy",
				name: "Premium Economy",
				rows: 4,
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"C",
					"D",
					"E",
					"G",
					"H",
					"K"
				],
				seatWidth: 48,
				seatHeight: 97,
				rowSpacing: 95,
				legroom: "38 in",
				price: 530,
				seatType: "recliner"
			},
			{
				id: "economy",
				name: "Economy",
				rows: 23,
				arrangement: [
					2,
					4,
					2
				],
				seatLetters: [
					"A",
					"C",
					"D",
					"E",
					"F",
					"G",
					"H",
					"K"
				],
				seatWidth: 45,
				seatHeight: 90,
				rowSpacing: 80,
				legroom: "32 in",
				price: 195,
				seatType: "standard"
			}
		],
		windows: {
			spacing: 53,
			width: 27,
			height: 38,
			sillOffset: 42
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "DOOR 1"
			},
			{
				afterRow: 6,
				side: "both",
				label: "DOOR 2"
			},
			{
				row: 21,
				side: "both",
				label: "DOOR 3 EXIT"
			},
			{
				afterRow: 33,
				side: "both",
				label: "DOOR 4"
			}
		],
		galleys: [
			{
				position: "front",
				depth: 170,
				label: "Forward Galley"
			},
			{
				afterSection: "business",
				depth: 145,
				label: "Mid Galley"
			},
			{
				position: "aft",
				depth: 185,
				label: "Aft Galley"
			}
		],
		lavatories: [
			{
				position: "front",
				side: "both",
				depth: 110,
				label: "FWD LAV"
			},
			{
				afterSection: "business",
				side: "both",
				depth: 105,
				label: "MID LAV"
			},
			{
				position: "aft",
				side: "both",
				depth: 115,
				label: "AFT LAV"
			}
		],
		irregularRows: {
			11: {
				extraLegroom: !0,
				legroom: "36 in (Bulkhead)",
				priceMultiplier: 1.3
			},
			21: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "41 in (Exit Row)",
				priceMultiplier: 1.45
			},
			33: {
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"C",
					"D",
					"E",
					"G",
					"H",
					"K"
				],
				note: "Aft taper"
			}
		}
	},
	"airbus-a350": {
		id: "airbus-a350",
		manufacturer: "Airbus",
		model: "A350-900",
		category: "Widebody",
		dimensions: {
			fuselageLength: 6680,
			fuselageRadius: 298,
			cabinWidth: 561,
			cabinHeight: 248,
			wingSpan: 6475,
			wingSweep: 31.9,
			aisleCount: 2,
			aisleWidth: 52,
			seatGap: 5
		},
		cabinSections: [
			{
				id: "business",
				name: "Business Suites",
				rows: 7,
				arrangement: [
					1,
					2,
					1
				],
				seatLetters: [
					"A",
					"D",
					"G",
					"K"
				],
				seatWidth: 58,
				seatHeight: 112,
				rowSpacing: 126,
				legroom: "64 in (Private Suite)",
				price: 1920,
				seatType: "lie-flat"
			},
			{
				id: "premium-economy",
				name: "Premium Economy",
				rows: 4,
				arrangement: [
					2,
					4,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"F",
					"G",
					"J",
					"K"
				],
				seatWidth: 48,
				seatHeight: 98,
				rowSpacing: 97,
				legroom: "38 in",
				price: 590,
				seatType: "recliner"
			},
			{
				id: "economy",
				name: "Economy",
				rows: 24,
				arrangement: [
					3,
					3,
					3
				],
				seatLetters: [
					"A",
					"B",
					"C",
					"D",
					"E",
					"G",
					"H",
					"J",
					"K"
				],
				seatWidth: 45,
				seatHeight: 90,
				rowSpacing: 81,
				legroom: "32 in",
				price: 230,
				seatType: "standard"
			}
		],
		windows: {
			spacing: 54,
			width: 28,
			height: 41,
			sillOffset: 42
		},
		exits: [
			{
				afterRow: 0,
				side: "both",
				label: "DOOR 1"
			},
			{
				afterRow: 7,
				side: "both",
				label: "DOOR 2"
			},
			{
				row: 23,
				side: "both",
				label: "DOOR 3 EXIT"
			},
			{
				afterRow: 35,
				side: "both",
				label: "DOOR 4"
			}
		],
		galleys: [
			{
				position: "front",
				depth: 180,
				label: "Forward Galley"
			},
			{
				afterSection: "business",
				depth: 155,
				label: "Mid Lounge & Galley"
			},
			{
				position: "aft",
				depth: 195,
				label: "Aft Galley"
			}
		],
		lavatories: [
			{
				position: "front",
				side: "both",
				depth: 110,
				label: "FWD LAV"
			},
			{
				afterSection: "business",
				side: "both",
				depth: 110,
				label: "MID LAV"
			},
			{
				position: "aft",
				side: "both",
				depth: 115,
				label: "AFT LAV"
			}
		],
		irregularRows: {
			12: {
				extraLegroom: !0,
				legroom: "37 in (Bulkhead)",
				priceMultiplier: 1.35
			},
			23: {
				exitRow: !0,
				extraLegroom: !0,
				legroom: "42 in (Exit Row)",
				priceMultiplier: 1.5
			},
			34: {
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"G",
					"J",
					"K"
				],
				note: "Aft taper"
			},
			35: {
				arrangement: [
					2,
					3,
					2
				],
				seatLetters: [
					"A",
					"B",
					"D",
					"E",
					"G",
					"J",
					"K"
				],
				note: "Aft taper"
			}
		}
	}
};
function w() {
	return Object.values(C).map((e) => ({
		id: e.id,
		manufacturer: e.manufacturer,
		model: e.model,
		category: e.category,
		totalRows: e.cabinSections.reduce((e, t) => e + t.rows, 0),
		sections: e.cabinSections.map((e) => `${e.name} (${e.arrangement.join("-")})`)
	}));
}
// src/library/utils/merge.js
function T(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function E(e, ...t) {
	let n = T(e) ? { ...e } : {};
	for (let e of t) if (T(e)) for (let t of Object.keys(e)) {
		let r = e[t];
		r !== void 0 && (n[t] = T(r) && T(n[t]) ? E(n[t], r) : Array.isArray(r) ? r.map((e) => T(e) ? E({}, e) : e) : r);
	}
	return n;
}
function D(e, t = "USD", n = "en-US") {
	let r = Number.isFinite(Number(e)) ? Number(e) : 0;
	try {
		return new Intl.NumberFormat(n, {
			style: "currency",
			currency: t,
			minimumFractionDigits: r % 1 == 0 ? 0 : 2,
			maximumFractionDigits: 2
		}).format(r);
	} catch {
		return `$${r.toFixed(r % 1 == 0 ? 0 : 2)}`;
	}
}
function O(e) {
	return e ? typeof e == "string" ? document.querySelector(e) : e instanceof HTMLElement ? e : null : null;
}
function k(e) {
	return e == null ? "" : String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function A(e) {
	let t = [
		"A",
		"B",
		"C",
		"D",
		"E",
		"F",
		"G",
		"H",
		"J",
		"K",
		"L",
		"M"
	], n = [];
	for (let r = 0; r < e; r++) n.push(t[r] || String.fromCharCode(65 + r));
	return n;
}
function j() {
	return typeof window > "u" || !window.matchMedia ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
// src/library/aircraft/AircraftConfigManager.js
var M = .01, N = class {
	constructor(e = {}) {
		this.config = e, this.layout = null;
	}
	buildLayout(e = this.config) {
		this.config = e;
		let t = e.aircraft || {}, n = t.preset || "boeing-787", r = C[n] || C["boeing-787"], i = t.customConfiguration ? E(r, t.customConfiguration) : E({}, r), a = Array.isArray(e.cabinClasses) && e.cabinClasses.length > 0 ? e.cabinClasses : i.cabinSections, o = {
			fuselageLength: i.dimensions?.fuselageLength || 5e3,
			fuselageRadius: i.dimensions?.fuselageRadius || 260,
			cabinWidth: i.dimensions?.cabinWidth || 480,
			cabinHeight: i.dimensions?.cabinHeight || 240,
			wingSpan: i.dimensions?.wingSpan || 5200,
			wingSweep: i.dimensions?.wingSweep ?? 28,
			aisleWidth: i.dimensions?.aisleWidth || 50,
			seatGap: i.dimensions?.seatGap ?? 4
		}, s = /* @__PURE__ */ new Map();
		if (Array.isArray(e.seats)) for (let t of e.seats) {
			if (!t) continue;
			let e = t.id || (t.row != null && t.column ? `${t.row}${t.column}` : null);
			e && s.set(String(e).toUpperCase(), t);
		}
		let c = i.irregularRows || {}, l = [], u = [], d = [], f = [], p = [], m = 0, h = (i.galleys || []).filter((e) => e.position === "front"), g = h.reduce((e, t) => Math.max(e, t.depth || 150), 140);
		p.push({
			type: "galley",
			label: h[0]?.label || "Forward Galley",
			zStartCm: m,
			zEndCm: m + g,
			side: "full"
		}), m += g + 35;
		let _ = 1, v = o.cabinWidth;
		a.forEach((e, t) => {
			let n = S[e.id] || S.economy, r = Array.isArray(e.arrangement) && e.arrangement.length > 0 ? e.arrangement : [3, 3], a = r.reduce((e, t) => e + t, 0), h = Array.isArray(e.seatLetters) && e.seatLetters.length >= a ? e.seatLetters : A(a), g = {
				id: e.id || `class-${t + 1}`,
				name: e.name || n.name,
				seatType: e.seatType || n.seatType || "standard",
				rows: Number(e.rows) || 10,
				startRow: e.startRow || _,
				endRow: 0,
				arrangement: r,
				seatLetters: h,
				seatWidth: Number(e.seatWidth) || n.seatWidth,
				seatHeight: Number(e.seatHeight) || n.seatHeight,
				seatDepth: Number(e.seatDepth) || n.seatDepth || 54,
				rowSpacing: Number(e.rowSpacing) || n.rowSpacing,
				horizontalSpacing: Number(e.horizontalSpacing ?? o.seatGap),
				aisleWidth: Number(e.aisleWidth ?? o.aisleWidth),
				legroom: e.legroom || n.legroom,
				reclineAngle: Number(e.reclineAngle ?? n.reclineAngle),
				price: Number(e.price ?? n.price),
				color: e.color || n.color,
				features: Array.isArray(e.features) ? e.features : n.features,
				orientation: e.orientation ?? 0,
				zStartCm: m,
				zEndCm: m
			};
			if (g.endRow = g.startRow + g.rows - 1, t > 0) {
				let e = l[t - 1]?.id, n = (i.galleys || []).find((t) => t.afterSection === e);
				if (n) {
					let e = n.depth || 140;
					p.push({
						type: "galley",
						label: n.label || "Mid Galley",
						zStartCm: m,
						zEndCm: m + e,
						side: "full"
					}), m += e + 35;
				}
				f.push({
					zCm: m - 18,
					sectionId: g.id,
					sectionName: g.name,
					afterRow: _ - 1
				}), g.zStartCm = m;
			}
			for (let e = 0; e < g.rows; e++) {
				let t = g.startRow + e, n = c[t] || {}, r = Array.isArray(n.arrangement) ? n.arrangement : g.arrangement, i = r.reduce((e, t) => e + t, 0), a = Array.isArray(n.seatLetters) ? n.seatLetters : g.seatLetters.length >= i ? g.seatLetters : A(i), l = n.rowSpacing ? Number(n.rowSpacing) : n.extraLegroom ? g.rowSpacing + 22 : g.rowSpacing;
				m += e === 0 ? g.seatDepth * .6 : l;
				let f = Number(n.seatWidth || g.seatWidth), p = g.horizontalSpacing, h = Math.max(0, r.length - 1), y = i * f + Math.max(0, i - r.length) * p, b = o.cabinWidth - 26 - y, x = h > 0 ? Math.max(34, Math.min(g.aisleWidth, b / h)) : 0, S = y + h * x;
				S + 30 > v && (v = S + 30);
				let C = -S / 2, w = 0, T = new Set((n.missingSeats || []).map((e) => String(e).toUpperCase()));
				r.forEach((i, o) => {
					for (let e = 0; e < i; e++) {
						let c = a[w] || A(w + 1)[w], l = `${t}${c}`, d = C + f / 2;
						if (!T.has(String(c).toUpperCase())) {
							let a = o === 0 && e === 0, p = o === r.length - 1 && e === i - 1, h = o > 0 && e === 0 || o < r.length - 1 && e === i - 1, _ = a || p ? "window" : h ? "aisle" : "middle", v = s.get(l.toUpperCase()) || {}, y = v.status ? String(v.status).toLowerCase() : n.exitRow ? "exit-row" : n.extraLegroom ? "extra-legroom" : "available", b = n.priceMultiplier || 1, x = v.price === void 0 ? Math.round(g.price * b) : Number(v.price), S = [...g.features];
							n.extraLegroom && !S.includes("Extra legroom") && S.unshift("Extra legroom"), n.exitRow && !S.includes("Emergency exit row") && S.unshift("Emergency exit row"), u.push({
								id: l,
								row: t,
								column: c,
								class: v.class || g.id,
								className: g.name,
								seatType: v.seatType || g.seatType,
								status: y,
								price: x,
								position: v.position || _,
								side: d < 0 ? "left" : "right",
								legroom: v.legroom || n.legroom || g.legroom,
								reclineAngle: v.reclineAngle ?? g.reclineAngle,
								isExitRow: !!(n.exitRow || v.isExitRow),
								isExtraLegroom: !!(n.extraLegroom || v.isExtraLegroom),
								features: Array.isArray(v.features) ? v.features : S,
								metadata: v.metadata || {},
								_xCm: d,
								_zCm: m,
								widthM: (Number(v.seatWidth) || f) * M,
								heightM: (Number(v.seatHeight) || g.seatHeight) * M,
								depthM: (Number(v.seatDepth) || g.seatDepth) * M,
								orientation: v.orientation ?? g.orientation,
								sectionColor: g.color
							});
						}
						C += f + (e < i - 1 ? p : 0), w++;
					}
					if (o < r.length - 1) {
						let t = C + x / 2;
						e === 0 && d.push({
							sectionId: g.id,
							xM: t * M,
							widthM: x * M,
							zStartCm: g.zStartCm
						}), C += x;
					}
				}), _ = t + 1;
			}
			g.zEndCm = m + g.seatDepth * .85, m = g.zEndCm + 28, l.push(g);
		});
		let y = (i.galleys || []).filter((e) => e.position === "aft"), b = y.reduce((e, t) => Math.max(e, t.depth || 160), 150);
		p.push({
			type: "galley",
			label: y[0]?.label || "Aft Galley",
			zStartCm: m,
			zEndCm: m + b,
			side: "full"
		}), m += b;
		let x = m, w = x / 2;
		for (let e of u) e.x = e._xCm * M, e.y = 0, e.z = (e._zCm - w) * M, delete e._xCm, delete e._zCm;
		for (let e of l) e.zStart = (e.zStartCm - w) * M, e.zEnd = (e.zEndCm - w) * M, e.zCenter = (e.zStart + e.zEnd) / 2;
		for (let e of f) e.z = (e.zCm - w) * M;
		for (let e of p) e.zStart = (e.zStartCm - w) * M, e.zEnd = (e.zEndCm - w) * M, e.zCenter = (e.zStart + e.zEnd) / 2;
		let T = (i.exits || []).map((e) => {
			let t = 0;
			if (e.row != null) {
				let n = u.find((t) => t.row === e.row);
				t = n ? n.z - .35 : 0;
			} else if (e.afterRow === 0) t = -w * M + 1.1;
			else if (e.afterRow != null) {
				let n = u.find((t) => t.row === e.afterRow);
				t = n ? n.z + .65 : w * M - 1.1;
			}
			return {
				...e,
				z: t
			};
		}), D = Math.max(o.cabinWidth, v), O = Math.max(o.fuselageRadius, D * .54) * M, k = x * M, j = Math.max(o.fuselageLength * M, k + 12), N = d.filter((e) => e.sectionId === l[l.length - 1]?.id), P = N.length > 0 ? N.map((e) => e.xM) : [0];
		return this.layout = {
			aircraft: {
				id: i.id || n,
				manufacturer: i.manufacturer || "Custom",
				model: i.model || "Aircraft",
				category: i.category || (P.length > 1 ? "Widebody" : "Narrowbody")
			},
			dimensions: {
				cabinWidthM: D * M,
				cabinHeightM: o.cabinHeight * M,
				cabinLengthM: k,
				fuselageLengthM: j,
				fuselageRadiusM: O,
				wingSpanM: Math.max(o.wingSpan * M, j * .92),
				wingSweepDeg: o.wingSweep,
				floorY: -O * .28
			},
			windows: {
				spacingM: (i.windows?.spacing || 54) * M,
				widthM: (i.windows?.width || 27) * M,
				heightM: (i.windows?.height || 38) * M,
				sillOffsetM: (i.windows?.sillOffset || 42) * M
			},
			sections: l,
			seats: u,
			aisleXPositions: P,
			bulkheads: f,
			serviceZones: p,
			exits: T
		}, this.layout;
	}
};
// src/library/utils/textures.js
function P() {
	let t = document.createElement("canvas");
	t.width = 256, t.height = 256;
	let n = t.getContext("2d");
	n.clearRect(0, 0, 256, 256);
	for (let e of [
		{
			x: 128,
			y: 128,
			r: 112,
			a: .72
		},
		{
			x: 96,
			y: 118,
			r: 78,
			a: .55
		},
		{
			x: 162,
			y: 120,
			r: 74,
			a: .52
		},
		{
			x: 128,
			y: 95,
			r: 70,
			a: .58
		},
		{
			x: 112,
			y: 148,
			r: 66,
			a: .42
		}
	]) {
		let t = n.createRadialGradient(e.x, e.y, e.r * .1, e.x, e.y, e.r);
		t.addColorStop(0, `rgba(255, 255, 255, ${e.a})`), t.addColorStop(.55, `rgba(246, 250, 255, ${e.a * .45})`), t.addColorStop(1, "rgba(235, 244, 255, 0)"), n.fillStyle = t, n.beginPath(), n.arc(e.x, e.y, e.r, 0, Math.PI * 2), n.fill();
	}
	let r = new e.CanvasTexture(t);
	return r.colorSpace = e.SRGBColorSpace, r.needsUpdate = !0, r;
}
function F(t = "#1e293b", n = "#293548", r = 4) {
	let i = document.createElement("canvas");
	i.width = 256, i.height = 256;
	let a = i.getContext("2d");
	a.fillStyle = t, a.fillRect(0, 0, 256, 256), a.fillStyle = n;
	for (let e = 0; e < 256; e += 8) a.fillRect(0, e, 256, 2);
	a.fillStyle = "rgba(255, 255, 255, 0.035)";
	for (let e = 0; e < 256; e += 6) a.fillRect(e, 0, 1, 256);
	for (let e = 0; e < 600; e++) {
		let t = e * 73 % 256, n = e * 137 % 256;
		a.fillStyle = e % 2 == 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.08)", a.fillRect(t, n, 2, 2);
	}
	let o = new e.CanvasTexture(i);
	return o.colorSpace = e.SRGBColorSpace, o.wrapS = e.RepeatWrapping, o.wrapT = e.RepeatWrapping, o.repeat.set(4, 24), o.anisotropy = r, o.needsUpdate = !0, o;
}
function I(t = 4) {
	let n = document.createElement("canvas");
	n.width = 256, n.height = 96;
	let r = n.getContext("2d");
	r.fillStyle = "#064e3b", r.fillRect(0, 0, 256, 96), r.strokeStyle = "#34d399", r.lineWidth = 6, r.strokeRect(4, 4, 248, 88), r.fillStyle = "#ecfdf5", r.font = "bold 46px \"Plus Jakarta Sans\", system-ui, sans-serif", r.textAlign = "center", r.textBaseline = "middle", r.fillText("EXIT", 128, 50);
	let i = new e.CanvasTexture(n);
	return i.colorSpace = e.SRGBColorSpace, i.anisotropy = t, i.needsUpdate = !0, i;
}
function L(t, n = "#38bdf8", r = 4) {
	let i = document.createElement("canvas");
	i.width = 512, i.height = 128;
	let a = i.getContext("2d");
	a.fillStyle = "#0f172a", a.fillRect(0, 0, 512, 128), a.fillStyle = n, a.fillRect(28, 34, 6, 60), a.fillStyle = "#f8fafc", a.font = "600 34px \"Plus Jakarta Sans\", system-ui, sans-serif", a.textAlign = "left", a.textBaseline = "middle", a.fillText(String(t || "").toUpperCase().slice(0, 24), 52, 66);
	let o = new e.CanvasTexture(i);
	return o.colorSpace = e.SRGBColorSpace, o.anisotropy = r, o.needsUpdate = !0, o;
}
function R(t, n = 4) {
	let r = document.createElement("canvas");
	r.width = 128, r.height = 128;
	let i = r.getContext("2d");
	i.fillStyle = "#0f172a", i.fillRect(0, 0, 128, 128), i.strokeStyle = "rgba(148, 163, 184, 0.4)", i.lineWidth = 4, i.strokeRect(6, 6, 116, 116), i.fillStyle = "#f1f5f9", i.font = "700 58px \"IBM Plex Mono\", monospace", i.textAlign = "center", i.textBaseline = "middle", i.fillText(String(t), 64, 66);
	let a = new e.CanvasTexture(r);
	return a.colorSpace = e.SRGBColorSpace, a.anisotropy = n, a.needsUpdate = !0, a;
}
// src/library/utils/dispose.js
function z(e) {
	if (e) {
		for (let t of [
			"map",
			"normalMap",
			"roughnessMap",
			"metalnessMap",
			"aoMap",
			"emissiveMap",
			"displacementMap",
			"alphaMap",
			"envMap",
			"lightMap",
			"bumpMap",
			"specularMap",
			"clearcoatMap",
			"clearcoatNormalMap",
			"clearcoatRoughnessMap",
			"transmissionMap",
			"thicknessMap",
			"sheenColorMap",
			"sheenRoughnessMap"
		]) e[t] && typeof e[t].dispose == "function" && e[t].dispose();
		typeof e.dispose == "function" && e.dispose();
	}
}
function ee(e) {
	e && e.traverse((t) => {
		t.geometry && typeof t.geometry.dispose == "function" && t.geometry.dispose(), t.material && (Array.isArray(t.material) ? t.material.forEach(z) : z(t.material)), t.dispose && typeof t.dispose == "function" && t !== e && t.isInstancedMesh && t.dispose();
	});
}
// src/library/cabin/CabinBuilder.js
var B = new e.Object3D(), te = class {
	constructor(t, n = 4) {
		this.scene = t, this.maxAnisotropy = n, this.root = new e.Group(), this.root.name = "AircraftRoot", this.exteriorCrownGroup = new e.Group(), this.interiorCeilingGroup = new e.Group(), this.roofMaterials = [], this.ceilingMaterials = [], this.currentViewMode = "overview", this.targetRoofOpacity = 0, this.currentRoofOpacity = 0;
	}
	build(t, n = {}) {
		this.dispose(), this.root = new e.Group(), this.root.name = "AircraftRoot", this.exteriorCrownGroup = new e.Group(), this.interiorCeilingGroup = new e.Group(), this.roofMaterials = [], this.ceilingMaterials = [];
		let { dimensions: r, windows: i, sections: a, aisleXPositions: o, bulkheads: s, serviceZones: c, exits: l, seats: u } = t, { cabinWidthM: d, cabinHeightM: f, cabinLengthM: p, fuselageLengthM: m, fuselageRadiusM: h, wingSpanM: g, wingSweepDeg: _, floorY: v } = r, y = n.accentColor || "#0284c7", b = n.theme !== "light", x = new e.MeshPhysicalMaterial({
			color: "#f1f5f9",
			roughness: .24,
			metalness: .18,
			clearcoat: .65,
			clearcoatRoughness: .18
		}), S = new e.MeshPhysicalMaterial({
			color: y,
			roughness: .3,
			metalness: .25,
			clearcoat: .5
		}), C = new e.MeshPhysicalMaterial({
			color: "#0f172a",
			roughness: .08,
			metalness: .35,
			clearcoat: 1
		}), w = new e.MeshStandardMaterial({
			color: "#cbd5e1",
			roughness: .35,
			metalness: .45
		}), T = new e.MeshStandardMaterial({
			color: "#e2e8f0",
			roughness: .16,
			metalness: .92
		}), E = new e.MeshStandardMaterial({
			color: "#1e293b",
			roughness: .45,
			metalness: .65
		}), D = new e.MeshStandardMaterial({
			color: b ? "#d8dee9" : "#eef2f6",
			roughness: .68,
			metalness: .05
		}), O = new e.MeshStandardMaterial({
			color: b ? "#334155" : "#94a3b8",
			roughness: .48,
			metalness: .22
		}), k = new e.MeshStandardMaterial({
			color: "#e2e8f0",
			roughness: .42,
			metalness: .12
		}), A = new e.MeshPhysicalMaterial({
			color: "#bae6fd",
			roughness: .05,
			metalness: 0,
			transparent: !0,
			opacity: .14,
			depthWrite: !1,
			side: e.DoubleSide
		}), j = p / 2 + 1;
		this._buildNoseAndTail(h, j, m, x, S, C, E);
		let M = j * 2, N = new e.CylinderGeometry(h, h, M, 36, 1, !0, Math.PI * .52, Math.PI * .96);
		N.rotateX(Math.PI / 2);
		let P = new e.Mesh(N, x);
		P.position.set(0, 0, 0), P.receiveShadow = !0, this.root.add(P);
		let F = new e.CylinderGeometry(h + .02, h + .02, M, 36, 1, !0, -Math.PI * .48, Math.PI * .96);
		F.rotateX(Math.PI / 2);
		let I = x.clone();
		I.transparent = !0, I.opacity = 1, I.side = e.DoubleSide, this.roofMaterials.push(I);
		let L = new e.Mesh(F, I);
		this.exteriorCrownGroup.add(L);
		let R = new e.BoxGeometry(.05, .18, M);
		for (let t of [-1, 1]) {
			let n = new e.Mesh(R, S);
			n.position.set(t * (h - .03), v + .48, 0), this.root.add(n);
		}
		this.root.add(this.exteriorCrownGroup), this._buildWingsAndEngines(h, g, _, v, w, S, T, E), this._buildFloorAndAisles(d, j * 2, v, o, u, b), this._buildPiercedWindowWalls(d, f, v, j, i, D, O, k, A), this._buildOverheadBinsAndCeiling(d, f, v, j, o, D, O), this.root.add(this.interiorCeilingGroup), this._buildInteriorZones(d, f, v, o, a, s, c, l, D, O, E), this.scene.add(this.root), this.setViewMode(this.currentViewMode, !0);
	}
	_buildNoseAndTail(t, n, r, i, a, o, s) {
		let c = Math.max(4.6, (r - n * 2) * .46), l = Math.max(5.8, (r - n * 2) * .54), u = [];
		for (let n = 0; n <= 14; n++) {
			let r = n / 14, i = t * Math.sin(r * Math.PI / 2) ** .72, a = (1 - r) * c;
			u.push(new e.Vector2(i, a));
		}
		let d = new e.LatheGeometry(u, 32);
		d.rotateX(-Math.PI / 2);
		let f = new e.Mesh(d, i);
		f.position.set(0, 0, -n), f.castShadow = !0, f.receiveShadow = !0, this.root.add(f);
		let p = new e.CylinderGeometry(t * .72, t * .84, .7, 18, 1, !1, -Math.PI * .36, Math.PI * .72), m = new e.Mesh(p, o);
		m.rotation.x = Math.PI * .34, m.position.set(0, t * .36, -n - c * .42), this.root.add(m);
		let h = [];
		for (let n = 0; n <= 14; n++) {
			let r = n / 14, i = t * (1 - r ** 1.35) * .98 + .14 * (1 - r * .4), a = r * l;
			h.push(new e.Vector2(Math.max(.08, i), a));
		}
		let g = new e.LatheGeometry(h, 32);
		g.rotateX(Math.PI / 2);
		let _ = new e.Mesh(g, i);
		_.position.set(0, 0, n), _.castShadow = !0, this.root.add(_);
		let v = t * 2.15, y = new e.Shape();
		y.moveTo(0, 0), y.lineTo(l * .65, 0), y.lineTo(l * .92, v), y.lineTo(l * .56, v), y.closePath();
		let b = new e.ExtrudeGeometry(y, {
			depth: .18,
			bevelEnabled: !0,
			bevelSize: .04,
			bevelThickness: .04,
			bevelSegments: 2
		});
		b.translate(0, 0, -.09), b.rotateY(-Math.PI / 2);
		let x = new e.Mesh(b, a);
		x.position.set(0, t * .52, n + l * .25), x.castShadow = !0, this.root.add(x);
		let S = t * 2.7, C = new e.Shape();
		C.moveTo(0, 0), C.lineTo(S, -1.6), C.lineTo(S, -2.5), C.lineTo(0, -2.3), C.closePath();
		let w = new e.ExtrudeGeometry(C, {
			depth: .1,
			bevelEnabled: !0,
			bevelSize: .03,
			bevelThickness: .03,
			bevelSegments: 2
		});
		w.rotateX(Math.PI / 2);
		let T = new e.Mesh(w, i);
		T.position.set(t * .15, t * .22, n + l * .72);
		let E = T.clone();
		E.scale.x = -1, E.position.x = -t * .15, this.root.add(T, E);
		let D = new e.CylinderGeometry(.14, .2, .5, 16);
		D.rotateX(Math.PI / 2);
		let O = new e.Mesh(D, s);
		O.position.set(0, t * .1, n + l + .1), this.root.add(O);
	}
	_buildWingsAndEngines(t, n, r, i, a, o, s, c) {
		let l = n * .44, u = e.MathUtils.degToRad(r || 28), d = Math.tan(u) * l * .55, f = Math.max(4.5, t * 2.4), p = f * .34, m = new e.Shape();
		m.moveTo(0, 0), m.lineTo(l, d), m.lineTo(l, d + p), m.lineTo(0, f), m.closePath();
		let h = new e.ExtrudeGeometry(m, {
			depth: .22,
			bevelEnabled: !0,
			bevelSize: .06,
			bevelThickness: .06,
			bevelSegments: 2
		});
		h.rotateX(Math.PI / 2);
		let g = i - .18, _ = -f * .32;
		for (let n of [-1, 1]) {
			let r = new e.Group(), i = new e.Mesh(h, a);
			i.scale.x = n, i.position.set(t * .72 * n, g, _), i.rotation.z = n * .055, i.castShadow = !0, i.receiveShadow = !0, r.add(i);
			let u = new e.BoxGeometry(.08, 1.35, p * .9), f = new e.Mesh(u, o);
			f.position.set(n * (t * .72 + l), g + l * .055 + .62, _ + d + p * .48), f.rotation.z = -n * .22, r.add(f);
			let m = n * (t + l * .28), v = g - .65, y = _ + d * .18 + .1, b = new e.Group();
			b.position.set(m, v, y);
			let x = Math.max(.75, t * .36), S = x * 3.1, C = new e.CylinderGeometry(x, x * .88, S, 24, 1, !0);
			C.rotateX(Math.PI / 2);
			let w = new e.Mesh(C, a);
			w.castShadow = !0;
			let T = new e.TorusGeometry(x * .96, x * .12, 12, 24), E = new e.Mesh(T, s);
			E.position.z = -S / 2;
			let D = new e.CylinderGeometry(x * .65, x * .45, S * .9, 18);
			D.rotateX(Math.PI / 2);
			let O = new e.Mesh(D, c), k = new e.ConeGeometry(x * .28, x * .65, 16);
			k.rotateX(-Math.PI / 2);
			let A = new e.Mesh(k, c);
			A.position.z = -S * .42;
			let j = new e.BoxGeometry(.24, .8, S * .75), M = new e.Mesh(j, a);
			M.position.set(0, x * .85, .3), b.add(w, E, O, A, M), r.add(b), this.root.add(r);
		}
	}
	_buildFloorAndAisles(t, n, r, i, a, o) {
		let s = F(o ? "#182235" : "#334155", o ? "#1e293b" : "#475569", this.maxAnisotropy), c = new e.MeshStandardMaterial({
			map: s,
			roughness: .88,
			metalness: .04
		}), l = new e.BoxGeometry(t, .1, n), u = new e.Mesh(l, c);
		u.position.set(0, r - .05, 0), u.receiveShadow = !0, this.root.add(u);
		let d = new e.MeshStandardMaterial({
			color: o ? "#0f172a" : "#1e293b",
			roughness: .82,
			polygonOffset: !0,
			polygonOffsetFactor: -1,
			polygonOffsetUnits: -1
		}), f = new e.MeshStandardMaterial({
			color: "#38bdf8",
			emissive: "#0ea5e9",
			emissiveIntensity: .55,
			roughness: .3,
			polygonOffset: !0,
			polygonOffsetFactor: -2,
			polygonOffsetUnits: -2
		});
		for (let t of i) {
			let i = new e.PlaneGeometry(.46, n - .6);
			i.rotateX(-Math.PI / 2);
			let a = new e.Mesh(i, d);
			a.position.set(t, r + .004, 0), a.receiveShadow = !0, this.root.add(a);
			for (let i of [-.21, .21]) {
				let a = new e.PlaneGeometry(.018, n - .8);
				a.rotateX(-Math.PI / 2);
				let o = new e.Mesh(a, f);
				o.position.set(t + i, r + .008, 0), this.root.add(o);
			}
		}
		let p = /* @__PURE__ */ new Set(), m = i[0] ?? 0, h = new e.PlaneGeometry(.22, .22);
		h.rotateX(-Math.PI / 2);
		for (let t of a) {
			if (p.has(t.row)) continue;
			p.add(t.row);
			let n = R(t.row, this.maxAnisotropy), i = new e.MeshBasicMaterial({
				map: n,
				polygonOffset: !0,
				polygonOffsetFactor: -3,
				polygonOffsetUnits: -3
			}), a = new e.Mesh(h, i);
			a.position.set(m, r + .012, t.z), this.root.add(a);
		}
	}
	_buildPiercedWindowWalls(t, n, r, i, a, o, s, c, l) {
		let u = i * 2, d = t / 2 + .04, f = r + a.sillOffsetM, p = a.heightM, m = a.widthM, h = a.spacingM, g = f + p, _ = r + n * .72, v = Math.max(.2, f - r), y = new e.BoxGeometry(.1, v, u), b = Math.max(.18, _ - g), x = new e.BoxGeometry(.1, b, u);
		for (let t of [-1, 1]) {
			let n = new e.Mesh(y, o);
			n.position.set(t * d, r + v / 2, 0), n.receiveShadow = !0;
			let i = new e.Mesh(x, o);
			i.position.set(t * d, g + b / 2, 0);
			let a = new e.BoxGeometry(.14, .04, u), c = new e.Mesh(a, s);
			c.position.set(t * (d - .02), f, 0), this.root.add(n, i, c);
		}
		let S = u - 2.4, C = Math.max(4, Math.floor(S / h)), w = C * 2, T = Math.max(.08, h - m), E = new e.BoxGeometry(.1, p, T), D = new e.InstancedMesh(E, o, w + 2), O = new e.Shape(), k = m * .56, A = p * .55, j = Math.min(k, A) * .35;
		O.moveTo(-k + j, -A), O.lineTo(k - j, -A), O.quadraticCurveTo(k, -A, k, -A + j), O.lineTo(k, A - j), O.quadraticCurveTo(k, A, k - j, A), O.lineTo(-k + j, A), O.quadraticCurveTo(-k, A, -k, A - j), O.lineTo(-k, -A + j), O.quadraticCurveTo(-k, -A, -k + j, -A);
		let M = new e.Path(), N = m * .45, P = p * .44, F = Math.min(N, P) * .35;
		M.moveTo(-N + F, -P), M.lineTo(N - F, -P), M.quadraticCurveTo(N, -P, N, -P + F), M.lineTo(N, P - F), M.quadraticCurveTo(N, P, N - F, P), M.lineTo(-N + F, P), M.quadraticCurveTo(-N, P, -N, P - F), M.lineTo(-N, -P + F), M.quadraticCurveTo(-N, -P, -N + F, -P), O.holes.push(M);
		let I = new e.ExtrudeGeometry(O, {
			depth: .08,
			bevelEnabled: !0,
			bevelSize: .015,
			bevelThickness: .015,
			bevelSegments: 2
		});
		I.translate(0, 0, -.04), I.rotateY(Math.PI / 2);
		let L = new e.InstancedMesh(I, c, w), R = new e.PlaneGeometry(m * .94, p * .92);
		R.rotateY(Math.PI / 2);
		let z = new e.InstancedMesh(R, l, w);
		z.renderOrder = 4;
		let ee = -((C - 1) * h) / 2, te = f + p / 2, V = 0, H = 0;
		for (let e of [-1, 1]) for (let t = 0; t < C; t++) {
			let n = ee + t * h;
			B.position.set(e * d, te, n), B.rotation.set(0, 0, 0), B.scale.set(1, 1, 1), B.updateMatrix(), L.setMatrixAt(V, B.matrix), z.setMatrixAt(V, B.matrix), B.position.set(e * d, te, n + h / 2), B.updateMatrix(), D.setMatrixAt(H++, B.matrix), V++;
		}
		L.instanceMatrix.needsUpdate = !0, z.instanceMatrix.needsUpdate = !0, D.count = H, D.instanceMatrix.needsUpdate = !0, L.computeBoundingSphere(), z.computeBoundingSphere(), D.computeBoundingSphere(), this.root.add(D, L, z);
	}
	_buildOverheadBinsAndCeiling(t, n, r, i, a, o, s) {
		let c = i * 2 - 1.2, l = r + n * .78, u = r + n * .94, d = o.clone();
		d.transparent = !0, d.opacity = 1, this.ceilingMaterials.push(d);
		let f = new e.MeshStandardMaterial({
			color: "#fff7ed",
			emissive: "#fef3c7",
			emissiveIntensity: .75,
			transparent: !0,
			opacity: 1
		});
		this.ceilingMaterials.push(f);
		let p = Math.min(.85, t * .21), m = new e.BoxGeometry(p, .42, c), h = new e.BoxGeometry(.05, .04, c - .4);
		for (let n of [-1, 1]) {
			let r = new e.Mesh(m, d);
			r.position.set(n * (t / 2 - p / 2 - .05), l, 0), this.interiorCeilingGroup.add(r);
			let i = new e.Mesh(h, f);
			i.position.set(n * (t / 2 - p - .06), l + .16, 0), this.interiorCeilingGroup.add(i);
		}
		if (a.length > 1) {
			let t = Math.abs(a[1] - a[0]) - .56;
			if (t > .4) {
				let n = new e.BoxGeometry(t, .4, c), r = new e.Mesh(n, d);
				r.position.set(0, l + .06, 0), this.interiorCeilingGroup.add(r);
			}
		}
		let g = new e.BoxGeometry(t * .62, .08, c), _ = new e.Mesh(g, d);
		_.position.set(0, u, 0), this.interiorCeilingGroup.add(_);
		let v = s.clone();
		v.transparent = !0, v.opacity = 1, this.ceilingMaterials.push(v);
	}
	_buildInteriorZones(t, n, r, i, a, o, s, c, l, u, d) {
		let f = n * .72;
		for (let n of o) {
			let o = a.find((e) => e.id === n.sectionId), s = this._computeAisleSplitSpans(t, i, .64), c = L(n.sectionName, o?.color || "#38bdf8", this.maxAnisotropy), u = new e.MeshBasicMaterial({ map: c });
			s.forEach((t, i) => {
				let a = new e.BoxGeometry(t.width, f, .08), o = new e.Mesh(a, l);
				if (o.position.set(t.centerX, r + f / 2, n.z), o.castShadow = !0, o.receiveShadow = !0, this.root.add(o), i === 0 && t.width > .65) {
					let i = new e.PlaneGeometry(Math.min(.95, t.width * .78), .24), a = new e.Mesh(i, u);
					a.position.set(t.centerX, r + f * .72, n.z + .045), this.root.add(a);
				}
			});
		}
		let p = new e.MeshStandardMaterial({
			color: "#334155",
			roughness: .35,
			metalness: .4
		});
		for (let n of s) {
			let a = Math.min(1.15, (n.zEnd - n.zStart) * .78), o = this._computeAisleSplitSpans(t, i, .68);
			for (let t of o) {
				if (t.width < .35) continue;
				let i = new e.BoxGeometry(t.width * .9, f * .92, a), o = new e.Mesh(i, u);
				o.position.set(t.centerX, r + f * .92 / 2, n.zCenter), o.castShadow = !0, this.root.add(o);
				let s = new e.BoxGeometry(t.width * .92, .06, a + .04), c = new e.Mesh(s, p);
				c.position.set(t.centerX, r + .92, n.zCenter), this.root.add(c);
			}
		}
		let m = I(this.maxAnisotropy), h = new e.MeshBasicMaterial({ map: m }), g = new e.BoxGeometry(.11, f * .88, .74), _ = new e.BoxGeometry(.06, .14, .36);
		for (let n of c) {
			let i = n.side === "left" ? [-1] : n.side === "right" ? [1] : [-1, 1];
			for (let a of i) {
				let i = new e.Mesh(g, d);
				i.position.set(a * (t / 2 + .06), r + f * .88 / 2, n.z), this.root.add(i);
				let o = new e.Mesh(_, h);
				o.position.set(a * (t / 2 - .04), r + f * .9, n.z), this.root.add(o);
			}
		}
	}
	_computeAisleSplitSpans(e, t, n = .62) {
		let r = [...t].sort((e, t) => e - t), i = [], a = -e / 2;
		for (let e of r) {
			let t = e - n / 2;
			t > a + .15 && i.push({
				centerX: (a + t) / 2,
				width: t - a
			}), a = e + n / 2;
		}
		let o = e / 2;
		return o > a + .15 && i.push({
			centerX: (a + o) / 2,
			width: o - a
		}), i;
	}
	setViewMode(e, t = !1) {
		this.currentViewMode = e;
		let n = e === "exterior", r = e === "exterior" || e === "walk" || e === "window";
		this.targetRoofOpacity = +!!n, this.targetCeilingOpacity = +!!r, t && (this.currentRoofOpacity = this.targetRoofOpacity, this.currentCeilingOpacity = this.targetCeilingOpacity, this._applyVisibility());
	}
	update(t) {
		let n = 7.5, r = !1;
		return Math.abs(this.currentRoofOpacity - this.targetRoofOpacity) > .01 && (this.currentRoofOpacity = e.MathUtils.damp(this.currentRoofOpacity, this.targetRoofOpacity, n, t), r = !0), Math.abs(this.currentCeilingOpacity - this.targetCeilingOpacity) > .01 && (this.currentCeilingOpacity = e.MathUtils.damp(this.currentCeilingOpacity, this.targetCeilingOpacity, n, t), r = !0), r && this._applyVisibility(), r;
	}
	_applyVisibility() {
		this.exteriorCrownGroup.visible = this.currentRoofOpacity > .04;
		for (let e of this.roofMaterials) e.opacity = this.currentRoofOpacity;
		this.interiorCeilingGroup.visible = this.currentCeilingOpacity > .04;
		for (let e of this.ceilingMaterials) e.opacity = this.currentCeilingOpacity;
	}
	dispose() {
		this.root.parent && this.root.parent.remove(this.root), ee(this.root), this.root.clear(), this.roofMaterials = [], this.ceilingMaterials = [];
	}
}, V = { type: "change" }, H = { type: "start" }, ne = { type: "end" }, U = new g(), re = new p(), ie = Math.cos(70 * c.DEG2RAD), W = new x(), G = 2 * Math.PI, K = {
	NONE: -1,
	ROTATE: 0,
	DOLLY: 1,
	PAN: 2,
	TOUCH_ROTATE: 3,
	TOUCH_PAN: 4,
	TOUCH_DOLLY_PAN: 5,
	TOUCH_DOLLY_ROTATE: 6
}, ae = 1e-6, oe = class extends a {
	constructor(e, t = null) {
		super(e, t), this.state = K.NONE, this.target = new x(), this.cursor = new x(), this.minDistance = 0, this.maxDistance = 1e400, this.minZoom = 0, this.maxZoom = 1e400, this.minTargetRadius = 0, this.maxTargetRadius = 1e400, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1e400, this.maxAzimuthAngle = 1e400, this.enableDamping = !1, this.dampingFactor = .05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.keyRotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = {
			LEFT: "ArrowLeft",
			UP: "ArrowUp",
			RIGHT: "ArrowRight",
			BOTTOM: "ArrowDown"
		}, this.mouseButtons = {
			LEFT: s.ROTATE,
			MIDDLE: s.DOLLY,
			RIGHT: s.PAN
		}, this.touches = {
			ONE: y.ROTATE,
			TWO: y.DOLLY_PAN
		}, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._cursorStyle = "auto", this._domElementKeyEvents = null, this._lastPosition = new x(), this._lastQuaternion = new h(), this._lastTargetPosition = new x(), this._quat = new h().setFromUnitVectors(e.up, new x(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new v(), this._sphericalDelta = new v(), this._scale = 1, this._panOffset = new x(), this._rotateStart = new b(), this._rotateEnd = new b(), this._rotateDelta = new b(), this._panStart = new b(), this._panEnd = new b(), this._panDelta = new b(), this._dollyStart = new b(), this._dollyEnd = new b(), this._dollyDelta = new b(), this._dollyDirection = new x(), this._mouse = new b(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = ce.bind(this), this._onPointerDown = se.bind(this), this._onPointerUp = le.bind(this), this._onContextMenu = ge.bind(this), this._onMouseWheel = fe.bind(this), this._onKeyDown = pe.bind(this), this._onTouchStart = me.bind(this), this._onTouchMove = he.bind(this), this._onMouseDown = ue.bind(this), this._onMouseMove = de.bind(this), this._interceptControlDown = _e.bind(this), this._interceptControlUp = ve.bind(this), this.domElement !== null && this.connect(this.domElement), this.update();
	}
	set cursorStyle(e) {
		this._cursorStyle = e, e === "grab" ? this.domElement.style.cursor = "grab" : this.domElement.style.cursor = "auto";
	}
	get cursorStyle() {
		return this._cursorStyle;
	}
	connect(e) {
		super.connect(e), this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, {
			passive: !0,
			capture: !0
		}), this.domElement.style.touchAction = "none";
	}
	disconnect() {
		this.state = K.NONE, this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: !0 }), this._controlActive = !1, this._pointers.length = 0, this._pointerPositions = {}, this.domElement.style.touchAction = "", this.domElement.style.cursor = "auto";
	}
	dispose() {
		this.disconnect();
	}
	getPolarAngle() {
		return this._spherical.phi;
	}
	getAzimuthalAngle() {
		return this._spherical.theta;
	}
	getDistance() {
		return this.object.position.distanceTo(this.target);
	}
	listenToKeyEvents(e) {
		e.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = e;
	}
	stopListenToKeyEvents() {
		this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
	}
	saveState() {
		this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
	}
	reset() {
		this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(V), this.update(), this.state = K.NONE;
	}
	pan(e, t) {
		this._pan(e, t), this.update();
	}
	dollyIn(e) {
		this._dollyIn(e), this.update();
	}
	dollyOut(e) {
		this._dollyOut(e), this.update();
	}
	rotateLeft(e) {
		this._rotateLeft(e), this.update();
	}
	rotateUp(e) {
		this._rotateUp(e), this.update();
	}
	update(e = null) {
		let t = this.object.position;
		W.copy(t).sub(this.target), W.applyQuaternion(this._quat), this._spherical.setFromVector3(W), this.autoRotate && this.state === K.NONE && this._rotateLeft(this._getAutoRotationAngle(e)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
		let n = this.minAzimuthAngle, r = this.maxAzimuthAngle;
		isFinite(n) && isFinite(r) && (n < -Math.PI ? n += G : n > Math.PI && (n -= G), r < -Math.PI ? r += G : r > Math.PI && (r -= G), n <= r ? this._spherical.theta = Math.max(n, Math.min(r, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + r) / 2 ? Math.max(n, this._spherical.theta) : Math.min(r, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
		let i = !1;
		if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
		else {
			let e = this._spherical.radius;
			this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), i = e != this._spherical.radius;
		}
		if (W.setFromSpherical(this._spherical), W.applyQuaternion(this._quatInverse), t.copy(this.target).add(W), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
			let e = null;
			if (this.object.isPerspectiveCamera) {
				let t = W.length();
				e = this._clampDistance(t * this._scale);
				let n = t - e;
				this.object.position.addScaledVector(this._dollyDirection, n), this.object.updateMatrixWorld(), i = !!n;
			} else if (this.object.isOrthographicCamera) {
				let t = new x(this._mouse.x, this._mouse.y, 0);
				t.unproject(this.object);
				let n = this.object.zoom;
				this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), i = n !== this.object.zoom;
				let r = new x(this._mouse.x, this._mouse.y, 0);
				r.unproject(this.object), this.object.position.sub(r).add(t), this.object.updateMatrixWorld(), e = W.length();
			} else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
			e !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position) : (U.origin.copy(this.object.position), U.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(U.direction)) < ie ? this.object.lookAt(this.target) : (re.setFromNormalAndCoplanarPoint(this.object.up, this.target), U.intersectPlane(re, this.target))));
		} else if (this.object.isOrthographicCamera) {
			let e = this.object.zoom;
			this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), e !== this.object.zoom && (this.object.updateProjectionMatrix(), i = !0);
		}
		return this._scale = 1, this._performCursorZoom = !1, i || this._lastPosition.distanceToSquared(this.object.position) > ae || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > ae || this._lastTargetPosition.distanceToSquared(this.target) > ae ? (this.dispatchEvent(V), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
	}
	_getAutoRotationAngle(e) {
		return e === null ? G / 60 / 60 * this.autoRotateSpeed : G / 60 * this.autoRotateSpeed * e;
	}
	_getZoomScale(e) {
		let t = Math.abs(e * .01);
		return .95 ** (this.zoomSpeed * t);
	}
	_rotateLeft(e) {
		this._sphericalDelta.theta -= e;
	}
	_rotateUp(e) {
		this._sphericalDelta.phi -= e;
	}
	_panLeft(e, t) {
		W.setFromMatrixColumn(t, 0), W.multiplyScalar(-e), this._panOffset.add(W);
	}
	_panUp(e, t) {
		this.screenSpacePanning === !0 ? W.setFromMatrixColumn(t, 1) : (W.setFromMatrixColumn(t, 0), W.crossVectors(this.object.up, W)), W.multiplyScalar(e), this._panOffset.add(W);
	}
	_pan(e, t) {
		let n = this.domElement;
		if (this.object.isPerspectiveCamera) {
			let r = this.object.position;
			W.copy(r).sub(this.target);
			let i = W.length();
			i *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * e * i / n.clientHeight, this.object.matrix), this._panUp(2 * t * i / n.clientHeight, this.object.matrix);
		} else this.object.isOrthographicCamera ? (this._panLeft(e * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(t * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
	}
	_dollyOut(e) {
		this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
	}
	_dollyIn(e) {
		this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= e : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
	}
	_updateZoomParameters(e, t) {
		if (!this.zoomToCursor) return;
		this._performCursorZoom = !0;
		let n = this.domElement.getBoundingClientRect(), r = e - n.left, i = t - n.top, a = n.width, o = n.height;
		this._mouse.x = r / a * 2 - 1, this._mouse.y = -(i / o) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
	}
	_clampDistance(e) {
		return Math.max(this.minDistance, Math.min(this.maxDistance, e));
	}
	_handleMouseDownRotate(e) {
		this._rotateStart.set(e.clientX, e.clientY);
	}
	_handleMouseDownDolly(e) {
		this._updateZoomParameters(e.clientX, e.clientY), this._dollyStart.set(e.clientX, e.clientY);
	}
	_handleMouseDownPan(e) {
		this._panStart.set(e.clientX, e.clientY);
	}
	_handleMouseMoveRotate(e) {
		this._rotateEnd.set(e.clientX, e.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		let t = this.domElement;
		this._rotateLeft(G * this._rotateDelta.x / t.clientHeight), this._rotateUp(G * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
	}
	_handleMouseMoveDolly(e) {
		this._dollyEnd.set(e.clientX, e.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.zoomToCursor && (this._performCursorZoom = !0, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize()), this.update();
	}
	_handleMouseMovePan(e) {
		this._panEnd.set(e.clientX, e.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
	}
	_handleMouseWheel(e) {
		this._updateZoomParameters(e.clientX, e.clientY), e.deltaY < 0 ? this._dollyIn(this._getZoomScale(e.deltaY)) : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)), this.update();
	}
	_handleKeyDown(e) {
		let t = !1;
		switch (e.code) {
			case this.keys.UP:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(G * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, this.keyPanSpeed), t = !0;
				break;
			case this.keys.BOTTOM:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateUp(-G * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(0, -this.keyPanSpeed), t = !0;
				break;
			case this.keys.LEFT:
				e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(G * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(this.keyPanSpeed, 0), t = !0;
				break;
			case this.keys.RIGHT: e.ctrlKey || e.metaKey || e.shiftKey ? this.enableRotate && this._rotateLeft(-G * this.keyRotateSpeed / this.domElement.clientHeight) : this.enablePan && this._pan(-this.keyPanSpeed, 0), t = !0;
		}
		t && (e.preventDefault(), this.update());
	}
	_handleTouchStartRotate(e) {
		if (this._pointers.length === 1) this._rotateStart.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._rotateStart.set(n, r);
		}
	}
	_handleTouchStartPan(e) {
		if (this._pointers.length === 1) this._panStart.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._panStart.set(n, r);
		}
	}
	_handleTouchStartDolly(e) {
		let t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, i = Math.sqrt(n * n + r * r);
		this._dollyStart.set(0, i);
	}
	_handleTouchStartDollyPan(e) {
		this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e);
	}
	_handleTouchStartDollyRotate(e) {
		this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e);
	}
	_handleTouchMoveRotate(e) {
		if (this._pointers.length == 1) this._rotateEnd.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._rotateEnd.set(n, r);
		}
		this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		let t = this.domElement;
		this._rotateLeft(G * this._rotateDelta.x / t.clientHeight), this._rotateUp(G * this._rotateDelta.y / t.clientHeight), this._rotateStart.copy(this._rotateEnd);
	}
	_handleTouchMovePan(e) {
		if (this._pointers.length === 1) this._panEnd.set(e.pageX, e.pageY);
		else {
			let t = this._getSecondPointerPosition(e), n = .5 * (e.pageX + t.x), r = .5 * (e.pageY + t.y);
			this._panEnd.set(n, r);
		}
		this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
	}
	_handleTouchMoveDolly(e) {
		let t = this._getSecondPointerPosition(e), n = e.pageX - t.x, r = e.pageY - t.y, i = Math.sqrt(n * n + r * r);
		this._dollyEnd.set(0, i), this._dollyDelta.set(0, (this._dollyEnd.y / this._dollyStart.y) ** +this.zoomSpeed), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
		let a = (e.pageX + t.x) * .5, o = (e.pageY + t.y) * .5;
		this._updateZoomParameters(a, o);
	}
	_handleTouchMoveDollyPan(e) {
		this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e);
	}
	_handleTouchMoveDollyRotate(e) {
		this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e);
	}
	_addPointer(e) {
		this._pointers.push(e.pointerId);
	}
	_removePointer(e) {
		delete this._pointerPositions[e.pointerId];
		for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) {
			this._pointers.splice(t, 1);
			return;
		}
	}
	_isTrackingPointer(e) {
		for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
		return !1;
	}
	_trackPointer(e) {
		let t = this._pointerPositions[e.pointerId];
		t === void 0 && (t = new b(), this._pointerPositions[e.pointerId] = t), t.set(e.pageX, e.pageY);
	}
	_getSecondPointerPosition(e) {
		let t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
		return this._pointerPositions[t];
	}
	_customWheelEvent(e) {
		let t = e.deltaMode, n = {
			clientX: e.clientX,
			clientY: e.clientY,
			deltaY: e.deltaY
		};
		switch (t) {
			case 1:
				n.deltaY *= 16;
				break;
			case 2: n.deltaY *= 100;
		}
		return e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
	}
};
function se(e) {
	this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(e.pointerId), this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp)), this._isTrackingPointer(e) || (this._addPointer(e), e.pointerType === "touch" ? this._onTouchStart(e) : this._onMouseDown(e), this._cursorStyle === "grab" && (this.domElement.style.cursor = "grabbing")));
}
function ce(e) {
	this.enabled !== !1 && (e.pointerType === "touch" ? this._onTouchMove(e) : this._onMouseMove(e));
}
function le(e) {
	switch (this._removePointer(e), this._pointers.length) {
		case 0:
			this.domElement.releasePointerCapture(e.pointerId), this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove), this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(ne), this.state = K.NONE, this._cursorStyle === "grab" && (this.domElement.style.cursor = "grab");
			break;
		case 1:
			let t = this._pointers[0], n = this._pointerPositions[t];
			this._onTouchStart({
				pointerId: t,
				pageX: n.x,
				pageY: n.y
			});
	}
}
function ue(e) {
	let t;
	switch (e.button) {
		case 0:
			t = this.mouseButtons.LEFT;
			break;
		case 1:
			t = this.mouseButtons.MIDDLE;
			break;
		case 2:
			t = this.mouseButtons.RIGHT;
			break;
		default: t = -1;
	}
	switch (t) {
		case s.DOLLY:
			if (this.enableZoom === !1) return;
			this._handleMouseDownDolly(e), this.state = K.DOLLY;
			break;
		case s.ROTATE:
			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				if (this.enablePan === !1) return;
				this._handleMouseDownPan(e), this.state = K.PAN;
			} else {
				if (this.enableRotate === !1) return;
				this._handleMouseDownRotate(e), this.state = K.ROTATE;
			}
			break;
		case s.PAN:
			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				if (this.enableRotate === !1) return;
				this._handleMouseDownRotate(e), this.state = K.ROTATE;
			} else {
				if (this.enablePan === !1) return;
				this._handleMouseDownPan(e), this.state = K.PAN;
			}
			break;
		default: this.state = K.NONE;
	}
	this.state !== K.NONE && this.dispatchEvent(H);
}
function de(e) {
	switch (this.state) {
		case K.ROTATE:
			if (this.enableRotate === !1) return;
			this._handleMouseMoveRotate(e);
			break;
		case K.DOLLY:
			if (this.enableZoom === !1) return;
			this._handleMouseMoveDolly(e);
			break;
		case K.PAN:
			if (this.enablePan === !1) return;
			this._handleMouseMovePan(e);
	}
}
function fe(e) {
	this.enabled !== !1 && this.enableZoom !== !1 && this.state === K.NONE && (e.preventDefault(), this.dispatchEvent(H), this._handleMouseWheel(this._customWheelEvent(e)), this.dispatchEvent(ne));
}
function pe(e) {
	this.enabled !== !1 && this._handleKeyDown(e);
}
function me(e) {
	switch (this._trackPointer(e), this._pointers.length) {
		case 1:
			switch (this.touches.ONE) {
				case y.ROTATE:
					if (this.enableRotate === !1) {
						this.state = K.NONE;
						break;
					}
					this._handleTouchStartRotate(e), this.state = K.TOUCH_ROTATE;
					break;
				case y.PAN:
					if (this.enablePan === !1) {
						this.state = K.NONE;
						break;
					}
					this._handleTouchStartPan(e), this.state = K.TOUCH_PAN;
					break;
				default: this.state = K.NONE;
			}
			break;
		case 2:
			switch (this.touches.TWO) {
				case y.DOLLY_PAN:
					if (this.enableZoom === !1 && this.enablePan === !1) return;
					this._handleTouchStartDollyPan(e), this.state = K.TOUCH_DOLLY_PAN;
					break;
				case y.DOLLY_ROTATE:
					if (this.enableZoom === !1 && this.enableRotate === !1) return;
					this._handleTouchStartDollyRotate(e), this.state = K.TOUCH_DOLLY_ROTATE;
					break;
				default: this.state = K.NONE;
			}
			break;
		default: this.state = K.NONE;
	}
	this.state !== K.NONE && this.dispatchEvent(H);
}
function he(e) {
	switch (this._trackPointer(e), this.state) {
		case K.TOUCH_ROTATE:
			if (this.enableRotate === !1) return;
			this._handleTouchMoveRotate(e), this.update();
			break;
		case K.TOUCH_PAN:
			if (this.enablePan === !1) return;
			this._handleTouchMovePan(e), this.update();
			break;
		case K.TOUCH_DOLLY_PAN:
			if (this.enableZoom === !1 && this.enablePan === !1) return;
			this._handleTouchMoveDollyPan(e), this.update();
			break;
		case K.TOUCH_DOLLY_ROTATE:
			if (this.enableZoom === !1 && this.enableRotate === !1) return;
			this._handleTouchMoveDollyRotate(e), this.update();
			break;
		default: this.state = K.NONE;
	}
}
function ge(e) {
	this.enabled !== !1 && e.preventDefault();
}
function _e(e) {
	e.key === "Control" && (this._controlActive = !0, this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, {
		passive: !0,
		capture: !0
	}));
}
function ve(e) {
	e.key === "Control" && (this._controlActive = !1, this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, {
		passive: !0,
		capture: !0
	}));
}
// src/library/camera/CameraController.js
var q = new e.Vector3(), J = new e.Vector3(), ye = class {
	constructor(t, n, r = {}) {
		this.camera = t, this.domElement = n, this.isSoftwareGl = !!r.isSoftwareGl, this.reducedMotion = !!r.reducedMotion, this.enableControls = r.enableControls !== !1, this.controls = new oe(t, n), this.controls.enableDamping = !this.isSoftwareGl && !this.reducedMotion, this.controls.dampingFactor = .07, this.controls.enableRotate = this.enableControls, this.controls.enableZoom = this.enableControls, this.controls.enablePan = this.enableControls, this.controls.minDistance = .25, this.controls.maxDistance = 85, this.controls.maxPolarAngle = Math.PI * .62, this.controls.screenSpacePanning = !0, this.transitionActive = !1, this.desiredPos = new e.Vector3(), this.desiredTarget = new e.Vector3(), this.currentMode = "overview", this.layout = null, this._onUserStart = () => {
			this.transitionActive = !1, this.onUserInteract && this.onUserInteract();
		}, this.controls.addEventListener("start", this._onUserStart), this.onUserInteract = null;
	}
	setLayout(e, t = !0) {
		this.layout = e;
		let n = e.dimensions.fuselageLengthM;
		this.controls.maxDistance = Math.max(70, n * 1.45), t && this.setMode("overview", !0);
	}
	setEnabled(e) {
		this.enableControls = !!e, this.controls.enabled = this.enableControls, this.controls.enableRotate = this.enableControls, this.controls.enableZoom = this.enableControls, this.controls.enablePan = this.enableControls;
	}
	setMode(e, t = !1, n = null) {
		if (!this.layout) return;
		this.currentMode = e;
		let { cabinLengthM: r, fuselageLengthM: i, floorY: a, wingSpanM: o } = this.layout.dimensions, s = this.layout.aisleXPositions[0] || 0;
		if (e === "exterior") this.controls.maxPolarAngle = Math.PI * .72, q.set(Math.max(18, o * .42), Math.max(10, i * .24), -Math.max(20, i * .48)), J.set(0, 0, 0);
		else if (e === "walk") {
			this.controls.maxPolarAngle = Math.PI * .72;
			let e = -r * .36;
			q.set(s, a + 1.45, e), J.set(s, a + 1.1, e + 4.5);
		} else if (e === "window") {
			let e = n || this._findBestWindowSeat();
			if (e) {
				this.focusWindowView(e, t);
				return;
			}
			q.set(0, a + 1.15, 0), J.set(8, a + .8, 0);
		} else {
			this.controls.maxPolarAngle = Math.PI * .54;
			let e = Math.max(13, r * .56);
			q.set(e * .48, e * .62, -r * .28), J.set(0, a + .4, -r * .05);
		}
		this._flyTo(q, J, t);
	}
	focusSeat(e, t = !1) {
		if (!e || !this.layout) return;
		this.currentMode = "seat";
		let n = this.layout.dimensions.floorY, r = this.layout.aisleXPositions.reduce((t, n) => Math.abs(n - e.x) < Math.abs(t - e.x) ? n : t, this.layout.aisleXPositions[0] || 0), i = Math.sign(r - e.x) || (e.x >= 0 ? -1 : 1), a = e.x + i * 1.15, o = n + 1.75, s = e.z - 1.55;
		q.set(a, o, s), J.set(e.x, n + .55, e.z), this._flyTo(q, J, t);
	}
	focusWindowView(e, t = !1) {
		if (!this.layout) return;
		let n = e || this._findBestWindowSeat();
		if (!n) return;
		this.currentMode = "window", this.controls.maxPolarAngle = Math.PI * .72;
		let { floorY: r, cabinWidthM: i } = this.layout.dimensions, { sillOffsetM: a, heightM: o } = this.layout.windows, s = n.x >= 0 ? 1 : -1, c = r + a + o * .48, l = s * Math.min(Math.abs(n.x) - .12, i * .36);
		q.set(l, c, n.z + .08), J.set(s * 16, c - 1.2, n.z + 1.8), this._flyTo(q, J, t);
	}
	jumpToSection(e, t = !1) {
		if (!e || !this.layout) return;
		this.currentMode = "overview";
		let { floorY: n, cabinWidthM: r } = this.layout.dimensions, i = Math.max(4, e.zEnd - e.zStart), a = Math.max(7.5, Math.min(18, i * .95));
		q.set(r * .95, n + a * .72, e.zCenter - a * .55), J.set(0, n + .45, e.zCenter), this._flyTo(q, J, t);
	}
	dollyCabin(t = 2.5) {
		if (!this.layout) return;
		let n = this.layout.dimensions.cabinLengthM * .55, r = e.MathUtils.clamp(this.controls.target.z + t, -n, n), i = r - this.controls.target.z;
		q.copy(this.camera.position), q.z += i, J.copy(this.controls.target), J.z = r, this._flyTo(q, J, !1);
	}
	_findBestWindowSeat() {
		if (!this.layout) return null;
		let e = this.layout.seats.filter((e) => e.position === "window");
		return e.length === 0 ? this.layout.seats[0] || null : e.reduce((e, t) => Math.abs(+t.z) < Math.abs(+e.z) ? t : e);
	}
	_flyTo(e, t, n) {
		n || this.reducedMotion ? (this.camera.position.copy(e), this.controls.target.copy(t), this.controls.update(), this.transitionActive = !1) : (this.desiredPos.copy(e), this.desiredTarget.copy(t), this.transitionActive = !0);
	}
	update(t) {
		let n = Math.min(t, .05), r = !1;
		if (this.transitionActive) {
			let t = 6.5;
			this.camera.position.x = e.MathUtils.damp(this.camera.position.x, this.desiredPos.x, t, n), this.camera.position.y = e.MathUtils.damp(this.camera.position.y, this.desiredPos.y, t, n), this.camera.position.z = e.MathUtils.damp(this.camera.position.z, this.desiredPos.z, t, n), this.controls.target.x = e.MathUtils.damp(this.controls.target.x, this.desiredTarget.x, t, n), this.controls.target.y = e.MathUtils.damp(this.controls.target.y, this.desiredTarget.y, t, n), this.controls.target.z = e.MathUtils.damp(this.controls.target.z, this.desiredTarget.z, t, n);
			let i = this.camera.position.distanceToSquared(this.desiredPos), a = this.controls.target.distanceToSquared(this.desiredTarget);
			i < 8e-4 && a < 8e-4 && (this.camera.position.copy(this.desiredPos), this.controls.target.copy(this.desiredTarget), this.transitionActive = !1), r = !0;
		}
		let i = this.controls.update();
		return r || i;
	}
	dispose() {
		this.controls.removeEventListener("start", this._onUserStart), this.controls.dispose();
	}
}, be = class extends _ {
	constructor() {
		super(), this.name = "RoomEnvironment", this.position.y = -3.5;
		let e = new n();
		e.deleteAttribute("uv");
		let r = new d({ side: t }), i = new d(), a = new m(0xffffff, 900, 28, 2);
		a.position.set(.418, 16.199, .3), this.add(a);
		let s = new l(e, r);
		s.position.set(-.757, 13.219, .717), s.scale.set(31.713, 28.305, 28.591), this.add(s);
		let c = new o(e, i, 6), u = new f();
		u.position.set(-10.906, 2.009, 1.846), u.rotation.set(0, -.195, 0), u.scale.set(2.328, 7.905, 4.651), u.updateMatrix(), c.setMatrixAt(0, u.matrix), u.position.set(-5.607, -.754, -.758), u.rotation.set(0, .994, 0), u.scale.set(1.97, 1.534, 3.955), u.updateMatrix(), c.setMatrixAt(1, u.matrix), u.position.set(6.167, .857, 7.803), u.rotation.set(0, .561, 0), u.scale.set(3.927, 6.285, 3.687), u.updateMatrix(), c.setMatrixAt(2, u.matrix), u.position.set(-2.017, .018, 6.124), u.rotation.set(0, .333, 0), u.scale.set(2.002, 4.566, 2.064), u.updateMatrix(), c.setMatrixAt(3, u.matrix), u.position.set(2.291, -.756, -2.621), u.rotation.set(0, -.286, 0), u.scale.set(1.546, 1.552, 1.496), u.updateMatrix(), c.setMatrixAt(4, u.matrix), u.position.set(-2.193, -.369, -5.547), u.rotation.set(0, .516, 0), u.scale.set(3.875, 3.487, 2.986), u.updateMatrix(), c.setMatrixAt(5, u.matrix), this.add(c);
		let p = new l(e, Y(50));
		p.position.set(-16.116, 14.37, 8.208), p.scale.set(.1, 2.428, 2.739), this.add(p);
		let h = new l(e, Y(50));
		h.position.set(-16.109, 18.021, -8.207), h.scale.set(.1, 2.425, 2.751), this.add(h);
		let g = new l(e, Y(17));
		g.position.set(14.904, 12.198, -1.832), g.scale.set(.15, 4.265, 6.331), this.add(g);
		let _ = new l(e, Y(43));
		_.position.set(-.462, 8.89, 14.52), _.scale.set(4.38, 5.441, .088), this.add(_);
		let v = new l(e, Y(20));
		v.position.set(3.235, 11.486, -12.541), v.scale.set(2.5, 2, .1), this.add(v);
		let y = new l(e, Y(100));
		y.position.set(0, 20, 0), y.scale.set(1, .1, 1), this.add(y);
	}
	dispose() {
		let e = /* @__PURE__ */ new Set();
		this.traverse((t) => {
			t.isMesh && (e.add(t.geometry), e.add(t.material));
		});
		for (let t of e) t.dispose();
	}
};
function Y(e) {
	return new u({
		color: 0,
		emissive: 0xffffff,
		emissiveIntensity: e
	});
}
// src/library/environment/SkyEnvironmentBuilder.js
var X = new e.Object3D(), xe = class {
	constructor(t, n) {
		this.scene = t, this.renderer = n, this.group = new e.Group(), this.group.name = "SkyEnvironment", this.cloudMesh = null, this.cloudData = [], this.skyMaterial = null, this.sunLight = null, this.hemiLight = null, this.rimLight = null, this.cabinLights = [], this.envTexture = null;
	}
	build(t = {}) {
		this.dispose();
		let n = t.background || "sky", r = t.enableClouds !== !1, i = t.cloudCount ?? 64, a = !!t.shadows, o = t.shadowMapSize || 1024;
		if (!this.envTexture) {
			let t = new e.PMREMGenerator(this.renderer);
			this.envTexture = t.fromScene(new be(), .04).texture, t.dispose();
		}
		this.scene.environment = this.envTexture;
		let s = {
			sky: {
				zenith: new e.Color("#134e9c"),
				horizon: new e.Color("#9bd2f7"),
				nadir: new e.Color("#4d83ba"),
				fog: new e.Color("#8ec7f0"),
				sun: new e.Color("#fff5e0"),
				sunIntensity: 2.35,
				hemiSky: "#b8e1ff",
				hemiGround: "#547394",
				hemiIntensity: 1.05,
				cloudTint: new e.Color("#ffffff")
			},
			sunset: {
				zenith: new e.Color("#1e2959"),
				horizon: new e.Color("#f7a278"),
				nadir: new e.Color("#513f6e"),
				fog: new e.Color("#d8947b"),
				sun: new e.Color("#ffbe78"),
				sunIntensity: 2.2,
				hemiSky: "#ffc49b",
				hemiGround: "#3d345c",
				hemiIntensity: .95,
				cloudTint: new e.Color("#ffe4d6")
			},
			night: {
				zenith: new e.Color("#040a18"),
				horizon: new e.Color("#13294b"),
				nadir: new e.Color("#060c1a"),
				fog: new e.Color("#0e1f3a"),
				sun: new e.Color("#b8d4ff"),
				sunIntensity: 1.25,
				hemiSky: "#4a77b5",
				hemiGround: "#0d1526",
				hemiIntensity: .75,
				cloudTint: new e.Color("#546e91")
			},
			studio: {
				zenith: new e.Color("#0f172a"),
				horizon: new e.Color("#1e293b"),
				nadir: new e.Color("#090d16"),
				fog: new e.Color("#162032"),
				sun: new e.Color("#fff8eb"),
				sunIntensity: 1.9,
				hemiSky: "#cbd5e1",
				hemiGround: "#1e293b",
				hemiIntensity: 1,
				cloudTint: new e.Color("#cbd5e1")
			}
		}, c = s[n] || s.sky;
		this.scene.background = c.fog, this.scene.fog = new e.FogExp2(c.fog.getHex(), n === "studio" ? .0025 : .0034);
		let l = new e.SphereGeometry(240, 32, 20);
		this.skyMaterial = new e.ShaderMaterial({
			side: e.BackSide,
			depthWrite: !1,
			uniforms: {
				uZenith: { value: c.zenith },
				uHorizon: { value: c.horizon },
				uNadir: { value: c.nadir },
				uSunDir: { value: new e.Vector3(.55, .36, -.74).normalize() },
				uSunColor: { value: c.sun }
			},
			vertexShader: "\n        varying vec3 vWorldDir;\n        void main() {\n          vec4 worldPos = modelMatrix * vec4(position, 1.0);\n          vWorldDir = normalize(worldPos.xyz);\n          gl_Position = projectionMatrix * viewMatrix * worldPos;\n        }\n      ",
			fragmentShader: "\n        uniform vec3 uZenith;\n        uniform vec3 uHorizon;\n        uniform vec3 uNadir;\n        uniform vec3 uSunDir;\n        uniform vec3 uSunColor;\n        varying vec3 vWorldDir;\n\n        void main() {\n          vec3 dir = normalize(vWorldDir);\n          float h = dir.y;\n          vec3 col = h >= 0.0\n            ? mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.58))\n            : mix(uHorizon, uNadir, pow(clamp(-h, 0.0, 1.0), 0.65));\n\n          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);\n          col += uSunColor * pow(sunDot, 18.0) * 0.28;\n          col += uSunColor * smoothstep(0.996, 0.9994, sunDot) * 0.95;\n\n          gl_FragColor = vec4(col, 1.0);\n        }\n      "
		});
		let u = new e.Mesh(l, this.skyMaterial);
		u.renderOrder = -10, this.group.add(u), this.hemiLight = new e.HemisphereLight(c.hemiSky, c.hemiGround, c.hemiIntensity), this.hemiLight.position.set(0, 60, 0), this.group.add(this.hemiLight), this.sunLight = new e.DirectionalLight(c.sun, c.sunIntensity), this.sunLight.position.set(42, 34, -36), a && (this.sunLight.castShadow = !0, this.sunLight.shadow.mapSize.set(o, o), this.sunLight.shadow.camera.near = 1, this.sunLight.shadow.camera.far = 140, this.sunLight.shadow.camera.left = -38, this.sunLight.shadow.camera.right = 38, this.sunLight.shadow.camera.top = 38, this.sunLight.shadow.camera.bottom = -38, this.sunLight.shadow.bias = -5e-4, this.sunLight.shadow.normalBias = .025), this.group.add(this.sunLight), this.rimLight = new e.DirectionalLight("#bae6fd", .65), this.rimLight.position.set(-36, 12, 38), this.group.add(this.rimLight);
		let d = new e.PointLight("#fff6e8", 1.2, 42, 1.4);
		d.position.set(0, 1.4, -10);
		let f = new e.PointLight("#fff6e8", 1.2, 42, 1.4);
		f.position.set(0, 1.4, 10), this.cabinLights.push(d, f), this.group.add(d, f), r && n !== "studio" && this._buildClouds(i, c.cloudTint), this.scene.add(this.group);
	}
	_buildClouds(t, n) {
		let r = P(), i = new e.PlaneGeometry(1, 1), a = new e.PlaneGeometry(1, 1);
		a.rotateY(Math.PI / 2);
		let o = i.attributes.position.array, s = a.attributes.position.array, c = i.attributes.normal.array, l = a.attributes.normal.array, u = i.attributes.uv.array, d = a.attributes.uv.array, f = i.index.array, p = a.index.array, m = new e.BufferGeometry(), h = new Float32Array(o.length + s.length);
		h.set(o, 0), h.set(s, o.length);
		let g = new Float32Array(c.length + l.length);
		g.set(c, 0), g.set(l, c.length);
		let _ = new Float32Array(u.length + d.length);
		_.set(u, 0), _.set(d, u.length);
		let v = new Uint16Array(f.length + p.length);
		v.set(f, 0);
		for (let e = 0; e < p.length; e++) v[f.length + e] = p[e] + 4;
		m.setAttribute("position", new e.BufferAttribute(h, 3)), m.setAttribute("normal", new e.BufferAttribute(g, 3)), m.setAttribute("uv", new e.BufferAttribute(_, 2)), m.setIndex(new e.BufferAttribute(v, 1)), i.dispose(), a.dispose();
		let y = new e.MeshLambertMaterial({
			map: r,
			color: n,
			transparent: !0,
			opacity: .72,
			depthWrite: !1,
			side: e.DoubleSide,
			emissive: n,
			emissiveIntensity: .25
		}), b = t * 3;
		this.cloudMesh = new e.InstancedMesh(m, y, b), this.cloudMesh.frustumCulled = !1, this.cloudMesh.renderOrder = -2, this.cloudData = [];
		let x = 0;
		for (let e = 0; e < t; e++) {
			let t = e % 3 == 0, n = e % 2 == 0 ? 1 : -1, r = t ? n * (24 + Math.random() * 95) : (Math.random() - .5) * 190, i = t ? -8 + Math.random() * 24 : -28 + Math.random() * 14, a = (Math.random() - .5) * 210, o = t ? 14 + Math.random() * 18 : 18 + Math.random() * 24, s = 1.1 + Math.random() * 1.4;
			for (let e = 0; e < 3; e++) {
				let t = (e - 1) * o * .36, n = (e === 1 ? .16 : -.05) * o, c = (e % 2 - .5) * o * .28, l = o * (e === 1 ? 1.15 : .85), u = o * .58, d = l, f = {
					index: x,
					x: r + t,
					y: i + n,
					z: a + c,
					sx: l,
					sy: u,
					sz: d,
					rotY: Math.random() * Math.PI,
					speed: s
				};
				this.cloudData.push(f), X.position.set(f.x, f.y, f.z), X.rotation.set(0, f.rotY, 0), X.scale.set(f.sx, f.sy, f.sz), X.updateMatrix(), this.cloudMesh.setMatrixAt(x, X.matrix), x++;
			}
		}
		this.cloudMesh.instanceMatrix.needsUpdate = !0, this.cloudMesh.computeBoundingSphere(), this.group.add(this.cloudMesh);
	}
	update(e) {
		if (!this.cloudMesh || this.cloudData.length === 0) return;
		let t = Math.min(e, .05);
		for (let e = 0; e < this.cloudData.length; e++) {
			let n = this.cloudData[e];
			n.z += n.speed * t, n.z > 115 && (n.z = -115), X.position.set(n.x, n.y, n.z), X.rotation.set(0, n.rotY, 0), X.scale.set(n.sx, n.sy, n.sz), X.updateMatrix(), this.cloudMesh.setMatrixAt(n.index, X.matrix);
		}
		this.cloudMesh.instanceMatrix.needsUpdate = !0;
	}
	dispose() {
		this.group.parent && this.group.parent.remove(this.group), ee(this.group), this.group.clear(), this.cloudMesh = null, this.cloudData = [], this.cabinLights = [];
	}
	destroy() {
		this.dispose(), this.envTexture &&= (this.envTexture.dispose(), null);
	}
}, Se = class {
	constructor() {
		this._listeners = /* @__PURE__ */ new Map();
	}
	on(e, t) {
		return typeof t == "function" ? (this._listeners.has(e) || this._listeners.set(e, /* @__PURE__ */ new Set()), this._listeners.get(e).add(t), () => this.off(e, t)) : () => {};
	}
	once(e, t) {
		let n = (r) => {
			this.off(e, n), t(r);
		};
		return this.on(e, n);
	}
	off(e, t) {
		let n = this._listeners.get(e);
		n && (n.delete(t), n.size === 0 && this._listeners.delete(e));
	}
	emit(e, t) {
		let n = this._listeners.get(e);
		if (n) for (let r of [...n]) try {
			r(t);
		} catch (t) {
			e !== "error" && this.emit("error", {
				code: "LISTENER_ERROR",
				message: t?.message || "Error in event listener",
				cause: t
			});
		}
	}
	clear() {
		this._listeners.clear();
	}
};
// node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
function Ce(e, t = !1) {
	let n = e[0].index !== null, r = new Set(Object.keys(e[0].attributes)), a = new Set(Object.keys(e[0].morphAttributes)), o = {}, s = {}, c = e[0].morphTargetsRelative, l = new i();
	l.morphTargetsRelative = c;
	let u = 0;
	for (let i = 0; i < e.length; ++i) {
		let d = e[i], f = 0, p = 0;
		if (n !== (d.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
		for (let e in d.attributes) {
			if (!r.has(e)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure \"" + e + "\" attribute exists among all geometries, or in none of them."), null;
			o[e] === void 0 && (o[e] = []), o[e].push(d.attributes[e]), f++;
		}
		if (f !== r.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes."), null;
		if (c !== d.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
		for (let t in d.morphAttributes) {
			if (!a.has(t)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries."), null;
			if (d.morphAttributes[t].length !== e[0].morphAttributes[t].length) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have the same number of morph targets for the \"" + t + "\" morph attribute."), null;
			s[t] === void 0 && (s[t] = []), s[t].push(d.morphAttributes[t]), p++;
		}
		if (p !== a.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of morph attributes."), null;
		if (t) {
			let e;
			if (n) e = d.index.count;
			else if (d.attributes.position !== void 0) e = d.attributes.position.count;
			else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute"), null;
			l.addGroup(u, e, i), u += e;
		}
	}
	if (n) {
		let t = 0, n = [];
		for (let r = 0; r < e.length; ++r) {
			let i = e[r].index;
			for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
			t += e[r].attributes.position.count;
		}
		l.setIndex(n);
	}
	for (let e in o) {
		let t = we(o[e]);
		if (!t) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " attribute."), null;
		l.setAttribute(e, t);
	}
	for (let e in s) {
		let t = s[e][0].length;
		if (t !== 0) {
			l.morphAttributes = l.morphAttributes || {}, l.morphAttributes[e] = [];
			for (let n = 0; n < t; ++n) {
				let t = [];
				for (let r = 0; r < s[e].length; ++r) t.push(s[e][r][n]);
				let r = we(t);
				if (!r) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " morphAttribute."), null;
				l.morphAttributes[e].push(r);
			}
		}
	}
	return l;
}
function we(e) {
	let t, n, i, a = -1, o = 0;
	for (let r = 0; r < e.length; ++r) {
		let s = e[r];
		if (t === void 0 && (t = s.array.constructor), t !== s.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
		if (n === void 0 && (n = s.itemSize), n !== s.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
		if (i === void 0 && (i = s.normalized), i !== s.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
		if (a === -1 && (a = s.gpuType), a !== s.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
		o += s.count * n;
	}
	let s = new t(o), c = new r(s, n, i), l = 0;
	for (let t = 0; t < e.length; ++t) {
		let r = e[t];
		if (r.isInterleavedBufferAttribute) {
			let e = l / n;
			for (let t = 0, i = r.count; t < i; t++) for (let i = 0; i < n; i++) {
				let n = r.getComponent(t, i);
				c.setComponent(t + e, i, n);
			}
		} else s.set(r.array, l);
		l += r.count * n;
	}
	return a !== void 0 && (c.gpuType = a), c;
}
// src/library/seats/SeatBuilder.js
var Z = new e.Object3D(), Q = new e.Color(), Te = class {
	constructor(t) {
		this.scene = t, this.group = new e.Group(), this.group.name = "SeatsGroup", this.seatIndexMap = /* @__PURE__ */ new Map(), this.raycastTargets = [], this.proxyToSeats = /* @__PURE__ */ new Map(), this.hoverRing = null, this.selectedBeaconGroup = new e.Group(), this.selectedRings = [], this.ringGeo = null, this.ringMat = null, this.beaconMat = null, this.floorY = 0;
	}
	build(t, n) {
		this.dispose(), this.group = new e.Group(), this.group.name = "SeatsGroup", this.selectedBeaconGroup = new e.Group(), this.seatIndexMap.clear(), this.raycastTargets = [], this.proxyToSeats.clear(), this.floorY = t.dimensions.floorY;
		let r = /* @__PURE__ */ new Map();
		for (let e of t.seats) {
			let t = e.seatType || "standard";
			r.has(t) || r.set(t, []), r.get(t).push(e);
		}
		let i = new e.MeshStandardMaterial({
			color: "#1e293b",
			roughness: .38,
			metalness: .62
		}), a = new e.MeshPhysicalMaterial({
			color: "#ffffff",
			roughness: .65,
			metalness: .04,
			sheen: .35,
			sheenRoughness: .6
		}), o = new e.MeshStandardMaterial({
			color: "#94a3b8",
			roughness: .32,
			metalness: .52
		}), s = new e.MeshBasicMaterial({ visible: !1 });
		for (let [t, c] of r.entries()) {
			let { frameGeo: r, cushionGeo: l, detailGeo: u, proxyGeo: d } = this._createSeatGeometries(t), f = c.length, p = new e.InstancedMesh(r, i, f);
			p.castShadow = !0, p.receiveShadow = !0;
			let m = new e.InstancedMesh(l, a, f);
			m.castShadow = !0, m.receiveShadow = !0, m.instanceColor = new e.InstancedBufferAttribute(new Float32Array(f * 3), 3);
			let h = new e.InstancedMesh(u, o, f), g = new e.InstancedMesh(d, s, f);
			g.layers.set(1), g.userData.seatType = t, c.forEach((r, i) => {
				let a = r.widthM / .45, o = r.heightM / .92, s = r.depthM / .52;
				Z.position.set(r.x, this.floorY, r.z), Z.rotation.set(0, e.MathUtils.degToRad(r.orientation || 0), 0), Z.scale.set(a, o, s), Z.updateMatrix(), p.setMatrixAt(i, Z.matrix), m.setMatrixAt(i, Z.matrix), h.setMatrixAt(i, Z.matrix), g.setMatrixAt(i, Z.matrix);
				let c = n.getSeatColor(r.id);
				Q.set(c), m.setColorAt(i, Q), this.seatIndexMap.set(r.id, {
					type: t,
					cushionMesh: m,
					frameMesh: p,
					detailMesh: h,
					index: i,
					seat: r,
					scale: {
						sx: a,
						sy: o,
						sz: s
					}
				});
			}), p.instanceMatrix.needsUpdate = !0, m.instanceMatrix.needsUpdate = !0, m.instanceColor.needsUpdate = !0, h.instanceMatrix.needsUpdate = !0, g.instanceMatrix.needsUpdate = !0, p.computeBoundingSphere(), m.computeBoundingSphere(), h.computeBoundingSphere(), g.computeBoundingSphere(), this.group.add(p, m, h, g), this.raycastTargets.push(g), this.proxyToSeats.set(g, c);
		}
		this.ringGeo = new e.RingGeometry(.28, .34, 28), this.ringGeo.rotateX(-Math.PI / 2), this.ringMat = new e.MeshBasicMaterial({
			color: "#38bdf8",
			transparent: !0,
			opacity: .9,
			side: e.DoubleSide,
			depthWrite: !1
		}), this.hoverRing = new e.Mesh(this.ringGeo, this.ringMat), this.hoverRing.visible = !1, this.group.add(this.hoverRing), this.beaconMat = new e.MeshBasicMaterial({
			color: "#60a5fa",
			transparent: !0,
			opacity: .95,
			side: e.DoubleSide,
			depthWrite: !1
		}), this.group.add(this.selectedBeaconGroup), this.scene.add(this.group), this.refreshSelectionMarkers(n);
	}
	_createSeatGeometries(t) {
		let n = t === "suite", r = t === "lie-flat", i = t === "recliner", a = [], o = [], s = [], c = new e.BoxGeometry(.035, .24, .32);
		c.translate(-.15, .12, .02);
		let l = new e.BoxGeometry(.035, .24, .32);
		l.translate(.15, .12, .02);
		let u = new e.BoxGeometry(.4, .04, .42);
		if (u.translate(0, .24, .02), a.push(c, l, u), n || r) {
			let t = new e.BoxGeometry(.46, .98, .045);
			t.translate(0, .49, .26);
			let r = new e.BoxGeometry(.04, .78, .56);
			if (r.translate(-.23, .39, 0), a.push(t, r), n) {
				let t = new e.BoxGeometry(.04, .78, .42);
				t.translate(.23, .39, .07);
				let n = new e.BoxGeometry(.32, .26, .22);
				n.translate(0, .13, -.34), a.push(t, n);
			}
		}
		let d = new e.BoxGeometry(.39, .11, .43);
		d.translate(0, .31, -.01), o.push(d);
		let f = n ? .32 : r ? .28 : i ? .2 : .14, p = n ? .62 : r ? .58 : .54, m = new e.BoxGeometry(.37, p, .09);
		m.rotateX(f), m.translate(0, .33 + p * .46, .17), o.push(m);
		let h = new e.BoxGeometry(.27, .16, .09);
		if (h.rotateX(f * .7), h.translate(0, .33 + p + .06, .21), o.push(h), n || r) {
			let t = new e.BoxGeometry(.32, .07, .22);
			t.translate(0, .29, -.34), o.push(t);
		}
		let g = new e.BoxGeometry(.045, .045, .34);
		g.translate(-.2, .45, .02);
		let _ = new e.BoxGeometry(.045, .045, .34);
		_.translate(.2, .45, .02);
		let v = new e.BoxGeometry(.32, .025, .05);
		v.translate(0, .375, .04);
		let y = new e.BoxGeometry(.06, .032, .06);
		y.translate(0, .38, .04);
		let b = new e.BoxGeometry(.24, .15, .018);
		if (b.rotateX(f), b.translate(0, .68, .23), s.push(g, _, v, y, b), i) {
			let t = new e.BoxGeometry(.34, .05, .22);
			t.rotateX(-.65), t.translate(0, .24, -.25), s.push(t);
		}
		let x = Ce(a), S = Ce(o), C = Ce(s);
		a.forEach((e) => e.dispose()), o.forEach((e) => e.dispose()), s.forEach((e) => e.dispose());
		let w = new e.BoxGeometry(.46, .98, .56);
		return w.translate(0, .49, 0), {
			frameGeo: x,
			cushionGeo: S,
			detailGeo: C,
			proxyGeo: w
		};
	}
	refreshColors(e, t = null) {
		for (let [n, r] of this.seatIndexMap.entries()) {
			let i = e.getSeatColor(n);
			Q.set(i), t === n && Q.offsetHSL(0, .05, .14), r.cushionMesh.setColorAt(r.index, Q);
		}
		for (let e of this.seatIndexMap.values()) e.cushionMesh.instanceColor.needsUpdate = !0;
		this.refreshSelectionMarkers(e);
	}
	updateSeatVisual(e, t) {
		let n = String(e).toUpperCase(), r = this.seatIndexMap.get(n);
		r && (Q.set(t.getSeatColor(n)), r.cushionMesh.setColorAt(r.index, Q), r.cushionMesh.instanceColor.needsUpdate = !0, this.refreshSelectionMarkers(t));
	}
	refreshSelectionMarkers(t) {
		for (; this.selectedBeaconGroup.children.length > 0;) this.selectedBeaconGroup.remove(this.selectedBeaconGroup.children[0]);
		for (let n of t.selectedIds) {
			let t = this.seatIndexMap.get(n);
			if (!t) continue;
			let r = new e.Mesh(this.ringGeo, this.beaconMat);
			r.position.set(t.seat.x, this.floorY + .02, t.seat.z), r.scale.set(t.scale.sx * .95, 1, t.scale.sz * 1.05), this.selectedBeaconGroup.add(r);
		}
	}
	setHoveredSeat(e, t) {
		if (!this.hoverRing) return;
		if (!e) {
			this.hoverRing.visible = !1, this.refreshColors(t, null);
			return;
		}
		let n = String(e).toUpperCase(), r = this.seatIndexMap.get(n);
		r ? (this.hoverRing.position.set(r.seat.x, this.floorY + .025, r.seat.z), this.hoverRing.scale.set(r.scale.sx, 1, r.scale.sz), this.hoverRing.visible = !0, this.refreshColors(t, n)) : this.hoverRing.visible = !1;
	}
	resolveHit(e) {
		if (!e || !e.object || e.instanceId == null) return null;
		let t = this.proxyToSeats.get(e.object);
		return t && t[e.instanceId] || null;
	}
	dispose() {
		this.group.parent && this.group.parent.remove(this.group), ee(this.group), this.group.clear(), this.seatIndexMap.clear(), this.raycastTargets = [], this.proxyToSeats.clear(), this.hoverRing = null;
	}
}, Ee = {
	available: "#22c55e",
	selected: "#2563eb",
	booked: "#dc2626",
	occupied: "#dc2626",
	reserved: "#f59e0b",
	unavailable: "#64748b",
	blocked: "#475569",
	"extra-legroom": "#06b6d4",
	"exit-row": "#0ea5e9",
	premium: "#eab308"
}, De = /* @__PURE__ */ new Set([
	"booked",
	"occupied",
	"reserved",
	"blocked",
	"unavailable"
]), $ = {
	available: "Available",
	selected: "Selected",
	booked: "Booked",
	occupied: "Occupied",
	reserved: "Reserved",
	unavailable: "Unavailable",
	blocked: "Blocked",
	"extra-legroom": "Extra Legroom",
	"exit-row": "Exit Row",
	premium: "Premium Seat"
}, Oe = class {
	constructor(e = {}) {
		this.seatsById = /* @__PURE__ */ new Map(), this.orderedSeatIds = [], this.selectedIds = /* @__PURE__ */ new Set(), this.maxSeats = 1, this.allowMultiSelection = !0, this.allowSelectUnavailable = !1, this.statusColors = { ...Ee }, this.currency = "USD", this.locale = "en-US", this.configure(e);
	}
	configure(e = {}) {
		let t = e.passengers || {}, n = Math.max(1, Number(t.count ?? 1)), r = Math.max(1, Number(t.maxSeatsPerPassenger ?? 1));
		this.maxSeats = e.passengers?.maxTotalSeats == null ? n * r : Math.max(1, Number(e.passengers.maxTotalSeats));
		let i = e.features || {};
		this.allowMultiSelection = i.enableMultiSelection !== !1, this.allowSelectUnavailable = !!i.allowSelectUnavailable, this.allowMultiSelection || (this.maxSeats = 1);
		let a = e.appearance?.seatColors || {};
		this.statusColors = {
			...Ee,
			...a
		}, e.flight?.currency && (this.currency = e.flight.currency), e.appearance?.locale && (this.locale = e.appearance.locale);
	}
	loadSeats(e = []) {
		let t = new Set(this.selectedIds);
		this.seatsById.clear(), this.orderedSeatIds = [], this.selectedIds.clear();
		for (let n of e) {
			let e = String(n.id).toUpperCase(), r = {
				...n,
				id: e
			};
			this.seatsById.set(e, r), this.orderedSeatIds.push(e), (r.status === "selected" || t.has(e) && this.isSelectable(r)) && this.selectedIds.add(e);
		}
	}
	isSelectable(e) {
		return e ? this.allowSelectUnavailable ? !0 : !De.has(String(e.status).toLowerCase()) : !1;
	}
	getEffectiveStatus(e) {
		let t = String(e).toUpperCase();
		if (this.selectedIds.has(t)) return "selected";
		let n = this.seatsById.get(t);
		return n ? n.status : "unavailable";
	}
	getSeatColor(e) {
		let t = String(e).toUpperCase(), n = this.getEffectiveStatus(t);
		if (this.statusColors[n]) return this.statusColors[n];
		let r = this.seatsById.get(t);
		return r?.sectionColor && n === "available" ? r.sectionColor : this.statusColors.available;
	}
	select(e) {
		let t = String(e).toUpperCase(), n = this.seatsById.get(t);
		if (!n) return {
			ok: !1,
			reason: `Seat ${t} does not exist.`
		};
		if (this.selectedIds.has(t)) return {
			ok: !0,
			seat: this.serializeSeat(n),
			alreadySelected: !0
		};
		if (!this.isSelectable(n)) return {
			ok: !1,
			reason: `Seat ${t} is ${$[n.status] || n.status} and cannot be selected.`
		};
		let r = null;
		if (this.selectedIds.size >= this.maxSeats) {
			if (this.maxSeats === 1) {
				let e = [...this.selectedIds][0];
				this.selectedIds.delete(e);
				let t = this.seatsById.get(e);
				t && (r = this.serializeSeat(t));
			} else return {
				ok: !1,
				reason: `Maximum of ${this.maxSeats} seat${this.maxSeats > 1 ? "s" : ""} allowed for this booking.`
			};
		}
		return this.selectedIds.add(t), {
			ok: !0,
			seat: this.serializeSeat(n),
			replacedSeat: r
		};
	}
	deselect(e) {
		let t = String(e).toUpperCase();
		if (!this.selectedIds.has(t)) return { ok: !1 };
		this.selectedIds.delete(t);
		let n = this.seatsById.get(t);
		return {
			ok: !0,
			seat: n ? this.serializeSeat(n) : { id: t }
		};
	}
	toggle(e) {
		let t = String(e).toUpperCase();
		return this.selectedIds.has(t) ? {
			action: "deselect",
			...this.deselect(t)
		} : {
			action: "select",
			...this.select(t)
		};
	}
	updateStatus(e, t, n = {}) {
		let r = String(e).toUpperCase(), i = this.seatsById.get(r);
		if (!i) return { ok: !1 };
		let a = String(t).toLowerCase();
		i.status = a, n.price !== void 0 && (i.price = Number(n.price)), n.metadata && (i.metadata = {
			...i.metadata,
			...n.metadata
		});
		let o = !1;
		return a === "selected" ? this.selectedIds.size < this.maxSeats && this.selectedIds.add(r) : this.selectedIds.has(r) && !this.isSelectable(i) && (this.selectedIds.delete(r), o = !0), {
			ok: !0,
			seat: this.serializeSeat(i),
			deselected: o
		};
	}
	resetSelection() {
		let e = this.getSelectedSeats();
		return this.selectedIds.clear(), e;
	}
	getSeat(e) {
		if (!e) return null;
		let t = this.seatsById.get(String(e).toUpperCase());
		return t ? this.serializeSeat(t) : null;
	}
	getRawSeat(e) {
		return e && this.seatsById.get(String(e).toUpperCase()) || null;
	}
	getSelectedSeats() {
		let e = [];
		for (let t of this.selectedIds) {
			let n = this.seatsById.get(t);
			n && e.push(this.serializeSeat(n));
		}
		return e;
	}
	getTotalPrice() {
		let e = 0;
		for (let t of this.selectedIds) {
			let n = this.seatsById.get(t);
			n && (e += Number(n.price || 0));
		}
		return e;
	}
	serializeSeat(e) {
		let t = this.selectedIds.has(e.id) ? "selected" : e.status;
		return {
			id: e.id,
			row: e.row,
			column: e.column,
			class: e.class,
			className: e.className,
			seatType: e.seatType,
			status: t,
			statusLabel: $[t] || t,
			selectable: this.isSelectable(e),
			price: e.price,
			currency: this.currency,
			position: e.position,
			side: e.side,
			legroom: e.legroom,
			isExitRow: e.isExitRow,
			isExtraLegroom: e.isExtraLegroom,
			features: [...e.features || []],
			metadata: { ...e.metadata || {} }
		};
	}
}, ke = class {
	constructor(e, t) {
		this.mountTarget = e, this.handlers = t, this.root = document.createElement("div"), this.root.className = "fsp-root", this.root.setAttribute("role", "region"), this.root.setAttribute("aria-label", "3D Airplane Seat Selection"), this.canvasMount = null, this.els = {}, this._toastTimer = null, this._collapsed = !1, this._inspectedSeatId = null, this._renderShell(), this.mountTarget.appendChild(this.root);
	}
	_renderShell() {
		this.root.innerHTML = "\n      <div class=\"fsp-canvas-mount\" data-fsp=\"canvas\"></div>\n\n      <header class=\"fsp-topbar\" data-fsp=\"topbar\">\n        <div class=\"fsp-flight-brand\">\n          <div class=\"fsp-airline-logo\" data-fsp=\"airlineLogo\">AV</div>\n          <div class=\"fsp-flight-meta\">\n            <div class=\"fsp-airline-name\" data-fsp=\"airlineName\">Airline</div>\n            <div class=\"fsp-flight-sub\">\n              <span class=\"fsp-mono\" data-fsp=\"flightNumber\">FL100</span>\n              <span aria-hidden=\"true\">·</span>\n              <span data-fsp=\"aircraftModel\">Aircraft</span>\n              <span aria-hidden=\"true\">·</span>\n              <span data-fsp=\"flightDate\">Today</span>\n            </div>\n          </div>\n        </div>\n\n        <div class=\"fsp-route\" data-fsp=\"route\">\n          <div class=\"fsp-route-city\">\n            <span class=\"fsp-airport-code\" data-fsp=\"depCode\">DEP</span>\n            <span class=\"fsp-city-label\" data-fsp=\"depCity\">Departure</span>\n          </div>\n          <div class=\"fsp-route-track\">\n            <span class=\"fsp-route-duration\" data-fsp=\"duration\">0h 00m</span>\n            <div class=\"fsp-route-line\">\n              <span class=\"fsp-route-plane\" aria-hidden=\"true\">✈</span>\n            </div>\n            <span class=\"fsp-route-times\" data-fsp=\"times\">--:-- → --:--</span>\n          </div>\n          <div class=\"fsp-route-city fsp-align-right\">\n            <span class=\"fsp-airport-code\" data-fsp=\"arrCode\">ARR</span>\n            <span class=\"fsp-city-label\" data-fsp=\"arrCity\">Arrival</span>\n          </div>\n        </div>\n\n        <div class=\"fsp-top-actions\">\n          <select class=\"fsp-select\" data-fsp=\"qualitySelect\" aria-label=\"Rendering quality\">\n            <option value=\"high\">High 3D</option>\n            <option value=\"medium\">Medium 3D</option>\n            <option value=\"low\">Eco 3D</option>\n          </select>\n          <button type=\"button\" class=\"fsp-icon-btn\" data-fsp=\"themeBtn\" aria-label=\"Toggle color theme\">Theme</button>\n          <button type=\"button\" class=\"fsp-icon-btn\" data-fsp=\"fullscreenBtn\" aria-label=\"Toggle fullscreen\">Expand</button>\n          <button type=\"button\" class=\"fsp-icon-btn\" data-fsp=\"closeBtn\" aria-label=\"Close seat selector\" style=\"display:none\">Close</button>\n        </div>\n      </header>\n\n      <div class=\"fsp-toast\" data-fsp=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n\n      <aside class=\"fsp-inspector\" data-fsp=\"inspector\" aria-label=\"Selected seat details\">\n        <div class=\"fsp-inspector-head\">\n          <div>\n            <div class=\"fsp-inspector-title\" data-fsp=\"inspSeat\">Seat 12A</div>\n            <div class=\"fsp-inspector-sub\" data-fsp=\"inspClass\">Economy · Window</div>\n          </div>\n          <button type=\"button\" class=\"fsp-close-sm\" data-fsp=\"inspClose\" aria-label=\"Close seat details\">×</button>\n        </div>\n        <div class=\"fsp-inspector-grid\">\n          <div>\n            <div class=\"fsp-kv-label\">Status</div>\n            <div class=\"fsp-kv-val fsp-status-inline\">\n              <span class=\"fsp-swatch\" data-fsp=\"inspSwatch\"></span>\n              <span data-fsp=\"inspStatus\">Available</span>\n            </div>\n          </div>\n          <div>\n            <div class=\"fsp-kv-label\">Price</div>\n            <div class=\"fsp-kv-val fsp-mono\" data-fsp=\"inspPrice\">$180</div>\n          </div>\n          <div>\n            <div class=\"fsp-kv-label\">Legroom</div>\n            <div class=\"fsp-kv-val\" data-fsp=\"inspLegroom\">32 in</div>\n          </div>\n          <div>\n            <div class=\"fsp-kv-label\">Position</div>\n            <div class=\"fsp-kv-val\" data-fsp=\"inspPos\">Window</div>\n          </div>\n        </div>\n        <ul class=\"fsp-features-list\" data-fsp=\"inspFeatures\"></ul>\n        <div class=\"fsp-inspector-actions\">\n          <button type=\"button\" class=\"fsp-btn fsp-btn-primary\" style=\"flex:1\" data-fsp=\"inspToggleBtn\">Select Seat</button>\n          <button type=\"button\" class=\"fsp-btn fsp-btn-secondary\" data-fsp=\"inspWindowBtn\">Window View</button>\n        </div>\n      </aside>\n\n      <div class=\"fsp-tooltip\" data-fsp=\"tooltip\" role=\"tooltip\"></div>\n\n      <div class=\"fsp-dock-wrap\" data-fsp=\"dockWrap\">\n        <button type=\"button\" class=\"fsp-dock-toggle\" data-fsp=\"dockToggle\" aria-expanded=\"true\">\n          ▾ Hide Controls\n        </button>\n        <div class=\"fsp-dock\">\n          <div class=\"fsp-dock-row\">\n            <div class=\"fsp-seg-group\" role=\"tablist\" aria-label=\"Camera views\" data-fsp=\"camModes\">\n              <button type=\"button\" class=\"fsp-seg-btn fsp-active\" data-cam=\"overview\">Cabin View</button>\n              <button type=\"button\" class=\"fsp-seg-btn\" data-cam=\"walk\">Walk Aisle</button>\n              <button type=\"button\" class=\"fsp-seg-btn\" data-cam=\"exterior\">Exterior Sky</button>\n              <button type=\"button\" class=\"fsp-seg-btn\" data-cam=\"window\">Window View</button>\n            </div>\n\n            <div class=\"fsp-section-jumps\" data-fsp=\"sectionJumps\"></div>\n\n            <div class=\"fsp-seg-group\" aria-label=\"Move along cabin\">\n              <button type=\"button\" class=\"fsp-seg-btn\" data-fsp=\"dollyFwd\" title=\"Move forward toward cockpit\">▲ Forward</button>\n              <button type=\"button\" class=\"fsp-seg-btn\" data-fsp=\"dollyAft\" title=\"Move aft toward tail\">▼ Aft</button>\n            </div>\n          </div>\n\n          <div class=\"fsp-dock-divider\"></div>\n\n          <div class=\"fsp-dock-row\">\n            <div class=\"fsp-legend\" data-fsp=\"legend\"></div>\n\n            <div class=\"fsp-summary\">\n              <div class=\"fsp-selected-list\" data-fsp=\"selectedList\"></div>\n              <div class=\"fsp-total-box\">\n                <span class=\"fsp-total-label\" data-fsp=\"paxCounter\">0 / 1 Seats</span>\n                <span class=\"fsp-total-price\" data-fsp=\"totalPrice\">$0</span>\n              </div>\n              <button type=\"button\" class=\"fsp-btn fsp-btn-secondary\" data-fsp=\"resetBtn\">Reset</button>\n              <button type=\"button\" class=\"fsp-btn fsp-btn-primary\" data-fsp=\"confirmBtn\" disabled>Confirm Seats</button>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"fsp-overlay-state\" data-fsp=\"loadingState\">\n        <div class=\"fsp-spinner\" aria-hidden=\"true\"></div>\n        <div style=\"font-weight:600;font-size:15px;\">Preparing 3D Aircraft Cabin</div>\n        <div style=\"font-size:13px;color:var(--fsp-text-muted);\">Building seats, windows, and atmospheric sky</div>\n      </div>\n\n      <div class=\"fsp-overlay-state fsp-hidden\" data-fsp=\"errorState\">\n        <div style=\"font-weight:700;font-size:17px;\" data-fsp=\"errorTitle\">3D View Unavailable</div>\n        <div style=\"font-size:13.5px;color:var(--fsp-text-muted);max-width:420px;\" data-fsp=\"errorMessage\">\n          WebGL rendering could not be initialized in this browser environment.\n        </div>\n      </div>\n    ", this.root.querySelectorAll("[data-fsp]").forEach((e) => {
			this.els[e.getAttribute("data-fsp")] = e;
		}), this.canvasMount = this.els.canvas, this._bindEvents();
	}
	_bindEvents() {
		this.els.themeBtn.addEventListener("click", () => {
			let e = this.root.getAttribute("data-theme") === "light" ? "dark" : "light";
			this.handlers.onThemeChange?.(e);
		}), this.els.qualitySelect.addEventListener("change", (e) => {
			this.handlers.onQualityChange?.(e.target.value);
		}), this.els.fullscreenBtn.addEventListener("click", () => {
			this.handlers.onFullscreenToggle?.();
		}), this.els.closeBtn.addEventListener("click", () => {
			this.handlers.onClose?.();
		}), this.els.dockToggle.addEventListener("click", () => {
			this._collapsed = !this._collapsed, this.els.dockWrap.classList.toggle("fsp-collapsed", this._collapsed), this.els.dockToggle.textContent = this._collapsed ? "▴ Show Controls" : "▾ Hide Controls", this.els.dockToggle.setAttribute("aria-expanded", String(!this._collapsed));
		}), this.els.camModes.addEventListener("click", (e) => {
			let t = e.target.closest("[data-cam]");
			if (!t) return;
			let n = t.getAttribute("data-cam");
			this.setActiveCameraMode(n), this.handlers.onCameraMode?.(n);
		}), this.els.dollyFwd.addEventListener("click", () => this.handlers.onDolly?.(-3.2)), this.els.dollyAft.addEventListener("click", () => this.handlers.onDolly?.(3.2)), this.els.inspClose.addEventListener("click", () => this.hideInspector()), this.els.inspToggleBtn.addEventListener("click", () => {
			this._inspectedSeatId && this.handlers.onToggleSeat?.(this._inspectedSeatId);
		}), this.els.inspWindowBtn.addEventListener("click", () => {
			this._inspectedSeatId && this.handlers.onWindowViewSeat?.(this._inspectedSeatId);
		}), this.els.resetBtn.addEventListener("click", () => this.handlers.onReset?.()), this.els.confirmBtn.addEventListener("click", () => this.handlers.onConfirm?.());
	}
	setAppearance(e = {}, t = !1) {
		let n = e.theme === "light" ? "light" : "dark";
		this.root.setAttribute("data-theme", n), this.els.themeBtn.textContent = n === "dark" ? "Light" : "Dark", e.quality && (this.els.qualitySelect.value = e.quality), this.root.classList.toggle("fsp-modal", !!t), this.els.closeBtn.style.display = t ? "inline-flex" : "none";
	}
	setModalOpen(e) {
		this.root.classList.toggle("fsp-hidden", !e);
	}
	updateFlight(e = {}, t = {}) {
		let n = e.airline || "Airline";
		if (this.els.airlineName.textContent = n, this.els.flightNumber.textContent = e.number || "FL001", this.els.aircraftModel.textContent = e.aircraft || `${t.manufacturer || ""} ${t.model || ""}`.trim() || "Jetliner", this.els.flightDate.textContent = e.date || "Direct Flight", e.airlineLogo) this.els.airlineLogo.innerHTML = `<img src="${k(e.airlineLogo)}" alt="${k(n)}" />`;
		else {
			let e = n.split(/\s+/).map((e) => e[0]).join("").slice(0, 2).toUpperCase();
			this.els.airlineLogo.textContent = e || "AV";
		}
		this.els.depCode.textContent = e.departure || "DEP", this.els.depCity.textContent = e.departureCity || e.departureAirport || "Departure", this.els.arrCode.textContent = e.arrival || "ARR", this.els.arrCity.textContent = e.arrivalCity || e.arrivalAirport || "Arrival", this.els.duration.textContent = e.duration || "Nonstop", e.departureTime || e.arrivalTime ? this.els.times.textContent = `${e.departureTime || "--:--"} → ${e.arrivalTime || "--:--"}` : this.els.times.textContent = e.departure && e.arrival ? `${e.departure} → ${e.arrival}` : "";
	}
	updateLayoutControls(e, t) {
		let n = e.sections.map((e) => {
			let t = document.createElement("button");
			return t.type = "button", t.className = "fsp-jump-btn", t.innerHTML = `<span class="fsp-swatch" style="background:${k(e.color)}"></span><span>${k(e.name)}</span>`, t.addEventListener("click", () => {
				this.setActiveCameraMode("overview"), this.handlers.onSectionJump?.(e.id);
			}), t;
		});
		this.els.sectionJumps.replaceChildren(...n);
		let r = [
			{
				key: "available",
				label: "Available"
			},
			{
				key: "selected",
				label: "Selected"
			},
			{
				key: "booked",
				label: "Booked"
			},
			{
				key: "reserved",
				label: "Reserved"
			},
			{
				key: "extra-legroom",
				label: "Extra Legroom"
			},
			{
				key: "premium",
				label: "Premium"
			},
			{
				key: "unavailable",
				label: "Unavailable"
			}
		];
		this.els.legend.innerHTML = r.map((e) => `
        <span class="fsp-legend-item">
          <span class="fsp-swatch" style="background:${k(t[e.key] || "#64748b")}"></span>
          <span>${k(e.label)}</span>
        </span>
      `).join("");
	}
	setActiveCameraMode(e) {
		this.els.camModes.querySelectorAll("[data-cam]").forEach((t) => {
			t.classList.toggle("fsp-active", t.getAttribute("data-cam") === e);
		});
	}
	updateSelectionSummary(e, t = !0) {
		let n = e.getSelectedSeats(), r = e.getTotalPrice();
		this.els.paxCounter.textContent = `${n.length} / ${e.maxSeats} Selected`, this.els.totalPrice.textContent = t ? D(r, e.currency, e.locale) : `${n.length} Seat${n.length === 1 ? "" : "s"}`, this.els.confirmBtn.disabled = n.length === 0, this.els.resetBtn.disabled = n.length === 0;
		let i = n.map((n) => {
			let r = document.createElement("span");
			r.className = "fsp-seat-chip";
			let i = t ? ` · ${D(n.price, e.currency, e.locale)}` : "";
			r.innerHTML = `<span>${k(n.id)}${k(i)}</span>`;
			let a = document.createElement("button");
			return a.type = "button", a.className = "fsp-chip-remove", a.setAttribute("aria-label", `Remove seat ${n.id}`), a.textContent = "×", a.addEventListener("click", () => this.handlers.onDeselectSeat?.(n.id)), r.appendChild(a), r;
		});
		if (this.els.selectedList.replaceChildren(...i), this._inspectedSeatId) {
			let n = e.getSeat(this._inspectedSeatId);
			n && this.showInspector(n, e, t);
		}
	}
	showInspector(e, t, n = !0) {
		if (!e) return;
		this._inspectedSeatId = e.id;
		let r = e.status === "selected", i = t.getSeatColor(e.id);
		this.els.inspSeat.textContent = `Seat ${e.id}`, this.els.inspClass.textContent = `${e.className} · Row ${e.row}`, this.els.inspSwatch.style.background = i, this.els.inspStatus.textContent = $[e.status] || e.status, this.els.inspPrice.textContent = n ? D(e.price, t.currency, t.locale) : "Included", this.els.inspLegroom.textContent = e.legroom || "Standard", this.els.inspPos.textContent = e.position.charAt(0).toUpperCase() + e.position.slice(1), this.els.inspFeatures.innerHTML = (e.features || []).slice(0, 4).map((e) => `<li>· ${k(e)}</li>`).join(""), this.els.inspToggleBtn.textContent = r ? "Deselect Seat" : e.selectable ? "Select Seat" : "Unavailable", this.els.inspToggleBtn.disabled = !r && !e.selectable, this.els.inspector.classList.add("fsp-open");
	}
	hideInspector() {
		this._inspectedSeatId = null, this.els.inspector.classList.remove("fsp-open");
	}
	showTooltip(e, t, n, r, i = !0) {
		if (!e) {
			this.hideTooltip();
			return;
		}
		let a = this.root.getBoundingClientRect(), o = Math.min(a.width - 190, Math.max(12, t - a.left + 14)), s = Math.min(a.height - 80, Math.max(12, n - a.top - 14)), c = i ? D(e.price, r.currency, r.locale) : "", l = $[e.status] || e.status, u = e.position.charAt(0).toUpperCase() + e.position.slice(1);
		this.els.tooltip.innerHTML = `
      <div class="fsp-tooltip-row">
        <span class="fsp-tooltip-seat">Seat ${k(e.id)}</span>
        <span class="fsp-mono" style="font-weight:600">${k(c)}</span>
      </div>
      <div class="fsp-tooltip-meta">
        ${k(e.className)} · ${k(u)} · ${k(l)}
      </div>
    `, this.els.tooltip.style.left = `${o}px`, this.els.tooltip.style.top = `${s}px`, this.els.tooltip.classList.add("fsp-visible"), this.canvasMount.classList.add("fsp-pointer");
	}
	hideTooltip() {
		this.els.tooltip.classList.remove("fsp-visible"), this.canvasMount.classList.remove("fsp-pointer");
	}
	showToast(e, t = "info") {
		e && (clearTimeout(this._toastTimer), this.els.toast.textContent = e, this.els.toast.setAttribute("data-kind", t), this.els.toast.classList.add("fsp-show"), this._toastTimer = setTimeout(() => {
			this.els.toast.classList.remove("fsp-show");
		}, 3e3));
	}
	setLoading(e) {
		this.els.loadingState.classList.toggle("fsp-hidden", !e);
	}
	showError(e, t) {
		this.els.loadingState.classList.add("fsp-hidden"), this.els.errorTitle.textContent = e || "Unable to render 3D cabin", this.els.errorMessage.textContent = t || "WebGL is unavailable or encountered an error.", this.els.errorState.classList.remove("fsp-hidden");
	}
	hideError() {
		this.els.errorState.classList.add("fsp-hidden");
	}
	dispose() {
		clearTimeout(this._toastTimer), this.root.remove();
	}
};
// src/library/utils/webgl.js
function Ae() {
	try {
		let e = document.createElement("canvas"), t = e.getContext("webgl2") || e.getContext("webgl") || e.getContext("experimental-webgl");
		return t ? (t.getExtension("WEBGL_lose_context")?.loseContext(), !0) : !1;
	} catch {
		return !1;
	}
}
function je() {
	try {
		let e = document.createElement("canvas"), t = e.getContext("webgl2") || e.getContext("webgl");
		if (!t) return !0;
		let n = t.getExtension("WEBGL_debug_renderer_info"), r = n ? n.UNMASKED_RENDERER_WEBGL : t.RENDERER, i = String(t.getParameter(r) || "");
		return t.getExtension("WEBGL_lose_context")?.loseContext(), /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(i);
	} catch {
		return !1;
	}
}
function Me(e, t) {
	if (t) return {
		pixelRatio: 1,
		antialias: !1,
		shadows: !1,
		shadowMapSize: 512,
		cloudCount: e === "low" ? 28 : 48,
		maxAnisotropy: 1,
		seatSegments: 8
	};
	switch (e) {
		case "low": return {
			pixelRatio: 1,
			antialias: !1,
			shadows: !1,
			shadowMapSize: 512,
			cloudCount: 36,
			maxAnisotropy: 2,
			seatSegments: 6
		};
		case "medium": return {
			pixelRatio: Math.min(window.devicePixelRatio || 1, 1.5),
			antialias: !0,
			shadows: !0,
			shadowMapSize: 1024,
			cloudCount: 64,
			maxAnisotropy: 4,
			seatSegments: 10
		};
		default: return {
			pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
			antialias: !0,
			shadows: !0,
			shadowMapSize: 2048,
			cloudCount: 96,
			maxAnisotropy: 8,
			seatSegments: 12
		};
	}
}
// src/library/core/FlightSeatPicker.js
var Ne = {
	container: null,
	mode: "embedded",
	useShadowDom: !1,
	flight: {
		number: "AV101",
		airline: "AeroVista",
		airlineLogo: "",
		departure: "JFK",
		arrival: "LHR",
		departureAirport: "John F. Kennedy Intl",
		arrivalAirport: "London Heathrow",
		departureCity: "New York",
		arrivalCity: "London",
		date: "15 Dec 2026",
		departureTime: "19:40",
		arrivalTime: "07:35",
		duration: "6h 55m",
		aircraft: "",
		currency: "USD"
	},
	aircraft: {
		preset: "boeing-787",
		customConfiguration: null
	},
	passengers: {
		count: 1,
		maxSeatsPerPassenger: 1
	},
	cabinClasses: null,
	seats: [],
	appearance: {
		theme: "dark",
		background: "sky",
		quality: "high",
		accentColor: "#0ea5e9",
		seatColors: {},
		enableAnimations: !0,
		locale: "en-US"
	},
	features: {
		enableCameraControls: !0,
		enableSeatSelection: !0,
		enableMultiSelection: !0,
		enableWindowView: !0,
		enableCloudEnvironment: !0,
		enableSeatPricing: !0,
		allowSelectUnavailable: !1
	},
	callbacks: {}
}, Pe = class {
	constructor(t = {}) {
		if (this.events = new Se(), this.config = E(Ne, t), this._bindCallbackShortcuts(this.config.callbacks), this.hostContainer = O(this.config.container), !this.hostContainer) {
			let e = /* @__PURE__ */ Error("FlightSeatPicker: Valid container selector or HTMLElement is required.");
			throw this.events.emit("error", {
				code: "INVALID_CONTAINER",
				message: e.message
			}), e;
		}
		this._destroyed = !1, this._isOpen = this.config.mode !== "modal", this._isSoftwareGl = je(), this._reducedMotion = j(), this._hoveredSeatId = null, this._frameId = 0, this._timerId = 0, this._lastHoverRaycast = 0, this._pointerDownPos = {
			x: 0,
			y: 0
		}, this._renderBusy = !1, this._renderDirty = !1, this._contextLost = !1;
		let n = this.hostContainer;
		this._shadowRoot = null, this.config.useShadowDom && this.hostContainer.attachShadow && (this._shadowRoot = this.hostContainer.attachShadow({ mode: "open" }), this._mirrorLibraryStylesToShadow(this._shadowRoot), n = document.createElement("div"), n.style.width = "100%", n.style.height = "100%", this._shadowRoot.appendChild(n)), this.configManager = new N(this.config), this.stateManager = new Oe(this.config), this.ui = new ke(n, {
			onThemeChange: (e) => this.setTheme(e),
			onQualityChange: (e) => this.setQuality(e),
			onFullscreenToggle: () => this._toggleFullscreen(),
			onClose: () => this.close(),
			onCameraMode: (e) => this.setCameraMode(e),
			onDolly: (e) => {
				this.cameraController?.dollyCabin(e), this._requestRender();
			},
			onSectionJump: (e) => this.jumpToSection(e),
			onToggleSeat: (e) => this._handleSeatActivation(e),
			onDeselectSeat: (e) => this.deselectSeat(e),
			onWindowViewSeat: (e) => this.lookOutWindow(e),
			onReset: () => this.resetSelection(),
			onConfirm: () => this._confirmSelection()
		}), this.ui.setAppearance(this.config.appearance, this.config.mode === "modal"), this.ui.setModalOpen(this._isOpen), this.scene = null, this.camera = null, this.renderer = null, this.clock = new e.Clock(), this.raycaster = new e.Raycaster(), this.raycaster.layers.set(1), this.pointerNdc = new e.Vector2(), this.skyEnv = null, this.cabinBuilder = null, this.seatBuilder = null, this.cameraController = null, this.layout = null, this._resizeObserver = null, this._init();
	}
	_bindCallbackShortcuts(e = {}) {
		for (let [t, n] of Object.entries({
			onSeatSelect: "seat:select",
			onSeatDeselect: "seat:deselect",
			onSelectionChange: "selection:change",
			onSeatStatusChange: "seat:statusChange",
			onConfirm: "confirm",
			onCancel: "cancel",
			onError: "error",
			onReady: "ready"
		})) typeof e[t] == "function" && this.events.on(n, e[t]);
	}
	_mirrorLibraryStylesToShadow(e) {
		let t = document.createElement("style"), n = "";
		for (let e of Array.from(document.styleSheets)) try {
			for (let t of Array.from(e.cssRules || [])) t.cssText && t.cssText.includes(".fsp-") && (n += t.cssText + "\n");
		} catch {}
		t.textContent = n, e.appendChild(t);
	}
	_init() {
		if (Ae()) try {
			this._initThree(), this._rebuildScene(!0), this._bindCanvasEvents(), this._observeResize(), this.ui.setLoading(!1), this.events.emit("ready", { layout: this.layout }), this._isOpen && this._startLoop();
		} catch (e) {
			this.ui.showError("3D Initialization Failed", e?.message || "Unexpected WebGL error."), this.events.emit("error", {
				code: "INIT_FAILED",
				message: e?.message || "Failed to initialize 3D scene",
				cause: e
			});
		}
		else {
			let e = "WebGL is disabled or unsupported in this browser.";
			this.ui.showError("3D Cabin Unavailable", e), this.events.emit("error", {
				code: "WEBGL_UNAVAILABLE",
				message: e
			});
		}
	}
	_initThree() {
		let t = this.ui.canvasMount, n = Math.max(1, t.clientWidth || this.hostContainer.clientWidth || 800), r = Math.max(1, t.clientHeight || this.hostContainer.clientHeight || 560), i = Me(this.config.appearance.quality, this._isSoftwareGl);
		this.scene = new e.Scene(), this.camera = new e.PerspectiveCamera(48, n / r, .1, 450), this.renderer = new e.WebGLRenderer({
			antialias: i.antialias,
			powerPreference: "high-performance"
		}), this.renderer.outputColorSpace = e.SRGBColorSpace, this.renderer.toneMapping = e.ACESFilmicToneMapping, this.renderer.toneMappingExposure = 1.08, this.renderer.setPixelRatio(i.pixelRatio), this.renderer.setSize(n, r), this.renderer.shadowMap.enabled = i.shadows, this.renderer.shadowMap.type = e.PCFSoftShadowMap, t.innerHTML = "", t.appendChild(this.renderer.domElement), this.skyEnv = new xe(this.scene, this.renderer), this.cabinBuilder = new te(this.scene, i.maxAnisotropy), this.seatBuilder = new Te(this.scene), this.cameraController = new ye(this.camera, this.renderer.domElement, {
			isSoftwareGl: this._isSoftwareGl,
			reducedMotion: this._reducedMotion,
			enableControls: this.config.features.enableCameraControls !== !1
		}), this.cameraController.onUserInteract = () => this._requestRender();
	}
	_rebuildScene(e = !1) {
		if (!this.scene || this._destroyed) return;
		let t = Me(this.config.appearance.quality, this._isSoftwareGl);
		this.layout = this.configManager.buildLayout(this.config), this.stateManager.configure(this.config), this.stateManager.loadSeats(this.layout.seats), this.skyEnv.build({
			background: this.config.appearance.background,
			theme: this.config.appearance.theme,
			cloudCount: t.cloudCount,
			enableClouds: this.config.features.enableCloudEnvironment !== !1,
			shadows: t.shadows,
			shadowMapSize: t.shadowMapSize
		}), this.cabinBuilder.build(this.layout, {
			theme: this.config.appearance.theme,
			accentColor: this.config.appearance.accentColor
		}), this.seatBuilder.build(this.layout, this.stateManager), this.cameraController.setLayout(this.layout, e), this.ui.updateFlight(this.config.flight, this.layout.aircraft), this.ui.updateLayoutControls(this.layout, this.stateManager.statusColors), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), !this._isSoftwareGl && this.renderer && this.renderer.compile(this.scene, this.camera), this._requestRender();
	}
	_bindCanvasEvents() {
		let e = this.renderer.domElement;
		this._onPointerDown = (e) => {
			this._pointerDownPos = {
				x: e.clientX,
				y: e.clientY
			};
		}, this._onPointerMove = (e) => {
			if (this._destroyed || this._contextLost) return;
			let t = performance.now();
			if (t - this._lastHoverRaycast < 40) return;
			this._lastHoverRaycast = t;
			let n = this._raycastSeat(e.clientX, e.clientY);
			if (n) {
				let t = this.stateManager.getSeat(n.id);
				this._hoveredSeatId !== n.id && (this._hoveredSeatId = n.id, this.seatBuilder.setHoveredSeat(n.id, this.stateManager), this.events.emit("seat:hover", t), this._requestRender()), this.ui.showTooltip(t, e.clientX, e.clientY, this.stateManager, this.config.features.enableSeatPricing !== !1);
			} else this._hoveredSeatId !== null && (this._hoveredSeatId = null, this.seatBuilder.setHoveredSeat(null, this.stateManager), this.ui.hideTooltip(), this.events.emit("seat:hover", null), this._requestRender());
		}, this._onPointerUp = (e) => {
			if (this._destroyed || this._contextLost) return;
			let t = e.clientX - this._pointerDownPos.x, n = e.clientY - this._pointerDownPos.y;
			if (Math.hypot(t, n) > 7) return;
			let r = this._raycastSeat(e.clientX, e.clientY);
			r && this._handleSeatClick(r.id);
		}, this._onPointerLeave = () => {
			this._hoveredSeatId !== null && (this._hoveredSeatId = null, this.seatBuilder.setHoveredSeat(null, this.stateManager), this.ui.hideTooltip(), this._requestRender());
		}, this._onContextLost = (e) => {
			e.preventDefault(), this._contextLost = !0, this._stopLoop(), this.ui.showError("WebGL Context Lost", "Graphics driver reset. Attempting automatic recovery."), this.events.emit("error", {
				code: "WEBGL_CONTEXT_LOST",
				message: "WebGL context lost"
			});
		}, this._onContextRestored = () => {
			this._contextLost = !1, this.ui.hideError(), this._rebuildScene(!1), this._startLoop();
		}, e.addEventListener("pointerdown", this._onPointerDown), e.addEventListener("pointermove", this._onPointerMove), e.addEventListener("pointerup", this._onPointerUp), e.addEventListener("pointerleave", this._onPointerLeave), e.addEventListener("webglcontextlost", this._onContextLost), e.addEventListener("webglcontextrestored", this._onContextRestored);
	}
	_raycastSeat(e, t) {
		if (!this.seatBuilder || this.seatBuilder.raycastTargets.length === 0) return null;
		let n = this.renderer.domElement.getBoundingClientRect();
		if (n.width === 0 || n.height === 0) return null;
		this.pointerNdc.x = (e - n.left) / n.width * 2 - 1, this.pointerNdc.y = -((t - n.top) / n.height) * 2 + 1, this.raycaster.setFromCamera(this.pointerNdc, this.camera);
		let r = this.raycaster.intersectObjects(this.seatBuilder.raycastTargets, !1);
		return r.length === 0 ? null : this.seatBuilder.resolveHit(r[0]);
	}
	_handleSeatClick(e) {
		let t = this.stateManager.getRawSeat(e), n = this.stateManager.getSeat(e);
		t && n && (this.cameraController.focusSeat(t, !1), this.cabinBuilder.setViewMode("seat"), this.ui.setActiveCameraMode("overview"), this.ui.showInspector(n, this.stateManager, this.config.features.enableSeatPricing !== !1), this.config.features.enableSeatSelection !== !1 && this._handleSeatActivation(e), this._requestRender());
	}
	_handleSeatActivation(e) {
		let t = this.stateManager.toggle(e);
		t.ok ? (t.replacedSeat && (this.seatBuilder.updateSeatVisual(t.replacedSeat.id, this.stateManager), this.events.emit("seat:deselect", t.replacedSeat)), this.seatBuilder.updateSeatVisual(e, this.stateManager), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), t.action === "select" ? this.events.emit("seat:select", t.seat) : this.events.emit("seat:deselect", t.seat), this.events.emit("selection:change", this.stateManager.getSelectedSeats()), this._requestRender()) : t.reason && this.ui.showToast(t.reason, "error");
	}
	_observeResize() {
		this._onResize = () => {
			if (!this.renderer || !this.camera || this._destroyed) return;
			let e = this.ui.canvasMount, t = Math.max(1, e.clientWidth), n = Math.max(1, e.clientHeight);
			this.camera.aspect = t / n, this.camera.updateProjectionMatrix(), this.renderer.setSize(t, n), this._requestRender();
		}, typeof ResizeObserver < "u" && (this._resizeObserver = new ResizeObserver(() => this._onResize()), this._resizeObserver.observe(this.ui.canvasMount)), window.addEventListener("resize", this._onResize);
	}
	_toggleFullscreen() {
		let e = this.ui.root;
		document.fullscreenElement ? document.exitFullscreen?.().catch(() => {}) : e.requestFullscreen?.().catch(() => {});
	}
	_confirmSelection() {
		let e = this.stateManager.getSelectedSeats(), t = {
			flight: { ...this.config.flight },
			aircraft: { ...this.layout.aircraft },
			selectedSeats: e,
			totalPrice: this.stateManager.getTotalPrice(),
			currency: this.stateManager.currency,
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		};
		this.events.emit("confirm", t), this.ui.showToast(`Confirmed ${e.length} seat${e.length === 1 ? "" : "s"}: ${e.map((e) => e.id).join(", ")}`);
	}
	_shouldContinuouslyAnimate() {
		let e = this.config.appearance.enableAnimations !== !1 && !this._reducedMotion, t = this.config.features.enableCloudEnvironment !== !1;
		return e && t && this.config.appearance.background !== "studio";
	}
	_startLoop() {
		if (this._stopLoop(), !this._destroyed && this._isOpen && !this._contextLost && this.renderer) {
			if (this.clock.getDelta(), this._shouldContinuouslyAnimate()) {
				let e = () => {
					if (this._destroyed || !this._isOpen || this._contextLost) return;
					let t = this.clock.getDelta();
					this.skyEnv?.update(t), this.cabinBuilder?.update(t), this.cameraController?.update(t), this.renderer.render(this.scene, this.camera), this._isSoftwareGl ? this._afterDraw(e) : this._frameId = requestAnimationFrame(e);
				};
				e();
			} else this._requestRender();
		}
	}
	_stopLoop() {
		this._frameId &&= (cancelAnimationFrame(this._frameId), 0), this._timerId &&= (clearTimeout(this._timerId), 0);
	}
	_requestRender() {
		!this._destroyed && this._isOpen && !this._contextLost && this.renderer && (this._shouldContinuouslyAnimate() && (this._frameId || this._timerId) || (this._renderBusy ? this._renderDirty = !0 : (this._renderBusy = !0, this._frameId = requestAnimationFrame(() => {
			this._renderDirty = !1;
			let e = this.clock.getDelta(), t = this.cabinBuilder?.update(e), n = this.cameraController?.update(e);
			this.renderer.render(this.scene, this.camera);
			let r = () => {
				this._renderBusy = !1, (this._renderDirty || t || n) && this._requestRender();
			};
			this._isSoftwareGl ? this._afterDraw(r) : r();
		}))));
	}
	_afterDraw(e) {
		try {
			let t = this.renderer.getContext();
			if (t && typeof t.fenceSync == "function") {
				let n = t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0);
				t.flush();
				let r = () => {
					this._destroyed || ((n && t.getSyncParameter(n, t.SYNC_STATUS)) === t.UNSIGNALED ? this._timerId = window.setTimeout(r, 5) : (n && t.deleteSync(n), this._timerId = window.setTimeout(e, 80)));
				};
				this._timerId = window.setTimeout(r, 5);
				return;
			}
		} catch {}
		this._timerId = window.setTimeout(e, 80);
	}
	open() {
		this._destroyed || (this._isOpen = !0, this.ui.setModalOpen(!0), this._onResize?.(), this._startLoop(), this.events.emit("open", {}));
	}
	close() {
		this._destroyed || (this._isOpen = !1, this._stopLoop(), this.ui.setModalOpen(!1), this.events.emit("close", {}), this.events.emit("cancel", { selectedSeats: this.getSelectedSeats() }));
	}
	setSeats(e = []) {
		this.config.seats = Array.isArray(e) ? e : [];
		let t = /* @__PURE__ */ new Map();
		for (let e of this.config.seats) {
			let n = e?.id || (e?.row != null && e?.column ? `${e.row}${e.column}` : null);
			n && t.set(String(n).toUpperCase(), e);
		}
		for (let e of this.layout.seats) {
			let n = t.get(e.id);
			n && (n.status && (e.status = String(n.status).toLowerCase()), n.price !== void 0 && (e.price = Number(n.price)), n.metadata && (e.metadata = { ...n.metadata }));
		}
		this.stateManager.loadSeats(this.layout.seats), this.seatBuilder.refreshColors(this.stateManager, this._hoveredSeatId), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), this._requestRender();
	}
	updateSeatStatus(e, t, n = {}) {
		let r = this.stateManager.updateStatus(e, t, n);
		return r.ok ? (this.seatBuilder.updateSeatVisual(e, this.stateManager), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), this.events.emit("seat:statusChange", r.seat), r.deselected && (this.events.emit("seat:deselect", r.seat), this.events.emit("selection:change", this.stateManager.getSelectedSeats())), this._requestRender(), !0) : !1;
	}
	selectSeat(e) {
		let t = this.stateManager.select(e);
		return t.ok ? (t.replacedSeat && (this.seatBuilder.updateSeatVisual(t.replacedSeat.id, this.stateManager), this.events.emit("seat:deselect", t.replacedSeat)), this.seatBuilder.updateSeatVisual(e, this.stateManager), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), t.alreadySelected || (this.events.emit("seat:select", t.seat), this.events.emit("selection:change", this.stateManager.getSelectedSeats())), this._requestRender(), !0) : (t.reason && this.ui.showToast(t.reason, "error"), !1);
	}
	deselectSeat(e) {
		let t = this.stateManager.deselect(e);
		return t.ok ? (this.seatBuilder.updateSeatVisual(e, this.stateManager), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), this.events.emit("seat:deselect", t.seat), this.events.emit("selection:change", this.stateManager.getSelectedSeats()), this._requestRender(), !0) : !1;
	}
	getSelectedSeats() {
		return this.stateManager.getSelectedSeats();
	}
	resetSelection() {
		let e = this.stateManager.resetSelection();
		if (e.length !== 0) {
			this.seatBuilder.refreshColors(this.stateManager, this._hoveredSeatId), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1);
			for (let t of e) this.events.emit("seat:deselect", t);
			this.events.emit("selection:change", []), this._requestRender();
		}
	}
	focusSeat(e) {
		let t = this.stateManager.getRawSeat(e), n = this.stateManager.getSeat(e);
		return !t || !n ? !1 : (this.cameraController.focusSeat(t, !1), this.cabinBuilder.setViewMode("seat"), this.ui.setActiveCameraMode("overview"), this.ui.showInspector(n, this.stateManager, this.config.features.enableSeatPricing !== !1), this._requestRender(), !0);
	}
	lookOutWindow(e) {
		if (this.config.features.enableWindowView === !1) return !1;
		let t = e ? this.stateManager.getRawSeat(e) : null;
		return this.cameraController.focusWindowView(t, !1), this.cabinBuilder.setViewMode("window"), this.ui.setActiveCameraMode("window"), this._requestRender(), !0;
	}
	setCameraMode(e) {
		this.cameraController?.setMode(e, !1), this.cabinBuilder?.setViewMode(e === "exterior" ? "exterior" : e === "walk" || e === "window" ? e : "overview"), this.ui.setActiveCameraMode(e), this.events.emit("camera:change", { mode: e }), this._requestRender();
	}
	jumpToSection(e) {
		let t = this.layout?.sections.find((t) => t.id === e);
		return t ? (this.cabinBuilder.setViewMode("overview"), this.cameraController.jumpToSection(t, !1), this._requestRender(), !0) : !1;
	}
	updateFlight(e = {}) {
		this.config.flight = E(this.config.flight, e), e.currency && (this.stateManager.currency = e.currency), this.ui.updateFlight(this.config.flight, this.layout?.aircraft || {}), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), this.events.emit("flight:update", { ...this.config.flight });
	}
	changeAircraft(e) {
		typeof e == "string" ? this.config.aircraft = {
			preset: e,
			customConfiguration: null
		} : e && (this.config.aircraft = E({
			preset: this.config.aircraft.preset,
			customConfiguration: null
		}, e)), this.ui.hideInspector(), this._rebuildScene(!0), this.events.emit("aircraft:change", { aircraft: this.layout.aircraft });
	}
	updateConfiguration(e = {}) {
		let t = !!(e.aircraft || e.cabinClasses || e.appearance?.background || e.appearance?.quality || e.features?.enableCloudEnvironment !== void 0);
		this.config = E(this.config, e), e.callbacks && this._bindCallbackShortcuts(e.callbacks), this.ui.setAppearance(this.config.appearance, this.config.mode === "modal"), this.stateManager.configure(this.config), this.cameraController?.setEnabled(this.config.features.enableCameraControls !== !1), t ? (this._rebuildScene(!!(e.aircraft || e.cabinClasses)), this._startLoop()) : (this.ui.updateFlight(this.config.flight, this.layout?.aircraft || {}), this.seatBuilder?.refreshColors(this.stateManager, this._hoveredSeatId), this.ui.updateSelectionSummary(this.stateManager, this.config.features.enableSeatPricing !== !1), this._requestRender()), this.events.emit("config:update", { config: this.config });
	}
	setTheme(e) {
		this.config.appearance.theme = e === "light" ? "light" : "dark", this.ui.setAppearance(this.config.appearance, this.config.mode === "modal"), this._rebuildScene(!1);
	}
	setQuality(e) {
		this.config.appearance.quality = e;
		let t = Me(e, this._isSoftwareGl);
		this.renderer && (this.renderer.setPixelRatio(t.pixelRatio), this.renderer.shadowMap.enabled = t.shadows), this._rebuildScene(!1);
	}
	on(e, t) {
		return this.events.on(e, t);
	}
	off(e, t) {
		this.events.off(e, t);
	}
	destroy() {
		if (this._destroyed) return;
		this._destroyed = !0, this._stopLoop(), this._resizeObserver &&= (this._resizeObserver.disconnect(), null), this._onResize && window.removeEventListener("resize", this._onResize);
		let e = this.renderer?.domElement;
		e && (e.removeEventListener("pointerdown", this._onPointerDown), e.removeEventListener("pointermove", this._onPointerMove), e.removeEventListener("pointerup", this._onPointerUp), e.removeEventListener("pointerleave", this._onPointerLeave), e.removeEventListener("webglcontextlost", this._onContextLost), e.removeEventListener("webglcontextrestored", this._onContextRestored)), this.cameraController?.dispose(), this.seatBuilder?.dispose(), this.cabinBuilder?.dispose(), this.skyEnv?.destroy(), this.renderer &&= (this.renderer.dispose(), null), this.ui?.dispose(), this.events.emit("destroy", {}), this.events.clear();
	}
};
Pe.AIRCRAFT_PRESETS = C, Pe.listPresets = w;
// src/library/index.js
var Fe = Pe;
export { C as AIRCRAFT_PRESETS, N as AircraftConfigManager, S as DEFAULT_CABIN_CLASSES, Ee as DEFAULT_STATUS_COLORS, Pe as FlightSeatPicker, $ as STATUS_LABELS, Oe as SeatStateManager, Fe as default, w as listAircraftPresets };
