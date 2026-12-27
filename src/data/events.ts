export interface Event {
  title: string;
  blurb: string;
  photos: string[]; // first photo is cover
  links: { label: string; href: string }[];
}

export const events: Event[] = [
  {
    title: "Uplink Nova",
    blurb: "Currently organizing a 48-hour hardware hackathon in NYC for February 2027, one of six happening across the US.",
    photos: ["/events/uplink2.png","/events/uplink.png"],
    links: [{ label: "Website", href: "https://uplink.hackclub.com/" }],
  },
  {
    title: "Cocoa NYC",
    blurb: "Currently serving as Lead Organizer for a 12-hour satellite website jam in January 2027, one of 30+ happening across North America.",
    photos: ["/events/cocoa.png"],
    links: [{ label: "Website", href: "https://cocoa.hackclub.com/nyc" }],
  },
  {
    title: "Haven NYC",
    blurb: "Organized a 10-hour game jam at Urban Arts in November 2026 with 60+ participants and 19 sponsors, part of a 200+ city global game jam.",
    photos: ["/events/haven.jpg", "/events/haven2.jpg", "/events/haven3.jpg"],
    links: [{ label: "Website", href: "https://haven.hackclub.com/nyc" }],
  },
  {
    title: "Sunbeam NYC",
    blurb: "Organized a 12-hour all-girls social coding event at Grace Church School in August 2026 with 50+ participants and 10+ sponsors, one of 36 simultaneous events worldwide.",
    photos: ["/events/sunbeam.jpg", "/events/sunbeam2.jpg", "/events/sunbeam3.JPG"],
    links: [{ label: "Website", href: "https://sunbeam.hackclub.com/new-york-city" }],
  },
  {
    title: "Campfire Long Island",
    blurb: "Organized a 12-hour game jam at Adelphi University in February 2026, part of a 200+ city global game jam.",
    photos: ["/events/campfire.jpg", "/events/campfire2.jpg", "/events/campfire3.jpg"],
    links: [{ label: "Website", href: "https://campfire.hackclub.com/long-island" }],
  },
];