/*
 * Copy for /about, kept word for word from the Webflow page it replaces: the page ranks in search, so only the
 * layout changes. Images are the old page's own.
 */

const A = "/assets/pages/about";

export const HERO = {
  title: "CVAT Helps Companies Build Future-Proof Vision & Audio AI Models",
  cta: { label: "We’re Hiring!", href: "/careers" },
  image: { src: `${A}/aboput-us-hero.webp`, alt: "CVAT annotation workspace with vehicles labeled on an aerial image", width: 1410, height: 1052 },
} as const;

export const HISTORY = {
  title: "Built by Computer Vision Engineers and Open Source Contributors",
  /** `acronym` renders "CVAT (Computer Vision Annotation Tool)" with the initials picked out, as on the old page. */
  events: [
    {
      year: "2017",
      body: "CVAT began as an internal tool at Intel in 2017 to help computer vision engineers efficiently label training data. At the time, annotation was a bottleneck, and the available tools were closed, limited, or not scalable. The team built CVAT on top of VATIC, an open-source video annotation tool from Irvine, California, to automate and accelerate labeling for Intel’s internal projects.",
    },
    {
      year: "2018",
      before: "In 2018, they later released the project as open source on GitHub, calling it CVAT (",
      acronym: ["Computer", "Vision", "Annotation", "Tool"],
      after:
        "), and it quickly grew into one of the most widely adopted annotation tools worldwide, helping both researchers and companies prepare datasets for autonomous driving, robotics, and other computer vision domains.",
    },
    {
      year: "2022",
      body: "In 2022, CVAT spun out into an independent company, CVAT.ai. The mission remained the same: to transform raw, unstructured visual data into high-quality datasets that enable AI to solve real human problems and drive digital transformation.",
    },
    {
      year: "Now",
      body: "Today, CVAT powers annotation workflows for hundreds of thousands of teams worldwide. It has been downloaded millions of times, forked thousands of times, and contributed to by a global open-source community.",
    },
  ],
} as const;

export const MISSION = {
  title: "Our Mission",
  body: "High-quality labeled data is the heartbeat of every AI system. Our mission is to make that foundation better, faster, and more collaborative by transforming raw and unstructured visual and audio data into high-quality datasets that enable AI to solve real human problems and drive digital transformation.",
  image: { src: `${A}/our-mission.svg`, width: 1340, height: 152 },
} as const;

export const VALUES = {
  title: "Our Values",
  points: [
    {
      title: "Customer Focus",
      body: "We listen carefully and act quickly. Our goal is to provide an excellent experience for our customers through clear communication, reliable delivery, and innovation.",
    },
    {
      title: "Results",
      body: "We set ambitious goals and take responsibility for achieving them. We solve problems, focus on outcomes, and strive for perfect execution in everything we do.",
    },
    {
      title: "Innovation",
      body: "We embrace curiosity and informed risk-taking. Every idea matters, and every success or mistake helps us move forward and create something better.",
    },
    {
      title: "Discipline",
      body: "We keep our word and take pride in doing things right. Integrity, attention to detail, and safety guide every project we plan and execute.",
    },
    {
      title: "Quality",
      body: "We aim for excellence, not just in what we build, but in how we build it. We learn, adapt, and continuously improve to deliver products that stand the test of time.",
    },
    {
      title: "Environment & Culture",
      body: "We value diversity, openness, and teamwork. We respect each other, celebrate our achievements, and share knowledge so that we can grow together.",
    },
  ],
} as const;

export const TEAM = {
  title: "Meet the team",
  founders: [
    {
      name: "Nikita Manovich",
      role: "Co-founder & CEO",
      photo: `${A}/nikita-manovich.jpg`,
      bio: "Nikita is the original architect and lead developer of CVAT. He built the core engineering team from the ground up and fostered a global open-source community around the project. Today, he leads the company’s vision and execution as CEO.",
    },
    {
      name: "Boris Sekachev",
      role: "Co-founder & CTO",
      photo: `${A}/boris-sekachev.jpg`,
      bio: "Boris was the lead frontend developer for CVAT during its time at Intel. As the primary contributor to the platform, he brings a strong product vision shaped by a deep belief in Data-Centric AI. He now oversees CVAT’s product and technical strategy as CTO.",
    },
  ],
  members: [
    { name: "Andrey Zhavoronkov", role: "DevOps & Backend Engineer", photo: `${A}/andrey-zhavoronkov.jpg` },
    { name: "Maxim Zhiltsov", role: "Backend Engineer", photo: `${A}/maxim-cvat.webp` },
    { name: "Roman Donchenko", role: "DevOps & Backend Engineer", photo: `${A}/roman-donchenko.jpg` },
    { name: "Sveta Golubeva", role: "Content Marketing Manager", photo: `${A}/sveta-cvat.webp` },
    { name: "Kirill Lakhov", role: "Frontend Developer", photo: `${A}/kirill-cvat.webp` },
    { name: "Artem Filippov", role: "Project Manager, Labeling Services", photo: `${A}/artem-cvat-new.webp` },
    { name: "Ksenia Kochneva", role: "Legal Counsel", photo: `${A}/ksenia-kochneva.jpg` },
    { name: "Ekaterina Denisova", role: "Executive Assistant", photo: `${A}/ekaterina-denisova.jpg` },
    { name: "Kais Mter", role: "Project Manager, Labeling Services", photo: `${A}/kais-mter.jpg` },
    { name: "Peter Iosipov", role: "DevOps Engineer", photo: `${A}/peter-cvat.webp` },
    { name: "Grigoriy Svechnikov", role: "Senior Backend Engineer", photo: `${A}/gregory-cvat.webp` },
    { name: "Ivan Kuroedov", role: "Project Manager, Labeling Services", photo: `${A}/ivan-cvat.webp` },
    { name: "Alexey Sosov", role: "Backend Developer", photo: `${A}/alexei-sosov.webp` },
    { name: "Alexey Zinovyev", role: "Frontend Engineer", photo: `${A}/alexey-zinovyev-cvat.webp` },
    { name: "Gleb Potapov", role: "Frontend Engineer", photo: `${A}/gleb-potapov-cvat.webp` },
    { name: "Yulia Budnikava", role: "HR Specialist", photo: `${A}/yulia-budnikava-cvat.webp` },
    { name: "Andrei Evtikheev", role: "Software Engineer in Test", photo: `${A}/andrei-evtikheev-cvat.webp` },
  ],
  community: { name: "Global Community", role: "300+ contributors on GitHub", href: "https://github.com/cvat-ai/cvat/graphs/contributors" },
} as const;

export const OFFICES = {
  title: "Address",
  items: [
    { title: "US Office", address: "2810 N Church St Suite 88367 Wilmington, DE 19802", href: "https://www.google.com/maps?cid=7838201893104240516" },
    {
      title: "Registered Agent & PO Box",
      address: "16192 Coastal Highway, Lewes, DE 19958, County of Sussex",
      href: "https://www.google.com/maps?cid=7781446226892216569",
    },
    {
      title: "EU Office",
      address: "Evagora Pallikaridi 20, Office 301, Paphos 8010, Cyprus",
      href: "https://www.google.com/maps/place/Evagora+Pallikaridi+20-301,+Pafos+8010,+Cyprus/@34.7786248,32.4243546,134m",
    },
  ],
} as const;

export const LINKS = [
  { title: "Careers", body: "Want to join us? View CVAT current job postings.", cta: { label: "Explore", href: "/careers" } },
  { title: "Sales", body: "Get in touch with our sales team for demos or product questions.", cta: { label: "Get in touch", href: "/sales" } },
  { title: "Resources", body: "Explore product updates, company news, video tutorials.", cta: { label: "Read more", href: "/resources" } },
] as const;

export const CLOSING = {
  title: "Get Started Today",
  description: "Build, scale, and deliver high-quality training data for your AI models with CVAT.",
  ctas: [
    { label: "Try CVAT Online", href: "https://app.cvat.ai/auth/register" },
    { label: "Talk to sales", href: "/sales" },
  ],
  note: "Free plan available • No credit card required • GDPR & CCPA compliant",
} as const;
