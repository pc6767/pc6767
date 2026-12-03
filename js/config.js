/* ──────────────────────────────────────────────────────────────
   EDIT YOUR DETAILS HERE  ·  येथे माहिती बदला
   Everything below is safe to change. Leave a value as "" to hide it.
   ────────────────────────────────────────────────────────────── */
window.WEDDING = {
  // Wedding muhurta (India time, +05:30). Countdown counts to this.
  weddingTime: "2026-12-27T18:48:00+05:30",
  receptionTime: "2026-12-27T20:00:00+05:30",
  receptionEnd: "2026-12-27T22:30:00+05:30",

  // Engagement (already done) – used for "days since engagement"
  engagementDate: "2025-12-06T00:00:00+05:30",

  venueName: "Jijau Garden Mangal Karyalay",
  venueAddress: "Theur Phata, Kunjirwadi, Pune–Solapur Road, Pune",
  mapQuery: "Jijau Garden Mangal Karyalay Kunjirwadi Pune",

  // RSVP goes to this WhatsApp number (country code + number, digits only, e.g. "919876543210").
  // If empty, WhatsApp opens and the guest picks who to send it to.
  rsvpWhatsApp: "919657476767",

  // Contact people shown under RSVP. Example:
  // { en: "Chand family", mr: "चंद परिवार", phone: "+91 98765 43210" }
  contacts: [],

  // Parents / family lines shown under the invitation. Example:
  // { en: "Mr. & Mrs. ___ Chand", mr: "श्री. व सौ. ___ चंद" }
  parents: [],

  // Small one-line notes under the groom / bride cards (optional)
  groomNote: { en: "", mr: "" },
  brideNote: { en: "", mr: "" },

  // Background song: music/Aaj sajeya.mp3 (a space in a file name is written as %20 below)
  // If the file is missing, a soft built-in shehnai-style tune plays instead.
  musicFile: "music/Aaj%20sajeya.mp3",
  musicTitle: "Aaj Sajeya",
  musicStartAt: 0   // seconds; e.g. 30 to start from the chorus
};
