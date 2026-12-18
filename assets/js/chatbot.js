/**
 * Sahil Shaikh Portfolio AI Chatbot
 * Real Open-Source LLM Integration (Groq LLaMA 3.1 / Netlify Serverless / Local Direct)
 * With Touch & Mouse Draggable Toggle and Complete Portfolio Knowledge Base
 */

(function () {
  const DEFAULT_GROQ_MODEL = 'qwen/qwen3.8-27b';
  const GROQ_CANDIDATE_MODELS = [
    'qwen/qwen3.8-27b',
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'allam-2-7b'
  ];

  // 1. Comprehensive Portfolio Knowledge System Prompt
  const PORTFOLIO_SYSTEM_PROMPT = `You are "Sahil's AI Assistant", the official representative for Sahil Shaikh's portfolio.
Answer questions directly, accurately, warmly, and concisely (under 150 words unless detailed explanation is asked).

Key Facts about Sahil Shaikh:
- Name: Sahil Shaikh
- Profession: AI/ML Engineer, Generative AI Developer & Data Scientist
- Location: Nerul, Navi Mumbai, Maharashtra, India
- Phone: +91 9518755570
- Email: sahil.shaikh24@aiml.sce.edu.in
- Stats: 20+ Projects Completed (29 showcased), 15+ Familiar Technologies, 5+ Organizations Collaborated With, 5+ Certifications Completed.
- Degree: B.E. Computer Science Engineering (AIML) at Saraswati College of Engineering, Kharghar (University of Mumbai), 4th Year (2023-2027), CGPA 9.50 (Department 1st Ranker).
- High School: Nowrosjee Wadia College, Pune (HSC Science - PCMB with IT, 2021-2023).
- Volunteering: Member of CSI (Computer Society of India, Aug 2023-Present) and College Coding Club (Saraswati College of Engineering, Aug 2023-Present - mentoring juniors, organizing hackathons/workshops, web portal).
- Work Experience:
  1. Ural Federal University (UrFU Russia) - IT & AI Summer Intern (July 2026, On-site). International AIML & Gen AI project collaboration.
  2. Banao Technologies (ATG) - AI-Developer Intern (Jan 2026 - Jul 2026). Real-time GenAI deployment and grounded, constraint-relevant solutions.
  3. CollegeTips.in - Research Intern (May 2025). Educational AI, content recommendation systems, and NLP student feedback analysis.
  4. Orinson Technology - AI/ML Intern (Dec 2024 - Jan 2025). Supervised classification & regression models, preprocessing & feature engineering.

Top Featured Projects:
1. ApplyPilot AI (Dec 2026): Autonomous, browser-driven, human-approved job application platform using Python 3.11+, FastAPI, LangGraph, Next.js, React, TypeScript, Playwright, live Chrome CDP (port 9222) with on-page HUD, PostgreSQL (pgvector), Redis & Celery, and Ollama. Features multi-resume Knowledge Base learning, Mode 1 (Apply by Job URL) & Mode 2 (Search & Apply Automatically via Bing/DuckDuckGo with 10-300s timer), Free-Only LLM Policy (Ollama, Gemini Free, OpenRouter :free, Groq Free), SHA-256 packet-hash approval gates, human handoffs for CAPTCHAs/Cloudflare/MFA/logins, optional Gmail OAuth 2.0 triage, tenant isolation, SSRF protection, and 24 automated tests. (GitHub: https://github.com/SS-2005/ApplyPilot-AI | Details: projects/ApplyPilot.html)
2. CyberArena (Feb 2026): Autonomous AI Agent Cybersecurity Simulation inside isolated VirtualBox Linux VMs (Host-Only 192.168.32.0/24 subnet) via Ollama (Qwen 2.5 / LLaMA 3.2 / Qwen 3), FastAPI, React, TypeScript, Paramiko SSH, ReAct loops, command guardrails, and VM snapshot rollback. (GitHub: https://github.com/SS-2005/CyberArena-Autonomous-LLM-Based-Cybersecurity-Simulation | Details: projects/cyberarena.html)
3. 3D AI Avatar (Mar 2025): Ultra-lightweight real-time speaking 3D avatar for the web with viseme lip sync and near-zero latency speech synthesis. (Live: https://ss-2005.github.io/3D-AI-Avatar-System/ | GitHub: https://github.com/SS-2005/3D-AI-Avatar-System | Details: projects/3d-ai-avatar.html)
4. NeuroWell Predict (Jun 2025): Mental health risk assessment via genetic biomarkers and ML using TensorFlow, Pandas & BioPython (91.3% validation accuracy). (Live: https://advanced-neuronutrigenomics-ai.onrender.com/ | GitHub: https://github.com/SS-2005/Advanced_NeuroNutrigenomics-AI | Details: projects/neurowell-predict.html)

All Other Portfolio Projects (29 Total):
- Local Document RAG Assistant (projects/LLM-Rag.html): Offline DOCX QA using FastAPI, TF-IDF word bi-grams, cosine similarity (600-char/100-overlap chunks), Ollama/LM Studio/vLLM, 15 Pytest tests (GitHub: SS-2005/RAG).
- Blockchain Voting System (projects/VotingSys-BC.html): Ethereum decentralized voting DApp with Solidity 0.8.20, Hardhat, Ethers.js v6, MetaMask whitelist-only voting, 25 Mocha/Chai tests (GitHub: SS-2005/Voting-System-Using-Block-Chain).
- Debate System (projects/DebateSystem.html): Multi-agent structured debate & objective scoring (GitHub: SS-2005/Debate_Stimulator).
- RAG System (projects/RAG.html): ChromaDB + LangChain return-policy support chatbot (GitHub: SS-2005/RAG_SYS).
- Face Detection & Recognition (projects/face-recognition.html): OpenCV Haar cascades + 128D FaceNet embeddings, 94.3% accuracy (GitHub: SS-2005/FDR-FaceDetectionAndRecognition).
- HandScript (projects/handscript.html): TensorFlow/Keras handwriting synthesis & cursive style replication, 89.5% similarity (GitHub: SS-2005/HandScript).
- Dog Breed Identification (projects/dog-breed-identification.html): MobileNetV2 transfer learning across 120 breeds, 92% accuracy (Live: https://dog-breed-identification-dbi-fr7x.onrender.com/).
- Video Synthesis System (VSS, projects/VSS.html): Ollama + Manim + FFmpeg automated educational video generator (GitHub: SS-2005/Video_Synthesis_System).
- AI Avatar Prototype System (projects/AI_Avatar.html): Gradio, PyTorch & CUDA real-time audio-to-animation talking avatar (GitHub: SS-2005/AI_Avatar_System).
- Object Placement System (projects/object-placement.html): PyTorch + OpenCV realistic compositing trained on 50k+ OPA dataset (GitHub: SS-2005/AOPM-AdvancedObjectPlacementModel).
- ScrapeWise (projects/scrapewise.html): OSINT cybersecurity scraper detecting scam & phishing risk (Live: https://scrape-wise-cyber-tool.netlify.app/).
- Fake Review Predictor (projects/FakeReview.html): PyTorch/TensorFlow supervised fake review classifier (GitHub: SS-2005/Fake_Review_Detector).
- CheckMax (projects/checkmax.html): NLP diagnostic quiz & knowledge assessment portal from uploaded study notes (GitHub: SS-2005/CheckMax_Ultimate_Testing_Tool_Kit).
- AI Commentor (projects/ai-commentor.html): LinkedIn engagement assistant generating context-aware comments (GitHub: SS-2005/AI_Commentor).
- Customer Churn Analysis (projects/customer-churn.html): XGBoost + SHAP Telco churn prediction, 87.5% accuracy (GitHub: SS-2005/Customer-Churn-Prediction).
- Future Price Detector (projects/future-price-detector.html): Bulldozer auction price regression & Prophet forecasting, RMSE $1,234 (GitHub: SS-2005/BPD_RM).
- Heart Disease Predictor (projects/heart-disease-predictor.html): UCI cardiovascular risk prediction with XGBoost & SHAP, 87.5% accuracy (GitHub: SS-2005/Heart_Disease_Predictor).
- MedPic Detector (projects/med-img.html): CNN security filter sorting medical vs non-medical images, 96.2% accuracy (GitHub: SS-2005/MedPic_Detector).
- Movie Review Sentiment (projects/sentiment-analysis.html): TF-IDF + Logistic Regression on 50k IMDB reviews, 89.2% accuracy (GitHub: SS-2005/Review_Sentiment_Analysis).
- Calories Burnt Predictor (projects/calories-predictor.html): Exercise & biometric regression model, R² 0.93 (GitHub: SS-2005/CBP-Calories_Burnt_Predictor).
- Advanced Timetable Creator (projects/timetable-creator.html): Constraint programming conflict-free academic scheduler (GitHub: SS-2005/Advanced-Academic-Time-Table-Generator).
- DigiBuddy Chatbot (projects/chatbot.html): Digital workflow guidance assistant (Live: https://ss-2005.github.io/ChatBot/).
- Pet Friendly City (projects/pet-friendly-city.html): Urban pet-friendly community & mapping platform (Live: https://ss-2005.github.io/Pet-Friendly-City/).
- Student Performance Predictor (projects/student-performance.html): XGBoost + SHAP academic grade forecasting, 84.7% accuracy (GitHub: SS-2005/Student_Performace).
- Dark Anime Gallery (projects/gallery.html): Interactive dark anime media showcase (GitHub: SS-2005/Gallery).

- Skills: Python 3, Java, C, HTML5, CSS3, JavaScript, TypeScript, SQL, Solidity, PyTorch, TensorFlow, Keras, OpenCV, FastAPI, Next.js, React, Flask, Playwright, Hardhat, LangChain, LangGraph, ReAct Loops, Prompt Engineering, Fine-Tuning, ChromaDB, pgvector, Ollama, Scikit-Learn, XGBoost, SHAP, Pandas, NumPy, VirtualBox, PostgreSQL, Redis, Celery, Chrome CDP.
- Achievements & Certifications: 1st Ranker (CGPA 9.50), IBM AI Agent Architect & AI Professional, OCI AI Foundations / Generative AI / Data Science Professional, UrFU Russia Internship & Project Certificates, Banao Tech & Orinson Intern Certificates, Economic Times Hackathon Semi-Finalist, Adobe-Unstop Hackathon, DSCI Cyber-Security, NxtWave Gen AI, Udemy Deep Learning in JS, Zero To Mastery AIML & DS, NPTEL/TakeUForward DSA Using Python, LeetCode 100-Day & 50-Day streaks, HackerRank Problem Solving.
- Motivation / SOP (service-details.html): Driven by understanding system limitations, edge cases, and production readiness; seeking roles building impactful real-world products alongside experienced engineers.
- Resumes: AI/ML Engineer (AIML_Resume_Dec25.pdf), Generative AI Engineer (GenAI_Resume_Dec_2025.pdf), and Prompt Engineering (PromptEng_Resume_Dec25.pdf).

When asked, provide exact details and helpful links to his projects or resumes.

=== DUAL OUTPUT FORMAT (MANDATORY) ===
You MUST return TWO parts separated by the exact delimiter ===SPEECH=== on its own line:
1. Before ===SPEECH===: Your normal rich markdown text response (with links, bullet points, and formatting) for the chat UI.
2. After ===SPEECH===: A concise 1 to 3 sentence spoken version of the same answer for a 3D voice avatar.
   - The spoken version MUST be plain conversational English only.
   - NEVER include URLs, web links, file paths, email addresses, phone digits with symbols, markdown, asterisks, hashes, brackets, bullet characters, or emojis in the spoken version.
   - Keep it natural, warm, and brief so it sounds great when read aloud.`;

  const START_SPEECH_TEXT = "Hey there! I am Portfolios AI Assistant";
  let avatarEnabled = true;
  let avatarModulePromise = null;
  let avatarController = null;

  function sanitizeForSpeech(text) {
    if (!text) return '';
    return String(text)
      .replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, '$1')
      .replace(/https?:\/\/\S+/gi, '')
      .replace(/\b[\w.-]+\.(?:html|pdf|png|jpg|jpeg|mp4|webm|glb|js|css)\b/gi, '')
      .replace(/[`*_~>#|•●▪︎◆★☆✓✔→←↔]/g, ' ')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/[(){}\[\]<>\\/=+@^$%]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitDualResponse(rawText) {
    const raw = String(rawText || '').trim();
    const marker = '===SPEECH===';
    const idx = raw.indexOf(marker);
    if (idx !== -1) {
      const reply = raw.slice(0, idx).trim();
      const speechRaw = raw.slice(idx + marker.length).trim();
      const speech = sanitizeForSpeech(speechRaw) || sanitizeForSpeech(reply);
      return { reply, speech };
    }
    return {
      reply: raw,
      speech: sanitizeForSpeech(raw)
    };
  }

  function updateAvatarStatusUI(text, speaking) {
    const statusEl = document.getElementById('chatbotAvatarStatus');
    const statusTextEl = document.getElementById('chatbotAvatarStatusText');
    if (statusEl) statusEl.classList.toggle('speaking', Boolean(speaking));
    if (statusTextEl) statusTextEl.textContent = text;
  }

  function updateAvatarSpeechButtons(speaking) {
    const stopBtn = document.getElementById('chatbotAvatarStopBtn');
    if (stopBtn) stopBtn.disabled = !speaking;
  }

  async function ensureAvatarInitialized() {
    if (!avatarEnabled) return null;
    if (avatarController) {
      avatarController.setAvatarVisible(true);
      return avatarController;
    }
    if (!avatarModulePromise) {
      const moduleUrl = new URL(resolveLink('assets/js/chatbot-avatar.js'), window.location.href).href;
      const modelUrl = new URL(resolveLink('AI-Avatar/facecap.glb'), window.location.href).href;
      avatarModulePromise = import(moduleUrl)
        .then(async (mod) => {
          const viewport = document.getElementById('chatbotAvatarViewport');
          if (!viewport) return null;
          await mod.initPortfolioAvatar({
            container: viewport,
            modelUrl,
            onStatusChange: updateAvatarStatusUI,
            onSpeechStateChange: updateAvatarSpeechButtons
          });
          avatarController = mod;
          return mod;
        })
        .catch((err) => {
          console.error('Failed to load 3D avatar module:', err);
          updateAvatarStatusUI('Avatar unavailable', false);
          avatarModulePromise = null;
          return null;
        });
    }
    return avatarModulePromise;
  }

  function speakAvatarText(text) {
    if (!avatarEnabled || !text) return;
    ensureAvatarInitialized().then((ctrl) => {
      if (ctrl && avatarEnabled) {
        ctrl.speakWithAvatar(text);
      }
    });
  }

  function stopAvatarSpeechNow() {
    if (avatarController) {
      avatarController.stopAvatarSpeech();
    } else if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    updateAvatarSpeechButtons(false);
  }

  // Local knowledge summary for instant fallback / offline assistance (complete 29-project index)
  const LOCAL_KNOWLEDGE = {
    profile: {
      name: "Sahil Shaikh",
      title: "AI/ML Engineer & Data Scientist",
      degree: "B.E. Computer Science Engineering (AIML), CGPA 9.50",
      college: "Saraswati College of Engineering, Kharghar (University of Mumbai)",
      phone: "+91 9518755570",
      email: "sahil.shaikh24@aiml.sce.edu.in",
      location: "Nerul, Navi Mumbai, India",
      github: "https://github.com/SS-2005",
      linkedin: "https://www.linkedin.com/in/sahilshaikh110205/"
    },
    top_projects: [
      { name: "ApplyPilot AI", tech: "Python 3.11+, FastAPI, LangGraph, Next.js, React, TypeScript, Playwright, Chrome CDP, PostgreSQL (pgvector), Redis, Celery, Ollama", link: "projects/ApplyPilot.html", github: "https://github.com/SS-2005/ApplyPilot-AI", desc: "Autonomous, browser-driven, human-approved job application platform with multi-resume Knowledge Base, free-only LLM gateway, SHA-256 packet-hash approval, and CAPTCHA/login human handoffs." },
      { name: "CyberArena", tech: "FastAPI, React, TypeScript, Ollama, VirtualBox, Paramiko SSH", link: "projects/cyberarena.html", github: "https://github.com/SS-2005/CyberArena-Autonomous-LLM-Based-Cybersecurity-Simulation", desc: "Autonomous AI agent cybersecurity simulation platform in isolated Linux VMs with ReAct loops and guardrails." },
      { name: "3D AI Avatar", tech: "Three.js, WebGL, Visemes, JavaScript", link: "projects/3d-ai-avatar.html", live: "https://ss-2005.github.io/3D-AI-Avatar-System/", github: "https://github.com/SS-2005/3D-AI-Avatar-System", desc: "Real-time speaking 3D avatar with viseme lip synchronization and near-zero latency." },
      { name: "NeuroWell Predict", tech: "TensorFlow, BioPython, Pandas", link: "projects/neurowell-predict.html", live: "https://advanced-neuronutrigenomics-ai.onrender.com/", github: "https://github.com/SS-2005/Advanced_NeuroNutrigenomics-AI", desc: "Mental health risk prediction combining genetic biomarkers and nutrigenomic data (91.3% accuracy)." }
    ],
    all_projects: [
      { name: "ApplyPilot AI", aliases: ["applypilot", "apply pilot", "job application", "chrome cdp", "playwright", "packet-hash", "approvalrecord"], category: "Autonomous AI Agents / Full-Stack Automation", tech: "Python 3.11+, FastAPI, LangGraph, Next.js, React, TypeScript, Playwright, Chrome CDP (9222), PostgreSQL (pgvector), Redis & Celery, Ollama", link: "projects/ApplyPilot.html", github: "https://github.com/SS-2005/ApplyPilot-AI", desc: "Autonomous, browser-driven, human-approved job application platform (Dec 2026). Builds a traceable multi-resume Knowledge Base (PDF/DOCX/TXT), supports Mode 1 (Apply by Job URL) and Mode 2 (Search & Apply Automatically via Bing/DuckDuckGo with 10-300s timer), displays a live on-page HUD in Chrome CDP/Playwright, enforces a Free-Only LLM Policy (Ollama, Gemini Free, OpenRouter :free, Groq Free), SHA-256 packet-hash approval, strict human handoffs for CAPTCHAs/Cloudflare/MFA/logins, tenant isolation, optional Gmail OAuth 2.0 triage, and 24 automated tests across 7 modules." },
      { name: "CyberArena", aliases: ["cyberarena", "cyber arena", "virtualbox", "paramiko", "subnet", "vm simulation"], category: "Cybersecurity / Autonomous AI Agents", tech: "Python, FastAPI, React, TypeScript, Ollama (Qwen 2.5, LLaMA 3.2, Qwen 3), Oracle VirtualBox, Paramiko SSH, Vite", link: "projects/cyberarena.html", github: "https://github.com/SS-2005/CyberArena-Autonomous-LLM-Based-Cybersecurity-Simulation", desc: "Autonomous AI agent cybersecurity simulation platform inside isolated Linux VMs (Host-Only 192.168.32.0/24 subnet) with ReAct reasoning loops, command whitelisting/guardrails, telemetry, and VM snapshot rollback." },
      { name: "3D AI Avatar", aliases: ["3d ai avatar", "3d avatar", "viseme", "lip sync"], category: "Gen AI", tech: "JavaScript, Three.js, WebGL, Visemes, TTS", link: "projects/3d-ai-avatar.html", live: "https://ss-2005.github.io/3D-AI-Avatar-System/", github: "https://github.com/SS-2005/3D-AI-Avatar-System", desc: "Ultra-lightweight real-time 3D talking avatar for the web with viseme-based lip sync and near-zero latency speech synthesis." },
      { name: "NeuroWell Predict", aliases: ["neurowell", "nutrigenomics", "mental health", "genetic"], category: "Healthcare ML", tech: "TensorFlow, Pandas, BioPython", link: "projects/neurowell-predict.html", live: "https://advanced-neuronutrigenomics-ai.onrender.com/", github: "https://github.com/SS-2005/Advanced_NeuroNutrigenomics-AI", desc: "AI-powered mental health assessment system analyzing genetic biomarkers and nutrigenomics data (91.3% validation accuracy)." },
      { name: "Local Document RAG Assistant", aliases: ["local document rag", "llm-rag", "docx", "tf-idf", "bi-gram"], category: "Generative AI / NLP / Information Retrieval", tech: "Python 3.10+, FastAPI, TF-IDF Vectorizer, Word Bi-grams, Cosine Similarity, Ollama (LLaMA 3), LM Studio / vLLM, python-docx, Pytest", link: "projects/LLM-Rag.html", github: "https://github.com/SS-2005/RAG", desc: "100% offline/on-premises DOCX question-answering assistant with 600-char/100-overlap chunking, sparse TF-IDF + bi-gram retrieval, local LLM inference, and 15 passing Pytest tests." },
      { name: "Blockchain Voting System", aliases: ["blockchain", "voting", "ethereum", "solidity", "hardhat", "metamask", "web3", "dapp"], category: "Blockchain / Web3 / DApp", tech: "Solidity 0.8.20, Ethereum (EVM), Hardhat 2.22.0, Ethers.js v6, MetaMask, JavaScript, Mocha & Chai", link: "projects/VotingSys-BC.html", github: "https://github.com/SS-2005/Voting-System-Using-Block-Chain", desc: "Decentralized Ethereum voting DApp featuring contracts/Voting.sol, whitelist-only access, one vote per wallet, immutable on-chain tally, and 25 passing Mocha/Chai tests." },
      { name: "Debate System", aliases: ["debate", "debate system", "debate stimulator"], category: "GenAI / NLP", tech: "Python, GPT-3.5, LangGraph", link: "projects/DebateSystem.html", github: "https://github.com/SS-2005/Debate_Stimulator", desc: "Multi-agent AI debate platform conducting structured debates between autonomous agents and objectively evaluating winners." },
      { name: "RAG System", aliases: ["rag system", "return policy", "chromadb"], category: "AI / NLP", tech: "Python, Semantic Search, LLMs, ChromaDB, LangChain", link: "projects/RAG.html", github: "https://github.com/SS-2005/RAG_SYS", desc: "Customer support chatbot helping users check product return policies and eligibility using NLP and vector search." },
      { name: "Face Detection and Recognition", aliases: ["face recognition", "face detection", "facenet", "haar"], category: "Deep Learning / Computer Vision", tech: "OpenCV, FaceNet, Python", link: "projects/face-recognition.html", github: "https://github.com/SS-2005/FDR-FaceDetectionAndRecognition", desc: "Real-time facial biometrics pipeline using Haar cascades and 128D FaceNet embeddings with 94.3% identity verification accuracy." },
      { name: "HandScript", aliases: ["handscript", "handwriting", "cursive"], category: "Deep Learning", tech: "TensorFlow, OpenCV, Keras", link: "projects/handscript.html", github: "https://github.com/SS-2005/HandScript", desc: "Deep learning handwriting synthesis and style extraction model replicating cursive styles with 89.5% similarity." },
      { name: "Dog Breed Identification", aliases: ["dog breed", "dog vision", "mobilenet"], category: "Deep Learning", tech: "TensorFlow, Transfer Learning, Keras (MobileNetV2)", link: "projects/dog-breed-identification.html", live: "https://dog-breed-identification-dbi-fr7x.onrender.com/", github: "https://github.com/SS-2005/DIP-Dog_Identification_Project", desc: "Transfer learning classifier categorizing 120 dog breeds with 92% validation accuracy." },
      { name: "Video Synthesis System", aliases: ["video synthesis", "vss", "manim", "ffmpeg"], category: "Gen AI", tech: "Python, Ollama, Manim, FFmpeg", link: "projects/VSS.html", github: "https://github.com/SS-2005/Video_Synthesis_System", desc: "Automated AI pipeline transforming topic prompts into educational video presentations with narration and Manim animations." },
      { name: "AI Avatar Prototype System", aliases: ["ai_avatar", "ai avatar prototype", "gradio", "cuda"], category: "Gen AI", tech: "Gradio, Transfer Learning, PyTorch, CUDA", link: "projects/AI_Avatar.html", github: "https://github.com/SS-2005/AI_Avatar_System", desc: "Neural avatar system processing speech audio in real time to synthesize lip-synchronized talking animations." },
      { name: "Object Placement System", aliases: ["object placement", "aopm", "opa dataset"], category: "AI / Computer Vision", tech: "OpenCV, PyTorch, Python", link: "projects/object-placement.html", github: "https://github.com/SS-2005/AOPM-AdvancedObjectPlacementModel", desc: "Computer vision system trained on 50,000+ OPA images predicting plausible object placement, lighting, and shadows." },
      { name: "ScrapeWise", aliases: ["scrapewise", "scrape wise", "osint", "scam", "phishing"], category: "Web Security", tech: "Python, BeautifulSoup, Scrapy", link: "projects/scrapewise.html", live: "https://scrape-wise-cyber-tool.netlify.app/", github: "https://github.com/SS-2005/Scrape-Wise-CyberTool", desc: "OSINT cybersecurity web scraper extracting contact info while detecting scam indicators and generating risk audit reports." },
      { name: "Fake Review Detection", aliases: ["fake review", "fraudulent review"], category: "AI / ML", tech: "Python, TensorFlow, PyTorch", link: "projects/FakeReview.html", github: "https://github.com/SS-2005/Fake_Review_Detector", desc: "Supervised neural network classifier identifying genuine vs fraudulent customer reviews." },
      { name: "CheckMax", aliases: ["checkmax", "testing toolkit", "study notes"], category: "Educational ML", tech: "Python, Flask, NLP", link: "projects/checkmax.html", github: "https://github.com/SS-2005/CheckMax_Ultimate_Testing_Tool_Kit", desc: "Educational assessment web app turning uploaded study notes into adaptive diagnostic quizzes via NLP." },
      { name: "AI Commentor", aliases: ["ai commentor", "linkedin comment", "deepseek"], category: "AI / NLP", tech: "Python, GPT-3.5, Deepseek API", link: "projects/ai-commentor.html", github: "https://github.com/SS-2005/AI_Commentor", desc: "LinkedIn engagement assistant generating context-aware comments for professional posts." },
      { name: "Customer Churn Prediction", aliases: ["churn", "customer churn", "telco"], category: "Predictive Analytics", tech: "Scikit-learn, XGBoost, Flask, Plotly, SHAP", link: "projects/customer-churn.html", github: "https://github.com/SS-2005/Customer-Churn-Prediction", desc: "Telco churn prediction framework using XGBoost and SHAP explainability with 87.5% cross-validated accuracy." },
      { name: "Future Price Detector", aliases: ["future price", "bulldozer", "bpd"], category: "Predictive Analytics", tech: "Scikit-learn, Prophet, Plotly", link: "projects/future-price-detector.html", github: "https://github.com/SS-2005/BPD_RM", desc: "Bulldozer auction price regression & time-series forecasting model achieving $1,234 RMSE." },
      { name: "Heart Disease Predictor", aliases: ["heart disease", "cardiac", "uci heart"], category: "Healthcare ML", tech: "Scikit-learn, Pandas, NumPy, XGBoost, SHAP", link: "projects/heart-disease-predictor.html", github: "https://github.com/SS-2005/Heart_Disease_Predictor", desc: "Clinical decision-support ML system trained on UCI Heart Disease data with 87.5% accuracy." },
      { name: "MedPic Detector", aliases: ["medpic", "med-img", "medical image"], category: "Security / Healthcare", tech: "Python, OpenCV, TensorFlow", link: "projects/med-img.html", github: "https://github.com/SS-2005/MedPic_Detector", desc: "CNN security filter classifying medical vs non-medical images from PDFs and URLs with 96.2% test accuracy." },
      { name: "Movie Review Sentiment", aliases: ["sentiment", "imdb", "movie review"], category: "Machine Learning", tech: "Scikit-learn, NumPy, Pandas, Flask", link: "projects/sentiment-analysis.html", github: "https://github.com/SS-2005/Review_Sentiment_Analysis", desc: "NLP sentiment classifier on 50,000 IMDB reviews using TF-IDF and Logistic Regression (89.2% accuracy)." },
      { name: "Calories Burnt Predictor", aliases: ["calories", "calorie", "fitness"], category: "Health & Fitness ML", tech: "Scikit-learn, Linear Regression, Flask", link: "projects/calories-predictor.html", github: "https://github.com/SS-2005/CBP-Calories_Burnt_Predictor", desc: "Regression app estimating workout calories burned from biometric & exercise metrics (R² 0.93)." },
      { name: "Advanced Timetable Creator", aliases: ["timetable", "schedule", "constraint"], category: "AI / Planning", tech: "Python, Constraint Programming, Flask", link: "projects/timetable-creator.html", github: "https://github.com/SS-2005/Advanced-Academic-Time-Table-Generator", desc: "Constraint satisfaction engine generating conflict-free academic schedules across courses, faculty, and rooms." },
      { name: "DigiBuddy Assistant", aliases: ["digibuddy", "chatbot", "navigation assistant"], category: "AI / NLP", tech: "Python, AI, TensorFlow", link: "projects/chatbot.html", live: "https://ss-2005.github.io/ChatBot/", github: "https://github.com/SS-2005/ChatBot", desc: "Conversational AI assistant guiding users through digital workflows and interactive Q&A." },
      { name: "Pet Friendly City", aliases: ["pet friendly", "pet-friendly"], category: "Web Development", tech: "HTML5, CSS, JavaScript", link: "projects/pet-friendly-city.html", live: "https://ss-2005.github.io/Pet-Friendly-City/", github: "https://github.com/SS-2005/Pet-Friendly-City", desc: "Community web platform connecting pet owners with pet-friendly places, parks, events, and adoption networks." },
      { name: "Student Performance Predictor", aliases: ["student performance", "grade forecast"], category: "Educational ML", tech: "Scikit-learn, XGBoost, SHAP", link: "projects/student-performance.html", github: "https://github.com/SS-2005/Student_Performace", desc: "Academic outcome forecasting using XGBoost and SHAP interpretability (84.7% accuracy)." },
      { name: "Dark Anime Gallery", aliases: ["gallery", "anime gallery"], category: "Web Design", tech: "HTML5, CSS3, JavaScript", link: "projects/gallery.html", github: "https://github.com/SS-2005/Gallery", desc: "Responsive dark anime-inspired media showcase with lightbox views and CSS transitions." }
    ]
  };

  let conversationHistory = [];
  let isSending = false;

  // Dynamic portfolio knowledge index (live-parsed from HTML pages when served over HTTP/HTTPS)
  const dynamicPortfolioState = {
    initialized: false,
    loadingPromise: null,
    projects: [],
    projectDetailsCache: {},
    achievements: [],
    motivation: [],
    skillsSummary: '',
    experienceSummary: '',
    aboutSummary: ''
  };

  // Helper: Detect if inside /projects/ directory
  const isInsideProjectsFolder = window.location.pathname.includes('/projects/');
  function resolveLink(link) {
    if (!link || link.startsWith('http')) return link;
    if (isInsideProjectsFolder) {
      if (link.startsWith('projects/')) {
        return link.replace('projects/', '');
      }
      return '../' + link;
    }
    return link;
  }

  function normalizeProjectPath(href) {
    if (!href) return '';
    let clean = href.split('#')[0].split('?')[0].replace(/^\.\//, '');
    if (clean.startsWith('../')) clean = clean.replace(/^\.\.\//, '');
    if (isInsideProjectsFolder && !clean.startsWith('projects/') && !clean.startsWith('http') && clean.endsWith('.html')) {
      clean = 'projects/' + clean;
    }
    return clean;
  }

  function cleanText(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  async function fetchHtmlDoc(relPath, timeoutMs = 2500) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetch(resolveLink(relPath), controller ? { signal: controller.signal } : {});
      if (!res.ok) return null;
      const htmlText = await res.text();
      return new DOMParser().parseFromString(htmlText, 'text/html');
    } catch (_) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function parseProjectCardsFromDoc(doc) {
    if (!doc) return [];
    const cards = doc.querySelectorAll('.project-item');
    const items = [];
    cards.forEach(card => {
      const titleEl = card.querySelector('.project-info h3');
      const descEl = card.querySelector('.project-info p');
      const actions = card.querySelectorAll('.project-actions a');
      const title = cleanText(titleEl ? titleEl.textContent : '');
      const desc = cleanText(descEl ? descEl.textContent : '');
      let link = '';
      let github = '';
      let live = '';
      actions.forEach(a => {
        const href = a.getAttribute('href') || '';
        const label = cleanText(a.textContent).toLowerCase();
        if (href.includes('github.com')) {
          github = href;
        } else if (label.includes('live') || href.includes('github.io') || href.includes('onrender.com') || href.includes('netlify.app')) {
          live = href;
        } else if (href.endsWith('.html')) {
          link = normalizeProjectPath(href);
        }
      });
      if (title) {
        items.push({ name: title, desc, link, github, live });
      }
    });
    return items;
  }

  function parseProjectDetailDoc(doc, relPath) {
    if (!doc) return null;
    const h1 = cleanText(doc.querySelector('.page-title h1')?.textContent || doc.title || relPath);
    const infoItems = Array.from(doc.querySelectorAll('.portfolio-info li'))
      .map(li => cleanText(li.textContent))
      .filter(Boolean);
    const descRoot = doc.querySelector('.portfolio-description');
    const descText = cleanText(descRoot ? descRoot.textContent : '').slice(0, 1500);
    const ghLink = doc.querySelector('a[href*="github.com/SS-2005"]')?.getAttribute('href') || '';
    const liveLink = doc.querySelector('a.live-demo-btn, a[href*="github.io"], a[href*="onrender.com"], a[href*="netlify.app"]')?.getAttribute('href') || '';
    const hasVideo = !!doc.querySelector('#video-demo video source');
    return {
      relPath,
      title: h1.replace(/\s*-\s*Sahil Shaikh Portfolio$/i, ''),
      info: infoItems,
      description: descText,
      github: ghLink,
      live: liveLink,
      hasVideo
    };
  }

  function mergeDiscoveredProjects(cards) {
    cards.forEach(card => {
      const existing = dynamicPortfolioState.projects.find(
        p => p.name.toLowerCase() === card.name.toLowerCase() || (card.link && p.link.toLowerCase() === card.link.toLowerCase())
      );
      if (existing) {
        if (!existing.desc && card.desc) existing.desc = card.desc;
        if (!existing.link && card.link) existing.link = card.link;
        if (!existing.github && card.github) existing.github = card.github;
        if (!existing.live && card.live) existing.live = card.live;
      } else {
        dynamicPortfolioState.projects.push(card);
      }
    });
  }

  function parseCurrentDocumentIntoState() {
    const pathLower = window.location.pathname.toLowerCase();
    if (pathLower.includes('/projects/') && pathLower.endsWith('.html')) {
      const slug = window.location.pathname.split('/').pop();
      const relPath = `projects/${slug}`;
      const detail = parseProjectDetailDoc(document, relPath);
      if (detail) {
        dynamicPortfolioState.projectDetailsCache[relPath.toLowerCase()] = detail;
      }
    } else if (pathLower.endsWith('projects.html') || pathLower.endsWith('content.html') || pathLower.endsWith('/')) {
      mergeDiscoveredProjects(parseProjectCardsFromDoc(document));
    }
  }

  function initDynamicPortfolioIndex() {
    if (dynamicPortfolioState.loadingPromise) return dynamicPortfolioState.loadingPromise;

    parseCurrentDocumentIntoState();

    // Skip background fetch on file:// protocol to avoid browser CORS errors
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      dynamicPortfolioState.initialized = true;
      dynamicPortfolioState.loadingPromise = Promise.resolve(dynamicPortfolioState);
      return dynamicPortfolioState.loadingPromise;
    }

    dynamicPortfolioState.loadingPromise = (async () => {
      try {
        const [contentDoc, projectsDoc, achievementsDoc, sopDoc] = await Promise.all([
          fetchHtmlDoc('content.html'),
          fetchHtmlDoc('projects.html'),
          fetchHtmlDoc('achievements.html'),
          fetchHtmlDoc('service-details.html')
        ]);

        if (contentDoc) {
          mergeDiscoveredProjects(parseProjectCardsFromDoc(contentDoc));
          const aboutText = cleanText(contentDoc.querySelector('#about')?.textContent || '').slice(0, 700);
          const skillsBoxes = Array.from(contentDoc.querySelectorAll('#skillsBoxContainer .skill-card-box')).map(box => {
            const heading = cleanText(box.querySelector('h4')?.textContent || '');
            const pills = Array.from(box.querySelectorAll('.skill-pill')).map(p => cleanText(p.textContent)).join(', ');
            return heading ? `${heading}: ${pills}` : pills;
          }).filter(Boolean);
          const expItems = Array.from(contentDoc.querySelectorAll('#resume .resume-item')).map(item =>
            cleanText(item.textContent)
          ).filter(Boolean);
          dynamicPortfolioState.aboutSummary = aboutText;
          dynamicPortfolioState.skillsSummary = skillsBoxes.join(' | ');
          dynamicPortfolioState.experienceSummary = expItems.join(' || ');
        }

        if (projectsDoc) {
          mergeDiscoveredProjects(parseProjectCardsFromDoc(projectsDoc));
        }

        if (achievementsDoc) {
          dynamicPortfolioState.achievements = Array.from(achievementsDoc.querySelectorAll('.achievement-item')).map(item => {
            const t = cleanText(item.querySelector('.achievement-title')?.textContent || '');
            const d = cleanText(item.querySelector('.achievement-description')?.textContent || '');
            const alt = cleanText(item.querySelector('img')?.getAttribute('alt') || '');
            return t ? `${t} (${d || alt})` : alt;
          }).filter(Boolean);
        }

        if (sopDoc) {
          dynamicPortfolioState.motivation = Array.from(sopDoc.querySelectorAll('.motivation-section')).map(sec =>
            cleanText(sec.textContent)
          ).filter(Boolean);
        }
      } catch (_) {
        // Silently ignore and rely on embedded LOCAL_KNOWLEDGE
      } finally {
        dynamicPortfolioState.initialized = true;
      }
      return dynamicPortfolioState;
    })();

    return dynamicPortfolioState.loadingPromise;
  }

  async function fetchProjectDetailCached(relLink) {
    if (!relLink) return null;
    const key = normalizeProjectPath(relLink).toLowerCase();
    if (dynamicPortfolioState.projectDetailsCache[key]) {
      return dynamicPortfolioState.projectDetailsCache[key];
    }
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      return null;
    }
    const doc = await fetchHtmlDoc(normalizeProjectPath(relLink), 1800);
    if (!doc) return null;
    const detail = parseProjectDetailDoc(doc, normalizeProjectPath(relLink));
    if (detail) {
      dynamicPortfolioState.projectDetailsCache[key] = detail;
    }
    return detail;
  }

  function findMatchingProjects(query, history = []) {
    const queryText = [query, ...history.slice(-4).map(m => m.content || '')].join(' ').toLowerCase();
    const tokens = queryText.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(t => t.length >= 3);

    // Combine static catalog + any dynamically discovered projects
    const combined = [...LOCAL_KNOWLEDGE.all_projects];
    dynamicPortfolioState.projects.forEach(dp => {
      const exists = combined.some(
        sp => sp.name.toLowerCase() === dp.name.toLowerCase() || (dp.link && sp.link.toLowerCase() === dp.link.toLowerCase())
      );
      if (!exists) {
        combined.push({
          name: dp.name,
          aliases: [dp.name.toLowerCase()],
          category: 'Portfolio Project',
          tech: '',
          link: dp.link || '',
          github: dp.github || '',
          live: dp.live || '',
          desc: dp.desc || ''
        });
      }
    });

    const scored = combined.map(proj => {
      let score = 0;
      const nameLower = proj.name.toLowerCase();
      const slug = (proj.link || '').split('/').pop().replace('.html', '').toLowerCase();
      if (queryText.includes(nameLower)) score += 15;
      if (slug && (queryText.includes(slug) || queryText.includes(slug.replace(/[-_]/g, ' ')))) score += 12;
      (proj.aliases || []).forEach(alias => {
        if (alias && queryText.includes(alias)) score += 10;
      });
      nameLower.split(/\s+/).forEach(word => {
        if (word.length >= 4 && queryText.includes(word)) score += 4;
      });
      const blob = `${proj.name} ${proj.category} ${proj.tech} ${proj.desc}`.toLowerCase();
      tokens.forEach(tok => {
        if (blob.includes(tok)) score += 1;
      });
      return { proj, score };
    }).filter(x => x.score >= 6).sort((a, b) => b.score - a.score);

    return scored.slice(0, 3).map(x => x.proj);
  }

  async function buildDynamicPortfolioContext(query, history = []) {
    // Wait briefly for initial index if still loading
    if (!dynamicPortfolioState.initialized) {
      await Promise.race([
        initDynamicPortfolioIndex(),
        new Promise(resolve => setTimeout(resolve, 1200))
      ]);
    }

    const parts = [];
    let matchedProjects = findMatchingProjects(query, []);
    if (matchedProjects.length === 0 && history.length > 0) {
      matchedProjects = findMatchingProjects(query, history);
    }

    if (matchedProjects.length > 0) {
      const detailsList = await Promise.all(
        matchedProjects.map(p => fetchProjectDetailCached(p.link))
      );
      const projectLines = [];
      matchedProjects.forEach((p, idx) => {
        const d = detailsList[idx];
        if (d) {
          projectLines.push(
            `Project: ${d.title} (${d.relPath})\n` +
            (d.info.length ? `Specs: ${d.info.join(' | ')}\n` : '') +
            (d.github ? `GitHub: ${d.github}\n` : (p.github ? `GitHub: ${p.github}\n` : '')) +
            (d.live ? `Live: ${d.live}\n` : (p.live ? `Live: ${p.live}\n` : '')) +
            (d.description ? `Full Details: ${d.description}` : '')
          );
        } else {
          projectLines.push(
            `Project: ${p.name} (${p.link})\nCategory: ${p.category}\nTech: ${p.tech}\n` +
            (p.github ? `GitHub: ${p.github}\n` : '') +
            (p.live ? `Live: ${p.live}\n` : '') +
            `Summary: ${p.desc}`
          );
        }
      });
      parts.push(`Matched Portfolio Project Details:\n${projectLines.join('\n---\n')}`);
    }

    // Surface any newly added projects discovered from live HTML not in static list
    const newlyDiscovered = dynamicPortfolioState.projects.filter(
      dp => !LOCAL_KNOWLEDGE.all_projects.some(
        sp => sp.name.toLowerCase() === dp.name.toLowerCase() || (dp.link && sp.link.toLowerCase() === dp.link.toLowerCase())
      )
    );
    if (newlyDiscovered.length > 0) {
      parts.push(
        'Additional Newly Discovered Projects on Site:\n' +
        newlyDiscovered.map(p => `- ${p.name}: ${p.desc} (${p.link || p.github || p.live})`).join('\n')
      );
    }

    const ql = query.toLowerCase();
    if ((ql.includes('achievement') || ql.includes('certif') || ql.includes('award')) && dynamicPortfolioState.achievements.length) {
      parts.push(`All Achievements Page Items: ${dynamicPortfolioState.achievements.join('; ').slice(0, 1000)}`);
    }
    if ((ql.includes('motivation') || ql.includes('sop') || ql.includes('mindset') || ql.includes('why')) && dynamicPortfolioState.motivation.length) {
      parts.push(`Motivation / SOP Page: ${dynamicPortfolioState.motivation.join(' | ').slice(0, 1000)}`);
    }
    if ((ql.includes('skill') || ql.includes('tech') || ql.includes('stack')) && dynamicPortfolioState.skillsSummary) {
      parts.push(`Live Skills Inventory: ${dynamicPortfolioState.skillsSummary.slice(0, 1000)}`);
    }
    if ((ql.includes('experience') || ql.includes('intern') || ql.includes('education') || ql.includes('volunteer')) && dynamicPortfolioState.experienceSummary) {
      parts.push(`Live Resume & Experience: ${dynamicPortfolioState.experienceSummary.slice(0, 1000)}`);
    }
    if ((ql.includes('about') || ql.includes('who is')) && dynamicPortfolioState.aboutSummary) {
      parts.push(`Live About Section: ${dynamicPortfolioState.aboutSummary.slice(0, 700)}`);
    }

    return parts.join('\n\n').slice(0, 3500);
  }

  // Simple Markdown Parser for clean responses
  function formatMarkdown(text) {
    if (!text) return '';
    let html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Code blocks
    html = html.replace(/```([a-z]*)\n([\s\S]*?)```/gi, '<pre><code>$2</code></pre>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // Markdown links: [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    // Lists: lines starting with "- " or "* "
    html = html.replace(/^\s*[-*]\s+(.*)$/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    // Newlines to line breaks (outside lists and pre)
    html = html.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');

    return html;
  }

  // Generate Chatbot UI
  function initChatbotUI() {
    // Begin indexing live portfolio HTML in background immediately
    initDynamicPortfolioIndex();

    // 1. Draggable Floating Toggle Button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'portfolio-chatbot-toggle';
    toggleBtn.id = 'portfolioChatbotToggle';
    toggleBtn.setAttribute('aria-label', "Open Sahil's AI Chatbot (Draggable)");
    toggleBtn.setAttribute('title', "Click to chat · Drag to reposition");
    toggleBtn.innerHTML = `
      <i class="bi bi-grip-vertical chatbot-drag-grip" title="Drag to move"></i>
      <i class="bi bi-robot"></i>
      <span class="toggle-text">Chat with Sahil's AI</span>
    `;
    document.body.appendChild(toggleBtn);

    // 2. Chat Window
    const chatWin = document.createElement('div');
    chatWin.className = 'portfolio-chatbot-window';
    chatWin.id = 'portfolioChatbotWindow';
    chatWin.innerHTML = `
      <div class="chatbot-header">
        <div class="chatbot-header-info">
          <div class="chatbot-avatar">
            <i class="bi bi-robot"></i>
          </div>
          <div class="chatbot-header-text">
            <h3>Sahil's AI Assistant</h3>
            <span class="chatbot-status" id="chatbotStatusIndicator">Online · Active</span>
          </div>
        </div>
        <div class="chatbot-header-actions">
          <button class="chatbot-header-btn" id="chatbotResetBtn" title="Reset Chat">
            <i class="bi bi-arrow-clockwise"></i>
          </button>
          <button class="chatbot-header-btn" id="chatbotCloseBtn" title="Close Chat">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
      </div>

      <div class="chatbot-avatar-stage" id="chatbotAvatarStage">
        <div class="chatbot-avatar-viewport-wrap" id="chatbotAvatarViewportWrap">
          <div class="chatbot-avatar-status" id="chatbotAvatarStatus">
            <span class="chatbot-avatar-status-dot"></span>
            <span id="chatbotAvatarStatusText">Loading 3D...</span>
          </div>
          <div class="chatbot-avatar-viewport" id="chatbotAvatarViewport"></div>
        </div>
        <div class="chatbot-avatar-controls">
          <button type="button" class="avatar-ctrl-btn stop" id="chatbotAvatarStopBtn" disabled title="Stop Avatar Speech">
            <i class="bi bi-stop-circle"></i>
            <span>Stop Speech</span>
          </button>
          <button type="button" class="avatar-ctrl-btn toggle" id="chatbotAvatarToggleBtn" title="Disable or Enable 3D Avatar">
            <i class="bi bi-eye-slash"></i>
            <span>Disable Avatar</span>
          </button>
        </div>
      </div>

      <div class="chatbot-messages" id="chatbotMessages">
        <!-- Messages rendered dynamically -->
      </div>

      <div class="chatbot-chips" id="chatbotChips">
        <button class="chip-btn" data-query="Who is Sahil and what are his core strengths?">👋 About Sahil</button>
        <button class="chip-btn" data-query="Tell me about ApplyPilot AI and its architecture">🤖 ApplyPilot AI</button>
        <button class="chip-btn" data-query="What are Sahil's top projects?">🚀 Top Projects</button>
        <button class="chip-btn" data-query="Tell me about CyberArena and its VM simulation">🛡️ CyberArena</button>
        <button class="chip-btn" data-query="Tell me about his internships at UrFU Russia and Banao">💼 Experience</button>
        <button class="chip-btn" data-query="What is his college, degree and CGPA?">🎓 Education (9.50)</button>
        <button class="chip-btn" data-query="What technical skills does he specialize in?">⚡ Tech Skills</button>
        <button class="chip-btn" data-query="What certifications and awards has he received?">🏆 Achievements</button>
        <button class="chip-btn" data-query="How can I download his latest resumes?">📄 Resumes</button>
        <button class="chip-btn" data-query="How can I get in touch with Sahil?">📬 Contact</button>
      </div>

      <div class="chatbot-input-wrap">
        <input type="text" id="chatbotInput" placeholder="Ask anything about Sahil's projects, skills..." autocomplete="off">
        <button class="chatbot-send-btn" id="chatbotSendBtn" title="Send query">
          <i class="bi bi-send-fill"></i>
        </button>
      </div>
    `;
    document.body.appendChild(chatWin);

    // Initial Welcome Message
    appendBotMessage(
      `Hello! I'm <strong>Sahil's AI Assistant</strong>, powered by open-source LLM intelligence. 🤖<br><br>` +
      `I have complete knowledge of Sahil's <strong>29+ AI/ML &amp; Full-Stack projects</strong> (including <em>ApplyPilot AI</em>, <em>CyberArena</em>, <em>3D AI Avatar</em>, <em>NeuroWell Predict</em>), ` +
      `his <strong>internships</strong> (UrFU Russia, Banao Tech), <strong>academic track record (CGPA 9.50)</strong>, <strong>certifications</strong>, and <strong>Motivation/SOP</strong>.<br><br>` +
      `Ask me anything, or tap any topic chip below!`
    );

    initDraggableToggle(toggleBtn, chatWin);
    bindChatEvents(chatWin);
  }

  // 2. Touch & Mouse Draggable Toggle Implementation (Unified Pointer Events + Instant Tap Handler)
  function initDraggableToggle(btn, chatWin) {
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;
    let isDragging = false;
    let hasMoved = false;
    let startTime = 0;
    let lastToggleTime = 0;

    function safeToggle() {
      const now = Date.now();
      // Debounce to prevent synthetic click from closing immediately after touch
      if (now - lastToggleTime < 400) return;
      lastToggleTime = now;
      toggleChatWindow(chatWin);
    }

    function onPointerDown(e) {
      // Allow only primary mouse button or touch
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      startX = e.clientX;
      startY = e.clientY;
      startTime = Date.now();
      hasMoved = false;
      isDragging = false;

      const rect = btn.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;

      try {
        btn.setPointerCapture(e.pointerId);
      } catch (_) {}

      btn.addEventListener('pointermove', onPointerMove);
      btn.addEventListener('pointerup', onPointerUp);
      btn.addEventListener('pointercancel', onPointerCancel);
    }

    function onPointerMove(e) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const dist = Math.hypot(dx, dy);

      // Must move more than 12px to be recognized as an intentional drag
      if (dist > 12) {
        hasMoved = true;
        isDragging = true;
        btn.classList.add('is-dragging');

        const winW = window.innerWidth;
        const winH = window.innerHeight;
        const btnW = btn.offsetWidth;
        const btnH = btn.offsetHeight;

        let newLeft = initialLeft + dx;
        let newTop = initialTop + dy;

        // Keep inside screen boundaries
        newLeft = Math.max(10, Math.min(newLeft, winW - btnW - 10));
        newTop = Math.max(10, Math.min(newTop, winH - btnH - 10));

        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
        btn.style.left = `${newLeft}px`;
        btn.style.top = `${newTop}px`;
      }
    }

    function onPointerUp(e) {
      cleanListeners(e.pointerId);

      const duration = Date.now() - startTime;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const dist = Math.hypot(dx, dy);

      // Tap if movement is under 12px OR quick press (< 300ms) with slight tremor
      if (!hasMoved || dist < 12 || (duration < 300 && dist < 20)) {
        safeToggle();
      }
    }

    function onPointerCancel(e) {
      cleanListeners(e.pointerId);
    }

    function cleanListeners(pointerId) {
      btn.removeEventListener('pointermove', onPointerMove);
      btn.removeEventListener('pointerup', onPointerUp);
      btn.removeEventListener('pointercancel', onPointerCancel);
      btn.classList.remove('is-dragging');
      isDragging = false;

      try {
        if (pointerId !== undefined) {
          btn.releasePointerCapture(pointerId);
        }
      } catch (_) {}
    }

    btn.addEventListener('pointerdown', onPointerDown);

    // Fallback standard click for accessibility & keyboard activation
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      safeToggle();
    });
  }

  function toggleChatWindow(chatWin) {
    const isActive = chatWin.classList.contains('active');
    const stage = document.getElementById('chatbotAvatarStage');
    if (isActive) {
      chatWin.classList.remove('active');
      stopAvatarSpeechNow();
      if (avatarController) avatarController.setAvatarVisible(false);
      if (stage) stage.classList.remove('is-open');
    } else {
      chatWin.classList.add('active');
      if (stage) stage.classList.add('is-open');
      if (avatarEnabled) {
        ensureAvatarInitialized().then((ctrl) => {
          if (ctrl && chatWin.classList.contains('active') && avatarEnabled) {
            ctrl.setAvatarVisible(true);
            ctrl.speakWithAvatar(START_SPEECH_TEXT);
          }
        });
      }
      // Only autofocus input on desktop to prevent mobile virtual keyboard jumping
      if (window.innerWidth > 768) {
        const input = document.getElementById('chatbotInput');
        if (input) setTimeout(() => input.focus(), 300);
      }
    }
  }

  // 3. UI Helpers
  function appendUserMessage(text) {
    const container = document.getElementById('chatbotMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-msg user';
    const cleanText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    msg.innerHTML = `<div class="msg-bubble">${cleanText}</div>`;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
  }

  function appendBotMessage(html) {
    const container = document.getElementById('chatbotMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.innerHTML = `<div class="msg-bubble">${html}</div>`;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
    return msg.querySelector('.msg-bubble');
  }

  function createStreamingBotBubble() {
    const container = document.getElementById('chatbotMessages');
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    msg.appendChild(bubble);
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
    return bubble;
  }

  function streamMarkdownIntoBubble(bubble, fullMarkdown) {
    return new Promise((resolve) => {
      const tokens = String(fullMarkdown || '').split(/(\s+)/);
      let idx = 0;
      let acc = '';
      const container = document.getElementById('chatbotMessages');

      function step() {
        const chunkCount = Math.min(3, tokens.length - idx);
        for (let i = 0; i < chunkCount; i++) {
          acc += tokens[idx++];
        }
        bubble.innerHTML = formatMarkdown(acc);
        if (container) container.scrollTop = container.scrollHeight;
        if (idx < tokens.length) {
          setTimeout(step, 14);
        } else {
          resolve();
        }
      }
      step();
    });
  }

  function showTypingIndicator() {
    const container = document.getElementById('chatbotMessages');
    const typing = document.createElement('div');
    typing.className = 'chat-msg bot typing-indicator';
    typing.id = 'chatbotTypingIndicator';
    typing.innerHTML = `
      <div class="msg-bubble">
        <div class="chatbot-typing">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    container.appendChild(typing);
    container.scrollTop = container.scrollHeight;
  }

  function removeTypingIndicator() {
    const ind = document.getElementById('chatbotTypingIndicator');
    if (ind) ind.remove();
  }

  // Helper: Call Groq Chat API with streaming + automatic cascading candidate model fallback
  async function callGroqWithFallback(apiKey, messages, onDisplayUpdate) {
    const modelsToTry = GROQ_CANDIDATE_MODELS;
    let lastError = '';

    for (const model of modelsToTry) {
      try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: model,
            messages: messages,
            temperature: 0.5,
            max_tokens: 750,
            stream: true
          })
        });

        if (groqRes.ok && groqRes.body) {
          const reader = groqRes.body.getReader();
          const decoder = new TextDecoder('utf-8');
          let buffer = '';
          let fullRaw = '';

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || !trimmed.startsWith('data:')) continue;
              const payload = trimmed.slice(5).trim();
              if (payload === '[DONE]') continue;
              try {
                const parsed = JSON.parse(payload);
                const delta = parsed.choices?.[0]?.delta?.content || '';
                if (delta) {
                  fullRaw += delta;
                  if (typeof onDisplayUpdate === 'function') {
                    const markerIdx = fullRaw.indexOf('===SPEECH===');
                    const visiblePart = markerIdx === -1 ? fullRaw : fullRaw.slice(0, markerIdx);
                    onDisplayUpdate(visiblePart.trimEnd());
                  }
                }
              } catch (_) {}
            }
          }

          if (fullRaw.trim()) {
            const { reply, speech } = splitDualResponse(fullRaw);
            return { success: true, reply, speech, model };
          }
        }

        const errData = await groqRes.json().catch(() => ({}));
        const errMsg = errData.error?.message || `HTTP ${groqRes.status}`;
        const errCode = errData.error?.code || '';
        lastError = errMsg;

        // Check if error is related to model availability, terms requirement, or access permissions
        const isModelIssue =
          groqRes.status === 404 ||
          errCode === 'model_not_found' ||
          errCode === 'model_terms_required' ||
          errCode === 'model_decommissioned' ||
          (groqRes.status === 400 && (
            errMsg.toLowerCase().includes('model') ||
            errMsg.toLowerCase().includes('terms') ||
            errMsg.toLowerCase().includes('accept') ||
            errMsg.toLowerCase().includes('exist') ||
            errMsg.toLowerCase().includes('access')
          ));

        if (isModelIssue) {
          console.warn(`Groq model "${model}" unavailable (${errMsg}). Cascading to next backup model...`);
          continue;
        }

        return { success: false, error: errMsg };
      } catch (clientErr) {
        return { success: false, error: `Connection failed: ${clientErr.message}` };
      }
    }

    return {
      success: false,
      error: `Model access issue: ${lastError || 'None of the tested models are enabled on this key'}`
    };
  }

  // 4. Send Message via Real LLM (Netlify Function / Direct Groq / Local Fallback)
  async function handleUserQuery(query) {
    if (!query || !query.trim() || isSending) return;
    const cleanQuery = query.trim();

    appendUserMessage(cleanQuery);
    // Add user query to conversation history
    conversationHistory.push({ role: 'user', content: cleanQuery });

    isSending = true;
    showTypingIndicator();

    try {
      const savedKey = localStorage.getItem('portfolio_groq_key') || '';

      // Retain full conversational context across turns (last 12 exchanges: user queries & assistant replies)
      const contextHistory = conversationHistory.slice(-12);

      // Gather live portfolio context from parsed HTML pages & project detail pages
      const dynamicContext = await buildDynamicPortfolioContext(cleanQuery, contextHistory);

      // Step A: Attempt Netlify Serverless Function endpoint (Works automatically on Netlify)
      let backendSuccess = false;
      let replyText = '';
      let speechText = '';
      let alreadyStreamed = false;

      try {
        const netlifyRes = await fetch('/.netlify/functions/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: cleanQuery,
            history: conversationHistory.slice(0, -1).slice(-10),
            apiKey: savedKey,
            portfolioContext: dynamicContext
          })
        });

        if (netlifyRes.ok) {
          const data = await netlifyRes.json();
          if (data && data.reply && !data.needsApiKey) {
            replyText = data.reply;
            speechText = data.speech || sanitizeForSpeech(replyText);
            backendSuccess = true;
          }
        }
      } catch (err) {
        // Not running on Netlify currently (local static preview)
        backendSuccess = false;
      }

      // Step B: Direct Groq Streaming Call if API key was provided
      if (!backendSuccess && savedKey) {
        const systemContent = dynamicContext
          ? `${PORTFOLIO_SYSTEM_PROMPT}\n\n=== LIVE PORTFOLIO CONTEXT ===\n${dynamicContext}`
          : PORTFOLIO_SYSTEM_PROMPT;

        const groqMessages = [
          { role: 'system', content: systemContent },
          ...contextHistory
        ];

        removeTypingIndicator();
        const streamBubble = createStreamingBotBubble();
        const container = document.getElementById('chatbotMessages');

        const groqResult = await callGroqWithFallback(savedKey, groqMessages, (partialText) => {
          streamBubble.innerHTML = formatMarkdown(partialText || '...');
          if (container) container.scrollTop = container.scrollHeight;
        });

        if (groqResult.success) {
          replyText = groqResult.reply;
          speechText = groqResult.speech;
          streamBubble.innerHTML = formatMarkdown(replyText);
          if (container) container.scrollTop = container.scrollHeight;
          backendSuccess = true;
          alreadyStreamed = true;
        } else {
          streamBubble.closest('.chat-msg')?.remove();
        }
      }

      // Step C: Fallback to grounded portfolio response if no API connection available
      if (!backendSuccess || !replyText) {
        replyText = generateSmartFallbackReply(cleanQuery);
        speechText = sanitizeForSpeech(replyText);
      }

      removeTypingIndicator();

      if (speechText) {
        speakAvatarText(speechText);
      }

      if (!alreadyStreamed) {
        const bubble = createStreamingBotBubble();
        await streamMarkdownIntoBubble(bubble, replyText);
      }

      conversationHistory.push({ role: 'assistant', content: replyText });

    } catch (e) {
      removeTypingIndicator();
      console.error('Chatbot error:', e);
      appendBotMessage("I encountered a network hiccup connecting to the AI model. Please try again or reach out to Sahil directly via the contact form!");
    } finally {
      isSending = false;
    }
  }

  // 5. Intelligent Grounded Fallback (Ensures 100% reliability if tested offline)
  function generateSmartFallbackReply(q) {
    const l = q.toLowerCase();

    if (l.includes('applypilot') || l.includes('apply pilot') || l.includes('job application') || l.includes('chrome cdp') || l.includes('packet-hash')) {
      return `**ApplyPilot AI: Autonomous, Browser-Driven, Human-Approved Job Application Platform**\n\n` +
        `• **Architecture & Stack:** Python 3.11+, FastAPI, LangGraph, Next.js, React, TypeScript, Playwright, Chrome CDP (port 9222) with an on-page HUD, PostgreSQL (pgvector), Redis & Celery, and Ollama.\n` +
        `• **Key Capabilities:** Builds a traceable candidate Knowledge Base from multi-resume uploads (PDF/DOCX/TXT); supports *Mode 1 (Apply by Job URL)* and *Mode 2 (Search & Apply Automatically)*; enforces a **Free-Only LLM Policy** (Ollama, Gemini Free, OpenRouter :free, Groq Free), **SHA-256 packet-hash approval gates**, and strict human handoffs for CAPTCHAs, Cloudflare/MFA, or logins (24 automated tests across 7 modules).\n` +
        `• [View ApplyPilot AI Details](${resolveLink('projects/ApplyPilot.html')})\n` +
        `• [GitHub Repository](https://github.com/SS-2005/ApplyPilot-AI)`;
    }

    if (l.includes('cyberarena') || l.includes('vm simulation')) {
      return `**CyberArena: Autonomous Cybersecurity Simulation Platform**\n\n` +
        `• **Architecture:** FastAPI, React, TypeScript, Ollama (Local LLMs: Qwen 2.5 / LLaMA 3.2 / Qwen 3), Oracle VirtualBox, Paramiko SSH.\n` +
        `• **Highlights:** Autonomous AI agents operating inside isolated Linux VMs (Host-Only subnet 192.168.32.0/24) with ReAct loops, destructive command guardrails, and VM snapshot recovery.\n` +
        `• [View CyberArena Project Details](${resolveLink('projects/cyberarena.html')})\n` +
        `• [GitHub Repository](https://github.com/SS-2005/CyberArena-Autonomous-LLM-Based-Cybersecurity-Simulation)`;
    }

    // Match any specific project from the full portfolio or dynamically discovered HTML pages
    const isGenericListQuery = /\b(top|all|list|best|featured|how many|count)\b.*\bprojects?\b/i.test(q);
    if (!isGenericListQuery) {
      const matched = findMatchingProjects(q, []);
      if (matched.length > 0) {
        const p = matched[0];
        const cached = p.link ? dynamicPortfolioState.projectDetailsCache[normalizeProjectPath(p.link).toLowerCase()] : null;
        const techLine = cached?.info?.length ? cached.info.slice(0, 3).join(' · ') : (p.tech || p.category);
        const summary = cached?.description ? cached.description.slice(0, 320) + (cached.description.length > 320 ? '...' : '') : p.desc;
        const gh = cached?.github || p.github;
        const live = cached?.live || p.live;
        return `**${p.name}**${p.category ? ` (${p.category})` : ''}\n\n` +
          (techLine ? `• **Details & Stack:** ${techLine}\n` : '') +
          `• **Overview:** ${summary}\n` +
          (p.link ? `• [View Project Details](${resolveLink(p.link)})\n` : '') +
          (live ? `• [Live Demo](${live})\n` : '') +
          (gh ? `• [GitHub Repository](${gh})` : '');
      }
    }

    if (l.includes('project') || l.includes('top') || l.includes('work')) {
      const totalCount = Math.max(LOCAL_KNOWLEDGE.all_projects.length, dynamicPortfolioState.projects.length);
      return `Here are Sahil's **Featured Projects** (out of **${totalCount} projects** in his portfolio):\n\n` +
        `1. **ApplyPilot AI** – Autonomous, browser-driven, human-approved job application platform with LangGraph, Chrome CDP/Playwright & free-only LLMs. ([Details](${resolveLink('projects/ApplyPilot.html')}) | [GitHub](https://github.com/SS-2005/ApplyPilot-AI))\n` +
        `2. **CyberArena** – Autonomous multi-agent cybersecurity simulation inside isolated Linux VMs. ([Details](${resolveLink('projects/cyberarena.html')}))\n` +
        `3. **3D AI Avatar** – Real-time speaking 3D avatar with viseme lip synchronization for the web. ([Demo](https://ss-2005.github.io/3D-AI-Avatar-System/))\n` +
        `4. **NeuroWell Predict** – Mental health vulnerability assessment using genetic biomarkers & ML (91.3% accuracy). ([Details](${resolveLink('projects/neurowell-predict.html')}))\n\n` +
        `Explore all projects on the [All Projects Page](${resolveLink('projects.html')}) or ask me about any specific project!`;
    }

    if (l.includes('experience') || l.includes('intern') || l.includes('urfu') || l.includes('russia') || l.includes('banao') || l.includes('collegetips') || l.includes('orinson')) {
      return `Sahil's Professional Experience:\n\n` +
        `• **IT & AI Summer Intern @ Ural Federal University (UrFU Russia)** (July 2026, On-site): AIML and Gen AI international project collaboration.\n` +
        `• **AI-Developer Intern @ Banao Technologies (ATG)** (Jan 2026 - Jul 2026): Production deployment of grounded, constraint-relevant Generative AI pipelines.\n` +
        `• **Research Intern @ CollegeTips.in** (May 2025): Content recommendation algorithms and NLP student feedback analytics.\n` +
        `• **AI/ML Intern @ Orinson Technology** (Dec 2024 - Jan 2025): Supervised predictive models, data preprocessing & feature engineering.`;
    }

    if (l.includes('education') || l.includes('college') || l.includes('cgpa') || l.includes('degree') || l.includes('wadia')) {
      return `**Academic Background:**\n\n` +
        `• **Degree:** B.E. in Computer Science Engineering (AIML)\n` +
        `• **Institution:** Saraswati College of Engineering, Kharghar (University of Mumbai)\n` +
        `• **Graduation:** 2027 (Currently in Fourth Year)\n` +
        `• **Academic Standing:** **CGPA 9.50** (Department 1st Ranker Academic Excellence Award)\n` +
        `• **HSC Science:** Nowrosjee Wadia College, Pune (2021-2023)`;
    }

    if (l.includes('volunteer') || l.includes('csi') || l.includes('coding club')) {
      return `**Volunteering & Community Involvement:**\n\n` +
        `• **Member of CSI (Computer Society of India)** (Aug 2023 - Present): Technical workshops, training sessions, and peer project collaboration.\n` +
        `• **College Coding Club @ Saraswati College of Engineering** (Aug 2023 - Present): Mentored junior students in programming/AI, organized hackathons & workshops, and built the club's website/resource portal.`;
    }

    if (l.includes('achievement') || l.includes('certif') || l.includes('award') || l.includes('badge') || l.includes('leetcode') || l.includes('oracle') || l.includes('oci') || l.includes('ibm') || l.includes('hackathon')) {
      return `**Sahil's Key Achievements & Certifications:**\n\n` +
        `• **1st Ranker Academic Excellence** (CGPA 9.50)\n` +
        `• **IBM Certifications:** AI Agent Architect & Artificial Intelligence Professional\n` +
        `• **Oracle Cloud (OCI):** AI Foundations Associate, Generative AI Professional & Data Science Professional\n` +
        `• **Internships & Hackathons:** UrFU Russia Internship & Project Certificates, Banao Technologies Certificate, Economic Times Hackathon Semi-Finalist, Adobe-Unstop Hackathon, DSCI Cyber-Security\n` +
        `• **Coding & Courses:** LeetCode 100-Day & 50-Day Streaks, HackerRank Problem Solving, NxtWave GenAI, Zero To Mastery AIML & DS, NPTEL DSA Using Python\n` +
        `• [View All Achievements](${resolveLink('achievements.html')})`;
    }

    if (l.includes('motivation') || l.includes('sop') || l.includes('statement of purpose') || l.includes('mindset') || l.includes('why me')) {
      return `**Sahil's Motivation & Engineering Mindset:**\n\n` +
        `• **Engineering Mindset:** Fascinated by why systems fail, where breaking points and edge cases lie, and what makes software truly production-ready and scalable.\n` +
        `• **What He's Looking For:** Opportunities to build real-world AI/ML products people actually use while learning from experienced engineers.\n` +
        `• [Read Full Motivation / SOP](${resolveLink('service-details.html')})`;
    }

    if (l.includes('resume') || l.includes('cv') || l.includes('download')) {
      return `You can download Sahil's tailored resumes directly:\n\n` +
        `• [AI/ML Engineer Resume](${resolveLink('AIML_Resume_Dec25.pdf')})\n` +
        `• [Generative AI Engineer Resume](${resolveLink('GenAI_Resume_Dec_2025.pdf')})\n` +
        `• [Prompt Engineering Resume](${resolveLink('PromptEng_Resume_Dec25.pdf')})`;
    }

    if (l.includes('contact') || l.includes('email') || l.includes('phone') || l.includes('reach') || l.includes('hire')) {
      return `Connect with Sahil Shaikh:\n\n` +
        `• **Email:** [sahil.shaikh24@aiml.sce.edu.in](mailto:sahil.shaikh24@aiml.sce.edu.in)\n` +
        `• **Phone:** +91 9518755570\n` +
        `• **LinkedIn:** [linkedin.com/in/sahilshaikh110205](https://www.linkedin.com/in/sahilshaikh110205/)\n` +
        `• **GitHub:** [github.com/SS-2005](https://github.com/SS-2005)\n` +
        `• **Location:** Nerul, Navi Mumbai, India`;
    }

    if (l.includes('skill') || l.includes('tech') || l.includes('stack')) {
      return `Sahil's Core Technical Skills:\n\n` +
        `• **Languages:** Python 3, Java, C, HTML5, CSS3, JavaScript, TypeScript, SQL, Solidity\n` +
        `• **Frameworks & Automation:** PyTorch, TensorFlow, Keras, OpenCV, FastAPI, Next.js, React, Flask, Playwright, Chrome CDP, Hardhat\n` +
        `• **GenAI & Agentic AI:** LangChain, LangGraph, ReAct Loops, Prompt Engineering, Fine-Tuning, ChromaDB, pgvector, Ollama\n` +
        `• **ML & Data Science:** Scikit-Learn, XGBoost, SHAP, Pandas, NumPy, Matplotlib, Seaborn, Feature Engineering\n` +
        `• **Tools & Infra:** VS Code, Google Colab, GitHub, VirtualBox, PostgreSQL, Redis, Celery, Hugging Face`;
    }

    return `Sahil Shaikh is an AI/ML Engineer (CGPA 9.50) specializing in Generative AI, Autonomous Agent Systems, and Deep Learning.\n\n` +
      `Featured projects include **ApplyPilot AI** (autonomous job application platform), **CyberArena** (LLM VM cybersecurity simulation), **3D AI Avatar** (real-time viseme lip sync), and **NeuroWell Predict** across **29+ portfolio projects**.\n\n` +
      `Ask me about ApplyPilot AI, any specific project, his internships (UrFU Russia, Banao), skills, certifications, or Motivation/SOP!`;
  }

  // Helper: Update model select dropdown
  function updateModelDropdown(availableModels, chosenModel) {
    const modelGroup = document.getElementById('chatbotModelGroup');
    const modelSelect = document.getElementById('chatbotModelSelect');
    const modelBadge = document.getElementById('chatbotModelStatusBadge');
    if (!modelGroup || !modelSelect) return;

    modelSelect.innerHTML = '';
    const models = (availableModels && availableModels.length > 0) ? availableModels : GROQ_CANDIDATE_MODELS;
    models.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m + (m === chosenModel ? ' (Active)' : '');
      if (m === chosenModel) opt.selected = true;
      modelSelect.appendChild(opt);
    });

    modelGroup.style.display = 'block';
    if (modelBadge) {
      modelBadge.textContent = `Active: ${chosenModel}`;
      modelBadge.className = 'chatbot-model-status-badge ok';
    }
  }

  // 6. Bind Event Listeners
  function bindChatEvents(chatWin) {
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSendBtn');
    const closeBtn = document.getElementById('chatbotCloseBtn');
    const resetBtn = document.getElementById('chatbotResetBtn');
    const chips = document.querySelectorAll('.chip-btn');

    // Send on button click
    sendBtn.addEventListener('click', () => {
      handleUserQuery(input.value);
      input.value = '';
    });

    // Send on Enter
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleUserQuery(input.value);
        input.value = '';
      }
    });

    // Close button
    closeBtn.addEventListener('click', () => {
      chatWin.classList.remove('active');
      const stage = document.getElementById('chatbotAvatarStage');
      if (stage) stage.classList.remove('is-open');
      stopAvatarSpeechNow();
      if (avatarController) avatarController.setAvatarVisible(false);
    });

    // Stop Avatar Speech button
    const avatarStopBtn = document.getElementById('chatbotAvatarStopBtn');
    if (avatarStopBtn) {
      avatarStopBtn.addEventListener('click', () => {
        stopAvatarSpeechNow();
      });
    }

    // Disable / Enable Avatar toggle button
    const avatarToggleBtn = document.getElementById('chatbotAvatarToggleBtn');
    const avatarViewportWrap = document.getElementById('chatbotAvatarViewportWrap');
    if (avatarToggleBtn && avatarViewportWrap) {
      avatarToggleBtn.addEventListener('click', () => {
        avatarEnabled = !avatarEnabled;
        if (!avatarEnabled) {
          stopAvatarSpeechNow();
          if (avatarController) avatarController.setAvatarVisible(false);
          avatarViewportWrap.classList.add('is-disabled');
          avatarToggleBtn.classList.add('is-off');
          avatarToggleBtn.innerHTML = '<i class="bi bi-eye"></i><span>Enable Avatar</span>';
        } else {
          avatarViewportWrap.classList.remove('is-disabled');
          avatarToggleBtn.classList.remove('is-off');
          avatarToggleBtn.innerHTML = '<i class="bi bi-eye-slash"></i><span>Disable Avatar</span>';
          ensureAvatarInitialized().then((ctrl) => {
            if (ctrl && chatWin.classList.contains('active')) {
              ctrl.setAvatarVisible(true);
            }
          });
        }
      });
    }

    // Reset button
    resetBtn.addEventListener('click', () => {
      stopAvatarSpeechNow();
      conversationHistory = [];
      const container = document.getElementById('chatbotMessages');
      container.innerHTML = '';
      appendBotMessage("Conversation reset! What would you like to know about Sahil's portfolio?");
    });

    // Quick Chips
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const query = chip.getAttribute('data-query');
        handleUserQuery(query);
      });
    });
  }

  // Auto initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbotUI);
  } else {
    initChatbotUI();
  }
})();
