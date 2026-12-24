// Pictures shown when a page is shared (WhatsApp, Facebook, LinkedIn, X).
// A page that sets its own `openGraph` replaces the one in the root layout
// completely, so each page has to list its image itself.
// Made from the home hero and the consulting and talks photo: 1200x630 JPEG.
export const SHARE_IMAGE = {
  url: "https://www.ventrocycling.com/image/share.jpg",
  width: 1200,
  height: 630,
  alt: "Ventro Cycling Coaching",
};

export const SHARE_IMAGE_TEAM = {
  ...SHARE_IMAGE,
  url: "https://www.ventrocycling.com/image/share-team.jpg",
};
