// Proof-of-work content: the credibility ticker and the Impact stat wall.
// Identity-first (UE5 + software engineering), numbers stated as facts, never as asks.
// Everything here is real (resume + live product data). Site copy never uses em dashes.

/** Slim credibility ticker between the hero and About. Short, factual, identity-first. */
export const proofChips: string[] = [
  "Unreal Engine 5 · gameplay, netcode, VFX",
  "Boundary · cricket game in development",
  "SAO-X · playable multiplayer RPG",
  "MagViz · real-time archviz, sold commercially",
  "UE MCP Conductor · autonomous AI tooling",
  "Full-stack & AI product engineering",
  "Couragely and Tower Divers · Roblox releases",
  "Magadha Studios · co-founder and former CTO",
  "Antarya showcased at IGDC 2025",
];

export interface ImpactStat {
  value: string;
  label: string;
  context: string;
}

/** Impact: the work, stated plainly. */
export const impactStats: ImpactStat[] = [
  { value: "MMO", label: "Playable prototype", context: "SAO-X, a multiplayer action RPG: GAS combat, trading, PvP, and inventory working at 100 players per instance." },
  { value: "2", label: "Roblox games released", context: "Couragely and Tower Divers are both playable on Roblox." },
  { value: "40x", label: "Faster editor iteration", context: "Estimated on repetitive editor tasks: my Unreal MCP's 70+ tools and 23 workflow recipes turn hours of busywork into minutes." },
  { value: "20", label: "Person studio", context: "Led engineering at Magadha Studios as co-founder and CTO." },
  { value: "IGDC", label: "2025 showcase", context: "Showcased Antarya at the India Game Developer Conference." },
  { value: "1st", label: "Round closed", context: "Helped close Magadha Studios' first funding round while serving as CTO." },
];
