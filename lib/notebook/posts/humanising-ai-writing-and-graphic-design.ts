import type { Post } from "../types";

const post: Post = {
  slug: "humanising-ai-writing-and-graphic-design",
  title: "7 rules that stop AI writing and graphic design looking AI-made",
  answer:
    "AI writing and AI graphic design look artificial for one shared reason: both collapse toward the statistical average of their training data. Humanising either requires replacing vague style prompts with seven hard constraints — primary evidence, a fixed voice, varied sentence rhythm, single-source physical lighting, human-set typography, banned visual clichés, and manual audits of every generated detail.",
  description:
    "AI copy and visuals fail the same way: statistical averaging. 7 evidence-backed rules to instruct AI to write and design work that feels unmistakably human.",
  metaTitle: "How to make AI writing & design look human",
  // SERP-checked 12 Dec 2026. "humanize AI content" and "AI humanizer" are
  // dominated by detector-bypass SaaS tools (QuillBot, Undetectable.ai,
  // Surfer) and thin buzzword lists. Almost nothing pairs content writing and
  // graphic design under their shared mechanism (mode collapse / distributional
  // convergence) with the 16B-impression TUM/Columbia/Harvard ad study and
  // concrete input-brief rules. Zero overlap with the 36 existing posts.
  keywords: [
    "humanize AI content writing and graphic design",
    "stop AI design from looking AI generated",
    "how to instruct AI to write and design like a human",
    "AI content mode collapse brand voice",
  ],
  published: "2026-12-13",
  category: "Marketing & AI",
  featured: true,
  pick: true,
  // High demand and pain across marketing and design teams; evergreen because
  // distributional convergence is structural to probabilistic generation rather
  // than tied to one model release. Gap is solid because existing coverage
  // splits writing and graphic design into separate, surface-level checklists.
  popularity: {
    searchDemand: 18,
    evergreen: 17,
    painIntensity: 17,
    gapInCoverage: 15,
    shareability: 16,
  },
  popularityScore: 83,
  tags: ["Marketing", "Design", "Prompting", "AI-Native"],
  readingMinutes: 11,
  cover: "/notebook/humanising-ai-writing-and-graphic-design.webp",
  coverAlt:
    "A sunlit buttercream plaster studio wall with a brass hanging wire holding three artifacts side by side: a garish glossy neon-purple AI poster crossed out with red painter's tape, a printed manuscript page with the word 'delves' circled and struck through in crimson ink, and a monochrome 35mm film contact sheet beside an open earthy colour-swatch fan.",
  shareCover: true,
  facts: [
    {
      label: "Shared root cause",
      value: "Mode collapse / distributional convergence toward the statistical average",
    },
    {
      label: "Visual ad performance (Exner et al., 2025–2026)",
      value: "16B+ impressions; AI ads averaged 0.76% CTR vs 0.65% human — only when perceived as human-made",
    },
    {
      label: "Excess AI vocabulary (Kobak et al., 2025)",
      value: "13.5% minimum LLM-assisted rate across 15M+ PubMed abstracts (up to 30–40% in sub-corpora)",
    },
    {
      label: "Creative diversity drop (Doshi & Hauser, 2024)",
      value: "+10.7% story similarity from a single GPT-4 idea (+8.9% with five ideas)",
    },
    {
      label: "Creative test gap (Chakrabarty et al., 2024)",
      value: "LLMs passed 3×–10× fewer Torrance creative writing tests than professional authors",
    },
    {
      label: "Human entity density (Adams et al., 2023)",
      value: "~0.151 entities/token for human writing vs ~0.122 for vanilla GPT-4",
    },
    {
      label: "Detector false positives (Liang et al., 2023)",
      value: "61.22% of human TOEFL essays misclassified as AI-generated (97% by at least one tool)",
    },
    {
      label: "First-party audit on this site",
      value: "1 AI-drafted post rejected on sight (7 Sep 2026); 2 of 5 AI covers caught inventing data (11 Sep 2026)",
    },
  ],

  blocks: [
    {
      kind: "p",
      text: "Show a brand manager an AI-generated ad and an AI-generated blog post side by side, and she will usually reject both inside five seconds. No six-fingered hands. No broken grammar. Something still feels synthetic, and most people struggle to name what tripped the alarm.",
    },
    {
      kind: "p",
      text: "That gut reaction now has sixteen billion impressions of proof behind it. Between 2025 and 2026, Yannick Exner, Jochen Hartmann, Oded Netzer, Shunyuan Zhang and Ziqian Ding — across the Technical University of Munich, Columbia Business School and Harvard Business School — analysed over 16 billion display ad impressions and 116 million clicks from 7,000 advertisers on Taboola. AI-generated ads beat human-made ads on raw click-through rate, averaging 0.76% against 0.65%, on one strict condition. Viewers had to perceive them as human-made. The moment intense colour saturation or uncanny symmetry gave the model away, click-through performance fell below the human baseline.",
    },
    {
      kind: "p",
      text: "Nine years of directing a 21-person design, web and digital team trained me to look for that exact break between output that passes inspection and work that actually lands. After two years of running GenAI pipelines on top of that floor — and binning plenty of my own generated drafts and blog covers — the pattern is unmistakable. Writing and graphic design look artificial for the same mathematical reason. Seven concrete rules break it.",
    },

    {
      kind: "h2",
      id: "ai-writing-and-design-average-out-risk",
      text: "AI writing and AI design trigger the same rejection because both average out risk",
    },
    {
      kind: "p",
      text: "Most guides treat AI copywriting and AI graphic design as separate tool problems. They hand writers a list of banned buzzwords and hand designers a list of camera lenses. That splits one disease into two symptoms.",
    },
    {
      kind: "p",
      text: "Language models aligned with Reinforcement Learning from Human Feedback (RLHF) and image models trained through diffusion both suffer from **distributional convergence**, often called mode collapse. Ask a model for “an engaging LinkedIn post” or “a modern SaaS hero visual”, and it refuses to make a risky creative bet. Instead, it samples from the safest, densest centre of its preference distribution. In text, that centre produces polite transitions, balanced hedges and generic summaries. Copy flattens out. In graphics, the exact same averaging produces centred symmetry, glossy studio light, purple-blue gradients and floating metaphors nobody commissioned.",
    },
    {
      kind: "p",
      text: "Two peer-reviewed studies put hard numbers on how fast that centre flattens human work:",
    },
    {
      kind: "ul",
      items: [
        "**Collective diversity collapses immediately.** In a 2024 Science Advances study, Anil Doshi and Oliver Hauser found that giving writers access to even one GPT-4 story idea raised individual quality ratings while increasing collective story similarity by **10.7%** (and **8.9%** with five ideas). Everyone sounded slightly more polished and considerably more identical.",
        "**Individual voice disappears under rewriting.** In Trends in Cognitive Sciences (2026), Zhivar Sourati, Alireza Ziabari and Morteza Dehghani showed that LLM-assisted editing strips sociolinguistic fingerprints so thoroughly that classifiers trained to infer author traits break down. Distinct writers get ironed into one normatively safe tone.",
      ],
    },
    {
      kind: "p",
      text: "Ask a model to “sound more human” or “make this look human-made” and you stay trapped inside the exact same distribution. The model simply swaps corporate polish for its statistical average of casual — opening paragraphs with “Here’s the thing:”, sprinkling forced fragments, or slapping synthetic film grain over a hyper-symmetrical 3D render. You cannot prompt your way out of an average with adjectives. You break the average with material, constraints and cuts the model could never derive on its own.",
    },

    {
      kind: "h2",
      id: "rule-1-supply-primary-evidence-first",
      text: "Rule 1: Supply primary evidence before asking the model to draft a sentence",
    },
    {
      kind: "p",
      text: "A blank-prompt article has zero **information gain**. Google’s patent Contextual Estimation of Link Information Gain (US11354342B2) formalises what tired readers already do intuitively: if a document only repeats the consensus of the pages you just read, its incremental value is near zero. Default AI drafts are consensus machines.",
    },
    {
      kind: "pullquote",
      text: "You cannot prompt your way out of an average with adjectives. You break the average with material, constraints and cuts the model could never derive on its own.",
    },
    {
      kind: "p",
      text: "Before I prompt a single paragraph, I score the angle on a four-level scale we keep in this site’s own writing rules: Level 0 restates what already ranks (kill it), Level 1 offers a sharper framing with no new evidence, Level 2 brings original numbers or a real case, and Level 3 introduces a usable model or framework. Fewer than fifteen concrete facts, dates, names or measurements in the research notes means the piece is not ready to draft. Stop and research first. I spend [roughly a fifth of every project reading primary sources before writing the first prompt](/notebook/research-before-writing-a-prompt) for that exact reason.",
    },
    {
      kind: "p",
      text: "The creativity gap backs this up. At ACM CHI 2024, Tuhin Chakrabarty and colleagues had ten professional creative writers blindly grade 48 short stories on the 14-test Torrance Test of Creative Writing (TTCW). Stories written by top language models passed **3× to 10× fewer** tests than human-authored ones — and when the researchers asked LLMs to act as automated judges on the same rubric, their scores showed zero positive correlation with human experts.",
    },
    {
      kind: "p",
      text: "Feed the model thin instructions and it fills the vacuum with fluent nothing. Feed it your real numbers, the specific failure mode, the counter-argument you actually ran into, and the named sources you checked yourself, and the model stops inventing filler to pad the word count.",
    },

    {
      kind: "h2",
      id: "rule-2-lock-one-persona-and-ban-excess-vocabulary",
      text: "Rule 2: Lock one opinionated persona and ban the model’s excess vocabulary",
    },
    {
      kind: "p",
      text: "In 2025, Dmitry Kobak, Rita González-Márquez, Emőke-Ágnes Horvát and Jan Lause published an analysis of more than **15 million PubMed abstracts** (2010–2024) in Science Advances. Rather than trusting flaky detectors, they tracked sudden post-ChatGPT spikes in “excess vocabulary” — style words like `delves`, `meticulous`, `crucial`, `intricate` and `underscore`. Those spikes proved that at least **13.5%** of all 2024 biomedical abstracts were LLM-assisted, rising to **30%–40%** in specific sub-corpora — a larger shift in scientific language than the COVID-19 pandemic left behind.",
    },
    {
      kind: "p",
      text: "Readers now recognise that register on sight, even when they have never read the paper. Most teams panic and paste their draft into an “AI humaniser” tool to chase a green detector score. That fails on both counts.",
    },
    {
      kind: "p",
      text: "A 2023 Stanford study by Weixin Liang and colleagues in Patterns tested seven popular GPT detectors on human-written TOEFL essays by non-native English writers. The detectors falsely flagged **61.22%** of those human essays as AI-generated, and **97%** were flagged by at least one tool. Detectors mostly punish low perplexity — plain, direct phrasing — which is why “humaniser” paraphrasers churn out clumsy synonym swaps that sound alien to real readers.",
    },
    {
      kind: "p",
      text: "Forget detector scores. Build two hard constraints into your prompt instead:",
    },
    {
      kind: "ol",
      items: [
        "**Define one specific author before drafting.** Not demographics — beliefs. Name the job, the years in it, the industry cliché this writer refuses to repeat, and the one opinion a balanced commentator would hedge on. Hold that stance from opening line to closing sentence.",
        "**Enforce a targeted cut list without over-sanitising.** Ban the proven high-signal tells (`delves`, `underscores`, `meticulously`, `showcasing`, `intricacies`, `expediting`, `pioneers`, “provide valuable insight”, “in today’s fast-paced world”, “in conclusion”) plus structural crutches like opening paragraphs with `Furthermore` or `Moreover`, repeating the topic sentence as a paragraph closer, and the ubiquitous “it’s not just X, it’s Y” cadence. Leave ordinary words like `however`, `between` and `analysis` alone — banning normal English produces awkward prose for zero gain.",
      ],
    },

    {
      kind: "h2",
      id: "rule-3-break-flat-rhythm-and-densify-prose",
      text: "Rule 3: Break flat sentence rhythm and densify prose without making it longer",
    },
    {
      kind: "p",
      text: "Even with clean vocabulary, default AI prose hums on one monotonous note. Every sentence lands between 14 and 22 words, carrying the exact same polite weight of abstraction from top to bottom. Readers tune out fast.",
    },
    {
      kind: "p",
      text: "Human writing scores roughly **0.6 to 1.2** on sentence-length variance; default model output sits flat around **0.2 to 0.4**. Two mechanical rules break that drone immediately: force at least one sentence of six words or fewer every ~150 words, and never allow three consecutive sentences to land within five words of each other in length. Stack a long explanatory sentence, drop a blunt four-word verdict, then move on. Rhythm carries conviction.",
    },
    {
      kind: "p",
      text: "The second half is **information density**. In their 2023 Chain of Density study (From Sparse to Dense), Griffin Adams and colleagues across Columbia University, Salesforce AI and MIT measured human-written reference summaries at roughly **0.151 entities per token**, compared with **0.122** for vanilla GPT-4. When they forced the model to keep word count fixed across five iterative passes while weaving in missing named entities, human readers preferred step three — right around the **0.15** human sweet spot. Pushing past **0.16–0.17** turned prose into an unreadable spec sheet.",
    },
    {
      kind: "p",
      text: "That exact failure hit this website before I codified these rules. On **7 September 2026**, I rejected an AI-drafted article on AI agents on sight — even though it had passed every formatting check in our older blog guide. Six consecutive subheadings were withheld mystery teasers (“The chain that caught it”, “The model was never the unreliable part”), the opening hid its point, and the piece carried no baseline comparison. Every `h2` on this site now has to stand alone as a complete thought with a subject and a claim. If someone skims only the headings, they should still get the entire argument.",
    },

    {
      kind: "h2",
      id: "rule-4-direct-visuals-with-physical-light-and-tension",
      text: "Rule 4: Direct AI visuals with physical light, restrained palettes and off-centre tension",
    },
    {
      kind: "p",
      text: "Switch from text to graphic design and the exact same failure mode stares back at you. In the 16-billion-impression Taboola study, Exner and colleagues isolated the exact visual cues separating high-performing AI ads from penalised ones. Two giveaways repeatedly triggered the artificiality penalty: **hyper-saturated colour** and **over-engineered symmetry**.",
    },
    {
      kind: "p",
      text: "Most people cause both themselves with their own prompt vocabulary. Typing `hyperrealistic, 8K, octane render, cinematic lighting, masterpiece, vibrant` instructs a diffusion model to render everything inside a shadowless, omnidirectional 3D box where every surface carries plastic specular sheen. Real photography breaks that perfection. Physical light comes from one direction, throwing hard shadows where the lamp does not reach, while restrained palettes hold back so a single accent colour can carry meaning.",
    },
    {
      kind: "table",
      head: ["AI default (triggers artificiality)", "Human-directed constraint (breaks the median)"],
      rows: [
        [
          "Omnidirectional glow, neon rim lighting, lens flares",
          "**One practical light source** — a desk lamp, overcast north window, or harsh on-camera flash",
        ],
        [
          "Dead-centre symmetrical hero object",
          "**Asymmetrical framing** — explicit split layout (e.g., left third negative space, right two-thirds subject) or tight crop",
        ],
        [
          "Saturated teal-orange or purple-indigo gradients",
          "**Restricted 2-to-3 colour palette** — neutral physical ground plus one named hex accent on one object only",
        ],
        [
          "“8K photorealistic masterpiece, Unreal Engine”",
          "**Specific physical medium** — 35mm film grain, risograph print with slight ink misregistration, matte uncoated paper, shallow focus",
        ],
        [
          "Generic human stock smile with glossy skin",
          "**Candid, unposed framing or no faces at all** — hands, worn tools and physical artefacts beat uncanny-valley portraits",
        ],
      ],
      caption: "Replacing aesthetic buzzwords with physical lighting, framing and palette constraints.",
    },
    {
      kind: "p",
      text: "On this portfolio’s own notebook covers (reworked on **11 September 2026**), switching from generic scene prompts to a fixed physical lighting brief changed everything: dark, warm, shallow-focus scenes lit by one practical source, one named accent hex chosen per article, and explicit negative constraints banning flat vector clipart, glowing brains and faces. Constraint creates art direction; freedom creates stock sludge.",
    },

    {
      kind: "h2",
      id: "rule-5-set-typography-and-grids-outside-the-generator",
      text: "Rule 5: Set real typography and layout grids outside the image generator",
    },
    {
      kind: "p",
      text: "Diffusion models do not run a font engine. Even newer models that spell English words reliably still treat letterforms as pixel textures — kerning drifts, stroke weights wobble between lines, baselines sag, and micro-copy dissolves into alien glyphs. Ship AI-baked body copy, badges or UI labels inside an ad creative, and anyone with basic visual literacy spots the shortcut immediately. Never ship baked AI text.",
    },
    {
      kind: "p",
      text: "Split the pipeline cleanly into two jobs:",
    },
    {
      kind: "ul",
      items: [
        "**Let the model generate plates, environments, textures and lighting studies.** Keep it on what diffusion handles well: raw photographic scenes, bespoke backgrounds, material textures and rapid art-direction exploration.",
        "**Keep grids, brand marks, hierarchy and final typography inside real design tools.** Bring the generated visual into Figma, Photoshop, Illustrator or CSS, crop it intentionally off-centre, apply your real brand typeface with deliberate tracking and leading, and add subtle unifying grain across both the AI plate and the vector layer so they share one physical surface.",
      ],
    },
    {
      kind: "p",
      text: "When I built a GenAI ad-creative workflow and a custom leadership-portrait pipeline for our marketing team — cutting 2–3 hours a day on creative drafts and 7–8 hours a week of manual portrait retouching — the time savings only held up because the design team never handed final layout or typography control to the generator. Even on this blog’s 3:2 covers, our standing rule is blunt: if the generator mangles on-image type twice, generate the scene clean and set the type manually. A plain photograph with real typography beats a glossy 3D scene ruined by warped kerning every single time.",
    },

    {
      kind: "h2",
      id: "rule-6-audit-every-prop-and-legible-detail",
      text: "Rule 6: Make every prop carry the argument and audit every legible detail by hand",
    },
    {
      kind: "p",
      text: "Generic visual metaphors are the graphic-design twin of “in today’s fast-paced world”. Ask an image model for a graphic about “AI strategy” or “cybersecurity” and it immediately reaches for glowing blue padlocks, floating holographic charts, neon lightbulbs and robots typing on laptops. Every one of those tells the viewer that nobody bothered to think about what the piece is actually saying.",
    },
    {
      kind: "p",
      text: "Good art direction anchors every prop to the specific subject — and shows the failed, messy or unfinished object alongside the clean one. A cracked mug, a red-ink strike-through on printed paper, a worn notebook with readable margins: those are signals of human intent because an unprompted model will always tidy the desk.",
    },
    {
      kind: "callout",
      tone: "warn",
      title: "Anything legible in a design that looks like data is a factual claim",
      text: "On 11 September 2026, while generating five dark-scene hero covers for this notebook, two of the five came back looking sharp enough to publish — until I zoomed in on the background props. One render invented plausible-looking IP addresses and a date on a terminal screen that contradicted the article underneath it. A second showed nine generic rules on a desk sheet where the article was about nine specific rules from my AGENTS.md file. Neither had a visual glitch. Both would have quietly discredited the articles to the exact technical readers who check details. Zoom in every time.",
    },
    {
      kind: "p",
      text: "Run four checks at 100% zoom before any generated graphic leaves your machine:",
    },
    {
      kind: "ul",
      items: [
        "Read every word, numeral, date and label on every prop, screen, book spine or chart.",
        "Check shadow direction across every object against your single practical light source.",
        "Check edge alignment against the exact aspect ratio where the asset will actually render — we standardised all six cover slots on this site to 3:2 after a 16:9 crop silently clipped a corner signature mark.",
        "Run the headline test: if someone hides the title, can they still guess what this specific piece is about? “A robot at a laptop” fails that test for every tech article ever written.",
      ],
    },

    {
      kind: "promote",
      href: "/experience",
      note: "Nine years of running a 21-person design, web and digital floor — where these creative and QA rules were learned before I ever touched an LLM.",
    },

    {
      kind: "h2",
      id: "rule-7-write-reusable-constraint-briefs",
      text: "Rule 7: Write reusable constraint briefs instead of begging the model to sound human",
    },
    {
      kind: "p",
      text: "Most teams waste hours arguing with a model after a mediocre first draft (“make it punchier”, “less robotic”, “more authentic”). Steering after the fact costs tokens and rarely escapes the initial framing. Move the human judgement to the **input brief** — written once, reused across your brand or publication, and carrying explicit prohibitions alongside examples.",
    },
    {
      kind: "h3",
      id: "writing-brief-comparison",
      text: "Writing brief: what to drop versus what to send",
    },
    {
      kind: "table",
      head: ["Weak instruction (produces mode collapse)", "Constraint brief (produces human-grade draft)"],
      rows: [
        [
          "“Write a 1,500-word SEO blog post on humanising AI content. Make it engaging, authoritative, and sound like a real human — not AI.”",
          "“Role: Senior brand marketing leader, 9 years running a 21-person creative team, British English, blunt and evidence-first. Audience: working marketers and designers tired of generic AI advice. Source pack attached: [15 named facts/studies/own cases]. Rules: Open directly on a concrete scene or number, zero throat-clearing. Every H2 must be a complete claim. One sentence ≤6 words per ~150 words; never three consecutive sentences within 5 words of each other. Ban: delves, underscores, meticulously, showcasing, intricacies, furthermore, moreover, ‘not just X, it’s Y’, conclusion recaps. After drafting, run one density pass adding missing named entities without increasing word count.”",
        ],
      ],
    },
    {
      kind: "h3",
      id: "graphic-design-brief-comparison",
      text: "Graphic design brief: what to drop versus what to send",
    },
    {
      kind: "table",
      head: ["Weak instruction (produces glossy AI slop)", "Constraint brief (produces art-directed visual)"],
      rows: [
        [
          "“Create a modern, eye-catching, hyperrealistic 8K hero graphic about humanising AI design, vibrant colours, cinematic lighting, masterpiece.”",
          "“Style: Photorealistic editorial tabletop photograph, dark warm shallow focus, lit by one practical warm tungsten desk lamp from upper right — no neon rim light, no lens flare, no gradients. Format: 3:2 (1536×1024), left third dark negative space for typography set externally in Figma, right two-thirds physical scene. Palette: warm charcoal, matte cream paper, single accent #E0A96D bronze on one object only. Props carrying the argument: crumpled glossy neon poster crossed out in red grease pencil beside a 35mm contact sheet, brass loupe, and marked-up manuscript. Negative rules: no faces, no glowing icons, no invented charts or random numbers, no brand logos.”",
        ],
      ],
    },
    {
      kind: "p",
      text: "Notice what disappears in both right-hand columns: the word “human”. Drop it completely. You never have to beg a model to act human once you hand it real evidence, a fixed point of view, physical constraints and a clear list of defaults it is forbidden to fall back on.",
    },
    {
      kind: "p",
      text: "Choosing those constraints — deciding which claim is worth making, which colour stays out, and which technically decent output still goes in the bin — is [the part of creative work that does not automate](/notebook/taste-is-the-last-thing-to-be-automated). Generation is cheap now. Editing with conviction is the whole job.",
    },
  ],

  faqs: [
    {
      q: "Why do AI-generated writing and graphic design look fake even without obvious errors?",
      a: "AI-generated writing and graphic design look synthetic because both suffer from distributional convergence (mode collapse): models sample from the safest statistical average of their training and preference data. In text this produces uniform sentence lengths, generic hedges and excess vocabulary; in visuals it produces hyper-saturated palettes, omnidirectional studio lighting and rigid centred symmetry.",
    },
    {
      q: "Do AI humaniser tools actually make AI writing sound human?",
      a: "Commercial AI humaniser tools rarely produce human-sounding prose because they optimise for fooling perplexity-based detectors rather than improving substance or rhythm. As Stanford’s 2023 study by Liang et al. demonstrated — where detectors falsely flagged 61.22% of human-written TOEFL essays as AI — detector scores measure linguistic predictability rather than genuine authorship, and paraphrasing tools often introduce awkward synonyms while leaving hollow arguments untouched.",
    },
    {
      q: "How do you instruct an AI image generator so graphics do not look AI-generated?",
      a: "Replace quality buzzwords like “8K”, “hyperrealistic” and “cinematic lighting” with concrete physical constraints: specify a single practical light source, an off-centre asymmetrical layout, a restricted two- or three-colour palette with one named accent, a real physical medium such as matte paper or 35mm film, and explicit negative rules banning faces, glowing tropes and baked-in body typography. Set final text and layout grids externally in Figma, Illustrator or Photoshop, and inspect every legible prop at 100% zoom.",
    },
    {
      q: "Does perceived AI authorship hurt real marketing and ad performance?",
      a: "Yes — when audiences recognise a creative asset as artificial, engagement drops. A 2025–2026 field study across over 16 billion display ad impressions by researchers from TUM, Columbia and Harvard found that AI-generated ads outperformed human-made ads on click-through rate (0.76% versus 0.65%) only when viewers perceived them as human-made; ads displaying synthetic cues such as heavy colour saturation underperformed human benchmarks.",
    },
  ],

  seeAlso: ["/experience", "/philosophy", "/notebook"],
};

export default post;
