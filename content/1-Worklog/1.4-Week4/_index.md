---
report_key: "worklogs"
report_language: "en"
report_fields: {"objectives":"- Data Encryption & Secrets Management: Master AWS KMS (Encryption at Rest for EBS/RDS/EFS/S3) and AWS Secrets Manager to centralize DB credentials and API keys without hardcoding.\n- Web Application Defense & TLS Certificates: Study AWS WAF (OWASP Top 10 SQLi/XSS/Rate Limiting) and AWS Certificate Manager (ACM) for HTTPS traffic protection.\n- Security Monitoring & Auditing (Detection & Audit): Explore AWS CloudTrail, VPC Flow Logs, and Amazon GuardDuty for threat detection on AWS.\n- Project Scoping & Requirements: Analyze the MediMind Clinical AI healthcare use-case, health-data privacy (PII) requirements, and align module ownership with the team.","achievements":"1. Data Protection & Key Management (KMS & Secrets Manager):\n- Encryption & Secret Hygiene: Understood Encryption at Rest via AWS KMS and how applications fetch DB passwords and API keys securely from AWS Secrets Manager.\n\n2. Edge Defense & Threat Detection (WAF, ACM, CloudTrail, GuardDuty):\n- Web Perimeter Protection: Mastered OWASP Top 10 and Rate Limiting rule groups in AWS WAF alongside TLS/HTTPS certificate management in AWS ACM.\n- Security Auditing & Detection: Distinguished AWS CloudTrail API auditing, VPC Flow Logs network visibility, and automated threat detection in Amazon GuardDuty.\n\n3. MediMind Clinical AI Project Scoping:\n- Problem & PII Safeguards: Defined the 5 core modules (Symptom Triage, Prescription OCR, Medical RAG, Nutrition, Clinic Map) and anchored health-data security constraints early in the design.\n\n4. Next Week Plan:\n- Week 5 Focus: Planned — Study secure container packaging and CI/CD (Docker, Amazon ECR, AWS CodeBuild), CloudFront/Route 53 edge delivery, preliminary 3-tier architecture, and the draft Proposal.","tasks":[{"day":"2","desc":"- Study AWS KMS (Encryption at Rest key management for EBS, RDS, EFS, S3) and AWS Secrets Manager.\n- Review centralized credential and API key storage patterns to eliminate hardcoded secrets in source code.","start":"2026-10-05","end":"2026-10-05","ref":"[AWS KMS](https://000033.awsfcaj.com/); [Secrets Manager](https://000096.awsfcaj.com/)"},{"day":"3","desc":"- Study AWS WAF (Web ACLs, OWASP Top 10 rule groups blocking SQLi/XSS, and Rate Limiting against request floods).\n- Review AWS Certificate Manager (ACM) for provisioning and auto-renewing TLS/HTTPS certificates (Encryption in Transit).","start":"2026-10-06","end":"2026-10-06","ref":"[AWS WAF](https://000026.awsfcaj.com/); [AWS ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html)"},{"day":"4","desc":"- Study foundational AWS security auditing and detection services: AWS CloudTrail (API audit trails), VPC Flow Logs, and Amazon GuardDuty (automated threat detection).\n- Document how preventive controls (IAM/WAF/KMS) pair with detective controls (CloudTrail/GuardDuty) in Defense-in-Depth.","start":"2026-10-07","end":"2026-10-07","ref":"[VPC Flow Logs](https://000074.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/)"},{"day":"5","desc":"- Scope the internship project topic: analyze the digital healthcare assistant use-case (early symptom triage, prescription OCR, clinical nutrition, and clinic lookup).\n- Define target users, priority capabilities, and sensitive health-data (PII) protection requirements.","start":"2026-10-08","end":"2026-10-08","ref":"[Project](https://github.com/MediMind-Clinical-AI/chatbot_medical)"},{"day":"6","desc":"- Align the MediMind Clinical AI project scope and module breakdown with the team.\n- Map learned security standards (Private Subnets, Secrets Manager, WAF, Zero-SSH) as mandatory constraints for the project architecture.","start":"2026-10-09","end":"2026-10-09","ref":"[Project](https://github.com/MediMind-Clinical-AI/chatbot_medical)"}]}
report_index: 3
title: "Week 4 Worklog"
date: 2026-10-05
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
---

### Week 4 Objectives:

* **Data Encryption & Secrets Management:** Master AWS KMS (Encryption at Rest for EBS/RDS/EFS/S3) and AWS Secrets Manager to centralize DB credentials and API keys without hardcoding.
* **Web Application Defense & TLS Certificates:** Study AWS WAF (OWASP Top 10 SQLi/XSS/Rate Limiting) and AWS Certificate Manager (ACM) for HTTPS traffic protection.
* **Security Monitoring & Auditing (Detection & Audit):** Explore AWS CloudTrail, VPC Flow Logs, and Amazon GuardDuty for threat detection on AWS.
* **Project Scoping & Requirements:** Analyze the MediMind Clinical AI healthcare use-case, health-data privacy (PII) requirements, and align module ownership with the team.

### Tasks to be carried out this week:
| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| 2 | - Study AWS KMS (Encryption at Rest key management for EBS, RDS, EFS, S3) and AWS Secrets Manager.<br>- Review centralized credential and API key storage patterns to eliminate hardcoded secrets in source code. | 05/10/2026 | 05/10/2026 | [AWS KMS](https://000033.awsfcaj.com/); [Secrets Manager](https://000096.awsfcaj.com/) |
| 3 | - Study AWS WAF (Web ACLs, OWASP Top 10 rule groups blocking SQLi/XSS, and Rate Limiting against request floods).<br>- Review AWS Certificate Manager (ACM) for provisioning and auto-renewing TLS/HTTPS certificates (Encryption in Transit). | 06/10/2026 | 06/10/2026 | [AWS WAF](https://000026.awsfcaj.com/); [AWS ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html) |
| 4 | - Study foundational AWS security auditing and detection services: AWS CloudTrail (API audit trails), VPC Flow Logs, and Amazon GuardDuty (automated threat detection).<br>- Document how preventive controls (IAM/WAF/KMS) pair with detective controls (CloudTrail/GuardDuty) in Defense-in-Depth. | 07/10/2026 | 07/10/2026 | [VPC Flow Logs](https://000074.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/) |
| 5 | - Scope the internship project topic: analyze the digital healthcare assistant use-case (early symptom triage, prescription OCR, clinical nutrition, and clinic lookup).<br>- Define target users, priority capabilities, and sensitive health-data (PII) protection requirements. | 08/10/2026 | 08/10/2026 | [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical) |
| 6 | - Align the MediMind Clinical AI project scope and module breakdown with the team.<br>- Map learned security standards (Private Subnets, Secrets Manager, WAF, Zero-SSH) as mandatory constraints for the project architecture. | 09/10/2026 | 09/10/2026 | [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical) |

### Week 4 Achievements:

* **1. Data Protection & Key Management (KMS & Secrets Manager):**
  * **Encryption & Secret Hygiene:** Understood Encryption at Rest via AWS KMS and how applications fetch DB passwords and API keys securely from AWS Secrets Manager.

* **2. Edge Defense & Threat Detection (WAF, ACM, CloudTrail, GuardDuty):**
  * **Web Perimeter Protection:** Mastered OWASP Top 10 and Rate Limiting rule groups in AWS WAF alongside TLS/HTTPS certificate management in AWS ACM.
  * **Security Auditing & Detection:** Distinguished AWS CloudTrail API auditing, VPC Flow Logs network visibility, and automated threat detection in Amazon GuardDuty.

* **3. MediMind Clinical AI Project Scoping:**
  * **Problem & PII Safeguards:** Defined the 5 core modules (Symptom Triage, Prescription OCR, Medical RAG, Nutrition, Clinic Map) and anchored health-data security constraints early in the design.

* **4. Next Week Plan:**
  * **Week 5 Focus:** Planned — Study secure container packaging and CI/CD (Docker, Amazon ECR, AWS CodeBuild), CloudFront/Route 53 edge delivery, preliminary 3-tier architecture, and the draft Proposal.
