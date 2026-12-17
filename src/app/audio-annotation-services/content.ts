/*
 * Copy for /audio-annotation-services, kept word for word from the Webflow page it replaces: the page ranks in
 * search, so only the layout changes. Images are the old page's own.
 */

const A = "/assets/pages/audio-annotation-services";

export const HERO = {
  title: "Audio and Speech Labeling Services by Industry Practitioners",
  description:
    "Hand off high-volume audio transcription and speech labeling to trained teams. We run the workflow, quality control, and delivery so you get datasets ready for voice AI.",
  cta: { label: "Get a quote", href: "/sales#services" },
  facts: ["300+ annotators in 12 time zones", "10+ years building data annotation software", "In-house platform, tailored to your workflow", "Quality-first labeling culture"],
  image: { src: `${A}/hero.svg`, alt: "Waveform split into two speakers, with a transcription and emotion attribute on Speaker 2" },
} as const;

export const LOGOS = {
  title: "Trusted by leading AI teams",
  items: [
    { src: `${A}/logo-2.webp`, alt: "Tecnalia", width: 260, height: 108 },
    { src: `${A}/image-595.webp`, alt: "Diligent", width: 300, height: 100 },
    { src: `${A}/logo-1.webp`, alt: "SITE Technologies", width: 282, height: 62 },
    { src: `${A}/attachment-1.webp`, alt: "Gendo", width: 294, height: 70 },
    { src: `${A}/universidad-de-valladolid.webp`, alt: "Universidad de Valladolid", width: 234, height: 138 },
    // Two logos aren't named on the Webflow page and their wordmarks are ambiguous, so they carry no alt text.
    { src: `${A}/footer-logo-1.webp`, alt: "", width: 276, height: 87 },
    { src: `${A}/fernride-log-1-1.webp`, alt: "FERNRIDE", width: 288, height: 40 },
    { src: `${A}/50cc3c-416f82ee040a41ebbb75dbdd4b8ea47fmv2-1.webp`, alt: "", width: 112, height: 136 },
  ],
} as const;

export const TASKS = {
  title: "Quality annotations for every audio task",
  description:
    "We support a wide range of speech and audio labeling tasks across single-speaker, multi-speaker, and non-speech recordings, delivering reliable annotations tailored to your AI model’s needs.",
  rows: [
    {
      id: "transcription",
      title: "Audio-to-Text Transcription",
      body: "We transcribe speech recordings into structured text labels.",
      items: ["Multi-language transcription", "Multi-speaker transcription with speaker-separated tracks", "Transcriptions for separate letters, words or whole phrases"],
      images: [{ src: `${A}/frame-855.svg`, alt: "Waveform with each speaker's transcript" }],
    },
    {
      id: "segmentation",
      title: "Audio Segmentation",
      body: "We split recordings into timestamped regions of interest so labels map to exact time intervals.",
      items: [
        "Voice activity detection (VAD) style segmentation (speech vs non-speech)",
        "Speaker turn segmentation for diarization",
        "Sound event segmentation (SED) for non-speech audio events",
      ],
      images: [{ src: `${A}/frame-855-1.svg`, alt: "Waveform split into speech and music segments" }],
    },
    {
      id: "classification",
      title: "Audio Classification and Attributes",
      body: "We assign categorical labels to speaker tracks or segments based on your labeling schema.",
      items: ["Single-label or multi-label tagging", "Speaker or segment attributes such as age, gender, accent, emotion", "Custom categorical labels defined by your taxonomy"],
      images: [{ src: `${A}/frame-877.svg`, alt: "Speaker 2 segment tagged with gender and emotion" }],
    },
  ],
} as const;

export const INDUSTRIES = {
  title: "Industries and applications",
  description:
    "From speech recognition datasets and call analytics to voice-enabled devices and accessibility workflows, we help teams turn raw audio into high-quality labeled data for real-world AI solutions.",
  items: [
    {
      title: "Conversational AI & Voice Assistants",
      body: "Speech transcription for ASR training, plus speaker separation and optional attributes.",
      image: `${A}/industry-conversational-ai-and-voice-assistants.webp`,
    },
    {
      title: "Contact Centers & Customer Support",
      body: "Transcription and segmentation for long calls, with speaker-level labeling and metadata.",
      image: `${A}/industry-contact-centers-and-customer-support.webp`,
    },
    {
      title: "Communication & Conferencing Platforms",
      body: "Captions, transcripts, and speaker separation datasets for meeting search and accessibility features.",
      image: `${A}/industry-communication-and-conferencing-platforms.webp`,
    },
    {
      title: "Consumer Devices & IoT",
      body: "Voice-enabled product datasets that need transcription, segmentation, and consistent labels.",
      image: `${A}/industry-consumer-devices-and-iot.webp`,
    },
    {
      title: "Automotive & Mobility",
      body: "In-cabin speech data labeling for noisy environments and multi-speaker scenarios.",
      image: `${A}/industry-automotive-and-mobility.webp`,
    },
    {
      title: "Media & Accessibility",
      body: "Subtitles and searchable audio archives with time-aligned transcripts.",
      image: `${A}/industry-media-and-accessibility.webp`,
    },
    {
      title: "Healthcare Voice Workflows",
      body: "Speech datasets for dictation and clinical audio, with security-first handling where required.",
      image: `${A}/industry-healthcare-voice-workflows.webp`,
    },
    {
      title: "Marine Acoustics & Bioacoustics",
      body: "Audio event segmentation and classification for underwater monitoring.",
      image: `${A}/industry-marine-acoustics-and-bioacoustics.webp`,
    },
  ],
  more: { title: "Didn’t find your use case?", body: "Contact us to discuss your project.", cta: { label: "Contact us", href: "/sales#services" } },
} as const;

export const PROCESS = {
  title: "Our process",
  steps: [
    {
      title: "Free Pilot Project",
      body: "Submit a small sample of your audio data for a free proof of concept. We label it using an agreed scope and guidelines, so you can review quality, turnaround time, and deliverables before committing.",
    },
    {
      title: "Proposal and Delivery Plan",
      body: "We prepare a detailed proposal based on the confirmed scope. It includes pricing, delivery schedule, batch structure, and the exact output formats you will receive.",
    },
    {
      title: "Production Labeling",
      body: "Our annotation team labels your full dataset at scale, following the approved guidelines. You get regular updates and staged deliveries based on the agreed cadence.",
    },
    {
      title: "Quality Assurance",
      body: "We run manual and automated quality checks to verify consistency and accuracy against the agreed criteria. You receive clear QA reporting with each delivery stage.",
    },
    {
      title: "Dataset Delivery",
      body: "We deliver the complete labeled dataset in the agreed format, along with a QA summary and final project notes for handoff to your ML team.",
    },
  ],
} as const;

export const SECURITY = {
  title: "Secure & compliant data labeling",
  description: "We take data protection seriously, from legal safeguards to technical controls.",
  points: [
    { title: "Privacy You Can Rely On", body: "All projects are governed by strict NDAs, and we follow GDPR and CCPA principles for data handling." },
    {
      title: "Secure Data Storage",
      body: "CVAT supports integration with your own cloud storage (AWS S3, Azure Blob, or Google Cloud), so your data never has to leave your environment.",
    },
    {
      title: "Controlled Access",
      body: "Each labeling project has its own isolated workspace with role-based access available to you and your annotation team.",
    },
  ],
} as const;

export const PRICING = {
  title: "Flexible pricing for datasets at any stage",
  description: "From one-time to long-term annotation projects with evolving datasets, we adapt to your workflow, not the other way around.",
  modelsLabel: "Pricing Models",
  models: ["Per minute", "Custom"],
  columns: ["Complete Dataset", "Incomplete Dataset"],
  rows: [
    { label: "Payment terms", values: ["Pay after labeling is complete", "Pay upfront, use over time"] },
    { label: "Minimum budget", values: ["$5,000", "$5,000"] },
  ],
  cta: { label: "Get a quote", href: "/sales#services" },
} as const;

export const CONTACT = {
  title: ["Get in Touch with", "Our Experts"],
  points: [
    "Analyze your current project pipeline",
    "Identify data labeling needs and automation opportunities",
    "Calculate potential savings on outsourcing labeling work",
  ],
  cta: { label: "Get a quote", href: "/sales#services" },
  image: { src: `${A}/get-in-touch.webp`, alt: "Annotator reviewing labeled aerial imagery at a monitor" },
} as const;

export const FAQ = {
  title: "Frequently Asked Questions",
  items: [
    {
      q: "What types of audio data and formats can you process?",
      a: [
        "We work with a broad range of speech and audio data, including single-speaker and multi-speaker recordings, long-form calls and meetings, voice assistant and IoT audio, in-cabin automotive recordings, clinical dictation, captioning workflows, and others.",
        "Our workflows cover transcription, timestamped segmentation, speaker-separated tracks, and classification or attribute tagging.",
        "On the format side, we are set up for common audio inputs such as MP3 and WAV, with cloud-based ingestion and audio processing workflows designed for scalable annotation.",
      ],
    },
    {
      q: "What quality control measures do you have in place?",
      a: [
        "We combine upfront scope alignment, approved annotation guidelines, pilot calibration, staged production reviews, and both manual and automated QA.",
        "Depending on the task, our quality controls can include ground-truth validation, IoU checks for timestamped segment matching, and WER/CER-based evaluation for transcription quality.",
        "We also provide clear QA reporting with each delivery stage so quality is visible and measurable throughout the project.",
      ],
    },
    {
      q: "Can you handle multilingual and dialect-specific audio?",
      a: [
        "Yes. We support multilingual transcription and can adapt workflows for dialect- and accent-specific audio.",
        "For each project, we define annotation schemas tailored to your data and requirements, including different languages, pronunciation patterns, accents, and other speech variations.",
        "This can include multiple transcription attributes within the same segment when needed, allowing us to handle dialect-specific use cases more accurately instead of forcing everything into a single generic transcription workflow.",
      ],
    },
    {
      q: "How do you ensure the quality and accuracy of audio annotations?",
      a: [
        "We start with a pilot project to align on the scope, schema, and acceptance criteria before scaling production. From there, our trained in-house annotation team follows project-specific guidelines in a workflow tailored to your use case, while reviewers and automated checks validate segments, transcripts, and attributes against agreed metrics.",
        "Any discrepancies are caught early through staged deliveries and QA summaries, which helps keep annotation quality consistent from the first batch through final handoff.",
      ],
    },
    {
      q: "What is the minimum amount of data you can label?",
      a: [
        "We don’t have a strict minimum in terms of data volume. Instead, we approach each project based on its complexity, annotation type, and quality requirements.",
        "For example, labeling 100 images with one object per frame using bounding boxes might take just a few hours. But 100 images with 10+ objects per frame, labeled with polygons or instance masks, would be significantly more time-consuming and costly. Because of this variability, we scope projects individually and provide a tailored quote after reviewing your dataset and requirements.",
        "That said, our minimum project budget starts at $5,000. This helps ensure we can allocate the right experts, maintain quality control, and deliver results that meet our standards. If you're unsure whether your project fits, feel free to reach out — we're happy to review your data and advise.",
      ],
    },
    {
      q: "Why choose us for audio annotation services?",
      a: [
        "Choose CVAT when you need both annotation capacity and technical depth. We combine 300+ annotators across 12 time zones, 10+ years of experience building annotation software, an in-house platform tailored to your workflow, and a quality-first labeling culture backed by trained in-house specialists.",
        "You also get a free pilot project to validate quality early, along with secure handling through NDAs, GDPR and CCPA principles, customer cloud storage integrations, and isolated role-based workspaces.",
      ],
    },
    {
      q: "How fast can you deliver annotated data?",
      a: ["Our typical turnaround time for contracted projects is approximately 1 month, though we always strive to deliver results faster when possible."],
    },
    {
      q: "Can you handle large-scale annotation projects?",
      a: [
        "Absolutely. We maintain a team of 300+ qualified annotators that we can scale up or down based on your volume requirements. We can also adjust our resources to match your data collection and training workflow and provide continuous annotation support through our subscription service model.",
      ],
    },
    {
      q: "Who will be labeling my data?",
      a: [
        "Your data will be handled by our in-house team of annotation specialists. Each team member has undergone comprehensive training and has experience with dozens of annotation projects, ensuring consistent, high-quality results.",
      ],
    },
    {
      q: "How do I start a data annotation project with you?",
      // The Webflow answer linked a retired draft page; the contact form now lives at /sales#services.
      a: ["Getting started is simple. Fill out our contact form to discuss your project requirements and timeline."],
      link: { text: "contact form", href: "/sales#services" },
    },
    {
      q: "Can I order a pilot project?",
      a: [
        "Yes, we encourage pilot projects. During the project evaluation stage, we offer a free proof of concept that allows us to assess your data and requirements, define the budget, demonstrate our annotation quality, and introduce you to the CVAT platform where we perform the labeling work.",
      ],
    },
  ],
} as const;

export const RESOURCES = {
  title: "Resources",
  more: { label: "See more", href: "/resources/blog-category/annotation-economics" },
  posts: ["how-to-choose-data-annotation-service-provider", "cloud-vs-on-premise-annotation-infrastructure", "annotation-services-pricing"],
} as const;
