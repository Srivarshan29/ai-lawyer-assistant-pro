# LegalAI Assistant – Case Management & Document Automation Platform

## Executive Summary

This repository contains a **full‑stack LegalTech application** that combines a Flask backend with a modern Next.js (React + TypeScript) frontend. The product is positioned as a **LegalAI Assistant** for law firms, solo practitioners, and legal operations teams to manage clients, documents, research, compliance checks, AI chat, and legal form generation from a single dashboard.

This is **not a production‑ready AI lawyer**. It is a **solid MVP / portfolio‑grade system** demonstrating architecture, UI maturity, and feature breadth. Core AI and legal intelligence components are currently mocked and must be replaced before any real‑world or commercial use.

---

## Key Capabilities

### 1. Dashboard & Metrics

A centralized dashboard displaying:

* Active cases
* Documents analyzed
* Research queries
* Estimated time saved

Metrics are **demo‑driven / mocked**, intended to show product vision rather than real analytics.

---

### 2. Client Management (CRUD)

Backend‑driven client management with:

* Create, view, and delete clients
* Fields: name, email, phone, notes, creation timestamp
* SQLite persistence via SQLAlchemy

This module is functionally complete but **lacks authentication, authorization, and audit logging**, which are mandatory for real legal environments.

---

### 3. Document Handling & Analysis

* Upload legal documents (PDF, DOC, DOCX, TXT, RTF, PNG, JPG, JPEG)
* Store files on disk and track metadata in the database
* List and download uploaded documents
* Dashboard statistics for analyzed documents (mocked)

**Limitations:**

* No malware scanning
* No document encryption
* No access control
* No real NLP or contract intelligence

---

### 4. Legal Research Module

* Accepts research queries
* Supports filters (jurisdiction, date, document type)
* Returns structured results: title, citation, summary, relevance score

**Important:** All research results are mocked. There is **no real legal database integration** (Westlaw, Lexis, SCC, etc.). This module demonstrates **UI flow and API structure only**.

---

### 5. AI Chat Assistant

* Persistent chat interface
* User‑assistant conversation stored per session
* Provides jurisdiction‑aware but **non‑authoritative mock responses**

This is **not legal advice** and is intentionally constrained. A real deployment would require:

* Strong disclaimers
* Human‑in‑the‑loop review
* Model governance and logging

---

### 6. Compliance Analyzer

* Accepts pasted legal or contractual text
* Flags potential issues (privacy, unfair terms, GDPR‑like risks)
* Returns a compliance risk score (0–100)

Currently rule‑based and mocked. No statutory interpretation or real compliance engine exists.

---

### 7. Legal Form Generator

* Predefined templates:

  * NDA
  * Service Agreement
  * Offer Letter
  * Lease Agreement
* Dynamic form input and preview
* Download generated forms as `.txt` or `.doc`

Templates are **generic and jurisdiction‑agnostic**. They are **not legally vetted**.

---

## Technology Stack

### Backend

* **Python 3**
* **Flask 3** – REST API and server‑side logic
* **Flask‑SQLAlchemy** – ORM
* **SQLite** – default development database
* **python‑dotenv** – environment configuration

Primary backend entry point: `app.py`

---

### Frontend

* **Next.js 15** (App Router)
* **React 19**
* **TypeScript (strict mode)**
* **Tailwind CSS**
* **Shadcn UI** (Radix‑based components)
* **Lucide Icons**
* **React Hook Form + Zod** – form handling and validation
* **Recharts** – dashboard charts
* **SWR** – data fetching

Package manager: **pnpm** (lock file included)

---

### Configuration & Tooling

* `tsconfig.json` – strict typing, path aliases (`@/components`, `@/lib`)
* `components.json` – Shadcn UI configuration (New York style, neutral theme)
* `postcss.config.mjs` – Tailwind pipeline
* `next.config.mjs` – Next.js configuration

---

## Project Structure (High Level)

```
├── app.py                  # Flask backend
├── legalai.db              # SQLite database (dev only)
├── uploads/                # Uploaded documents
├── requirements.txt        # Python dependencies
├── package.json            # Frontend dependencies
├── pnpm-lock.yaml          # Dependency lock
├── components.json         # UI configuration
├── tsconfig.json           # TypeScript config
├── next.config.mjs         # Next.js config
├── postcss.config.mjs      # Tailwind config
```

---

## Setup Instructions

### Backend

```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on the default Flask port unless overridden.

---

### Frontend

```bash
pnpm install
pnpm dev
```

Frontend runs on the Next.js development server.

---

## Security & Compliance Reality Check

This project **does not meet real legal, regulatory, or enterprise security standards**.

Missing or inadequate:

* Authentication & role‑based access control
* Encryption at rest and in transit
* Secure document storage
* Audit logs
* Compliance certifications
* Legal disclaimers enforcement

**Do not deploy this in production without significant work.**

---

## Intended Use Cases

* Portfolio project for full‑stack or LegalTech roles
* MVP prototype for a law‑tech startup
* UI/UX reference for legal dashboards
* Architectural baseline for future expansion

---

## Recommendations for Production Readiness

1. Replace all mock AI and research logic with real services
2. Add authentication, RBAC, and session management
3. Introduce PostgreSQL or equivalent production database
4. Secure file uploads (scanning, encryption, size limits)
5. Add observability (logs, metrics, error tracking)
6. Legal review of templates and AI outputs
7. Clear legal disclaimers and consent flows

---

## Bottom Line

This repository demonstrates **strong engineering fundamentals and product thinking**, but it is **an early‑stage system, not a finished product**. Treated correctly, it is a solid foundation. Treated recklessly, it is a liability.

Build on it carefully.