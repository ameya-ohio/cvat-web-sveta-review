/*
 * Copy for /media-kit, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes).
 */

const A = "/assets/pages/media-kit";
const DRIVE = "https://drive.google.com/file/d/1aozRszvj9r56f_tVCw6NWQC4lFnTpfZZ/view";

export const INTRO = {
  title: "Welcome to our Media kit",
  description: "Download our logo and icon in SVG/PNG format.",
  cta: { label: "Download All", href: DRIVE },
} as const;

export const ABOUT = {
  title: "About",
  body: ["Logo is minimal so you can use it on any background.", "But is good to use black or white for this, or use some of our bright colors."],
} as const;

export const ASSETS = [
  { label: "LOGO", src: `${A}/logo.svg`, width: 88, height: 16, href: DRIVE },
  { label: "ICON", src: `${A}/icon.png`, width: 370, height: 370, href: DRIVE },
] as const;

export const IDEA = {
  title: ["Have an idea?", "We want to hear it!"],
  cta: { label: "Contact us", href: "https://youtrack.cvat.ai/form/447d9c98-ab4b-466e-bf9d-004f01b22f73" },
} as const;
