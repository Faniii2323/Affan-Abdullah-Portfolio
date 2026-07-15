import { BotMessageSquare, BrainCircuit, Braces, CloudUpload, DatabaseZap, GitBranch } from "lucide-react";

export const skillCategories = [
  {
    title: "AI & Machine Learning",
    description: "Designing intelligent systems using machine learning, deep learning, and modern AI techniques.",
    Icon: BrainCircuit,
    skills: ["Machine Learning", "Deep Learning", "Scikit-learn", "TensorFlow", "PyTorch", "XGBoost"],
  },
  {
    title: "Generative AI & LLMs",
    description: "Developing AI applications powered by Large Language Models and advanced reasoning.",
    Icon: BotMessageSquare,
    skills: ["OpenAI API", "Hugging Face", "Prompt Engineering", "Fine-Tuning"],
  },
  {
    title: "RAG & AI Agents",
    description: "Building intelligent assistants that retrieve, reason, and automate complex workflows.",
    Icon: GitBranch,
    skills: ["Retrieval-Augmented Generation", "LangChain", "LangGraph", "AI Agents", "Multi-Agent Systems", "Vector Search"],
  },
  {
    title: "Full-Stack Development",
    description: "Developing scalable AI-powered web applications from backend to frontend.",
    Icon: Braces,
    skills: ["Python", "FastAPI", "React.js", "JavaScript", "REST APIs", "Vite", "Tailwind CSS"],
  },
  {
    title: "Databases & Vector Search",
    description: "Designing efficient databases and semantic search systems for AI applications.",
    Icon: DatabaseZap,
    skills: ["MongoDB", "MySQL", "SQLite", "ChromaDB", "Vector Databases", "SQLAlchemy"],
  },
  {
    title: "Tools and Deployment",
    description: "Deploying, managing, and collaborating on production-ready AI systems.",
    Icon: CloudUpload,
    skills: ["Git", "GitHub", "VS Code", "Vercel", "Railway", "Docker Basics"],
  },
];
