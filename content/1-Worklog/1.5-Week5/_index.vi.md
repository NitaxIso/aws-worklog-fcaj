---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Bảo mật Container (Docker & Amazon ECR): Tìm hiểu đóng gói container non-root, tối ưu .dockerignore, quét lỗ hổng hình ảnh Scan on Push và mã hóa AES256 trên ECR.\n- Tự động hóa Build Pipeline (AWS CodeBuild): Nghiên cứu quy trình build Docker image từ GitHub đẩy lên Amazon ECR thông qua IAM Service Role.\n- Biên mạng Toàn cầu (CloudFront & Route 53): Tìm hiểu phân phối HTTPS qua Amazon CloudFront, cơ chế Origin Proxy ẩn máy chủ gốc và gắn AWS WAF tại Edge.\n- Kiến trúc Sơ bộ & Bản nháp Proposal: Thiết kế sơ đồ VPC 3 tầng cho MediMind Clinical AI và hoàn thiện bản nháp Đề xuất Dự án (Proposal).","achievements":"1. Đóng gói Container An toàn & Build Pipeline (Docker, ECR, CodeBuild):\n- Container Security: Nắm vững kỹ thuật chạy container non-root, bật quét lỗ hổng Scan on Push + mã hóa AES256 trên Amazon ECR và thiết kế luồng build tự động bằng AWS CodeBuild.\n\n2. Kiến trúc Biên mạng HTTPS (CloudFront & Route 53):\n- Bảo vệ lớp biên: Hiểu rõ cách Amazon CloudFront phân phối HTTPS, ẩn hạ tầng phía sau kết hợp AWS WAF (us-east-1) và định tuyến tên miền qua Amazon Route 53.\n\n3. Kiến trúc 3 tầng Sơ bộ & Bản nháp Proposal MediMind Clinical AI:\n- Thiết kế tổng thể: Hoàn thiện sơ đồ sơ bộ VPC 3 tầng (Public – Private App – Private DB) kết nối luồng CloudFront → WAF → ALB → EC2 Docker → RDS/EFS/S3 và NAT Gateway ra AI bên ngoài.\n- Bản nháp Proposal: Tổng hợp đầy đủ bài toán, 5 phân hệ chính, yêu cầu an toàn y tế/bảo mật và danh sách rủi ro cần kiểm chứng.\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 6: Kế hoạch — Nghiên cứu tính sẵn sàng cao (ALB, Golden AMI, Launch Template IMDSv2, Auto Scaling Group), giám sát CloudWatch/SNS, quản trị chi phí Budgets/Calculator và lập dàn ý 3 bài Blog bảo mật.","tasks":[{"day":"2","desc":"- Tìm hiểu đóng gói ứng dụng an toàn với Docker (chạy tiến trình non-root, cấu hình .dockerignore tối ưu image) và kho chứa Amazon ECR.\n- Nghiên cứu tính năng quét lỗ hổng bảo mật tự động (Scan on Push) và mã hóa AES256 cho Docker image trên ECR.","start":"2026-10-12","end":"2026-10-12","ref":"[Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html)"},{"day":"3","desc":"- Tìm hiểu AWS CodeBuild trong tự động hóa build container: cấu trúc buildspec.yml, kéo mã nguồn từ GitHub, đóng gói image và đẩy lên Amazon ECR.\n- Kiểm tra mô hình phân quyền IAM Service Role cho CodeBuild theo nguyên tắc đặc quyền tối thiểu.","start":"2026-10-13","end":"2026-10-13","ref":"[AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html)"},{"day":"4","desc":"- Tìm hiểu tầng biên mạng Amazon CloudFront và Amazon Route 53: phân phối HTTPS toàn cầu, cơ chế Origin Proxy ẩn IP máy chủ gốc.\n- Nghiên cứu cách gắn AWS WAF (tại us-east-1) trực tiếp lên CloudFront Distribution để chặn lưu lượng độc hại ngay từ biên mạng.","start":"2026-10-14","end":"2026-10-14","ref":"[CloudFront](https://000094.awsfcaj.com/); [Route 53](https://000010.awsfcaj.com/)"},{"day":"5","desc":"- Thiết kế kiến trúc sơ bộ cho dự án MediMind Clinical AI theo mô hình VPC 3 tầng (Public – Private App – Private DB) trên 2 Availability Zones.\n- Mô tả luồng dữ liệu đầu-cuối: Người dùng → CloudFront/WAF → ALB → EC2 Docker (Private) → RDS/EFS/S3 và kết nối dịch vụ AI qua NAT Gateway.","start":"2026-10-15","end":"2026-10-15","ref":"[Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical)"},{"day":"6","desc":"- Viết bản nháp Proposal (Đề xuất Dự án): hoàn thiện bài toán thực tiễn, 5 phân hệ cốt lõi, yêu cầu an toàn lâm sàng và mục tiêu bảo mật.\n- Liệt kê các rủi ro kỹ thuật, bảo mật và chi phí cần kiểm chứng trước khi bước vào giai đoạn lập trình.","start":"2026-10-16","end":"2026-10-16","ref":"[Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical)"}]}
report_index: 4
report_shared: {"weekNum":5}
title: "Worklog Tuần 5"
date: 2026-10-12
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
---

### Mục tiêu tuần 5:

* **Bảo mật Container (Docker & Amazon ECR):** Tìm hiểu đóng gói container non-root, tối ưu `.dockerignore`, quét lỗ hổng hình ảnh `Scan on Push` và mã hóa AES256 trên ECR.
* **Tự động hóa Build Pipeline (AWS CodeBuild):** Nghiên cứu quy trình build Docker image từ GitHub đẩy lên Amazon ECR thông qua IAM Service Role.
* **Biên mạng Toàn cầu (CloudFront & Route 53):** Tìm hiểu phân phối HTTPS qua Amazon CloudFront, cơ chế Origin Proxy ẩn máy chủ gốc và gắn AWS WAF tại Edge.
* **Kiến trúc Sơ bộ & Bản nháp Proposal:** Thiết kế sơ đồ VPC 3 tầng cho MediMind Clinical AI và hoàn thiện bản nháp Đề xuất Dự án (Proposal).

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Tìm hiểu đóng gói ứng dụng an toàn với Docker (chạy tiến trình non-root, cấu hình .dockerignore tối ưu image) và kho chứa Amazon ECR.<br>- Nghiên cứu tính năng quét lỗ hổng bảo mật tự động (Scan on Push) và mã hóa AES256 cho Docker image trên ECR. | 12/10/2026 | 12/10/2026 | [Amazon ECR](https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html) |
| 3 | - Tìm hiểu AWS CodeBuild trong tự động hóa build container: cấu trúc buildspec.yml, kéo mã nguồn từ GitHub, đóng gói image và đẩy lên Amazon ECR.<br>- Kiểm tra mô hình phân quyền IAM Service Role cho CodeBuild theo nguyên tắc đặc quyền tối thiểu. | 13/10/2026 | 13/10/2026 | [AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html) |
| 4 | - Tìm hiểu tầng biên mạng Amazon CloudFront và Amazon Route 53: phân phối HTTPS toàn cầu, cơ chế Origin Proxy ẩn IP máy chủ gốc.<br>- Nghiên cứu cách gắn AWS WAF (tại us-east-1) trực tiếp lên CloudFront Distribution để chặn lưu lượng độc hại ngay từ biên mạng. | 14/10/2026 | 14/10/2026 | [CloudFront](https://000094.awsfcaj.com/); [Route 53](https://000010.awsfcaj.com/) |
| 5 | - Thiết kế kiến trúc sơ bộ cho dự án MediMind Clinical AI theo mô hình VPC 3 tầng (Public – Private App – Private DB) trên 2 Availability Zones.<br>- Mô tả luồng dữ liệu đầu-cuối: Người dùng → CloudFront/WAF → ALB → EC2 Docker (Private) → RDS/EFS/S3 và kết nối dịch vụ AI qua NAT Gateway. | 15/10/2026 | 15/10/2026 | [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical) |
| 6 | - Viết bản nháp Proposal (Đề xuất Dự án): hoàn thiện bài toán thực tiễn, 5 phân hệ cốt lõi, yêu cầu an toàn lâm sàng và mục tiêu bảo mật.<br>- Liệt kê các rủi ro kỹ thuật, bảo mật và chi phí cần kiểm chứng trước khi bước vào giai đoạn lập trình. | 16/10/2026 | 16/10/2026 | [Dự án](https://github.com/MediMind-Clinical-AI/chatbot_medical) |

### Kết quả đạt được tuần 5:

* **1. Đóng gói Container An toàn & Build Pipeline (Docker, ECR, CodeBuild):**
  * **Container Security:** Nắm vững kỹ thuật chạy container non-root, bật quét lỗ hổng `Scan on Push` + mã hóa AES256 trên Amazon ECR và thiết kế luồng build tự động bằng AWS CodeBuild.

* **2. Kiến trúc Biên mạng HTTPS (CloudFront & Route 53):**
  * **Bảo vệ lớp biên:** Hiểu rõ cách Amazon CloudFront phân phối HTTPS, ẩn hạ tầng phía sau kết hợp AWS WAF (`us-east-1`) và định tuyến tên miền qua Amazon Route 53.

* **3. Kiến trúc 3 tầng Sơ bộ & Bản nháp Proposal MediMind Clinical AI:**
  * **Thiết kế tổng thể:** Hoàn thiện sơ đồ sơ bộ VPC 3 tầng (Public – Private App – Private DB) kết nối luồng CloudFront → WAF → ALB → EC2 Docker → RDS/EFS/S3 và NAT Gateway ra AI bên ngoài.
  * **Bản nháp Proposal:** Tổng hợp đầy đủ bài toán, 5 phân hệ chính, yêu cầu an toàn y tế/bảo mật và danh sách rủi ro cần kiểm chứng.

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 6:** Kế hoạch — Nghiên cứu tính sẵn sàng cao (ALB, Golden AMI, Launch Template IMDSv2, Auto Scaling Group), giám sát CloudWatch/SNS, quản trị chi phí Budgets/Calculator và lập dàn ý 3 bài Blog bảo mật.
