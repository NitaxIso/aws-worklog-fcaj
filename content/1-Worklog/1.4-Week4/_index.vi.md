---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Mã hóa Dữ liệu & Quản lý Bí mật: Nắm vững AWS KMS (Encryption at Rest cho EBS/RDS/EFS/S3) và AWS Secrets Manager lưu tập trung mật khẩu DB, khóa API không ghi cứng.\n- Phòng thủ Ứng dụng Web & Chứng chỉ TLS: Tìm hiểu AWS WAF (chặn SQLi/XSS/Rate Limit theo OWASP Top 10) và AWS Certificate Manager (ACM) bảo vệ lưu lượng HTTPS.\n- Giám sát An ninh & Kiểm toán (Detection & Audit): Làm quen bộ ba AWS CloudTrail, VPC Flow Logs và Amazon GuardDuty trong phát hiện mối đe dọa trên AWS.\n- Khảo sát & Định hình Đề tài Dự án: Phân tích bài toán y tế MediMind Clinical AI, yêu cầu bảo vệ dữ liệu sức khỏe (PII) và thống nhất phạm vi phân hệ cùng nhóm.","achievements":"1. Nền tảng Bảo vệ Dữ liệu & Quản lý Khóa (KMS & Secrets Manager):\n- Mã hóa & Bảo mật khóa: Hiểu rõ cơ chế quản lý khóa mã hóa (Encryption at Rest) với AWS KMS và cách ứng dụng nạp khóa API/mật khẩu DB an toàn từ AWS Secrets Manager.\n\n2. Phòng thủ Biên mạng & Phát hiện Đe dọa (WAF, ACM, CloudTrail, GuardDuty):\n- Phòng vệ ứng dụng web: Nắm vững cấu hình rule bảo vệ OWASP Top 10/Rate Limiting trên AWS WAF và cấp phát chứng chỉ TLS/HTTPS với AWS ACM.\n- Kiểm toán & Giám sát an ninh: Phân biệt rõ vai trò ghi vết hành động API của AWS CloudTrail, nhật ký luồng mạng VPC Flow Logs và phát hiện bất thường tự động của Amazon GuardDuty.\n\n3. Định hình Đề tài & Phạm vi Dự án MediMind Clinical AI:\n- Bài toán & Bảo mật PII: Xác định rõ 5 phân hệ cốt lõi (Sàng lọc triệu chứng, OCR đơn thuốc, RAG y khoa, Dinh dưỡng, Bản đồ phòng khám) và yêu cầu bảo vệ dữ liệu sức khỏe ngay từ khâu thiết kế.\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 5: Kế hoạch — Nghiên cứu đóng gói Container & CI/CD an toàn (Docker, Amazon ECR, AWS CodeBuild), biên mạng CloudFront/Route 53, thiết kế kiến trúc sơ bộ 3 tầng và viết bản nháp Proposal.","tasks":[{"day":"2","desc":"- Tìm hiểu AWS KMS (quản lý khóa mã hóa dữ liệu Encryption at Rest cho EBS, RDS, EFS, S3) và AWS Secrets Manager.\n- Nghiên cứu mô hình lưu trữ tập trung mật khẩu cơ sở dữ liệu và khóa API để loại bỏ hoàn toàn bí mật ghi cứng trong mã nguồn.","start":"2026-10-05","end":"2026-10-05","ref":"[AWS KMS](https://000033.awsfcaj.com/); [Secrets Manager](https://000096.awsfcaj.com/)"},{"day":"3","desc":"- Tìm hiểu AWS WAF (Web ACL, bộ quy tắc chặn OWASP Top 10 như SQLi, XSS và Rate Limiting chống quá tải yêu cầu).\n- Nghiên cứu AWS Certificate Manager (ACM) trong việc cấp phát và tự động gia hạn chứng chỉ TLS/HTTPS (Encryption in Transit).","start":"2026-10-06","end":"2026-10-06","ref":"[AWS WAF](https://000026.awsfcaj.com/); [AWS ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html)"},{"day":"4","desc":"- Nghiên cứu nhóm dịch vụ giám sát an ninh và kiểm toán cơ bản trên AWS: AWS CloudTrail (ghi vết API), VPC Flow Logs và Amazon GuardDuty (phát hiện đe dọa tự động).\n- Ghi chú mối liên hệ giữa tầng phòng ngừa (IAM/WAF/KMS) và tầng phát hiện sự cố (CloudTrail/GuardDuty) trong mô hình Defense-in-Depth.","start":"2026-10-07","end":"2026-10-07","ref":"[VPC Flow Logs](https://000074.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/)"},{"day":"5","desc":"- Khảo sát và định hình đề tài dự án thực tập: phân tích bài toán trợ lý y tế số (sàng lọc triệu chứng sớm, đọc đơn thuốc OCR, dinh dưỡng trị liệu và tra cứu cơ sở y tế).\n- Xác định đối tượng người dùng, chức năng ưu tiên và các yêu cầu bảo vệ dữ liệu sức khỏe nhạy cảm (PII).","start":"2026-10-08","end":"2026-10-08","ref":"[Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical)"},{"day":"6","desc":"- Thống nhất phạm vi dự án MediMind Clinical AI cùng nhóm và phân chia đầu việc theo từng phân hệ.\n- Đối chiếu các tiêu chuẩn bảo mật đã học (Private Subnet, Secrets Manager, WAF, Zero-SSH) làm ràng buộc bắt buộc cho kiến trúc dự án.","start":"2026-10-09","end":"2026-10-09","ref":"[Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical)"}]}
report_index: 3
report_shared: {"weekNum":4}
title: "Worklog Tuần 4"
date: 2026-10-05
weight: 4
chapter: false
pre: " <b> 1.4. </b> "
---

### Mục tiêu tuần 4:

* **Mã hóa Dữ liệu & Quản lý Bí mật:** Nắm vững AWS KMS (Encryption at Rest cho EBS/RDS/EFS/S3) và AWS Secrets Manager lưu tập trung mật khẩu DB, khóa API không ghi cứng.
* **Phòng thủ Ứng dụng Web & Chứng chỉ TLS:** Tìm hiểu AWS WAF (chặn SQLi/XSS/Rate Limit theo OWASP Top 10) và AWS Certificate Manager (ACM) bảo vệ lưu lượng HTTPS.
* **Giám sát An ninh & Kiểm toán (Detection & Audit):** Làm quen bộ ba AWS CloudTrail, VPC Flow Logs và Amazon GuardDuty trong phát hiện mối đe dọa trên AWS.
* **Khảo sát & Định hình Đề tài Dự án:** Phân tích bài toán y tế MediMind Clinical AI, yêu cầu bảo vệ dữ liệu sức khỏe (PII) và thống nhất phạm vi phân hệ cùng nhóm.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Tìm hiểu AWS KMS (quản lý khóa mã hóa dữ liệu Encryption at Rest cho EBS, RDS, EFS, S3) và AWS Secrets Manager.<br>- Nghiên cứu mô hình lưu trữ tập trung mật khẩu cơ sở dữ liệu và khóa API để loại bỏ hoàn toàn bí mật ghi cứng trong mã nguồn. | 05/10/2026 | 05/10/2026 | [AWS KMS](https://000033.awsfcaj.com/); [Secrets Manager](https://000096.awsfcaj.com/) |
| 3 | - Tìm hiểu AWS WAF (Web ACL, bộ quy tắc chặn OWASP Top 10 như SQLi, XSS và Rate Limiting chống quá tải yêu cầu).<br>- Nghiên cứu AWS Certificate Manager (ACM) trong việc cấp phát và tự động gia hạn chứng chỉ TLS/HTTPS (Encryption in Transit). | 06/10/2026 | 06/10/2026 | [AWS WAF](https://000026.awsfcaj.com/); [AWS ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html) |
| 4 | - Nghiên cứu nhóm dịch vụ giám sát an ninh và kiểm toán cơ bản trên AWS: AWS CloudTrail (ghi vết API), VPC Flow Logs và Amazon GuardDuty (phát hiện đe dọa tự động).<br>- Ghi chú mối liên hệ giữa tầng phòng ngừa (IAM/WAF/KMS) và tầng phát hiện sự cố (CloudTrail/GuardDuty) trong mô hình Defense-in-Depth. | 07/10/2026 | 07/10/2026 | [VPC Flow Logs](https://000074.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/) |
| 5 | - Khảo sát và định hình đề tài dự án thực tập: phân tích bài toán trợ lý y tế số (sàng lọc triệu chứng sớm, đọc đơn thuốc OCR, dinh dưỡng trị liệu và tra cứu cơ sở y tế).<br>- Xác định đối tượng người dùng, chức năng ưu tiên và các yêu cầu bảo vệ dữ liệu sức khỏe nhạy cảm (PII). | 08/10/2026 | 08/10/2026 | [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical) |
| 6 | - Thống nhất phạm vi dự án MediMind Clinical AI cùng nhóm và phân chia đầu việc theo từng phân hệ.<br>- Đối chiếu các tiêu chuẩn bảo mật đã học (Private Subnet, Secrets Manager, WAF, Zero-SSH) làm ràng buộc bắt buộc cho kiến trúc dự án. | 09/10/2026 | 09/10/2026 | [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical) |

### Kết quả đạt được tuần 4:

* **1. Nền tảng Bảo vệ Dữ liệu & Quản lý Khóa (KMS & Secrets Manager):**
  * **Mã hóa & Bảo mật khóa:** Hiểu rõ cơ chế quản lý khóa mã hóa (Encryption at Rest) với AWS KMS và cách ứng dụng nạp khóa API/mật khẩu DB an toàn từ AWS Secrets Manager.

* **2. Phòng thủ Biên mạng & Phát hiện Đe dọa (WAF, ACM, CloudTrail, GuardDuty):**
  * **Phòng vệ ứng dụng web:** Nắm vững cấu hình rule bảo vệ OWASP Top 10/Rate Limiting trên AWS WAF và cấp phát chứng chỉ TLS/HTTPS với AWS ACM.
  * **Kiểm toán & Giám sát an ninh:** Phân biệt rõ vai trò ghi vết hành động API của AWS CloudTrail, nhật ký luồng mạng VPC Flow Logs và phát hiện bất thường tự động của Amazon GuardDuty.

* **3. Định hình Đề tài & Phạm vi Dự án MediMind Clinical AI:**
  * **Bài toán & Bảo mật PII:** Xác định rõ 5 phân hệ cốt lõi (Sàng lọc triệu chứng, OCR đơn thuốc, RAG y khoa, Dinh dưỡng, Bản đồ phòng khám) và yêu cầu bảo vệ dữ liệu sức khỏe ngay từ khâu thiết kế.

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 5:** Kế hoạch — Nghiên cứu đóng gói Container & CI/CD an toàn (Docker, Amazon ECR, AWS CodeBuild), biên mạng CloudFront/Route 53, thiết kế kiến trúc sơ bộ 3 tầng và viết bản nháp Proposal.
