/* ResumeLens — AI Resume Analyzer + Job Match
   Built by Muhammad Sufyan.
   100% client-side: no API key, no uploads, works from a static server or file://.
   The analysis engine (analyzeResume) is a pure function, so an AI API
   (e.g. OpenAI) can be plugged in later to enrich suggestions — see README. */
(function () {
  "use strict";

  /* ================= Skill dictionary =================
     canonical name -> aliases (all matched case-insensitively, whole-word).
     200+ terms across web, mobile, AI/data, cloud, tools and soft skills. */
  var SKILLS = {
    /* languages */
    "JavaScript": ["js", "javascript", "ecmascript"], "TypeScript": ["ts", "typescript"],
    "Python": ["python"], "Java": ["java"], "C++": ["c++", "cpp"], "C#": ["c#", "csharp"],
    "C": ["c language"], "PHP": ["php"], "Ruby": ["ruby"], "Go": ["golang", "go language"],
    "Rust": ["rust"], "Swift": ["swift"], "Kotlin": ["kotlin"], "Dart": ["dart"],
    "SQL": ["sql"], "HTML": ["html", "html5"], "CSS": ["css", "css3"], "Sass": ["sass", "scss"],
    "R": ["r language"], "Scala": ["scala"], "Perl": ["perl"], "Bash": ["bash", "shell scripting"],
    /* frontend */
    "React": ["react", "react.js", "reactjs"], "React Native": ["react native"],
    "Next.js": ["next.js", "nextjs"], "Vue.js": ["vue", "vue.js", "vuejs"],
    "Nuxt": ["nuxt", "nuxt.js"], "Angular": ["angular", "angularjs"], "Svelte": ["svelte"],
    "Redux": ["redux"], "Tailwind CSS": ["tailwind", "tailwind css"], "Bootstrap": ["bootstrap"],
    "Material UI": ["material ui", "mui"], "jQuery": ["jquery"], "Three.js": ["three.js", "threejs"],
    "GSAP": ["gsap"], "Webpack": ["webpack"], "Vite": ["vite"], "Responsive Design": ["responsive design", "responsive"],
    "UI/UX": ["ui/ux", "ux design", "ui design"], "Figma": ["figma"],
    /* backend */
    "Node.js": ["node", "node.js", "nodejs"], "Express.js": ["express", "express.js", "expressjs"],
    "NestJS": ["nestjs", "nest.js"], "Django": ["django"], "Flask": ["flask"], "FastAPI": ["fastapi"],
    "Spring Boot": ["spring boot", "spring"], "Laravel": ["laravel"], ".NET": [".net", "dotnet", "asp.net"],
    "Ruby on Rails": ["rails", "ruby on rails"], "GraphQL": ["graphql"], "REST API": ["rest api", "restful", "rest apis"],
    "gRPC": ["grpc"], "WebSockets": ["websocket", "websockets", "socket.io"],
    "Microservices": ["microservices", "microservice"], "Authentication": ["authentication", "jwt", "oauth"],
    "MERN Stack": ["mern"], "MEAN Stack": ["mean stack"],
    /* mobile */
    "Flutter": ["flutter"], "Android": ["android"], "iOS": ["ios"],
    "Android Studio": ["android studio"], "Xcode": ["xcode"], "Expo": ["expo"],
    /* databases */
    "MongoDB": ["mongodb", "mongo"], "MySQL": ["mysql"], "PostgreSQL": ["postgresql", "postgres"],
    "SQLite": ["sqlite"], "Redis": ["redis"], "Firebase": ["firebase", "firestore"],
    "Supabase": ["supabase"], "Oracle": ["oracle"], "SQL Server": ["sql server", "mssql"],
    "Cassandra": ["cassandra"], "DynamoDB": ["dynamodb"], "Elasticsearch": ["elasticsearch"],
    "Prisma": ["prisma"], "Mongoose": ["mongoose"], "Sequelize": ["sequelize"],
    /* AI / data */
    "Machine Learning": ["machine learning", "ml"], "Deep Learning": ["deep learning"],
    "Artificial Intelligence": ["artificial intelligence", "ai"], "OpenAI API": ["openai", "openai api", "gpt", "chatgpt"],
    "TensorFlow": ["tensorflow"], "PyTorch": ["pytorch"], "scikit-learn": ["scikit-learn", "sklearn"],
    "Pandas": ["pandas"], "NumPy": ["numpy"], "Data Analysis": ["data analysis", "data analytics"],
    "Data Science": ["data science"], "NLP": ["nlp", "natural language processing"],
    "Computer Vision": ["computer vision", "opencv"], "Prompt Engineering": ["prompt engineering"],
    "LLM": ["llm", "large language model", "large language models"], "LangChain": ["langchain"],
    "Power BI": ["power bi"], "Tableau": ["tableau"], "Excel": ["excel", "microsoft excel"],
    "Statistics": ["statistics", "statistical analysis"],
    /* cloud / devops */
    "AWS": ["aws", "amazon web services"], "Azure": ["azure", "microsoft azure"],
    "Google Cloud": ["gcp", "google cloud"], "Docker": ["docker"], "Kubernetes": ["kubernetes", "k8s"],
    "CI/CD": ["ci/cd", "continuous integration", "continuous deployment"],
    "Git": ["git"], "GitHub": ["github"], "GitLab": ["gitlab"], "Linux": ["linux"],
    "Nginx": ["nginx"], "Vercel": ["vercel"], "Netlify": ["netlify"], "Heroku": ["heroku"],
    "Terraform": ["terraform"], "Jenkins": ["jenkins"], "GitHub Actions": ["github actions"],
    /* testing / quality */
    "Jest": ["jest"], "Cypress": ["cypress"], "Selenium": ["selenium"], "Unit Testing": ["unit testing", "unit tests"],
    "TDD": ["tdd", "test driven development", "test-driven development"], "Postman": ["postman"],
    /* tools / process */
    "Agile": ["agile"], "Scrum": ["scrum"], "Jira": ["jira"], "WordPress": ["wordpress"],
    "Shopify": ["shopify"], "SEO": ["seo"], "Photoshop": ["photoshop"], "Illustrator": ["illustrator"],
    "Canva": ["canva"], "VS Code": ["vs code", "visual studio code"], "Notion": ["notion"], "Slack": ["slack"],
    "Data Structures": ["data structures", "dsa"], "Algorithms": ["algorithms"],
    "OOP": ["oop", "object oriented programming", "object-oriented programming"],
    "System Design": ["system design"], "Debugging": ["debugging"],
    /* soft / business */
    "Communication": ["communication"], "Teamwork": ["teamwork", "team player", "collaboration"],
    "Leadership": ["leadership"], "Problem Solving": ["problem solving", "problem-solving"],
    "Time Management": ["time management"], "Project Management": ["project management"],
    "Customer Support": ["customer support", "customer service"], "Sales": ["sales"],
    "Marketing": ["marketing", "digital marketing"], "Content Writing": ["content writing"],
    "Public Speaking": ["public speaking"], "Mentoring": ["mentoring", "mentorship"],
    "Critical Thinking": ["critical thinking"], "Adaptability": ["adaptability", "adaptable"],
    "Attention to Detail": ["attention to detail"], "English": ["english"], "Urdu": ["urdu"],
    /* more languages / frameworks */
    "Objective-C": ["objective-c"], "Elixir": ["elixir"], "Haskell": ["haskell"], "Julia": ["julia"],
    "MATLAB": ["matlab"], "Solidity": ["solidity"], "Groovy": ["groovy"],
    "Redux Toolkit": ["redux toolkit"], "Zustand": ["zustand"], "React Query": ["react query", "tanstack query"],
    "Axios": ["axios"], "Babel": ["babel"], "ESLint": ["eslint"], "Storybook": ["storybook"],
    "Playwright": ["playwright"], "Vitest": ["vitest"], "Mocha": ["mocha"],
    "Fastify": ["fastify"], "Koa": ["koa"], "Strapi": ["strapi"], "Sanity": ["sanity cms", "sanity.io"],
    "WooCommerce": ["woocommerce"], "Webflow": ["webflow"], "Framer": ["framer"],
    "Unity": ["unity"], "Unreal Engine": ["unreal engine", "unreal"], "Blender": ["blender"],
    "After Effects": ["after effects"], "Premiere Pro": ["premiere pro"],
    /* platforms / services */
    "Appwrite": ["appwrite"], "PocketBase": ["pocketbase"], "Auth0": ["auth0"], "Clerk": ["clerk auth"],
    "Stripe": ["stripe"], "PayPal": ["paypal"], "Twilio": ["twilio"], "SendGrid": ["sendgrid"],
    "Google Analytics": ["google analytics"], "Salesforce": ["salesforce"], "HubSpot": ["hubspot"],
    "Zapier": ["zapier"], "Airtable": ["airtable"], "Cloudflare": ["cloudflare"],
    "DigitalOcean": ["digitalocean", "digital ocean"], "Ansible": ["ansible"],
    "Prometheus": ["prometheus"], "Grafana": ["grafana"], "Sentry": ["sentry"],
    "RabbitMQ": ["rabbitmq"], "Kafka": ["kafka"], "WebRTC": ["webrtc"],
    /* concepts */
    "Blockchain": ["blockchain", "web3"], "Cybersecurity": ["cybersecurity", "cyber security"],
    "Penetration Testing": ["penetration testing", "pentesting"], "IoT": ["iot", "internet of things"],
    "AR/VR": ["ar/vr", "augmented reality", "virtual reality"], "Game Development": ["game development"],
    "PWA": ["pwa", "progressive web app"], "SSR": ["ssr", "server side rendering", "server-side rendering"],
    "Accessibility": ["accessibility", "a11y", "wcag"], "Web Performance": ["web performance", "performance optimization"],
    "API Design": ["api design"], "Database Design": ["database design"], "Caching": ["caching"],
    "Wireframing": ["wireframing", "wireframes"], "Prototyping": ["prototyping"],
    "Design Systems": ["design system", "design systems"], "A/B Testing": ["a/b testing"],
    "Video Editing": ["video editing"], "Social Media Marketing": ["social media marketing"],
    "Email Marketing": ["email marketing"], "Data Entry": ["data entry"],
    "Accounting": ["accounting"], "Human Resources": ["human resources", "hr management"]
  };

  var ACTION_VERBS = ["built","developed","designed","implemented","created","launched","shipped","delivered",
    "improved","increased","reduced","optimized","automated","led","managed","engineered","architected",
    "integrated","deployed","migrated","refactored","achieved","generated","drove","spearheaded",
    "streamlined","enhanced","resolved","mentored","collaborated","presented","analyzed","tested",
    "maintained","scaled","secured","accelerated","cut","grew","won","published","trained","prototyped"];

  /* ================= helpers ================= */
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function norm(text) { return " " + String(text || "").toLowerCase().replace(/\s+/g, " ") + " "; }
  function words(text) { return (String(text || "").trim().match(/\S+/g) || []).length; }

  /* Pre-compile one regex per skill (aliases, longest first). */
  var SKILL_MATCHERS = Object.keys(SKILLS).map(function (name) {
    var aliases = SKILLS[name].slice().sort(function (a, b) { return b.length - a.length; });
    var pattern = aliases.map(escRe).join("|");
    return { name: name, re: new RegExp("(?:^|[^a-z0-9+#.])(" + pattern + ")(?=$|[^a-z0-9+#])", "i") };
  });

  function detectSkills(text) {
    var t = norm(text);
    var found = [];
    SKILL_MATCHERS.forEach(function (m) { if (m.re.test(t)) found.push(m.name); });
    return found;
  }

  function countSyllables(word) {
    word = word.toLowerCase().replace(/[^a-z]/g, "");
    if (!word) return 0;
    if (word.length <= 3) return 1;
    var groups = word.replace(/(?:[^laeiouy]e|ed|es)$/, "").match(/[aeiouy]{1,2}/g);
    return Math.max(1, groups ? groups.length : 1);
  }

  /* ================= analysis engine (pure, testable) ================= */
  function analyzeResume(resumeText, jdText) {
    var resume = String(resumeText || ""), jd = String(jdText || "");
    var lower = resume.toLowerCase();
    var resumeSkills = detectSkills(resume);
    var jdSkills = detectSkills(jd);
    var hasJD = words(jd) >= 20 && jdSkills.length > 0;
    var matched = jdSkills.filter(function (s) { return resumeSkills.indexOf(s) !== -1; });
    var missing = jdSkills.filter(function (s) { return resumeSkills.indexOf(s) === -1; });
    var keywordPct = hasJD ? Math.round((matched.length / jdSkills.length) * 100) : null;

    /* --- sections & contact --- */
    var hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resume);
    var hasPhone = /(\+?\d[\d\s\-()]{7,}\d)/.test(resume);
    var hasLinkedIn = /linkedin\.com/i.test(resume);
    var hasGitHub = /github\.com/i.test(resume);
    var sections = [
      { key: "experience", label: "Experience section", ok: /\b(experience|employment|work history|internship|intern)\b/.test(lower),
        tip: "Add an “Experience” heading — ATS parsers look for it by name." },
      { key: "education", label: "Education section", ok: /\b(education|university|college|bachelor|master|degree|bs |b\.s|ms |m\.s)\b/.test(lower),
        tip: "Add an “Education” section with your degree and university." },
      { key: "skills", label: "Skills section", ok: /\b(skills|technologies|tech stack|technical skills)\b/.test(lower) || resumeSkills.length >= 6,
        tip: "Add a dedicated “Skills” section listing your stack as plain keywords." },
      { key: "projects", label: "Projects section", ok: /\b(projects|portfolio|built|developed)\b/.test(lower),
        tip: "Add a “Projects” section — for students/juniors this is your strongest proof." },
      { key: "contact", label: "Contact details", ok: hasEmail || hasPhone,
        tip: "Add a professional email (and phone) at the top of your resume." }
    ];
    var sectionsOk = sections.filter(function (s) { return s.ok; }).length;

    /* --- impact language --- */
    var verbHits = ACTION_VERBS.filter(function (v) {
      return new RegExp("\\b" + v + "\\b", "i").test(resume);
    });
    var quantified = (resume.match(/(\d+\s?%|\$\s?\d|\d+\+?\s?(users|customers|clients|downloads|requests|ms|seconds|minutes|hours|days|projects|repos|stars)|\b\d{2,}\b)/gi) || []).length;

    /* --- length & readability --- */
    var wc = words(resume);
    var sentences = resume.split(/[.!?\n]+/).filter(function (s) { return words(s) >= 3; });
    var avgSentence = sentences.length ? wc / sentences.length : wc;
    var syllables = (resume.match(/[A-Za-z]+/g) || []).reduce(function (a, w) { return a + countSyllables(w); }, 0);
    var flesch = wc && sentences.length
      ? Math.round(206.835 - 1.015 * (wc / sentences.length) - 84.6 * (syllables / wc)) : 0;
    flesch = Math.max(0, Math.min(100, flesch));

    /* --- scoring (100 pts) --- */
    var keywordPts, keywordMax = 40;
    if (hasJD) keywordPts = Math.round((matched.length / jdSkills.length) * keywordMax);
    else keywordPts = Math.min(34, Math.round(resumeSkills.length * 1.8)); /* breadth fallback */

    var sectionPts = Math.round((sectionsOk / sections.length) * 20) +
      (hasEmail ? 2 : 0) + (hasPhone ? 1 : 0) + (hasLinkedIn ? 1 : 0) + (hasGitHub ? 1 : 0);
    sectionPts = Math.min(25, sectionPts);

    var impactPts = Math.min(12, verbHits.length * 1.5) + Math.min(8, quantified * 2);
    impactPts = Math.round(Math.min(20, impactPts));

    var lengthPts;
    if (wc >= 350 && wc <= 900) lengthPts = 9;
    else if (wc >= 250 && wc < 350) lengthPts = 7;
    else if (wc > 900 && wc <= 1200) lengthPts = 7;
    else if (wc >= 150) lengthPts = 4;
    else lengthPts = 1;
    var readPts = flesch >= 45 && flesch <= 85 ? 6 : (flesch >= 30 ? 4 : 2);
    if (avgSentence > 28) readPts = Math.max(1, readPts - 2);
    var lengthTotal = Math.min(15, lengthPts + readPts);

    var total = Math.max(0, Math.min(100, keywordPts + sectionPts + impactPts + lengthTotal));

    /* --- checks list --- */
    function status(ok, warn) { return ok ? "pass" : (warn ? "warn" : "fail"); }
    var checks = sections.map(function (s) {
      return { label: s.label, status: status(s.ok, false),
        detail: s.ok ? "Found" : "Missing" };
    });
    checks.push({ label: "Email address", status: status(hasEmail, false), detail: hasEmail ? "Found" : "Not found" });
    checks.push({ label: "LinkedIn / GitHub links", status: status(hasLinkedIn && hasGitHub, hasLinkedIn || hasGitHub),
      detail: [hasLinkedIn ? "LinkedIn ✓" : "LinkedIn ✗", hasGitHub ? "GitHub ✓" : "GitHub ✗"].join(" · ") });
    checks.push({ label: "Action verbs", status: status(verbHits.length >= 6, verbHits.length >= 3),
      detail: verbHits.length + " strong verbs" + (verbHits.length ? " (" + verbHits.slice(0, 5).join(", ") + "…)" : "") });
    checks.push({ label: "Quantified achievements", status: status(quantified >= 3, quantified >= 1),
      detail: quantified + " numbers/metrics found" });
    checks.push({ label: "Resume length", status: status(wc >= 350 && wc <= 900, wc >= 250 && wc <= 1200),
      detail: wc + " words (ideal 350–900)" });
    checks.push({ label: "Readability", status: status(flesch >= 45, flesch >= 30),
      detail: "Flesch score " + flesch + " · ~" + Math.round(avgSentence) + " words/sentence" });

    /* --- suggestions (prioritised, concrete) --- */
    var suggestions = [];
    if (hasJD && missing.length) {
      suggestions.push("This job asks for <b>" + missing.slice(0, 4).join(", ") + "</b>" +
        (missing.length > 4 ? " and " + (missing.length - 4) + " more skills" : "") +
        " that your resume doesn't mention. Add the ones you truly have — inside a project bullet, not just the skills list.");
    }
    if (!hasJD) suggestions.push("Paste the <b>job description</b> next time — keyword match is worth 40 of 100 points and is how most ATS filters rank you.");
    sections.forEach(function (s) { if (!s.ok) suggestions.push(s.tip); });
    if (!hasLinkedIn || !hasGitHub) suggestions.push("Add your <b>" + (!hasLinkedIn && !hasGitHub ? "LinkedIn and GitHub URLs" : (!hasLinkedIn ? "LinkedIn URL" : "GitHub URL")) + "</b> to the header — recruiters click them before reading.");
    if (verbHits.length < 6) suggestions.push("Start bullets with strong action verbs — <b>Built, Shipped, Reduced, Automated, Led</b> — instead of “Responsible for…”.");
    if (quantified < 3) suggestions.push("Quantify impact: add numbers like <b>“cut load time 40%”</b>, <b>“500+ users”</b> or <b>“17 public repos”</b>. Numbers are what recruiters remember.");
    if (wc < 350) suggestions.push("Your resume is short (" + wc + " words). Expand project bullets: what you built, the stack, and the result — aim for <b>350–900 words</b>.");
    if (wc > 900) suggestions.push("Your resume is long (" + wc + " words). Trim to the most relevant experience — <b>350–900 words</b> reads best.");
    if (flesch < 45) suggestions.push("Sentences are dense (readability " + flesch + "). Shorten bullets to one idea each — recruiters scan in ~7 seconds.");
    if (hasJD && keywordPct >= 75) suggestions.push("Strong keyword match (" + keywordPct + "%) — mirror the job title and top 3 skills in your summary line to lock it in.");
    if (!suggestions.length) suggestions.push("Excellent — this resume is in great shape for this role. Tailor the summary line to the company and apply with confidence.");

    var verdict = total >= 85 ? "Excellent — interview-ready for this role. 🎉"
      : total >= 70 ? "Strong resume — a few fixes from excellent."
      : total >= 55 ? "Decent base — the fixes below will lift you fast."
      : total >= 40 ? "Needs work — ATS filters may be screening you out."
      : "High risk — rebuild using the fix list below.";

    return {
      total: total, verdict: verdict, hasJD: hasJD, keywordPct: keywordPct,
      matched: matched, missing: missing, resumeSkills: resumeSkills, jdSkills: jdSkills,
      breakdown: [
        { label: hasJD ? "Keyword match" : "Skill breadth (no JD)", pts: keywordPts, max: 40 },
        { label: "Sections & contact", pts: sectionPts, max: 25 },
        { label: "Impact language", pts: impactPts, max: 20 },
        { label: "Length & readability", pts: lengthTotal, max: 15 }
      ],
      checks: checks, suggestions: suggestions.slice(0, 7),
      stats: { words: wc, skills: resumeSkills.length, verbs: verbHits.length, quantified: quantified, flesch: flesch }
    };
  }

  function buildReport(r) {
    var lines = [];
    lines.push("AI RESUME ANALYZER + JOB MATCH — REPORT");
    lines.push("Built by Muhammad Sufyan · https://github.com/Sufyan2256462");
    lines.push("----------------------------------------");
    lines.push("ATS score: " + r.total + "/100 — " + r.verdict.replace(/\s*🎉/, ""));
    if (r.hasJD) lines.push("Keyword match: " + r.keywordPct + "% (" + r.matched.length + "/" + r.jdSkills.length + " job skills)");
    lines.push("");
    lines.push("Score breakdown:");
    r.breakdown.forEach(function (b) { lines.push("  - " + b.label + ": " + b.pts + "/" + b.max); });
    lines.push("");
    lines.push("Matched skills: " + (r.matched.join(", ") || "—"));
    lines.push("Missing skills: " + (r.missing.join(", ") || "—"));
    lines.push("");
    lines.push("Checks:");
    r.checks.forEach(function (c) {
      lines.push("  [" + (c.status === "pass" ? "PASS" : c.status === "warn" ? "WARN" : "FAIL") + "] " + c.label + " — " + c.detail);
    });
    lines.push("");
    lines.push("Fix these first:");
    r.suggestions.forEach(function (s, i) { lines.push("  " + (i + 1) + ". " + s.replace(/<[^>]+>/g, "")); });
    lines.push("");
    lines.push("Stats: " + r.stats.words + " words · " + r.stats.skills + " skills detected · " +
      r.stats.verbs + " action verbs · " + r.stats.quantified + " metrics · readability " + r.stats.flesch);
    return lines.join("\n");
  }

  /* ================= sample data ================= */
  var SAMPLE_RESUME = [
    "Muhammad Sufyan",
    "Full-Stack Web & App Developer — Islamabad, Pakistan",
    "Email: sufyan.dev@example.com | Phone: +92 300 1234567",
    "LinkedIn: linkedin.com/in/m-sufyan-80750a2b0 | GitHub: github.com/Sufyan2256462",
    "",
    "SUMMARY",
    "CS student and App Development Intern at NEi, passionate about Web & App Development.",
    "I build MERN stack web apps, Flutter mobile apps and AI-powered experiences with Firebase",
    "and OpenAI API integration. 17 public repositories on GitHub and shipping projects daily.",
    "Known for clear communication, teamwork and structured problem solving, I enjoy turning",
    "trending product ideas into working, deployed software that real users can try.",
    "",
    "SKILLS",
    "JavaScript, TypeScript, React, Node.js, Express.js, MongoDB, Flutter, Dart, Firebase,",
    "REST API, HTML, CSS, Tailwind CSS, Git, GitHub, OpenAI API, Three.js, GSAP, WordPress",
    "",
    "EXPERIENCE",
    "App Development Intern — NEi",
    "- Developed cross-platform mobile features with Flutter and Firebase for production apps.",
    "- Integrated REST APIs and reduced screen load time by 35% through caching and lazy loading.",
    "- Collaborated with a remote team using Git and GitHub, shipping 12+ features on schedule.",
    "- Worked in an agile sprint cycle: daily standups, code reviews and weekly demos to stakeholders.",
    "- Deployed web builds to Vercel with preview links for every pull request, cutting review time by 50%.",
    "- Wrote documentation and onboarding notes that helped 4 new interns get productive in their first week.",
    "",
    "PROJECTS",
    "Apecify Social Media Mini — Built a mini social network with Express.js, MongoDB and",
    "vanilla JavaScript: posts, profiles and interactions, deployed for 200+ test users.",
    "Apecify School Management System — Full-stack React + Node.js dashboard managing students,",
    "classes and school operations for 3 schools.",
    "Mood-Bot — AI chatbot that detects mood from text and replies with GPT-powered responses.",
    "3D Creator Studio — TypeScript + Three.js creative studio for building 3D content in browser.",
    "Medical Billing Smart Scanner — Smart scanner turning paper bills into structured data,",
    "cutting manual entry time by 60%.",
    "Quiz Generator using AI — Flutter app generating quizzes instantly with the OpenAI API.",
    "3D Motion Portfolio — Three.js and GSAP portfolio with animated project cards, deployed on",
    "Vercel and updated daily with new builds; 6 featured projects with live demos and source code.",
    "AI Resume Analyzer — Browser-based tool scoring resumes against job descriptions with keyword",
    "matching across 200+ skills, skill-gap detection and concrete improvement suggestions.",
    "",
    "EDUCATION",
    "BS Computer Science — in progress. Certifications: Android Application Development (NAVTTC),",
    "Spoken English (NAVTTC)."
  ].join("\n");

  var SAMPLE_JD = [
    "Full-Stack Developer (MERN) — Remote",
    "",
    "We are hiring a Full-Stack Developer to build and scale our web platform.",
    "",
    "Requirements:",
    "- Strong JavaScript and TypeScript with React and Next.js on the frontend",
    "- Node.js and Express.js APIs, REST API design, authentication with JWT",
    "- MongoDB and PostgreSQL, Redis caching is a plus",
    "- Experience with Docker, CI/CD and deploying on AWS or Vercel",
    "- Git and GitHub workflow, unit testing with Jest",
    "- Bonus: Flutter or React Native, Firebase, GraphQL, OpenAI API / AI features",
    "- Excellent communication, teamwork and problem solving skills",
    "",
    "You will own features end to end, write clean tested code, and ship fast with a small agile team."
  ].join("\n");

  /* ================= browser UI ================= */
  if (typeof document === "undefined") {
    if (typeof module !== "undefined" && module.exports) {
      module.exports = { analyzeResume: analyzeResume, detectSkills: detectSkills,
        buildReport: buildReport, SAMPLE_RESUME: SAMPLE_RESUME, SAMPLE_JD: SAMPLE_JD,
        skillCount: Object.keys(SKILLS).length };
    }
    return;
  }

  function $(id) { return document.getElementById(id); }
  var resumeInput = $("resume-input"), jdInput = $("jd-input"), status = $("status");
  var lastResult = null;

  function setStatus(msg, ok) {
    status.textContent = msg || "";
    status.classList.toggle("ok", !!ok);
  }
  function updateCounts() {
    $("resume-count").textContent = words(resumeInput.value) + " words";
    $("jd-count").textContent = words(jdInput.value) + " words";
  }
  resumeInput.addEventListener("input", updateCounts);
  jdInput.addEventListener("input", updateCounts);
  updateCounts();

  function loadSample(scroll) {
    resumeInput.value = SAMPLE_RESUME;
    jdInput.value = SAMPLE_JD;
    updateCounts();
    setStatus("Sample loaded — press Analyze. ✨", true);
    if (scroll) $("analyzer").scrollIntoView({ behavior: "smooth" });
  }
  $("btn-sample").addEventListener("click", function () { loadSample(false); });
  $("btn-sample-hero").addEventListener("click", function () { loadSample(true); });
  $("btn-clear-resume").addEventListener("click", function () { resumeInput.value = ""; updateCounts(); resumeInput.focus(); });
  $("btn-clear-jd").addEventListener("click", function () { jdInput.value = ""; updateCounts(); jdInput.focus(); });

  /* --- file upload: .txt directly, .pdf via pdf.js (local extraction) --- */
  $("file-input").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    var hint = $("file-hint");
    if (/\.txt$/i.test(file.name) || file.type === "text/plain") {
      file.text().then(function (text) {
        resumeInput.value = text; updateCounts();
        hint.textContent = "Loaded " + file.name + " (" + words(text) + " words).";
        setStatus("Resume loaded from file. ✅", true);
      }).catch(function () { setStatus("Could not read that file — try pasting the text instead."); });
      return;
    }
    if (/\.pdf$/i.test(file.name) || file.type === "application/pdf") {
      if (!window.pdfjsLib) {
        setStatus("PDF reader is still loading (or blocked offline) — wait a second and retry, or paste the text.");
        return;
      }
      hint.textContent = "Extracting text from " + file.name + " locally…";
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      file.arrayBuffer().then(function (buf) {
        return window.pdfjsLib.getDocument({ data: buf }).promise;
      }).then(function (pdf) {
        var pages = [];
        var chain = Promise.resolve();
        for (var i = 1; i <= pdf.numPages; i++) {
          (function (pageNum) {
            chain = chain.then(function () { return pdf.getPage(pageNum); })
              .then(function (page) { return page.getTextContent(); })
              .then(function (tc) {
                pages.push(tc.items.map(function (it) { return it.str; }).join(" "));
              });
          })(i);
        }
        return chain.then(function () { return pages.join("\n\n"); });
      }).then(function (text) {
        if (words(text) < 20) {
          hint.textContent = "That PDF seems to be scanned/image-based — no selectable text found.";
          setStatus("No text could be extracted from that PDF. Paste your resume text instead.");
          return;
        }
        resumeInput.value = text; updateCounts();
        hint.textContent = "Extracted " + words(text) + " words from " + file.name + " (locally, nothing uploaded).";
        setStatus("Resume extracted from PDF. ✅", true);
      }).catch(function () {
        hint.textContent = "PDF extraction failed for " + file.name + ".";
        setStatus("Could not read that PDF — try a .txt file or paste the text.");
      });
      return;
    }
    setStatus("Please upload a .txt or .pdf file.");
  });

  /* --- render results --- */
  function chips(el, list, cls, emptyMsg) {
    el.innerHTML = list.length
      ? list.map(function (s, i) {
          return '<span class="chip ' + cls + '" style="animation-delay:' + (i * 35) + 'ms">' +
            s.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span>";
        }).join("")
      : '<span class="chips-empty">' + emptyMsg + "</span>";
  }

  function render(r) {
    lastResult = r;
    $("empty-state").hidden = true;
    var results = $("results");
    results.hidden = false;

    /* gauge + count-up */
    var fill = $("gauge-fill"), num = $("score-number");
    var circumference = 527.8;
    fill.style.stroke = r.total >= 70 ? "#3dffb0" : r.total >= 55 ? "#00d4ff" : r.total >= 40 ? "#ffb35c" : "#ff5ca8";
    requestAnimationFrame(function () {
      fill.style.strokeDashoffset = String(circumference * (1 - r.total / 100));
    });
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / 1300);
      num.textContent = String(Math.round(r.total * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    $("verdict").textContent = r.verdict;

    $("breakdown").innerHTML = r.breakdown.map(function (b) {
      var pct = Math.round((b.pts / b.max) * 100);
      return '<div class="bar-row"><div class="bar-label"><span>' + b.label + "</span><b>" +
        b.pts + " / " + b.max + '</b></div><div class="bar"><div class="bar-fill" data-w="' + pct + '"></div></div></div>';
    }).join("");
    requestAnimationFrame(function () {
      document.querySelectorAll(".bar-fill").forEach(function (bar) {
        bar.style.width = bar.getAttribute("data-w") + "%";
      });
    });

    $("mini-stats").innerHTML =
      '<div class="mini-stat"><b>' + (r.keywordPct === null ? "—" : r.keywordPct + "%") + "</b><span>Keyword match</span></div>" +
      '<div class="mini-stat"><b>' + r.stats.skills + "</b><span>Skills found</span></div>" +
      '<div class="mini-stat"><b>' + r.stats.words + "</b><span>Words</span></div>" +
      '<div class="mini-stat"><b>' + r.stats.flesch + "</b><span>Readability</span></div>";

    chips($("matched-chips"), r.hasJD ? r.matched : r.resumeSkills, "chip-matched",
      r.hasJD ? "No job skills matched yet — check the missing list." : "No skills detected — add a skills section.");
    chips($("missing-chips"), r.missing, "chip-missing",
      r.hasJD ? "Nothing missing — you cover every skill this job asks for. 🎉" : "Paste a job description to see skill gaps.");
    $("matched-count").textContent = (r.hasJD ? r.matched.length : r.resumeSkills.length) + " skills";
    $("missing-count").textContent = r.missing.length + " skills";

    var icons = { pass: "✓", warn: "!", fail: "✗" };
    $("checks").innerHTML = r.checks.map(function (c) {
      return '<li><span class="check-icon check-' + c.status + '">' + icons[c.status] + "</span><span><b>" +
        c.label + "</b> — " + c.detail + "</span></li>";
    }).join("");

    $("suggestions").innerHTML = r.suggestions.map(function (s) { return "<li>" + s + "</li>"; }).join("");
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("btn-analyze").addEventListener("click", function () {
    var resume = resumeInput.value, jd = jdInput.value;
    if (words(resume) < 30) {
      setStatus("Please paste your resume first (at least ~30 words) — or hit “Load sample” to see a demo.");
      resumeInput.focus();
      return;
    }
    setStatus("");
    render(analyzeResume(resume, jd));
  });

  $("btn-copy").addEventListener("click", function () {
    if (!lastResult) return;
    var text = buildReport(lastResult);
    function done() { setStatus("Report copied to clipboard. 📋", true); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  });
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) { /* clipboard unavailable */ }
    document.body.removeChild(ta);
  }

  $("btn-download").addEventListener("click", function () {
    if (!lastResult) return;
    var blob = new Blob([buildReport(lastResult)], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "resume-analysis-report.txt";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    setStatus("Report downloaded. ⬇", true);
  });
})();
