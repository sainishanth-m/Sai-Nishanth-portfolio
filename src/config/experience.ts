export type ExperienceItem = {
  company: string;
  role: string;
  type?: string;
  image?: string;
  periodShort: string;
  periodLong: string;
  locationShort: string;
  locationLong: string;
  working?: boolean;
  details?: string[];
  tech?: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Qubentra Technologies",
    role: "AI/ML Intern",
    type: "Internship (Startup)",
    image: "/assets/companies/qubentra-technologies.png",
    periodShort: "Oct 25 – Dec 25",
    periodLong: "October 2025 – December 2025",
    locationShort: "Remote, IN",
    locationLong: "Remote, India",
    working: false,
    details: [
      "Developed Python-based AI applications at an early-stage startup using Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG).",
      "Built document-based question-answering systems using embeddings, vector databases, and semantic search.",
      "Implemented document processing, text chunking, and information retrieval to improve response relevance.",
      "Integrated LLM APIs to develop intelligent chatbot applications and automated workflows.",
    ],
    tech: [
      "Python",
      "Generative AI",
      "RAG",
      "LangChain",
      "LLMs",
      "Vector Databases",
      "Embeddings",
      "Semantic Search",
    ],
  },
];
