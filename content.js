/* =====================================================================
   ANSHUL SONI — PORTFOLIO CONTENT FILE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change what the site says.
   The design (styles.css) and animations (main.js) read everything here.

   HOW TO EDIT
   - Text: change anything between quotes "like this".
   - Add an item (project, certification, job, post...): copy one whole
     { ... } block inside its list, paste it after a comma, edit values.
   - Remove an item: delete its whole { ... } block (and the comma after).
   - Reorder: move blocks up or down. Lists show in the order written.
   - Keep the commas between blocks and the quotes around text.
   - Save, then refresh the browser to see changes.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- 1. BASICS ---------- */
  profile: {
    firstName: "ANSHUL",
    lastName: "SONI",
    initials: "AS",
    logo: "assets/brand/as-logo.svg",   // menu logo (also used as the browser-tab icon in index.html). Set to "" to show plain initials.
    role: "Technical Solution Manager",
    team: "Microsoft Frontier AI",
    employerBadge: true,   // Microsoft logo pill above your role in the hero (false to hide)
    location: "Bengaluru, India",
    photo: "assets/photo-cutout.png",
    resume: "assets/AnshulSoni_Resume.pdf",
    // The hero line. Words in "rotatingWords" cycle at the end.
    tagline: "Building",
    rotatingWords: ["enterprise AI agents", "Dynamics 365 CRM solutions", "Power Platform apps", "Copilot Studio solutions", "automation that ships"],
    // About text: one string per paragraph. Add, remove or edit paragraphs freely.
    about: [
      "As a Technical Solution Manager at Microsoft Business Operation - Frontier AI Team, I'm focused on designing and delivering scalable automation solutions using the Power Platform (Power Apps, Power Automate, Dataverse) to streamline Microsoft’s internal business processes.",
      "In my current role, I work closely with cross-functional stakeholders across Microsoft to identify operational inefficiencies, translate business requirements into technical solutions, and deliver end-to-end automations that drive efficiency, reliability, and measurable impact. My work spans solution design, implementation, optimization, and long-term maintainability in enterprise environments.",
      "Previously, as a Consultant at Microsoft, I partnered with customers to modernize and optimize business processes using Dynamics 365 Customer Engagement, focusing on system integrations, custom development, and tailored feature delivery. Through these engagements, I built strong expertise across Dynamics 365 CE, Power Platform, C#, JavaScript, and plugin development, contributing to solutions that supported business growth and operational maturity.",
      "I am passionate about building practical, scalable solutions that solve real-world business problems. I enjoy exploring new tools, patterns, and approaches in the Microsoft ecosystem and collaborating with professionals who value impact, efficiency, and continuous improvement."
    ],
  },

  /* ---------- 1b. TECH DOCK LOGOS (home screen, bottom bar) ----------
     image: logo file in assets/tech/ (official Microsoft product icons are
            included; drop in another SVG/PNG and point to it to add more).
     Remove a line to hide a logo; reorder lines to change the order.             */
  heroLogos: [
    { name: "Copilot Studio",  image: "assets/tech/copilot-studio.svg" },
    { name: "Power Apps",      image: "assets/tech/power-apps.svg" },
    { name: "Power Automate",  image: "assets/tech/power-automate.svg" },
    { name: "Dynamics 365",    image: "assets/tech/dynamics-365.svg" },
    { name: "Dataverse",       image: "assets/tech/dataverse.svg" },
    { name: "Azure",           image: "assets/tech/azure.svg" },
    { name: "Power BI",        image: "assets/tech/power-bi.svg" },
    { name: "Logic Apps",      image: "assets/tech/logic-apps.svg" },
    { name: "Azure OpenAI",    image: "assets/tech/azure-openai.svg" },
    { name: "C# .NET",         image: "assets/tech/csharp.svg" },
  ],

  /* ---------- 2. IMPACT NUMBERS (hero ticker + impact dashboard) ----------
     value = number that counts up; prefix/suffix are added around it.
     visual = "spark" | "ring" | "bar" | "dots"  (the mini animation)     */
  stats: [
    { value: 5,    suffix: "+", label: "Years of experience",   visual: "spark", note: "Data engineering → Dynamics 365 CRM → AI agents" },
    { value: 50,   suffix: "%", label: "Faster launch cycles",  visual: "ring",  note: "Apollo Agent, up to 50% reduction" },
    { value: 1500, suffix: "+", label: "Hours saved per year",  visual: "bar",   note: "23-control compliance platform" },
    { value: 10,   suffix: "+", label: "Certifications",        visual: "dots",  note: "Microsoft certifications & Applied Skills" },
  ],

  /* ---------- 3. HOW I BUILD (animated flow diagram) ---------- */
  flow: [
    { title: "Intake",     text: "Understand the process, pain points and success metrics with stakeholders." },
    { title: "Design",     text: "Reference architecture, data model and reusable components." },
    { title: "Build",      text: "Copilot Studio agents, Dynamics 365 CE customizations and Power Apps." },
    { title: "Automate",   text: "Power Automate, Logic Apps and Dataverse to run the process end to end." },
    { title: "Govern",     text: "Security, Responsible AI reviews, ALM and deployment automation." },
    { title: "Impact",     text: "Adoption, telemetry and measurable time saved." },
  ],

  /* ---------- 4. PROJECTS ----------
     category must be one of the ids in projectCategories.
     metric / metricLabel are optional (leave "" to hide).            */
  projectCategories: [
    { id: "agents", label: "AI Agents" },
    { id: "apps",   label: "Low-Code Apps" },
    { id: "crm",    label: "Dynamics 365 CRM" },
  ],
  projects: [
    {
      title: "Apollo Agent",
      org: "Microsoft · Frontier AI",
      category: "agents",
      metric: "50%", metricLabel: "faster launch cycles",
      summary: "AI agent that automates standard product launch workflows end to end.",
      problem: "Product launches ran through manual intake, plan-of-record, approvals and document steps, slowing every program.",
      solution: "Architected and delivered Apollo Agent on Copilot Studio, Power Automate and Dataverse, automating intake, POR, approvals, document generation and audit trails.",
      impact: ["Up to 50% reduction in launch cycle time", "Improved scalability across launch programs", "Full audit trail for every launch"],
      stack: ["Copilot Studio", "Power Automate", "Dataverse"],
    },
    {
      title: "Partner Compliance Automation",
      org: "Microsoft · Frontier AI",
      category: "apps",
      metric: "1,500+", metricLabel: "hours saved / year",
      summary: "A unified low-code platform managing 23 partner compliance controls.",
      problem: "Compliance remediation relied on fragmented manual workflows and scattered data.",
      solution: "Designed a 23-control compliance platform using Power Apps, Power Automate and Dataverse with a single portal and centralized data management.",
      impact: ["1,500+ hours saved annually", "Improved audit readiness", "One portal instead of many manual processes"],
      stack: ["Power Apps", "Power Automate", "Dataverse"],
    },
    {
      title: "Nestlé — Enterprise CRM Modernization",
      org: "Microsoft Consulting",
      category: "crm",
      metric: "", metricLabel: "",
      summary: "Scalable case management and process automation on Dynamics 365.",
      problem: "Case management needed modernizing for scale and consistency.",
      solution: "Delivered solutions on Dynamics 365 CE, Power Apps (canvas and model-driven) and Power Automate for case management and process automation.",
      impact: ["Streamlined intake, routing and approvals", "More consistent operations"],
      stack: ["Dynamics 365 CE", "Power Apps", "Power Automate"],
    },
    {
      title: "Trade Triage Agent",
      org: "Microsoft · Frontier AI",
      category: "agents",
      metric: "", metricLabel: "",
      summary: "Interim knowledge and intake agent giving the Trade team relief now.",
      problem: "Trade compliance requests needed faster triage while long-term tooling was still on the way.",
      solution: "Co-authored the requirements and built an intake and knowledge-base agent that routes and answers trade questions.",
      impact: ["Faster triage of trade requests", "Central knowledge base for the team", "Bridge to the long-term trade tooling"],
      stack: ["Copilot Studio", "Power Automate", "Knowledge Base"],
    },
    {
      title: "Compliance Rapid Action Playbook Agent",
      org: "Microsoft · Frontier AI",
      category: "agents",
      metric: "", metricLabel: "",
      summary: "Agent that guides teams through urgent, non-business-as-usual compliance incidents.",
      problem: "Delays or inaccurate responses to compliance incidents create legal and reputational risk.",
      solution: "Built an agent on top of the Compliance Rapid Action Playbook so teams get consistent, fast, guided responses.",
      impact: ["Consistent incident responses", "Faster time to action", "Interest from other teams to reuse it"],
      stack: ["Copilot Studio", "Power Automate", "SharePoint"],
    },
    {
      title: "California Dept. of State Hospitals",
      org: "Microsoft Consulting",
      category: "crm",
      metric: "", metricLabel: "",
      summary: "Patient tracking and reporting on Power Platform with D365 integration.",
      problem: "Patient tracking and reporting lacked visibility and process control.",
      solution: "Led Power Platform delivery with model-driven apps on Dataverse / D365 CE, Business Process Flows and JavaScript customizations.",
      impact: ["Better reporting visibility", "Enforced process controls", "Improved performance"],
      stack: ["Dynamics 365 CE", "Dataverse", "Business Process Flows", "JavaScript"],
    },
    {
      title: "PAM Controls Compliance Automation",
      org: "Microsoft · Frontier AI",
      category: "agents",
      metric: "", metricLabel: "",
      summary: "AI document-assessment agent for privileged access management controls.",
      problem: "Assessing PAM control evidence documents was manual and slow.",
      solution: "Logic App agent calling Azure OpenAI to assess documents, taken through Responsible AI review.",
      impact: ["Automated document assessment", "Responsible AI compliant design"],
      stack: ["Azure Logic Apps", "Azure OpenAI", "Responsible AI"],
    },
    {
      title: "Investor News Analyst",
      org: "Concept build",
      category: "agents",
      metric: "", metricLabel: "",
      summary: "Copilot Studio agent that fetches and analyses investor news using generative AI and web search.",
      problem: "Keeping up with investor news across sources takes time.",
      solution: "A Copilot Studio agent combining generative AI and web search to fetch, summarise and analyse news.",
      impact: ["Instant news summaries", "Grounded answers with sources"],
      stack: ["Copilot Studio", "Generative AI", "Web Search"],
    },
    {
      title: "Frontier AI Overview Dashboard",
      org: "Microsoft · Frontier AI",
      category: "apps",
      metric: "", metricLabel: "",
      summary: "Overview dashboard for the Frontier AI portfolio, packaged as a reusable solution kit.",
      problem: "Teams needed one place to see the state of the AI portfolio.",
      solution: "Built an overview dashboard and exported it as a reuse kit so other teams can deploy it.",
      impact: ["Single view of the portfolio", "Reusable across teams"],
      stack: ["Power Apps", "Dataverse", "Power Platform ALM"],
    },
    {
      title: "MGM Resorts — AI Chatbot Enablement",
      org: "Microsoft Consulting",
      category: "agents",
      metric: "", metricLabel: "",
      summary: "Copilot Studio chatbots for customer support automation.",
      problem: "Customer support needed faster, accurate answers.",
      solution: "Developed Copilot Studio chatbots with AI-based data retrieval from external sources for real-time information.",
      impact: ["Improved response efficiency", "Less manual handling"],
      stack: ["Copilot Studio", "AI Data Retrieval", "REST APIs"],
    },
    {
      title: "Department for Communities — Pension Workflow",
      org: "Microsoft Consulting",
      category: "crm",
      metric: "", metricLabel: "",
      summary: "Model-driven apps for pension distribution workflows.",
      problem: "Pension distribution workflows needed better tracking and efficiency.",
      solution: "Built model-driven apps on D365 CE / Dataverse, customized with JavaScript, C# plugins and Ribbon Workbench; managed migration with XRM Toolbox.",
      impact: ["More efficient pension processing", "Better tracking"],
      stack: ["Dynamics 365 CE", "Dataverse", "C# Plugins", "JavaScript"],
    },
  ],

  /* ---------- 5. SKILLS (animated constellation) ---------- */
  skills: [
    { group: "Power Platform",       items: ["Power Apps", "Power Automate", "Dataverse", "Power Pages", "Power BI", "Dataflows"] },
    { group: "Dynamics 365 CRM",     items: ["D365 Customer Engagement", "Case Management", "Model-driven Apps", "Business Process Flows", "C# Plugins", "JS Web Resources", "XRM Toolbox"] },
    { group: "AI & Agents",          items: ["Copilot Studio", "Agentic AI", "Prompt Engineering", "Azure OpenAI"] },
    { group: "Azure & Integration",  items: ["Azure Functions", "Logic Apps", "REST APIs"] },
    { group: "Data & Backend",       items: ["SQL Server", "Data Modeling", "ETL", "Data Governance", "Informatica"] },
    { group: "Programming",          items: ["JavaScript", "C# .NET", "SQL"] },
    { group: "Architecture & ALM",   items: ["Solution Design", "Agent Orchestration", "Power Platform ALM", "Deployment Automation"] },
    { group: "Governance",           items: ["RAI Compliance", "Security Reviews", "Stakeholder Mgmt"] },
  ],

  /* ---------- 6. EXPERIENCE (newest first) ----------
     start / end: "YYYY-MM". Use end: "present" for current role.     */
  /* logo: path to an image in assets/brand/ (png, jpg, svg or webp).
     Drop your own logo file there and put its name here. If the file is
     missing or logo is "", a coloured initials badge is shown instead. */
  experience: [
    {
      company: "Microsoft", logo: "assets/brand/microsoft.svg", role: "Technical Solution Manager", team: "Frontier AI Team",
      start: "2025-04", end: "present", location: "Bengaluru, India",
      points: [
        "Architected and delivered Apollo Agent, cutting launch cycle time by up to 50%.",
        "Designed a 23-control partner compliance platform saving 1,500+ hours a year.",
        "Built the Trade Triage Agent — an intake and knowledge-base agent that routes and answers trade compliance requests.",
        "Delivered PAM Controls Compliance Automation — a Logic App agent using Azure OpenAI to assess control evidence, taken through Responsible AI review.",
        "Built the Compliance Rapid Action Playbook Agent for fast, consistent responses to urgent compliance incidents.",
        "Created the Frontier AI Overview Dashboard and packaged it as a reusable solution kit for other teams.",
        "Led multiple Copilot Studio agents with enterprise integrations (APIs, M365, knowledge bases).",
        "Technical owner (DRI) across design, deployment and governance — security, compliance and RAI.",
        "Established reference architecture, reusable components and ALM standards for the agent portfolio.",
      ],
    },
    {
      company: "Microsoft", logo: "assets/brand/microsoft.svg", role: "Technical Consultant", team: "Global Delivery Center",
      start: "2022-01", end: "2025-04", location: "Hyderabad, India",
      points: [
        "Nestlé — enterprise CRM modernization on Dynamics 365 CE: case management, intake, routing and approvals.",
        "California DSH — led Power Platform delivery with D365 integration for patient tracking.",
        "MGM Resorts — Copilot Studio chatbots for customer support automation.",
        "Department for Communities — D365 CE model-driven apps for pension distribution workflows.",
        "Business Process Flows and JavaScript customizations to enforce process controls.",
        "Customizations with C# plugins and Ribbon Workbench; migrations via XRM Toolbox.",
      ],
    },
    {
      company: "Informatica", logo: "assets/brand/informatica.png", role: "IT Analyst", team: "Master Data Management",
      start: "2021-08", end: "2022-01", location: "Bengaluru, India",
      points: [
        "Contact Master project with the Informatica MDM team.",
        "Data engineering on Informatica Cloud (IICS), PowerCenter and SQL Server.",
        "Worked on ingress processes and the Customer360 platform.",
      ],
    },
  ],
  education: {
    degree: "B.Tech in Computer Science",
    school: "Maharishi Markandeshwar University, Haryana",
    logo: "assets/brand/mmu.png",
    years: "2018 – 2022",
    grade: "GPA 8.8 / 10",
    extra: "Vice President, CODEx coding society",
  },

  /* ---------- 7. CERTIFICATIONS ----------
     type:  "Certification" or "Applied Skill"
     level: "fundamentals" (1 star), "associate" (2 stars), "expert" (3 stars) or "applied"
            — sets the badge colours and stars.
     badge: the text on the badge ribbon; use | to split it onto two lines.
     image: optional — put your official badge image in assets/certs/ and set
            e.g. image: "assets/certs/pl-400.png" to show it instead of the drawn badge.
     year:  optional.                                                         */
  certifications: [
    { code: "PL-400",  name: "Power Platform Developer Associate",             type: "Certification", level: "associate",    badge: "POWER PLATFORM|DEVELOPER",              issuer: "Microsoft" },
    { code: "PL-200",  name: "Power Platform Functional Consultant Associate", type: "Certification", level: "associate",    badge: "POWER PLATFORM|FUNCTIONAL CONSULTANT",  issuer: "Microsoft" },
    { code: "AB-730",  name: "AI Business Professional",                       type: "Certification", level: "associate",    badge: "AI BUSINESS|PROFESSIONAL",              issuer: "Microsoft" },
    { code: "MB-910",  name: "Dynamics 365 Fundamentals (CRM)",                type: "Certification", level: "fundamentals", badge: "DYNAMICS 365|FUNDAMENTALS (CRM)",       issuer: "Microsoft" },
    { code: "AI-900",  name: "Azure AI Fundamentals",                          type: "Certification", level: "fundamentals", badge: "AZURE AI|FUNDAMENTALS",                 issuer: "Microsoft" },
    { code: "AZ-900",  name: "Azure Fundamentals",                             type: "Certification", level: "fundamentals", badge: "AZURE|FUNDAMENTALS",                    issuer: "Microsoft" },
    { code: "AGENTS+", name: "Enhance agents with autonomous capabilities",    type: "Applied Skill", level: "applied",      badge: "AUTONOMOUS|AGENTS",                     issuer: "Microsoft" },
    { code: "PL-7006", name: "Create agents in Copilot Studio",                type: "Applied Skill", level: "applied",      badge: "COPILOT STUDIO|AGENTS",                 issuer: "Microsoft" },
    { code: "PL-7001", name: "Canvas apps with Power Apps",                    type: "Applied Skill", level: "applied",      badge: "POWER APPS|CANVAS APPS",                issuer: "Microsoft" },
    { code: "PL-7002", name: "Automated processes with Power Automate",        type: "Applied Skill", level: "applied",      badge: "POWER AUTOMATE|PROCESSES",              issuer: "Microsoft" },
    { code: "PL-7003", name: "Model-driven apps",                              type: "Applied Skill", level: "applied",      badge: "POWER APPS|MODEL-DRIVEN",               issuer: "Microsoft" },
  ],

  /* ---------- 8. BLOG / POSTS (newest first) ---------- */
  posts: [
    {
      title: "What Makes a Chatbot an Agentic AI Agent",
      summary: "Same Copilot Studio, same model — the architecture around it is what changes. Instructions, tools, orchestration, grounding, memory and triggers.",
      date: "2026", tags: ["Copilot Studio", "Agentic AI"],
      url: "https://www.linkedin.com/posts/anshulsoni2001_copilotstudio-agenticai-aiagents-activity-7481970829623435265-ibyh",
    },
    {
      title: "Microsoft Build 2026: AI Autonomy and Enterprise Shift",
      summary: "My take on the move from AI-assisted work to agent-driven systems that reason, act and evolve.",
      date: "2026", tags: ["Microsoft Build", "Enterprise AI"],
      url: "https://www.linkedin.com/posts/anshulsoni2001_microsoftbuild-ai-copilot-activity-7468730401344339969-m8Ej",
    },
    {
      title: "AI-Powered Business Solutions at Build 2026",
      summary: "What's new across Copilot Studio, Power Apps, Power Automate, Dataverse and governance.",
      date: "2026", tags: ["Power Platform", "Build 2026"],
      url: "https://www.linkedin.com/posts/anshulsoni2001_microsoft-build-2026-showcased-continued-activity-7470729278977126401-NfDH",
    },
    {
      title: "Microsoft Build 2025: The Age of AI Agents",
      summary: "Multi-agent orchestration, agent governance and the open agentic web — why it changes how we build software.",
      date: "2025", tags: ["AI Agents", "Microsoft Build"],
      url: "https://www.linkedin.com/posts/anshulsoni2001_microsoft-build-2025-the-age-of-ai-agents-activity-7333148270543679489-NYvI",
    },
  ],

  /* ---------- 9. BEYOND WORK ----------
     visual = "flight" | "pulse" | "float" (the card's animation)     */
  /* Beyond Work cards. Each card has a title, a visual and text.
     visual: "globe"  → spinning globe; flights go from `home` to each place in `places` (add/remove freely; lat/lon from Google Maps)
             "orbit"  → sports icons circling a Jack playing card (edit `icons`)
             "hobbies"→ floating hobby bubbles (edit `items`: icon + label)
     quote: optional highlighted line under the text.  tags: optional small chips.   */
  beyond: [
    { title: "Travel", visual: "globe",
      text: "Bengaluru is home base, but I'm always planning the next trip — from the hills, beaches and food streets of India to the neon lanes of Japan. New places, new food, new perspectives.",
      home: { name: "Bengaluru", lat: 12.97, lon: 77.59 },
      places: [
        { name: "Tokyo", lat: 35.68, lon: 139.69 },
        { name: "Delhi", lat: 28.61, lon: 77.21 },
        { name: "Kyoto", lat: 35.01, lon: 135.77 },
        { name: "Goa", lat: 15.30, lon: 74.12 },
        { name: "Osaka", lat: 34.69, lon: 135.50 },
        { name: "Mumbai", lat: 19.08, lon: 72.88 },
        { name: "Jaipur", lat: 26.91, lon: 75.79 },
      ],
      tags: ["🇮🇳 Across India", "🇯🇵 Japan", "🌏 Next: everywhere"] },
    { title: "Sports", visual: "orbit",
      text: "If there's a game on, count me in — badminton, cricket, football, table tennis, volleyball, you name it. A regular at office events like Sportivo.",
      quote: "Jack of all trades, master of none… but always first on the team sheet. 😄",
      icons: ["🏸", "🏏", "⚽", "🏓", "🏐", "🏀", "🎾"] },
    { title: "Hobbies", visual: "hobbies",
      text: "When I'm not building, you'll find me exploring somewhere new, deep in a game, hunting down great food, sketching, or with my headphones on.",
      items: [
        { icon: "✈️", label: "Travelling" },
        { icon: "🎮", label: "Gaming" },
        { icon: "🍜", label: "Foodie" },
        { icon: "🎨", label: "Drawing" },
        { icon: "🎧", label: "Music" },
      ] },
  ],

  /* ---------- 10. CONTACT ----------
     formMode: "mailto"  → the form opens the visitor's email app (works now)
               "formspree" → messages go straight to your inbox. Create a free
               form at formspree.io, paste its ID below, and set formMode.   */
  contact: {
    email: "anshul10soni4@gmail.com",
    phone: "+91-8580499549",
    linkedin: "https://www.linkedin.com/in/anshulsoni2001/",
    github: "https://github.com/AnshulAmrev/",
    instagram: "https://www.instagram.com/anshul_amrev_soni/",
    formMode: "mailto",
    formspreeId: "",
  },
};
