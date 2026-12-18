import { projects } from "./projects";

export interface ReelFrame {
  id: string;
  title: string;
  /** Short discipline tag shown on the frame (kept punchy for the HUD chip). */
  tag: string;
  year: string;
  href: string;
  img: string;
}

// Preview stills pulled from each project's showcase video / media and baked into
// /public/showreel/*.webp (viewport-cropped past the OBS/editor chrome + shadow-lifted;
// see scratchpad extractors). Includes the flagship SAO-X (multiplayer-tba) and MagViz;
// excludes Grannyspot and Glazer Games. Ordered to alternate dark/bright for rhythm.
const REEL: { id: string; tag: string; project?: string }[] = [
  { id: "antarya", tag: "Unreal Engine 5" },
  { id: "multiplayer-tba", tag: "UE5 · MMORPG" },
  { id: "magviz", tag: "UE5 · Archviz" },
  { id: "cricket-broadcast", tag: "Unreal Engine · Cricket" },
  { id: "cgi-teaser", tag: "UE5 Cinematics" },
  { id: "env-design-2", tag: "Environment Art" },
  { id: "unreal-horror", tag: "UE5 · Horror" },
  { id: "ai-therapist", tag: "AI Prototype" },
  { id: "couragely", tag: "Roblox · Horror" },
  { id: "first-target-shooting", tag: "UE5 · Gameplay" },
  { id: "env-design", tag: "Environment Art", project: "env-design-2" },
  { id: "techademy", tag: "Game Jam" },
  { id: "sasta-minecraft", tag: "Voxel Sandbox" },
];

export const reelFrames: ReelFrame[] = REEL.map(({ id, tag, project }) => {
  const p = projects.find((x) => x.id === (project ?? id));
  if (!p) throw new Error(`showreel: unknown project id "${id}"`);
  return {
    id,
    title: p.title,
    tag,
    year: p.year,
    href: id === "cricket-broadcast" ? "/work/cricket-broadcast" : p.links[0]?.href ?? "#work",
    img: (id === "cricket-broadcast" || id === "magviz") && p.media ? p.media : `/showreel/${id}.webp`,
  };
});
