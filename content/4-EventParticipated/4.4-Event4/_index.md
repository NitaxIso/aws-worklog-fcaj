---
report_key: "eventEntries"
report_language: "en"
report_fields: {"name":"AWS Student Community Day Vietnam 2026","time":"08:30 – 11:30 AM, Saturday, 21/11/2026","location":"Amazon Web Services (AWS) Vietnam Office – 26th Floor, Bitexco Financial Tower, 2 Hai Trieu, Ben Nghe Ward, District 1, Ho Chi Minh City","role":"Workforce Bootcamp Intern (Attendee)","purpose":"- Create an academic forum and connect the student community passionate about Cloud Computing, AI, and DevOps in HCMC under the spirit of \"Built by Students, For Students\".\n- Give students practical enterprise perspectives on cloud architecture, especially AWS network security design thinking and career roadmaps for young developers.\n- Foster collaboration and knowledge exchange among tech clubs and student builder communities across universities in Ho Chi Minh City.","speakers":"- Co-organizers: Alliance of 4 AWS Student Builder Groups (HUFLIT, HCMUTE, PTIT HCM, SGU)\n- Speaker Mr. Kha: Specialist presenting on Cloud Network Security – diving deep into multi-layer defense architecture and network connectivity control on AWS\n- Builders on Stage: Representative students from the 4 AWS Student Builder Groups presenting hands-on lessons, project stories, and personal technical perspectives","highlights":"1. Cloud Network Security Risks: Complex multi-account/multi-VPC boundaries, routing exposure, lateral movement risks, and continuous audits for dynamic containers.\n2. Defense-in-Depth Architecture: Coordinating four layers—Edge, Network (subnets/VPCs), Application (Security Groups), and Inspection & Monitoring (logs & IaC).\n3. Lateral Movement Prevention: Enforcing tight Security Groups within a VPC and segmenting inter-VPC flows via AWS Transit Gateway, Route Tables, and centralized inspection.\n4. Built-in AWS Network Security Services: Combining Security Groups, Network ACLs, Transit Gateway, AWS Network Firewall, AWS WAF/Shield, and Route 53 Resolver DNS Firewall.\n5. Builders on Stage & Interactive Minigames: Student representatives from four universities sharing real AWS project stories alongside Quiz Quest & Word Quest.","learnings":"1. Core Network Security Design Mindset: Consistently apply the principle \"Isolate systems. Control by risk. Inspect continuously.\" Before opening any port or traffic path, evaluate whether the connection is genuinely necessary instead of leaving overly broad defaults.\n2. Layered Defense Over Single-Tool Reliance: Understand how AWS security services complement one another — pairing instance-level Security Groups with subnet-level NACLs, and application-layer WAF with perimeter Network Firewall — to build robust defense in depth.\n3. Practical Application to Study & Projects: Immediately apply VPC network segmentation, least-privilege Security Group rules, and log monitoring to hands-on labs, Information Assurance coursework, and real-world AWS application deployments.","experience":"Attending AWS Student Community Day Vietnam 2026 at the AWS Vietnam office was a practical and inspiring experience. The venue felt professional yet welcoming thanks to its student-led community spirit. The Cloud Network Security session systematically reinforced core VPC, routing, and firewall concepts while answering real-world scenarios encountered in enterprise cloud deployments. Meanwhile, the Builders on Stage talks and interactive minigames gave me the chance to meet, exchange study tips, and connect with peers passionate about Cloud, Backend, and Information Assurance across universities in HCMC."}
report_index: 3
title: "Event 4: AWS Student Community Day Vietnam 2026"
date: 2026-11-21
weight: 4
chapter: false
pre: " <b> 4.4. </b> "
---

### 1. Event Information
* **Event Name:** AWS Student Community Day Vietnam 2026
* **Time:** 08:30 – 11:30 AM, Saturday, 21/11/2026
* **Location:** Amazon Web Services (AWS) Vietnam Office – 26th Floor, Bitexco Financial Tower, 2 Hai Trieu, Ben Nghe Ward, District 1, Ho Chi Minh City
* **Role in Event:** Workforce Bootcamp Intern (Attendee)

### 2. Event Purpose
* Create an academic forum and connect the student community passionate about Cloud Computing, AI, and DevOps in HCMC under the spirit of **"Built by Students, For Students"**.
* Give students practical enterprise perspectives on cloud architecture, especially AWS network security design thinking and career roadmaps for young developers.
* Foster collaboration and knowledge exchange among tech clubs and student builder communities across universities in Ho Chi Minh City.

### 3. Speakers
* **Co-organizers:** Alliance of 4 AWS Student Builder Groups (HUFLIT, HCMUTE, PTIT HCM, SGU).
* **Speaker Mr. Kha:** Specialist presenting on **Cloud Network Security** – diving deep into multi-layer defense architecture and network connectivity control on AWS.
* **Builders on Stage:** Representative students from the 4 AWS Student Builder Groups presenting hands-on lessons, project stories, and personal technical perspectives.

### 4. Key Highlights
1. **Cloud Network Security Risk Analysis:**
   * Scaling across multiple AWS accounts and VPCs increases network boundary complexity and operational overhead.
   * Access permissions, route tables, and network configuration directly determine system exposure.
   * Overly permissive internal connectivity elevates lateral movement risks if a component is compromised.
   * Cloud resources change continuously (especially containerized and microservice workloads), requiring periodic configuration reviews and appropriate monitoring.
2. **Defense-in-Depth Architecture:**
   * **Edge Layer:** DDoS mitigation, web application protection, and traffic control at the Internet perimeter.
   * **Network Layer:** Clear isolation of subnets and VPCs, strict routing design, and network segmentation policies.
   * **Application Layer:** Resource-level Security Groups, container network policies, and access identity management.
   * **Inspection & Monitoring Layer:** Inspecting required traffic flows across network and application layers, collecting and analyzing Network logs, validating connectivity, and managing infrastructure via Infrastructure as Code (IaC).
3. **Lateral Movement Prevention Strategy:**
   * **Within a single VPC:** Use Security Groups to tightly restrict traffic between EC2 instances and application tiers; intra-VPC traffic does not automatically traverse centralized firewalls at Transit Gateway, so resource-level controls remain essential.
   * **Across VPCs:** Use AWS Transit Gateway (TGW) paired with Route Tables for network segmentation, routing only required traffic through a centralized firewall with bidirectional path inspection between trust zones.
4. **Built-in AWS Network Security Services Ecosystem:**
   * **Security Groups:** Instance-level virtual firewall defining permitted inbound and outbound EC2 traffic.
   * **Network ACLs (NACLs):** Stateless subnet-level traffic filtering supporting both Allow and Deny rules.
   * **Route Tables / Transit Gateway (TGW):** Packet routing control and inter-VPC connectivity orchestration.
   * **AWS Network Firewall:** Managed network firewall supporting deep packet inspection, domain filtering, and intrusion prevention.
   * **AWS WAF / AWS Shield:** Web application protection against common attacks (SQLi, XSS) and DDoS mitigation.
   * **Route 53 Resolver DNS Firewall:** Controls and filters DNS resolution queries to block malicious domains and reduce DNS exfiltration risks.
5. **Builders on Stage & Interactive Minigames:**
   * Student representatives from the four universities took the stage to share learning stories, projects, and practical experiences with AWS services.
   * Quiz Quest & Word Quest minigames challenged attendees on AWS and Cloud Computing knowledge with organizer swag prizes.

### 5. Key Takeaways
1. **Core Network Security Design Mindset:** Consistently apply the principle *"Isolate systems. Control by risk. Inspect continuously."* Before opening any port or connection path, question whether the access is genuinely required rather than leaving wide defaults.
2. **Layered Defense Over Single-Tool Reliance:** Understand how AWS security services complement one another — pairing Security Groups at the instance tier with NACLs at the subnet tier, and WAF at the application tier with Network Firewall at the perimeter — to build defense in depth.
3. **Practical Application to Study & Projects:** Apply VPC segmentation, least-privilege Security Group rules, and log monitoring directly to hands-on labs, Information Assurance courses, and real AWS application deployments.

### 6. Event Experience
Attending AWS Student Community Day Vietnam 2026 at the AWS Vietnam office was a practical and inspiring experience. The venue felt professional yet welcoming thanks to its student-led community spirit. The Cloud Network Security session systematically reinforced core VPC, routing, and firewall concepts while answering real-world scenarios encountered in enterprise cloud deployments. Meanwhile, the Builders on Stage talks and interactive minigames gave me the chance to meet, exchange study tips, and connect with peers passionate about Cloud, Backend, and Information Assurance across universities in HCMC.

---

### 7. Event Participation Photos

#### 📸 Photo 1: Speaker Mr. Kha opening the Cloud Network Security session at the AWS Vietnam office
Opening of the AWS technical talk on multi-layer security architecture and network connectivity control on AWS.

![Photo 1: Speaker Mr. Kha opening the Cloud Network Security session at the AWS Vietnam office](images/cloud_network_security_intro.jpg)

---

#### 📸 Photo 2: Slide analyzing cloud network security risks
Analysis of risk drivers across multi-account/multi-VPC environments, overly broad internal access, and rapidly changing cloud resources.

![Photo 2: Slide analyzing cloud network security risks](images/cloud_security_risks.jpg)

---

#### 📸 Photo 3: Reference architecture — Multi-layer system protection (Defense in Depth)
Overview of the Defense in Depth model spanning Edge, Network, Application, and Inspection & Monitoring layers.

![Photo 3: Reference architecture — Multi-layer system protection (Defense in Depth)](images/defense_in_depth_layers.jpg)

---

#### 📸 Photo 4: Built-in AWS network security services ecosystem
Overview of core AWS network security services: Security Groups, Network ACLs, Route Tables / Transit Gateway, AWS Network Firewall, AWS WAF / Shield, and Route 53 Resolver DNS Firewall.

![Photo 4: Built-in AWS network security services ecosystem](images/aws_network_security_services.jpg)

---

#### 📸 Photo 5: Lateral movement prevention strategy within a VPC and across VPCs
Comparison of intra-VPC traffic restriction via Security Groups and inter-VPC segmentation using Transit Gateway, Route Tables, and centralized bidirectional firewall inspection.

![Photo 5: Lateral movement prevention strategy within a VPC and across VPCs](images/lateral_movement_prevention.jpg)

---

#### 📸 Photo 6: Key message — Isolate systems. Control by risk. Inspect continuously.
Core AWS network security design principle: always question whether a connection is genuinely required instead of opening access broadly by default.

![Photo 6: Key message — Isolate systems. Control by risk. Inspect continuously.](images/key_takeaway_principle.jpg)

---

#### 📸 Photo 7: AWS Student Community Day Vietnam 2026 stage at 26th Floor, Bitexco Tower
Event stage co-organized by the alliance of four AWS Student Builder Groups (HUFLIT, HCMUTE, PTIT HCM, SGU) alongside AWS First Cloud AI Journey.

![Photo 7: AWS Student Community Day Vietnam 2026 stage at 26th Floor, Bitexco Tower](images/student_community_day_stage.jpg)

---

#### 📸 Photo 8: Builders on Stage — Student representatives from four universities sharing experiences
Student representatives from the four AWS Student Builder Groups sharing learning journeys, project lessons, and hands-on AWS experiences on stage.

![Photo 8: Builders on Stage — Student representatives from four universities sharing experiences](images/builders_on_stage.jpg)

---

#### 📸 Photo 9: Group commemorative photo of AWS Student Community Day Vietnam 2026 participants
All speakers, organizers, and student attendees gathering for a group photo at the AWS Vietnam Office, 26th Floor, Bitexco Financial Tower.

![Photo 9: Group commemorative photo of AWS Student Community Day Vietnam 2026 participants](images/community_day_event_participants_group.jpg)

---

#### 📸 Photo 10: On-site check-in selfie with fellow attendees in the AWS Student Community Day Vietnam 2026 hall
On-site check-in moment with fellow student attendees inside the AWS Vietnam Office hall (26th Floor, Bitexco Financial Tower) during the morning session.

![Photo 10: On-site check-in selfie with fellow attendees in the AWS Student Community Day Vietnam 2026 hall](images/community_day_attendee_checkin.jpg)
