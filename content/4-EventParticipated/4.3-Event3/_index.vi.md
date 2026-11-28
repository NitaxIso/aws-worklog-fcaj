---
report_key: "eventEntries"
report_language: "vi"
report_fields: {"name":"From Prototype to Production","time":"08:30 – 11:30 sáng, Thứ Bảy, ngày 14/11/2026","location":"Văn phòng Amazon Web Services (AWS) Việt Nam – Tầng 26, Tòa nhà Bitexco Financial Tower, Số 2 Hải Triều, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh","role":"Thực tập sinh tham dự (Workforce Bootcamp Intern - Attendee)","purpose":"- Tạo dựng sân chơi học thuật và kết nối cộng đồng sinh viên yêu thích Cloud Computing, AI và DevOps tại TP.HCM theo tinh thần \"Built by Students, For Students\" (Sinh viên tổ chức – Sinh viên chia sẻ – Sinh viên cùng phát triển).\n- Trang bị cho sinh viên tư duy kiến trúc thực tế để đưa các ứng dụng Trí tuệ nhân tạo (AI) từ giai đoạn thử nghiệm ban đầu (Prototype) lên môi trường vận hành doanh nghiệp (Production) đảm bảo an toàn, ổn định và tối ưu chi phí.\n- Thúc đẩy giao lưu, chia sẻ kinh nghiệm triển khai dự án thực tế giữa cộng đồng sinh viên công nghệ tại TP.HCM.","speakers":"- Chị Khang Dương và các thành viên FCAJ Member","highlights":"1. Khoảng cách từ Prototype đến Production (One Restaurant): So sánh bản mẫu thử nghiệm (bếp gia đình) với hệ thống Enterprise AI (chuỗi nhà hàng) đòi hỏi quy trình chuẩn hóa và chịu tải cao.\n2. Bảo mật & Mở rộng linh hoạt (The Four Pillars): Bảo vệ dữ liệu với AWS KMS, IAM, Bedrock Guardrails; tự động mở rộng tải bằng AWS Lambda, Auto Scaling và Load Balancer.\n3. Độ tin cậy & Tối ưu chi phí: Duy trì vận hành liên tục qua Health check, Retry, Failover, Alarm và giảm chi phí gọi mô hình AI nhờ kỹ thuật Caching.\n4. Kiến trúc AI Agent tham chiếu trên AWS: Triển khai Strands Agent trên Amazon ECS / Fargate trong Private Subnet đa Availability Zone, kết nối Amazon Bedrock, Tavily và LangFuse.\n5. Vận hành & Quản trị ngân sách: Quản lý container image qua Amazon ECR, giám sát bằng CloudWatch, bảo mật với IAM & Secrets Manager và kiểm soát chi phí qua Cost Explorer & Budgets.","learnings":"1. Tư duy xây dựng sản phẩm AI cấp doanh nghiệp: Một ứng dụng AI muốn đưa vào vận hành thực tế không chỉ dừng lại ở việc gọi API mô hình ngôn ngữ (LLM) mà cần được thiết kế đầy đủ 4 trụ cột: Bảo mật, Mở rộng linh hoạt, Độ tin cậy và Tối ưu chi phí.\n2. Bảo mật chuyên biệt cho AI: Ngoài các lớp bảo mật hạ tầng truyền thống (VPC Private Subnet, IAM, KMS, Secrets Manager), cần tích hợp thêm các lớp kiểm soát đầu vào/đầu ra chuyên biệt cho AI như Amazon Bedrock Guardrails.\n3. Ứng dụng vào dự án cá nhân: Có thể áp dụng trực tiếp sơ đồ kiến trúc mẫu này (ECS Fargate + Bedrock + CloudWatch + Budgets) để nâng cấp các dự án ứng dụng AI cá nhân và đồ án môn học lên chuẩn Production.","experience":"Phiên chia sẻ From Prototype to Production của các thành viên FCAJ mang đến góc nhìn rất thực tế và dễ hiểu nhờ cách ví von sinh động giữa \"bếp gia đình\" và \"chuỗi nhà hàng\". Việc được phân tích trực tiếp sơ đồ kiến trúc AWS hoàn chỉnh giúp mình hình dung rõ cách các dịch vụ compute, networking, AI và security phối hợp nhịp nhàng với nhau trong một bài toán doanh nghiệp thực thụ."}
report_index: 2
report_shared: {"num":3,"photos":[{"url":"static/images/4-EventParticipated/4.3-Event3/prototype_event_participants_group.jpg","caption":"Ảnh 1: Ảnh lưu niệm tập thể cộng đồng tham dự phiên From Prototype to Production tại văn phòng AWS Việt Nam","captionEn":"Photo 1: Group commemorative photo of attendees at From Prototype to Production at the AWS Vietnam office"},{"url":"static/images/4-EventParticipated/4.3-Event3/prototype_to_production_intro.jpg","caption":"Ảnh 2: Mở đầu chuyên đề From Prototype to Production — Secure, Reliable, Scalable Enterprise AI on the Cloud","captionEn":"Photo 2: Opening slide — From Prototype to Production: Secure, Reliable, Scalable Enterprise AI on the Cloud"},{"url":"static/images/4-EventParticipated/4.3-Event3/the_gap_one_restaurant.jpg","caption":"Ảnh 3: 01 · The Gap — Ẩn dụ One Restaurant (Prototype = home kitchen vs Enterprise AI = restaurant / central kitchen)","captionEn":"Photo 3: 01 · The Gap — One Restaurant analogy (Prototype = home kitchen vs Enterprise AI = restaurant / central kitchen)"},{"url":"static/images/4-EventParticipated/4.3-Event3/four_pillars_security.jpg","caption":"Ảnh 4: 02 · The Four Pillars — Why Security? (AWS KMS, AWS IAM, Bedrock Guardrails)","captionEn":"Photo 4: 02 · The Four Pillars — Why Security? (AWS KMS, AWS IAM, Bedrock Guardrails)"},{"url":"static/images/4-EventParticipated/4.3-Event3/four_pillars_reliability_cost.jpg","caption":"Ảnh 5: 02 · The Four Pillars — Reliability & Cost Efficiency (Health check, Retry, Failover, Alarm & Caching)","captionEn":"Photo 5: 02 · The Four Pillars — Reliability & Cost Efficiency (Health check, Retry, Failover, Alarm & Caching)"},{"url":"static/images/4-EventParticipated/4.3-Event3/aws_architecture_strands_agent.jpg","caption":"Ảnh 6: Sơ đồ AWS Architecture — Hệ thống Strands Agent triển khai trên ECS/Fargate Multi-AZ tích hợp Bedrock, Tavily và LangFuse","captionEn":"Photo 6: AWS Architecture Diagram — Strands Agent on Multi-AZ ECS/Fargate integrated with Bedrock, Tavily, and LangFuse"},{"url":"static/images/4-EventParticipated/4.3-Event3/prototype_attendee_checkin.jpg","caption":"Ảnh 7: Check-in thực tế cùng các bạn tham dự phiên From Prototype to Production tại Văn phòng AWS Việt Nam","captionEn":"Photo 7: On-site check-in selfie with fellow attendees at From Prototype to Production at the AWS Vietnam office"}]}
title: "Event 3: From Prototype to Production"
date: 2026-11-14
weight: 3
chapter: false
pre: " <b> 4.3. </b> "
---

### 1. Thông tin sự kiện
* **Tên sự kiện:** From Prototype to Production
* **Thời gian:** 08:30 – 11:30 sáng, Thứ Bảy, ngày 14/11/2026
* **Địa điểm:** Văn phòng Amazon Web Services (AWS) Việt Nam – Tầng 26, Tòa nhà Bitexco Financial Tower, Số 2 Hải Triều, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
* **Vai trò trong sự kiện:** Thực tập sinh tham dự (Workforce Bootcamp Intern - Attendee)

### 2. Mục đích của sự kiện
* Tạo dựng sân chơi học thuật và kết nối cộng đồng sinh viên yêu thích Cloud Computing, AI và DevOps tại TP.HCM theo tinh thần **"Built by Students, For Students"** (Sinh viên tổ chức – Sinh viên chia sẻ – Sinh viên cùng phát triển).
* Trang bị cho sinh viên tư duy kiến trúc thực tế để đưa các ứng dụng Trí tuệ nhân tạo (AI) từ giai đoạn thử nghiệm ban đầu (Prototype) lên môi trường vận hành doanh nghiệp (Production) đảm bảo an toàn, ổn định và tối ưu chi phí.
* Thúc đẩy giao lưu, chia sẻ kinh nghiệm triển khai dự án thực tế giữa cộng đồng sinh viên công nghệ tại TP.HCM.

### 3. Danh sách diễn giả (Speakers)
* **Chị Khang Dương và các thành viên FCAJ Member**

### 4. Nội dung nổi bật (Key Highlights)
1. **Thu hẹp khoảng cách từ thử nghiệm đến thực tế (`01 · The Gap – One Restaurant`):**
   * Sử dụng câu chuyện ẩn dụ **"One Restaurant"** để minh họa sự khác biệt giữa phát triển bản mẫu thử nghiệm (*Prototype = home kitchen* – nấu ăn tại bếp gia đình) với vận hành hệ thống AI cấp doanh nghiệp (*Enterprise AI = restaurant / central kitchen* – chuỗi nhà hàng và bếp trung tâm) đòi hỏi quy trình chuẩn hóa, khả năng chịu tải cao và kiểm soát chặt chẽ.
2. **Bốn trụ cột cốt lõi khi triển khai Enterprise AI (`02 · The Four Pillars`):**
   * **Security (Bảo mật toàn diện):**
     * **Data privacy (AWS KMS):** Mã hóa và bảo vệ bí mật dữ liệu khách hàng, dữ liệu nghiệp vụ.
     * **Access control (AWS IAM):** Kiểm soát chặt chẽ định danh và quyền truy cập vào từng tài nguyên.
     * **AI-specific risk (Bedrock Guardrails):** Ngăn chặn các rủi ro đặc thù của mô hình AI như thao túng câu lệnh (prompt injection) hay phản hồi nội dung ngoài kiểm soát.
   * **Elastic Scalability (Khả năng mở rộng linh hoạt):** Sử dụng AWS Lambda (tự động nhân bản khi có yêu cầu), Auto Scaling (tự động thêm/bớt tài nguyên theo lưu lượng) và Load Balancer (phân phối đều tải truy cập) để hệ thống luôn mượt mà ngay cả trong giờ cao điểm.
   * **Reliability (Độ tin cậy cao):** Đảm bảo hệ thống không bị gián đoạn khi có sự cố phần cứng/dịch vụ (*"One oven breaks, a backup is ready"*) thông qua cơ chế Health check, Retry, Failover và hệ thống cảnh báo Alarm.
   * **Cost Efficiency (Tối ưu hóa chi phí):** Tránh lãng phí tài nguyên khi hệ thống không có tải (*"Don't run everything when empty"*) kết hợp kỹ thuật Caching để giảm số lần gọi mô hình AI lặp lại và tiết kiệm chi phí vận hành.
3. **Kiến trúc tham chiếu thực tế trên AWS (`AWS Architecture`):**
   * Phân tích luồng hoạt động chi tiết của một hệ thống AI Agent (**Strands Agent**) triển khai trên **Amazon ECS / Fargate** đặt trong **Private Subnet (đa Availability Zone)** để đảm bảo tính sẵn sàng cao.
   * Kết nối tới **Amazon Bedrock** để xử lý tác vụ AI, tích hợp công cụ tìm kiếm **Tavily** và nền tảng giám sát/đánh giá LLM **LangFuse**.
   * Quản lý container image qua **Amazon ECR**, theo dõi vận hành bằng **Amazon CloudWatch**, bảo mật thông tin nhạy cảm qua **AWS IAM & Secrets Manager**, đồng thời kiểm soát chi tiêu thông qua **AWS Cost Explorer** và **AWS Budgets**.

### 5. Những gì học được (Key Takeaways)
1. **Tư duy xây dựng sản phẩm AI cấp doanh nghiệp:** Một ứng dụng AI muốn đưa vào vận hành thực tế không chỉ dừng lại ở việc gọi API mô hình ngôn ngữ (LLM) mà cần được thiết kế đầy đủ 4 trụ cột: Bảo mật, Mở rộng linh hoạt, Độ tin cậy và Tối ưu chi phí.
2. **Bảo mật chuyên biệt cho AI:** Ngoài các lớp bảo mật hạ tầng truyền thống (VPC Private Subnet, IAM, KMS, Secrets Manager), cần tích hợp thêm các lớp kiểm soát đầu vào/đầu ra chuyên biệt cho AI như Amazon Bedrock Guardrails.
3. **Ứng dụng vào dự án cá nhân:** Có thể áp dụng trực tiếp sơ đồ kiến trúc mẫu này (ECS Fargate + Bedrock + CloudWatch + Budgets) để nâng cấp các dự án ứng dụng AI cá nhân và đồ án môn học lên chuẩn Production.

### 6. Trải nghiệm trong sự kiện
Phiên chia sẻ From Prototype to Production của các thành viên FCAJ mang đến góc nhìn rất thực tế và dễ hiểu nhờ cách ví von sinh động giữa "bếp gia đình" và "chuỗi nhà hàng". Việc được phân tích trực tiếp sơ đồ kiến trúc AWS hoàn chỉnh giúp mình hình dung rõ cách các dịch vụ compute, networking, AI và security phối hợp nhịp nhàng với nhau trong một bài toán doanh nghiệp thực thụ.

---

### 7. Một số hình ảnh khi tham gia sự kiện

#### 📸 Ảnh 1: Ảnh lưu niệm tập thể cộng đồng tham dự phiên From Prototype to Production tại văn phòng AWS Việt Nam
Toàn thể diễn giả, thành viên FCAJ và cộng đồng sinh viên chụp ảnh lưu niệm tại Văn phòng AWS Việt Nam, Tầng 26 Bitexco Financial Tower.

![Ảnh 1: Ảnh lưu niệm tập thể cộng đồng tham dự phiên From Prototype to Production tại văn phòng AWS Việt Nam](images/prototype_event_participants_group.jpg)

---

#### 📸 Ảnh 2: Mở đầu chuyên đề From Prototype to Production — Secure, Reliable, Scalable Enterprise AI on the Cloud
Chị Khang Dương và các thành viên FCAJ giới thiệu mục tiêu phiên chia sẻ về hành trình đưa ứng dụng AI từ bản mẫu thử nghiệm lên môi trường Production.

![Ảnh 2: Mở đầu chuyên đề From Prototype to Production — Secure, Reliable, Scalable Enterprise AI on the Cloud](images/prototype_to_production_intro.jpg)

---

#### 📸 Ảnh 3: 01 · The Gap — Ẩn dụ One Restaurant (Prototype = home kitchen vs Enterprise AI = restaurant / central kitchen)
Minh họa khoảng cách giữa phát triển bản mẫu thử nghiệm (bếp gia đình) với vận hành hệ thống AI doanh nghiệp (chuỗi nhà hàng và bếp trung tâm).

![Ảnh 3: 01 · The Gap — Ẩn dụ One Restaurant (Prototype = home kitchen vs Enterprise AI = restaurant / central kitchen)](images/the_gap_one_restaurant.jpg)

---

#### 📸 Ảnh 4: 02 · The Four Pillars — Why Security? (AWS KMS, AWS IAM, Bedrock Guardrails)
Trình bày trụ cột bảo mật toàn diện cho Enterprise AI: bảo mật dữ liệu bằng AWS KMS, kiểm soát truy cập qua AWS IAM và kiểm soát rủi ro đặc thù AI bằng Bedrock Guardrails.

![Ảnh 4: 02 · The Four Pillars — Why Security? (AWS KMS, AWS IAM, Bedrock Guardrails)](images/four_pillars_security.jpg)

---

#### 📸 Ảnh 5: 02 · The Four Pillars — Reliability & Cost Efficiency (Health check, Retry, Failover, Alarm & Caching)
Phân tích trụ cột Độ tin cậy (Health check, Retry, Failover, Alarm) và Tối ưu chi phí (tránh chạy thừa khi không có tải kết hợp Caching).

![Ảnh 5: 02 · The Four Pillars — Reliability & Cost Efficiency (Health check, Retry, Failover, Alarm & Caching)](images/four_pillars_reliability_cost.jpg)

---

#### 📸 Ảnh 6: Sơ đồ AWS Architecture — Hệ thống Strands Agent triển khai trên ECS/Fargate Multi-AZ tích hợp Bedrock, Tavily và LangFuse
Kiến trúc tham chiếu thực tế gồm ALB, NAT Gateway, Amazon ECS/Fargate trong Private Subnet đa AZ, Amazon ECR, Amazon Bedrock, Tavily, LangFuse, CloudWatch, IAM, Secrets Manager, Cost Explorer và AWS Budgets.

![Ảnh 6: Sơ đồ AWS Architecture — Hệ thống Strands Agent triển khai trên ECS/Fargate Multi-AZ tích hợp Bedrock, Tavily và LangFuse](images/aws_architecture_strands_agent.jpg)

---

#### 📸 Ảnh 7: Check-in thực tế cùng các bạn tham dự phiên From Prototype to Production tại Văn phòng AWS Việt Nam
Khoảnh khắc check-in thực tế cùng các bạn tham dự tại hội trường Văn phòng AWS Việt Nam (Tầng 26 Bitexco Financial Tower) trong buổi sáng sự kiện.

![Ảnh 7: Check-in thực tế cùng các bạn tham dự phiên From Prototype to Production tại Văn phòng AWS Việt Nam](images/prototype_attendee_checkin.jpg)
