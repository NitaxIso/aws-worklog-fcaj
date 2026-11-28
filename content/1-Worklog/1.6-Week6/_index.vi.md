---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Cân bằng tải & Mở rộng Tự động: Tìm hiểu Application Load Balancer (ALB), Target Group Health Check, Golden AMI, Launch Template (cứng hóa IMDSv2) và Auto Scaling Group (ASG).\n- Giám sát & Cảnh báo Vận hành: Làm quen Amazon CloudWatch (Logs, Metrics, Alarms) kết hợp Amazon SNS gửi cảnh báo sức khỏe hệ thống qua email.\n- Quản trị Chi phí Kiến trúc: Phân tích yếu tố đội phí trên kiến trúc MediMind (NAT Gateway, RDS Multi-AZ, IPv4) bằng AWS Budgets và AWS Pricing Calculator.\n- Định hướng 3 Bài Blog Bảo mật: Chốt 3 chủ đề blog (GuardDuty, CloudTrail, End User Messaging Notify) và lập dàn ý chi tiết bài số 1 về Amazon GuardDuty.","achievements":"1. Tính Sẵn sàng Cao & Cứng hóa Máy chủ (ALB, ASG, IMDSv2):\n- Cân bằng tải & Tự phục hồi: Nắm vững cơ chế phân phối lưu lượng tầng 7 của ALB vào Private Subnet 2 AZ, xây dựng Golden AMI và chính sách mở rộng tải CPU Target Tracking trên Auto Scaling Group.\n- Cứng hóa bảo mật EC2: Hiểu rõ vai trò bắt buộc IMDSv2 trên Launch Template nhằm ngăn chặn tấn công SSRF đánh cắp thông tin xác thực IAM.\n\n2. Giám sát CloudWatch/SNS & Quản trị Chi phí:\n- Quan sát & Cảnh báo: Biết cách thu thập log ứng dụng, thiết lập CloudWatch Alarms cho EC2/ALB/RDS và gửi thông báo tự động qua Amazon SNS.\n- Kiểm soát ngân sách: Nhận diện rõ các thành phần chi phí chính trên AWS và thiết lập tư duy kiểm soát ngân sách với AWS Budgets ($20 cho demo) và AWS Pricing Calculator.\n\n3. Kế hoạch 3 Bài Blog Bảo mật & Sẵn sàng Code Dự án:\n- Dàn ý Blog số 1: Chốt 3 chủ đề blog bảo mật (GuardDuty, CloudTrail, End User Messaging Notify) và hoàn thiện dàn ý cùng nguồn dẫn chính thức cho bài Amazon GuardDuty.\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 7: Kế hoạch — Khởi tạo kho mã nguồn MediMind Clinical AI, xây dựng xác thực SQLite, tích hợp Gemini AI, Hybrid OCR và hoàn thiện Blog số 1 về Amazon GuardDuty.","tasks":[{"day":"2","desc":"- Tìm hiểu Application Load Balancer (ALB), Target Group và cơ chế Health Check (/health) phân phối lưu lượng tầng 7.\n- Phác thảo luồng chia tải từ ALB (Public Subnet) vào cụm máy chủ ứng dụng đặt trong Private Subnet trải rộng 2 Availability Zones.","start":"2026-10-19","end":"2026-10-19","ref":"[Highly Available Web Applications](https://000101.awsfcaj.com/)"},{"day":"3","desc":"- Tìm hiểu Golden AMI, Launch Template và EC2 Auto Scaling Group (chính sách mở rộng CPU Target Tracking, tự phục hồi khi lỗi AZ).\n- Nghiên cứu cứng hóa bảo mật IMDSv2 (Instance Metadata Service v2) trên Launch Template để phòng chống SSRF đánh cắp IAM credential.","start":"2026-10-20","end":"2026-10-20","ref":"[Scaling Applications with EC2 Auto Scaling](https://000006.awsfcaj.com/)"},{"day":"4","desc":"- Làm quen Amazon CloudWatch (Log Groups, Metrics, Alarms) và Amazon SNS.\n- Thực hành thiết kế bộ cảnh báo vận hành cơ bản cho EC2 CPU, ALB UnHealthyHostCount và RDS CPU gửi trực tiếp về email quản trị.","start":"2026-10-21","end":"2026-10-21","ref":"[Monitoring with CloudWatch](https://000008.awsfcaj.com/); [CloudWatch Advanced](https://000036.awsfcaj.com/)"},{"day":"5","desc":"- Rà soát yếu tố chi phí trên kiến trúc MediMind (NAT Gateway, RDS Multi-AZ, Public IPv4) với AWS Budgets (ngưỡng $20 cho demo) và AWS Pricing Calculator.\n- Lựa chọn 3 chủ đề blog bảo mật gắn liền chuyên ngành An toàn thông tin: Amazon GuardDuty, AWS CloudTrail và AWS End User Messaging Notify.","start":"2026-10-22","end":"2026-10-22","ref":"[AWS Budgets](https://000007.awsfcaj.com/); [Cost and Usage Management](https://000064.awsfcaj.com/); [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical)"},{"day":"6","desc":"- Thu thập tài liệu AWS chính thức và lập dàn ý chi tiết cho Blog số 1 — Amazon GuardDuty (bối cảnh, nguồn dữ liệu, cách phát hiện mối đe dọa và lưu ý chi phí).\n- Rà soát danh sách màn hình và bộ dữ liệu y khoa chuẩn bị sẵn sàng bước vào giai đoạn lập trình Tuần 7.","start":"2026-10-23","end":"2026-10-23","ref":"[Amazon GuardDuty User Guide](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html); [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical)"}]}
report_index: 5
report_shared: {"weekNum":6}
title: "Worklog Tuần 6"
date: 2026-10-19
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

### Mục tiêu tuần 6:

* **Cân bằng tải & Mở rộng Tự động:** Tìm hiểu Application Load Balancer (ALB), Target Group Health Check, Golden AMI, Launch Template (cứng hóa IMDSv2) và Auto Scaling Group (ASG).
* **Giám sát & Cảnh báo Vận hành:** Làm quen Amazon CloudWatch (Logs, Metrics, Alarms) kết hợp Amazon SNS gửi cảnh báo sức khỏe hệ thống qua email.
* **Quản trị Chi phí Kiến trúc:** Phân tích yếu tố đội phí trên kiến trúc MediMind (NAT Gateway, RDS Multi-AZ, IPv4) bằng AWS Budgets và AWS Pricing Calculator.
* **Định hướng 3 Bài Blog Bảo mật:** Chốt 3 chủ đề blog (GuardDuty, CloudTrail, End User Messaging Notify) và lập dàn ý chi tiết bài số 1 về Amazon GuardDuty.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Tìm hiểu Application Load Balancer (ALB), Target Group và cơ chế Health Check (/health) phân phối lưu lượng tầng 7.<br>- Phác thảo luồng chia tải từ ALB (Public Subnet) vào cụm máy chủ ứng dụng đặt trong Private Subnet trải rộng 2 Availability Zones. | 19/10/2026 | 19/10/2026 | [Highly Available Web Applications](https://000101.awsfcaj.com/) |
| 3 | - Tìm hiểu Golden AMI, Launch Template và EC2 Auto Scaling Group (chính sách mở rộng CPU Target Tracking, tự phục hồi khi lỗi AZ).<br>- Nghiên cứu cứng hóa bảo mật IMDSv2 (Instance Metadata Service v2) trên Launch Template để phòng chống SSRF đánh cắp IAM credential. | 20/10/2026 | 20/10/2026 | [Scaling Applications with EC2 Auto Scaling](https://000006.awsfcaj.com/) |
| 4 | - Làm quen Amazon CloudWatch (Log Groups, Metrics, Alarms) và Amazon SNS.<br>- Thực hành thiết kế bộ cảnh báo vận hành cơ bản cho EC2 CPU, ALB UnHealthyHostCount và RDS CPU gửi trực tiếp về email quản trị. | 21/10/2026 | 21/10/2026 | [Monitoring with CloudWatch](https://000008.awsfcaj.com/); [CloudWatch Advanced](https://000036.awsfcaj.com/) |
| 5 | - Rà soát yếu tố chi phí trên kiến trúc MediMind (NAT Gateway, RDS Multi-AZ, Public IPv4) với AWS Budgets (ngưỡng $20 cho demo) và AWS Pricing Calculator.<br>- Lựa chọn 3 chủ đề blog bảo mật gắn liền chuyên ngành An toàn thông tin: Amazon GuardDuty, AWS CloudTrail và AWS End User Messaging Notify. | 22/10/2026 | 22/10/2026 | [AWS Budgets](https://000007.awsfcaj.com/); [Cost and Usage Management](https://000064.awsfcaj.com/); [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical) |
| 6 | - Thu thập tài liệu AWS chính thức và lập dàn ý chi tiết cho Blog số 1 — Amazon GuardDuty (bối cảnh, nguồn dữ liệu, cách phát hiện mối đe dọa và lưu ý chi phí).<br>- Rà soát danh sách màn hình và bộ dữ liệu y khoa chuẩn bị sẵn sàng bước vào giai đoạn lập trình Tuần 7. | 23/10/2026 | 23/10/2026 | [Amazon GuardDuty User Guide](https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html); [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical) |

### Kết quả đạt được tuần 6:

* **1. Tính Sẵn sàng Cao & Cứng hóa Máy chủ (ALB, ASG, IMDSv2):**
  * **Cân bằng tải & Tự phục hồi:** Nắm vững cơ chế phân phối lưu lượng tầng 7 của ALB vào Private Subnet 2 AZ, xây dựng Golden AMI và chính sách mở rộng tải CPU Target Tracking trên Auto Scaling Group.
  * **Cứng hóa bảo mật EC2:** Hiểu rõ vai trò bắt buộc IMDSv2 trên Launch Template nhằm ngăn chặn tấn công SSRF đánh cắp thông tin xác thực IAM.

* **2. Giám sát CloudWatch/SNS & Quản trị Chi phí:**
  * **Quan sát & Cảnh báo:** Biết cách thu thập log ứng dụng, thiết lập CloudWatch Alarms cho EC2/ALB/RDS và gửi thông báo tự động qua Amazon SNS.
  * **Kiểm soát ngân sách:** Nhận diện rõ các thành phần chi phí chính trên AWS và thiết lập tư duy kiểm soát ngân sách với AWS Budgets (`$20` cho demo) và AWS Pricing Calculator.

* **3. Kế hoạch 3 Bài Blog Bảo mật & Sẵn sàng Code Dự án:**
  * **Dàn ý Blog số 1:** Chốt 3 chủ đề blog bảo mật (GuardDuty, CloudTrail, End User Messaging Notify) và hoàn thiện dàn ý cùng nguồn dẫn chính thức cho bài Amazon GuardDuty.

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 7:** Kế hoạch — Khởi tạo kho mã nguồn MediMind Clinical AI, xây dựng xác thực SQLite, tích hợp Gemini AI, Hybrid OCR và hoàn thiện Blog số 1 về Amazon GuardDuty.
