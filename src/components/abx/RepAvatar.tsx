import { cn } from "@/lib/utils";
import type { Person } from "./types";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/* CVAT AE headshots (their LinkedIn photos, 11/4), by the name the demo agent writes into rep.name. Every demo page
   (AI SDR drafts, self-serve /demo pages, the /abx samples) gets its rep's face without the console storing a URL. */
const PHOTOS: Record<string, string> = {
  "cam barcus": "/assets/reps/cam-barcus.jpg",
  "camden barcus": "/assets/reps/cam-barcus.jpg",
  "morgan schneider": "/assets/reps/morgan-schneider.jpg",
  "landen collins": "/assets/reps/landen-collins.jpg",
  "nicole cierpial": "/assets/reps/nicole-cierpial.jpg",
  "grant jones": "/assets/reps/grant-jones.jpg",
};

/* The rep's photo (stored on the page, else the AE headshot by name), or their initials. */
export function RepAvatar({ rep, className }: { rep: Person; className?: string }) {
  const photo = rep.photo || PHOTOS[rep.name.trim().toLowerCase()];
  return photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photo} alt="" className={cn("size-7 rounded-full object-cover", className)} />
  ) : (
    <span aria-hidden className={cn("grid size-7 place-items-center rounded-full bg-surface text-[11px] font-medium text-white", className)}>
      {initials(rep.name)}
    </span>
  );
}
