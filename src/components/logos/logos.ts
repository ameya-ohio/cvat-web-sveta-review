export type CustomerLogo = {
  name: string;
  src: string;
  /** Tailwind height class; tuned per logo so the strip reads at one visual weight. */
  size: string;
};

const mono = (file: string) => `/assets/logos/${file}.svg`;

/**
 * 14 customer logos across six cells: four cells rotate two logos, two cells rotate three.
 * The first logo in each cell is what shows on load.
 */
export const LOGO_CELLS: CustomerLogo[][] = [
  [
    { name: "FERNRIDE", src: mono("fernride"), size: "h-[17px]" },
    { name: "TB Maestro", src: mono("tbmaestro"), size: "h-[25px]" },
    { name: "MiR", src: mono("mir"), size: "h-[32px]" },
  ],
  [
    { name: "EPAM", src: mono("epam"), size: "h-[28px]" },
    { name: "Gendo", src: mono("gendo"), size: "h-[27px]" },
  ],
  [
    { name: "Purdue University", src: mono("purdue"), size: "h-[24px]" },
    { name: "Vivint", src: mono("vivint"), size: "h-[23px]" },
    { name: "Arbo Air", src: mono("arbo-air"), size: "h-[24px]" },
  ],
  [
    { name: "Kombai", src: mono("kombai"), size: "h-[26px]" },
    { name: "Diligent", src: mono("diligent"), size: "h-[30px]" },
  ],
  [
    { name: "UIC College of Medicine", src: mono("uic-med"), size: "h-[22px]" },
    { name: "Tecnalia", src: mono("tecnalia"), size: "h-[36px]" },
  ],
  [
    { name: "Vimaan", src: mono("vimaan"), size: "h-[19px]" },
    { name: "Dragonfly AI", src: mono("dragonfly-ai"), size: "h-[26px]" },
  ],
];

/** All 14 logos in one row, for the marquee. */
export const LOGOS: CustomerLogo[] = LOGO_CELLS.flat();
