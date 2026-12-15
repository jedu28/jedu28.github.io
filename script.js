// Traduções para inglês. O português fica direto no HTML e é guardado na primeira troca.
const EN = {
  "nav.about": "About", "nav.exp": "Experience", "nav.projects": "Projects", "nav.edu": "Education", "nav.contact": "Contact",
  "hero.eyebrow": "Hi, I'm",
  "hero.role": "Data Scientist · Machine Learning & MLOps",
  "hero.lead": "I build end-to-end machine learning solutions, from data preparation to deployment and monitoring in production on AWS, always turning model output into business decisions.",
  "hero.cta1": "See projects", "hero.cta2": "Download résumé",
  "stats.years": "years in data & ML", "stats.cloud": "cloud deployment & MLOps",
  "stats.latam": "projects across countries", "stats.langs": "languages: PT, ES, EN",
  "about.title": "About me",
  "about.p1": "I'm a Data Scientist with 4+ years of experience delivering machine learning solutions in banking and consulting. I started as an automation and data intern at banco iti, spent four years at Itaú Unibanco serving LATAM and IBBA, and now work at Accenture designing AI architectures for enterprise clients.",
  "about.p2": "I care about what goes beyond the model: time-aware validation, leak-free features and a decision threshold chosen from the business rule. A score is only worth something once it becomes a decision you can trust.",
  "about.skills": "Core skills",
  "about.s1": "End-to-end machine learning", "about.s2": "Production model monitoring",
  "about.s3": "PySpark pipeline migration and optimization", "about.s4": "Process automation and data governance",
  "about.s5": "Dashboards and data storytelling",
  "exp.title": "Experience",
  "exp.acc.when": "2026 – present", "exp.acc.role": "Data Scientist",
  "exp.acc.desc": "Consulting engagement focused on end-to-end ML model development and AI architecture design for enterprise clients.",
  "exp.acc.b1": "Lead the full analytics lifecycle, from data processing to model deployment and monitoring on AWS.",
  "exp.acc.b2": "Automated data pipelines and implemented MLOps practices with GitHub, improving deployment consistency and reducing manual work.",
  "exp.acc.b3": "Design AI/ML architectures with business stakeholders to define technical solutions.",
  "exp.acc.b4": "Build BI dashboards that turn model outputs into actionable insights for client leadership.",
  "exp.itau.role": "Data Scientist I",
  "exp.itau.desc": "LATAM and IBBA (International Business Banking Area) at one of the largest financial institutions in Latin America.",
  "exp.itau.b1": "Developed predictive machine learning models supporting decisions for LATAM business units.",
  "exp.itau.b2": "Migrated and optimized PySpark pipelines, improving scalability on large banking datasets.",
  "exp.itau.b3": "Integrated AWS services and MLOps tooling for model deployment and monitoring in production.",
  "exp.itau.b4": "Automated recurring data workflows and maintained BI dashboards for business and technology teams.",
  "exp.itau.b5": "Worked on projects for other Latin American markets (such as Uruguay) alongside global teams.",
  "exp.iti.role": "Automation & Data Intern",
  "exp.iti.b1": "Supported data automation and analysis, organizing and cleaning datasets.",
  "exp.iti.b2": "Built reports and dashboards and supported technology and analytics requests.",
  "nav.dash": "Dashboards",
  "dash.title": "Interactive dashboards", "dash.live": "live",
  "dash.eco.tag": "Econometrics · Streamlit",
  "dash.eco.title": "Brazil economic dashboard",
  "dash.eco.desc": "My models forecast GDP (next quarter and a nowcast of the current one) and IPCA inflation, and the dashboard compares them with the Central Bank's Focus survey. It also tracks jobs, income and household debt, and raises alerts for high inflation, weak GDP and stagflation.",
  "dash.eco.t1": "GDP nowcast", "dash.eco.t2": "Inflation forecast", "dash.eco.t3": "Model vs. Focus",
  "dash.open": "Open dashboard",
  "dash.live2": "live", "dash.rag.tag": "Generative AI · Streamlit", "dash.rag.title": "RAG virtual assistant",
  "dash.rag.desc": "Support chat for a fictional company (EcoStream) that answers questions from PDF documents. The texts become embeddings in a vector database and, for each question, the closest passages are sent as context for the LLM to write the answer.",
  "dash.open2": "Try the assistant", "dash.code": "See code",
  "dash.live3": "live", "dash.nlp.tag": "NLP · Streamlit", "dash.nlp.title": "Who said that line in The Simpsons?",
  "dash.nlp.desc": "Type a line and the model tells which of the 12 main characters most likely said it. The text goes through spaCy preprocessing (tokens, lemmas and stop-word removal) and a TF-IDF classifier trained on lines from the show, with balanced classes.",
  "dash.nlp.t1": "Text classification", "dash.open3": "Try the app", "dash.code3": "See code",
  "dash.note": "If the app is asleep, click to wake it up: it takes about 30 seconds.",
  "proj.title": "Featured projects",
  "proj.tag.credit": "Credit risk", "proj.tag.ecom": "E-commerce", "proj.tag.fraud": "Fraud", "proj.tag.genai": "Generative AI",
  "proj.credit.title": "Default model + credit policy",
  "proj.credit.desc": "Probability of default at application time and a policy that turns the score into a decision (approve, adjust amount, manual review or decline). XGBoost with monotonic constraints, Platt calibration and out-of-time validation.",
  "proj.credit.k1": "AUC on Cash loans", "proj.credit.k2": "amount granted to bad payers",
  "proj.olist.title": "Late delivery prediction (Olist)",
  "proj.olist.desc": "Flags at checkout which orders are likely to arrive late, with point-in-time features, time-aware validation and a threshold set by a business rule. Includes a data leak I found in my own feature and fixed.",
  "proj.olist.k1": "of late orders caught on test", "proj.olist.k2": "orders analyzed",
  "proj.fraud.title": "Bank account opening fraud detection",
  "proj.fraud.desc": "Analysis of 1 million account opening applications (BAF dataset, 1.1% fraud). Showed that missing values carry signal, that the fraud rate rises because volume falls, and built a rule-based baseline for the model to beat.",
  "proj.fraud.k1": "applications analyzed", "proj.fraud.k2": "ranking of 29 features",
  "proj.rag.title": "RAG virtual assistant",
  "proj.rag.desc": "Chat that answers questions from a PDF knowledge base, using embeddings, a vector database and an LLM to generate answers from the retrieved context.",
  "proj.nlp.title": "Character dialogue classifier",
  "proj.nlp.desc": "App that predicts which of 12 characters said a line. Combines O(1) exact lookup with a TF-IDF + classifier pipeline, with caching, structured logging and latency tracking.",
  "proj.more.title": "More on GitHub",
  "proj.more.desc": "Multiple regression, geolocation with GeoPandas, web scraping, dashboards and other studies.",
  "proj.more.cta": "See all repositories",
  "edu.title": "Education & certifications",
  "edu.grad": "Degree", "edu.course": "B.Sc. in Science and Technology",
  "edu.school": "UFABC – Federal University of ABC · Santo André, SP (in progress)",
  "edu.langs": "Languages",
  "edu.langlist": "Portuguese (native) · Spanish (advanced) · English (intermediate/professional)",
  "edu.certs": "Certifications (Itaú)", "edu.courses": "Courses",
  "edu.c1": "Data Science Training · Digital House", "edu.c2": "Data Science from A to Z · Udemy", "edu.c3": "Tableau: Technology · Udemy",
  "contact.title": "Let's talk?",
  "contact.lead": "I'm open to opportunities in Data Science, Machine Learning and MLOps. Available for travel."
};

const nodes = document.querySelectorAll("[data-i18n]");
const PT = {};
nodes.forEach(n => (PT[n.dataset.i18n] = n.textContent));

function setLang(lang) {
  const dict = lang === "en" ? EN : PT;
  nodes.forEach(n => { const t = dict[n.dataset.i18n]; if (t) n.textContent = t; });
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.getElementById("lang").textContent = lang === "en" ? "PT" : "EN";
  localStorage.setItem("lang", lang);
}

document.getElementById("lang").addEventListener("click", () => {
  setLang(document.documentElement.lang === "en" ? "pt" : "en");
});

const saved = localStorage.getItem("lang");
if (saved === "en" || (!saved && !navigator.language.startsWith("pt"))) setLang("en");

document.getElementById("ano").textContent = new Date().getFullYear();

// Animação ao rolar
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".section, .stats, .card").forEach(el => { el.classList.add("reveal"); io.observe(el); });
