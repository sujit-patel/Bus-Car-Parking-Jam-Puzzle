// Level configurations for Bus & Car Parking Jam
// Grid orientation:
// row 0 is top, row max is bottom
// col 0 is left, col max is right
// Top center is the primary EXIT gate

export const LEVELS = [
  {
    id: 1,
    name: "First Day on the Lot",
    difficulty: "Easy",
    subtitle: "Tap vehicles with clear paths to let them exit!",
    grid: { rows: 6, cols: 5, exitCol: 2, exitWidth: 1 },
    vehicles: [
      {
        id: "c1",
        type: "car",
        name: "Purple Sedan",
        color: "purple",
        row: 0,
        col: 2,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Yellow Compact",
        color: "yellow",
        row: 0,
        col: 1,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Red Hatchback",
        color: "red",
        row: 2,
        col: 2,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c4",
        type: "van",
        name: "Delivery Van",
        color: "white",
        row: 3,
        col: 0,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c5",
        type: "car",
        name: "Green Cruiser",
        color: "green",
        row: 4,
        col: 2,
        orientation: "vertical",
        direction: "up",
        length: 2
      }
    ]
  },
  {
    id: 2,
    name: "Morning Rush",
    difficulty: "Easy",
    subtitle: "Watch out for the yellow taxi and delivery van!",
    grid: { rows: 6, cols: 5, exitCol: 2, exitWidth: 1 },
    vehicles: [
      {
        id: "c1",
        type: "car",
        name: "Green Sedan",
        color: "green",
        row: 0,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Yellow Taxi",
        color: "yellow",
        row: 0,
        col: 1,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c3",
        type: "van",
        name: "White Delivery Van",
        color: "white",
        row: 2,
        col: 1,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Blue Sedan",
        color: "blue",
        row: 2,
        col: 0,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "c5",
        type: "car",
        name: "Red Car",
        color: "red",
        row: 3,
        col: 2,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c6",
        type: "car",
        name: "Purple Coupe",
        color: "purple",
        row: 4,
        col: 1,
        orientation: "horizontal",
        direction: "left",
        length: 2
      }
    ]
  },
  {
    id: 3,
    name: "Reference Jam (The Big Gridlock)",
    difficulty: "Medium",
    subtitle: "The scene from the street! Giant buses and jammed cars.",
    grid: { rows: 6, cols: 5, exitCol: 2, exitWidth: 1 },
    vehicles: [
      // Top row
      {
        id: "c1",
        type: "car",
        name: "Red Car",
        color: "red",
        row: 0,
        col: 0,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Yellow Car",
        color: "yellow",
        row: 0,
        col: 1,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Purple Sedan",
        color: "purple",
        row: 0,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      // Middle cyan bus across rows
      {
        id: "b1",
        type: "bus",
        name: "Cyan City Bus",
        color: "cyan",
        row: 2,
        col: 0,
        orientation: "horizontal",
        direction: "right",
        length: 3
      },
      {
        id: "c4",
        type: "car",
        name: "Lime Cruiser",
        color: "green",
        row: 2,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      // Tall Orange bus on the right
      {
        id: "b2",
        type: "bus",
        name: "Orange Express Bus",
        color: "orange",
        row: 1,
        col: 4,
        orientation: "vertical",
        direction: "down",
        length: 4
      },
      // Van and cars in middle-lower
      {
        id: "c5",
        type: "car",
        name: "Blue Sedan",
        color: "blue",
        row: 3,
        col: 0,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "v1",
        type: "van",
        name: "White Parcel Van",
        color: "white",
        row: 3,
        col: 1,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c6",
        type: "car",
        name: "Pink Mini",
        color: "pink",
        row: 4,
        col: 2,
        orientation: "horizontal",
        direction: "left",
        length: 2
      }
    ]
  },
  {
    id: 4,
    name: "Bus Terminal Transit",
    difficulty: "Medium",
    subtitle: "Two giant buses are blocking the intersection!",
    grid: { rows: 6, cols: 5, exitCol: 2, exitWidth: 1 },
    vehicles: [
      {
        id: "b1",
        type: "bus",
        name: "Green Metro Bus",
        color: "green",
        row: 0,
        col: 0,
        orientation: "horizontal",
        direction: "right",
        length: 3
      },
      {
        id: "c1",
        type: "car",
        name: "Purple Sedan",
        color: "purple",
        row: 0,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Red Hatchback",
        color: "red",
        row: 1,
        col: 4,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b2",
        type: "bus",
        name: "Orange Express Bus",
        color: "orange",
        row: 2,
        col: 1,
        orientation: "vertical",
        direction: "down",
        length: 3
      },
      {
        id: "v1",
        type: "van",
        name: "White Delivery Van",
        color: "white",
        row: 2,
        col: 2,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Yellow Taxi",
        color: "yellow",
        row: 3,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Cyan Compact",
        color: "cyan",
        row: 4,
        col: 2,
        orientation: "horizontal",
        direction: "right",
        length: 2
      }
    ]
  },
  {
    id: 5,
    name: "Trucker's Depot",
    difficulty: "Medium",
    subtitle: "Heavy cargo trucks are maneuvering into loading bays.",
    grid: { rows: 6, cols: 6, exitCol: 2, exitWidth: 2 },
    vehicles: [
      {
        id: "t1",
        type: "truck",
        name: "Blue Cargo Hauler",
        color: "blue",
        row: 0,
        col: 4,
        orientation: "vertical",
        direction: "up",
        length: 3
      },
      {
        id: "c1",
        type: "car",
        name: "Yellow Sport",
        color: "yellow",
        row: 0,
        col: 1,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b1",
        type: "bus",
        name: "Cyan Shuttle",
        color: "cyan",
        row: 2,
        col: 0,
        orientation: "horizontal",
        direction: "right",
        length: 3
      },
      {
        id: "v1",
        type: "van",
        name: "White Van",
        color: "white",
        row: 3,
        col: 1,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Red Sedan",
        color: "red",
        row: 3,
        col: 3,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Pink Mini",
        color: "pink",
        row: 4,
        col: 4,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Green Cruiser",
        color: "green",
        row: 5,
        col: 0,
        orientation: "horizontal",
        direction: "left",
        length: 2
      }
    ]
  },
  {
    id: 6,
    name: "Crossroad Conundrum",
    difficulty: "Hard",
    subtitle: "Multiple lines of traffic crossing paths.",
    grid: { rows: 7, cols: 6, exitCol: 2, exitWidth: 2 },
    vehicles: [
      {
        id: "c1",
        type: "car",
        name: "Purple Car",
        color: "purple",
        row: 0,
        col: 0,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Yellow Sedan",
        color: "yellow",
        row: 0,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b1",
        type: "bus",
        name: "Orange Highway Bus",
        color: "orange",
        row: 0,
        col: 5,
        orientation: "vertical",
        direction: "down",
        length: 4
      },
      {
        id: "b2",
        type: "bus",
        name: "Cyan City Bus",
        color: "cyan",
        row: 2,
        col: 1,
        orientation: "horizontal",
        direction: "left",
        length: 3
      },
      {
        id: "v1",
        type: "van",
        name: "White Delivery Van",
        color: "white",
        row: 3,
        col: 2,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "t1",
        type: "truck",
        name: "Red Logistics Truck",
        color: "red",
        row: 4,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Green Hatchback",
        color: "green",
        row: 5,
        col: 0,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Blue Coupe",
        color: "blue",
        row: 5,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 2
      }
    ]
  },
  {
    id: 7,
    name: "Tetris Gridlock",
    difficulty: "Hard",
    subtitle: "Interlocking vehicles leave virtually no breathing room!",
    grid: { rows: 7, cols: 6, exitCol: 2, exitWidth: 2 },
    vehicles: [
      {
        id: "c1",
        type: "car",
        name: "Red Sedan",
        color: "red",
        row: 0,
        col: 2,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Green Coupe",
        color: "green",
        row: 0,
        col: 4,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b1",
        type: "bus",
        name: "Yellow Transit Bus",
        color: "yellow",
        row: 2,
        col: 0,
        orientation: "horizontal",
        direction: "left",
        length: 3
      },
      {
        id: "b2",
        type: "bus",
        name: "Cyan Express Bus",
        color: "cyan",
        row: 2,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 3
      },
      {
        id: "v1",
        type: "van",
        name: "White Van",
        color: "white",
        row: 3,
        col: 1,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "t1",
        type: "truck",
        name: "Blue Flatbed",
        color: "blue",
        row: 3,
        col: 2,
        orientation: "vertical",
        direction: "down",
        length: 3
      },
      {
        id: "c3",
        type: "car",
        name: "Purple Hatchback",
        color: "purple",
        row: 4,
        col: 4,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Pink Mini",
        color: "pink",
        row: 5,
        col: 0,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c5",
        type: "car",
        name: "Orange Sport",
        color: "orange",
        row: 6,
        col: 2,
        orientation: "horizontal",
        direction: "right",
        length: 2
      }
    ]
  },
  {
    id: 8,
    name: "Double Trouble Buses",
    difficulty: "Expert",
    subtitle: "Two 4-tile mega buses hem in the entire downtown fleet.",
    grid: { rows: 7, cols: 6, exitCol: 2, exitWidth: 2 },
    vehicles: [
      {
        id: "b1",
        type: "bus",
        name: "Orange Highway Coach",
        color: "orange",
        row: 0,
        col: 0,
        orientation: "vertical",
        direction: "down",
        length: 4
      },
      {
        id: "c1",
        type: "car",
        name: "Yellow Sedan",
        color: "yellow",
        row: 0,
        col: 2,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Red Coupe",
        color: "red",
        row: 0,
        col: 4,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b2",
        type: "bus",
        name: "Cyan Double Decker",
        color: "cyan",
        row: 1,
        col: 5,
        orientation: "vertical",
        direction: "down",
        length: 4
      },
      {
        id: "v1",
        type: "van",
        name: "White Delivery Van",
        color: "white",
        row: 2,
        col: 1,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Green Compact",
        color: "green",
        row: 3,
        col: 3,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "t1",
        type: "truck",
        name: "Blue Hauler",
        color: "blue",
        row: 4,
        col: 1,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Purple Cruiser",
        color: "purple",
        row: 5,
        col: 2,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c5",
        type: "car",
        name: "Pink Cabrio",
        color: "pink",
        row: 6,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 2
      }
    ]
  },
  {
    id: 9,
    name: "Rush Hour Nightmare",
    difficulty: "Expert",
    subtitle: "A massive parking jam requiring an exact sequential sequence.",
    grid: { rows: 8, cols: 6, exitCol: 2, exitWidth: 2 },
    vehicles: [
      {
        id: "c1",
        type: "car",
        name: "Lime Taxi",
        color: "green",
        row: 0,
        col: 1,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Purple Sedan",
        color: "purple",
        row: 0,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b1",
        type: "bus",
        name: "Cyan Transit Bus",
        color: "cyan",
        row: 2,
        col: 0,
        orientation: "horizontal",
        direction: "right",
        length: 3
      },
      {
        id: "t1",
        type: "truck",
        name: "Red Freight",
        color: "red",
        row: 2,
        col: 4,
        orientation: "vertical",
        direction: "down",
        length: 3
      },
      {
        id: "v1",
        type: "van",
        name: "White Delivery Van",
        color: "white",
        row: 3,
        col: 2,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "b2",
        type: "bus",
        name: "Orange Coach",
        color: "orange",
        row: 4,
        col: 0,
        orientation: "vertical",
        direction: "down",
        length: 3
      },
      {
        id: "c3",
        type: "car",
        name: "Yellow Hatchback",
        color: "yellow",
        row: 5,
        col: 1,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c4",
        type: "car",
        name: "Blue Cruiser",
        color: "blue",
        row: 5,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c5",
        type: "car",
        name: "Pink Mini",
        color: "pink",
        row: 6,
        col: 2,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c6",
        type: "car",
        name: "Green Sport",
        color: "green",
        row: 7,
        col: 0,
        orientation: "horizontal",
        direction: "left",
        length: 2
      }
    ]
  },
  {
    id: 10,
    name: "The Grand Escape",
    difficulty: "Master",
    subtitle: "The ultimate parking jam! Unravel the downtown labyrinth.",
    grid: { rows: 8, cols: 7, exitCol: 2, exitWidth: 3 },
    vehicles: [
      {
        id: "c1",
        type: "car",
        name: "Red Racer",
        color: "red",
        row: 0,
        col: 1,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c2",
        type: "car",
        name: "Yellow Sport",
        color: "yellow",
        row: 0,
        col: 3,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "c3",
        type: "car",
        name: "Purple Coupe",
        color: "purple",
        row: 0,
        col: 5,
        orientation: "vertical",
        direction: "up",
        length: 2
      },
      {
        id: "b1",
        type: "bus",
        name: "Cyan Megabus",
        color: "cyan",
        row: 2,
        col: 0,
        orientation: "horizontal",
        direction: "right",
        length: 4
      },
      {
        id: "b2",
        type: "bus",
        name: "Orange Highway Liner",
        color: "orange",
        row: 2,
        col: 6,
        orientation: "vertical",
        direction: "down",
        length: 4
      },
      {
        id: "v1",
        type: "van",
        name: "White Van",
        color: "white",
        row: 3,
        col: 4,
        orientation: "vertical",
        direction: "down",
        length: 2
      },
      {
        id: "t1",
        type: "truck",
        name: "Blue Semi Truck",
        color: "blue",
        row: 4,
        col: 0,
        orientation: "vertical",
        direction: "down",
        length: 3
      },
      {
        id: "c4",
        type: "car",
        name: "Pink Mini",
        color: "pink",
        row: 4,
        col: 2,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c5",
        type: "car",
        name: "Green Hatchback",
        color: "green",
        row: 5,
        col: 1,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c6",
        type: "car",
        name: "Yellow Sedan",
        color: "yellow",
        row: 5,
        col: 4,
        orientation: "horizontal",
        direction: "right",
        length: 2
      },
      {
        id: "c7",
        type: "car",
        name: "Purple Wagon",
        color: "purple",
        row: 6,
        col: 2,
        orientation: "horizontal",
        direction: "left",
        length: 2
      },
      {
        id: "c8",
        type: "car",
        name: "Red Cruiser",
        color: "red",
        row: 7,
        col: 3,
        orientation: "horizontal",
        direction: "right",
        length: 2
      }
    ]
  }
];
