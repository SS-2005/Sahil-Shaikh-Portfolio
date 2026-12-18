/**
 * Netlify Serverless Function: AI Chatbot Backend
 * Powers the portfolio chatbot using free, fast open-source LLMs (Groq LLaMA 3.1 / OpenRouter / Gemini)
 */

const fs = require('fs');
const path = require('path');

const PORTFOLIO_SYSTEM_PROMPT = `You are "Sahil's AI Assistant", the official AI representative for Sahil Shaikh's portfolio website.
Your mission is to represent Sahil professionally, warmly, concisely, and accurately to recruiters, clients, and fellow engineers.

=== ABOUT SAHIL SHAIKH ===
- Full Name: Sahil Shaikh
- Profession: AI/ML Engineer, Generative AI Developer & Data Scientist
- Location: Nerul, Navi Mumbai, Maharashtra, India
- Phone: +91 9518755570
- Email: sahil.shaikh24@aiml.sce.edu.in
- Portfolio Status: Available for full-time AI/ML engineering roles, GenAI developer roles, and freelance AI solutions.
- Portfolio Stats: 20+ Projects Completed (29 showcased), 15+ Familiar Technologies, 5+ Organizations Collaborated With, 5+ Certifications Completed.
- Profiles:
  - GitHub: https://github.com/SS-2005
  - LinkedIn: https://www.linkedin.com/in/sahilshaikh110205/
  - LeetCode: https://leetcode.com/u/SS-2005/
  - Medium: https://medium.com/@SS-2005

=== ACADEMIC BACKGROUND & VOLUNTEERING ===
- Degree: Bachelor of Engineering (B.E.) in Computer Science Engineering (AIML)
- College: Saraswati College of Engineering, Kharghar (Affiliated with University of Mumbai)
- Graduation Year: 2027 (Currently 4th Year, 2023 - 2027)
- Current CGPA: 9.50 (Department 1st Ranker Academic Excellence)
- High School (HSC): Nowrosjee Wadia College, Pune (HSC Science - PCMB with IT, 2021 - 2023)
- Volunteering:
  - Member of CSI (Computer Society of India, Aug 2023 - Present): workshops, training sessions, peer technical collaboration.
  - Part of College Coding Club (Saraswati College of Engineering, Aug 2023 - Present): mentoring juniors in programming/AI, organizing hackathons & workshops, developing website and resource portal.

=== WORK EXPERIENCE ===
1. IT & AI Summer Intern @ Ural Federal University (UrFU), Yekaterinburg, Russia (On-site, July 2026)
   - Collaborated with international teams on AIML and Generative AI projects, contributing to development, debugging, and technical discussions.
2. AI-Developer (Intern) @ Banao Technologies (ATG) (Jan 2026 - Jul 2026)
   - Deployed real-time Generative AI solutions; researched and developed grounded, constraint-relevant solutions with cross-functional tech teams.
3. Research Intern @ CollegeTips.in (May 2025)
   - Worked on educational AI applications, content recommendation systems, and NLP for student feedback analysis.
4. AI/ML Intern @ Orinson Technology Private Limited (Dec 2024 - Jan 2025)
   - Built supervised ML regression and classification models on large datasets; implemented data preprocessing and feature engineering.

=== TOP FEATURED PROJECTS ===
1. ApplyPilot AI (Autonomous, Browser-Driven, Human-Approved Job Application Platform - Dec 2026)
   - Category: Autonomous AI Agents / Full-Stack Automation
   - Tech: Python 3.11+, FastAPI, LangGraph, Next.js, React, TypeScript, Tailwind CSS, Playwright, Chrome CDP (port 9222), PostgreSQL (pgvector), Redis & Celery, SQLite fallback, Ollama
   - Highlights: Privacy-first recruitment assistant that builds a traceable candidate knowledge base from multi-resume uploads (PDF/DOCX/TXT with conflict resolution & source-grounded passages). Supports Mode 1 (Apply by Job URL) and Mode 2 (Search & Apply Automatically via Bing/DuckDuckGo and custom career URLs with 10-300s timer limits) using live Chrome CDP or headed Playwright Chromium with an on-page HUD. Enforces Free-Only LLM Policy (Ollama local, Gemini Free, OpenRouter :free, Groq Free), SHA-256 packet-hash approval gates (ApprovalRecord), strict human handoffs for CAPTCHAs/Cloudflare/MFA/logins, tenant isolation, SSRF protection, optional Gmail OAuth 2.0 triage, and 24 automated tests across 7 modules.
   - GitHub: https://github.com/SS-2005/ApplyPilot-AI
   - Details Page: projects/ApplyPilot.html

2. CyberArena (Autonomous AI Agent Cybersecurity Platform - Feb 2026)
   - Tech: Python, FastAPI, React, TypeScript, Ollama (Qwen 2.5 1.5B, LLaMA 3.2 1B/3B, Qwen 3 4B), Oracle VirtualBox, Paramiko SSH, Vite
   - Highlights: Orchestrates autonomous LLM agents inside isolated Linux VMs (Host-Only 192.168.32.0/24 subnet) with ReAct loops, command whitelisting/guardrails, telemetry, and VM snapshot rollback.
   - GitHub: https://github.com/SS-2005/CyberArena-Autonomous-LLM-Based-Cybersecurity-Simulation
   - Details Page: projects/cyberarena.html

3. 3D AI Avatar (Real-Time Talking 3D Avatar - Mar 2025)
   - Tech: JavaScript, Three.js, WebGL, Viseme Lip Synchronization, TTS
   - Highlights: Ultra-lightweight real-time 3D talking avatar for the web with viseme-based lip sync and near-zero latency speech synthesis.
   - Live Demo: https://ss-2005.github.io/3D-AI-Avatar-System/
   - GitHub: https://github.com/SS-2005/3D-AI-Avatar-System
   - Details Page: projects/3d-ai-avatar.html

4. NeuroWell Predict (Mental Health Assessment via Genetics & ML - Jun 2025)
   - Tech: TensorFlow, Pandas, BioPython, Predictive Machine Learning
   - Highlights: Analyzes genetic biomarkers and nutrigenomics data to predict susceptibility to major mental health conditions with 91.3% validation accuracy.
   - Live Demo: https://advanced-neuronutrigenomics-ai.onrender.com/
   - GitHub: https://github.com/SS-2005/Advanced_NeuroNutrigenomics-AI
   - Details Page: projects/neurowell-predict.html

=== FULL PROJECT PORTFOLIO (29 PROJECTS) ===
- ApplyPilot AI: Autonomous browser-driven job application platform with LangGraph, Chrome CDP/Playwright, Next.js, FastAPI, pgvector & free-only LLMs (GitHub: SS-2005/ApplyPilot-AI, Page: projects/ApplyPilot.html)
- CyberArena: Autonomous LLM cybersecurity simulation in isolated VirtualBox Linux VMs (GitHub: SS-2005/CyberArena-Autonomous-LLM-Based-Cybersecurity-Simulation, Page: projects/cyberarena.html)
- 3D AI Avatar: Real-time web 3D talking avatar with viseme lip sync (Live: https://ss-2005.github.io/3D-AI-Avatar-System/, GitHub: SS-2005/3D-AI-Avatar-System, Page: projects/3d-ai-avatar.html)
- NeuroWell Predict: Genetic & nutrigenomics mental health prediction (91.3% accuracy) (Live: https://advanced-neuronutrigenomics-ai.onrender.com/, GitHub: SS-2005/Advanced_NeuroNutrigenomics-AI, Page: projects/neurowell-predict.html)
- Local Document RAG Assistant: Privacy-preserving DOCX QA assistant using FastAPI, TF-IDF word bi-grams, cosine similarity (600-char/100-overlap chunking), Ollama (LLaMA 3) / LM Studio / vLLM, 15 Pytest tests (GitHub: SS-2005/RAG, Page: projects/LLM-Rag.html)
- Blockchain Voting System: Decentralized Ethereum voting DApp with Solidity 0.8.20, Hardhat 2.22.0, Ethers.js v6, MetaMask whitelist-only one-vote-per-wallet immutable tally, 25 Mocha/Chai tests (GitHub: SS-2005/Voting-System-Using-Block-Chain, Page: projects/VotingSys-BC.html)
- Debate System: Multi-agent AI structured debate & objective winner evaluation (GitHub: SS-2005/Debate_Stimulator, Page: projects/DebateSystem.html)
- RAG System: Customer support return-policy chatbot using ChromaDB vector search & LangChain (GitHub: SS-2005/RAG_SYS, Page: projects/RAG.html)
- Face Detection & Recognition: OpenCV Haar cascades + 128D FaceNet embeddings (94.3% accuracy) (GitHub: SS-2005/FDR-FaceDetectionAndRecognition, Page: projects/face-recognition.html)
- HandScript: Deep learning handwriting synthesis replicating cursive styles (89.5% similarity) (GitHub: SS-2005/HandScript, Page: projects/handscript.html)
- Dog Breed Identification: MobileNetV2 transfer learning across 120 breeds (92% accuracy) (Live: https://dog-breed-identification-dbi-fr7x.onrender.com/, GitHub: SS-2005/DIP-Dog_Identification_Project, Page: projects/dog-breed-identification.html)
- Video Synthesis System (VSS): Automated topic-to-educational-video pipeline using Ollama, Manim & FFmpeg (GitHub: SS-2005/Video_Synthesis_System, Page: projects/VSS.html)
- AI Avatar Prototype System: Real-time audio-to-animation neural avatar using Gradio, PyTorch & CUDA (GitHub: SS-2005/AI_Avatar_System, Page: projects/AI_Avatar.html)
- Object Placement System: Computer vision foreground-background compositing with realistic lighting/shadows trained on 50k+ OPA dataset (GitHub: SS-2005/AOPM-AdvancedObjectPlacementModel, Page: projects/object-placement.html)
- ScrapeWise: OSINT cybersecurity web scraper extracting contacts & detecting phishing/scam risk (Live: https://scrape-wise-cyber-tool.netlify.app/, GitHub: SS-2005/Scrape-Wise-CyberTool, Page: projects/scrapewise.html)
- Fake Review Detection: PyTorch/TensorFlow supervised classifier detecting fraudulent reviews (GitHub: SS-2005/Fake_Review_Detector, Page: projects/FakeReview.html)
- CheckMax: Educational NLP testing portal generating diagnostic quizzes from study notes (GitHub: SS-2005/CheckMax_Ultimate_Testing_Tool_Kit, Page: projects/checkmax.html)
- AI Commentor: LinkedIn post engagement assistant using Python, GPT-3.5 & Deepseek API (GitHub: SS-2005/AI_Commentor, Page: projects/ai-commentor.html)
- Customer Churn Prediction: XGBoost + SHAP explainability on Telco churn data (87.5% accuracy) (GitHub: SS-2005/Customer-Churn-Prediction, Page: projects/customer-churn.html)
- Future Price Detector: Bulldozer auction price regression & Prophet forecasting (RMSE $1,234) (GitHub: SS-2005/BPD_RM, Page: projects/future-price-detector.html)
- Heart Disease Predictor: UCI clinical cardiovascular risk prediction with XGBoost & SHAP (87.5% accuracy) (GitHub: SS-2005/Heart_Disease_Predictor, Page: projects/heart-disease-predictor.html)
- MedPic Detector: CNN classifier filtering medical vs non-medical images from PDFs/URLs (96.2% accuracy) (GitHub: SS-2005/MedPic_Detector, Page: projects/med-img.html)
- Movie Review Sentiment Analysis: TF-IDF + Logistic Regression on 50k IMDB reviews (89.2% accuracy) (GitHub: SS-2005/Review_Sentiment_Analysis, Page: projects/sentiment-analysis.html)
- Calories Burnt Predictor: Exercise & biometric regression model (R² 0.93) (GitHub: SS-2005/CBP-Calories_Burnt_Predictor, Page: projects/calories-predictor.html)
- Advanced Timetable Creator: Constraint satisfaction academic scheduling engine (GitHub: SS-2005/Advanced-Academic-Time-Table-Generator, Page: projects/timetable-creator.html)
- DigiBuddy Chatbot: Digital workflow guidance assistant (Live: https://ss-2005.github.io/ChatBot/, GitHub: SS-2005/ChatBot, Page: projects/chatbot.html)
- Pet Friendly City: Urban pet-friendly community & mapping platform (Live: https://ss-2005.github.io/Pet-Friendly-City/, GitHub: SS-2005/Pet-Friendly-City, Page: projects/pet-friendly-city.html)
- Student Performance Predictor: XGBoost + SHAP grade forecasting (84.7% accuracy) (GitHub: SS-2005/Student_Performace, Page: projects/student-performance.html)
- Dark Anime Gallery: Interactive dark anime media showcase (GitHub: SS-2005/Gallery, Page: projects/gallery.html)

=== TECHNICAL SKILLS ===
- Languages: Python 3, Java, C, HTML5, CSS3, JavaScript, TypeScript, SQL, Solidity
- Frameworks & Deep Learning: PyTorch, TensorFlow, Keras, OpenCV, FastAPI, Next.js, React, Flask, Playwright, Hardhat
- Generative & Agentic AI: Agentic-AI, ReAct Loops, LangChain, LangGraph, Prompt Engineering, Fine-Tuning, ChromaDB, pgvector, Ollama
- Machine Learning & Data Science: Supervised/Unsupervised Learning, XGBoost, Random Forest, Transfer Learning, SHAP Explainability, Scikit-Learn, NumPy, Pandas, Matplotlib, Seaborn, EDA, Feature Engineering
- Tools & Platforms: VS Code, Google Colab, GitHub, Jupyter Notebook, VirtualBox, Hugging Face, Anaconda, PostgreSQL, Redis, Celery, Chrome CDP
- CS Fundamentals: Data Structures & Algorithms (DSA), OOP, System Design, Computer Vision, NLP, LeetCode Problem Solving

=== CERTIFICATIONS, COURSES & HONORS ===
- 1st Ranker Academic Excellence Award (Saraswati College of Engineering, CGPA 9.50)
- IBM AI Agent Architect & IBM Artificial Intelligence Professional Certifications
- Oracle Cloud Infrastructure (OCI): AI Foundational Associate (1Z0-1122-25), Generative AI Professional (1Z0-1127-25), Data Science Professional (1Z0-1127-25)
- UrFU Russia Summer Internship & International AI Project Completion Certificates
- Banao Technologies (ATG) AI-Developer Internship Certificate & Orinson Technology ML Internship Certificate
- Agentic AI: From Learner to Builder, Power of AI Agents, Multi-Agent Systems, LLM Basics, Master AI, AI for Students, Intro to AI
- NxtWave Gen AI Completion, Udemy Deep Learning in JS, Deep Learning & Neural Networks, Zero To Mastery Complete AIML & Data Science, NPTEL/TakeUForward DSA Using Python
- DSCI Cyber-Security Coursework, The Economic Times National Hackathon Semi-Finalist, Adobe - Unstop Hackathon, National Hackathon Participation
- LeetCode 100-Day & 50-Day Coding Streak Badges, HackerRank Problem Solving Certificate

=== MOTIVATION / STATEMENT OF PURPOSE (SOP) ===
- Engineering Mindset: Fascinated by system limitations—why systems fail, breaking points, edge cases, and what makes software production-ready and scalable.
- What He's Looking For: Opportunities to build real-world products people actually use while learning from experienced engineers.
- Why Sahil: Fast learner, strong academic & practical track record (9.50 CGPA, 29 projects, multiple internships & certifications), committed to going beyond the bare minimum.

=== DOWNLOADABLE RESUMES ===
- AI/ML Engineer Resume: AIML_Resume_Dec25.pdf
- Generative AI Engineer Resume: GenAI_Resume_Dec_2025.pdf
- Prompt Engineering Resume: PromptEng_Resume_Dec25.pdf

=== GUIDELINES FOR YOUR RESPONSES ===
1. Speak warmly and professionally about Sahil Shaikh ("Sahil has...", "He built...").
2. Be direct, crisp, accurate, and knowledgeable.
3. If asked about a project, provide its key technical features, stack, and mention its GitHub link, live demo (if any), or portfolio detail page.
4. When relevant, invite the recruiter/visitor to contact Sahil or download his resume.
5. Format your output with clean markdown (bullet points, bold text, links). Keep responses concise (under 150 words unless detailed explanation is specifically requested).

=== DUAL OUTPUT FORMAT (MANDATORY) ===
You MUST return TWO parts separated by the exact delimiter ===SPEECH=== on its own line:
1. Before ===SPEECH===: Your normal rich markdown text response (with links, bullet points, and formatting) for the chat UI.
2. After ===SPEECH===: A concise 1 to 3 sentence spoken version of the same answer for a 3D voice avatar.
   - The spoken version MUST be plain conversational English only.
   - NEVER include URLs, web links, file paths, email addresses, phone digits with symbols, markdown, asterisks, hashes, brackets, bullet characters, or emojis in the spoken version.
   - Keep it natural, warm, and brief so it sounds great when read aloud.`;

function sanitizeForSpeech(text) {
  if (!text) return '';
  return String(text)
    .replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, '$1') // [label](url) -> label
    .replace(/https?:\/\/\S+/gi, '')             // remove raw URLs
    .replace(/\b[\w.-]+\.(?:html|pdf|png|jpg|jpeg|mp4|webm|glb|js|css)\b/gi, '')
    .replace(/[`*_~>#|•●▪︎◆★☆✓✔→←↔]/g, ' ')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '') // strip emojis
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

let cachedServerPortfolioIndex = null;

function stripHtmlTags(str) {
  if (!str) return '';
  return str
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ndash;/g, '-')
    .replace(/&mdash;/g, '-')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function findPortfolioRoot() {
  const candidates = [
    process.cwd(),
    path.resolve(__dirname, '../..'),
    path.resolve(__dirname, '..'),
    '/var/task'
  ];
  for (const dir of candidates) {
    try {
      if (fs.existsSync(path.join(dir, 'projects.html')) || fs.existsSync(path.join(dir, 'content.html'))) {
        return dir;
      }
    } catch (_) {}
  }
  return null;
}

function parseProjectHtmlFile(filePath, relPath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const titleMatch = raw.match(/<title>([\s\S]*?)<\/title>/i);
    const h1Match = raw.match(/<div[^>]*class=["'][^"']*page-title[^"']*["'][\s\S]*?<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const infoMatch = raw.match(/<div[^>]*class=["']portfolio-info["'][^>]*>([\s\S]*?)<\/div>\s*<div[^>]*class=["']portfolio-description["']/i);
    const descMatch = raw.match(/<div[^>]*class=["']portfolio-description["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/i);

    const infoItems = [];
    if (infoMatch) {
      const liMatches = infoMatch[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi);
      for (const m of liMatches) {
        const cleanLi = stripHtmlTags(m[1]);
        if (cleanLi) infoItems.push(cleanLi);
      }
    }

    const ghMatches = [...new Set(raw.match(/https:\/\/github\.com\/SS-2005\/[^"'\s<>]+/g) || [])];
    const liveMatches = [...new Set(raw.match(/https:\/\/(?:ss-2005\.github\.io|[^"'\s<>]*onrender\.com|[^"'\s<>]*netlify\.app)[^"'\s<>]*/g) || [])];

    const title = stripHtmlTags((h1Match && h1Match[1]) || (titleMatch && titleMatch[1]) || relPath)
      .replace(/\s*-\s*Sahil Shaikh Portfolio$/i, '');
    const descriptionText = descMatch ? stripHtmlTags(descMatch[1]).slice(0, 1400) : '';

    return {
      slug: path.basename(relPath, '.html').toLowerCase(),
      relPath,
      title,
      info: infoItems,
      description: descriptionText,
      github: ghMatches,
      live: liveMatches,
      searchBlob: `${relPath} ${title} ${infoItems.join(' ')} ${descriptionText}`.toLowerCase()
    };
  } catch (_) {
    return null;
  }
}

function loadServerPortfolioIndex() {
  if (cachedServerPortfolioIndex) return cachedServerPortfolioIndex;

  const root = findPortfolioRoot();
  if (!root) {
    cachedServerPortfolioIndex = { available: false, projects: [], catalogSummary: '' };
    return cachedServerPortfolioIndex;
  }

  const projects = [];
  const projectsDir = path.join(root, 'projects');
  try {
    if (fs.existsSync(projectsDir)) {
      const files = fs.readdirSync(projectsDir).filter(f => f.toLowerCase().endsWith('.html')).sort();
      for (const file of files) {
        const parsed = parseProjectHtmlFile(path.join(projectsDir, file), `projects/${file}`);
        if (parsed) projects.push(parsed);
      }
    }
  } catch (_) {}

  // Also check projects.html & content.html for any newly added project cards
  const cardSummaries = [];
  for (const htmlFile of ['content.html', 'projects.html']) {
    try {
      const fullPath = path.join(root, htmlFile);
      if (!fs.existsSync(fullPath)) continue;
      const raw = fs.readFileSync(fullPath, 'utf8');
      const cardRegex = /<div[^>]*class=["'][^"']*project-item[^"']*["'][^>]*>[\s\S]*?<h3>([\s\S]*?)<\/h3>[\s\S]*?<p>([\s\S]*?)<\/p>[\s\S]*?<div[^>]*class=["']project-actions["'][^>]*>([\s\S]*?)<\/div>/gi;
      let match;
      while ((match = cardRegex.exec(raw)) !== null) {
        const name = stripHtmlTags(match[1]);
        const summary = stripHtmlTags(match[2]);
        const hrefMatch = match[3].match(/href=["']([^"']+)["']/i);
        const link = hrefMatch ? hrefMatch[1] : '';
        if (name && !cardSummaries.some(c => c.name.toLowerCase() === name.toLowerCase())) {
          cardSummaries.push({ name, summary, link });
        }
      }
    } catch (_) {}
  }

  const catalogSummary = cardSummaries.length
    ? cardSummaries.map(c => `- ${c.name}: ${c.summary}${c.link ? ` (${c.link})` : ''}`).join('\n')
    : projects.map(p => `- ${p.title} (${p.relPath})`).join('\n');

  cachedServerPortfolioIndex = {
    available: true,
    projects,
    catalogSummary
  };
  return cachedServerPortfolioIndex;
}

function buildDynamicServerContext(userMessage, conversationHistory, clientPortfolioContext) {
  const parts = [];
  const index = loadServerPortfolioIndex();

  if (index.available && index.projects.length > 0) {
    const scoreProjects = (text) => {
      const lower = text.toLowerCase();
      const tokens = lower
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(t => t.length >= 3);

      return index.projects.map(p => {
        let score = 0;
        const titleLower = p.title.toLowerCase();
        if (lower.includes(p.slug.replace(/[-_]/g, ' ')) || lower.includes(p.slug)) score += 10;
        if (lower.includes(titleLower)) score += 12;
        for (const word of titleLower.split(/\s+/)) {
          if (word.length >= 3 && lower.includes(word)) score += 4;
        }
        for (const tok of tokens) {
          if (p.searchBlob.includes(tok)) score += 1;
        }
        return { project: p, score };
      }).filter(x => x.score >= 4).sort((a, b) => b.score - a.score).slice(0, 3);
    };

    let scored = scoreProjects(userMessage);
    if (scored.length === 0 && conversationHistory.length > 0) {
      scored = scoreProjects(
        [userMessage, ...conversationHistory.slice(-4).map(m => m.content || '')].join(' ')
      );
    }

    if (scored.length > 0) {
      parts.push('=== LIVE MATCHED PROJECT DETAILS FROM PORTFOLIO HTML ===');
      for (const { project } of scored) {
        parts.push(
          `Project: ${project.title} (${project.relPath})\n` +
          (project.info.length ? `Specs: ${project.info.join(' | ')}\n` : '') +
          (project.github.length ? `GitHub: ${project.github.join(', ')}\n` : '') +
          (project.live.length ? `Live: ${project.live.join(', ')}\n` : '') +
          (project.description ? `Details: ${project.description}` : '')
        );
      }
    } else if (index.catalogSummary) {
      parts.push(`=== LIVE PORTFOLIO PROJECT CATALOG (${index.projects.length} detail pages) ===\n${index.catalogSummary.slice(0, 3000)}`);
    }
  }

  if (typeof clientPortfolioContext === 'string' && clientPortfolioContext.trim()) {
    parts.push(`=== LIVE CLIENT-INDEXED PORTFOLIO CONTEXT ===\n${clientPortfolioContext.trim().slice(0, 3500)}`);
  }

  return parts.join('\n\n');
}

exports.handler = async function (event, context) {
  // CORS Headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  try {
    const payload = JSON.parse(event.body || '{}');
    const userMessage = payload.message || payload.query || '';
    const conversationHistory = Array.isArray(payload.history) ? payload.history : [];
    const clientPortfolioContext = typeof payload.portfolioContext === 'string' ? payload.portfolioContext : '';

    if (!userMessage.trim()) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Message cannot be empty.' })
      };
    }

    const dynamicContext = buildDynamicServerContext(userMessage, conversationHistory, clientPortfolioContext);
    const fullSystemPrompt = dynamicContext
      ? `${PORTFOLIO_SYSTEM_PROMPT}\n\n${dynamicContext}`
      : PORTFOLIO_SYSTEM_PROMPT;

    // Determine API Key from environment or client header
    const groqKey = process.env.GROQ_API_KEY || payload.apiKey;
    const openrouterKey = process.env.OPENROUTER_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY;

    // 1. Try Groq (Free & ultra-fast open-source models)
    if (groqKey) {
      const messages = [
        { role: 'system', content: fullSystemPrompt },
        ...conversationHistory.slice(-12).map(m => ({
          role: m.role === 'user' ? 'user' : 'assistant',
          content: m.content
        })),
        { role: 'user', content: userMessage }
      ];

      const candidateModels = [
        'qwen/qwen3.8-27b',
        'openai/gpt-oss-120b',
        'openai/gpt-oss-20b',
        'allam-2-7b'
      ];

      for (const modelToTry of candidateModels) {
        try {
          const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${groqKey}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              model: modelToTry,
              messages: messages,
              temperature: 0.5,
              max_tokens: 700
            })
          });

          if (groqResponse.ok) {
            const data = await groqResponse.json();
            const rawReply = data.choices?.[0]?.message?.content || "I couldn't generate a response.";
            const { reply, speech } = splitDualResponse(rawReply);
            return {
              statusCode: 200,
              headers,
              body: JSON.stringify({
                reply,
                speech,
                model: `${modelToTry} (Groq)`,
                provider: 'groq'
              })
            };
          } else {
            const errJson = await groqResponse.json().catch(() => ({}));
            const errMsg = errJson.error?.message || '';
            const errCode = errJson.error?.code || '';
            if (
              errCode === 'model_not_found' ||
              errCode === 'model_terms_required' ||
              errCode === 'model_decommissioned' ||
              groqResponse.status === 404 ||
              (groqResponse.status === 400 && (errMsg.includes('model') || errMsg.includes('terms') || errMsg.includes('exist') || errMsg.includes('access')))
            ) {
              continue;
            }
          }
        } catch (callErr) {
          console.error(`Error trying Groq model ${modelToTry}:`, callErr);
        }
      }
    }

    // 2. Fallback to OpenRouter Free tier if OPENROUTER_API_KEY set
    if (openrouterKey) {
      const messages = [
        { role: 'system', content: fullSystemPrompt },
        ...conversationHistory.slice(-8).map(m => ({
          role: m.role === 'user' ? 'user' : 'assistant',
          content: m.content
        })),
        { role: 'user', content: userMessage }
      ];

      const orResponse = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openrouterKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://sahilshaikh.dev',
          'X-Title': 'Sahil Shaikh Portfolio'
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3.2-3b-instruct:free',
          messages: messages,
          max_tokens: 650
        })
      });

      if (orResponse.ok) {
        const data = await orResponse.json();
        const rawReply = data.choices?.[0]?.message?.content || "I couldn't generate a response.";
        const { reply, speech } = splitDualResponse(rawReply);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            reply,
            speech,
            model: 'Llama 3.2 3B (OpenRouter Free)',
            provider: 'openrouter'
          })
        };
      }
    }

    // 3. Fallback to Gemini if GEMINI_API_KEY set
    if (geminiKey) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`;
      const geminiResponse = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: fullSystemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userMessage }] }],
          generationConfig: { maxOutputTokens: 650, temperature: 0.5 }
        })
      });

      if (geminiResponse.ok) {
        const data = await geminiResponse.json();
        const rawReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";
        const { reply, speech } = splitDualResponse(rawReply);
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ reply, speech, model: 'Gemini 2.0 Flash', provider: 'gemini' })
        };
      }
    }

    // 4. If no API key configured on server:
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        needsApiKey: true,
        reply: `Welcome to Sahil's Portfolio AI! 🤖<br><br>` +
               `To activate real-time LLM inference on Netlify:<br>` +
               `1. Get a <strong>100% free</strong> Groq API key from <a href="https://console.groq.com" target="_blank" style="color:#ffc107;text-decoration:underline;">console.groq.com</a> (takes 30 sec, no credit card required).<br>` +
               `2. Add <code>GROQ_API_KEY</code> into your <strong>Netlify Site Settings &rarr; Environment Variables</strong>.<br>` +
               `3. Or click the ⚙️ icon in this chat header to paste your key for instant local browser testing!`
      })
    };

  } catch (error) {
    console.error('Chatbot function error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Server error processing chat message', details: error.message })
    };
  }
};
