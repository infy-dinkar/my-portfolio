export const DATA = {
  name: "Dinkar Thakur",
  title: "AI/ML Engineer",
  roles: ["AI/ML Engineer", "LLM Fine-Tuning", "Healthcare AI", "Computer Vision", "Agentic AI"],
  email: "dinkarthakur120@gmail.com",
  phone: "+91 7766961686",
  location: "Bengaluru, India",
  resume: "/Dinkar_Thakur_Resume.pdf",
  social: {
    github: "https://github.com/infy-dinkar",
    linkedin: "https://www.linkedin.com/in/dinkarthakur5197",
    youtube: "https://www.youtube.com/@NeuralMinds3",
  },
  youtubeChannel: {
    name: "NeuralMinds",
    url: "https://www.youtube.com/@NeuralMinds3",
    description:
      "Trained learners in Data Science, AI/ML and Mathematics through practical, hands-on teaching as initial co-founder and mentor.",
    subscribers: "200+",
    videos: "50+",
  },
  about:
    "AI Engineer working across GenAI, Agentic AI, LLM fine-tuning and computer vision. I build production AI end to end, from GPU training and data pipelines to healthcare AI products. Data Science & AI at IIT Guwahati'27.",
  education: [
    {
      institution: "IIT GUWAHATI",
      degree: "B.Sc in Data Science and Artificial Intelligence",
      year: "2023-2027",
      score: "",
      coursework:
        "Coursework: Generative AI, Agentic AI, Model Fine-Tuning, Deep Learning, Machine Learning, Statistics, Linear Algebra, Data Structures & Algorithms (Java).",
    },
  ],
  experience: [
    {
      company: "Cadabam's Group (Cadabam's Healthcare)",
      role: "AI Engineer Intern",
      logo: "/logos/cadabams.png",
      period: "Sep 2026 - Present",
      description:
        "Designing, building and deploying AI healthcare products (MotionLens / EXAR), owning system architecture, algorithms and optimisation. Engineered custom algorithms using mathematical modelling and patient-specific biomechanical calibration, with adaptive exercise logic built from scratch to reduce rehabilitation injury risk. Lead client pitches, live demos and technical product briefings.",
    },
    {
      company: "Laryaa Technologies",
      role: "AI/ML Engineering Intern",
      logo: "/logos/laryaa.png",
      period: "Mar 2026 - Dec 2026",
      description:
        "Independently fine-tuned transformer models on AWS EC2 GPU instances, owning infrastructure, training configs, evaluation and benchmarking. Built end-to-end ML data pipelines for synthetic data generation, annotation and dataset curation. Worked on multi-domain LLM fine-tuning, clinical NER, PII detection and AI safety classification, and configured Docker-based EMR, LIS and PACS environments.",
    },
    {
      company: "IAVerse (SSLB Futuristic Technologies), Kolkata",
      role: "AI Intern",
      logo: "/logos/iaverse.png",
      period: "Apr 2026 - Sep 2026",
      description:
        "Integrated ML algorithms and OpenCV-based computer vision pipelines into healthcare technology products, working across algorithm optimisation, model integration, testing and deployment.",
    },
    {
      company: "Sisya EdTech Pvt. Ltd.",
      role: "Physics Teacher",
      period: "May 2025 - Jul 2025",
      description:
        "Taught Physics to Classes 6-10 through live and recorded lectures, building foundational concepts for JEE and NEET preparation and creating content for YouTube and digital platforms.",
    },
  ],
  skills: [
    {
      id: "01",
      title: "Generative AI & LLMs",
      items: [
        "LLM Fine-Tuning",
        "Hugging Face Transformers",
        "Agentic AI",
        "LangChain",
        "RAG",
        "Prompt Engineering",
        "OpenAI APIs",
        "LLaMA APIs",
        "FAISS",
        "ChromaDB",
        "Vector Databases",
      ],
      description:
        "Fine-tuning and evaluating transformer models, building RAG systems and agentic workflows over domain-specific data.",
    },
    {
      id: "02",
      title: "Machine Learning & Deep Learning",
      items: [
        "PyTorch",
        "TensorFlow",
        "Scikit-learn",
        "CNNs",
        "NLP",
        "NER",
        "PII Detection",
        "Feature Engineering",
        "Model Evaluation",
      ],
      description:
        "Training, evaluating and optimising models across NLP and vision, from classical ML to deep architectures.",
    },
    {
      id: "03",
      title: "Computer Vision",
      items: ["OpenCV", "YOLOv8", "DeepFace", "Pose Estimation", "Model Quantization"],
      description:
        "Real-time detection, recognition and tracking pipelines tuned for throughput with GPU acceleration and quantization.",
    },
    {
      id: "04",
      title: "Cloud, MLOps & Deployment",
      items: ["AWS EC2", "GPU Computing", "Docker", "Flask", "Streamlit", "Git", "Model Deployment"],
      description:
        "Running GPU training workloads on AWS and shipping models as containerised, production-ready services.",
    },
    {
      id: "05",
      title: "Data Engineering",
      items: [
        "ML Data Pipelines",
        "Synthetic Data Generation",
        "Data Annotation",
        "Dataset Curation",
        "Pandas",
        "NumPy",
        "SQL",
      ],
      description:
        "Designing the data layer behind models: generation, annotation, curation and validation at pipeline scale.",
    },
    {
      id: "06",
      title: "Languages",
      items: ["Python", "SQL", "Java"],
      description: "Python for ML systems, SQL for data work, Java for data structures and algorithms.",
    },
  ],
  projects: [
    {
      title: "MotionLens",
      tagline: "Markerless Clinical Biomechanics @ Cadabam's",
      description: "AI platform that turns a single camera into a gait and joint-motion lab for clinics, hospitals and universities: real-time pose estimation in the browser, 19 assessment modules and clinical PDF reports, plus game-based rehab exercises. I worked on the core algorithms, including biomechanical calibration and adaptive exercise logic built from first principles.",
      tech: ["Pose Estimation", "MediaPipe", "BlazePose", "Biomechanics", "Mathematical Modelling"],
      link: "https://lab2.exar.fit",
      website: "https://exar.fit",
      github: "",
      image: "/motionlens.png"
    },
    {
      title: "AstroBot",
      tagline: "AI Chatbot for Space & Weather Data",
      description: "Domain-specific GenAI chatbot for ISRO's MOSDAC data with natural-language querying for satellites, missions and real-time weather. RAG over 1,000+ crawled ISRO documents using FAISS and LLaMA-3.1 (Groq), with multi-source pipelines across ISRO, NASA and live weather APIs. Ships speech-to-text, persistent chat history and one-click PDF reports.",
      tech: ["LangChain", "RAG", "LLaMA-3.1", "FAISS", "Flask", "SQLite", "Web Crawling"],
      link: "#",
      github: "https://github.com/infy-dinkar/AstroBot",
      image: "/astro-bot-new.png"
    },
    {
      title: "Image Recognition",
      tagline: "Real-time Multi-person Face Recognition",
      description: "Real-time multi-person facial recognition with 92% accuracy using YOLOv8 and DeepFace. Temporal frame sampling and GPU acceleration gave a 40% throughput gain, a custom temporal clustering algorithm cut false positives by 35%, and multi-threading with model quantization brought processing to 3.2s per video minute.",
      tech: ["Python", "OpenCV", "YOLOv8", "DeepFace", "PyTorch"],
      link: "#",
      github: "https://github.com/infy-dinkar/Face-Recognition",
      image: "/face-tracking-new.png"
    }
  ],
};
