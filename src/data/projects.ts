export type Project = {
  slug: string;
  name: string;
  problem: string;
  description: string;
  tech: string[];
  images: { src: string; alt: string }[];
  video?: { src: string; poster: string };
  links: { label: string; href: string }[];
};

const base = "/assets/projects";

export const projects: Project[] = [
  {
    slug: "ai-research-assistant",
    name: "AI Research Assistant",
    problem: "Gathering sources and turning them into a structured report is slow and repetitive.",
    description:
      "A multi-agent research assistant: a topic goes in and a structured report comes out. A supervisor plans the work, a researcher gathers sources from web search, ArXiv, Wikipedia and Brave, a RAG indexer stores them in ChromaDB, and a reporter writes the report, which can then be edited through chat.",
    tech: ["Python", "LangChain", "LangGraph", "RAG", "MCP", "ChromaDB"],
    images: [
      { src: `${base}/ai-research-assistant/01-overview.png`, alt: "AI Research Assistant overview: topic in, structured report out" },
      { src: `${base}/ai-research-assistant/02-pipeline-complete.png`, alt: "Four-agent pipeline: Supervisor, Researcher, RAG Indexer and Reporter" },
    ],
    video: {
      src: `${base}/ai-research-assistant/demo.mp4`,
      poster: `${base}/ai-research-assistant/01-overview.png`,
    },
    links: [{ label: "GitHub profile", href: "https://github.com/umair2213" }],
  },
  {
    slug: "hum-to-search",
    name: "Hum-to-Search",
    problem: "Finding a song you can only hum, without knowing its lyrics or title.",
    description:
      "A music retrieval system that searches songs from hummed melodies. Audio is processed into melody representations and embeddings, then matched against a song index using vector similarity search in Qdrant, aiming to match the melody rather than the singer.",
    tech: ["Python", "PyTorch", "Qdrant", "MERT", "BasicPitch", "Librosa", "Demucs", "Streamlit"],
    images: [
      { src: `${base}/hum-to-search/01-project-cover.jpg`, alt: "Hum-to-Search project cover" },
      { src: `${base}/hum-to-search/02-app-interface.png`, alt: "Hum-to-Search application interface" },
    ],
    video: {
      src: `${base}/hum-to-search/demo.mp4`,
      poster: `${base}/hum-to-search/01-project-cover.jpg`,
    },
    links: [{ label: "LinkedIn write-up", href: "https://lnkd.in/p/dKi6-Jex" }],
  },
  {
    slug: "open-source-ai-classification",
    name: "Open-Source AI Classification System",
    problem: "Routing e-commerce customer support requests without relying on a closed, paid model.",
    description:
      "An open-source AI classification system for e-commerce customer support. The design, approach and results are documented in a published Medium article.",
    tech: ["Open-source LLMs", "Classification", "Python"],
    images: [],
    links: [
      {
        label: "Read the article",
        href: "https://medium.com/@umair2ahmed7ctech/building-an-open-source-ai-classification-system-for-e-commerce-customer-support-2f2d5df9d8da",
      },
    ],
  },
  {
    slug: "dreamsketch-ai",
    name: "DreamSketch AI",
    problem: "Turning an idea for a space into a floor plan that can be explored visually.",
    description:
      "An AI-powered 2D and 3D floor-plan generation system with interactive visualization of the generated plans.",
    tech: ["React", "Python", "Three.js", "React Three Fiber"],
    images: [],
    links: [{ label: "GitHub profile", href: "https://github.com/umair2213" }],
  },
];
