/* =========================================================
   Portfolio content — edit this file to update the site.
   ========================================================= */

const GH = 'https://github.com/missaouimedamine/';
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
const SIMPLE = 'https://cdn.simpleicons.org/';

/* ---------- Experience (newest first) ---------- */
window.EXPERIENCE = [
  {
    role: 'Data Engineer',
    company: 'KPIT',
    location: 'Hybrid',
    period: 'Mar 2026 – Present',
    type: 'Full-time', current: true,
    summary: 'Data pipelines and BI reporting for test-execution data.',
    points: [
      'Designed and developed <b>ETL pipelines</b> that extract test-execution data from private data warehouses, clean and transform it, and load it into <b>Azure Databricks</b> for analysis.',
      'Built interactive <b>Power BI dashboards</b> to monitor test-case execution KPIs, track performance and surface actionable insights.',
      'Automated Power BI dataset refreshes and reporting workflows with <b>Power Automate</b>, keeping dashboards up to date and reducing manual work.',
      'Contributed to data integration, transformation and reporting solutions that improve test-data visibility and decision-making.'
    ],
    tags: ['ETL', 'Azure Databricks', 'Power BI', 'Power Automate', 'Microsoft Azure']
  },
  {
    role: 'Forward Deployed AI Engineer',
    company: 'Freelance',
    location: 'Remote',
    period: 'Nov 2025 – Mar 2026',
    type: 'Freelance',
    summary: 'Freelance AI engineering work, deployed with FastAPI on Microsoft Azure.',
    points: [],
    tags: ['FastAPI', 'Microsoft Azure']
  },
  {
    role: 'AI Engineer',
    company: 'Freelance',
    location: 'Remote',
    period: 'Sep 2025 – Feb 2026',
    type: 'Full-time',
    summary: 'Automated AI customer-service agent on a self-hosted LLM.',
    points: [
      'Designed and implemented an automated <b>AI customer-service agent</b> that handles product and service inquiries.',
      'Deployed a <b>self-hosted large language model</b> with <b>Ollama</b> on an on-premise server.',
      'Built an orchestrated agent that combines <b>RAG</b> and <b>ERP APIs</b> for accurate, real-time answers.',
      'Improved response consistency and reduced the manual support workload.'
    ],
    tags: ['AI Agents', 'LLM', 'Ollama', 'RAG', 'n8n', 'ERP APIs']
  },
  {
    role: 'Data Engineering & AI Intern',
    type: 'Internship',
    company: 'IT SERV Company',
    location: 'Sfax, Tunisia',
    period: 'Feb 2025 – Jun 2025',
    summary: 'Built an AI-assisted medical diagnosis platform, from raw web data to a production-style API.',
    points: [
      'Designed an ETL pipeline that extracts and structures <b>1,350+ disease profiles</b> from web sources into MongoDB.',
      'Developed a <b>multimodal RAG pipeline</b> on a FAISS vector store, with advanced prompt engineering to improve diagnostic accuracy and generate medical reports from patient symptoms.',
      'Built a scalable backend API with <b>FastAPI</b>, integrated with an interactive <b>React</b> interface.'
    ],
    tags: ['ETL', 'MongoDB', 'RAG', 'FAISS', 'LLM', 'FastAPI', 'React']
  },
  {
    role: 'Data Engineering Intern',
    type: 'Internship',
    company: 'Djagora Foundation',
    location: 'Sfax, Tunisia',
    period: 'Jun 2024 – Aug 2024',
    summary: 'End-to-end weather data platform with live dashboards and forecasting.',
    points: [
      'Orchestrated the end-to-end pipeline for collecting, processing and storing weather data in <b>Azure SQL</b> with <b>Apache Airflow</b>.',
      'Designed and deployed a <b>real-time weather monitoring dashboard</b> in Power BI.',
      'Integrated <b>time-series forecasting</b> models to deliver predictive insights on weather trends.'
    ],
    tags: ['Airflow', 'Azure SQL', 'Power BI', 'Time Series', 'Python']
  },
  {
    role: 'Data Science Intern',
    type: 'Internship',
    company: 'Tunisie Telecom',
    location: 'Remote',
    period: 'Jun 2023 – Jul 2023',
    summary: 'NLP recommendation system for resolving network incidents.',
    points: [
      'Automated the extraction, processing and annotation of technical incident alerts into a structured dataset.',
      'Fine-tuned a <b>BERT</b> model in PyTorch (<b>96% accuracy</b>) to recommend the appropriate solution for each incident.'
    ],
    tags: ['NLP', 'BERT', 'PyTorch', 'Data Annotation']
  }
];

/* ---------- Skills ---------- */
window.SKILLS = [
  { title: 'GenAI & LLMs', icon: 'fa-solid fa-wand-magic-sparkles',
    items: ['LLMs', 'RAG', 'AI Agents', 'LangChain', 'LangGraph', 'MCP', 'Prompt Engineering', 'Hugging Face'] },
  { title: 'Machine Learning', icon: 'fa-solid fa-brain',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'NLP / BERT', 'Computer Vision', 'YOLO', 'OpenCV'] },
  { title: 'Data Engineering', icon: 'fa-solid fa-diagram-project',
    items: ['Apache Airflow', 'Apache Spark', 'Kafka', 'Databricks', 'Talend', 'SSIS', 'ETL / ELT'] },
  { title: 'Databases', icon: 'fa-solid fa-database',
    items: ['PostgreSQL', 'MongoDB', 'Azure SQL', 'FAISS', 'ChromaDB', 'SQLite'] },
  { title: 'MLOps & Cloud', icon: 'fa-solid fa-cloud',
    items: ['Docker', 'MLflow', 'GitLab CI/CD', 'Azure', 'AWS', 'Hugging Face Spaces'] },
  { title: 'BI & Backend', icon: 'fa-solid fa-chart-line',
    items: ['Power BI', 'DAX / TMDL', 'Tableau', 'FastAPI', 'REST APIs', 'React', 'Flutter'] }
];

window.LOGOS = [
  { name: 'Python', img: DEVICON + 'python/python-original.svg' },
  { name: 'PyTorch', img: DEVICON + 'pytorch/pytorch-original.svg' },
  { name: 'TensorFlow', img: DEVICON + 'tensorflow/tensorflow-original.svg' },
  { name: 'Scikit-learn', img: DEVICON + 'scikitlearn/scikitlearn-original.svg' },
  { name: 'Hugging Face', img: SIMPLE + 'huggingface' },
  { name: 'LangChain', img: SIMPLE + 'langchain/ffffff' },
  { name: 'FastAPI', img: DEVICON + 'fastapi/fastapi-original.svg' },
  { name: 'Airflow', img: DEVICON + 'apacheairflow/apacheairflow-original.svg' },
  { name: 'Spark', img: DEVICON + 'apachespark/apachespark-original.svg' },
  { name: 'Kafka', img: DEVICON + 'apachekafka/apachekafka-original.svg', invert: true },
  { name: 'Databricks', img: SIMPLE + 'databricks' },
  { name: 'MLflow', img: SIMPLE + 'mlflow' },
  { name: 'Docker', img: DEVICON + 'docker/docker-original.svg' },
  { name: 'PostgreSQL', img: DEVICON + 'postgresql/postgresql-original.svg' },
  { name: 'MongoDB', img: DEVICON + 'mongodb/mongodb-original.svg' },
  { name: 'Azure', img: DEVICON + 'azure/azure-original.svg' },
  { name: 'React', img: DEVICON + 'react/react-original.svg' },
  { name: 'Flutter', img: DEVICON + 'flutter/flutter-original.svg' },
  { name: 'Git', img: DEVICON + 'git/git-original.svg' }
];

/* ---------- Projects (newest first) ----------
   cats: genai | data | ml | apps
   image: optional screenshot; otherwise a generated cover uses `icon` + `hue`. */
window.PROJECTS = [
  {
    title: 'AI Power BI Agent',
    year: 2026, isNew: true, status: 'In progress',
    cats: ['genai', 'data'],
    icon: 'fa-solid fa-chart-pie', hue: 45,
    short: 'An AI data-analyst agent that goes from a plain-English request and a dataset to a validated Power BI semantic model, DAX measures and report.',
    points: [
      'Loads CSV, Excel, Parquet or SQL sources and runs profiling, data-quality checks, KPI discovery, insights and charts automatically.',
      'Designs a <b>star schema</b> (facts, dimensions, date table, hierarchies) and validates it before anything is sent to Power BI.',
      'Planner + orchestrator with a <b>safety gate</b>: publishing only happens after validation and explicit confirmation.',
      'Built on <b>PBIP / TMDL + Git + the Power BI Modeling MCP</b>, with a typed CLI (ruff, mypy --strict, pytest).'
    ],
    tags: ['Python', 'AI Agents', 'MCP', 'Power BI', 'TMDL', 'DAX'],
    links: { github: GH + 'Power--BI-Agent' }
  },
  {
    title: 'ShopVite — RAG Customer Support',
    year: 2026, isNew: true,
    cats: ['genai'],
    icon: 'fa-solid fa-headset', hue: 200,
    short: 'A lightweight RAG API that answers customer questions from your own product docs — every answer grounded in retrieved sources.',
    points: [
      'Indexing pipeline: document chunking with overlapping windows, <b>all-MiniLM-L6-v2</b> embeddings, persisted <b>FAISS</b> index.',
      'Query pipeline retrieves the most relevant chunks and generates grounded answers to reduce hallucinations.',
      'Served with <b>FastAPI</b> (interactive OpenAPI docs) and deployed on <b>Hugging Face Spaces</b>.'
    ],
    tags: ['RAG', 'FAISS', 'Sentence-Transformers', 'FastAPI', 'Hugging Face'],
    links: {
      github: GH + 'ShopVite',
      demo: 'https://huggingface.co/spaces/MISSAOUI/ShopVite',
      docs: 'https://missaoui-shopvite-fastapi.hf.space/docs'
    }
  },
  {
    title: 'e-Wallet — Expense Tracker',
    year: 2026, isNew: true,
    cats: ['apps'],
    icon: 'fa-solid fa-wallet', hue: 150,
    short: 'A local-first personal finance app built with Flutter. No account, no server — every transaction lives in on-device SQLite.',
    points: [
      'Dashboard, budgets (overall + per category), analytics charts and locally computed spending insights.',
      'Multiple wallets with transfers, recurring transactions, quick-add presets and receipt photos.',
      'Money stored as <b>integer minor units</b> for exact maths; business logic is unit-tested and UI-independent.',
      'Riverpod state management, go_router navigation, hand-written SQL migrations.'
    ],
    tags: ['Flutter', 'Dart', 'Riverpod', 'SQLite'],
    links: { github: GH + 'e-wallet' }
  },
  {
    title: 'OCR Chatbot — Image to PDF Receipt',
    year: 2025,
    cats: ['genai', 'ml'],
    icon: 'fa-solid fa-receipt', hue: 280,
    short: 'Upload a photo, extract its text with Gemini OCR and download a generated PDF receipt — through a chat interface.',
    points: [
      'Backend in <b>FastAPI</b> calling <b>Google Gemini</b> for OCR and <b>ReportLab</b> for PDF generation.',
      'Dockerized and hosted on Hugging Face Spaces; static chat frontend deployed on Netlify.'
    ],
    tags: ['Gemini', 'OCR', 'FastAPI', 'ReportLab', 'Docker'],
    links: {
      github: GH + 'Chatbot-OCR',
      demo: 'https://ocr-chatbot.netlify.app/',
      docs: 'https://missaoui-ocr-fastapi.hf.space/docs'
    }
  },
  {
    title: 'HealthCare AI Platform',
    year: 2025,
    cats: ['genai', 'data'],
    image: 'img/aihealthcheck.jpg',
    short: 'A smart healthcare platform that turns patient symptoms into AI-generated diagnostic insights and medical reports.',
    points: [
      'ETL pipeline scraping and structuring <b>1,350+ disease profiles</b> into MongoDB.',
      'Multimodal <b>RAG</b> over a FAISS vector store with LangChain and tuned prompts.',
      'FastAPI backend with a React front end.'
    ],
    tags: ['LLM', 'RAG', 'LangChain', 'FAISS', 'MongoDB', 'FastAPI'],
    links: { github: GH + 'HealthCare-AI-Platform' }
  },
  {
    title: 'AI-Powered Recruiting Assistant',
    year: 2025,
    cats: ['genai', 'data'],
    image: 'img/assistant.jpg',
    short: 'An AI agent that ingests CVs from email, matches candidates to job offers, answers recruiter questions and emails daily BI reports.',
    points: [
      'Automated résumé ingestion from email via <b>IMAP</b> into <b>Azure Blob Storage</b>.',
      'Text extraction with <b>Mistral OCR</b>, converted into structured JSON.',
      'Mistral-based <b>AI agent</b> for candidate–job matching and recruiter Q&amp;A; daily Power BI reports emailed to HR.',
      'Whole pipeline orchestrated with <b>Apache Airflow</b> and containerized with Docker.'
    ],
    tags: ['Mistral', 'AI Agents', 'LangGraph', 'Airflow', 'Azure', 'Power BI', 'Docker'],
    links: { github: GH + 'Job-Recommandation-Platform' }
  },
  {
    title: 'Sentiment Analysis',
    year: 2025,
    cats: ['ml'],
    icon: 'fa-solid fa-face-smile-beam', hue: 330,
    short: 'A reproducible text-classification pipeline: preprocessing, feature extraction, model training, evaluation and inference.',
    points: [
      'Cleaning, tokenization and TF-IDF / embedding feature builders.',
      'Baseline and neural classifiers evaluated with accuracy, precision, recall, F1 and confusion matrices.',
      'CLI scripts for training, evaluation and batch inference.'
    ],
    tags: ['NLP', 'Scikit-learn', 'TF-IDF', 'Python'],
    links: { github: GH + 'Sentiment-Analysis' }
  },
  {
    title: 'MLOps: Loan Approval Pipeline',
    year: 2024,
    cats: ['data'],
    image: 'img/mlops.png',
    short: 'End-to-end MLOps pipeline for loan-approval classification, automating training, tracking, deployment and monitoring.',
    points: [
      'Experiment tracking and model registry with <b>MLflow</b>.',
      'Model served through <b>FastAPI</b>, containerized with Docker and deployed on Kubernetes.'
    ],
    tags: ['MLflow', 'FastAPI', 'Docker', 'Kubernetes', 'Scikit-learn'],
    links: { github: GH + 'Mlops' }
  },
  {
    title: 'YouTube Video ChatBot',
    year: 2024,
    cats: ['genai'],
    image: 'img/youtube.jpg',
    short: 'Chat with any YouTube video: it is transcribed, embedded and made queryable through a conversational agent.',
    points: [
      'Automatic transcription with the <b>Whisper</b> API.',
      'Embeddings stored in <b>ChromaDB</b> for semantic retrieval.',
      'Cohere LLM + LangChain for contextual answers; FastAPI app deployed on Hugging Face Spaces.'
    ],
    tags: ['Whisper', 'RAG', 'LangChain', 'ChromaDB', 'FastAPI'],
    links: { github: GH + 'Youtube-ChatBot' }
  },
  {
    title: 'AgriCareAI',
    year: 2024,
    cats: ['ml', 'apps'],
    image: 'img/agricareai.jpg',
    short: 'A mobile assistant for farmers: detects plant diseases from photos, shows weather insights and answers questions through a chatbot.',
    points: [
      'Plant-disease detection with a <b>YOLO</b> deep-learning model.',
      'Weather insights stored in Azure DB and visualized in Power BI.',
      'LLaMA-powered chatbot to guide farmers.'
    ],
    tags: ['YOLO', 'LLaMA', 'Azure', 'Power BI'],
    links: { github: GH + 'AgriCareAi' }
  },
  {
    title: 'Facial Emotion Recognition',
    year: 2024,
    cats: ['ml'],
    image: 'img/face.jpg',
    short: 'A web app that detects faces and classifies emotions in images and video with a CNN.',
    points: [
      'Face detection with OpenCV and a custom <b>CNN</b> trained in TensorFlow.',
      'Deployed on Streamlit Cloud.'
    ],
    tags: ['CNN', 'TensorFlow', 'OpenCV', 'Streamlit'],
    links: {
      github: GH + 'Facial-emotion-Recognition',
      demo: 'https://facial-emotion-recognition-system.streamlit.app/'
    }
  },
  {
    title: 'Job Offers Scraping',
    year: 2024,
    cats: ['data'],
    icon: 'fa-solid fa-spider', hue: 20,
    short: 'Scrapers collecting job offers from Indeed, SimplyHired, JobTeaser and Welcome to the Jungle into clean datasets.',
    points: [
      'One notebook per source: fetch, parse, normalize (title, company, location, date, description, URL) and export to CSV/JSON.',
      'Built as the data foundation for a job-recommendation system and labour-market analysis.'
    ],
    tags: ['Web Scraping', 'BeautifulSoup', 'Selenium', 'pandas'],
    links: { github: GH + 'Job-Offers-Scraping' }
  }
];
