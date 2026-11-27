---
report_key: "proposal"
report_language: "vi"
report_fields: {"title": "Đề xuất Dự án: MediMind Clinical AI trên AWS", "subtitle": "Bản đề xuất tổng quan bài toán, kiến trúc AWS sơ bộ, lộ trình triển khai, dự toán chi phí và quản trị rủi ro.", "kpis": [{"label": "PHẠM VI DỰ ÁN", "value": "5 Phân hệ", "sub": "Sàng lọc · OCR · RAG · Dinh dưỡng · Đặt lịch"}, {"label": "KIẾN TRÚC AWS", "value": "Multi-AZ 3-Tier", "sub": "VPC cô lập tại Singapore (ap-southeast-1)"}, {"label": "LỘ TRÌNH", "value": "12 Tuần", "sub": "Từ thiết kế kiến trúc đến nghiệm thu Live"}, {"label": "NGÂN SÁCH DỰ KIẾN", "value": "$16.86 / $233.52", "sub": "Demo Workshop (~40h) vs Production 24/7"}], "sections": [{"id": "summary", "code": "2.1", "nav": "Tổng quan đề xuất", "heading": "Tổng quan Đề xuất (Executive Summary)", "lead": "MediMind Clinical AI là nền tảng trợ lý y tế số hỗ trợ người dân sàng lọc triệu chứng sớm, đọc hiểu đơn thuốc an toàn và chuẩn bị thông tin trước khi thăm khám, vận hành trên hạ tầng AWS an toàn và tối ưu chi phí.", "blocks": [{"title": "5 tính năng chính đề xuất", "bullets": ["**Sàng lọc triệu chứng an toàn:** Phân mức nguy cơ (Xanh – Vàng – Đỏ), phát hiện sớm dấu hiệu cấp cứu 115 và không tự ý kê đơn kháng sinh.", "**Quét & đối soát đơn thuốc (OCR):** Trích xuất tên thuốc, liều dùng, cảnh báo sai lệch cần người dùng xác nhận và hỗ trợ nhắc lịch uống thuốc.", "**Tra cứu y khoa có căn cứ (RAG):** Trả lời dựa trên 364 tài liệu chuẩn từ MedlinePlus NIH và hướng dẫn Bộ Y tế, giảm ảo giác AI.", "**Dinh dưỡng cá nhân hóa:** Tính chỉ số BMR/TDEE theo hồ sơ sức khỏe, lọc dị ứng và bệnh nền trên kho 2.500 món ăn Việt (Món Ngon Mỗi Ngày).", "**Hỗ trợ tiền khám & đặt lịch:** Tóm tắt bệnh sử gọn gàng, gợi ý cơ sở y tế gần nhất (2.144 cơ sở tại TP.HCM & Hà Nội) và đặt lịch hẹn."]}]}, {"id": "problem", "code": "2.2", "nav": "Vấn đề cần giải quyết", "heading": "Vấn đề Cần Giải quyết (Problem Statement)", "lead": "Hệ thống tập trung tháo gỡ 4 nút thắt thực tiễn phổ biến trong chăm sóc sức khỏe tại nhà và khám chữa bệnh tuyến đầu:", "blocks": [{"bullets": ["**Quá tải tuyến đầu:** Bệnh nhân thiếu công cụ sàng lọc ban đầu và chuẩn bị bệnh sử, làm kéo dài thời gian khai thác thông tin tại phòng khám.", "**Rủi ro tự tra cứu trên mạng:** Thông tin y tế rời rạc, thiếu kiểm chứng dễ khiến người bệnh bỏ lỡ dấu hiệu cấp cứu hoặc tự dùng sai thuốc.", "**Khó đọc hiểu đơn thuốc tại nhà:** Đơn thuốc viết tắt, nhiều thuốc dễ gây nhầm liều hoặc quên giờ uống ở người lớn tuổi và bệnh nhân mạn tính.", "**Trải nghiệm chăm sóc phân mảnh:** Tra cứu triệu chứng, theo dõi dinh dưỡng theo bệnh nền và đặt lịch khám hiện nằm rời rạc ở nhiều ứng dụng khác nhau."]}]}, {"id": "solution", "code": "2.3", "nav": "Mục tiêu & Phạm vi", "heading": "Mục tiêu & Phạm vi Đề xuất (Objectives & Scope)", "lead": "Đặt mục tiêu vừa đáp ứng an toàn y tế cho người dùng cuối, vừa chuẩn hóa kiến trúc đám mây theo AWS Well-Architected trong ngân sách sinh viên.", "blocks": [{"columns": [{"title": "Mục tiêu cốt lõi", "bullets": ["Nhận diện chính xác ca nguy cấp (115) và kiểm soát an toàn câu trả lời AI.", "Triển khai được hệ thống chạy live HTTPS ổn định, dễ mở rộng trên AWS.", "Đảm bảo bảo mật dữ liệu người dùng (cô lập mạng riêng, mã hóa, không lộ khóa).", "Tối ưu chi phí vận hành dưới ngưỡng kiểm soát AWS Budgets ($20 cho giai đoạn demo)."]}, {"title": "Phạm vi thực hiện", "bullets": ["**Trong phạm vi:** Ứng dụng web hoàn chỉnh 5 phân hệ (song ngữ VI/EN), đăng nhập Google OAuth / OTP, triển khai hạ tầng AWS Multi-AZ và tài liệu Workshop.", "**Ngoài phạm vi:** Không thay thế chẩn đoán hay kê đơn của bác sĩ; chưa tích hợp trực tiếp hệ thống bệnh án điện tử bệnh viện (HIS/HL7 FHIR) ở giai đoạn này."]}]}]}, {"id": "arch", "code": "2.4", "nav": "Kiến trúc sơ bộ", "heading": "Kiến trúc Giải pháp Sơ bộ trên AWS (Preliminary Architecture)", "lead": "Hệ thống được thiết kế theo mô hình VPC 3 tầng cô lập (Public – Private App – Private DB) trên 2 Availability Zones tại Singapore (ap-southeast-1):", "blocks": [{"title": "Tóm tắt 4 lớp kiến trúc chính", "bullets": ["**Lớp Biên mạng & Bảo mật:** Amazon CloudFront phân phối HTTPS toàn cầu kết hợp AWS WAF (chặn tấn công Web OWASP/SQLi/Rate Limit); dự kiến gắn Route 53 & ACM khi dùng tên miền thương hiệu riêng.", "**Lớp Ứng dụng (Multi-AZ):** Application Load Balancer chia tải vào cụm Amazon EC2 (Auto Scaling Group 2 AZ, nằm hoàn toàn trong Private Subnet, không Public IP) dùng chung Amazon EFS và kéo container từ Amazon ECR.", "**Lớp Dữ liệu & Bí mật:** Amazon RDS for PostgreSQL đặt trong Private DB Subnet tách biệt hoàn toàn với Internet; Amazon S3 (kèm S3 Gateway Endpoint) lưu sao lưu; AWS Secrets Manager quản lý tập trung khóa API & mật khẩu.", "**Lớp AI & Giám sát vận hành:** Kết nối ra ngoài qua NAT Gateway tới Groq API (4-Key Pool Failover), Google OAuth, Gmail SMTP và Google Maps; theo dõi tập trung bằng Amazon CloudWatch và kiểm soát chi phí với AWS Budgets."]}]}, {"id": "timeline", "code": "2.5", "nav": "Kế hoạch 12 tuần", "heading": "Kế hoạch & Lộ trình Thực hiện (12 Tuần)", "lead": "Lộ trình chia làm 4 giai đoạn nối tiếp từ thiết kế đến triển khai thực tế và nghiệm thu:", "blocks": [{"table": {"headers": ["Giai đoạn", "Thời gian", "Hạng mục trọng tâm"], "rows": [["1. Khảo sát & Thiết kế", "Tuần 1 – 3", "Phân tích bài toán, thiết kế kiến trúc AWS 3 tầng, chuẩn hóa dữ liệu y khoa, món ăn và cơ sở y tế."], ["2. Xây dựng Lõi AI & OCR", "Tuần 4 – 6", "Phát triển bộ lọc an toàn lâm sàng, tìm kiếm RAG có trích dẫn và tính năng đọc đơn thuốc OCR."], ["3. Hoàn thiện Ứng dụng", "Tuần 7 – 9", "Hoàn thiện phân hệ Dinh dưỡng, Bản đồ đặt lịch, xác thực Google OAuth/OTP và kiểm thử tự động."], ["4. Triển khai AWS & Nghiệm thu", "Tuần 10 – 12", "Triển khai hạ tầng AWS Multi-AZ, thiết lập giám sát/ngân sách, hoàn thiện Workshop và demo sản phẩm."]]}}]}, {"id": "budget", "code": "2.6", "nav": "Ngân sách & Chi phí", "heading": "Dự toán Ngân sách & Chi phí AWS (ap-southeast-1)", "lead": "Tách bạch giữa chi phí thực hành demo Workshop và chi phí vận hành Production 24/7 theo đơn giá Singapore (riêng WAF CloudFront tính tại us-east-1):", "blocks": [{"table": {"headers": ["Nhóm dịch vụ AWS", "Demo Workshop (~40h)", "Production Multi-AZ (24/7)"], "rows": [["Compute & Storage (EC2 + EBS + Snapshots)", "$0.00 – $3.17", "$44.90 (2 × t3.small + 30 GB EBS)"], ["Database (Amazon RDS PostgreSQL)", "$0.00 (Free Tier)", "$47.29 (Multi-AZ) · Single-AZ: $21.74"], ["Networking (ALB + NAT Gateway + IPv4)", "$3.97 (1 ALB, 1 NAT)", "$127.23 (1 ALB + 2 NAT GW)"], ["Security & Edge (WAF, Secrets, Route 53*, S3, ECR)", "~$9.72", "$12.30 (WAF $9.60, Secrets $1.20, khác $1.50)"], ["Shared Storage & Ops (EFS + CloudWatch)", "$0.00", "$1.80 (EFS 5 GB · CloudWatch Free Tier)"], ["Miễn phí (CloudFront, ASG, S3 Endpoint, ACM*, Budgets, Groq)", "$0.00", "$0.00"], ["**TỔNG ƯỚC TÍNH / THÁNG**", "**~$16.86 / tháng** *(thực chi T11: $11.57)*", "**~$233.52 / tháng** *(Live Single-AZ RDS: ~$205.63)*"]]}}, {"title": "Ghi chú Tên miền & Bảng tính AWS Pricing Calculator", "bullets": ["**Ghi chú Route 53 & ACM (*):** Đưa vào dự toán Production cho tên miền riêng (`$0.90/tháng`); khi triển khai thực tế Workshop nhóm dùng sẵn tên miền HTTPS mặc định của CloudFront để tiết kiệm chi phí mua domain.", "**Link AWS Pricing Calculator:** `[📌 CHÈN_LINK_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`", "**Ảnh chụp bảng tính chi phí:** `[📌 CHÈN_ẢNH_CHỤP_BẢNG_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`"]}]}, {"id": "risks", "code": "2.7", "nav": "Rủi ro & Giảm thiểu", "heading": "Quản trị Rủi ro & Phương án Giảm thiểu", "lead": "Các rủi ro trọng yếu về an toàn y tế, vận hành và ngân sách đều được lên phương án phòng ngừa ngay từ khâu thiết kế:", "blocks": [{"table": {"headers": ["Rủi ro trọng yếu", "Mức độ", "Phương án giảm thiểu đề xuất"], "rows": [["AI trả lời thiếu chính xác hoặc bỏ sót ca cấp cứu", "Cao", "Áp dụng lớp kiểm duyệt an toàn trước/sau khi gọi AI, ưu tiên cảnh báo 115 và trích dẫn tài liệu y khoa chuẩn."], ["Ảnh đơn thuốc mờ hoặc quá tải API AI (HTTP 429)", "Trung bình", "Sử dụng cơ chế luân chuyển 4 khóa Groq API, tự động thử lại và yêu cầu người dùng xác nhận đơn thuốc."], ["Rò rỉ dữ liệu sức khỏe hoặc lộ khóa truy cập", "Cao", "Cô lập EC2 & RDS trong Private Subnets, dùng IAM Role + Secrets Manager, ẩn danh thông tin cá nhân."], ["Gián đoạn 1 vùng AZ hoặc phát sinh chi phí ngoài dự kiến", "Trung bình", "Thiết kế Multi-AZ (2 EC2 ASG, 2 NAT GW), thiết lập CloudWatch Alarms và cảnh báo AWS Budgets ngưỡng $20."]]}}]}]}
report_shared: {"archImgDataUrl": "static/images/2-Proposal/medimind-aws-architecture.png?v=20261127"}
title: "Bản đề xuất"
date: 2026-09-14
weight: 2
chapter: false
pre: " <b> 2. </b> "
---
# Đề xuất Dự án: MediMind Clinical AI trên AWS

> Bản đề xuất tổng quan bài toán, kiến trúc AWS sơ bộ, lộ trình triển khai, dự toán chi phí và quản trị rủi ro.

## 2.1. Tổng quan Đề xuất (Executive Summary)

MediMind Clinical AI là nền tảng trợ lý y tế số hỗ trợ người dân sàng lọc triệu chứng sớm, đọc hiểu đơn thuốc an toàn và chuẩn bị thông tin trước khi thăm khám, vận hành trên hạ tầng AWS an toàn và tối ưu chi phí.

### 5 tính năng chính đề xuất

- **Sàng lọc triệu chứng an toàn:** Phân mức nguy cơ (Xanh – Vàng – Đỏ), phát hiện sớm dấu hiệu cấp cứu 115 và không tự ý kê đơn kháng sinh.
- **Quét & đối soát đơn thuốc (OCR):** Trích xuất tên thuốc, liều dùng, cảnh báo sai lệch cần người dùng xác nhận và hỗ trợ nhắc lịch uống thuốc.
- **Tra cứu y khoa có căn cứ (RAG):** Trả lời dựa trên 364 tài liệu chuẩn từ MedlinePlus NIH và hướng dẫn Bộ Y tế, giảm ảo giác AI.
- **Dinh dưỡng cá nhân hóa:** Tính chỉ số BMR/TDEE theo hồ sơ sức khỏe, lọc dị ứng và bệnh nền trên kho 2.500 món ăn Việt (Món Ngon Mỗi Ngày).
- **Hỗ trợ tiền khám & đặt lịch:** Tóm tắt bệnh sử gọn gàng, gợi ý cơ sở y tế gần nhất (2.144 cơ sở tại TP.HCM & Hà Nội) và đặt lịch hẹn.

## 2.2. Vấn đề Cần Giải quyết (Problem Statement)

Hệ thống tập trung tháo gỡ 4 nút thắt thực tiễn phổ biến trong chăm sóc sức khỏe tại nhà và khám chữa bệnh tuyến đầu:

- **Quá tải tuyến đầu:** Bệnh nhân thiếu công cụ sàng lọc ban đầu và chuẩn bị bệnh sử, làm kéo dài thời gian khai thác thông tin tại phòng khám.
- **Rủi ro tự tra cứu trên mạng:** Thông tin y tế rời rạc, thiếu kiểm chứng dễ khiến người bệnh bỏ lỡ dấu hiệu cấp cứu hoặc tự dùng sai thuốc.
- **Khó đọc hiểu đơn thuốc tại nhà:** Đơn thuốc viết tắt, nhiều thuốc dễ gây nhầm liều hoặc quên giờ uống ở người lớn tuổi và bệnh nhân mạn tính.
- **Trải nghiệm chăm sóc phân mảnh:** Tra cứu triệu chứng, theo dõi dinh dưỡng theo bệnh nền và đặt lịch khám hiện nằm rời rạc ở nhiều ứng dụng khác nhau.

## 2.3. Mục tiêu & Phạm vi Đề xuất (Objectives & Scope)

Đặt mục tiêu vừa đáp ứng an toàn y tế cho người dùng cuối, vừa chuẩn hóa kiến trúc đám mây theo AWS Well-Architected trong ngân sách sinh viên.

### Mục tiêu cốt lõi

- Nhận diện chính xác ca nguy cấp (115) và kiểm soát an toàn câu trả lời AI.
- Triển khai được hệ thống chạy live HTTPS ổn định, dễ mở rộng trên AWS.
- Đảm bảo bảo mật dữ liệu người dùng (cô lập mạng riêng, mã hóa, không lộ khóa).
- Tối ưu chi phí vận hành dưới ngưỡng kiểm soát AWS Budgets ($20 cho giai đoạn demo).

### Phạm vi thực hiện

- **Trong phạm vi:** Ứng dụng web hoàn chỉnh 5 phân hệ (song ngữ VI/EN), đăng nhập Google OAuth / OTP, triển khai hạ tầng AWS Multi-AZ và tài liệu Workshop.
- **Ngoài phạm vi:** Không thay thế chẩn đoán hay kê đơn của bác sĩ; chưa tích hợp trực tiếp hệ thống bệnh án điện tử bệnh viện (HIS/HL7 FHIR) ở giai đoạn này.

## 2.4. Kiến trúc Giải pháp Sơ bộ trên AWS (Preliminary Architecture)

Hệ thống được thiết kế theo mô hình VPC 3 tầng cô lập (Public – Private App – Private DB) trên 2 Availability Zones tại Singapore (ap-southeast-1):

![Sơ đồ kiến trúc AWS MediMind Clinical AI](images/medimind-aws-architecture.png)

### Tóm tắt 4 lớp kiến trúc chính

- **Lớp Biên mạng & Bảo mật:** Amazon CloudFront phân phối HTTPS toàn cầu kết hợp AWS WAF (chặn tấn công Web OWASP/SQLi/Rate Limit); dự kiến gắn Route 53 & ACM khi dùng tên miền thương hiệu riêng.
- **Lớp Ứng dụng (Multi-AZ):** Application Load Balancer chia tải vào cụm Amazon EC2 (Auto Scaling Group 2 AZ, nằm hoàn toàn trong Private Subnet, không Public IP) dùng chung Amazon EFS và kéo container từ Amazon ECR.
- **Lớp Dữ liệu & Bí mật:** Amazon RDS for PostgreSQL đặt trong Private DB Subnet tách biệt hoàn toàn với Internet; Amazon S3 (kèm S3 Gateway Endpoint) lưu sao lưu; AWS Secrets Manager quản lý tập trung khóa API & mật khẩu.
- **Lớp AI & Giám sát vận hành:** Kết nối ra ngoài qua NAT Gateway tới Groq API (4-Key Pool Failover), Google OAuth, Gmail SMTP và Google Maps; theo dõi tập trung bằng Amazon CloudWatch và kiểm soát chi phí với AWS Budgets.

## 2.5. Kế hoạch & Lộ trình Thực hiện (12 Tuần)

Lộ trình chia làm 4 giai đoạn nối tiếp từ thiết kế đến triển khai thực tế và nghiệm thu:

| Giai đoạn | Thời gian | Hạng mục trọng tâm |
| --- | --- | --- |
| 1. Khảo sát & Thiết kế | Tuần 1 – 3 | Phân tích bài toán, thiết kế kiến trúc AWS 3 tầng, chuẩn hóa dữ liệu y khoa, món ăn và cơ sở y tế. |
| 2. Xây dựng Lõi AI & OCR | Tuần 4 – 6 | Phát triển bộ lọc an toàn lâm sàng, tìm kiếm RAG có trích dẫn và tính năng đọc đơn thuốc OCR. |
| 3. Hoàn thiện Ứng dụng | Tuần 7 – 9 | Hoàn thiện phân hệ Dinh dưỡng, Bản đồ đặt lịch, xác thực Google OAuth/OTP và kiểm thử tự động. |
| 4. Triển khai AWS & Nghiệm thu | Tuần 10 – 12 | Triển khai hạ tầng AWS Multi-AZ, thiết lập giám sát/ngân sách, hoàn thiện Workshop và demo sản phẩm. |

## 2.6. Dự toán Ngân sách & Chi phí AWS (ap-southeast-1)

Tách bạch giữa chi phí thực hành demo Workshop và chi phí vận hành Production 24/7 theo đơn giá Singapore (riêng WAF CloudFront tính tại us-east-1):

| Nhóm dịch vụ AWS | Demo Workshop (~40h) | Production Multi-AZ (24/7) |
| --- | --- | --- |
| Compute & Storage (EC2 + EBS + Snapshots) | $0.00 – $3.17 | $44.90 (2 × t3.small + 30 GB EBS) |
| Database (Amazon RDS PostgreSQL) | $0.00 (Free Tier) | $47.29 (Multi-AZ) · Single-AZ: $21.74 |
| Networking (ALB + NAT Gateway + IPv4) | $3.97 (1 ALB, 1 NAT) | $127.23 (1 ALB + 2 NAT GW) |
| Security & Edge (WAF, Secrets, Route 53*, S3, ECR) | ~$9.72 | $12.30 (WAF $9.60, Secrets $1.20, khác $1.50) |
| Shared Storage & Ops (EFS + CloudWatch) | $0.00 | $1.80 (EFS 5 GB · CloudWatch Free Tier) |
| Miễn phí (CloudFront, ASG, S3 Endpoint, ACM*, Budgets, Groq) | $0.00 | $0.00 |
| **TỔNG ƯỚC TÍNH / THÁNG** | **~$16.86 / tháng** *(thực chi T11: $11.57)* | **~$233.52 / tháng** *(Live Single-AZ RDS: ~$205.63)* |

### Ghi chú Tên miền & Bảng tính AWS Pricing Calculator

- **Ghi chú Route 53 & ACM (*):** Đưa vào dự toán Production cho tên miền riêng (`$0.90/tháng`); khi triển khai thực tế Workshop nhóm dùng sẵn tên miền HTTPS mặc định của CloudFront để tiết kiệm chi phí mua domain.
- **Link AWS Pricing Calculator:** `[📌 CHÈN_LINK_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`
- **Ảnh chụp bảng tính chi phí:** `[📌 CHÈN_ẢNH_CHỤP_BẢNG_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`

## 2.7. Quản trị Rủi ro & Phương án Giảm thiểu

Các rủi ro trọng yếu về an toàn y tế, vận hành và ngân sách đều được lên phương án phòng ngừa ngay từ khâu thiết kế:

| Rủi ro trọng yếu | Mức độ | Phương án giảm thiểu đề xuất |
| --- | --- | --- |
| AI trả lời thiếu chính xác hoặc bỏ sót ca cấp cứu | Cao | Áp dụng lớp kiểm duyệt an toàn trước/sau khi gọi AI, ưu tiên cảnh báo 115 và trích dẫn tài liệu y khoa chuẩn. |
| Ảnh đơn thuốc mờ hoặc quá tải API AI (HTTP 429) | Trung bình | Sử dụng cơ chế luân chuyển 4 khóa Groq API, tự động thử lại và yêu cầu người dùng xác nhận đơn thuốc. |
| Rò rỉ dữ liệu sức khỏe hoặc lộ khóa truy cập | Cao | Cô lập EC2 & RDS trong Private Subnets, dùng IAM Role + Secrets Manager, ẩn danh thông tin cá nhân. |
| Gián đoạn 1 vùng AZ hoặc phát sinh chi phí ngoài dự kiến | Trung bình | Thiết kế Multi-AZ (2 EC2 ASG, 2 NAT GW), thiết lập CloudWatch Alarms và cảnh báo AWS Budgets ngưỡng $20. |
