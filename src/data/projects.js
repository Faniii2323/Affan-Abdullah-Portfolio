import {
  AudioLines,
  BookOpenCheck,
  Bot,
  Brain,
  Building2,
  GraduationCap,
  MessageCircle,
  ScanFace,
  ServerCog,
} from "lucide-react";

export const projects = [
  {
    number: "01",
    name: "WhatsApp Business Automation Chatbot",
    description:
      "An AI-powered WhatsApp chatbot that automates customer support using business-specific knowledge. It applies RAG and AI-agent workflows to provide accurate responses while keeping answers restricted to approved company information.",
    technologies: ["Python", "FastAPI", "RAG", "AI Agents", "WhatsApp API", "Vector Database"],
    imageBase: "/projects/whatsapp-business-automation-chatbot/cover",
    Icon: MessageCircle,
    accent: "cyan",
  },
  {
    number: "02",
    name: "FaniDocs AI: Intelligent Business Knowledge Assistant",
    description:
      "A full-stack RAG platform that allows teams to upload business documents and ask questions through an AI chat interface. It provides context-grounded answers with citations, confidence scores, source previews, access control, and document analytics.",
    technologies: ["React", "Vite", "Recharts", "FastAPI", "ChromaDB", "Sentence Transformers", "SQLAlchemy", "RAG", "Vercel", "Railway"],
    imageBase: "/projects/fanidocs-ai-intelligent-business-knowledge-assistant/cover",
    Icon: BookOpenCheck,
    accent: "mint",
  },
  {
    number: "03",
    name: "FaniTutor AI: Multi-Agent Tutoring Platform",
    description:
      "A personalized AI education platform with dedicated agents for tutoring, quizzes, answer evaluation, progressive hints, progress tracking, recommendations, and performance reporting for students, teachers, and parents.",
    technologies: ["React", "FastAPI", "Multi-Agent AI", "SQLAlchemy", "JWT", "Recharts", "Vercel", "Railway"],
    imageBase: "/projects/fanitutor-ai-multi-agent-tutoring-platform/cover",
    Icon: GraduationCap,
    accent: "amber",
  },
  {
    number: "04",
    name: "AI-Powered Classroom Attendance System",
    description:
      "A computer-vision-based attendance system that identifies enrolled students from classroom images or live camera feeds. It uses facial embeddings and feature matching to automate attendance recording and reduce manual classroom administration.",
    technologies: ["Python", "OpenCV", "ArcFace", "InsightFace", "Face Recognition", "Computer Vision"],
    imageBase: "/projects/ai-powered-classroom-attendance-system/cover",
    Icon: ScanFace,
    accent: "coral",
  },
  {
    number: "05",
    name: "Construction Site Safety Detection System",
    description:
      "A real-time workplace safety system that uses YOLOv8 to detect workers, helmets, safety vests, masks, machinery, and PPE violations from images and videos, supporting automated construction-site compliance monitoring.",
    technologies: ["Python", "YOLOv8", "Ultralytics", "OpenCV", "Transfer Learning", "Computer Vision"],
    imageBase: "/projects/construction-site-safety-detection-system/cover",
    Icon: Building2,
    accent: "cyan",
  },
  {
    number: "06",
    name: "Multi-Model Sentiment Analysis System",
    description:
      "An NLP system that classifies text as positive, negative, or neutral using machine-learning, deep-learning, and transformer models. BERT delivered the best performance with 85.53% accuracy and an 88.42% macro F1-score.",
    technologies: ["BERT", "Bi-LSTM", "PyTorch", "TensorFlow", "Hugging Face", "NLP"],
    imageBase: "/projects/multi-model-sentiment-analysis-system/cover",
    Icon: Brain,
    accent: "mint",
  },
  {
    number: "07",
    name: "AI Voice Calling Agent",
    description:
      "An intelligent voice-agent workflow designed for automated business calls, customer-query handling, conversation management, API-based information retrieval, and escalation to a human operator when required.",
    technologies: ["LangChain", "LangGraph", "LLMs", "Voice AI", "FastAPI", "API Integration"],
    imageBase: "/projects/ai-voice-calling-agent/cover",
    Icon: AudioLines,
    accent: "amber",
  },
  {
    number: "08",
    name: "Machine Learning, Deep Learning & Prediction Suite",
    description:
      "A collection of predictive AI applications covering price forecasting, medical-image classification, next-word prediction, and regression analysis. It includes CNNs, LSTMs, ensemble learning, hyperparameter tuning, and FastAPI-based model deployment.",
    technologies: ["Python", "TensorFlow", "PyTorch", "XGBoost", "CNN", "LSTM", "Hyperparameter Tuning"],
    imageBase: "/projects/machine-learning-deep-learning-prediction-suite/cover",
    Icon: Bot,
    accent: "coral",
  },
  {
    number: "09",
    name: "AI Backend API & Deployment System",
    description:
      "A FastAPI-based backend system developed for chatbot workflows, classification models, and AI inference services. It connects AI models with API routes, databases, environment configurations, and deployment-ready backend infrastructure.",
    technologies: ["Python", "FastAPI", "REST APIs", "AI Inference", "SQLAlchemy", "Pydantic", "Database Integration", "API Deployment"],
    imageBase: "/projects/ai-backend-api-deployment-system/cover",
    Icon: ServerCog,
    accent: "cyan",
  },
];
