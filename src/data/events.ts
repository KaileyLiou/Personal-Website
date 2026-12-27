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
    blurb: "",
    photos: ["/events/cocoa.jpg"],
    links: [{ label: "Website", href: "https://..." }],
  },
  {
    title: "Haven NYC",
    blurb: "",
    photos: ["/events/haven.jpg", "/events/haven-2.jpg"],
    links: [{ label: "Website", href: "TODO" }],
  },
  {
    title: "Sunbeam NYC",
    blurb: "A 12-hour coding event at Grace Church School with 40+ participants.",
    photos: ["/events/sunbeam.jpg", "/events/sunbeam-2.jpg"],
    links: [{ label: "Website", href: "TODO" }],
  },
  {
    title: "Campfire Long Island",
    blurb: "A 12-hour game jam at Adelphi University, part of a game jam in 200+ cities.",
    photos: ["/events/campfire.jpg", "/events/campfire-2.jpg"],
    links: [{ label: "Website", href: "TODO" }],
  },
];