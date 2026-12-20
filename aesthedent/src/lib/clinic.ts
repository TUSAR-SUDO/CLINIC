/**
 * Single source of truth for Aesthédent's confirmed brand details.
 *
 * Source: the clinic content pack supplied by the owner
 * (clinic_data.json + clinic_profile.md). Do not add reviews, ratings, awards,
 * patient counts, prices or fees here.
 *
 * TODO(clinic): the address and hours were read off a prescription pad photo.
 * Confirm the "Barada Matha" spelling and the exact street before launch.
 */
export const CLINIC = {
  name: "Aesthédent Clinic",
  wordmark: "AESTHÉDENT",
  tagline: "The expertise you desire & the experience you deserve...",
  address: {
    line1: "265, Giani Zail Singh Rd",
    line2: "Basisthanagar, Old Town",
    landmark: "Plus Code: 6RPQ+52 Bhubaneswar",
    city: "Bhubaneswar",
    state: "Odisha",
    postalCode: "751002",
    country: "IN",
    shortLine1: "265, Giani Zail Singh Rd",
    shortLine2: "Basisthanagar, Old Town",
  },
  maps: {
    placeQuery:
      "Aesthedent Clinic, 265, Giani Zail Singh Rd, Basisthanagar, Old Town, Bhubaneswar, Odisha 751002",
    shareUrl:
      "https://www.google.com/maps/search/?api=1&query=Aesthedent+Clinic,+265,+Giani+Zail+Singh+Rd,+Basisthanagar,+Old+Town,+Bhubaneswar,+Odisha+751002",
    plusCode: "6RPQ+52 Bhubaneswar, Odisha",
    embedUrl:
      "https://maps.google.com/maps?q=Aesthedent+Clinic,+265,+Giani+Zail+Singh+Rd,+Basisthanagar,+Old+Town,+Bhubaneswar,+Odisha+751002&t=&z=17&ie=UTF8&iwloc=B&output=embed",
  },
  phone: {
    primaryDisplay: "96924 85602",
    primaryHref: "tel:+919692485602",
  },
  hours: {
    timeZone: "Asia/Kolkata",
    morning: { label: "9:30 AM – 1:30 PM", opens: 9 * 60 + 30, closes: 13 * 60 + 30 },
    evening: { label: "4:30 PM – 8:30 PM", opens: 16 * 60 + 30, closes: 20 * 60 + 30 },
    closedDay: "Thursday",
    display: "Monday – Sunday · 9:30 AM – 1:30 PM & 4:30 PM – 8:30 PM",
    closedDisplay: "Thursday closed",
  },
  doctors: [
    {
      name: "Dr. Manisha Mohanty",
      role: "Founder, Dental Surgeon & Aesthetician",
      credentials:
        "BDS · MPH (Gold Medalist) · FMC & FAD (ILAMED, Germany) · PMU Certified",
      registration: "1307(A)",
      experience: "10+ years",
      avatar: "/images/doctors/dr-manisha.webp",
      imagePosition: "50% 12%",
    },
    {
      name: "Dr. Shaswatee Panda",
      role: "Endodontist",
      credentials: "Master's in Conservative Dentistry & Endodontics",
      registration: null,
      experience: "5+ years",
      avatar: null,
      imagePosition: null,
    },
  ],
  /** TODO(clinic): replace with the real booking destination when confirmed. */
  bookingHref: "tel:+919692485602",
  nav: [
    { label: "Dental", href: "/dental" },
    { label: "Skin", href: "/skin" },
    { label: "Hair", href: "/hair" },
    { label: "PMU", href: "/pmu" },
    { label: "Doctors", href: "/doctors" },
    { label: "Contact", href: "/contact" },
    { label: "Our clinic", href: "/our-clinic" },
  ],
} as const;

export type ClinicOpenState = {
  isOpen: boolean;
  /** Headline such as "Open now" or "Closed". */
  label: string;
  /** Supporting line such as "Until 8:30 PM" or "Closes on Thursdays". */
  detail: string;
};

const WEEKDAY_INDEX: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 0,
};

const minutes = (hour: number, minute = 0) => hour * 60 + minute;

const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Live open/closed state in the clinic's timezone, following the confirmed
 * hours: 9:30 AM – 1:30 PM and 4:30 PM – 8:30 PM, closed on Thursdays.
 */
export function getClinicOpenState(now: Date = new Date()): ClinicOpenState {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: CLINIC.hours.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  const weekday = WEEKDAY_INDEX[part("weekday")] ?? 0;
  const clock = minutes(Number(part("hour") || 0), Number(part("minute") || 0));

  const closedWeekday = WEEK.findIndex((day) => day === CLINIC.hours.closedDay);
  if (weekday === closedWeekday) {
    return {
      isOpen: false,
      label: "Closed today",
      detail: CLINIC.hours.closedDisplay,
    };
  }

  const { morning, evening } = CLINIC.hours;

  if (clock < morning.opens) {
    return { isOpen: false, label: "Closed", detail: `Opens ${morning.label.split(" – ")[0]}` };
  }
  if (clock < morning.closes) {
    return { isOpen: true, label: "Open now", detail: `Until ${morning.label.split(" – ")[1]}` };
  }
  if (clock < evening.opens) {
    return { isOpen: false, label: "Closed", detail: `Opens ${evening.label.split(" – ")[0]}` };
  }
  if (clock < evening.closes) {
    return { isOpen: true, label: "Open now", detail: `Until ${evening.label.split(" – ")[1]}` };
  }

  return { isOpen: false, label: "Closed", detail: `Opens ${morning.label.split(" – ")[0]} tomorrow` };
}

export const SERVICE_TABS = CLINIC.nav.slice(0, 4);
