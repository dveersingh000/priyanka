/* ==========================================================================
   PAINTINGS — one entry per artwork.
   To add a painting: put the full image in assets/images/paintings/ and a
   small (about 640px wide) copy in assets/images/thumbs/, then add a block
   below. `w` and `h` are the image's pixel size (keeps the layout steady
   while images load). `category` must be one of the ids in PAINTING_FILTERS.
   ========================================================================== */
window.PAINTING_FILTERS = [
  { id: "all", label: "All works" },
  { id: "devotional", label: "Devotional" },
  { id: "gurukul", label: "Gurukul & Music" },
  { id: "banaras", label: "Banaras" },
  { id: "portrait", label: "Portrait & Sketch" }
];

window.PAINTINGS = [
  {
    title: "Hanuman",
    file: "01-hanuman.webp", w: 1085, h: 1450, category: "devotional",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "A golden Hanuman crouched on a mountain peak, framed by a radiant sun halo and drifting clouds.",
    featured: true
  },
  {
    title: "Devotion to Nandi",
    file: "02-devotion-to-nandi.webp", w: 1024, h: 1280, category: "devotional",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "A saffron-robed sadhu rests beside a flower-garlanded Nandi, the sacred bull of Lord Shiva, under a temple bell."
  },
  {
    title: "The Saint and the Sacred Music",
    file: "03-saint-and-sacred-music.webp", w: 968, h: 1280, category: "gurukul",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "A saint with his ektara beside the Shivling, where music becomes prayer."
  },
  {
    title: "Kamdhenu Seva",
    file: "04-kamdhenu-seva.webp", w: 954, h: 1280, category: "devotional",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "A folk-style celebration of service to the sacred white cow, Kamdhenu, with two village boys."
  },
  {
    title: "Knowledge and Music",
    file: "05-knowledge-and-music.webp", w: 942, h: 1280, category: "gurukul",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "Gurukul boys learning and playing the flute: knowledge and music growing side by side."
  },
  {
    title: "Ganga Aarti",
    file: "06-ganga-aarti.webp", w: 966, h: 1280, category: "banaras",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "The evening aarti on the ghats of Banaras, glowing against a deep blue night.",
    featured: true
  },
  {
    title: "Gurukul Students",
    file: "07-gurukul-students.webp", w: 944, h: 1280, category: "gurukul",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "Students of an ancient gurukul, painted with the warmth of everyday learning."
  },
  {
    title: "Spirituality and Bhajan",
    file: "08-spirituality-and-bhajan.webp", w: 960, h: 1280, category: "gurukul",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "Students gathered in bhajan around a drum, a scene of shared spirituality and song."
  },
  {
    title: "Women of Banaras",
    file: "09-women-of-banaras.webp", w: 924, h: 1280, category: "banaras",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "Women in sarees walk past the temple spires and sacred cows of the Banaras ghats, a tribute to everyday grace.",
    featured: true
  },
  {
    title: "Meera Bai and Lord Krishna",
    file: "10-meera-bai-and-krishna.webp", w: 918, h: 1280, category: "devotional",
    medium: "Acrylic on canvas with gold-leaf accents", size: "36 × 48 in",
    blurb: "Meera Bai lost in love for Krishna, touched with gold leaf for a devotional glow."
  },
  {
    title: "Lord Rama and Shabari",
    file: "11-rama-and-shabari.webp", w: 1154, h: 869, category: "devotional",
    medium: "Acrylic on canvas", size: "36 × 48 in",
    blurb: "Shabari offers wild berries to Lord Rama beneath a great banyan tree."
  },
  {
    title: "Sketching Human Portrait",
    file: "12-sketching-human-portrait.webp", w: 706, h: 938, category: "portrait",
    medium: "Charcoal and pastel on toned paper", size: "Study from life",
    blurb: "A figure study in charcoal with golden pastel, drawn on toned paper."
  }
];

/* Classroom & mural work (no medium / size labels). */
window.MURALS = [
  {
    title: "\"F.A.I.L. = First Attempt In Learning\"",
    file: "13-mural-apj-abdul-kalam.webp", w: 1200, h: 1600,
    blurb: "A school wall portrait of Dr. A.P.J. Abdul Kalam with a message that turns failure into learning."
  },
  {
    title: "School Building with Kids",
    file: "14-mural-school-building.webp", w: 1600, h: 1200,
    blurb: "A cheerful classroom mural of a school and its students, painted to welcome young learners."
  },
  {
    title: "Save Water: the Water-Drop Mascot",
    file: "15-mural-water-drop.webp", w: 1200, h: 1600,
    blurb: "A friendly water-drop mascot with children, teaching care for the environment."
  },
  {
    title: "Spread Your Wings",
    file: "16-mural-spread-your-wings.webp", w: 1200, h: 1600,
    blurb: "A girl with colourful wings and the words \"Spread Your Wings, It's Time To Fly\"."
  }
];
