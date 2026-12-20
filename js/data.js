/**
 * Portfolio Data — Published Apps & Projects
 * To add a new project, append one object to the PROJECTS array below.
 */

window.PORTFOLIO_DATA = {
  publishedApps: [
    {
      title: "COVR Hospitality",
      company: "SM Technology",
      period: "Mar 2026 - Aug 2026",
      description:
        "Mobile job marketplace connecting hospitality businesses with skilled professionals. Map-based shift discovery, shift posting and applications, ratings and work verification.",
      stack: ["Flutter", "Dart", "Google Maps"],
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.covr.hospitality.app"
    },
    {
      title: "Flyd",
      company: "SM Technology",
      period: "Apr 2026 - Jun 2026",
      description:
        "Carpooling and ride-sharing app connecting drivers with empty seats to riders going the same way. In-app chat, carbon-savings tracking, women-only matching mode (Woman Mode).",
      stack: ["Flutter", "Dart"],
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.flyd.app"
    }
  ],

  /**
   * Projects Array
   * Schema: { title, tag, description, stack[], live, github, image }
   * Set image to e.g. "assets/projects/inkme.png" when you add a screenshot.
   */
  projects: [
    {
      title: "InkMe",
      tag: "Personal Web Project",
      description:
        "Browser-based web app that turns a photo of handwriting into typed pages that look hand-written, exported as PDF. Runs fully client-side, photos never leave the device. Image-analysis pipeline in TypeScript in a Web Worker, text-layout engine, pdf-lib export, IndexedDB storage, offline PWA, Vitest and Playwright tests.",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Zustand",
        "Dexie",
        "pdf-lib",
        "PWA"
      ],
      live: "https://resplendent-selkie-b1c7e6.netlify.app/",
      github: "",
      image: ""
    },
    {
      title: "ShohozKaz",
      tag: "Final Year Project, 2025",
      description:
        "Localized job marketplace app for short-term and daily-wage jobs, built independently. Live chat, real-time notifications, role-based access, KYC verification, admin panel, payment system.",
      stack: ["Flutter", "Dart", "Firebase"],
      live: "",
      github: "https://github.com/moshiurr4766/ShohozKaz",
      image: ""
    },
    {
      title: "DIU Travel Mate",
      tag: "Academic Project, 2025",
      description:
        "University transport app for real-time campus bus tracking with Google Maps API and secure authentication.",
      stack: ["Flutter", "Dart", "Firebase", "Google Maps API"],
      live: "",
      github: "https://github.com/moshiurr4766/Diu_Travel_Mate",
      image: ""
    }
  ]
};
