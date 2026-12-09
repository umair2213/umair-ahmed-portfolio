export type ProjectCategory = "LLM agents & RAG" | "Audio & ML" | "LLM fine-tuning" | "Full-stack web" | "Java & OOP";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  /** Shown in the featured grid at the top of the projects section. */
  featured?: boolean;
  /** One line: the problem the project addresses. */
  problem: string;
  /** What the system does and how it is structured, in plain technical language. */
  overview: string;
  /** What was implemented, as short factual bullets. */
  implementation: string[];
  /** The implementation detail that makes the project technically interesting. */
  challenge: string;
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
    category: "LLM agents & RAG",
    featured: true,
    problem: "Researching a topic means collecting sources from several places, reading them, and writing a structured summary by hand.",
    overview:
      "A multi-agent system built with LangGraph. A topic goes in and a structured report comes out. A supervisor node routes the work between specialised agents, and a Streamlit UI shows live agent activity.",
    implementation: [
      "Supervisor, researcher, RAG writer and reporter are separate LangGraph nodes, each with its own prompt and tool subset.",
      "The researcher runs a ReAct-style tool loop over Tavily web search, ArXiv and Brave Search, plus custom scraping and summarisation tools.",
      "The RAG writer embeds the retrieved material and stores it in ChromaDB. The reporter writes the final report from that indexed context.",
      "ArXiv search and APA citation formatting are exposed by a local FastMCP server, which the agent connects to over stdio. Brave Search is used from a remote MCP server over SSE/HTTP.",
    ],
    challenge:
      "The workflow streams status events from the graph to the Streamlit UI, so the user can follow which agent is running and which tools it called.",
    tech: ["Python", "LangGraph", "LangChain", "RAG", "ChromaDB", "MCP (FastMCP)", "Streamlit"],
    images: [
      { src: `${base}/ai-research-assistant/01-overview.png`, alt: "AI Research Assistant overview: topic in, structured report out" },
      { src: `${base}/ai-research-assistant/02-pipeline-complete.png`, alt: "Four-agent pipeline: Supervisor, Researcher, RAG Indexer and Reporter" },
    ],
    video: {
      src: `${base}/ai-research-assistant/demo.mp4`,
      poster: `${base}/ai-research-assistant/01-overview.png`,
    },
    links: [{ label: "View repository", href: "https://github.com/umair2213/AI-research-Assistant" }],
  },
  {
    slug: "hum-to-search",
    name: "Hum-to-Search",
    category: "Audio & ML",
    featured: true,
    problem: "Finding a song from a hummed tune when the title and lyrics are unknown.",
    overview:
      "An offline query-by-humming system. It matches a hummed melody, or an uploaded clip, to songs in a collection by melodic contour, not by singer, lyrics, instrumentation or key.",
    implementation: [
      "Indexing: Demucs (htdemucs) separates the vocal stem, and Basic Pitch extracts note events from it. A five-stage filter then removes invalid notes, overlaps, large jumps, octave errors and vibrato splits.",
      "Pitch sequences are converted to semitone intervals, which keeps matching unchanged when the melody is transposed.",
      "Each melody is embedded as a 768-dimensional L2-normalised vector from an interval histogram, a contour shape and summary statistics, then stored in a local Qdrant collection.",
      "A query runs the same steps without source separation, since a hum is already monophonic. Qdrant returns nearest neighbours by cosine similarity, and results below 0.20 are dropped.",
    ],
    challenge:
      "Neural pitch tracking on real recordings produces predictable errors. The deterministic filter stage is what makes the stored melodies comparable.",
    tech: ["Python", "PyTorch (Demucs)", "Basic Pitch", "Librosa", "Qdrant", "Streamlit"],
    images: [
      { src: `${base}/hum-to-search/01-project-cover.jpg`, alt: "Hum-to-Search project cover" },
      { src: `${base}/hum-to-search/02-app-interface.png`, alt: "Hum-to-Search application interface" },
    ],
    video: {
      src: `${base}/hum-to-search/demo.mp4`,
      poster: `${base}/hum-to-search/01-project-cover.jpg`,
    },
    links: [
      { label: "View repository", href: "https://github.com/umair2213/Hum-to-search" },
      { label: "LinkedIn write-up", href: "https://lnkd.in/p/dKi6-Jex" },
    ],
  },
  {
    slug: "open-source-ai-classification",
    name: "Open-Source AI Classification System",
    category: "LLM fine-tuning",
    problem: "Routing e-commerce customer-support messages into categories without depending on a closed, paid model.",
    overview:
      "A classification system built around open-source LLMs. It evaluates candidate models on support messages and returns each category as structured JSON with a confidence value.",
    implementation: [
      "Explored and evaluated open-source LLMs for support-message classification.",
      "Fine-tuned models with QLoRA/LoRA.",
      "Structured JSON output with category and confidence information.",
      "Model evaluation and comparison: the methodology and results are described in the article.",
    ],
    challenge:
      "The full design, the comparison method and the results are documented in the Medium article linked below.",
    tech: ["Open-source LLMs", "QLoRA / LoRA", "Classification", "Python"],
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
    category: "Full-stack web",
    problem: "Turning a plain-language description of a house into a draft 2D floor plan.",
    overview:
      "A web application where a user describes a house. An LLM converts the description into a structured brief, and a rule-based engine lays out the rooms as a 2D SVG floor plan.",
    implementation: [
      "The prompt is sent to a Groq-hosted Llama 3.3 70B model, which returns a strict JSON brief: plot size, floors, room counts per floor and style.",
      "A rule-based engine uses room size ranges and adjacency rules to place the rooms and output a 2D SVG floor plan.",
      "React and Vite frontend, Express backend, MongoDB with Mongoose for user data.",
      "Authentication with Google OAuth (Passport) and JWT.",
    ],
    challenge:
      "The model's output is treated as a request, not a layout. Room sizes and adjacency rules constrain the result, and the SVG output is sanitised before it is rendered.",
    tech: ["React", "Vite", "Express", "MongoDB", "Groq (Llama 3.3)", "SVG", "Passport (Google OAuth)", "JWT"],
    images: [],
    links: [{ label: "View repository", href: "https://github.com/umair2213/dreamsketch-ai2" }],
  },
  {
    slug: "showroom-management-system",
    name: "Showroom Management System",
    category: "Java & OOP",
    problem: "Recording car purchases and resales and keeping their history in one place.",
    overview:
      "A Java console application for a car showroom. It records purchases and sales through a menu-driven interface and keeps purchase and sales history for review.",
    implementation: [
      "Classes PurchaseForm, Car and UsedCar. UsedCar extends Car and overrides sellCar.",
      "Private fields, with a static generateNumberPlate method used when a car is purchased or sold.",
      "Purchase and sales histories are stored in ArrayList collections in Main. The menu loop reads input with Scanner.",
    ],
    challenge:
      "The project is a practical exercise in object-oriented design: encapsulation, inheritance and method overriding in a small domain model.",
    tech: ["Java", "Object-Oriented Programming", "ArrayList", "Scanner"],
    images: [],
    links: [{ label: "View repository", href: "https://github.com/umair2213/Showroom-Management-System" }],
  },
];
