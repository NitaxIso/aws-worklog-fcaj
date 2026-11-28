---
report_key: "worklogs"
report_language: "en"
report_fields: {"objectives":"- Amazon S3 Storage Security: Master Buckets/Objects, Block Public Access, Bucket Policies, Versioning, and SSE-S3/SSE-KMS encryption.\n- IAM Least Privilege & Zero-SSH (SSM): Apply EC2 IAM Roles without hardcoded Access Keys and administer Private instances via AWS Systems Manager (Session Manager) instead of port-22 SSH.\n- Private Amazon RDS Database: Study Amazon RDS for PostgreSQL in Private Subnets, port-5432 Security Groups, automated backups, and Single-AZ vs Multi-AZ.\n- Shared Storage & Private Routing: Explore Amazon EFS (Multi-AZ Mount Targets, KMS encryption) and VPC S3 Gateway Endpoints to optimize security and NAT costs.","achievements":"1. Amazon S3 Storage Security & IAM Least Privilege:\n- Hardened S3 Buckets: Practiced configuring Block Public Access, Bucket Policies, Versioning, and server-side encryption on S3.\n- IAM Roles for EC2: Granted temporary EC2 access to S3/ECR/Secrets without static credentials and verified Access Denied scenarios.\n\n2. CLI Administration & Zero-SSH via SSM Session Manager:\n- AWS CLI & CloudShell: Performed resource listing, S3 syncing, and inspection workflows via command line.\n- Port-22 Elimination: Mastered secure Private Subnet EC2 administration through AWS Systems Manager (Session Manager).\n\n3. Private Database (RDS), Amazon EFS & S3 Gateway Endpoint:\n- Secure Data Architecture: Understood isolating Amazon RDS for PostgreSQL in Private Subnets, sharing Multi-AZ files via KMS-encrypted Amazon EFS, and routing Private Subnet traffic internally to S3 via VPC Gateway Endpoints.\n\n4. Next Week Plan:\n- Week 4 Focus: Planned — Study core AWS Cybersecurity services (KMS, Secrets Manager, WAF, ACM, CloudTrail/GuardDuty) and scope the MediMind Clinical AI internship project.","tasks":[{"day":"2","desc":"- Study Amazon S3 (Buckets, Objects, storage classes) and core security controls: Block Public Access, Bucket Policies, Versioning, and SSE-S3 / SSE-KMS encryption.\n- Create private lab buckets, test access boundaries, and verify public-access blocks.","start":"2026-09-28","end":"2026-09-28","ref":"[Lab Amazon S3](https://000057.awsfcaj.com/); [S3 Security Best Practices](https://000069.awsfcaj.com/)"},{"day":"3","desc":"- Study the Principle of Least Privilege (IAM Least Privilege) and IAM Roles attached to EC2 instances.\n- Grant temporary EC2 access to S3 without hardcoded Access Keys and validate denied-permission behavior.\n- Attend AWS Cloud and AI Day Hanoi at the AWS Vietnam Office (26th Floor Bitexco): explore distributed cloud architecture (DynamoDB), AI Agent trends, DevSecOps (GuardDuty/Security Hub), and interactive tech demo booths.","start":"2026-09-29","end":"2026-09-29","ref":"[IAM Roles for EC2](https://000048.awsfcaj.com/); [IAM Policies](https://000044.awsfcaj.com/); Event 2 — AWS Cloud and AI Day Hanoi"},{"day":"4","desc":"- Practice AWS CloudShell, AWS CLI, and the Zero-SSH management pattern using AWS Systems Manager (Session Manager).\n- Run S3 CLI operations and review how to manage Private Subnet EC2 hosts without opening SSH port 22 or Bastion Hosts.","start":"2026-09-30","end":"2026-09-30","ref":"[AWS CLI](https://000011.awsfcaj.com/); [SSM Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)"},{"day":"5","desc":"- Study Amazon RDS for PostgreSQL: Private Subnet DB Subnet Groups and Security Groups accepting port 5432 strictly from the application tier.\n- Review Automated Backups, storage encryption, and failover trade-offs between Single-AZ and Multi-AZ Standby.","start":"2026-10-01","end":"2026-10-01","ref":"[Database Essentials with Amazon RDS](https://000005.awsfcaj.com/)"},{"day":"6","desc":"- Explore shared storage with Amazon EFS (Multi-AZ Mount Targets, KMS encryption) and VPC S3 Gateway Endpoints for private S3 traffic bypassing NAT Gateways.\n- Summarize weekly storage and security fundamentals and clean up all lab resources.","start":"2026-10-02","end":"2026-10-02","ref":"[Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html); [VPC Gateway Endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)"}]}
report_index: 2
title: "Week 3 Worklog"
date: 2026-09-28
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
---

### Week 3 Objectives:

* **Amazon S3 Storage Security:** Master Buckets/Objects, Block Public Access, Bucket Policies, Versioning, and SSE-S3/SSE-KMS encryption.
* **IAM Least Privilege & Zero-SSH (SSM):** Apply EC2 IAM Roles without hardcoded Access Keys and administer Private instances via AWS Systems Manager (Session Manager) instead of port-22 SSH.
* **Private Amazon RDS Database:** Study Amazon RDS for PostgreSQL in Private Subnets, port-5432 Security Groups, automated backups, and Single-AZ vs Multi-AZ.
* **Shared Storage & Private Routing:** Explore Amazon EFS (Multi-AZ Mount Targets, KMS encryption) and VPC S3 Gateway Endpoints to optimize security and NAT costs.

### Tasks to be carried out this week:
| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| 2 | - Study Amazon S3 (Buckets, Objects, storage classes) and core security controls: Block Public Access, Bucket Policies, Versioning, and SSE-S3 / SSE-KMS encryption.<br>- Create private lab buckets, test access boundaries, and verify public-access blocks. | 28/09/2026 | 28/09/2026 | [Lab Amazon S3](https://000057.awsfcaj.com/); [S3 Security Best Practices](https://000069.awsfcaj.com/) |
| 3 | - Study the Principle of Least Privilege (IAM Least Privilege) and IAM Roles attached to EC2 instances.<br>- Grant temporary EC2 access to S3 without hardcoded Access Keys and validate denied-permission behavior.<br>- Attend **AWS Cloud and AI Day Hanoi** at the AWS Vietnam Office (26th Floor Bitexco): explore distributed cloud architecture (DynamoDB), AI Agent trends, DevSecOps (GuardDuty/Security Hub), and interactive tech demo booths. | 29/09/2026 | 29/09/2026 | [IAM Roles for EC2](https://000048.awsfcaj.com/); [IAM Policies](https://000044.awsfcaj.com/); Event 2 — AWS Cloud and AI Day Hanoi |
| 4 | - Practice AWS CloudShell, AWS CLI, and the Zero-SSH management pattern using AWS Systems Manager (Session Manager).<br>- Run S3 CLI operations and review how to manage Private Subnet EC2 hosts without opening SSH port 22 or Bastion Hosts. | 30/09/2026 | 30/09/2026 | [AWS CLI](https://000011.awsfcaj.com/); [SSM Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html) |
| 5 | - Study Amazon RDS for PostgreSQL: Private Subnet DB Subnet Groups and Security Groups accepting port 5432 strictly from the application tier.<br>- Review Automated Backups, storage encryption, and failover trade-offs between Single-AZ and Multi-AZ Standby. | 01/10/2026 | 01/10/2026 | [Database Essentials with Amazon RDS](https://000005.awsfcaj.com/) |
| 6 | - Explore shared storage with Amazon EFS (Multi-AZ Mount Targets, KMS encryption) and VPC S3 Gateway Endpoints for private S3 traffic bypassing NAT Gateways.<br>- Summarize weekly storage and security fundamentals and clean up all lab resources. | 02/10/2026 | 02/10/2026 | [Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html); [VPC Gateway Endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html) |

### Week 3 Achievements:

* **1. Amazon S3 Storage Security & IAM Least Privilege:**
  * **Hardened S3 Buckets:** Practiced configuring Block Public Access, Bucket Policies, Versioning, and server-side encryption on S3.
  * **IAM Roles for EC2:** Granted temporary EC2 access to S3/ECR/Secrets without static credentials and verified Access Denied scenarios.

* **2. CLI Administration & Zero-SSH via SSM Session Manager:**
  * **AWS CLI & CloudShell:** Performed resource listing, S3 syncing, and inspection workflows via command line.
  * **Port-22 Elimination:** Mastered secure Private Subnet EC2 administration through AWS Systems Manager (Session Manager).

* **3. Private Database (RDS), Amazon EFS & S3 Gateway Endpoint:**
  * **Secure Data Architecture:** Understood isolating Amazon RDS for PostgreSQL in Private Subnets, sharing Multi-AZ files via KMS-encrypted Amazon EFS, and routing Private Subnet traffic internally to S3 via VPC Gateway Endpoints.

* **4. Next Week Plan:**
  * **Week 4 Focus:** Planned — Study core AWS Cybersecurity services (KMS, Secrets Manager, WAF, ACM, CloudTrail/GuardDuty) and scope the MediMind Clinical AI internship project.
