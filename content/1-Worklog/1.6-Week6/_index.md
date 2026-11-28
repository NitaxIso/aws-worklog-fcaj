---
report_key: "worklogs"
report_language: "en"
report_fields: {"objectives":"- Load Balancing & Auto Scaling: Study Application Load Balancer (ALB), Target Group Health Checks, Golden AMIs, IMDSv2-hardened Launch Templates, and Auto Scaling Groups (ASG).\n- Operational Monitoring & Alerting: Explore Amazon CloudWatch (Logs, Metrics, Alarms) paired with Amazon SNS email notifications.\n- Architecture Cost Governance: Analyze cost drivers in the MediMind architecture (NAT Gateways, Multi-AZ RDS, IPv4) using AWS Budgets and AWS Pricing Calculator.\n- Three Security Blog Topics: Select three security-focused blog topics (GuardDuty, CloudTrail, End User Messaging Notify) and outline Blog 1 on Amazon GuardDuty.","achievements":"1. High Availability & Instance Hardening (ALB, ASG, IMDSv2):\n- Load Distribution & Resilience: Mastered Layer-7 ALB routing into Dual-AZ Private Subnets, Golden AMI baking, and CPU Target Tracking policies in Auto Scaling Groups.\n- EC2 Metadata Security: Understood enforcing IMDSv2 on Launch Templates to mitigate SSRF-based IAM credential theft.\n\n2. CloudWatch/SNS Monitoring & Cost Governance:\n- Observability & Alerts: Learned application log collection, CloudWatch Alarms for EC2/ALB/RDS, and automated Amazon SNS email alerting.\n- Budget Discipline: Identified primary AWS cost drivers and aligned cost controls using AWS Budgets ($20 demo guard) and AWS Pricing Calculator.\n\n3. Security Blog Roadmap & Implementation Readiness:\n- Blog 1 Outline: Finalized three security blog topics (GuardDuty, CloudTrail, End User Messaging Notify) and prepared the outline and official AWS references for Amazon GuardDuty.\n\n4. Next Week Plan:\n- Week 7 Focus: Planned — Bootstrap the MediMind Clinical AI repository, build SQLite authentication, integrate Gemini AI and Hybrid OCR, and publish Blog 1 on Amazon GuardDuty.","tasks":[{"day":"2","desc":"- Study Application Load Balancer (ALB), Target Groups, and Layer-7 Health Checks (/health).\n- Sketch traffic distribution from ALB (Public Subnets) to application instances isolated in Private Subnets across two Availability Zones.","start":"2026-10-19","end":"2026-10-19","ref":"[Highly Available Web Applications](https://000101.awsfcaj.com/)"},{"day":"3","desc":"- Study Golden AMIs, Launch Templates, and EC2 Auto Scaling Groups (CPU Target Tracking policies and automatic AZ recovery).\n- Review enforcing IMDSv2 (Instance Metadata Service v2) in Launch Templates to defend against SSRF credential theft.","start":"2026-10-20","end":"2026-10-20","ref":"[Scaling Applications with EC2 Auto Scaling](https://000006.awsfcaj.com/)"},{"day":"4","desc":"- Explore Amazon CloudWatch (Log Groups, Metrics, Alarms) and Amazon SNS.\n- Design foundational operational alarms for EC2 CPU, ALB UnHealthyHostCount, and RDS CPU routed to an operations email.","start":"2026-10-21","end":"2026-10-21","ref":"[Monitoring with CloudWatch](https://000008.awsfcaj.com/); [CloudWatch Advanced](https://000036.awsfcaj.com/)"},{"day":"5","desc":"- Review MediMind architecture cost drivers (NAT Gateways, Multi-AZ RDS, Public IPv4) using AWS Budgets ($20 demo threshold) and AWS Pricing Calculator.\n- Select three Information Assurance blog topics: Amazon GuardDuty, AWS CloudTrail, and AWS End User Messaging Notify.","start":"2026-10-22","end":"2026-10-22","ref":"[AWS Budgets](https://000007.awsfcaj.com/); [Cost and Usage Management](https://000064.awsfcaj.com/); [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical)"},{"day":"6","desc":"- Collect official AWS documentation and draft a detailed outline for Blog 1 — Amazon GuardDuty (context, telemetry sources, threat findings, and pricing notes).\n- Review the screen list and curated medical datasets to prepare for Week 7 implementation.","start":"2026-10-23","end":"2026-10-23","ref":"[Amazon GuardDuty User Guide](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html); [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical)"}]}
report_index: 5
title: "Week 6 Worklog"
date: 2026-10-19
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

### Week 6 Objectives:

* **Load Balancing & Auto Scaling:** Study Application Load Balancer (ALB), Target Group Health Checks, Golden AMIs, IMDSv2-hardened Launch Templates, and Auto Scaling Groups (ASG).
* **Operational Monitoring & Alerting:** Explore Amazon CloudWatch (Logs, Metrics, Alarms) paired with Amazon SNS email notifications.
* **Architecture Cost Governance:** Analyze cost drivers in the MediMind architecture (NAT Gateways, Multi-AZ RDS, IPv4) using AWS Budgets and AWS Pricing Calculator.
* **Three Security Blog Topics:** Select three security-focused blog topics (GuardDuty, CloudTrail, End User Messaging Notify) and outline Blog 1 on Amazon GuardDuty.

### Tasks to be carried out this week:
| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| 2 | - Study Application Load Balancer (ALB), Target Groups, and Layer-7 Health Checks (/health).<br>- Sketch traffic distribution from ALB (Public Subnets) to application instances isolated in Private Subnets across two Availability Zones. | 19/10/2026 | 19/10/2026 | [Highly Available Web Applications](https://000101.awsfcaj.com/) |
| 3 | - Study Golden AMIs, Launch Templates, and EC2 Auto Scaling Groups (CPU Target Tracking policies and automatic AZ recovery).<br>- Review enforcing IMDSv2 (Instance Metadata Service v2) in Launch Templates to defend against SSRF credential theft. | 20/10/2026 | 20/10/2026 | [Scaling Applications with EC2 Auto Scaling](https://000006.awsfcaj.com/) |
| 4 | - Explore Amazon CloudWatch (Log Groups, Metrics, Alarms) and Amazon SNS.<br>- Design foundational operational alarms for EC2 CPU, ALB UnHealthyHostCount, and RDS CPU routed to an operations email. | 21/10/2026 | 21/10/2026 | [Monitoring with CloudWatch](https://000008.awsfcaj.com/); [CloudWatch Advanced](https://000036.awsfcaj.com/) |
| 5 | - Review MediMind architecture cost drivers (NAT Gateways, Multi-AZ RDS, Public IPv4) using AWS Budgets ($20 demo threshold) and AWS Pricing Calculator.<br>- Select three Information Assurance blog topics: Amazon GuardDuty, AWS CloudTrail, and AWS End User Messaging Notify. | 22/10/2026 | 22/10/2026 | [AWS Budgets](https://000007.awsfcaj.com/); [Cost and Usage Management](https://000064.awsfcaj.com/); [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical) |
| 6 | - Collect official AWS documentation and draft a detailed outline for Blog 1 — Amazon GuardDuty (context, telemetry sources, threat findings, and pricing notes).<br>- Review the screen list and curated medical datasets to prepare for Week 7 implementation. | 23/10/2026 | 23/10/2026 | [Amazon GuardDuty User Guide](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html); [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical) |

### Week 6 Achievements:

* **1. High Availability & Instance Hardening (ALB, ASG, IMDSv2):**
  * **Load Distribution & Resilience:** Mastered Layer-7 ALB routing into Dual-AZ Private Subnets, Golden AMI baking, and CPU Target Tracking policies in Auto Scaling Groups.
  * **EC2 Metadata Security:** Understood enforcing IMDSv2 on Launch Templates to mitigate SSRF-based IAM credential theft.

* **2. CloudWatch/SNS Monitoring & Cost Governance:**
  * **Observability & Alerts:** Learned application log collection, CloudWatch Alarms for EC2/ALB/RDS, and automated Amazon SNS email alerting.
  * **Budget Discipline:** Identified primary AWS cost drivers and aligned cost controls using AWS Budgets (`$20` demo guard) and AWS Pricing Calculator.

* **3. Security Blog Roadmap & Implementation Readiness:**
  * **Blog 1 Outline:** Finalized three security blog topics (GuardDuty, CloudTrail, End User Messaging Notify) and prepared the outline and official AWS references for Amazon GuardDuty.

* **4. Next Week Plan:**
  * **Week 7 Focus:** Planned — Bootstrap the MediMind Clinical AI repository, build SQLite authentication, integrate Gemini AI and Hybrid OCR, and publish Blog 1 on Amazon GuardDuty.
