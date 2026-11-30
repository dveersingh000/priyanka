/* ==========================================================================
   SITE CONFIG — the one place to change contact details and links.
   Edit the values below, save, and refresh the page. No other file needs
   to change for these.
   ========================================================================== */
window.SITE_CONFIG = {
  name: "Priyanka Yadav",
  nameHindi: "प्रियंका यादव",

  phone: "8546064637",            // shown on the site and used for click-to-call
  phoneCountryCode: "91",         // India
  whatsapp: "918546064637",       // digits only: country code + number (used for wa.me links)
  email: "Gouriyadav868@gmail.com",
  address: "Defence Colony, Phulwariya, Distt. Varanasi (U.P.) 221106",

  // Her Instagram profile link, e.g. "https://www.instagram.com/her_handle/"
  // Use "" to hide every Instagram link on the site.
  instagram: "https://www.instagram.com/",
  instagramHandle: "",            // optional, e.g. "@priyanka.arts"

  // Files inside assets/docs/
  resume: "assets/docs/Priyanka_Yadav_Resume.pdf",
  paintingPortfolioPdf: "assets/docs/Priyanka_Yadav_Painting_Portfolio.pdf",

  // Pre-filled text when someone taps a WhatsApp button
  whatsappGreeting: "Namaste Priyanka! I saw your portfolio website and would like to connect.",

  // "What people say" cards. Two kinds of entry are supported:
  //   { quote: "...", who: "Parent", role: "Art class" }      -> quote card
  //   { label: "...", title: "...", text: "..." }             -> statement card (no quote)
  // NOTE: the two quotes below are DRAFT WORDING written on Priyanka's behalf,
  // attributed by role only. Please confirm them with the real people, or replace
  // them with their own words (and names, if they agree), before relying on them.
  // Leave the list empty to show the "What I bring" cards (highlights) instead.
  testimonials: [
    {
      quote: "My daughter comes home from art class full of colour and stories. Priyanka ma'am is patient and so creative; the children look forward to her class every week.",
      who: "Parent",
      role: "Art class"
    },
    {
      quote: "The mehndi was neat and so detailed, and she stayed calm and arrived on time on a busy morning. My bridal look lasted the whole day.",
      who: "Client",
      role: "Makeup & Mehndi"
    },
    {
      label: "Teaching",
      title: "2 years at Kids Sanskar Play School",
      text: "Taught drawing, colouring and craft to young children, and painted school wall murals, including an APJ Abdul Kalam portrait and the 'Spread Your Wings' wall."
    }
  ],

  // Shown as "What I bring" only when `testimonials` is empty. Based on her resume.
  highlights: [
    {
      label: "Teaching",
      title: "2 years as an Art Teacher",
      text: "Taught drawing, colouring and craft to young children at Kids Sanskar Play School, in a cheerful and encouraging classroom."
    },
    {
      label: "Classroom & murals",
      title: "School walls that inspire",
      text: "Painted school wall murals, including an APJ Abdul Kalam portrait and the 'Spread Your Wings' wall, to bring colour and messages into learning spaces."
    },
    {
      label: "Recognition",
      title: "Exhibited and awarded",
      text: "Six group exhibitions including a national-level show in New Delhi, Kala Mela 2021 award, and a painting selected at Rajya Lalit Kala Akademi, Lucknow."
    }
  ]
};
