/* eslint-disable @next/next/no-img-element -- static testimonial photos */
import data from "@/content/case-studies/testimonials.json";

/* Customer quotes from cvat.ai (src/content/case-studies/testimonials.json) at the foot of the demo pages and the /demo
   form. Only ICP-fit quotes (no academia / healthcare); a vertical's most relevant voices come first. */

type T = { quote: string; name: string; title: string; photo?: string; company: string };
const ALL = (data as { testimonials: T[] }).testimonials;
const by = (name: string) => ALL.find((t) => t.name === name);

const ORDER: Record<string, string[]> = {
  "mfg-qa": ["Maikel Boerebach", "Craig Metcalfe", "Jamie Gale"],
  robotics: ["Jamie Gale", "Fabian van Schevikhoven", "Maikel Boerebach"],
  "inspection-geo": ["Anthony Renard", "Vladimir Ponomarev", "Craig Metcalfe"],
  "precision-ag": ["Fabian van Schevikhoven", "Craig Metcalfe", "Maikel Boerebach"],
  sensors: ["Jamie Gale", "Vladimir Ponomarev", "Fabian van Schevikhoven"],
  default: ["Jamie Gale", "Maikel Boerebach", "Anthony Renard"],
};

/* Demo scenario key -> vertical, so a page's quotes match its picture. */
const SCENE_VERTICAL: Record<string, string> = {
  "defect-inspection": "mfg-qa", "wheel-inspection": "mfg-qa", "pcb-inspection": "mfg-qa", "package-inspection": "mfg-qa",
  "bin-picking": "robotics", "shared-aisle": "robotics",
  "roof-inspection": "inspection-geo", "utility-inspection": "inspection-geo", "solar-inspection": "inspection-geo",
  "parcel-mapping": "inspection-geo",
  "weed-detection": "precision-ag", "orchard-fruit": "precision-ag", "livestock-monitoring": "precision-ag",
  "thermal-inspection": "sensors", "security-camera": "sensors", "driving-camera": "sensors", "mining-shovel": "sensors",
};

export function Testimonials({ scenario }: { scenario?: string }) {
  const names = ORDER[SCENE_VERTICAL[scenario ?? ""] ?? "default"];
  const items = names.map(by).filter((t): t is T => !!t);
  return (
    <section aria-labelledby="testimonials-title" className="bg-white px-gutter py-[clamp(72px,8.6vw,124px)] text-surface">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-[14px] font-medium tracking-[0.12em] text-orange uppercase">Customers</p>
        <h2 id="testimonials-title" className="mt-3 max-w-[640px] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance">
          Why ML teams choose CVAT for their training data
        </h2>
        <ul className="mt-[clamp(40px,5vw,64px)] grid gap-4 md:grid-cols-3">
          {items.map((t) => (
            <li key={t.name} className="relative flex flex-col overflow-hidden rounded-2xl border border-surface/[0.07] bg-[#fafafa] p-6 sm:p-7">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#ff7300,#ff4800,#ffa800)]" />
              <span aria-hidden className="text-[48px] leading-none text-orange">&ldquo;</span>
              <p className="mt-1 flex-1 text-[16px] leading-[1.5] text-surface/80">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                {t.photo ? <img src={t.photo} alt="" className="size-11 rounded-full object-cover" /> : null}
                <span className="text-[14px] leading-[1.35]">
                  <span className="block font-medium">{t.name}</span>
                  <span className="text-surface/55">{t.title}, {t.company}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
