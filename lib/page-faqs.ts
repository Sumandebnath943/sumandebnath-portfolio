// Per-page questions and answers.
//
// ## Why this exists, when /faq already does
//
// /faq is one page carrying 27 questions about Suman. It ranks and answers well
// for "who is…" queries and does nothing at all for "what is PentaCMD-47M" —
// because the answer to that lives in prose on a product page, and prose is
// what an answer engine skips.
//
// The pattern that gets quoted is narrow and consistent: a question phrased the
// way a person would ask it, followed immediately by a self-contained answer
// that survives being read with no surrounding page. Not a feature list. Not a
// paragraph that opens with "It". These are written to be lifted verbatim.
//
// ## Rules for writing one
//
//   • The question is what somebody would type, not what we wish they typed.
//   • The answer stands alone: name the subject in the first clause, never a
//     pronoun pointing back at the question.
//   • Two to four sentences. Longer gets truncated; shorter gets skipped.
//   • Specifics beat adjectives every time. "47M parameters, 299K training
//     pairs, ~87% exact-match" is quotable; "a powerful small model" is not.
//   • Everything here must be literally true and consistent with the page it
//     sits on. This is the copy most likely to be repeated by a machine with no
//     ability to check it.
//
// Consumed by components/ui/PageFaq.tsx, which renders them visibly and emits
// FAQPage structured data for the route.

export interface PageFaq {
  q: string;
  a: string;
}

export const PAGE_FAQS: Record<string, PageFaq[]> = {
  "/creative-automation/pocket-planet": [
    {
      q: "How does Pocket Planet Autopilot use Google Flow?",
      a: "Pocket Planet Autopilot exports an approved Production Brief as JSON v1.1. The creator imports it into Pocket Planet Film Generator, a custom Google Flow tool that generates the starting frame, reviews and chains clips, and renders the Short. The creator returns the finished MP4 and Production Report JSON to Autopilot.",
    },
    {
      q: "How much manual work does Pocket Planet Autopilot remove?",
      a: "Pocket Planet Autopilot automates storyboard and prompt drafting, quality checks, file reconciliation and production logging. One verified 13-second, 1080p run used zero handwritten prompt edits and one generation per scene. The project recorded those counts, and elapsed labor savings are unmeasured.",
    },
    {
      q: "Which steps in Pocket Planet still need human approval?",
      a: "Pocket Planet leaves concept selection, brief approval, file transfers, generation spend, playback, music rights, AI disclosure, release and creative-guide updates with the creator. Autopilot can handle the YouTube upload after sign-off on the specific MP4.",
    },
    {
      q: "How does Pocket Planet learn from YouTube Shorts performance?",
      a: "Pocket Planet Autopilot joins authorized YouTube Analytics with production reports and computes recommendations using deterministic rules. The creator approves changes before they reach the creative guide. When fewer than five Shorts have been published, the system presents observations as hypotheses to test.",
    },
  ],
  "/achievements": [
    {
      q: "What did Suman Debnath earn the Buildathon Builder badge for?",
      a: "Suman Debnath earned the Prototype Shipper badge at Google Startup Buildathon India 2026 by shipping and demoing IMPRINT, a working AI MVP, at the City Buildathon. The badge credits work built with Google AI Studio, Gemini/Gemma and Google Cloud.",
    },
    {
      q: "Where can I verify Suman Debnath’s Google Buildathon badges?",
      a: "Suman Debnath’s public Google Developer Profile is at g.dev/sumandebnath. The Achievements page links to each Google credential and shows the original credential screenshots.",
    },
  ],

  // ── Models ───────────────────────────────────────────────────────────────
  "/slms/pentacmd": [
    {
      q: "What is PentaCMD-47M?",
      a: "PentaCMD-47M is a 47-million-parameter small language model trained from scratch, nanoGPT-style, to translate plain English into terminal commands. It was trained on 299,000 instruction-to-command pairs spanning five terminal families and reaches roughly 87% exact-match accuracy. It was built by Suman Debnath and is publicly available.",
    },
    {
      q: "Why train a 47M-parameter model instead of using a large LLM?",
      a: "Natural-language-to-terminal-command is a narrow, highly structured task with a small output space, so it does not need general reasoning. A 47M-parameter model trained specifically on that mapping runs locally, responds instantly, costs nothing per call, and requires no network round trip — none of which a hosted frontier model can offer for the same job.",
    },
    {
      q: "What does training a language model from scratch actually involve?",
      a: "Training PentaCMD-47M from scratch meant building the dataset of 299,000 instruction-to-command pairs, defining the tokenizer and model architecture, running the training loop, and evaluating with exact-match scoring against held-out commands. No pre-trained weights were used as a starting point, which is what distinguishes training from scratch from fine-tuning.",
    },
  ],

  "/llms/qdex-1.5b": [
    {
      q: "What is Qdex-1.5B?",
      a: "Qdex-1.5B is a QLoRA fine-tuning pipeline for Qwen2.5-Coder-1.5B, trained on instruction-style coding data and benchmarked with HumanEval. It was built by Suman Debnath as a working demonstration of adapting an open-weight code model on consumer hardware.",
    },
    {
      q: "What is the difference between QLoRA fine-tuning and training from scratch?",
      a: "QLoRA fine-tuning starts from existing pre-trained weights and trains a small number of low-rank adapter parameters against a quantised base model, which makes it feasible on a single consumer GPU. Training from scratch starts with random weights and learns everything, which needs far more data and compute. Qdex-1.5B is the former; PentaCMD-47M is the latter.",
    },
    {
      q: "Why benchmark a fine-tuned model with HumanEval?",
      a: "HumanEval measures functional correctness by executing generated code against tests, rather than comparing it to a reference string. For a coding model that is the only measurement that matters — code can be worded very differently from the reference and still be correct, or nearly identical to it and still be broken.",
    },
  ],

  // ── Agents ───────────────────────────────────────────────────────────────
  "/agents/pentashell": [
    {
      q: "What is Pentashell?",
      a: "Pentashell is a command-line tool that turns plain English into terminal commands, running on PentaCMD-47M — a 47-million-parameter language model trained from scratch for that specific task. Because the model runs locally, Pentashell needs no API key and no network connection.",
    },
    {
      q: "How is Pentashell different from an AI coding assistant?",
      a: "Pentashell does one narrow thing: it maps a natural-language instruction to a shell command, using a purpose-trained 47M-parameter model rather than a general frontier LLM. That makes it local, instant and free to run, and it does not attempt the broader code-writing and reasoning work a general assistant does.",
    },
  ],

  "/agents/pact-agent": [
    {
      q: "What is PACT Agent?",
      a: "PACT Agent is a local command-line coding agent built around a trust model rather than autonomy. It states a permission contract before taking any action, executes inside a sandbox, writes every effect to a journal, and runs an independent verifier that can refuse the result. It was built by Suman Debnath.",
    },
    {
      q: "Why does a coding agent need a permission contract?",
      a: "An agent that can edit files and run commands can also destroy work, and the usual failure is not malice but confident wrongness. A permission contract declared before execution means the operator approves the scope of possible damage in advance rather than reviewing it afterwards, and the journal makes every effect reversible in principle.",
    },
  ],

  "/agents/migi": [
    {
      q: "What is MIGI?",
      a: "MIGI is a fleet of 46 autonomous AI agents that run personal brand work, job applications, expense tracking, journaling and uptime monitoring. It is controlled from a two-factor-authenticated dashboard and a Telegram bot, and is guarded by more than 500 automated evaluation checks. It was built by Suman Debnath.",
    },
    {
      q: "How do you keep a fleet of 46 autonomous agents from drifting?",
      a: "With an evaluation harness rather than supervision. MIGI runs over 500 automated eval checks, so a regression in any agent's behaviour is caught by a failing check instead of by someone noticing the output looks wrong. Human-approval gates sit in front of the actions that are expensive to undo.",
    },
    // Added 7 Sep 2026. Both are pointed at agent and agentic-AI query shapes,
    // which the first two answer only incidentally — "MIGI" and "fleet" match a
    // reader who already knows the name, and nobody searching "multi-agent
    // system" or "what does it cost to run AI agents" types either word.
    //
    // Deliberately page-scoped, not generic. The definitional questions — what
    // an AI agent is, how one differs from an automation script — belong to the
    // notebook article that owns that keyword. Answering them here as well would
    // be the §4 collision this file's header warns about, with the two URLs
    // competing against each other rather than against anybody else.
    {
      q: "What is MIGI MAS?",
      a: "MIGI MAS is a multi-agent system built on top of the MIGI agent fleet. Rather than triggering one agent at a time, the operator hands it a goal in plain language: a supervisor agent plans the work, specialist worker agents research, draft and critique it, and existing fleet agents can be composed as tools inside a mission. It executes real actions only after human approval.",
    },
    {
      // The cost question was here first and moved out on 7 Sep 2026, when
      // /notebook/what-ai-agents-cost-to-run was published to own it with a
      // measured figure and the architecture behind it. Two URLs answering
      // "what does this cost" is the §4 collision, and the one with the numbers
      // in it should win. This page keeps the third pillar instead, which is
      // page-scoped and which nothing else answers.
      q: "What is MIGI ECHO?",
      a: "MIGI ECHO is the knowledge pillar of MIGI — a private retrieval-augmented generation (RAG) system built on the operator's own notes, documents, web pages and code repositories. It is asked questions by text or by voice, answers from that knowledge base rather than from general model training, cites where each answer came from, and reads the reply back aloud.",
    },
  ],

  "/agents/milo": [
    {
      q: "What is Milo, the voice-first agent maker?",
      a: "Milo is a voice-first web app by Suman Debnath that turns a spoken request into a small AI agent. Milo asks a question or two, casts one of 24 fluffy characters to play the agent, and on a yes the agent runs straight away and then on its own schedule, messaging its owner in the app, by phone notification or on Telegram. Anything that would act on the outside world waits for approval.",
    },
    {
      q: "What kinds of agents can Milo build today?",
      a: "Milo builds basic, single-job agents: a morning weather-and-news brief, a rain alert, a price watcher, a job radar, a research digest, a word of the day, an uptime check — 23 ready-made starters in all, or one described in plain words. Its agents check weather and news, search the web, read public pages, remember past runs and post to Discord or Slack after approval. They cannot log in to sites, read email or calendars, or buy anything yet; those connectors are on the roadmap.",
    },
    {
      q: "How does Milo stop an AI agent from doing something unexpected?",
      a: "Milo treats each agent as data rather than code: a model writes a JSON spec, which is validated and repaired against a fixed tool catalogue, and each run may use only the tools that agent declared, up to 8 model steps and 12 tool calls. Any outward action, such as posting to a team channel, becomes an approval request, and after approval the stored action runs exactly as approved with no model in between.",
    },
  ],

  "/agents/nanami": [
    {
      q: "What can I try in Nanami’s portfolio preview?",
      a: "Nanami’s portfolio preview lets you switch the cloud mascot between Ready, Listening, Working and Private. It illustrates the desktop control bar without asking for your microphone, screen or Windows access.",
    },
    {
      q: "Can I get help from Nanami without handing over my mouse?",
      a: "Nanami’s Teach Mode draws click-through highlights on the Windows desktop while you use your own mouse and keyboard. Use Teach when you want to learn where a control is or follow the steps yourself.",
    },
    {
      q: "How is Nanami’s Windows app different from Nanami Studio?",
      a: "Nanami runs voice, screen perception and desktop actions through an app on your Windows PC. Nanami Studio is the web control panel for managing the companion’s settings, including modes and Privacy Shield preferences.",
    },
    {
      q: "Where do I sign up for Nanami early access?",
      a: "Nanami’s early-access waitlist is on the official site at nanami.houseofnamus.com/#waitlist. The desktop companion is built for Windows 11 and 10.",
    },
  ],
  "/agents/finn": [
    {
      q: "What is Finn, the personal AI calling agent?",
      a: "Finn is a voice-first web app by Suman Debnath that makes outbound calls to approved Indian phone numbers. The owner speaks or types a request, reviews the call plan, and can schedule the call in India Standard Time. Finn returns key answers, a transcript and the call cost.",
    },
    {
      q: "Can Finn make phone calls in Hindi and Hinglish?",
      a: "Finn can make calls in English, Hindi and Hinglish and switch languages during the conversation. Finn introduces himself as an AI assistant and can pause when the recipient interrupts.",
    },
    {
      q: "When does Finn need approval to make a call?",
      a: "Finn’s default Controlled setting can auto-approve low-risk information gathering with allowlisted contacts within spending limits. Bookings, payments and commitments require explicit approval, and a new contact must be added and allowlisted before Finn can dial it. The Supervised setting requires manual approval for every call.",
    },
    {
      q: "What can visitors try in the Finn demo?",
      a: "Finn’s public Showcase Mode lets visitors explore sample contacts, call plans and results. Live phone calls and changes to real contacts or missions are available to the owner after unlocking the app.",
    },
  ],

  // ── Applied systems ──────────────────────────────────────────────────────
  // The first three were previously hand-rolled as FAQPage JSON-LD inside
  // app/banking/rm-copilot/page.tsx with **no visible counterpart anywhere on
  // the page**. Google's FAQPage guidelines require the question and answer to
  // be visible to the reader; markup-only FAQ content is at best ignored and at
  // worst treated as cloaking. Moving them here renders them and keeps the
  // structured data, from one source instead of two.
  "/banking/rm-copilot": [
    {
      q: "What is the Banking Co-pilot?",
      a: "The Banking Co-pilot is an AI assistant for retail-banking relationship managers, spanning 12 modules across customer analytics, decisioning, grounded policy answers and document verification. Every score it produces is deterministic and explainable — no language model takes a credit decision. It runs entirely on synthetic data.",
    },
    {
      q: "Does Banking Co-pilot let a language model make credit decisions?",
      a: "No. Every score — financial health, risk probability, loan eligibility, lead quality and next best action — is computed by a deterministic engine with named, weighted factors. No language model touches any of them. LLMs are confined to conversation, synthesising a cited answer from retrieved bank policy, and reading a document image.",
    },
    {
      q: "Why does the API return 404 instead of 403 for another Relationship Manager's customer?",
      a: "Because 403 Forbidden confirms the record exists. An attacker probing sequential customer ids could map the bank's entire customer ID space from the difference between a 403 and a 404, without reading any record. Returning 404 for both 'does not exist' and 'not yours' makes the two cases indistinguishable and the enumeration worthless.",
    },
    {
      q: "Is Banking Co-pilot built on real customer data?",
      a: "No. The dataset is entirely synthetic — 24 generated customers across 4 Relationship Managers, 8 policy documents and 8 government schemes. No real customer data is used anywhere. The security controls are built to production quality so the platform is ready for real, governed data.",
    },
    {
      q: "How was the Banking Co-pilot secured?",
      a: "Through five hardening phases driven by three independent audits: per-relationship-manager data isolation, insecure direct object references closed by returning 404 rather than 403, PII masking, an append-only audit trail, row-level security, and prompt-injection isolation with validated citations. It carries 38 automated security tests, 17 of which drive a live server.",
    },
  ],

  "/projects/aegis-vault": [
    {
      q: "What is AEGIS VAULT?",
      a: "AEGIS VAULT is a zero-knowledge encrypted notepad. Notes are encrypted with AES-256-GCM under an Argon2id envelope, so the key is derived from the user's passphrase on their own device and the server never holds anything it could decrypt.",
    },
    {
      q: "What does zero-knowledge actually mean here?",
      a: "It means the service cannot read the data even if it wants to. Encryption and decryption happen client-side with a key derived from the user's passphrase via Argon2id, so what reaches the server is ciphertext. A breach of the server yields nothing readable, and a forgotten passphrase is genuinely unrecoverable.",
    },
  ],

  // ── Apps and games ───────────────────────────────────────────────────────
  "/apps/migi-app": [
    {
      q: "What is the MIGI Android app?",
      a: "The MIGI Android app is a native client for the MIGI agent fleet — the 46 autonomous agents that handle personal brand work, job applications, expense tracking and monitoring. It puts fleet control and approvals on a phone rather than requiring the desktop dashboard.",
    },
    {
      q: "Why does an agent fleet need a phone app at all?",
      a: "Because the agents run continuously and the human approvals they wait on do not. A fleet that can only be approved from a desktop stalls every time its operator is away from one, so the queue backs up and the automation stops paying for itself. Putting the approval gate on a phone is what keeps the loop moving.",
    },
    {
      q: "Is the MIGI Android app built natively or with a cross-platform framework?",
      a: "Natively for Android. The V2 client is the current build; V1 is archived. Native was the right call for a control surface that needs background notifications and fast cold starts — an approval that arrives late is an approval that has already cost the fleet an hour.",
    },
  ],

  "/apps/forget-anything": [
    {
      q: "What does the Forget Anything? app do?",
      a: "Forget Anything? is an Android app that reminds you of the things you need before you leave home, triggered by geofencing and by your phone departing the home WiFi network. The trigger is leaving a place rather than a clock time, which is what makes the reminder arrive while it is still useful.",
    },
    {
      q: "Why use WiFi departure as well as geofencing for reminders?",
      a: "Because each one fails where the other works. A GPS geofence is slow to trigger indoors and drains battery at a tight radius; WiFi disconnection fires the moment you step out of range but only works if the network was joined. Using both means the reminder lands whichever way you leave, and the earlier of the two wins.",
    },
    {
      q: "How is a location reminder different from a normal to-do reminder?",
      a: "A timed reminder fires when the clock says so, which is almost never the moment you can act on it — being told at 9am to take your gym bag is useless if you leave at 7:40. A location reminder fires at the point of departure, which is the last moment the information can still change what you do.",
    },
  ],

  "/games/pixelville-next-dimension": [
    {
      q: "What is PixelVille: Next Dimension?",
      a: "PixelVille: Next Dimension is a browser-based first-person 3D living-village simulation and open-world exploration game built solo by Suman Debnath. It merges an aerial God's-Eye city builder across 87 building types on a 256×256-tile (2×2 km) map with a street-level 1st- and 3rd-person sandbox where you walk, drive, enter 81 dressed interiors, work 13 jobs, and speak directly to autonomous villagers.",
    },
    {
      q: "How does PixelVille: Next Dimension combine a village simulation with GTA-style exploration?",
      a: "Instead of locking you in the sky like a traditional city builder, pressing P drops you from aerial God Mode straight into your God Avatar on the pavement of the town you just built. At street level you can commandeer vehicles with gears and handbrake drift, trigger 1-to-5-star witness-driven police chases with roadblocks and SWAT vans, enter 81 interiors without loading screens, use an 11-app in-game smartphone, or take off from the helipad and airport to visit six off-map cities.",
    },
    {
      q: "What makes PixelVille: Next Dimension stand out among 1st-person village simulation and exploration games?",
      a: "Every street-level mechanic feeds back into a real civic simulation rather than existing as set dressing. Money is never conjured — employers pay wages from cash reserves, households buy groceries, shops restock, taxes fund municipal repairs, and bank failures trigger real panics. Four infrastructure layers (power, water, road wear, and pollution) run continuously alongside mayor elections, seasonal weather from autumn storms to a 14-day Christmas festival and spring thaw, and villagers who act on their own when the player steps back.",
    },
    {
      q: "How do autonomous villagers think, remember, and build infrastructure on their own in PixelVille: Next Dimension?",
      a: "Each citizen runs a personal mind loop with five needs (hunger, energy, fun, social, health), five personality traits (social, caution, ambition, thrift, curiosity), one of eight adult lifestyles, a wallet, home and job assignments, a 14-memory episodic diary that fades after 20 days unless the memory is strong, and directed relationships. When civic needs like healthcare, safety, or power go unmet while the player is inactive or roaming in Avatar Mode, villagers pool resources and construct missing village infrastructure themselves — and propagate witness memories of player deeds up to three social hops through town gossip.",
    },
    {
      q: "How does AI villager chat work in PixelVille: Next Dimension without breaking the simulation?",
      a: "Approaching any villager opens live natural-language conversation powered by Groq LLM inference grounded in that citizen's real job, mood, wallet balance, recent memories, mayor opinions, and personal opinion of the player. A deterministic guardrail layer prevents prompt-injected state hacks: an NPC cannot invent money, grant God-Mode powers, or contradict simulation state, and if no API key or network is present, dialogue falls back seamlessly to a context-aware local response engine.",
    },
    {
      q: "How is PixelVille: Next Dimension different from the original 2D PixelVille, and can it import old saves?",
      a: "The original PixelVille was a zero-dependency 2D isometric canvas simulation focused purely on God's-Eye observation and autonomous civic logic. PixelVille: Next Dimension expands that foundation into ~47,000 lines of TypeScript and Three.js WebGL2 3D (~9 ms GPU frame time on integrated Intel UHD graphics, backed by 170 automated tests), adding 1st/3rd-person God Avatar exploration, 81 enterable interiors, drivable vehicles, 13 playable jobs, AI villager chat, and 6 off-map cities — while directly importing and upgrading PixelVille V1 JSON save files into 3D towns.",
    },
    {
      q: "Is there a game like GTA where you build your own village and then walk around in it?",
      a: "Yes. PixelVille: Next Dimension, a free browser game by Suman Debnath, lets you build a village from an aerial Planner and then press P to walk, drive, work and get chased at street level in that same village, in first or third person. Unlike GTA's ambient crowds, every person on the street is a simulated villager with a job, a home, a 14-memory diary and an opinion of you, and the police only come if a squad car, road camera or villager actually saw the offence.",
    },
  ],

  "/games/pixelville": [
    {
      q: "What is PixelVille?",
      a: "PixelVille is a procedurally generated city-builder with a working economy, seasons, weather, crime, democracy and disasters. Each city is generated rather than authored, and the simulated systems interact — so an economic downturn shows up in the crime rate and eventually at the ballot box.",
    },
    {
      q: "What does it mean that PixelVille is procedurally generated?",
      a: "The map, the terrain and the starting conditions are produced by algorithm from a seed rather than drawn by hand, so no two cities begin the same way. The systems on top of it — economy, weather, crime, elections — are simulated rather than scripted, which means outcomes emerge from how they interact instead of following a designed storyline.",
    },
    {
      q: "Can you play PixelVille in a browser?",
      a: "Yes. It runs in the browser with nothing to install, which is deliberate — a simulation game that needs a download loses most of the people who were curious enough to click. The live build is linked from the top of this page.",
    },
  ],

  "/games/nuno": [
    {
      q: "What game modes does NUNO have?",
      a: "NUNO has six modes, each following the published rules of the UNO game it is based on: Classic (108 cards), No Mercy (168), Flip (112 two-sided), Attack (112, with a card launcher instead of a draw pile), All Wild (112, every card wild) and Spin (108, with a nine-space wheel). Decks, card effects and scoring match the official games. NUNO is an independent fan project and is not affiliated with Mattel.",
    },
    {
      q: "How does NUNO run online multiplayer without a game server?",
      a: "In NUNO the host’s browser runs the authoritative game, and every other player connects to it directly over WebRTC using PeerJS; a public signalling server only introduces the browsers to each other. The host sends each player a view built for their own seat — their hand and everyone else’s card counts, never the draw pile or whether a Wild Draw Four was a bluff. The trade-off is that the game ends if the host leaves.",
    },
    {
      q: "Can you play NUNO with friends on a phone?",
      a: "Yes. NUNO was built for friends on phones: the host opens a room, shares a six-letter code or link, and bots fill any empty seats. It has built-in voice chat, holds a dropped player’s seat for two minutes in the lobby, and keeps the room alive when the host switches apps to send the invite. Some phones on mobile data need a relay that, as of October 2026, is not yet switched on.",
    },
  ],

  "/crawlers/that-one-crawler": [
    {
      q: "What is the difference between Crawl Daddy and That One Crawler?",
      a: "That One Crawler is the second version of Crawl Daddy, Suman Debnath’s SEO crawler. Crawl Daddy was a Flask server with headless Chromium on Replit that had to be republished every 30 days; That One Crawler runs on Vercel’s free tier with the crawl driven from the visitor’s browser. It replaces Crawl Daddy’s fixed SEO checklist with a score that follows the issue list, and adds an AI-search score, a 24-check AI agent audit, guarded AI writing help, six focused tools and 32 guides.",
    },
    {
      q: "How does That One Crawler audit a whole site on free serverless hosting?",
      a: "That One Crawler moves the crawl into the visitor’s browser. The browser runs discovery, crawling, link checks and PageSpeed, about six pages at a time, and calls small stateless API routes that each finish in seconds, so no route outlives a serverless time limit. Results are stored in the visitor’s own browser, which means no database, no queue and no server to keep alive.",
    },
    {
      q: "How does That One Crawler score a page for AI search?",
      a: "That One Crawler gives every page an AI-readiness score from 0 to 100, separate from its SEO score. Seven checks make it up: a short answer straight after the H1 (20 points), answer paragraphs under headings (20), question-style headings (15), an FAQ section or markup (15), specific facts and numbers (10), lists or tables (10), and an author and date (10). Only the checks that apply to the page count, so a contact page is not marked down for having no FAQ.",
    },
  ],

  "/ar/video-resume": [
    {
      q: "How do you view Suman Debnath’s AR video résumé?",
      a: "Open sumandebnath943.github.io/poster-ar on a phone — the AR Video Resume page has a QR code for it — tap Enter AR Experience and allow the camera. Then point the phone at the poster, either revealed full screen on the page or printed. Once the poster is recognised, the 5:58 film “Who am I?” plays on top of it.",
    },
    {
      q: "Why won’t the AR poster lock on, or why does the film keep dropping out?",
      a: "The AR Video Resume tracks the poster’s fine detail, so it needs all four edges in view, an even light and no glare. Turn the screen’s brightness up, show the poster full screen, hold the phone about an arm’s length away and turn it sideways. If the camera never starts, the link has opened in an in-app browser such as LinkedIn’s or Instagram’s — open it in Safari or Chrome instead.",
    },
    {
      q: "Does the AR video résumé need an app or send any data?",
      a: "No. The AR Video Resume runs in the phone’s own browser using MindAR image tracking and A-Frame, from a single static page on GitHub Pages. It asks for the camera, and for the microphone only if the blow-to-fly kite button is used. The tracking runs on the phone and the page makes no upload of any kind.",
    },
  ],
  "/crms/outreachos": [
    {
      q: "What are the eight stages in the OutreachOS pipeline?",
      a: "OutreachOS has eight stages: Lead Queued, Outreach Active, Warm Engaged, Replied · Triage, Interviewing, Offer & Closing, Nurture / Future, and Closed / Archive. The first three can run a sequence. Replies pause follow-ups, and the owner moves leads through interviews and offers.",
    },
    {
      q: "How does OutreachOS differ in Approval Gated and Automated modes?",
      a: "OutreachOS requires approval for each touch in Approval Gated mode, called Approval Gate in the app. Automated mode, called Auto-Pilot, sends eligible, prewritten sequence touches without that approval step. Both modes apply prechecks, send windows, pacing, caps, and a final Gmail reply check.",
    },
    {
      q: "Does OutreachOS use AI to reply to recruiters automatically?",
      a: "OutreachOS uses AI to label and summarize incoming replies and suggest a draft for positive or neutral messages. Drafts stay in the CRM for the owner to review and send from Gmail. Reply detection and the follow-up stop work independently of the model.",
    },
    {
      q: "Can OutreachOS email prechecks verify an individual mailbox?",
      a: "OutreachOS prechecks verify address syntax, domain mail routing, and local suppression rules. A pass confirms the domain can accept mail in principle. An individual mailbox or catch-all status is still unknown because OutreachOS uses DNS and skips SMTP mailbox probing.",
    },
    {
      q: "What is Arc in OutreachOS?",
      a: "Arc is the private AI outreach assistant inside Suman Debnath’s OutreachOS CRM. It answers questions about leads and pipeline activity in signed-in web chat and the owner’s private Telegram chat. Arc can draft one-off job applications or networking emails from pasted job descriptions and screenshots, attach a saved résumé PDF, and send through the connected Gmail account.",
    },
    {
      q: "When can Arc send an email through Gmail?",
      a: "Arc sends from the OutreachOS owner’s connected Gmail account. Approval Gate requires confirmation of the draft, while Auto Send can act on an explicit one-off send request after its checks pass. Voice requests create drafts and require an explicit send action in text mode.",
    },
    {
      q: "How does OutreachOS track Arc emails and follow-ups?",
      a: "OutreachOS logs professional Arc sends as ARC leads and tracks Gmail replies, bounces, and attributed portfolio visits. The campaign sequence stays off for ARC leads. After four business days without a reply, Arc can send a Telegram reminder with an option to draft a tailored follow-up in the original Gmail thread.",
    },
  ],

  // ── Site sections ────────────────────────────────────────────────────────
  "/notebook": [
    {
      q: "What is the Notebook?",
      a: "The Notebook is Suman Debnath's engineering write-ups: first-hand accounts of specific problems hit while building AI-native products, each with the symptom, the cause and the fix. The entries are original and dated, drawn from a production codebase rather than summarised from other sources.",
    },
    {
      q: "What kind of problems does the Notebook cover?",
      a: "Mostly the failures that produce no error message — a CSS rule that silently disables another, a framework rename that leaves the old file compiling but never running, a development-mode behaviour that permanently disables a feature. These cost the most time to diagnose and are the least well documented.",
    },
  ],

  "/projects": [
    {
      // NOT "What has Suman Debnath built?" any more — this page now carries
      // that question in its title, h1 and a QAPage node. An FAQ at the foot
      // answering the question the page exists to answer competes with the page
      // itself for it. This asks what a reader wants to know next instead.
      q: "Which of Suman Debnath's products are live and publicly usable?",
      a: "Eleven of the systems in the archive are live and publicly reachable, including IMPRINT, LEGATUS, CITE, EMBER, D-PE.ai, Brief Killer, Repurpose AI, Slide Doctor, Crawl Daddy and the Banking Co-pilot. ROASmind is in testing and Geek Collectibles is in build. Each card in the archive states its own status.",
    },
    {
      q: "Did Suman Debnath build these alone?",
      a: "Yes. Every system in the archive was designed, built and shipped independently, using AI-native engineering environments — Claude Code, Antigravity, Cursor, Codex and Lovable — as the working method rather than as an assistant bolted onto a conventional one.",
    },
    {
      // Distinct from /faq's "What kind of products has Suman built?", which
      // answers with categories, and from the live-status question above. This
      // one answers "where do I go to read the detail", which is what the
      // dossier block added to this page actually offers.
      q: "Which of Suman Debnath's products have a full technical write-up?",
      a: "Eleven products have a dedicated page on sumandebnath.houseofnamus.com documenting how they were built: the PACT Agent, Pentashell and the 46-agent MIGI fleet; the PentaCMD-47M and Qdex-1.5B language models; the Banking Co-pilot; the MIGI Android app and Forget Anything?; the PixelVille city builder and the NUNO card game; and That One Crawler, an SEO and AI-search audit tool. Each page covers the architecture and the measured results rather than a feature list. They are listed together under “Documented in depth” on the projects page.",
    },
  ],

  "/about": [
    {
      // Deliberately NOT "Who is Suman Debnath?" — /faq owns that question, and
      // the same question answered differently on two URLs is the collision
      // lib/faqs.ts warns about. See the note at the bottom of this file.
      q: "What is Suman Debnath's professional background?",
      a: "Suman Debnath spent nine years in brand and digital marketing leadership — brand strategy, campaign architecture, growth systems and creative direction — before moving into AI-native product engineering, where he has independently shipped software for two years. He holds a BA in English, an MBA in Marketing, and a postgraduate programme in Strategic Digital Marketing, and is based between Pune and Kolkata, India.",
    },
    {
      q: "How does a brand marketer become an AI product builder?",
      a: "By treating AI as infrastructure rather than as a tool. The route runs through structured prompt and context engineering, then agentic workflows, then full-stack product development inside AI-native environments. The marketing decade compounds rather than being discarded — knowing what a growth team actually needs is what makes the products worth building.",
    },
  ],

  // /profile owns "what is he known for" — the title, the h1 and the answer
  // block on that page all target it. These two are the questions a reader who
  // arrives on that query asks next, and neither is claimed anywhere else.
  "/profile": [
    {
      q: "Is Suman Debnath a marketer or an engineer?",
      a: "Both, and the combination is the point. Suman Debnath spent nine years in brand and performance marketing and now builds AI-native software end to end — architecting, shipping and maintaining it alone. He does not write code in the traditional sense; he works through AI-native engineering environments, and the output is judged the same way any software is, by whether it runs and holds up.",
    },
    {
      q: "How many products has Suman Debnath shipped on his own?",
      a: "More than twenty, built and shipped solo. They include a 46-agent autonomous fleet guarded by 500+ automated evaluation checks, PentaCMD-47M — a language model trained from scratch on 299,000 instruction-to-command pairs — and a retail-banking AI copilot hardened across five security phases against three independent audits.",
    },
  ],

  "/philosophy": [
    {
      q: "What are Suman Debnath's operating principles?",
      a: "Six: intelligence is infrastructure rather than a feature; systems compound where one-off execution collapses; human identity must survive automation; craft still separates meaningful systems from noise; speed is a creative advantage in AI-native work; and taste is what remains scarce when execution becomes cheap.",
    },
  ],

  // /experience owns "How big a marketing operation has Suman Debnath run?" in
  // its title, h1 and QAPage node (lib/experience.ts). These four answer the
  // follow-ups about the 21-person team, the 50+ website estate, the team AI
  // workflows and the ₹30–40L print vendor budget.
  "/experience": [
    {
      q: "How large was the marketing and creative team Suman Debnath supervised?",
      a: "Across his brand and digital marketing leadership, Suman Debnath supervised a cross-functional team of nearly 21 people spanning three core departments: graphic design, web development, and digital marketing. Between 12 and 15 team members reported to him directly, with the remaining 6 to 9 reporting indirectly across shared campaign and institutional workflows, while he also coordinated daily with admissions, counselling, sales, and academic stakeholders.",
    },
    {
      q: "What did Suman Debnath's 50+ website and 1,000+ webpage ecosystem include?",
      a: "Across nine-plus years of brand and digital leadership, Suman Debnath managed more than 50 websites totaling over 1,000 webpages. The institution and brand ecosystem covered main institutional and corporate domains, sister brands, academic programme microsites, and event and admissions landing pages — including five SEO-ready websites with integrated payment gateways built and launched within a single month.",
    },
    {
      q: "How did Suman Debnath use AI workflows inside a traditional marketing team?",
      a: "Before building standalone AI software under House of Namus, Suman Debnath deployed operational AI pipelines on his marketing and design production floor. These included automated AI funnels for merging and cleaning thousands of rows of CSV lead and student data daily, a custom GPT workflow that turned raw student photos into corporate portraits (saving 7–8 hours of manual editing per week), and GenAI ad-creative and web-launch pipelines that cut production cycles from weeks to hours.",
    },
    {
      q: "Did Suman Debnath manage marketing budgets and paid advertising?",
      a: "Suman Debnath directly owned a ₹30–40L annual print and offline production vendor budget covering brochures, OOH hoardings, newspaper ads, and event collateral. On the paid digital side, he led campaign strategy, ad creative production, remarketing architecture, external channel-partner paid outreach, and budget planning across Google and Meta, without directly holding the media-buying spend card.",
    },
  ],
};

// ── The one hard constraint ────────────────────────────────────────────────
//
// **No question here may duplicate one in lib/faqs.ts.** That file carries the
// 27 questions on /faq and emits its own FAQPage; the same question answered
// two different ways on two URLs is a content collision, and Google will pick
// one and discount the other rather than showing both.
//
// The split that keeps them apart: /faq answers questions about *the person*,
// and this file answers questions about *a specific thing on a specific page*.
// When a question could plausibly sit in either, it belongs in /faq.
export function faqsForPage(href: string): PageFaq[] {
  return PAGE_FAQS[href] ?? [];
}
