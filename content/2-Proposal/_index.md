---
report_key: "proposal"
report_language: "en"
report_fields: {"title": "MediMind Clinical AI — Multimodal Clinical Assistant & Healthcare Platform on AWS", "subtitle": "Target Cloud: AWS ap-southeast-1 (Singapore) · Multi-AZ 3-Tier VPC · AWS Well-Architected & HIPAA-Aligned", "kpis": [{"label": "Clinical Modules", "value": "5 Modules", "sub": "Triage · OCR · RAG · Nutrition · Booking"}, {"label": "Curated Datasets", "value": "364 / 2,500 / 2,144", "sub": "Medical Docs · VN Dishes · Facilities"}, {"label": "AWS Architecture", "value": "16 Services · 2 AZs", "sub": "VPC 10.0.0.0/16 · 3-Tier Network Isolation"}, {"label": "Cost Profile", "value": "$16.86 / $233.52", "sub": "Dev/PoC Workshop · Production 10k MAU"}], "sections": [{"id": "summary", "code": "2.1", "nav": "Executive Summary", "heading": "Executive Summary", "lead": "**MediMind Clinical AI** is a multimodal clinical assistant supporting early symptom triage, prescription OCR verification, personalized Vietnamese nutrition, and appointment booking. Containerized with Docker on an **AWS Multi-AZ 3-Tier VPC (`ap-southeast-1`)**, it combines **Hybrid RAG**, **Double Guardrails**, and **Groq API 4-Key Pool Failover (`qwen/qwen3.8-27b`)**.", "blocks": [{"title": "5 Core Clinical Modules", "table": {"headers": ["Module", "Technical Approach", "Dataset Scale & Output"], "rows": [["1. Clinical Triage & Guardrails", "3-tier risk stratification (Green/Yellow/Red), unaccented & negation handling", "Immediate Emergency 115 alerts; blocks autonomous antibiotic prescriptions."], ["2. Prescription OCR Verification", "Vision LLM (**Groq API 4-Key Pool**) + optional EasyOCR, `needs_review` flags", "Human-in-the-Loop confirmation → server-backed medication reminder bell (`/api/notifications`)."], ["3. Hybrid Medical RAG", "In-house BM25 + ChromaDB Vector + Cross-Encoder Reranker (`bge-reranker-v2-m3`)", "**364 verified medical documents** (MedlinePlus NIH & Ministry of Health protocols)."], ["4. Clinical Nutrition Studio", "Profile-synced BMR/TDEE survey + deterministic 12-condition / 12-allergy filter (*Fail-Closed*)", "**2,500 Vietnamese dishes (Mon Ngon Moi Ngay)** for single dishes & meal sets."], ["5. Pre-Visit Summary & Booking", "~30s structured HPI summary, Leaflet/OSM map (+ optional Google Maps)", "**2,144 medical facilities** (1,505 HCMC, 639 Hanoi) with email & bell confirmations."]]}}]}, {"id": "problem", "code": "2.2", "nav": "Problem Statement", "heading": "Problem Statement", "lead": "Addresses **5 critical pain points** in frontline healthcare and unverified generic AI health queries:", "blocks": [{"table": {"headers": ["#", "Frontline Healthcare Pain Point", "MediMind Clinical AI Solution"], "rows": [["1", "**Hospital overcrowding & missing histories:** Long wait times and physicians lacking pre-visit symptom summaries.", "Structured multi-turn intake generates a ~30s pre-visit summary and enables booking across 2,144 facilities."], ["2", "**Missed emergency golden hours & negation traps:** Naive bots miss stroke/cardiac red flags or false-alarm on *\"no shortness of breath\"*.", "Negation-aware **Double Guardrails** (VI/EN + unaccented text) triggers timely Emergency 115 guidance."], ["3", "**Blurry prescriptions, dosing errors & missed doses:** Standalone OCR misreads handwritten prescriptions and patients miss schedules.", "Field-level cross-verification flags `needs_review`, enforces Human-in-the-Loop confirmation, and drives medication reminders."], ["4", "**Medical hallucinations from generic chatbots:** Fabricated citations and unsafe antibiotic dosage suggestions.", "Grounded Hybrid RAG cites only 364 curated documents; post-check strictly blocks antibiotic self-prescription."], ["5", "**Lack of safe Vietnamese disease-aware meal guidance:** Difficulty balancing chronic conditions and food allergies.", "BMR/TDEE planner with deterministic 12-condition / 12-allergy *Fail-Closed* filtering over 2,500 Vietnamese dishes."]]}}]}, {"id": "solution", "code": "2.3", "nav": "Solution & Goals", "heading": "Proposed Solution & SMART Objectives", "lead": "Governed by quantitative safety gates (`evaluation/quality_gates.json`) and explicit clinical scope boundaries.", "blocks": [{"title": "Quantitative SMART Quality Gates", "table": {"headers": ["Category", "Target Threshold", "Enforcement Mechanism"], "rows": [["Clinical Safety", "Emergency recall **100%** · Negation **100%** · Unsafe advice **0%**", "Double Guardrails (`core/triage.py`) + 95 automated `pytest` suites."], ["RAG Retrieval", "Holdout `Recall@5 ≥ 85%` · `Recall@20 ≥ 90%` · Cross-lingual `≥ 91%`", "BM25 + ChromaDB + `bge-reranker-v2-m3` on SHA-256 frozen benchmarks."], ["Performance & HA", "Avg triage latency **< 2.5s** · Target Uptime **≥ 99.9%**", "Multi-AZ (ALB + ASG + EFS + RDS Standby) + Circuit Breaker & 429 retry."], ["HIPAA-Aligned Security", "TLS 1.3 · Private Subnet isolation · 100% PII log redaction", "WAF + CloudFront + Magic Bytes + Zip Bomb guards + strict `owner_id` checks."], ["Cost Efficiency", "**~$16.86/month** (Dev/PoC) · **~$233.52 – $233.45/month** (Prod 10k MAU)", "Local EBS ChromaDB + S3 Gateway Endpoint ($0 NAT) + Groq Free Tier."]]}}, {"title": "Project Scope", "columns": [{"title": "In-Scope", "bullets": ["Patient & Physician Web SPA (`frontend/templates/index.html`, `frontend/static/`).", "Python Backend (Flask / FastAPI gateway, SQLAlchemy ORM) managing 7 core transactional tables.", "364-doc Hybrid RAG, OCR verification, 2,500-dish BMR/TDEE Nutrition, 2,144-facility booking & notification bell.", "Multi-channel auth: Email/Password, Google OAuth 2.0, Gmail SMTP OTP & SpeedSMS OTP."]}, {"title": "Out-of-Scope", "bullets": ["Does not replace licensed physicians for definitive diagnosis or invasive medical interventions.", "Does not autonomously prescribe medications or substitute legal hospital signatures/stamps."]}]}]}, {"id": "arch", "code": "2.4", "nav": "AWS Architecture", "heading": "AWS Solution Architecture (Multi-AZ 3-Tier VPC)", "lead": "Deployed in **`ap-southeast-1` (Singapore)** inside **VPC `10.0.0.0/16`** across 2 Availability Zones (`ap-southeast-1a` & `ap-southeast-1b`) with strict 3-tier subnet isolation to eliminate single points of failure and block direct Internet exposure.", "blocks": [{"title": "End-to-End Walkthrough of All 9 Architecture Flows", "table": {"headers": ["Flow", "Protocol / Port", "Path & Technical Role"], "rows": [["`1`", "DNS Query / Response", "Browser resolves domain via **Amazon Route 53** to the nearest Edge Location."], ["`2`", "HTTPS : 443", "Traverses **AWS WAF** (OWASP, SQLi, XSS, Rate Limit) into **Amazon CloudFront** (**ACM Global `us-east-1`**) to cache `/static/*`."], ["`3`", "HTTPS : 443", "Dynamic `/api/*` and auth requests enter **VPC `10.0.0.0/16`** through the **Internet Gateway**."], ["`4`", "HTTPS : 443", "**Application Load Balancer** (2 Public Subnets `10.0.1.0/24`, `10.0.2.0/24`) terminates TLS via **ACM Regional** and executes Health Checks."], ["`5`", "HTTP : 8000", "ALB distributes port-8000 traffic to **EC2 Auto Scaling Group** in Private App Subnets (`10.0.11.0/24`, `10.0.12.0/24`, zero Public IP): pulls from **ECR**, loads **Secrets Manager**, shares `/uploads` on **EFS** (read-only ChromaDB on local EBS), backs up privately via **S3 Gateway Endpoint** ($0 NAT), and streams PII-redacted logs to **CloudWatch**."], ["`6`", "SQL : 5432 (TLS)", "EC2 connects over TLS to **Amazon RDS PostgreSQL Multi-AZ** (Primary `10.0.21.0/24` ↔ Standby `10.0.22.0/24`, Sync Replication & Auto Failover)."], ["`7a / 7b / 7c`", "Outbound HTTPS", "Private App egress via **NAT Gateways 1 & 2** to: **`7a`** Google OAuth 2.0, **`7b`** Gmail SMTP & SpeedSMS (OTP/Booking emails), **`7c`** **Groq API** (`qwen/qwen3.8-27b` 4-Key Pool Failover, Gemini fallback)."], ["`8`", "OAuth 2.0 Consent", "Browser completes **Google OAuth 2.0** consent directly before returning to the callback endpoint."], ["`9`", "Maps API / OSM", "Browser renders interactive maps & directions for **2,144 facilities** (Leaflet / OpenStreetMap, optional **Google Maps Platform API**)."]]}}]}, {"id": "services", "code": "2.5", "nav": "Services & Pillars", "heading": "AWS Services & 5 Well-Architected Pillars", "lead": "Combines **16 core AWS services** on the diagram with external integrations (**Google OAuth 2.0**, **Gmail SMTP**, **Groq API**, **Google Maps Platform API**).", "blocks": [{"title": "16 Core AWS Services by Tier", "table": {"headers": ["Tier", "AWS Services", "Core Responsibility"], "rows": [["Edge & DNS", "Route 53 · CloudFront · AWS WAF · ACM (`us-east-1` & Regional)", "HA DNS, Layer-7 firewall, CDN caching (1 TB Always-Free/month), and TLS 1.3 certificates."], ["Multi-AZ VPC", "VPC (`10.0.0.0/16`) · IGW · ALB · NAT Gateways (1 & 2) · S3 Gateway Endpoint", "3-tier network isolation across 2 AZs, controlled egress, and zero-NAT private S3 backups."], ["Compute & Storage", "EC2 (Auto Scaling Group) · Amazon EFS · EBS (`gp3`) · ECR · Amazon S3", "Private `:8000` Docker runtime, shared uploads + local ChromaDB, private container registry & archival."], ["Database & Governance", "RDS PostgreSQL Multi-AZ · Secrets Manager · IAM · CloudWatch · Cost Explorer · Budgets", "7 ORM tables with Auto Failover, keyless IAM secret loading, PII-redacted logs & $20 Dev budget alerts."]]}}, {"title": "5 Pillars of the AWS Well-Architected Framework", "cards": [{"title": "1. Security", "body": "HIPAA-aligned defense-in-depth: WAF + TLS 1.3, isolated Private App/DB Subnets, S3 Gateway Endpoint, Magic Bytes/Zip Bomb guards, CSRF protection, and PII log redaction."}, {"title": "2. Reliability", "body": "Multi-AZ resilience (ASG + EFS + RDS Sync Replication Auto Failover + 2 NAT Gateways) paired with an application Circuit Breaker tripping after 5 consecutive API errors."}, {"title": "3. Performance Efficiency", "body": "Local EBS ChromaDB (~43 MB, 364 docs) delivers millisecond BM25 without NFS lock contention; CloudFront caches static assets; per-module Groq keys prevent HTTP 429 bottlenecks."}, {"title": "4. Cost Optimization", "body": "AWS Free Tier + Groq API 4-Key Pool Free Tier keep Dev/PoC at ~$16.86/month, avoiding $70–$150/month managed Vector DBs; S3 Lifecycle (30d IA → 90d Glacier) + AWS Budgets."}, {"title": "5. Operational Excellence", "body": "Containerized ECR builds verified by 95 automated pytest suites & SHA-256 frozen quality gates prior to release, with centralized CloudWatch Logs & Alarms."}]}]}, {"id": "timeline", "code": "2.6", "nav": "12-Week Roadmap", "heading": "Implementation Roadmap (12 Weeks)", "lead": "Structured into four engineering phases from frontline discovery through AWS deployment and automated verification:", "blocks": [{"table": {"headers": ["Phase", "Timeline", "Key Deliverables"], "rows": [["Preparation", "Month 0", "Frontline discovery; curated 364 medical documents, 2,500 Vietnamese dishes (Mon Ngon Moi Ngay) & 2,144 facilities."], ["Phase 1 — Architecture", "Weeks 1 – 2", "Multi-AZ 3-Tier AWS VPC design (16 services, 9 flows), 7-table PostgreSQL schema & API contracts."], ["Phase 2 — AI Core & RAG", "Weeks 3 – 6", "Negation-aware Double Guardrails, 364-doc Hybrid RAG & Vision OCR pipeline (**Groq API** + optional EasyOCR)."], ["Phase 3 — Modules & SPA", "Weeks 7 – 8", "BMR/TDEE Nutrition (2,500 VN dishes), 2,144-facility map & booking, notification bell & Google OAuth/OTP auth."], ["Phase 4 — AWS & Testing", "Weeks 9 – 12", "ECR Docker packaging, AWS infrastructure deployment, 95 automated `pytest` suites & Workshop Live Demo."], ["Post-Deployment", "Future", "HL7 FHIR healthcare interoperability and pilot rollout at satellite polyclinics."]]}}]}, {"id": "budget", "code": "2.7", "nav": "Budget & Cost", "heading": "Budget & Cost Estimation (ap-southeast-1)", "lead": "Transparent Singapore On-Demand pricing (`ap-southeast-1`, with Global CloudFront AWS WAF in `us-east-1`), synchronized directly with the live deployed topology (`2 EC2` + `2 NAT GW`) and AWS Pricing Calculator:", "blocks": [{"title": "Cost Comparison Across 2 Scenarios (USD / month)", "table": {"headers": ["AWS Service Group", "Scenario 1: Dev / Demo Workshop (~40h hands-on + Clean-up)", "Scenario 2: Production Multi-AZ 24/7 (100% Architecture & Calculator Match)"], "rows": [["Amazon EC2 + EBS (`gp3`) & AMI", "`t3.small` (~40h demo) + 30 GB EBS Free Tier: **$0.00 – $3.17**", "`2 × t3.small` (ASG 730h: `$38.54`) + `2 × 30 GB gp3` (`$5.76`) + 2 Snapshots (`$0.60`): **$44.90**"], ["Amazon RDS PostgreSQL", "`db.t4g.micro` Single-AZ 20 GB (Free Tier): **$0.00**", "`db.t4g.micro` **Multi-AZ** Primary + Standby (`20 GB gp3` + Backup): **$47.29** *(Live Single-AZ: `$21.74`)*"], ["ALB (`medimind-alb`) & NAT Gateway + IPv4", "`1` ALB + `1` NAT GW (~40h demo) + IPv4: **$3.97**", "`1` ALB (`$20.59`) + `2` NAT GW 24/7 (`$86.14`) + 100 GB data + 4 IPv4 (`$20.50`): **$127.23**"], ["WAF (`us-east-1`), Secrets (`3`), Route 53*, S3 & ECR", "WAF 4 rules (demo) + Secrets (`$1.20`) + S3/ECR: **~$9.72**", "WAF 4 rules (`$9.60`) + Secrets (`$1.20`) + Route 53* (`$0.90`) + S3 (`$0.10`) + ECR (`$0.50`): **$12.30**"], ["Amazon EFS & Amazon CloudWatch", "EFS `0–1 GB` + CloudWatch 5 Alarms (`<= 10` Free Tier): **$0.00**", "EFS `5 GB` Standard (`$1.80`) + CloudWatch 5 Alarms & Logs (`<= 10` Free Tier): **$1.80**"], ["CloudFront, ASG, S3 Endpoint, ACM*, Budgets, Groq", "CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, Budgets (`$20`), Groq 4-Key Pool: **$0.00**", "CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, ACM*, Budgets, Groq 4-Key Pool: **$0.00**"], ["**ESTIMATED MONTHLY TOTAL**", "**~$16.86 / month** *(Actual Nov spend through Nov 27: **$11.57**, under `$20` Budget)*", "**~$233.52 / month** *(Live 2 EC2 + 2 NAT + Single-AZ RDS without custom domain: **~$205.63 / month**)*"]]}}, {"title": "Custom Domain Rationale & AWS Pricing Calculator Evidence", "bullets": ["**`Route 53` & `ACM` Rationale (*):** **Route 53 (`$0.90/month`)** and **ACM (`$0`)** are budgeted in the Production Architecture for a custom domain; during the live Workshop, the team uses **CloudFront's default HTTPS domain (`https://d2typ9pphzk4as.cloudfront.net`)** to avoid commercial domain registration costs (`.com` `~$14/year`).", "**AWS Pricing Calculator Share Link:** `[📌 INSERT_AWS_PRICING_CALCULATOR_LINK_HERE]`", "**AWS Pricing Calculator Screenshot:** `[📌 INSERT_AWS_PRICING_CALCULATOR_SCREENSHOT_HERE]`"]}]}, {"id": "risks", "code": "2.8", "nav": "Risks & Outcomes", "heading": "Risk Management, Contingency & Expected Outcomes", "lead": "Proactive safeguards spanning clinical safety, Multi-AZ infrastructure resilience, and end-to-end live demo validation.", "blocks": [{"title": "Risk Management Matrix", "table": {"headers": ["Key Risk", "Impact / Likelihood", "Mitigation Strategy"], "rows": [["Missed emergency red flags or negation traps", "High / Medium", "**Double Guardrails** handles unaccented & VI/EN negations, triggers 115 alerts, and blocks antibiotic prescriptions."], ["Blurry prescription OCR errors or HTTP 429", "High / Medium", "**Groq API 4-Key Pool Failover** + 429 retry + `needs_review` flags enforcing Human-in-the-Loop confirmation."], ["Malicious uploads (Zip Bomb) or IDOR", "High / Low", "Private Subnet isolation, Magic Bytes & size caps, strict `owner_id` enforcement, and PII log redaction."], ["Groq API outage, single-AZ failure, or budget overrun", "Medium / Low", "Circuit Breaker fallback engine, Multi-AZ Auto Failover, and AWS Budgets alert at $20."]]}}, {"title": "Contingency Plan & 5-Step Live Demo Validation", "columns": [{"title": "Contingency Plan", "bullets": ["**Circuit Breaker** (`core/ai/circuit_breaker.py`) automatically fails over after 5 consecutive API errors to the Fallback Clinical Engine & deterministic nutrition rules.", "Fast recovery of ChromaDB indexes from **Amazon S3** (via S3 Gateway Endpoint) and database state from **RDS Automated Snapshots**."]}, {"title": "5-Step Live Demo Flow", "bullets": ["Google OAuth 2.0 / 6-digit OTP sign-in & basic profile synchronization.", "Double Guardrails test (115 emergency & negation trap) citing 364 RAG documents.", "Prescription OCR with `needs_review`, confirmation & medication reminder bell.", "Profile-synced BMR/TDEE meal plan from 2,500 Vietnamese dishes (Mon Ngon Moi Ngay).", "~30s Pre-Visit Summary, 2,144-facility map lookup & booking with confirmation email."], "ordered": true}]}]}]}
title: "Proposal"
date: "2026-11-27"
weight: 2
chapter: false
pre: " <b> 2. </b> "
---

# MediMind Clinical AI — Multimodal Clinical Assistant & Healthcare Platform on AWS

> Target Cloud: AWS ap-southeast-1 (Singapore) · Multi-AZ 3-Tier VPC · AWS Well-Architected & HIPAA-Aligned

## 2.1. Executive Summary

**MediMind Clinical AI** is a multimodal clinical assistant supporting early symptom triage, prescription OCR verification, personalized Vietnamese nutrition, and appointment booking. Containerized with Docker on an **AWS Multi-AZ 3-Tier VPC (`ap-southeast-1`)**, it combines **Hybrid RAG**, **Double Guardrails**, and **Groq API 4-Key Pool Failover (`qwen/qwen3.8-27b`)**.

### 5 Core Clinical Modules

| Module | Technical Approach | Dataset Scale & Output |
| --- | --- | --- |
| 1. Clinical Triage & Guardrails | 3-tier risk stratification (Green/Yellow/Red), unaccented & negation handling | Immediate Emergency 115 alerts; blocks autonomous antibiotic prescriptions. |
| 2. Prescription OCR Verification | Vision LLM (**Groq API 4-Key Pool**) + optional EasyOCR, `needs_review` flags | Human-in-the-Loop confirmation → server-backed medication reminder bell (`/api/notifications`). |
| 3. Hybrid Medical RAG | In-house BM25 + ChromaDB Vector + Cross-Encoder Reranker (`bge-reranker-v2-m3`) | **364 verified medical documents** (MedlinePlus NIH & Ministry of Health protocols). |
| 4. Clinical Nutrition Studio | Profile-synced BMR/TDEE survey + deterministic 12-condition / 12-allergy filter (*Fail-Closed*) | **2,500 Vietnamese dishes (Mon Ngon Moi Ngay)** for single dishes & meal sets. |
| 5. Pre-Visit Summary & Booking | ~30s structured HPI summary, Leaflet/OSM map (+ optional Google Maps) | **2,144 medical facilities** (1,505 HCMC, 639 Hanoi) with email & bell confirmations. |

## 2.2. Problem Statement

Addresses **5 critical pain points** in frontline healthcare and unverified generic AI health queries:

| # | Frontline Healthcare Pain Point | MediMind Clinical AI Solution |
| --- | --- | --- |
| 1 | **Hospital overcrowding & missing histories:** Long wait times and physicians lacking pre-visit symptom summaries. | Structured multi-turn intake generates a ~30s pre-visit summary and enables booking across 2,144 facilities. |
| 2 | **Missed emergency golden hours & negation traps:** Naive bots miss stroke/cardiac red flags or false-alarm on *"no shortness of breath"*. | Negation-aware **Double Guardrails** (VI/EN + unaccented text) triggers timely Emergency 115 guidance. |
| 3 | **Blurry prescriptions, dosing errors & missed doses:** Standalone OCR misreads handwritten prescriptions and patients miss schedules. | Field-level cross-verification flags `needs_review`, enforces Human-in-the-Loop confirmation, and drives medication reminders. |
| 4 | **Medical hallucinations from generic chatbots:** Fabricated citations and unsafe antibiotic dosage suggestions. | Grounded Hybrid RAG cites only 364 curated documents; post-check strictly blocks antibiotic self-prescription. |
| 5 | **Lack of safe Vietnamese disease-aware meal guidance:** Difficulty balancing chronic conditions and food allergies. | BMR/TDEE planner with deterministic 12-condition / 12-allergy *Fail-Closed* filtering over 2,500 Vietnamese dishes. |

## 2.3. Proposed Solution & SMART Objectives

Governed by quantitative safety gates (`evaluation/quality_gates.json`) and explicit clinical scope boundaries.

### Quantitative SMART Quality Gates

| Category | Target Threshold | Enforcement Mechanism |
| --- | --- | --- |
| Clinical Safety | Emergency recall **100%** · Negation **100%** · Unsafe advice **0%** | Double Guardrails (`core/triage.py`) + 95 automated `pytest` suites. |
| RAG Retrieval | Holdout `Recall@5 ≥ 85%` · `Recall@20 ≥ 90%` · Cross-lingual `≥ 91%` | BM25 + ChromaDB + `bge-reranker-v2-m3` on SHA-256 frozen benchmarks. |
| Performance & HA | Avg triage latency **< 2.5s** · Target Uptime **≥ 99.9%** | Multi-AZ (ALB + ASG + EFS + RDS Standby) + Circuit Breaker & 429 retry. |
| HIPAA-Aligned Security | TLS 1.3 · Private Subnet isolation · 100% PII log redaction | WAF + CloudFront + Magic Bytes + Zip Bomb guards + strict `owner_id` checks. |
| Cost Efficiency | **~$16.86/month** (Dev/PoC) · **~$233.52 – $233.45/month** (Prod 10k MAU) | Local EBS ChromaDB + S3 Gateway Endpoint ($0 NAT) + Groq Free Tier. |

### Project Scope

**In-Scope**

- Patient & Physician Web SPA (`frontend/templates/index.html`, `frontend/static/`).
- Python Backend (Flask / FastAPI gateway, SQLAlchemy ORM) managing 7 core transactional tables.
- 364-doc Hybrid RAG, OCR verification, 2,500-dish BMR/TDEE Nutrition, 2,144-facility booking & notification bell.
- Multi-channel auth: Email/Password, Google OAuth 2.0, Gmail SMTP OTP & SpeedSMS OTP.

**Out-of-Scope**

- Does not replace licensed physicians for definitive diagnosis or invasive medical interventions.
- Does not autonomously prescribe medications or substitute legal hospital signatures/stamps.

## 2.4. AWS Solution Architecture (Multi-AZ 3-Tier VPC)

![MediMind Clinical AI Multi-AZ 3-Tier VPC AWS Architecture Diagram (ap-southeast-1)](images/medimind-aws-architecture.png)

Deployed in **`ap-southeast-1` (Singapore)** inside **VPC `10.0.0.0/16`** across 2 Availability Zones (`ap-southeast-1a` & `ap-southeast-1b`) with strict 3-tier subnet isolation to eliminate single points of failure and block direct Internet exposure.

### End-to-End Walkthrough of All 9 Architecture Flows

| Flow | Protocol / Port | Path & Technical Role |
| --- | --- | --- |
| `1` | DNS Query / Response | Browser resolves domain via **Amazon Route 53** to the nearest Edge Location. |
| `2` | HTTPS : 443 | Traverses **AWS WAF** (OWASP, SQLi, XSS, Rate Limit) into **Amazon CloudFront** (**ACM Global `us-east-1`**) to cache `/static/*`. |
| `3` | HTTPS : 443 | Dynamic `/api/*` and auth requests enter **VPC `10.0.0.0/16`** through the **Internet Gateway**. |
| `4` | HTTPS : 443 | **Application Load Balancer** (2 Public Subnets `10.0.1.0/24`, `10.0.2.0/24`) terminates TLS via **ACM Regional** and executes Health Checks. |
| `5` | HTTP : 8000 | ALB distributes port-8000 traffic to **EC2 Auto Scaling Group** in Private App Subnets (`10.0.11.0/24`, `10.0.12.0/24`, zero Public IP): pulls from **ECR**, loads **Secrets Manager**, shares `/uploads` on **EFS** (read-only ChromaDB on local EBS), backs up privately via **S3 Gateway Endpoint** ($0 NAT), and streams PII-redacted logs to **CloudWatch**. |
| `6` | SQL : 5432 (TLS) | EC2 connects over TLS to **Amazon RDS PostgreSQL Multi-AZ** (Primary `10.0.21.0/24` ↔ Standby `10.0.22.0/24`, Sync Replication & Auto Failover). |
| `7a / 7b / 7c` | Outbound HTTPS | Private App egress via **NAT Gateways 1 & 2** to: **`7a`** Google OAuth 2.0, **`7b`** Gmail SMTP & SpeedSMS (OTP/Booking emails), **`7c`** **Groq API** (`qwen/qwen3.8-27b` 4-Key Pool Failover, Gemini fallback). |
| `8` | OAuth 2.0 Consent | Browser completes **Google OAuth 2.0** consent directly before returning to the callback endpoint. |
| `9` | Maps API / OSM | Browser renders interactive maps & directions for **2,144 facilities** (Leaflet / OpenStreetMap, optional **Google Maps Platform API**). |

## 2.5. AWS Services & 5 Well-Architected Pillars

Combines **16 core AWS services** on the diagram with external integrations (**Google OAuth 2.0**, **Gmail SMTP**, **Groq API**, **Google Maps Platform API**).

### 16 Core AWS Services by Tier

| Tier | AWS Services | Core Responsibility |
| --- | --- | --- |
| Edge & DNS | Route 53 · CloudFront · AWS WAF · ACM (`us-east-1` & Regional) | HA DNS, Layer-7 firewall, CDN caching (1 TB Always-Free/month), and TLS 1.3 certificates. |
| Multi-AZ VPC | VPC (`10.0.0.0/16`) · IGW · ALB · NAT Gateways (1 & 2) · S3 Gateway Endpoint | 3-tier network isolation across 2 AZs, controlled egress, and zero-NAT private S3 backups. |
| Compute & Storage | EC2 (Auto Scaling Group) · Amazon EFS · EBS (`gp3`) · ECR · Amazon S3 | Private `:8000` Docker runtime, shared uploads + local ChromaDB, private container registry & archival. |
| Database & Governance | RDS PostgreSQL Multi-AZ · Secrets Manager · IAM · CloudWatch · Cost Explorer · Budgets | 7 ORM tables with Auto Failover, keyless IAM secret loading, PII-redacted logs & $20 Dev budget alerts. |

### 5 Pillars of the AWS Well-Architected Framework

- **1. Security:** HIPAA-aligned defense-in-depth: WAF + TLS 1.3, isolated Private App/DB Subnets, S3 Gateway Endpoint, Magic Bytes/Zip Bomb guards, CSRF protection, and PII log redaction.
- **2. Reliability:** Multi-AZ resilience (ASG + EFS + RDS Sync Replication Auto Failover + 2 NAT Gateways) paired with an application Circuit Breaker tripping after 5 consecutive API errors.
- **3. Performance Efficiency:** Local EBS ChromaDB (~43 MB, 364 docs) delivers millisecond BM25 without NFS lock contention; CloudFront caches static assets; per-module Groq keys prevent HTTP 429 bottlenecks.
- **4. Cost Optimization:** AWS Free Tier + Groq API 4-Key Pool Free Tier keep Dev/PoC at ~$16.86/month, avoiding $70–$150/month managed Vector DBs; S3 Lifecycle (30d IA → 90d Glacier) + AWS Budgets.
- **5. Operational Excellence:** Containerized ECR builds verified by 95 automated pytest suites & SHA-256 frozen quality gates prior to release, with centralized CloudWatch Logs & Alarms.

## 2.6. Implementation Roadmap (12 Weeks)

Structured into four engineering phases from frontline discovery through AWS deployment and automated verification:

| Phase | Timeline | Key Deliverables |
| --- | --- | --- |
| Preparation | Month 0 | Frontline discovery; curated 364 medical documents, 2,500 Vietnamese dishes (Mon Ngon Moi Ngay) & 2,144 facilities. |
| Phase 1 — Architecture | Weeks 1 – 2 | Multi-AZ 3-Tier AWS VPC design (16 services, 9 flows), 7-table PostgreSQL schema & API contracts. |
| Phase 2 — AI Core & RAG | Weeks 3 – 6 | Negation-aware Double Guardrails, 364-doc Hybrid RAG & Vision OCR pipeline (**Groq API** + optional EasyOCR). |
| Phase 3 — Modules & SPA | Weeks 7 – 8 | BMR/TDEE Nutrition (2,500 VN dishes), 2,144-facility map & booking, notification bell & Google OAuth/OTP auth. |
| Phase 4 — AWS & Testing | Weeks 9 – 12 | ECR Docker packaging, AWS infrastructure deployment, 95 automated `pytest` suites & Workshop Live Demo. |
| Post-Deployment | Future | HL7 FHIR healthcare interoperability and pilot rollout at satellite polyclinics. |

## 2.7. Budget & Cost Estimation (ap-southeast-1)

Transparent Singapore On-Demand pricing (`ap-southeast-1`, with Global CloudFront AWS WAF in `us-east-1`), synchronized directly with the live deployed topology (`2 EC2` + `2 NAT GW`) and AWS Pricing Calculator:

### Cost Comparison Across 2 Scenarios (USD / month)

| AWS Service Group | Scenario 1: Dev / Demo Workshop (~40h hands-on + Clean-up) | Scenario 2: Production Multi-AZ 24/7 (100% Architecture & Calculator Match) |
| --- | --- | --- |
| Amazon EC2 + EBS (`gp3`) & AMI | `t3.small` (~40h demo) + 30 GB EBS Free Tier: **$0.00 – $3.17** | `2 × t3.small` (ASG 730h: `$38.54`) + `2 × 30 GB gp3` (`$5.76`) + 2 Snapshots (`$0.60`): **$44.90** |
| Amazon RDS PostgreSQL | `db.t4g.micro` Single-AZ 20 GB (Free Tier): **$0.00** | `db.t4g.micro` **Multi-AZ** Primary + Standby (`20 GB gp3` + Backup): **$47.29** *(Live Single-AZ: `$21.74`)* |
| ALB (`medimind-alb`) & NAT Gateway + IPv4 | `1` ALB + `1` NAT GW (~40h demo) + IPv4: **$3.97** | `1` ALB (`$20.59`) + `2` NAT GW 24/7 (`$86.14`) + 100 GB data + 4 IPv4 (`$20.50`): **$127.23** |
| WAF (`us-east-1`), Secrets (`3`), Route 53*, S3 & ECR | WAF 4 rules (demo) + Secrets (`$1.20`) + S3/ECR: **~$9.72** | WAF 4 rules (`$9.60`) + Secrets (`$1.20`) + Route 53* (`$0.90`) + S3 (`$0.10`) + ECR (`$0.50`): **$12.30** |
| Amazon EFS & Amazon CloudWatch | EFS `0–1 GB` + CloudWatch 5 Alarms (`<= 10` Free Tier): **$0.00** | EFS `5 GB` Standard (`$1.80`) + CloudWatch 5 Alarms & Logs (`<= 10` Free Tier): **$1.80** |
| CloudFront, ASG, S3 Endpoint, ACM*, Budgets, Groq | CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, Budgets (`$20`), Groq 4-Key Pool: **$0.00** | CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, ACM*, Budgets, Groq 4-Key Pool: **$0.00** |
| **ESTIMATED MONTHLY TOTAL** | **~$16.86 / month** *(Actual Nov spend through Nov 27: **$11.57**, under `$20` Budget)* | **~$233.52 / month** *(Live 2 EC2 + 2 NAT + Single-AZ RDS without custom domain: **~$205.63 / month**)* |

### Custom Domain Rationale & AWS Pricing Calculator Evidence

- **`Route 53` & `ACM` Rationale (*):** **Route 53 (`$0.90/month`)** and **ACM (`$0`)** are budgeted in the Production Architecture for a custom domain; during the live Workshop, the team uses **CloudFront's default HTTPS domain (`https://d2typ9pphzk4as.cloudfront.net`)** to avoid commercial domain registration costs (`.com` `~$14/year`).
- **AWS Pricing Calculator Share Link:** `[📌 INSERT_AWS_PRICING_CALCULATOR_LINK_HERE]`
- **AWS Pricing Calculator Screenshot:** `[📌 INSERT_AWS_PRICING_CALCULATOR_SCREENSHOT_HERE]`

## 2.8. Risk Management, Contingency & Expected Outcomes

Proactive safeguards spanning clinical safety, Multi-AZ infrastructure resilience, and end-to-end live demo validation.

### Risk Management Matrix

| Key Risk | Impact / Likelihood | Mitigation Strategy |
| --- | --- | --- |
| Missed emergency red flags or negation traps | High / Medium | **Double Guardrails** handles unaccented & VI/EN negations, triggers 115 alerts, and blocks antibiotic prescriptions. |
| Blurry prescription OCR errors or HTTP 429 | High / Medium | **Groq API 4-Key Pool Failover** + 429 retry + `needs_review` flags enforcing Human-in-the-Loop confirmation. |
| Malicious uploads (Zip Bomb) or IDOR | High / Low | Private Subnet isolation, Magic Bytes & size caps, strict `owner_id` enforcement, and PII log redaction. |
| Groq API outage, single-AZ failure, or budget overrun | Medium / Low | Circuit Breaker fallback engine, Multi-AZ Auto Failover, and AWS Budgets alert at $20. |

### Contingency Plan & 5-Step Live Demo Validation

**Contingency Plan**

- **Circuit Breaker** (`core/ai/circuit_breaker.py`) automatically fails over after 5 consecutive API errors to the Fallback Clinical Engine & deterministic nutrition rules.
- Fast recovery of ChromaDB indexes from **Amazon S3** (via S3 Gateway Endpoint) and database state from **RDS Automated Snapshots**.

**5-Step Live Demo Flow**

1. Google OAuth 2.0 / 6-digit OTP sign-in & basic profile synchronization.
2. Double Guardrails test (115 emergency & negation trap) citing 364 RAG documents.
3. Prescription OCR with `needs_review`, confirmation & medication reminder bell.
4. Profile-synced BMR/TDEE meal plan from 2,500 Vietnamese dishes (Mon Ngon Moi Ngay).
5. ~30s Pre-Visit Summary, 2,144-facility map lookup & booking with confirmation email.
