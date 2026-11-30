/* ==========================================================================
   MAKEUP & MEHNDI GALLERY — add photos here, nothing else to edit.

   1. Copy the photos into  assets/makeup/  or  assets/mehndi/
      (JPG, PNG or WEBP; ideally under 400 KB each, about 1200px on the long side).
   2. Add one line per photo to the matching list below.
   3. Save and refresh. Placeholders disappear automatically once a list has photos.

   Each entry:  { file: "name.jpg", title: "Bridal look", caption: "optional text" }
   For a smaller, faster grid you may also add  thumb: "name-small.jpg".

   Example:
     makeup: [
       { file: "bridal-1.jpg", title: "Bridal makeup", caption: "Red & gold bridal look" },
       { file: "party-1.jpg",  title: "Party makeup" }
     ],
   ========================================================================== */
window.BEAUTY_GALLERY = {
  makeup: [
    // { file: "bridal-1.jpg", title: "Bridal makeup", caption: "" },
  ],
  mehndi: [
    // { file: "bridal-mehndi-1.jpg", title: "Bridal mehndi", caption: "" },
  ]
};

/* Services shown in the Makeup & Mehndi section. Edit the text freely. */
window.BEAUTY_SERVICES = [
  {
    kind: "makeup", icon: "bridal",
    title: "Bridal Makeup",
    text: "Long-lasting, camera-ready bridal looks that suit your outfit, skin tone and traditions."
  },
  {
    kind: "makeup", icon: "party",
    title: "Party & Occasion Makeup",
    text: "Fresh, glowing looks for engagements, receptions, sangeet, festivals and family functions."
  },
  {
    kind: "mehndi", icon: "mehndi",
    title: "Bridal Mehndi",
    text: "Intricate, detailed bridal designs for hands and feet, drawn freehand with a fine cone."
  },
  {
    kind: "mehndi", icon: "mehndi2",
    title: "Festive & Party Mehndi",
    text: "Quick, elegant and trendy patterns for Karwa Chauth, Teej, Eid, weddings and celebrations."
  }
];
