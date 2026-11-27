---
report_key: "workshopChapters"
report_language: "en"
report_fields: {"shortTitle": "Workshop Overview", "customTitle": "5.1. Workshop Overview & AWS Architecture", "summary": "Clinical problem statement, 5 core modules of MediMind Clinical AI, target 3-tier AWS VPC architecture in ap-southeast-1, and cost estimation.", "content": "MediMind Clinical AI is a multimodal clinical assistant with 5 modules (Double Guardrails Triage, Prescription Reconciliation OCR, Hybrid RAG over 364 medical documents, BMR/TDEE Nutrition over 2,500 Vietnamese dishes, and 2,144-facility appointment booking), deployed on a 3-tier AWS VPC (10.0.0.0/16) in ap-southeast-1.", "notes": "", "steps": [{"num": "5.1.1", "title": "Clinical Problem & 5 Core Modules of MediMind Clinical AI", "summary": "MediMind addresses tertiary hospital overcrowding and unsafe ad-hoc health lookups through five integrated clinical modules:", "table": {"headers": ["Module", "Key Source Files", "Capabilities & Dataset Scale"], "rows": [["1. Clinical Triage & Double Guardrails", "`core/triage.py`, `core/chat/chat_service.py`", "3-tier risk stratification (Green/Yellow/Red), negation & unaccented Vietnamese handling, 115 emergency alerts, blocks self-prescribing antibiotics."], ["2. Prescription OCR Reconciliation", "`core/ocr/pipeline_orchestrator.py`, `reconciliation_service.py`", "Vision LLM (`qwen/qwen3.8-27b` via Groq 4-Key Pool Failover), field-by-field verification, dosage mismatch warnings, and per-user medication reminders."], ["3. Grounded Hybrid Medical RAG", "`core/chat/rag_service.py`, `ingest.py`", "Combines BM25 + ChromaDB vector search indexing **364 verified medical documents** (MedlinePlus NIH & Ministry of Health protocols)."], ["4. Personalized Clinical Nutrition", "`core/nutrition/nutrition_meal_planner.py`, `nutrition_rules.py`", "BMR/TDEE survey synced from user profile, multi-condition & 12-allergen fail-closed filtering across **2,500 Vietnamese dishes**."], ["5. Pre-visit Summary & Booking", "`core/routers/appointments.py`, `facilities.py`, `notifications.py`", "Structured pre-visit intake summary, map lookup, and booking across **2,144 healthcare facilities** (1,505 HCMC + 639 Hanoi) with email confirmation."]]}}, {"num": "5.1.2", "title": "Target 3-Tier AWS VPC Architecture (ap-southeast-1)", "summary": "Workloads are isolated across three network tiers (`Public` → `Private App` → `Private DB`), protected at the edge by AWS WAF and served over HTTPS via Amazon CloudFront.", "bullets": ["**Flows 1–2 (Edge HTTPS :443):** User traffic traverses AWS WAF (OWASP Top 10, SQLi, XSS, Rate Limit) and Amazon CloudFront, which caches `/static/*` at edge locations.", "**Flows 3–4 (Ingress & ALB):** Dynamic `/api/*` requests enter via Internet Gateway to the Internet-facing Application Load Balancer spanning 2 Public Subnets.", "**Flow 5 (Private App Tier `:8000`):** ALB forwards HTTP `:8000` to Private EC2 (no Public IP). The container pulls images from ECR, fetches secrets via IAM Role, persists ChromaDB/uploads on a `20 GB gp3` KMS-encrypted EBS volume, and backs up to S3.", "**Flow 6 (Isolated DB Tier `:5432`):** EC2 connects to Amazon RDS for PostgreSQL 16.16 in Private DB Subnets with zero Internet routing.", "**Flows 7–9 (Outbound via NAT Gateway):** All external calls (Groq AI, Google OAuth 2.0, Gmail SMTP, SpeedSMS) egress through a single NAT Gateway in `Public Subnet A`."], "images": [{"url": "static/images/5-Workshop/5.1-Workshop-overview/medimind-aws-architecture.png?v=20261127", "caption": "Figure 00 — MediMind Clinical AI 3-Tier AWS VPC Architecture in ap-southeast-1"}]}, {"num": "5.1.3", "title": "AWS Services & Cost Estimation", "summary": "Designed to stay economical for hands-on workshops while scaling cleanly to Multi-AZ production:", "table": {"headers": ["Scenario", "Core Infrastructure", "Estimated Monthly Cost", "Optimization Lever"], "rows": [["Dev / PoC Workshop (Single-AZ)", "`1 × t3.small`, `20 GB gp3` EBS, RDS `db.t4g.micro`, S3, ECR, ALB, NAT GW, WAF, CloudFront", "**~$16.86 / month** (~$202.32/year)", "Local ChromaDB on EBS instead of managed Vector DB + Groq 4-Key Pool Free Tier."], ["Production Multi-AZ (10,000 MAU)", "`2 × t3.small` Multi-AZ, EFS `/uploads`, RDS Multi-AZ, ALB, `2 × NAT GW`, WAF, Secrets Manager", "**~$220.95 – $233.45 / month**", "~$0.0088 – $0.0093 per consultation without dedicated GPU instances."]]}}]}
report_index: 0
report_shared: {"code": "5.1"}
title: "Workshop Overview"
date: "2026-11-27"
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
---

# 5.1. Workshop Overview & AWS Architecture

Clinical problem statement, 5 core modules of MediMind Clinical AI, target 3-tier AWS VPC architecture in ap-southeast-1, and cost estimation.

## 5.1.1 — Clinical Problem & 5 Core Modules of MediMind Clinical AI

MediMind addresses tertiary hospital overcrowding and unsafe ad-hoc health lookups through five integrated clinical modules:

| Module | Key Source Files | Capabilities & Dataset Scale |
| --- | --- | --- |
| 1. Clinical Triage & Double Guardrails | `core/triage.py`, `core/chat/chat_service.py` | 3-tier risk stratification (Green/Yellow/Red), negation & unaccented Vietnamese handling, 115 emergency alerts, blocks self-prescribing antibiotics. |
| 2. Prescription OCR Reconciliation | `core/ocr/pipeline_orchestrator.py`, `reconciliation_service.py` | Vision LLM (`qwen/qwen3.8-27b` via Groq 4-Key Pool Failover), field-by-field verification, dosage mismatch warnings, and per-user medication reminders. |
| 3. Grounded Hybrid Medical RAG | `core/chat/rag_service.py`, `ingest.py` | Combines BM25 + ChromaDB vector search indexing **364 verified medical documents** (MedlinePlus NIH & Ministry of Health protocols). |
| 4. Personalized Clinical Nutrition | `core/nutrition/nutrition_meal_planner.py`, `nutrition_rules.py` | BMR/TDEE survey synced from user profile, multi-condition & 12-allergen fail-closed filtering across **2,500 Vietnamese dishes**. |
| 5. Pre-visit Summary & Booking | `core/routers/appointments.py`, `facilities.py`, `notifications.py` | Structured pre-visit intake summary, map lookup, and booking across **2,144 healthcare facilities** (1,505 HCMC + 639 Hanoi) with email confirmation. |

## 5.1.2 — Target 3-Tier AWS VPC Architecture (ap-southeast-1)

Workloads are isolated across three network tiers (`Public` → `Private App` → `Private DB`), protected at the edge by AWS WAF and served over HTTPS via Amazon CloudFront.

- **Flows 1–2 (Edge HTTPS :443):** User traffic traverses AWS WAF (OWASP Top 10, SQLi, XSS, Rate Limit) and Amazon CloudFront, which caches `/static/*` at edge locations.
- **Flows 3–4 (Ingress & ALB):** Dynamic `/api/*` requests enter via Internet Gateway to the Internet-facing Application Load Balancer spanning 2 Public Subnets.
- **Flow 5 (Private App Tier `:8000`):** ALB forwards HTTP `:8000` to Private EC2 (no Public IP). The container pulls images from ECR, fetches secrets via IAM Role, persists ChromaDB/uploads on a `20 GB gp3` KMS-encrypted EBS volume, and backs up to S3.
- **Flow 6 (Isolated DB Tier `:5432`):** EC2 connects to Amazon RDS for PostgreSQL 16.16 in Private DB Subnets with zero Internet routing.
- **Flows 7–9 (Outbound via NAT Gateway):** All external calls (Groq AI, Google OAuth 2.0, Gmail SMTP, SpeedSMS) egress through a single NAT Gateway in `Public Subnet A`.

![Figure 00 — MediMind Clinical AI 3-Tier AWS VPC Architecture in ap-southeast-1](../../../static/images/5-Workshop/5.1-Workshop-overview/medimind-aws-architecture.png?v=20261127)
*Figure 00 — MediMind Clinical AI 3-Tier AWS VPC Architecture in ap-southeast-1*

## 5.1.3 — AWS Services & Cost Estimation

Designed to stay economical for hands-on workshops while scaling cleanly to Multi-AZ production:

| Scenario | Core Infrastructure | Estimated Monthly Cost | Optimization Lever |
| --- | --- | --- | --- |
| Dev / PoC Workshop (Single-AZ) | `1 × t3.small`, `20 GB gp3` EBS, RDS `db.t4g.micro`, S3, ECR, ALB, NAT GW, WAF, CloudFront | **~$16.86 / month** (~$202.32/year) | Local ChromaDB on EBS instead of managed Vector DB + Groq 4-Key Pool Free Tier. |
| Production Multi-AZ (10,000 MAU) | `2 × t3.small` Multi-AZ, EFS `/uploads`, RDS Multi-AZ, ALB, `2 × NAT GW`, WAF, Secrets Manager | **~$220.95 – $233.45 / month** | ~$0.0088 – $0.0093 per consultation without dedicated GPU instances. |
