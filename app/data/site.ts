/* ------------------------------------------------------------------
   Site-wide facts. Anything that appears in more than one place (rate,
   location, availability, links, legal identity) lives here so the
   ticker, status card, Studio panel and footer can never disagree.
------------------------------------------------------------------ */

export const EMAIL = "hello@tinyrobotcompany.io";

/** Consulting day rate in euros, excl. VAT. Packages priced in days derive from it; it also prices changes to fixed-price work. */
export const DAY_RATE_EUR = 1500;

export const site = {
  name: "Tiny Robot Company",
  owner: "Simon Holmes, PhD",
  /** Where the work happens: remote, on site, any country. */
  location: "Anywhere",
  /** Earliest start date for new consulting work. */
  nextStart: "January 2027",
  availability: "From January 2027",
  /** Spoken languages, for calls and workshops. */
  languages: ["English", "French"],
  /** The one wording for languages, used everywhere on the site. */
  languageLine: "Calls in English or French · write in any language",
} as const;

export type Social = { label: string; handle: string; href: string };

export const socials: Social[] = [
  { label: "LinkedIn", handle: "/in/simon-holmes-phd", href: "https://www.linkedin.com/in/simon-holmes-phd/" },
  { label: "GitHub", handle: "/tinyrobotcompany", href: "https://github.com/tinyrobotcompany" },
  { label: "YouTube", handle: "@tinyrobotcompany", href: "https://www.youtube.com/@tinyrobotcompany" },
  { label: "Instagram", handle: "@tinyrobotcompany", href: "https://www.instagram.com/tinyrobotcompany/" },
  { label: "TikTok", handle: "@tinyrobotcompany", href: "https://www.tiktok.com/@tinyrobotcompany" },
];

/**
 * Legal identity for the legal notice (mentions légales / Impressum), from the
 * company's official registration (INSEE / INPI). A `null` renders as a
 * visible placeholder until the value is known.
 */
export const legal = {
  publisher: "TINY ROBOT COMPANY (TRC)", // dénomination, as registered
  legalForm: "SAS (société par actions simplifiée)",
  siren: "133 433 292",
  siret: "133 433 292 00017", // head office
  registration: "Registre national des entreprises (RNE, INPI), registered on 4 December 2026",
  activity: "IT systems and software consulting (NAF/APE 62.02A)",
  vatNumber: null as string | null, // not issued yet, e.g. "FR12 133433292"
  shareCapital: "€1,000" as string | null,
  address: "3 allée de Malezieu, 92290 Châtenay-Malabry, France", // head office
  publicationDirector: "Dr Simon Holmes, Président",
  email: EMAIL,
  host: {
    name: "Microsoft Ireland Operations Limited (Azure Static Web Apps)",
    address: "One Microsoft Place, South County Business Park, Leopardstown, Dublin 18, D18 P521, Ireland",
  },
  lastUpdated: "2026-12-14",
};

export const euro = (n: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

export const mailto = (subject: string, body?: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** Asked in every enquiry email, so the reply can come the way the sender prefers. */
export const CONTACT_FIELDS =
  "Name:\nCompany:\nPhone (optional):\nPreferred way to reach me (email / phone call / SMS / WhatsApp / Teams / Zoom / other):\n";

export const INTRO_CALL_MAILTO = mailto(
  "Intro call",
  `Hi Simon,\n\nI'd like to book a free 30-minute intro call.\n\n${CONTACT_FIELDS}\nWhat we're working on:\nA few times that suit me (with time zone):\n`,
);

/* ------------------------------------------------------------------
   Online services. Each stays switched off (null) until its account
   exists; the site then falls back to email, so nothing ever breaks.
------------------------------------------------------------------ */

/**
 * Booking page for the free intro call, e.g. a Cal.com or Calendly link.
 * Ask for phone and preferred contact method as booking questions there.
 */
export const booking = {
  url: "https://cal.com/tinyrobotcompany001/30min" as string | null,
  provider: "Cal.com" as string | null, // named in the privacy policy
};

/**
 * Waitlist / beta sign-up form backend. Web3Forms emails each submission
 * to the address the access key was created for. The key is designed to
 * be public (it can only send to that address).
 */
export const signupForm = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "5277ccd3-e45f-426f-b9b9-39070f240351" as string | null,
  provider: "Web3Forms",
};

/**
 * Weekly Brief newsletter. Sign-ups go straight to a MailerLite embedded
 * form (account + form IDs are public by design: they only allow
 * subscribing). Double opt-in is on, so nobody is added without
 * confirming by email.
 */
export const newsletter = {
  provider: "MailerLite",
  accountId: "2824102",
  formId: "205123146689284039",
  name: "The Weekly Brief",
  cadence: "every Monday",
};

export type IntroCall = { href: string; external: boolean; label: string };

/**
 * Where "book an intro call" goes: the booking page if there is one, else an email.
 * `notes` pre-fills the booking form's notes field (Cal.com's built-in "notes"
 * question), so the visitor starts from a template instead of a blank box.
 */
export function introCallLink(url: string | null = booking.url, notes?: string): IntroCall {
  if (!url) return { href: INTRO_CALL_MAILTO, external: false, label: "Email to book" };
  const href = notes ? `${url}${url.includes("?") ? "&" : "?"}notes=${encodeURIComponent(notes)}` : url;
  return { href, external: true, label: "Pick a time" };
}

/** How work gets delivered beyond one person. Shown under the services. */
export const capacity = {
  maxClients: 3,
  partners:
    "Larger builds are delivered with a small network of trusted specialists (design, data engineering, electronics), with me as your single, accountable lead.",
  subcontracting: "Also available as a subcontractor through your preferred supplier or integrator.",
};
