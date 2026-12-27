export interface Event {
  title: string;
  blurb: string;
  photos: string[]; // first photo is cover
  links: { label: string; href: string }[];
}

export const events: Event[] = [
  {
    title: "Sunbeam NYC",
    blurb: "A 12-hour coding event at Grace Church School with 40+ participants.", // rewrite in your voice
    photos: ["/events/sunbeam.jpg", "/events/sunbeam-2.jpg"],
    links: [{ label: "Website", href: "TODO" }],
  },
  {
    title: "Campfire Long Island",
    blurb: "A 12-hour game jam at Adelphi University, part of a game jam in 200+ cities.", // rewrite in your voice
    photos: ["/events/campfire.jpg", "/events/campfire-2.jpg"],
    links: [{ label: "Website", href: "TODO" }],
  },
  {
    title: "Haven NYC",
    blurb: "TODO: how it went, in your own words.",
    photos: ["/events/haven.jpg", "/events/haven-2.jpg"],
    links: [{ label: "Website", href: "TODO" }],
  },
];