# Mohammed Ashiq — Portfolio & Resume Content Guide (Domain-Driven Architecture)

**Target Headline:** Full-Stack AI Solutions & Systems Engineer  
**Strategy:** Categorized strictly by **Engineering Domains** rather than proprietary company or internal project names, highlighting the complete scope of contributions including the enterprise treasury platform (Chatbot, Bank Statements, Policy Administration, and Disbursements).

---

## 1. Resume Bullet Points (STAR Method)

You can paste these bullet points directly into your professional resume under your Experience section:

### Enterprise Treasury, Financial AI & Core Banking Subsystems
* **Architected Deterministic Multi-Agent Financial Chatbot:** Designed a 2-stage LLM orchestration pipeline (Planner + Narrator) in FastAPI connecting to Oracle REST Data Services (ORDS); implemented deterministic Python calculation strategies and an AST-based response verifier to eliminate mathematical hallucination in enterprise cash position queries.
* **Engineered Bank Statement & Interest Rate Variance Engine:** Developed automated Previous Day and Same Day bank statement processing with BAI2 file parsing; engineered dynamic EST position timing windows and real-time alert services detecting balance variances (5.2A) and interest rate discrepancies (5.4A).
* **Built Multi-Cloud Policy Administration & Audit Infrastructure:** Implemented uniform cloud storage adapters supporting OCI, AWS S3, Azure Blob, Dropbox, and Google Drive; created SHA-256 document hashing and automated diffing services (`document_compare`) to track regulatory changes alongside the 8.x compliance alert engine.
* **Hardened Disbursement & High-Dollar Payment Security:** Built automated 4.1A disbursement monitoring services, incorporating OFAC sanctions screening, payee privacy masking, and root-level notification synchronization across React dashboards.

### Autonomous AI Agents, Voice Funnels & Distributed Operations
* **Architected Autonomous AI Intelligence Pipelines:** Built end-to-end web intelligence pipelines utilizing FastAPI, Jina Reader, and Apify actors; automated XML sitemap extraction, anti-bot mitigation, and monthly summary digest broadcasts via WhatsApp Business Webhooks.
* **Engineered High-Conversion Real-Time Voice Agent Interfaces:** Built React/Vite conversational voice funnels with interactive Web Audio/Canvas particle visualizations; decoupled services into dedicated client (9050) and API (9055) microservices with cryptographic video demo validation.
* **Developed Centralized Multi-Tenant Operational Systems:** Built an Express.js and PostgreSQL (Neon DB) operational dashboard aggregating 7 high-volume acquisition funnels; implemented JWT-based authentication, real-time lifecycle status controls, and responsive data analytics tables.
* **Built Enterprise Microsoft Office & Data Analytics Integrations:** Integrated Microsoft Office.js add-in modules for Excel within autonomous analytics tools, developing OAuth callback handlers, real-time agent console telemetry, and an enterprise licensing module.

---

## 2. Portfolio Project Showcases (by Domain)

### Domain 1: Enterprise Treasury & Financial Operations Platform
* **Domain Focus:** Institutional Cash Management, Conversational Financial AI, Automated Statement Feeds, Policy Auditing, and Payment Protection.
* **The Architecture & Core Subsystems:**
  1. **Conversational Financial AI Engine:**
     - Designed a 2-LLM call pattern (Planner LLM creates a structured `QueryPlan` $\rightarrow$ Pure Python strategies fetch and calculate mathematical results $\rightarrow$ Narrator LLM explains findings $\rightarrow$ Response Verifier blocks hallucinations).
     - Incorporated 24-hour session TTL, middleware response caching, and database audit tables (`ChatAuditRow`).
  2. **Bank Statement Processing & Variance Detection:**
     - Ingestion of Previous Day and Same Day bank statement feeds via **BAI2 parser** and Oracle ORDS endpoints.
     - Dynamic evaluation against Eastern Standard Time (EST) position windows: 08:00 AM (Beginning of Day), 11:30 AM (Intraday 1), 02:00 PM (Intraday 2), and 05:00 PM (End of Day).
     - Automated generation of **Alert 5.2A** (Projected vs statement balance variances) and **Alert 5.4A** (Interest Rate API benchmark vs actual Cash Position yield).
  3. **Multi-Cloud Policy Administration & Health Engine:**
     - Architected uniform storage adapters supporting **Oracle Cloud (OCI)**, **AWS S3**, **Azure Blob**, **Dropbox**, and **Google Drive**.
     - Built cryptographic document comparison using SHA-256 hashing and text diffing to detect compliance changes.
     - Generated 8.x alerts for user permission drift (8.1A–8.3A), policy expiration (8.4A–8.6A), and policy vector recommendations (8.7A–8.9A).
  4. **Disbursement Management & Sanctions Protection:**
     - Automated 4.1A high-dollar payment monitoring.
     - Implemented OFAC sanctions screening and payee data masking (`mask_payee_name`).
     - Refactored API schemas to support root-level notifications, synchronizing alerts across all frontend views without re-fetching.
* **Tech Stack:** Python, FastAPI, Oracle ORDS, React, TypeScript, BAI2 Parser, OFAC Screening, Multi-Cloud Object Storage (OCI/S3/Azure/Dropbox/Drive).

---

### Domain 2: Autonomous Web Intelligence & Automated Digest System
* **Domain Focus:** Competitive Market Intelligence, Headless Scraping, and Automated Webhook Delivery.
* **The Architecture:**
  - Automated web scraping using Jina Reader API and headless Apify actors to track competitor advertising and web updates.
  - Sitemap XML parsing with anti-bot mitigation and Markdown sanitation for RAG vectorization.
  - Background asynchronous scheduler generating monthly executive intelligence briefings dispatched via WhatsApp Business API.
* **Tech Stack:** Python, FastAPI, Jina Reader API, Apify Actors, WhatsApp API, React.

---

### Domain 3: Conversational Voice AI & Real-Time Telephony Platform
* **Domain Focus:** Real-Time Audio Interfaces, Microservice Decoupling, and Trial Portals.
* **The Architecture:**
  - Full-stack voice interaction platform featuring interactive audio playback and custom HTML5 Canvas particle visualizations.
  - Microservice isolation separating frontend client portals (Port 9050) from backend services (Port 9055).
  - Cryptographic validation gates unlocking video demonstrations upon verified lead capture.
  - Apache virtual hosts and Vite server reverse proxies with wildcard subdomain routing.
* **Tech Stack:** React, Vite, Node.js, Express, Web Audio API, HTML5 Canvas, Apache HTTPD (SSL).

---

### Domain 4: Centralized Multi-Tenant Operations & Enterprise Analytics Hub
* **Domain Focus:** Multi-Stream Ingestion, Operational Lifecycle Tracking, and Spreadsheet AI Extensions.
* **The Architecture:**
  - Centralized operations dashboard consolidating 7 high-volume acquisition funnels into normalized cloud PostgreSQL (Neon DB).
  - High-density dark operations interface featuring monospace telemetry alignment, role-based auth, and status lifecycle machines.
  - Microsoft Office.js Add-in SDK integration enabling business analysts to query AI models directly inside Excel.
* **Tech Stack:** React, Express.js, PostgreSQL (Neon DB), Microsoft Office.js, OAuth 2.0, Tailwind CSS.
