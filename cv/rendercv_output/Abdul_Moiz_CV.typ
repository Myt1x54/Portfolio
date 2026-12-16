// Import the rendercv function and all the refactored components
#import "@preview/rendercv:0.3.0": *

// Apply the rendercv template with custom configuration
#show: rendercv.with(
  name: "Abdul Moiz",
  title: "Abdul Moiz - CV",
  footer: context { [#emph[Abdul Moiz -- #str(here().page())\/#str(counter(page).final().first())]] },
  top-note: [ #emph[Last updated in Dec 2026] ],
  locale-catalog-language: "en",
  text-direction: ltr,
  page-size: "us-letter",
  page-top-margin: 0.7in,
  page-bottom-margin: 0.7in,
  page-left-margin: 0.7in,
  page-right-margin: 0.7in,
  page-show-footer: true,
  page-show-top-note: true,
  colors-body: rgb(0, 0, 0),
  colors-name: rgb(0, 79, 144),
  colors-headline: rgb(0, 79, 144),
  colors-connections: rgb(0, 79, 144),
  colors-section-titles: rgb(0, 79, 144),
  colors-links: rgb(0, 79, 144),
  colors-footer: rgb(128, 128, 128),
  colors-top-note: rgb(128, 128, 128),
  typography-line-spacing: 0.6em,
  typography-alignment: "justified",
  typography-date-and-location-column-alignment: right,
  typography-font-family-body: "New Computer Modern",
  typography-font-family-name: "New Computer Modern",
  typography-font-family-headline: "New Computer Modern",
  typography-font-family-connections: "New Computer Modern",
  typography-font-family-section-titles: "New Computer Modern",
  typography-font-size-body: 10pt,
  typography-font-size-name: 30pt,
  typography-font-size-headline: 10pt,
  typography-font-size-connections: 10pt,
  typography-font-size-section-titles: 1.4em,
  typography-small-caps-name: false,
  typography-small-caps-headline: false,
  typography-small-caps-connections: false,
  typography-small-caps-section-titles: false,
  typography-bold-name: true,
  typography-bold-headline: false,
  typography-bold-connections: false,
  typography-bold-section-titles: true,
  links-underline: false,
  links-show-external-link-icon: false,
  header-alignment: center,
  header-photo-width: 3.5cm,
  header-space-below-name: 0.7cm,
  header-space-below-headline: 0.7cm,
  header-space-below-connections: 0.7cm,
  header-connections-hyperlink: true,
  header-connections-show-icons: true,
  header-connections-display-urls-instead-of-usernames: false,
  header-connections-separator: "",
  header-connections-space-between-connections: 0.5cm,
  section-titles-type: "with_partial_line",
  section-titles-line-thickness: 0.5pt,
  section-titles-space-above: 0.5cm,
  section-titles-space-below: 0.3cm,
  sections-allow-page-break: true,
  sections-space-between-text-based-entries: 0.3em,
  sections-space-between-regular-entries: 1.2em,
  entries-date-and-location-width: 4.15cm,
  entries-side-space: 0.2cm,
  entries-space-between-columns: 0.1cm,
  entries-allow-page-break: false,
  entries-short-second-row: true,
  entries-degree-width: 1cm,
  entries-summary-space-left: 0cm,
  entries-summary-space-above: 0cm,
  entries-highlights-bullet:  "•" ,
  entries-highlights-nested-bullet:  "•" ,
  entries-highlights-space-left: 0.15cm,
  entries-highlights-space-above: 0cm,
  entries-highlights-space-between-items: 0cm,
  entries-highlights-space-between-bullet-and-text: 0.5em,
  date: datetime(
    year: 2026,
    month: 12,
    day: 16,
  ),
)


= Abdul Moiz

#connections(
  [#connection-with-icon("location-dot")[Rawalpindi, Pakistan]],
  [#link("mailto:abdulmoiz56898@gmail.com", icon: false, if-underline: false, if-color: false)[#connection-with-icon("envelope")[abdulmoiz56898\@gmail.com]]],
  [#link("https://portfolio-pi-rust-1b6wdzn0ix.vercel.app/", icon: false, if-underline: false, if-color: false)[#connection-with-icon("link")[portfolio-pi-rust-1b6wdzn0ix.vercel.app]]],
  [#link("https://linkedin.com/in/abdul-moiz-615781365", icon: false, if-underline: false, if-color: false)[#connection-with-icon("linkedin")[abdul-moiz-615781365]]],
  [#link("https://github.com/Myt1x54", icon: false, if-underline: false, if-color: false)[#connection-with-icon("github")[Myt1x54]]],
)


== Summary

Computer Science undergraduate with hands-on experience across AI\/LLM agents, MLOps, full-stack web, and mobile development. Skilled in building production-style MLOps pipelines, autonomous AI agents, Android apps in Kotlin, and backend systems with Node.js, FastAPI and .NET. Strong foundation in data structures, algorithms, and software design, with a growing focus on applied AI and developer tooling.

== Experience

#regular-entry(
  [
    #strong[Fauji Fertilizer Company (FFC)], Web & App Developer Intern

    - Contributed to #strong[Minute Sheet], an internal .NET 8 Blazor tool for authoring minute sheets and routing them through a dynamic multi-step approval workflow.

    - Built backend features with ASP.NET Core Identity (email-OTP verification) and EF Core \/ SQL Server.

    - Developed an AI meeting feature with real-time speech-to-text dictation via Whisper (English & Urdu) plus Urdu-to-English translation.

    - Integrated LLM-powered summarization to auto-generate summaries, action items, and agendas from transcribed content.

  ],
  [
    Rawalpindi, Pakistan

    July 2026 – Aug 2026

    

    2 months

  ],
)

== Projects

#regular-entry(
  [
    #strong[ProcSense — VR Pre-Operative Training Simulator (Final Year Project)]

    - VR training simulator (Meta Quest 2\/3, Unity 6) guiding a trainee through pre-operative preparation to the WHO Time Out across two clinical scenarios.

    - Built with a team on a server + database backend and an automated CI pipeline. #emph[(Unity 6, C\#, VR)]

  ],
  [
    Sep 2026 – Present

  ],
)

#regular-entry(
  [
    #strong[NVDA Market Intelligence — Self-Operating MLOps Service]

    - Unattended service predicting NVDA session direction, with automated drift detection, retraining, quality gates and model promotion.

    - Full observability (MLflow, Prometheus, Grafana) via Docker Compose, deployed on Render. #emph[(Python, Docker, MLflow, DVC)]

  ],
  [
    Dec 2026

  ],
)

#regular-entry(
  [
    #strong[MLOps AI Agent — Production ML System Operator]

    - Conversational agent (Gemini function-calling over 27 typed tools) operating a full ML system across DVC, MLflow, Airflow 3 and Kubernetes.

    - Answers only from tool evidence; state-changing actions require human approval. Backed by a FastAPI service and 154 tests. #emph[(Python, Gemini, K8s)]

  ],
  [
    Nov 2026

  ],
)

#regular-entry(
  [
    #strong[GTA 6 News Radar — AI News Aggregation Pipeline]

    - Collects, de-duplicates and clusters news into stories, then uses AI (Gemini + Groq) to summarize, score and rank them with email alerts.

    - Python collector on GitHub Actions cron; Next.js + Tailwind PWA on Cloudflare Pages; Supabase for data + auth.

  ],
  [
    Sep 2026 – Dec 2026

  ],
)

#regular-entry(
  [
    #strong[DevOps Repository Auditing Agent]

    - AI agent (hand-written Python loop, no frameworks) that inspects a GitHub repo and writes an evidence-based JSON report of best-practice violations.

    - Safety harness never runs target code, hides secrets, and verifies every finding against tool output. #emph[(Python, Gemini \/ Claude)]

  ],
  [
    Oct 2026

  ],
)

#regular-entry(
  [
    #strong[ML Inference API — MLOps CI\/CD Pipeline]

    - FastAPI inference service demonstrating a full CI\/CD workflow — feature branches, PRs, automated CI, Docker, and versioned images on a registry.

    - Full traceability chain from PR to commit to Git tag to Docker image digest. #emph[(FastAPI, Docker, GitHub Actions)]

  ],
  [
    Sep 2026

  ],
)

#regular-entry(
  [
    #strong[eBay PC Parts Deal-Finder]

    - Monitors eBay UK for underpriced desktop PCs, extracts components (CPU\/GPU\/RAM), estimates resale value and emails profitable deals. #emph[(Node.js, eBay API)]

  ],
  [
    Aug 2026 – Sep 2026

  ],
)

#regular-entry(
  [
    #strong[Ringo — Real-Time Chat Application]

    - Co-authored real-time chat app with servers, channels, DMs, threaded messaging over WebSockets, plus WebRTC voice rooms and file uploads. #emph[(Next.js, Node.js)]

  ],
  [
    May 2026

  ],
)

#regular-entry(
  [
    #strong[Property Dealer CRM System]

    - Industry-style CRM with lead CRUD, rule-based scoring, agent assignment, RBAC (Admin\/Agent), analytics dashboard and WhatsApp\/email integration. #emph[(Next.js 14, MongoDB, JWT)]

  ],
  [
    Apr 2026

  ],
)

#regular-entry(
  [
    #strong[Parking Management System]

    - Java Swing desktop app with Admin, Customer and Staff modules for parking slots, reservations, payments and reports, backed by MySQL.

  ],
  [
    Apr 2026

  ],
)

#regular-entry(
  [
    #strong[SkillLink — Local Service Marketplace]

    - Hybrid two-sided Android marketplace (Kotlin) with offline request drafting, cloud sync, Node.js REST APIs, MySQL, search\/filtering and push notifications.

  ],
  [
    Oct 2025 – Dec 2025

  ],
)

#regular-entry(
  [
    #strong[Socially — Social Networking Mobile App]

    - Full-stack Android app (Kotlin) with auth, posts, stories, messaging, voice\/video calls; Firebase + custom PHP\/MySQL APIs and SQLite offline sync.

  ],
  [
    Sep 2025 – Nov 2025

  ],
)

#regular-entry(
  [
    #strong[PowerTrack — Electricity Usage & Billing System]

    - JavaFX desktop app with consumption tracking, billing, tariff management, load-shedding alerts and secure payments over SQL\/JDBC.

  ],
  [
    Sep 2025 – Dec 2025

  ],
)

#regular-entry(
  [
    #strong[Treaps vs BST — Randomized Search Trees Case Study]

    - Implemented Treaps and BSTs from scratch and compared complexity, height and balancing on large Reddit datasets with stream processing. #emph[(C++)]

  ],
  [
    Nov 2025 – Dec 2025

  ],
)

#regular-entry(
  [
    #strong[CNET — Enterprise Network Design & Simulation]

    - VLSM subnetting; OSPF (multi-area), EIGRP and RIP with route redistribution; DHCP, NAT and ACLs, verified end to end. #emph[(Cisco Packet Tracer)]

  ],
  [
    Nov 2025 – Dec 2025

  ],
)

#regular-entry(
  [
    #strong[TravelEase — Travel Management System]

    - Full-stack Windows Forms (C\#\/.NET) desktop app with four user portals and a 22+ table SQL Server schema.

  ],
  [
    Apr 2025 – May 2025

  ],
)

#regular-entry(
  [
    #strong[Air Traffic Control OS Simulator]

    - Multithreaded simulation of flights, runways and airport operations using priority queues, mutexes and process forking. #emph[(C++)]

  ],
  [
    Apr 2025 – May 2025

  ],
)

#regular-entry(
  [
    #strong[GitLite — Custom Version Control System]

    - Git-inspired CLI using AVL & Red-Black Trees for storage and a Merkle tree for file integrity. #emph[(C++)]

  ],
  [
    Dec 2024

  ],
)

#regular-entry(
  [
    #strong[Advanced Notepad with Smart Search]

    - Console editor using a 2D doubly linked list, stacks for undo\/redo, and an N-ary tree for smart suggestions. #emph[(C++)]

  ],
  [
    Oct 2024 – Nov 2024

  ],
)

#regular-entry(
  [
    #strong[Other Projects]

    - Plagiarism Checker (cosine similarity), Zumba Game (x86 Assembly), Plants vs. Zombies & Centipede remakes (C++\/SFML), Hangman — see GitHub for the full list.

  ],
  [
  ],
)

== Technical Skills

#strong[Languages:] Python, C\/C++, C\#, Kotlin, Java, JavaScript, TypeScript, SQL, PHP

#strong[AI \/ ML & MLOps:] LLM Agents, Google Gemini, OpenRouter, Whisper (STT), MLflow, DVC, Apache Airflow, Prometheus\/Grafana

#strong[Web & Mobile:] React, Next.js, Node.js, FastAPI, Android (Kotlin), Blazor \/ .NET, REST APIs, Firebase

#strong[Databases:] MySQL, SQL Server, MongoDB, Supabase, SQLite, EF Core \/ JDBC

#strong[DevOps & Cloud:] Docker, Kubernetes, GitHub Actions (CI\/CD), Git, Cloudflare, Render

#strong[Core CS:] Data Structures & Algorithms, OOP, Software Design & Analysis, Multithreading, Computer Networks

== Education

#education-entry(
  [
    #strong[FAST National University of Computer and Emerging Sciences (FAST NUCES)], Computer Science

  ],
  [
    Islamabad

    Aug 2023 – June 2027

  ],
  degree-column: [
    #strong[BS]
  ],
)

#education-entry(
  [
    #strong[FG Sir Syed College], Intermediate in Computer Science (ICS)

  ],
  [
    Rawalpindi

    Aug 2021 – June 2023

  ],
  degree-column: [
    
  ],
)
