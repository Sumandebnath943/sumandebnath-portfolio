import { AudioLines, Clapperboard, FileJson, Film, ImageIcon, ListChecks, Radar, Route, ScanLine, Send, Sparkles, TrendingUp } from "lucide-react";

// Based on the private project's navigation, contract, Flow tool notes and
// December 2026 acceptance record. Public examples are fictional.
export const facts = [
  { value: "11", label: "Studio modules" },
  { value: "20", label: "Feasibility dimensions" },
  { value: "4", label: "Google Flow stages" },
  { value: "7", label: "Production board stages" },
  { value: "0", label: "Handwritten prompt edits in the verified run" },
  { value: "13s", label: "Finished 1080p Short in that run" },
];

export const lifecycle = ["Concept", "Draft", "In Flow", "Rendered", "Signed off", "Uploaded", "Published"];

export const workflow = [
  {
    title: "Research and select",
    icon: Radar,
    automated: "Trend Radar searches public YouTube data across 13 core and three adjacent themes. Competitor Intelligence refreshes a watchlist through upload playlists, so a refresh uses no search calls.",
    owner: "Review the results, write original research notes and choose which idea to develop. The idea model receives creator-authored notes and selected themes.",
  },
  {
    title: "Develop and approve",
    icon: Sparkles,
    automated: "Idea Engine drafts five or ten concepts and scores them across ten editorial criteria. Creative Director writes the story, visual world spec and scene prompts, then runs rule checks, an independent AI critique and bounded repair.",
    owner: "Choose the concept, review the creative direction, make optional edits and approve the validated brief. Creative edits invalidate the previous review.",
  },
  {
    title: "Generate and assemble",
    icon: Clapperboard,
    automated: "The custom Flow tool turns the brief into a keyframe, adapts the prompts to what it sees, reviews clips and builds the cut from approved footage.",
    owner: "Move the brief JSON into Flow, approve displayed credits, decide on licensed music or Foley, watch and listen to the cut, and bring the MP4 and report JSON back.",
  },
  {
    title: "Reconcile and release",
    icon: Send,
    automated: "Autopilot matches the returned report to the project, compares it with the MP4 and prepares a release kit. After explicit sign-off, it can upload through YouTube’s resumable API and read back the result.",
    owner: "Check the final file, metadata, commercial audio rights and synthetic-content disclosure. Sign off on that cut and choose the release visibility or schedule.",
  },
  {
    title: "Measure and learn",
    icon: TrendingUp,
    automated: "Autopilot syncs authorized YouTube Analytics, matches performance to production records and generates rule-based recommendations with zero model calls.",
    owner: "Review the evidence and approve any recommendation before it can change the creative guide.",
  },
];

export const flowStages = [
  {
    name: "Story",
    icon: FileJson,
    detail: "Import the approved Production Brief. Flow inspects the premise, hook, visual direction, camera, scene sequence and editing instructions. Each brief carries a project ID that keeps the session and its report tied to the same job.",
    output: "Reviewed story and prompts",
  },
  {
    name: "Frame",
    icon: ImageIcon,
    detail: "Nano Banana 3 creates the vertical starting image. A visual check reads the actual frame for scale, geometry and prop placement so the motion prompt can reflect where the objects ended up.",
    output: "Approved 9:16 keyframe",
  },
  {
    name: "Clips",
    icon: ScanLine,
    detail: "Review prompt risks before approving a Veo 3.1 Lite generation. The tool checks the resulting clip and extracts its actual last frame as the next scene’s starting point. A failed result can trigger a safer rewrite and a bounded retry.",
    output: "Reviewed clips and continuity frames",
  },
  {
    name: "Export",
    icon: AudioLines,
    detail: "Assemble approved clips, trim, add the hook overlay, and mix original audio with an optional licensed music track. The tool renders a 720p or 1080p vertical MP4 and exports a separate Production Report with the outcome.",
    output: "Finished MP4 and report JSON",
  },
];

export const modules = [
  { group: "Discover", entries: [
    { name: "Trend Radar", detail: "Theme-based discovery, deduplicated results, freshness tracking and quota-aware caching." },
    { name: "Competitor Intelligence", detail: "Watchlists, recent uploads and creator notes stored separately from API results." },
  ] },
  { group: "Create", entries: [
    { name: "Idea Engine", detail: "Quick and deep ideation, scoring, favorites, rejection feedback and duplicate checks." },
    { name: "Creative Director", detail: "Editable storyboards, visual world specs, production feasibility checks and gated brief export." },
    { name: "Production Studio", detail: "Seven-stage board with next actions, media reconciliation, credit tracking and learning sync." },
  ] },
  { group: "Publish and learn", entries: [
    { name: "Publishing Studio", detail: "Technical media checks, rights and disclosure sign-off, release metadata and direct upload." },
    { name: "Analytics", detail: "Authorized channel metrics over 7-, 28- and 90-day and lifetime windows, with explicit unavailable states." },
    { name: "Learning Engine", detail: "Production memory and an approval queue for recommendations drawn from production and performance." },
  ] },
  { group: "Workspace", entries: [
    { name: "Dashboard", detail: "Project home for brief and report exchange, private MP4 playback and local-to-cloud migration." },
    { name: "Activity Logs", detail: "A cloud timeline of project milestones and studio actions." },
    { name: "Settings", detail: "Account and connection health, studio defaults and AI usage limits." },
  ] },
];

export const engineering = [
  {
    title: "The idea is tested for what the camera can show",
    insight: "Make the physical action simple enough to survive generation.",
    text: "The feasibility engine checks 20 dimensions, including relative scale, prop geometry, contact points, camera motion and scene continuity. A tiny moving tool once produced an oversized prop. That failure became a reusable lesson: test the visible effect or a stable prop when the moving mechanism repeatedly breaks.",
  },
  {
    title: "The storyboard can resume after a provider failure",
    insight: "A failed review should leave the completed story intact.",
    text: "Autopilot persists each stage and its result. A request advances one stage at a time, so a provider interruption can leave a draft paused at the critic while preserving the story and visual spec. The server rechecks readiness before approval or export, including after a manual edit.",
  },
  {
    title: "Scene two starts from the frame that actually exists",
    insight: "Carry continuity as an image.",
    text: "The generated frame can move a hand or prop away from its position in the script. Flow’s risk review surfaced three spatial mismatches in the verified run, and the owner accepted an automatic rewrite before spending clip credits. The approved last frame of scene one then anchored scene two.",
  },
  {
    title: "Release approval belongs to a specific cut",
    insight: "A new export needs a fresh decision.",
    text: "The report is matched by project ID. The studio compares its duration, dimensions and file size with the MP4, then binds approval to that file’s fingerprint. A replacement cut needs fresh sign-off. The direct upload records YouTube’s actual visibility separately from the requested visibility.",
  },
];

export const contractSamples = [
  {
    name: "Production Brief",
    direction: "Autopilot → owner → Flow",
    detail: "Carries the concept, hook, visual style, model choices, keyframe and motion prompts, scene order, music direction, editing instructions and suggested publishing metadata.",
    excerpt: {
      schemaVersion: "1.1",
      externalProjectId: "example-001",
      aspectRatio: "9:16",
      numScenes: 2,
      videoDuration: 8,
    },
  },
  {
    name: "Production Report",
    direction: "Flow → owner → Autopilot",
    detail: "Returns planned settings, actual render details, attempt and credit evidence, quality findings and publishing metadata alongside the MP4.",
    excerpt: {
      schemaVersion: "1.1",
      externalProjectId: "example-001",
      actualResults: { finalVideoDurationSeconds: 13 },
      generationTracking: { confirmedCreditsUsed: null },
    },
  },
];

export const guardrails = [
  { title: "Credits and model limits", detail: "Autopilot reserves usage against an app cap before a free-tier call, stops on quota exhaustion and permits bounded recovery on temporary outages. Google Flow displays its own generation cost for human approval. The studio keeps estimates and confirmed usage as separate fields." },
  { title: "Playback and music rights", detail: "Flow samples clips for visual quality at roughly one to two frames per second. A brief motion defect can slip through. The tool marks automated audio verification as unavailable, so the owner listens to the final cut and checks commercial licensing." },
  { title: "Private storage and publishing", detail: "Single-owner sign-in, Supabase row-level access policies and short-lived playback links protect finished media. YouTube OAuth is scoped to the workflow. YouTube can hold an API upload private pending the app audit, and the board records the actual outcome." },
  { title: "Analytics and evidence", detail: "Authorized YouTube metrics stay out of model prompts. Missing figures stay unavailable. With fewer than five published Shorts, the engine treats observations as hypotheses for the next shoot, and the creator approves every guide update." },
];

export const sectionLinks = [
  { href: "#workflow", label: "Workflow", icon: Route },
  { href: "#google-flow", label: "Google Flow tool", icon: Film },
  { href: "#manual-work", label: "Human approvals", icon: ListChecks },
];

export const stack = ["Next.js", "React", "TypeScript", "Zod", "Supabase", "Vercel", "Gemini", "Groq", "Google Flow", "YouTube Data API", "YouTube Analytics API", "Vitest", "Playwright"];
