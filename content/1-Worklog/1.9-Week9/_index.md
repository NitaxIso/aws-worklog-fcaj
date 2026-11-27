---
report_key: "worklogs"
report_language: "en"
report_fields: {"objectives":"- Networking & Access Setup: Prepare VPC, Subnets, Route Tables, IAM Roles, Policies, and Security Groups for staging.\n- Database Connectivity: Set up the target database layer and verify Backend queries with sample data.\n- Security Controls Study: Evaluate needs for data encryption via AWS KMS and perimeter filtering via AWS WAF.\n- Blog 3 — AWS End User Messaging Notify: Draft, review diagrams and citations, and finalize the Notify article in BlogsPosted.","achievements":"1. Foundational Infrastructure & Data Connectivity:\n- Staging Building Blocks: Prepared foundational networking and permission components for the testing environment.\n- Backend-to-Database Check: Verified connectivity between the Backend application and data layer using sample data.\n\n2. Configured vs Researched Security Scope:\n- Network & IAM Alignment: Deepened understanding of how network rules and IAM policies interact.\n- Clear Scope Boundary: Distinguished configured security components from capabilities researched only (KMS/WAF).\n\n3. Technical Blog 3 — AWS End User Messaging Notify:\n- Three Blogs Complete: Completed technical Blog 3 on AWS End User Messaging Notify, bringing BlogsPosted to three full articles.\n- Scope Clarification: Researching the OTP service does not imply it has been integrated into the application project.\n\n4. Next Week Plan:\n- Week 10 Focus: Planned — Deploy the prototype to a testing environment, validate workflows, monitor logs/costs, and synchronize all three blogs with the Worklog.","tasks":[{"day":"2","desc":"- Review architecture and prepare VPC, Subnets, and Route Tables per deployment plan.\n- Verify planned network connectivity paths across components.","start":"2026-11-09","end":"2026-11-09","ref":"[Amazon VPC](https://000003.awsfcaj.com/); [Networking on AWS Workshop](https://000092.awsfcaj.com/)"},{"day":"3","desc":"- Configure IAM Roles, Policies, and Security Groups for application access.\n- Draft the AWS End User Messaging Notify post on user verification and OTP delivery flows.","start":"2026-11-10","end":"2026-11-10","ref":"[IAM](https://000002.awsfcaj.com/); [IAM Policies and Conditions](https://000044.awsfcaj.com/); [Notify Blog](https://github.com/NitaxIso/aws-worklog-fcaj/blob/main/content/3-BlogsPosted/3.3-Blog3/_index.md)"},{"day":"4","desc":"- Prepare the database layer suited to the topic architecture (RDS or DynamoDB).\n- Configure access permissions and test Backend connectivity using sample records.","start":"2026-11-11","end":"2026-11-11","ref":"[Lab RDS](https://000005.awsfcaj.com/); [Lab DynamoDB](https://000060.awsfcaj.com/)"},{"day":"5","desc":"- Explore data encryption, key management with AWS KMS, and perimeter protection with AWS WAF.\n- Review Notify details on supported markets, rate limits, OTP expiration, and pricing.","start":"2026-11-12","end":"2026-11-12","ref":"[AWS KMS](https://000033.awsfcaj.com/); [AWS WAF](https://000026.awsfcaj.com/)"},{"day":"6","desc":"- Verify network routing, access permissions, and data-layer configuration.\n- Finalize the diagram, references, and Notify blog article in BlogsPosted.","start":"2026-11-13","end":"2026-11-13","ref":"[VPC Flow Logs](https://000074.awsfcaj.com/); [CloudWatch](https://000008.awsfcaj.com/); [BlogsPosted](https://github.com/NitaxIso/aws-worklog-fcaj/tree/main/content/3-BlogsPosted)"}]}
report_index: 8
title: "Week 9 Worklog"
date: 2026-11-09
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

### Week 9 Objectives:

* **Networking & Access Setup:** Prepare VPC, Subnets, Route Tables, IAM Roles, Policies, and Security Groups for staging.
* **Database Connectivity:** Set up the target database layer and verify Backend queries with sample data.
* **Security Controls Study:** Evaluate needs for data encryption via AWS KMS and perimeter filtering via AWS WAF.
* **Blog 3 — AWS End User Messaging Notify:** Draft, review diagrams and citations, and finalize the Notify article in BlogsPosted.

### Tasks to be carried out this week:
| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| 2 | - Review architecture and prepare VPC, Subnets, and Route Tables per deployment plan.<br>- Verify planned network connectivity paths across components. | 09/11/2026 | 09/11/2026 | [Amazon VPC](https://000003.awsfcaj.com/); [Networking on AWS Workshop](https://000092.awsfcaj.com/) |
| 3 | - Configure IAM Roles, Policies, and Security Groups for application access.<br>- Draft the AWS End User Messaging Notify post on user verification and OTP delivery flows. | 10/11/2026 | 10/11/2026 | [IAM](https://000002.awsfcaj.com/); [IAM Policies and Conditions](https://000044.awsfcaj.com/); [Notify Blog](https://github.com/NitaxIso/aws-worklog-fcaj/blob/main/content/3-BlogsPosted/3.3-Blog3/_index.md) |
| 4 | - Prepare the database layer suited to the topic architecture (RDS or DynamoDB).<br>- Configure access permissions and test Backend connectivity using sample records. | 11/11/2026 | 11/11/2026 | [Lab RDS](https://000005.awsfcaj.com/); [Lab DynamoDB](https://000060.awsfcaj.com/) |
| 5 | - Explore data encryption, key management with AWS KMS, and perimeter protection with AWS WAF.<br>- Review Notify details on supported markets, rate limits, OTP expiration, and pricing. | 12/11/2026 | 12/11/2026 | [AWS KMS](https://000033.awsfcaj.com/); [AWS WAF](https://000026.awsfcaj.com/) |
| 6 | - Verify network routing, access permissions, and data-layer configuration.<br>- Finalize the diagram, references, and Notify blog article in BlogsPosted. | 13/11/2026 | 13/11/2026 | [VPC Flow Logs](https://000074.awsfcaj.com/); [CloudWatch](https://000008.awsfcaj.com/); [BlogsPosted](https://github.com/NitaxIso/aws-worklog-fcaj/tree/main/content/3-BlogsPosted) |

### Week 9 Achievements:

* **1. Foundational Infrastructure & Data Connectivity:**
  * **Staging Building Blocks:** Prepared foundational networking and permission components for the testing environment.
  * **Backend-to-Database Check:** Verified connectivity between the Backend application and data layer using sample data.

* **2. Configured vs Researched Security Scope:**
  * **Network & IAM Alignment:** Deepened understanding of how network rules and IAM policies interact.
  * **Clear Scope Boundary:** Distinguished configured security components from capabilities researched only (KMS/WAF).

* **3. Technical Blog 3 — AWS End User Messaging Notify:**
  * **Three Blogs Complete:** Completed technical Blog 3 on AWS End User Messaging Notify, bringing BlogsPosted to three full articles.
  * **Scope Clarification:** Researching the OTP service does not imply it has been integrated into the application project.

* **4. Next Week Plan:**
  * **Week 10 Focus:** Planned — Deploy the prototype to a testing environment, validate workflows, monitor logs/costs, and synchronize all three blogs with the Worklog.
