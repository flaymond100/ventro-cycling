// Athlete results for the homepage. Taken from the testimonials page (real
// athletes, first names only). TODO Kosta: add 1-2 named Prolog / NRC riders
// with one result each, with their consent.

export type AthleteResult = {
  name: string;
  discipline: string;
  result: string; // one line, numbers set in mono on the page
  quote: string;
};

export const ATHLETES: AthleteResult[] = [
  {
    name: "John",
    discipline: "Zwift racing",
    result: "FTP 160 → 255 W",
    quote:
      "My FTP went from 160 to 255 watts. Weekly check-ins and personalised plans made a world of difference.",
  },
  {
    name: "Mark",
    discipline: "Gran fondo",
    result: "+40 W FTP · Gran Fondo Austria 2025",
    quote:
      "His structured plans gave me clarity and purpose. I feel fitter, faster and more confident than ever on the bike.",
  },
  {
    name: "Amy",
    discipline: "Road racing",
    result: "First season, women's Bundesliga",
    quote:
      "I wanted support with power, but also racing strategy, positioning, nutrition and recovery. The personalised support has been excellent.",
  },
  {
    name: "Olly",
    discipline: "Zwift Racing League",
    result: "ZRL race win",
    quote:
      "Not only did I increase my FTP, I also achieved one of my biggest goals: winning a Zwift Racing League race.",
  },
];
