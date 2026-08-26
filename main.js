console.log("Hello JavaScript");

// ---------------------------------------------------
// box shadows:

const boxShadows = [
  {
    "id": 1,
    "name": "Soft Slate 1",
    "value": "0px 1px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 2,
    "name": "Soft Slate 2",
    "value": "0px 2px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 3,
    "name": "Soft Slate 3",
    "value": "0px 3px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 4,
    "name": "Soft Slate 4",
    "value": "0px 4px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 5,
    "name": "Soft Slate 5",
    "value": "0px 5px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 6,
    "name": "Soft Slate 6",
    "value": "0px 6px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 7,
    "name": "Soft Slate 7",
    "value": "0px 7px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 8,
    "name": "Soft Slate 8",
    "value": "0px 8px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 9,
    "name": "Soft Slate 9",
    "value": "0px 9px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 10,
    "name": "Soft Slate 10",
    "value": "0px 10px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 11,
    "name": "Soft Slate 11",
    "value": "0px 1px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 12,
    "name": "Soft Slate 12",
    "value": "0px 2px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 13,
    "name": "Soft Slate 13",
    "value": "0px 3px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 14,
    "name": "Soft Slate 14",
    "value": "0px 4px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 15,
    "name": "Soft Slate 15",
    "value": "0px 5px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 16,
    "name": "Soft Slate 16",
    "value": "0px 6px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 17,
    "name": "Soft Slate 17",
    "value": "0px 7px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 18,
    "name": "Soft Slate 18",
    "value": "0px 8px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 19,
    "name": "Soft Slate 19",
    "value": "0px 9px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 20,
    "name": "Soft Slate 20",
    "value": "0px 10px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 21,
    "name": "Soft Slate 21",
    "value": "0px 1px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 22,
    "name": "Soft Slate 22",
    "value": "0px 2px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 23,
    "name": "Soft Slate 23",
    "value": "0px 3px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 24,
    "name": "Soft Slate 24",
    "value": "0px 4px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 25,
    "name": "Soft Slate 25",
    "value": "0px 5px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 26,
    "name": "Soft Slate 26",
    "value": "0px 6px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 27,
    "name": "Soft Slate 27",
    "value": "0px 7px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 28,
    "name": "Soft Slate 28",
    "value": "0px 8px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 29,
    "name": "Soft Slate 29",
    "value": "0px 9px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 30,
    "name": "Soft Slate 30",
    "value": "0px 10px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 31,
    "name": "Soft Slate 31",
    "value": "0px 1px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 32,
    "name": "Soft Slate 32",
    "value": "0px 2px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 33,
    "name": "Soft Slate 33",
    "value": "0px 3px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 34,
    "name": "Soft Slate 34",
    "value": "0px 4px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 35,
    "name": "Soft Slate 35",
    "value": "0px 5px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 36,
    "name": "Soft Slate 36",
    "value": "0px 6px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 37,
    "name": "Soft Slate 37",
    "value": "0px 7px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 38,
    "name": "Soft Slate 38",
    "value": "0px 8px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 39,
    "name": "Soft Slate 39",
    "value": "0px 9px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 40,
    "name": "Soft Slate 40",
    "value": "0px 10px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 41,
    "name": "Soft Slate 41",
    "value": "0px 1px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 42,
    "name": "Soft Slate 42",
    "value": "0px 2px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 43,
    "name": "Soft Slate 43",
    "value": "0px 3px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 44,
    "name": "Soft Slate 44",
    "value": "0px 4px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 45,
    "name": "Soft Slate 45",
    "value": "0px 5px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 46,
    "name": "Soft Slate 46",
    "value": "0px 6px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 47,
    "name": "Soft Slate 47",
    "value": "0px 7px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 48,
    "name": "Soft Slate 48",
    "value": "0px 8px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 49,
    "name": "Soft Slate 49",
    "value": "0px 9px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 50,
    "name": "Soft Slate 50",
    "value": "0px 10px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 51,
    "name": "Soft Slate 51",
    "value": "0px 1px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 52,
    "name": "Soft Slate 52",
    "value": "0px 2px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 53,
    "name": "Soft Slate 53",
    "value": "0px 3px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 54,
    "name": "Soft Slate 54",
    "value": "0px 4px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 55,
    "name": "Soft Slate 55",
    "value": "0px 5px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 56,
    "name": "Soft Slate 56",
    "value": "0px 6px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 57,
    "name": "Soft Slate 57",
    "value": "0px 7px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 58,
    "name": "Soft Slate 58",
    "value": "0px 8px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 59,
    "name": "Soft Slate 59",
    "value": "0px 9px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 60,
    "name": "Soft Slate 60",
    "value": "0px 10px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 61,
    "name": "Soft Slate 61",
    "value": "0px 1px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 62,
    "name": "Soft Slate 62",
    "value": "0px 2px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 63,
    "name": "Soft Slate 63",
    "value": "0px 3px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 64,
    "name": "Soft Slate 64",
    "value": "0px 4px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 65,
    "name": "Soft Slate 65",
    "value": "0px 5px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 66,
    "name": "Soft Slate 66",
    "value": "0px 6px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 67,
    "name": "Soft Slate 67",
    "value": "0px 7px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 68,
    "name": "Soft Slate 68",
    "value": "0px 8px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 69,
    "name": "Soft Slate 69",
    "value": "0px 9px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 70,
    "name": "Soft Slate 70",
    "value": "0px 10px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 71,
    "name": "Soft Slate 71",
    "value": "0px 1px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 72,
    "name": "Soft Slate 72",
    "value": "0px 2px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 73,
    "name": "Soft Slate 73",
    "value": "0px 3px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 74,
    "name": "Soft Slate 74",
    "value": "0px 4px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 75,
    "name": "Soft Slate 75",
    "value": "0px 5px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 76,
    "name": "Soft Slate 76",
    "value": "0px 6px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 77,
    "name": "Soft Slate 77",
    "value": "0px 7px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 78,
    "name": "Soft Slate 78",
    "value": "0px 8px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 79,
    "name": "Soft Slate 79",
    "value": "0px 9px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 80,
    "name": "Soft Slate 80",
    "value": "0px 10px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 81,
    "name": "Soft Slate 81",
    "value": "0px 1px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 82,
    "name": "Soft Slate 82",
    "value": "0px 2px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 83,
    "name": "Soft Slate 83",
    "value": "0px 3px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 84,
    "name": "Soft Slate 84",
    "value": "0px 4px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 85,
    "name": "Soft Slate 85",
    "value": "0px 5px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 86,
    "name": "Soft Slate 86",
    "value": "0px 6px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 87,
    "name": "Soft Slate 87",
    "value": "0px 7px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 88,
    "name": "Soft Slate 88",
    "value": "0px 8px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 89,
    "name": "Soft Slate 89",
    "value": "0px 9px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 90,
    "name": "Soft Slate 90",
    "value": "0px 10px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 91,
    "name": "Soft Slate 91",
    "value": "0px 1px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 92,
    "name": "Soft Slate 92",
    "value": "0px 2px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 93,
    "name": "Soft Slate 93",
    "value": "0px 3px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 94,
    "name": "Soft Slate 94",
    "value": "0px 4px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 95,
    "name": "Soft Slate 95",
    "value": "0px 5px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 96,
    "name": "Soft Slate 96",
    "value": "0px 6px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 97,
    "name": "Soft Slate 97",
    "value": "0px 7px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 98,
    "name": "Soft Slate 98",
    "value": "0px 8px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 99,
    "name": "Soft Slate 99",
    "value": "0px 9px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 100,
    "name": "Soft Slate 100",
    "value": "0px 10px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 101,
    "name": "Soft Slate 101",
    "value": "0px 1px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 102,
    "name": "Soft Slate 102",
    "value": "0px 2px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 103,
    "name": "Soft Slate 103",
    "value": "0px 3px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 104,
    "name": "Soft Slate 104",
    "value": "0px 4px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 105,
    "name": "Soft Slate 105",
    "value": "0px 5px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 106,
    "name": "Soft Slate 106",
    "value": "0px 6px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 107,
    "name": "Soft Slate 107",
    "value": "0px 7px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 108,
    "name": "Soft Slate 108",
    "value": "0px 8px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 109,
    "name": "Soft Slate 109",
    "value": "0px 9px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 110,
    "name": "Soft Slate 110",
    "value": "0px 10px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 111,
    "name": "Soft Slate 111",
    "value": "0px 1px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 112,
    "name": "Soft Slate 112",
    "value": "0px 2px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 113,
    "name": "Soft Slate 113",
    "value": "0px 3px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 114,
    "name": "Soft Slate 114",
    "value": "0px 4px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 115,
    "name": "Soft Slate 115",
    "value": "0px 5px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 116,
    "name": "Soft Slate 116",
    "value": "0px 6px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 117,
    "name": "Soft Slate 117",
    "value": "0px 7px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 118,
    "name": "Soft Slate 118",
    "value": "0px 8px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 119,
    "name": "Soft Slate 119",
    "value": "0px 9px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 120,
    "name": "Soft Slate 120",
    "value": "0px 10px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 121,
    "name": "Soft Slate 121",
    "value": "0px 1px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 122,
    "name": "Soft Slate 122",
    "value": "0px 2px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 123,
    "name": "Soft Slate 123",
    "value": "0px 3px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 124,
    "name": "Soft Slate 124",
    "value": "0px 4px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 125,
    "name": "Soft Slate 125",
    "value": "0px 5px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 126,
    "name": "Soft Slate 126",
    "value": "0px 6px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 127,
    "name": "Soft Slate 127",
    "value": "0px 7px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 128,
    "name": "Soft Slate 128",
    "value": "0px 8px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 129,
    "name": "Soft Slate 129",
    "value": "0px 9px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 130,
    "name": "Soft Slate 130",
    "value": "0px 10px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 131,
    "name": "Soft Slate 131",
    "value": "0px 1px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 132,
    "name": "Soft Slate 132",
    "value": "0px 2px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 133,
    "name": "Soft Slate 133",
    "value": "0px 3px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 134,
    "name": "Soft Slate 134",
    "value": "0px 4px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 135,
    "name": "Soft Slate 135",
    "value": "0px 5px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 136,
    "name": "Soft Slate 136",
    "value": "0px 6px 3px rgba(0, 0, 0, 0.03)",
    "tag": "Featured"
  },
  {
    "id": 137,
    "name": "Soft Slate 137",
    "value": "0px 7px 4px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 138,
    "name": "Soft Slate 138",
    "value": "0px 8px 5px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 139,
    "name": "Soft Slate 139",
    "value": "0px 9px 6px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 140,
    "name": "Soft Slate 140",
    "value": "0px 10px 7px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 141,
    "name": "Soft Slate 141",
    "value": "0px 1px 8px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 142,
    "name": "Soft Slate 142",
    "value": "0px 2px 9px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 143,
    "name": "Soft Slate 143",
    "value": "0px 3px 10px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 144,
    "name": "Soft Slate 144",
    "value": "0px 4px 11px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 145,
    "name": "Soft Slate 145",
    "value": "0px 5px 12px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 146,
    "name": "Soft Slate 146",
    "value": "0px 6px 13px rgba(0, 0, 0, 0.03)",
    "tag": "Classic"
  },
  {
    "id": 147,
    "name": "Soft Slate 147",
    "value": "0px 7px 14px rgba(0, 0, 0, 0.06)",
    "tag": "Classic"
  },
  {
    "id": 148,
    "name": "Soft Slate 148",
    "value": "0px 8px 15px rgba(0, 0, 0, 0.09)",
    "tag": "Classic"
  },
  {
    "id": 149,
    "name": "Soft Slate 149",
    "value": "0px 9px 16px rgba(0, 0, 0, 0.12)",
    "tag": "Classic"
  },
  {
    "id": 150,
    "name": "Soft Slate 150",
    "value": "0px 10px 17px rgba(0, 0, 0, 0.15)",
    "tag": "Classic"
  },
  {
    "id": 151,
    "name": "Layered Depth 1",
    "value": "0px 1px 2px rgba(0,0,0,0.02), 0px 5px 10px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 152,
    "name": "Layered Depth 2",
    "value": "0px 2px 3px rgba(0,0,0,0.04), 0px 6px 11px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 153,
    "name": "Layered Depth 3",
    "value": "0px 3px 4px rgba(0,0,0,0.06), 0px 7px 12px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 154,
    "name": "Layered Depth 4",
    "value": "0px 4px 5px rgba(0,0,0,0.02), 0px 8px 13px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 155,
    "name": "Layered Depth 5",
    "value": "0px 5px 6px rgba(0,0,0,0.04), 0px 9px 14px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 156,
    "name": "Layered Depth 6",
    "value": "0px 1px 7px rgba(0,0,0,0.06), 0px 10px 15px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 157,
    "name": "Layered Depth 7",
    "value": "0px 2px 8px rgba(0,0,0,0.02), 0px 11px 16px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 158,
    "name": "Layered Depth 8",
    "value": "0px 3px 9px rgba(0,0,0,0.04), 0px 12px 17px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 159,
    "name": "Layered Depth 9",
    "value": "0px 4px 2px rgba(0,0,0,0.06), 0px 13px 18px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 160,
    "name": "Layered Depth 10",
    "value": "0px 5px 3px rgba(0,0,0,0.02), 0px 14px 19px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 161,
    "name": "Layered Depth 11",
    "value": "0px 1px 4px rgba(0,0,0,0.04), 0px 5px 20px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 162,
    "name": "Layered Depth 12",
    "value": "0px 2px 5px rgba(0,0,0,0.06), 0px 6px 21px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 163,
    "name": "Layered Depth 13",
    "value": "0px 3px 6px rgba(0,0,0,0.02), 0px 7px 22px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 164,
    "name": "Layered Depth 14",
    "value": "0px 4px 7px rgba(0,0,0,0.04), 0px 8px 23px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 165,
    "name": "Layered Depth 15",
    "value": "0px 5px 8px rgba(0,0,0,0.06), 0px 9px 24px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 166,
    "name": "Layered Depth 16",
    "value": "0px 1px 9px rgba(0,0,0,0.02), 0px 10px 10px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 167,
    "name": "Layered Depth 17",
    "value": "0px 2px 2px rgba(0,0,0,0.04), 0px 11px 11px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 168,
    "name": "Layered Depth 18",
    "value": "0px 3px 3px rgba(0,0,0,0.06), 0px 12px 12px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 169,
    "name": "Layered Depth 19",
    "value": "0px 4px 4px rgba(0,0,0,0.02), 0px 13px 13px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 170,
    "name": "Layered Depth 20",
    "value": "0px 5px 5px rgba(0,0,0,0.04), 0px 14px 14px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 171,
    "name": "Layered Depth 21",
    "value": "0px 1px 6px rgba(0,0,0,0.06), 0px 5px 15px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 172,
    "name": "Layered Depth 22",
    "value": "0px 2px 7px rgba(0,0,0,0.02), 0px 6px 16px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 173,
    "name": "Layered Depth 23",
    "value": "0px 3px 8px rgba(0,0,0,0.04), 0px 7px 17px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 174,
    "name": "Layered Depth 24",
    "value": "0px 4px 9px rgba(0,0,0,0.06), 0px 8px 18px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 175,
    "name": "Layered Depth 25",
    "value": "0px 5px 2px rgba(0,0,0,0.02), 0px 9px 19px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 176,
    "name": "Layered Depth 26",
    "value": "0px 1px 3px rgba(0,0,0,0.04), 0px 10px 20px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 177,
    "name": "Layered Depth 27",
    "value": "0px 2px 4px rgba(0,0,0,0.06), 0px 11px 21px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 178,
    "name": "Layered Depth 28",
    "value": "0px 3px 5px rgba(0,0,0,0.02), 0px 12px 22px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 179,
    "name": "Layered Depth 29",
    "value": "0px 4px 6px rgba(0,0,0,0.04), 0px 13px 23px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 180,
    "name": "Layered Depth 30",
    "value": "0px 5px 7px rgba(0,0,0,0.06), 0px 14px 24px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 181,
    "name": "Layered Depth 31",
    "value": "0px 1px 8px rgba(0,0,0,0.02), 0px 5px 10px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 182,
    "name": "Layered Depth 32",
    "value": "0px 2px 9px rgba(0,0,0,0.04), 0px 6px 11px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 183,
    "name": "Layered Depth 33",
    "value": "0px 3px 2px rgba(0,0,0,0.06), 0px 7px 12px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 184,
    "name": "Layered Depth 34",
    "value": "0px 4px 3px rgba(0,0,0,0.02), 0px 8px 13px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 185,
    "name": "Layered Depth 35",
    "value": "0px 5px 4px rgba(0,0,0,0.04), 0px 9px 14px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 186,
    "name": "Layered Depth 36",
    "value": "0px 1px 5px rgba(0,0,0,0.06), 0px 10px 15px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 187,
    "name": "Layered Depth 37",
    "value": "0px 2px 6px rgba(0,0,0,0.02), 0px 11px 16px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 188,
    "name": "Layered Depth 38",
    "value": "0px 3px 7px rgba(0,0,0,0.04), 0px 12px 17px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 189,
    "name": "Layered Depth 39",
    "value": "0px 4px 8px rgba(0,0,0,0.06), 0px 13px 18px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 190,
    "name": "Layered Depth 40",
    "value": "0px 5px 9px rgba(0,0,0,0.02), 0px 14px 19px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 191,
    "name": "Layered Depth 41",
    "value": "0px 1px 2px rgba(0,0,0,0.04), 0px 5px 20px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 192,
    "name": "Layered Depth 42",
    "value": "0px 2px 3px rgba(0,0,0,0.06), 0px 6px 21px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 193,
    "name": "Layered Depth 43",
    "value": "0px 3px 4px rgba(0,0,0,0.02), 0px 7px 22px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 194,
    "name": "Layered Depth 44",
    "value": "0px 4px 5px rgba(0,0,0,0.04), 0px 8px 23px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 195,
    "name": "Layered Depth 45",
    "value": "0px 5px 6px rgba(0,0,0,0.06), 0px 9px 24px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 196,
    "name": "Layered Depth 46",
    "value": "0px 1px 7px rgba(0,0,0,0.02), 0px 10px 10px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 197,
    "name": "Layered Depth 47",
    "value": "0px 2px 8px rgba(0,0,0,0.04), 0px 11px 11px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 198,
    "name": "Layered Depth 48",
    "value": "0px 3px 9px rgba(0,0,0,0.06), 0px 12px 12px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 199,
    "name": "Layered Depth 49",
    "value": "0px 4px 2px rgba(0,0,0,0.02), 0px 13px 13px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 200,
    "name": "Layered Depth 50",
    "value": "0px 5px 3px rgba(0,0,0,0.04), 0px 14px 14px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 201,
    "name": "Layered Depth 51",
    "value": "0px 1px 4px rgba(0,0,0,0.06), 0px 5px 15px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 202,
    "name": "Layered Depth 52",
    "value": "0px 2px 5px rgba(0,0,0,0.02), 0px 6px 16px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 203,
    "name": "Layered Depth 53",
    "value": "0px 3px 6px rgba(0,0,0,0.04), 0px 7px 17px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 204,
    "name": "Layered Depth 54",
    "value": "0px 4px 7px rgba(0,0,0,0.06), 0px 8px 18px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 205,
    "name": "Layered Depth 55",
    "value": "0px 5px 8px rgba(0,0,0,0.02), 0px 9px 19px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 206,
    "name": "Layered Depth 56",
    "value": "0px 1px 9px rgba(0,0,0,0.04), 0px 10px 20px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 207,
    "name": "Layered Depth 57",
    "value": "0px 2px 2px rgba(0,0,0,0.06), 0px 11px 21px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 208,
    "name": "Layered Depth 58",
    "value": "0px 3px 3px rgba(0,0,0,0.02), 0px 12px 22px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 209,
    "name": "Layered Depth 59",
    "value": "0px 4px 4px rgba(0,0,0,0.04), 0px 13px 23px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 210,
    "name": "Layered Depth 60",
    "value": "0px 5px 5px rgba(0,0,0,0.06), 0px 14px 24px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 211,
    "name": "Layered Depth 61",
    "value": "0px 1px 6px rgba(0,0,0,0.02), 0px 5px 10px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 212,
    "name": "Layered Depth 62",
    "value": "0px 2px 7px rgba(0,0,0,0.04), 0px 6px 11px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 213,
    "name": "Layered Depth 63",
    "value": "0px 3px 8px rgba(0,0,0,0.06), 0px 7px 12px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 214,
    "name": "Layered Depth 64",
    "value": "0px 4px 9px rgba(0,0,0,0.02), 0px 8px 13px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 215,
    "name": "Layered Depth 65",
    "value": "0px 5px 2px rgba(0,0,0,0.04), 0px 9px 14px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 216,
    "name": "Layered Depth 66",
    "value": "0px 1px 3px rgba(0,0,0,0.06), 0px 10px 15px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 217,
    "name": "Layered Depth 67",
    "value": "0px 2px 4px rgba(0,0,0,0.02), 0px 11px 16px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 218,
    "name": "Layered Depth 68",
    "value": "0px 3px 5px rgba(0,0,0,0.04), 0px 12px 17px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 219,
    "name": "Layered Depth 69",
    "value": "0px 4px 6px rgba(0,0,0,0.06), 0px 13px 18px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 220,
    "name": "Layered Depth 70",
    "value": "0px 5px 7px rgba(0,0,0,0.02), 0px 14px 19px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 221,
    "name": "Layered Depth 71",
    "value": "0px 1px 8px rgba(0,0,0,0.04), 0px 5px 20px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 222,
    "name": "Layered Depth 72",
    "value": "0px 2px 9px rgba(0,0,0,0.06), 0px 6px 21px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 223,
    "name": "Layered Depth 73",
    "value": "0px 3px 2px rgba(0,0,0,0.02), 0px 7px 22px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 224,
    "name": "Layered Depth 74",
    "value": "0px 4px 3px rgba(0,0,0,0.04), 0px 8px 23px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 225,
    "name": "Layered Depth 75",
    "value": "0px 5px 4px rgba(0,0,0,0.06), 0px 9px 24px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 226,
    "name": "Layered Depth 76",
    "value": "0px 1px 5px rgba(0,0,0,0.02), 0px 10px 10px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 227,
    "name": "Layered Depth 77",
    "value": "0px 2px 6px rgba(0,0,0,0.04), 0px 11px 11px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 228,
    "name": "Layered Depth 78",
    "value": "0px 3px 7px rgba(0,0,0,0.06), 0px 12px 12px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 229,
    "name": "Layered Depth 79",
    "value": "0px 4px 8px rgba(0,0,0,0.02), 0px 13px 13px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 230,
    "name": "Layered Depth 80",
    "value": "0px 5px 9px rgba(0,0,0,0.04), 0px 14px 14px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 231,
    "name": "Layered Depth 81",
    "value": "0px 1px 2px rgba(0,0,0,0.06), 0px 5px 15px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 232,
    "name": "Layered Depth 82",
    "value": "0px 2px 3px rgba(0,0,0,0.02), 0px 6px 16px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 233,
    "name": "Layered Depth 83",
    "value": "0px 3px 4px rgba(0,0,0,0.04), 0px 7px 17px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 234,
    "name": "Layered Depth 84",
    "value": "0px 4px 5px rgba(0,0,0,0.06), 0px 8px 18px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 235,
    "name": "Layered Depth 85",
    "value": "0px 5px 6px rgba(0,0,0,0.02), 0px 9px 19px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 236,
    "name": "Layered Depth 86",
    "value": "0px 1px 7px rgba(0,0,0,0.04), 0px 10px 20px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 237,
    "name": "Layered Depth 87",
    "value": "0px 2px 8px rgba(0,0,0,0.06), 0px 11px 21px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 238,
    "name": "Layered Depth 88",
    "value": "0px 3px 9px rgba(0,0,0,0.02), 0px 12px 22px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 239,
    "name": "Layered Depth 89",
    "value": "0px 4px 2px rgba(0,0,0,0.04), 0px 13px 23px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 240,
    "name": "Layered Depth 90",
    "value": "0px 5px 3px rgba(0,0,0,0.06), 0px 14px 24px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 241,
    "name": "Layered Depth 91",
    "value": "0px 1px 4px rgba(0,0,0,0.02), 0px 5px 10px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 242,
    "name": "Layered Depth 92",
    "value": "0px 2px 5px rgba(0,0,0,0.04), 0px 6px 11px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 243,
    "name": "Layered Depth 93",
    "value": "0px 3px 6px rgba(0,0,0,0.06), 0px 7px 12px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 244,
    "name": "Layered Depth 94",
    "value": "0px 4px 7px rgba(0,0,0,0.02), 0px 8px 13px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 245,
    "name": "Layered Depth 95",
    "value": "0px 5px 8px rgba(0,0,0,0.04), 0px 9px 14px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 246,
    "name": "Layered Depth 96",
    "value": "0px 1px 9px rgba(0,0,0,0.06), 0px 10px 15px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 247,
    "name": "Layered Depth 97",
    "value": "0px 2px 2px rgba(0,0,0,0.02), 0px 11px 16px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 248,
    "name": "Layered Depth 98",
    "value": "0px 3px 3px rgba(0,0,0,0.04), 0px 12px 17px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 249,
    "name": "Layered Depth 99",
    "value": "0px 4px 4px rgba(0,0,0,0.06), 0px 13px 18px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 250,
    "name": "Layered Depth 100",
    "value": "0px 5px 5px rgba(0,0,0,0.02), 0px 14px 19px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 251,
    "name": "Layered Depth 101",
    "value": "0px 1px 6px rgba(0,0,0,0.04), 0px 5px 20px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 252,
    "name": "Layered Depth 102",
    "value": "0px 2px 7px rgba(0,0,0,0.06), 0px 6px 21px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 253,
    "name": "Layered Depth 103",
    "value": "0px 3px 8px rgba(0,0,0,0.02), 0px 7px 22px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 254,
    "name": "Layered Depth 104",
    "value": "0px 4px 9px rgba(0,0,0,0.04), 0px 8px 23px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 255,
    "name": "Layered Depth 105",
    "value": "0px 5px 2px rgba(0,0,0,0.06), 0px 9px 24px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 256,
    "name": "Layered Depth 106",
    "value": "0px 1px 3px rgba(0,0,0,0.02), 0px 10px 10px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 257,
    "name": "Layered Depth 107",
    "value": "0px 2px 4px rgba(0,0,0,0.04), 0px 11px 11px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 258,
    "name": "Layered Depth 108",
    "value": "0px 3px 5px rgba(0,0,0,0.06), 0px 12px 12px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 259,
    "name": "Layered Depth 109",
    "value": "0px 4px 6px rgba(0,0,0,0.02), 0px 13px 13px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 260,
    "name": "Layered Depth 110",
    "value": "0px 5px 7px rgba(0,0,0,0.04), 0px 14px 14px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 261,
    "name": "Layered Depth 111",
    "value": "0px 1px 8px rgba(0,0,0,0.06), 0px 5px 15px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 262,
    "name": "Layered Depth 112",
    "value": "0px 2px 9px rgba(0,0,0,0.02), 0px 6px 16px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 263,
    "name": "Layered Depth 113",
    "value": "0px 3px 2px rgba(0,0,0,0.04), 0px 7px 17px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 264,
    "name": "Layered Depth 114",
    "value": "0px 4px 3px rgba(0,0,0,0.06), 0px 8px 18px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 265,
    "name": "Layered Depth 115",
    "value": "0px 5px 4px rgba(0,0,0,0.02), 0px 9px 19px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 266,
    "name": "Layered Depth 116",
    "value": "0px 1px 5px rgba(0,0,0,0.04), 0px 10px 20px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 267,
    "name": "Layered Depth 117",
    "value": "0px 2px 6px rgba(0,0,0,0.06), 0px 11px 21px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 268,
    "name": "Layered Depth 118",
    "value": "0px 3px 7px rgba(0,0,0,0.02), 0px 12px 22px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 269,
    "name": "Layered Depth 119",
    "value": "0px 4px 8px rgba(0,0,0,0.04), 0px 13px 23px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 270,
    "name": "Layered Depth 120",
    "value": "0px 5px 9px rgba(0,0,0,0.06), 0px 14px 24px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 271,
    "name": "Layered Depth 121",
    "value": "0px 1px 2px rgba(0,0,0,0.02), 0px 5px 10px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 272,
    "name": "Layered Depth 122",
    "value": "0px 2px 3px rgba(0,0,0,0.04), 0px 6px 11px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 273,
    "name": "Layered Depth 123",
    "value": "0px 3px 4px rgba(0,0,0,0.06), 0px 7px 12px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 274,
    "name": "Layered Depth 124",
    "value": "0px 4px 5px rgba(0,0,0,0.02), 0px 8px 13px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 275,
    "name": "Layered Depth 125",
    "value": "0px 5px 6px rgba(0,0,0,0.04), 0px 9px 14px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 276,
    "name": "Layered Depth 126",
    "value": "0px 1px 7px rgba(0,0,0,0.06), 0px 10px 15px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 277,
    "name": "Layered Depth 127",
    "value": "0px 2px 8px rgba(0,0,0,0.02), 0px 11px 16px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 278,
    "name": "Layered Depth 128",
    "value": "0px 3px 9px rgba(0,0,0,0.04), 0px 12px 17px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 279,
    "name": "Layered Depth 129",
    "value": "0px 4px 2px rgba(0,0,0,0.06), 0px 13px 18px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 280,
    "name": "Layered Depth 130",
    "value": "0px 5px 3px rgba(0,0,0,0.02), 0px 14px 19px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 281,
    "name": "Layered Depth 131",
    "value": "0px 1px 4px rgba(0,0,0,0.04), 0px 5px 20px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 282,
    "name": "Layered Depth 132",
    "value": "0px 2px 5px rgba(0,0,0,0.06), 0px 6px 21px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 283,
    "name": "Layered Depth 133",
    "value": "0px 3px 6px rgba(0,0,0,0.02), 0px 7px 22px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 284,
    "name": "Layered Depth 134",
    "value": "0px 4px 7px rgba(0,0,0,0.04), 0px 8px 23px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 285,
    "name": "Layered Depth 135",
    "value": "0px 5px 8px rgba(0,0,0,0.06), 0px 9px 24px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 286,
    "name": "Layered Depth 136",
    "value": "0px 1px 9px rgba(0,0,0,0.02), 0px 10px 10px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 287,
    "name": "Layered Depth 137",
    "value": "0px 2px 2px rgba(0,0,0,0.04), 0px 11px 11px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 288,
    "name": "Layered Depth 138",
    "value": "0px 3px 3px rgba(0,0,0,0.06), 0px 12px 12px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 289,
    "name": "Layered Depth 139",
    "value": "0px 4px 4px rgba(0,0,0,0.02), 0px 13px 13px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 290,
    "name": "Layered Depth 140",
    "value": "0px 5px 5px rgba(0,0,0,0.04), 0px 14px 14px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 291,
    "name": "Layered Depth 141",
    "value": "0px 1px 6px rgba(0,0,0,0.06), 0px 5px 15px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 292,
    "name": "Layered Depth 142",
    "value": "0px 2px 7px rgba(0,0,0,0.02), 0px 6px 16px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 293,
    "name": "Layered Depth 143",
    "value": "0px 3px 8px rgba(0,0,0,0.04), 0px 7px 17px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 294,
    "name": "Layered Depth 144",
    "value": "0px 4px 9px rgba(0,0,0,0.06), 0px 8px 18px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 295,
    "name": "Layered Depth 145",
    "value": "0px 5px 2px rgba(0,0,0,0.02), 0px 9px 19px rgba(0,0,0,0.04)",
    "tag": "Useful"
  },
  {
    "id": 296,
    "name": "Layered Depth 146",
    "value": "0px 1px 3px rgba(0,0,0,0.04), 0px 10px 20px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 297,
    "name": "Layered Depth 147",
    "value": "0px 2px 4px rgba(0,0,0,0.06), 0px 11px 21px rgba(0,0,0,0.08)",
    "tag": "Modern"
  },
  {
    "id": 298,
    "name": "Layered Depth 148",
    "value": "0px 3px 5px rgba(0,0,0,0.02), 0px 12px 22px rgba(0,0,0,0.1)",
    "tag": "Modern"
  },
  {
    "id": 299,
    "name": "Layered Depth 149",
    "value": "0px 4px 6px rgba(0,0,0,0.04), 0px 13px 23px rgba(0,0,0,0.04)",
    "tag": "Modern"
  },
  {
    "id": 300,
    "name": "Layered Depth 150",
    "value": "0px 5px 7px rgba(0,0,0,0.06), 0px 14px 24px rgba(0,0,0,0.06)",
    "tag": "Modern"
  },
  {
    "id": 301,
    "name": "Color Glow 1",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 302,
    "name": "Color Glow 2",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 303,
    "name": "Color Glow 3",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 304,
    "name": "Color Glow 4",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 305,
    "name": "Color Glow 5",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 306,
    "name": "Color Glow 6",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 307,
    "name": "Color Glow 7",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 308,
    "name": "Color Glow 8",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 309,
    "name": "Color Glow 9",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 310,
    "name": "Color Glow 10",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 311,
    "name": "Color Glow 11",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 312,
    "name": "Color Glow 12",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 313,
    "name": "Color Glow 13",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 314,
    "name": "Color Glow 14",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 315,
    "name": "Color Glow 15",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 316,
    "name": "Color Glow 16",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 317,
    "name": "Color Glow 17",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 318,
    "name": "Color Glow 18",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 319,
    "name": "Color Glow 19",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 320,
    "name": "Color Glow 20",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 321,
    "name": "Color Glow 21",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 322,
    "name": "Color Glow 22",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 323,
    "name": "Color Glow 23",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 324,
    "name": "Color Glow 24",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 325,
    "name": "Color Glow 25",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 326,
    "name": "Color Glow 26",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 327,
    "name": "Color Glow 27",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 328,
    "name": "Color Glow 28",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 329,
    "name": "Color Glow 29",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 330,
    "name": "Color Glow 30",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 331,
    "name": "Color Glow 31",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 332,
    "name": "Color Glow 32",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 333,
    "name": "Color Glow 33",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 334,
    "name": "Color Glow 34",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 335,
    "name": "Color Glow 35",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 336,
    "name": "Color Glow 36",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 337,
    "name": "Color Glow 37",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 338,
    "name": "Color Glow 38",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 339,
    "name": "Color Glow 39",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 340,
    "name": "Color Glow 40",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 341,
    "name": "Color Glow 41",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 342,
    "name": "Color Glow 42",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 343,
    "name": "Color Glow 43",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 344,
    "name": "Color Glow 44",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 345,
    "name": "Color Glow 45",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 346,
    "name": "Color Glow 46",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 347,
    "name": "Color Glow 47",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 348,
    "name": "Color Glow 48",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 349,
    "name": "Color Glow 49",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 350,
    "name": "Color Glow 50",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 351,
    "name": "Color Glow 51",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 352,
    "name": "Color Glow 52",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 353,
    "name": "Color Glow 53",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 354,
    "name": "Color Glow 54",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 355,
    "name": "Color Glow 55",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 356,
    "name": "Color Glow 56",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 357,
    "name": "Color Glow 57",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 358,
    "name": "Color Glow 58",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 359,
    "name": "Color Glow 59",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 360,
    "name": "Color Glow 60",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 361,
    "name": "Color Glow 61",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 362,
    "name": "Color Glow 62",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 363,
    "name": "Color Glow 63",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 364,
    "name": "Color Glow 64",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 365,
    "name": "Color Glow 65",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 366,
    "name": "Color Glow 66",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 367,
    "name": "Color Glow 67",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 368,
    "name": "Color Glow 68",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 369,
    "name": "Color Glow 69",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 370,
    "name": "Color Glow 70",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 371,
    "name": "Color Glow 71",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 372,
    "name": "Color Glow 72",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 373,
    "name": "Color Glow 73",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 374,
    "name": "Color Glow 74",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 375,
    "name": "Color Glow 75",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 376,
    "name": "Color Glow 76",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 377,
    "name": "Color Glow 77",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 378,
    "name": "Color Glow 78",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 379,
    "name": "Color Glow 79",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 380,
    "name": "Color Glow 80",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 381,
    "name": "Color Glow 81",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 382,
    "name": "Color Glow 82",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 383,
    "name": "Color Glow 83",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 384,
    "name": "Color Glow 84",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 385,
    "name": "Color Glow 85",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 386,
    "name": "Color Glow 86",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 387,
    "name": "Color Glow 87",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 388,
    "name": "Color Glow 88",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 389,
    "name": "Color Glow 89",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 390,
    "name": "Color Glow 90",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 391,
    "name": "Color Glow 91",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 392,
    "name": "Color Glow 92",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 393,
    "name": "Color Glow 93",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 394,
    "name": "Color Glow 94",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 395,
    "name": "Color Glow 95",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 396,
    "name": "Color Glow 96",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 397,
    "name": "Color Glow 97",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 398,
    "name": "Color Glow 98",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 399,
    "name": "Color Glow 99",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 400,
    "name": "Color Glow 100",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 401,
    "name": "Color Glow 101",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 402,
    "name": "Color Glow 102",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 403,
    "name": "Color Glow 103",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 404,
    "name": "Color Glow 104",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 405,
    "name": "Color Glow 105",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 406,
    "name": "Color Glow 106",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 407,
    "name": "Color Glow 107",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 408,
    "name": "Color Glow 108",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 409,
    "name": "Color Glow 109",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 410,
    "name": "Color Glow 110",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 411,
    "name": "Color Glow 111",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 412,
    "name": "Color Glow 112",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 413,
    "name": "Color Glow 113",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 414,
    "name": "Color Glow 114",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 415,
    "name": "Color Glow 115",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 416,
    "name": "Color Glow 116",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 417,
    "name": "Color Glow 117",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 418,
    "name": "Color Glow 118",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 419,
    "name": "Color Glow 119",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 420,
    "name": "Color Glow 120",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 421,
    "name": "Color Glow 121",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 422,
    "name": "Color Glow 122",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 423,
    "name": "Color Glow 123",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 424,
    "name": "Color Glow 124",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 425,
    "name": "Color Glow 125",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 426,
    "name": "Color Glow 126",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 427,
    "name": "Color Glow 127",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 428,
    "name": "Color Glow 128",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 429,
    "name": "Color Glow 129",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 430,
    "name": "Color Glow 130",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 431,
    "name": "Color Glow 131",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Featured"
  },
  {
    "id": 432,
    "name": "Color Glow 132",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 433,
    "name": "Color Glow 133",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 434,
    "name": "Color Glow 134",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 435,
    "name": "Color Glow 135",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 436,
    "name": "Color Glow 136",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 437,
    "name": "Color Glow 137",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 438,
    "name": "Color Glow 138",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 439,
    "name": "Color Glow 139",
    "value": "0px 2px 12px rgba(99, 102, 241, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 440,
    "name": "Color Glow 140",
    "value": "0px 3px 13px rgba(239, 68, 68, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 441,
    "name": "Color Glow 141",
    "value": "0px 4px 14px rgba(16, 185, 129, 0.1)",
    "tag": "Featured"
  },
  {
    "id": 442,
    "name": "Color Glow 142",
    "value": "0px 5px 15px rgba(245, 158, 11, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 443,
    "name": "Color Glow 143",
    "value": "0px 6px 16px rgba(139, 92, 246, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 444,
    "name": "Color Glow 144",
    "value": "0px 7px 17px rgba(236, 72, 153, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 445,
    "name": "Color Glow 145",
    "value": "0px 2px 6px rgba(99, 102, 241, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 446,
    "name": "Color Glow 146",
    "value": "0px 3px 7px rgba(239, 68, 68, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 447,
    "name": "Color Glow 147",
    "value": "0px 4px 8px rgba(16, 185, 129, 0.2)",
    "tag": "Glow"
  },
  {
    "id": 448,
    "name": "Color Glow 148",
    "value": "0px 5px 9px rgba(245, 158, 11, 0.25)",
    "tag": "Glow"
  },
  {
    "id": 449,
    "name": "Color Glow 149",
    "value": "0px 6px 10px rgba(139, 92, 246, 0.1)",
    "tag": "Glow"
  },
  {
    "id": 450,
    "name": "Color Glow 150",
    "value": "0px 7px 11px rgba(236, 72, 153, 0.15)",
    "tag": "Glow"
  },
  {
    "id": 451,
    "name": "Soft Inset 1",
    "value": "inset 0px 2px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 452,
    "name": "Intense Ambient 2",
    "value": "0px 6px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 453,
    "name": "Soft Inset 3",
    "value": "inset 0px 4px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 454,
    "name": "Intense Ambient 4",
    "value": "0px 10px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 455,
    "name": "Soft Inset 5",
    "value": "inset 0px 2px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 456,
    "name": "Intense Ambient 6",
    "value": "0px 6px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 457,
    "name": "Soft Inset 7",
    "value": "inset 0px 4px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 458,
    "name": "Intense Ambient 8",
    "value": "0px 10px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 459,
    "name": "Soft Inset 9",
    "value": "inset 0px 2px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 460,
    "name": "Intense Ambient 10",
    "value": "0px 6px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 461,
    "name": "Soft Inset 11",
    "value": "inset 0px 4px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 462,
    "name": "Intense Ambient 12",
    "value": "0px 10px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 463,
    "name": "Soft Inset 13",
    "value": "inset 0px 2px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 464,
    "name": "Intense Ambient 14",
    "value": "0px 6px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 465,
    "name": "Soft Inset 15",
    "value": "inset 0px 4px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 466,
    "name": "Intense Ambient 16",
    "value": "0px 10px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 467,
    "name": "Soft Inset 17",
    "value": "inset 0px 2px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 468,
    "name": "Intense Ambient 18",
    "value": "0px 6px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 469,
    "name": "Soft Inset 19",
    "value": "inset 0px 4px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 470,
    "name": "Intense Ambient 20",
    "value": "0px 10px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 471,
    "name": "Soft Inset 21",
    "value": "inset 0px 2px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 472,
    "name": "Intense Ambient 22",
    "value": "0px 6px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 473,
    "name": "Soft Inset 23",
    "value": "inset 0px 4px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 474,
    "name": "Intense Ambient 24",
    "value": "0px 10px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 475,
    "name": "Soft Inset 25",
    "value": "inset 0px 2px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 476,
    "name": "Intense Ambient 26",
    "value": "0px 6px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 477,
    "name": "Soft Inset 27",
    "value": "inset 0px 4px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 478,
    "name": "Intense Ambient 28",
    "value": "0px 10px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 479,
    "name": "Soft Inset 29",
    "value": "inset 0px 2px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 480,
    "name": "Intense Ambient 30",
    "value": "0px 6px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 481,
    "name": "Soft Inset 31",
    "value": "inset 0px 4px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 482,
    "name": "Intense Ambient 32",
    "value": "0px 10px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 483,
    "name": "Soft Inset 33",
    "value": "inset 0px 2px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 484,
    "name": "Intense Ambient 34",
    "value": "0px 6px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 485,
    "name": "Soft Inset 35",
    "value": "inset 0px 4px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 486,
    "name": "Intense Ambient 36",
    "value": "0px 10px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 487,
    "name": "Soft Inset 37",
    "value": "inset 0px 2px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 488,
    "name": "Intense Ambient 38",
    "value": "0px 6px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 489,
    "name": "Soft Inset 39",
    "value": "inset 0px 4px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 490,
    "name": "Intense Ambient 40",
    "value": "0px 10px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 491,
    "name": "Soft Inset 41",
    "value": "inset 0px 2px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 492,
    "name": "Intense Ambient 42",
    "value": "0px 6px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 493,
    "name": "Soft Inset 43",
    "value": "inset 0px 4px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 494,
    "name": "Intense Ambient 44",
    "value": "0px 10px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 495,
    "name": "Soft Inset 45",
    "value": "inset 0px 2px 6px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 496,
    "name": "Intense Ambient 46",
    "value": "0px 6px 14px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 497,
    "name": "Soft Inset 47",
    "value": "inset 0px 4px 8px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 498,
    "name": "Intense Ambient 48",
    "value": "0px 10px 18px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  },
  {
    "id": 499,
    "name": "Soft Inset 49",
    "value": "inset 0px 2px 4px rgba(0,0,0,0.08)",
    "tag": "Useful"
  },
  {
    "id": 500,
    "name": "Intense Ambient 50",
    "value": "0px 6px 10px rgba(31, 41, 55, 0.15)",
    "tag": "Dark Mode"
  }
];

// ---------------------------------------------------

const cards = document.querySelector('.cards');

boxShadows.forEach(data => {
    
    const myCard = `
    <div class="card">
    <div class="preview" style="box-shadow: ${data.value};">
      <i class="fa-solid fa-cube"></i>
    </div>
    <h3>${data.name}</h3>
    <h4 class="tag">${data.tag}</h4>
    <button class="value" data-shadow="${data.value}"><i class="fa-regular fa-copy"></i> Copy CSS</button>
    </div>`;
    
    
    console.log(cards);
  
    cards.insertAdjacentHTML("beforeend" , myCard);
});

// -----------------------------------------------
// Buttons

const allBtns = document.querySelectorAll('.value');

allBtns.forEach(btn => {

  btn.addEventListener('click' , ()=> {
    const shadowHere = `box-shadow: ${btn.dataset.shadow};`;
    navigator.clipboard.writeText(shadowHere);
  });

});

// ---------------------------------------
const modeBtn = document.querySelector('.mode');
const body = document.querySelector('body');

modeBtn.addEventListener('click' , ()=> {
  document.body.classList.toggle('dark');
  modeBtn.innerHTML = document.body.classList.contains('dark')
    ? '<i class="fa-solid fa-sun"></i> Light'
    : '<i class="fa-solid fa-moon"></i> Dark';
});
