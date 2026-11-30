/*
  Portfolio content config — Warm & Creative v2
  Edit ONLY this file to change content:
  add a project, a skill, a cert or a link here and the site updates.
  Colours / fonts live inside index.html (:root), not here.
*/
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Yug Khatri",
    field: "AI/ML Developer",
    roleLine: "AI/ML & Python Developer",
    greeting: "Hello, I'm Yug.",
    accentLine: "I make AI feel human.",
    tagline: "Building intelligent digital experiences at the intersection of AI, data, and code. Fresher. Curious. Ready to create impact.",
    location: "Gandhinagar, Gujarat, India",
    locationLine: "India — Open to Remote",
    availability: "Open to internships & collaborations",
  },

  stats: [
    { value: "7+", label: "Projects" },
    { value: "3", label: "Internships" },
    { value: "7", label: "Certifications" },
    { value: "36", label: "Skills" },
  ],

  about: {
    heading: "An AI developer who ships, not just experiments.",
    paragraphs: [
      "I'm Yug Khatri, an AI/ML developer from Gandhinagar, India. I love turning messy, real-world problems into apps people actually enjoy using — from RAG chatbots that answer from your own documents to ML models that help farmers pick the right crop.",
      "My sweet spot is where AI meets the backend: Python, FastAPI, LangChain and RAG pipelines, with a friendly front end on top. I learn fast, build in public on GitHub, and I care as much about how something feels to use as how smart it is underneath.",
    ],
    card: {
      title: "At a glance",
      rows: [
        { label: "Based in", value: "Gandhinagar, Gujarat, India" },
        { label: "Open to", value: "Internships · Remote" },
        { label: "Focus", value: "AI / ML · RAG · FastAPI" },
        { label: "Currently", value: "Building & learning in public" },
      ],
    },
  },

  focus: [
    { icon: "ML", title: "Machine Learning", desc: "Building and training ML/DL models for real-world problems." },
    { icon: "NLP", title: "Deep Learning & NLP", desc: "Neural networks, transformers, language models and NLP pipelines." },
    { icon: "API", title: "Backend APIs", desc: "FastAPI, Flask, Django — scalable REST APIs and microservices." },
    { icon: "DS", title: "Data Science", desc: "EDA, feature engineering, model deployment and analytics." },
    { icon: "AI", title: "Generative AI", desc: "LLMs, RAG pipelines, prompt engineering, and AI-powered applications." },
  ],

  skillGroups: [
    { id: "ai", label: "AI & ML", skills: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "LangChain", "Hugging Face", "n8n", "Data Analysis", "Model Deployment", "LLMs", "Prompt Engineering", "AI Agents", "LangGraph", "RAG", "Vector Databases"] },
    { id: "py", label: "Python & Backend", skills: ["Python", "FastAPI", "Flask", "Django", "Streamlit", "REST APIs", "SQL"] },
    { id: "web", label: "Web", skills: ["HTML", "CSS", "JavaScript"] },
    { id: "lib", label: "Libraries", skills: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow"] },
    { id: "db", label: "Databases", skills: ["MongoDB", "MySQL", "PostgreSQL"] },
    { id: "tools", label: "Tools", skills: ["Docker", "Git", "GitHub", "Postman"] },
  ],

  projects: [
    {
      key: "Ragora", title: "Ragora AI", subtitle: "Enterprise RAG Platform",
      desc: "Production-grade AI platform using Retrieval-Augmented Generation for intelligent document search and conversational AI. Supports semantic retrieval, multi-document processing, streaming responses and scalable infrastructure.",
      tags: ["Python", "FastAPI", "LangChain", "RAG", "Next.js", "Docker", "ChromaDB"],
      cat: "ai", catLabel: "AI & RAG", featured: true,
      gh: "https://github.com/yugg04/ragora-ai",
      live: "https://ragora-ai.vercel.app/",
      architecture: { frontend: "Next.js", backend: "FastAPI", database: "ChromaDB", ai: "LangChain / RAG", deploy: "Vercel + Docker" },
    },
    {
      key: "Docnify", title: "Docnify", subtitle: "AI Document Reader",
      desc: "RAG-based application that lets users upload PDFs and ask questions in natural language. Retrieves relevant chunks using ChromaDB and generates context-aware answers with Mistral AI, with source visibility for transparency.",
      tags: ["Python", "LangChain", "Mistral AI", "ChromaDB", "Streamlit"],
      cat: "ai", catLabel: "AI & RAG",
      gh: "https://github.com/yugg04/Docnify-RAG-Reader",
      live: "https://docnify-rag-reader-04.streamlit.app/",
      architecture: { frontend: "Streamlit", backend: "Python / LangChain", database: "ChromaDB (Vector)", ai: "Mistral AI (RAG)", deploy: "Streamlit Cloud" },
    },
    {
      key: "Cinelexis", title: "Cinelexis", subtitle: "GenAI Movie Data Extractor",
      desc: "AI-powered movie data extraction system that converts unstructured text into clean, structured JSON using LLMs (Mistral via LangChain). Uses Pydantic schemas for validation and extracts title, genre, cast, director, rating, and summary.",
      tags: ["Python", "LangChain", "Mistral AI", "Pydantic", "Streamlit"],
      cat: "ai", catLabel: "AI & RAG",
      gh: "https://github.com/yugg04/cinelexis-movie-extractor",
      live: "https://cinelexis-movie-extractor-04.streamlit.app/",
      architecture: { frontend: "Streamlit", backend: "Python / LangChain", database: "—", ai: "Mistral AI (LLM)", deploy: "Streamlit Cloud" },
    },
    {
      key: "Crop", title: "Crop Recommendation", subtitle: "Smart Farming, Powered by ML",
      desc: "Web-based ML decision support system for crop selection. Takes N, P, K, temperature, humidity, pH and rainfall as inputs and outputs ranked crop recommendations via scikit-learn. React frontend, Spring Boot backend, Python ML service.",
      tags: ["Python", "Machine Learning", "React", "Spring Boot"],
      cat: "ml", catLabel: "Machine Learning",
      gh: "https://github.com/yugg04/crop_recommendation_system",
      live: "https://agrosmart-iota.vercel.app/",
      architecture: { frontend: "React", backend: "Spring Boot", database: "—", ai: "Scikit-learn (ML)", deploy: "Vercel" },
    },
    {
      key: "NeuroPulse", title: "NeuroPulse", subtitle: "AI Emotion Sense",
      desc: "NLP-based system to detect human emotions from text using TF-IDF + Logistic Regression. Delivers real-time predictions through a lightweight Streamlit UI with a fast, deployable ML pipeline.",
      tags: ["Scikit-learn", "Python", "NLTK", "Streamlit"],
      cat: "ml", catLabel: "Machine Learning",
      gh: "https://github.com/yugg04/NeuroPulse-Ai-powered-emotion-sense",
      live: "https://neuropulse-ai-powered-emotion-sense-yk.streamlit.app/",
      architecture: { frontend: "Streamlit", backend: "Python", database: "—", ai: "TF-IDF + Logistic Regression", deploy: "Streamlit Cloud" },
    },
    {
      key: "Heart", title: "Heart & Stroke Prediction", subtitle: "Health, Predicted Early",
      desc: "ML web app predicting heart disease or stroke risk from basic inputs — age, blood pressure, cholesterol and heart rate — using a KNN model with scaled features and an interactive Streamlit interface.",
      tags: ["Python", "Scikit-learn", "Streamlit"],
      cat: "ml", catLabel: "Machine Learning",
      gh: "https://github.com/yugg04/Heart_stroke_prediction",
      live: "https://heartstrokeprediction-yk.streamlit.app/",
      architecture: { frontend: "Streamlit", backend: "Python", database: "—", ai: "KNN Model", deploy: "Streamlit Cloud" },
    },
    {
      key: "Carelytics", title: "Carelytics", subtitle: "Patient Health Intelligence",
      desc: "Full-stack healthcare dashboard built with FastAPI. Manages patient records with CRUD, auto-calculates BMI, and generates health verdicts through a clean, responsive UI deployed on Render.",
      tags: ["FastAPI", "Python", "Render"],
      cat: "full", catLabel: "Full-Stack",
      gh: "https://github.com/yugg04/Patient_management_system-Fastapi",
      live: "https://patient-management-system-fastapi-1.onrender.com/",
      architecture: { frontend: "HTML/CSS", backend: "FastAPI", database: "In-memory", ai: "BMI Logic", deploy: "Render" },
    },
  ],

  timeline: [
    { yr: "2026", title: "Data Science Intern", sub: "Synent Technologies | Worked on data science and development projects", tag: "Experience" },
    { yr: "2026", title: "AI/ML Intern", sub: "AICTE / Edunet | Emerging Technologies (Agentic AI, Cyber Security & Quantum Computing)", tag: "Experience" },
    { yr: "2026", title: "AI/ML Intern", sub: "Xipra Technology | Built and evaluated machine learning applications", tag: "Experience" },
  ],

  github: {
    username: "yugg04",
    url: "https://github.com/yugg04",
    pinned: [
      { name: "ragora-ai", desc: "Enterprise RAG platform — intelligent document search and conversational AI.", url: "https://github.com/yugg04/ragora-ai", lang: "Python" },
      { name: "Docnify-RAG-Reader", desc: "RAG app that lets you ask questions to your PDFs in natural language.", url: "https://github.com/yugg04/Docnify-RAG-Reader", lang: "Python" },
      { name: "crop_recommendation_system", desc: "ML decision support for crop selection from soil and weather inputs.", url: "https://github.com/yugg04/crop_recommendation_system", lang: "Python" },
      { name: "Patient_management_system-Fastapi", desc: "Full-stack healthcare dashboard with patient records and BMI verdicts.", url: "https://github.com/yugg04/Patient_management_system-Fastapi", lang: "Python" },
    ],
    langs: [
      { name: "Python", pct: 68, color: "#B45309" },
      { name: "JavaScript", pct: 14, color: "#F59E0B" },
      { name: "HTML/CSS", pct: 10, color: "#D97706" },
      { name: "Java", pct: 5, color: "#9A3412" },
      { name: "Other", pct: 3, color: "#D6A419" },
    ],
  },

  certs: [
    { name: "Python for Data Science", issuer: "NPTEL", date: "2025", category: "Data Science", desc: "Core Python, NumPy and Pandas for data analysis and visualisation.", url: "", verified: true },
    { name: "Artificial Intelligence Fundamentals", issuer: "IBM", date: "2026", category: "AI Fundamentals", desc: "Foundations of AI and machine learning and how intelligent systems are built.", url: "", verified: true },
    { name: "AI & ML Internship", issuer: "AICTE / Edunet Foundation", date: "2026", category: "Internship", desc: "Hands-on AI/ML internship with real projects and mentoring.", url: "", verified: true },
    { name: "Getting Started with Artificial Intelligence", issuer: "IBM SkillsBuild", date: "2026", category: "AI Fundamentals", desc: "Introductory AI course covering concepts, ethics and real-world applications.", url: "https://www.credly.com/badges/514f0618-7316-4d49-8f22-e9dce9b275ee", verified: true },
    { name: "Data Science Internship", issuer: "Synent Technologies", date: "2026", category: "Internship", desc: "Data science internship working on real development projects.", url: "", verified: true },
    { name: "Emerging Technologies Internship", issuer: "Edunet Foundation × IBM SkillsBuild", date: "2026", category: "Internship", desc: "Agentic AI, cyber security and quantum computing.", url: "", verified: true },
    { name: "The Ultimate Job Ready Data Science Course", issuer: "CodeWithHarry", date: "2025", category: "Data Science", desc: "Job-ready data science: Python, machine learning and end-to-end projects.", url: "", verified: true },
  ],

  contact: {
    email: "yugkhatri209@gmail.com",
    linkedin: "https://www.linkedin.com/in/yug-khatri-a99b49306/",
    github: "https://github.com/yugg04",
    twitter: "https://x.com/yug_209?s=21",
    leetcode: "https://leetcode.com/u/yug_209/",
    location: "Gandhinagar, Gujarat, India",
    intro: "Whether it is an internship, AI collaboration, or a conversation about technology, I would love to hear from you.",
    resumeUrl: "https://drive.google.com/file/d/14-nhzNLTBnqJg5yrkjEM-Uv4J_k63GHc/view?usp=sharing",
    resumeLabel: "Download Resume",
  },
};
