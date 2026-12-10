// Fictional classroom inventory. Each record describes a wrapped package.
const packages = [
  {
    id: "BD-001", name: "Mystery & Thriller", genre: "Mystery & Thriller",
    clue: "A small town hides a secret.",
    description: "One missing neighbor. Three familiar faces. Nobody tells quite the same story.",
    condition: "Good used condition", includedItems: ["Bookmark", "Sticker"],
    price: 12, quantity: 3, art: "amber-art", symbol: "?",
    altText: "Kraft-wrapped mystery package marked with a question mark."
  },
  {
    id: "BD-003", name: "Romance", genre: "Romance",
    clue: "An old letter gets a second chance.",
    description: "A reluctant return home brings two people back to the conversation they never finished.",
    condition: "Good used condition", includedItems: ["Floral bookmark", "Sticker"],
    price: 12, quantity: 4, art: "sage-art", symbol: "♡",
    altText: "Kraft-wrapped romance package marked with a heart."
  },
  {
    id: "BD-002", name: "Fantasy & Sci-Fi", genre: "Fantasy & Sci-Fi",
    clue: "An unlikely hero crosses worlds.",
    description: "The map ends at the gate. Across it, even the stars are unfamiliar.",
    condition: "Very good used condition", includedItems: ["Bookmark", "Pen"],
    price: 14, quantity: 2, art: "mauve-art", symbol: "✦",
    altText: "Kraft-wrapped fantasy and science fiction package marked with a star."
  },
  {
    id: "BD-004", name: "The Last Ferry", genre: "Cozy Mystery",
    clue: "Eight tickets sold. Nine passengers came ashore.",
    description: "A ferry clerk on a quiet island matches the ticket stubs to a set of muddy footprints.",
    condition: "Good used condition", includedItems: ["Bookmark", "Pencil"],
    price: 12, quantity: 2, art: "amber-art", symbol: "?",
    altText: "Kraft-wrapped cozy mystery package marked with a question mark."
  },
  {
    id: "BD-005", name: "Dead Air", genre: "Horror",
    clue: "Her radio plays only when the power goes out.",
    description: "During a blackout, a night-shift DJ hears her own voice taking requests from a studio that burned down years ago.",
    condition: "Good used condition", includedItems: ["Moon sticker", "Bookmark"],
    price: 13, quantity: 3, art: "mauve-art", symbol: "☾",
    altText: "Kraft-wrapped horror package marked with a crescent moon."
  },
  {
    id: "BD-006", name: "Love in the Margins", genre: "Romance",
    clue: "Someone keeps answering the notes in her used books.",
    description: "Two regulars at a neighborhood book exchange start a conversation in the margins of the same paperback.",
    condition: "Very good used condition", includedItems: ["Floral bookmark", "Pen"],
    price: 12, quantity: 4, art: "sage-art", symbol: "♡",
    altText: "Kraft-wrapped romance package marked with a heart."
  },
  {
    id: "BD-007", name: "Return Postage", genre: "Science Fiction",
    clue: "The postmark is from Earth. The letter is dated tomorrow.",
    description: "A mail sorter on a lunar station recognizes her brother’s handwriting on a letter addressed to a crater.",
    condition: "Good used condition", includedItems: ["Star sticker", "Bookmark"],
    price: 14, quantity: 2, art: "mauve-art", symbol: "✦",
    altText: "Kraft-wrapped science fiction package marked with a star."
  },
  {
    id: "BD-008", name: "A Pinch of Magic", genre: "Cozy Fantasy",
    clue: "Every wish baked into a pie comes true for the wrong customer.",
    description: "A village baker has until supper to track down six pies, starting with the one she sold to the mayor.",
    condition: "Very good used condition", includedItems: ["Recipe card", "Bookmark"],
    price: 14, quantity: 3, art: "sage-art", symbol: "✧",
    altText: "Kraft-wrapped cozy fantasy package marked with an outlined star."
  },
  {
    id: "BD-009", name: "The Missing Hem", genre: "Historical Fiction",
    clue: "The dress fits perfectly. The border is a coded message.",
    description: "In 1863, a dressmaker finds a coastal route stitched into a gown she has been hired to alter.",
    condition: "Good used condition", includedItems: ["Ribbon bookmark"],
    price: 13, quantity: 2, art: "amber-art", symbol: "◇",
    altText: "Kraft-wrapped historical fiction package marked with a diamond."
  },
  {
    id: "BD-010", name: "Low Tide", genre: "Adventure",
    clue: "The only map home disappears at high tide.",
    description: "Two cousins stranded on a barrier island discover a path of carved stones that shows itself twice a day.",
    condition: "Very good used condition", includedItems: ["Wave sticker", "Pencil"],
    price: 11, quantity: 3, art: "sage-art", symbol: "≈",
    altText: "Kraft-wrapped adventure package marked with two wavy lines."
  }
];
