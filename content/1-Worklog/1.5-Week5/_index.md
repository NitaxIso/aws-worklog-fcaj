---
report_key: "worklogs"
report_language: "en"
report_fields: {"objectives":"- Container Security (Docker & Amazon ECR): Study non-root container packaging, .dockerignore optimization, Scan on Push vulnerability scanning, and AES256 encryption on ECR.\n- Automated Build Pipeline (AWS CodeBuild): Explore automated GitHub-to-ECR Docker builds using Least-Privilege IAM Service Roles.\n- Global Edge Delivery (CloudFront & Route 53): Study HTTPS distribution via Amazon CloudFront, Origin Proxy masking, and attaching AWS WAF at the Edge.\n- Preliminary Architecture & Draft Proposal: Design the 3-tier VPC blueprint for MediMind Clinical AI and complete the initial Project Proposal draft.","achievements":"1. Secure Container Packaging & Build Pipeline (Docker, ECR, CodeBuild):\n- Container Security: Mastered non-root Docker builds, ECR Scan on Push + AES256 encryption, and automated AWS CodeBuild container pipelines.\n\n2. Edge HTTPS Architecture (CloudFront & Route 53):\n- Perimeter Delivery: Understood global HTTPS delivery via Amazon CloudFront, origin hiding paired with AWS WAF (us-east-1), and DNS routing via Amazon Route 53.\n\n3. Preliminary 3-Tier Blueprint & Draft Proposal for MediMind Clinical AI:\n- System Architecture: Outlined the 3-tier VPC design (Public – Private App – Private DB) connecting CloudFront → WAF → ALB → EC2 Docker → RDS/EFS/S3 and outbound AI APIs via NAT Gateway.\n- Draft Proposal: Documented the clinical problem statement, 5 core modules, clinical safety/security goals, and technical risks to validate.\n\n4. Next Week Plan:\n- Week 6 Focus: Planned — Study High Availability (ALB, Golden AMI, IMDSv2 Launch Templates, Auto Scaling Groups), CloudWatch/SNS monitoring, Budgets/Calculator cost governance, and outline the 3 security blogs.","tasks":[{"day":"2","desc":"- Study secure Docker packaging (non-root containers, .dockerignore image optimization) and Amazon ECR repositories.\n- Review automated vulnerability scanning (Scan on Push) and AES256 image encryption on ECR.","start":"2026-10-12","end":"2026-10-12","ref":"[Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html)"},{"day":"3","desc":"- Study AWS CodeBuild for automated container builds: buildspec.yml structure, pulling source from GitHub, building images, and pushing to Amazon ECR.\n- Review Least-Privilege IAM Service Role permissions for CodeBuild pipelines.","start":"2026-10-13","end":"2026-10-13","ref":"[AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html)"},{"day":"4","desc":"- Study Amazon CloudFront and Amazon Route 53 at the edge: global HTTPS delivery and Origin Proxy masking of backend origins.\n- Review attaching AWS WAF (us-east-1) directly to CloudFront Distributions to block malicious traffic at the edge.","start":"2026-10-14","end":"2026-10-14","ref":"[CloudFront](https://000094.awsfcaj.com/); [Route 53](https://000010.awsfcaj.com/)"},{"day":"5","desc":"- Design the preliminary MediMind Clinical AI architecture using a 3-tier VPC model (Public – Private App – Private DB) across two Availability Zones.\n- Map the end-to-end data flow: Users → CloudFront/WAF → ALB → Private EC2 Docker → RDS/EFS/S3 and outbound AI services via NAT Gateway.","start":"2026-10-15","end":"2026-10-15","ref":"[Project](https://github.com/MediMind-Clinical-AI/chatbot_medical)"},{"day":"6","desc":"- Draft the Project Proposal covering the problem statement, 5 core modules, clinical safety standards, and security objectives.\n- Enumerate technical, security, and cost risks to verify before entering implementation.","start":"2026-10-16","end":"2026-10-16","ref":"[Project](https://github.com/MediMind-Clinical-AI/chatbot_medical)"}]}
report_index: 4
title: "Week 5 Worklog"
date: 2026-10-12
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
---

### Week 5 Objectives:

* **Container Security (Docker & Amazon ECR):** Study non-root container packaging, `.dockerignore` optimization, `Scan on Push` vulnerability scanning, and AES256 encryption on ECR.
* **Automated Build Pipeline (AWS CodeBuild):** Explore automated GitHub-to-ECR Docker builds using Least-Privilege IAM Service Roles.
* **Global Edge Delivery (CloudFront & Route 53):** Study HTTPS distribution via Amazon CloudFront, Origin Proxy masking, and attaching AWS WAF at the Edge.
* **Preliminary Architecture & Draft Proposal:** Design the 3-tier VPC blueprint for MediMind Clinical AI and complete the initial Project Proposal draft.

### Tasks to be carried out this week:
| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| 2 | - Study secure Docker packaging (non-root containers, .dockerignore image optimization) and Amazon ECR repositories.<br>- Review automated vulnerability scanning (Scan on Push) and AES256 image encryption on ECR. | 12/10/2026 | 12/10/2026 | [Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html) |
| 3 | - Study AWS CodeBuild for automated container builds: buildspec.yml structure, pulling source from GitHub, building images, and pushing to Amazon ECR.<br>- Review Least-Privilege IAM Service Role permissions for CodeBuild pipelines. | 13/10/2026 | 13/10/2026 | [AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html) |
| 4 | - Study Amazon CloudFront and Amazon Route 53 at the edge: global HTTPS delivery and Origin Proxy masking of backend origins.<br>- Review attaching AWS WAF (us-east-1) directly to CloudFront Distributions to block malicious traffic at the edge. | 14/10/2026 | 14/10/2026 | [CloudFront](https://000094.awsfcaj.com/); [Route 53](https://000010.awsfcaj.com/) |
| 5 | - Design the preliminary MediMind Clinical AI architecture using a 3-tier VPC model (Public – Private App – Private DB) across two Availability Zones.<br>- Map the end-to-end data flow: Users → CloudFront/WAF → ALB → Private EC2 Docker → RDS/EFS/S3 and outbound AI services via NAT Gateway. | 15/10/2026 | 15/10/2026 | [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical) |
| 6 | - Draft the Project Proposal covering the problem statement, 5 core modules, clinical safety standards, and security objectives.<br>- Enumerate technical, security, and cost risks to verify before entering implementation. | 16/10/2026 | 16/10/2026 | [Project](https://github.com/MediMind-Clinical-AI/chatbot_medical) |

### Week 5 Achievements:

* **1. Secure Container Packaging & Build Pipeline (Docker, ECR, CodeBuild):**
  * **Container Security:** Mastered non-root Docker builds, ECR `Scan on Push` + AES256 encryption, and automated AWS CodeBuild container pipelines.

* **2. Edge HTTPS Architecture (CloudFront & Route 53):**
  * **Perimeter Delivery:** Understood global HTTPS delivery via Amazon CloudFront, origin hiding paired with AWS WAF (`us-east-1`), and DNS routing via Amazon Route 53.

* **3. Preliminary 3-Tier Blueprint & Draft Proposal for MediMind Clinical AI:**
  * **System Architecture:** Outlined the 3-tier VPC design (Public – Private App – Private DB) connecting CloudFront → WAF → ALB → EC2 Docker → RDS/EFS/S3 and outbound AI APIs via NAT Gateway.
  * **Draft Proposal:** Documented the clinical problem statement, 5 core modules, clinical safety/security goals, and technical risks to validate.

* **4. Next Week Plan:**
  * **Week 6 Focus:** Planned — Study High Availability (ALB, Golden AMI, IMDSv2 Launch Templates, Auto Scaling Groups), CloudWatch/SNS monitoring, Budgets/Calculator cost governance, and outline the 3 security blogs.
