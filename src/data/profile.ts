// Central profile content. Edit here, the UI reads from this file.

export const profile = {
  name: "MrVayn",
  role: "Unreal Engine & Full-Stack Developer",
  // One-line role for the phone hero pill (the full title wraps at 375px).
  roleShort: "UE5 & Full-Stack Developer",

  // One-line thesis (hero). Identity first, credentials as facts.
  thesis:
    "I build gameplay systems, Niagara VFX and multiplayer in Unreal Engine 5, and ship full-stack products.",

  // The operator file, drawn from both resumes (game dev + SDE + AI).
  about:
    "I'm MrVayn, a game and software developer with 4+ years across Unreal Engine 5, real-time CGI/VFX, and full-stack web. I build gameplay frameworks and multiplayer systems in C++ and Blueprints, and ship apps with Next.js, TypeScript, and Postgres. My current games are Boundary and SAO-X. I co-founded Magadha Studios and led engineering for Antarya as CTO, including its IGDC 2025 showcase.",

  // Hero readout: three facts that do not repeat the About copy or the Impact wall.
  specialties: [
    { value: "Former CTO", label: "Magadha Studios" },
    { value: "IGDC", label: "2025 showcase" },
    { value: "4+", label: "Years in UE5" },
  ],

  // Core disciplines, used by the About section's second container.
  capabilities: [
    "UE5 gameplay systems & frameworks",
    "Multiplayer & server architecture",
    "Niagara VFX, Sequencer & cinematics",
    "Rigging, Control Rig & IK pipelines",
    "Full-stack web: Next.js · TypeScript",
    "Backend & cloud: Node · Postgres · Supabase",
    "LangChain · RAG · AI agents",
    "C++ · Python · system design",
  ],

  // Contact
  email: "aayush007work@gmail.com",
  emailHref: "mailto:aayush007work@gmail.com?subject=Project%20inquiry",
  availability: "Open for studio & contract work",

  // Set to "/MrVayn-CV.pdf" once the PDF is in public/; the Contact panel shows a
  // Download CV button only when this is non-null.
  resumeHref: null as string | null,
} as const;
