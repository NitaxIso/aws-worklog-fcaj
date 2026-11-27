---
report_key: "workshopChapters"
report_language: "vi"
report_fields: {"shortTitle": "Tổng quan Workshop", "customTitle": "5.1. Tổng quan về Workshop & Kiến trúc AWS", "summary": "Giới thiệu bài toán lâm sàng thực tiễn, 5 phân hệ cốt lõi của MediMind Clinical AI, sơ đồ kiến trúc AWS VPC 3 tầng tại ap-southeast-1 và dự toán chi phí vận hành.", "content": "MediMind Clinical AI là trợ lý y tế lâm sàng đa phương thức gồm 5 phân hệ (Sàng lọc Double Guardrails, OCR đối soát đơn thuốc, Hybrid RAG 364 tài liệu chuẩn, Dinh dưỡng BMR/TDEE + 2.500 món Món Ngon Mỗi Ngày, Đặt lịch 2.144 cơ sở y tế), triển khai trên kiến trúc AWS VPC 3 tầng (10.0.0.0/16) tại ap-southeast-1.", "notes": "", "steps": [{"num": "5.1.1", "title": "Bài toán thực tiễn & 5 phân hệ cốt lõi của MediMind Clinical AI", "summary": "Hệ thống giải quyết bài toán quá tải tuyến cuối và rủi ro tự tra cứu y tế thiếu kiểm chứng thông qua 5 phân hệ khép kín:", "table": {"headers": ["Phân hệ", "Thành phần mã nguồn chính", "Năng lực & quy mô dữ liệu thực tế"], "rows": [["1. Sàng lọc Lâm sàng & Double Guardrails", "`core/triage.py`, `core/chat/chat_service.py`", "Phân tầng 3 mức nguy cơ (Xanh – Vàng – Đỏ), xử lý câu phủ định & không dấu, kích hoạt Cấp cứu 115, chặn tự kê đơn kháng sinh."], ["2. Pipeline OCR Đối soát Đơn thuốc", "`core/ocr/pipeline_orchestrator.py`, `core/ocr/reconciliation_service.py`", "Vision LLM (`qwen/qwen3.8-27b` qua Groq 4-Key Pool Failover), đối chiếu từng trường thuốc, cảnh báo sai lệch liều & hỗ trợ nhắc lịch uống thuốc."], ["3. Hybrid Medical RAG Có căn cứ", "`core/chat/rag_service.py`, `ingest.py`", "Kết hợp BM25 + Vector ChromaDB lập chỉ mục **364 tài liệu y khoa chuẩn** từ MedlinePlus NIH và quy trình tham chiếu Bộ Y Tế."], ["4. Dinh dưỡng Lâm sàng Cá nhân hóa", "`core/nutrition/nutrition_meal_planner.py`, `nutrition_rules.py`", "Khảo sát BMR/TDEE đồng bộ từ hồ sơ, lọc đa bệnh nền & 12 nhóm dị ứng tất định (*Fail-Closed*) trên **2.500 món ăn Việt (Món Ngon Mỗi Ngày)**."], ["5. Tóm tắt Tiền khám & Đặt lịch", "`core/routers/appointments.py`, `facilities.py`, `notifications.py`", "Xuất bản tóm tắt tiền khám, định vị bản đồ & đặt lịch tại **2.144 cơ sở y tế** (1.505 TP.HCM + 639 Hà Nội) kèm email xác nhận."]]}}, {"num": "5.1.2", "title": "Kiến trúc AWS VPC 3 tầng mục tiêu (ap-southeast-1)", "summary": "Toàn bộ ứng dụng được cô lập theo 3 tầng mạng riêng biệt (`Public` → `Private App` → `Private DB`), bảo vệ lớp biên bằng AWS WAF và tăng tốc phân phối HTTPS qua Amazon CloudFront.", "bullets": ["**Luồng 1–2 (Biên mạng HTTPS :443):** Người dùng truy cập qua Amazon CloudFront được bảo vệ bởi AWS WAF (chặn OWASP Top 10, SQLi, XSS, Rate Limit); tài nguyên `/static/*` được lưu đệm tại Edge.", "**Luồng 3–4 (Ingress & ALB):** Lưu lượng động (`/api/*`, xác thực Google OAuth/OTP) đi qua Internet Gateway vào Application Load Balancer đặt trong `Public Subnet` (2 AZ).", "**Luồng 5 (Tầng ứng dụng cô lập `:8000`):** ALB chuyển tiếp nội bộ vào EC2 (`Private App Subnet`, không Public IP). Container kéo image từ Amazon ECR, nạp khóa từ Secrets Manager qua IAM Role, gắn ổ đĩa EBS `20 GB gp3` mã hóa KMS cho ChromaDB & uploads, và sao lưu định kỳ lên S3.", "**Luồng 6 (Tầng cơ sở dữ liệu `:5432`):** EC2 kết nối Amazon RDS for PostgreSQL 16.16 đặt trong `Private Database Subnet` hoàn toàn không có tuyến ra Internet.", "**Luồng 7–9 (Kết nối chiều ra qua NAT Gateway):** Mọi gọi API ngoài (Groq Vision/Chat AI, Google OAuth 2.0, Gmail SMTP, SpeedSMS) đi ra qua NAT Gateway duy nhất đặt tại `Public Subnet A`."], "images": [{"url": "static/images/5-Workshop/5.1-Workshop-overview/medimind-aws-architecture.png?v=20261127", "caption": "Hình 00 — Sơ đồ kiến trúc triển khai AWS VPC 3 tầng của MediMind Clinical AI tại ap-southeast-1"}]}, {"num": "5.1.3", "title": "Danh mục dịch vụ AWS & dự toán chi phí vận hành", "summary": "Kiến trúc được thiết kế tối ưu cho cả môi trường thực hành Workshop (tận dụng Free Tier) lẫn mở rộng Production Multi-AZ:", "table": {"headers": ["Kịch bản", "Cấu hình hạ tầng chính", "Chi phí ước tính", "Đòn bẩy tối ưu"], "rows": [["Dev / PoC Workshop (Single-AZ)", "`1 × t3.small`, EBS `20 GB gp3`, RDS `db.t4g.micro`, S3, ECR, ALB, NAT GW, WAF, CloudFront", "**~16,86 USD / tháng** (~202,32 USD/năm)", "Lưu ChromaDB cục bộ trên EBS thay Managed Vector DB + dùng Groq 4-Key Pool Free Tier."], ["Production Multi-AZ (10.000 MAU)", "`2 × t3.small` Multi-AZ, EFS `/uploads`, RDS Multi-AZ, ALB, `2 × NAT GW`, WAF, Secrets Manager", "**~220,95 – 233,45 USD / tháng**", "Chỉ ~0,0088 – 0,0093 USD/phiên tư vấn, không cần thuê máy chủ GPU riêng."]]}}]}
report_index: 0
report_shared: {"code": "5.1"}
title: "Tổng quan Workshop"
date: "2026-11-27"
weight: 1
chapter: false
pre: " <b> 5.1. </b> "
---

# 5.1. Tổng quan về Workshop & Kiến trúc AWS

Giới thiệu bài toán lâm sàng thực tiễn, 5 phân hệ cốt lõi của MediMind Clinical AI, sơ đồ kiến trúc AWS VPC 3 tầng tại ap-southeast-1 và dự toán chi phí vận hành.

## 5.1.1 — Bài toán thực tiễn & 5 phân hệ cốt lõi của MediMind Clinical AI

Hệ thống giải quyết bài toán quá tải tuyến cuối và rủi ro tự tra cứu y tế thiếu kiểm chứng thông qua 5 phân hệ khép kín:

| Phân hệ | Thành phần mã nguồn chính | Năng lực & quy mô dữ liệu thực tế |
| --- | --- | --- |
| 1. Sàng lọc Lâm sàng & Double Guardrails | `core/triage.py`, `core/chat/chat_service.py` | Phân tầng 3 mức nguy cơ (Xanh – Vàng – Đỏ), xử lý câu phủ định & không dấu, kích hoạt Cấp cứu 115, chặn tự kê đơn kháng sinh. |
| 2. Pipeline OCR Đối soát Đơn thuốc | `core/ocr/pipeline_orchestrator.py`, `core/ocr/reconciliation_service.py` | Vision LLM (`qwen/qwen3.8-27b` qua Groq 4-Key Pool Failover), đối chiếu từng trường thuốc, cảnh báo sai lệch liều & hỗ trợ nhắc lịch uống thuốc. |
| 3. Hybrid Medical RAG Có căn cứ | `core/chat/rag_service.py`, `ingest.py` | Kết hợp BM25 + Vector ChromaDB lập chỉ mục **364 tài liệu y khoa chuẩn** từ MedlinePlus NIH và quy trình tham chiếu Bộ Y Tế. |
| 4. Dinh dưỡng Lâm sàng Cá nhân hóa | `core/nutrition/nutrition_meal_planner.py`, `nutrition_rules.py` | Khảo sát BMR/TDEE đồng bộ từ hồ sơ, lọc đa bệnh nền & 12 nhóm dị ứng tất định (*Fail-Closed*) trên **2.500 món ăn Việt (Món Ngon Mỗi Ngày)**. |
| 5. Tóm tắt Tiền khám & Đặt lịch | `core/routers/appointments.py`, `facilities.py`, `notifications.py` | Xuất bản tóm tắt tiền khám, định vị bản đồ & đặt lịch tại **2.144 cơ sở y tế** (1.505 TP.HCM + 639 Hà Nội) kèm email xác nhận. |

## 5.1.2 — Kiến trúc AWS VPC 3 tầng mục tiêu (ap-southeast-1)

Toàn bộ ứng dụng được cô lập theo 3 tầng mạng riêng biệt (`Public` → `Private App` → `Private DB`), bảo vệ lớp biên bằng AWS WAF và tăng tốc phân phối HTTPS qua Amazon CloudFront.

- **Luồng 1–2 (Biên mạng HTTPS :443):** Người dùng truy cập qua Amazon CloudFront được bảo vệ bởi AWS WAF (chặn OWASP Top 10, SQLi, XSS, Rate Limit); tài nguyên `/static/*` được lưu đệm tại Edge.
- **Luồng 3–4 (Ingress & ALB):** Lưu lượng động (`/api/*`, xác thực Google OAuth/OTP) đi qua Internet Gateway vào Application Load Balancer đặt trong `Public Subnet` (2 AZ).
- **Luồng 5 (Tầng ứng dụng cô lập `:8000`):** ALB chuyển tiếp nội bộ vào EC2 (`Private App Subnet`, không Public IP). Container kéo image từ Amazon ECR, nạp khóa từ Secrets Manager qua IAM Role, gắn ổ đĩa EBS `20 GB gp3` mã hóa KMS cho ChromaDB & uploads, và sao lưu định kỳ lên S3.
- **Luồng 6 (Tầng cơ sở dữ liệu `:5432`):** EC2 kết nối Amazon RDS for PostgreSQL 16.16 đặt trong `Private Database Subnet` hoàn toàn không có tuyến ra Internet.
- **Luồng 7–9 (Kết nối chiều ra qua NAT Gateway):** Mọi gọi API ngoài (Groq Vision/Chat AI, Google OAuth 2.0, Gmail SMTP, SpeedSMS) đi ra qua NAT Gateway duy nhất đặt tại `Public Subnet A`.

![Hình 00 — Sơ đồ kiến trúc triển khai AWS VPC 3 tầng của MediMind Clinical AI tại ap-southeast-1](../../../static/images/5-Workshop/5.1-Workshop-overview/medimind-aws-architecture.png?v=20261127)
*Hình 00 — Sơ đồ kiến trúc triển khai AWS VPC 3 tầng của MediMind Clinical AI tại ap-southeast-1*

## 5.1.3 — Danh mục dịch vụ AWS & dự toán chi phí vận hành

Kiến trúc được thiết kế tối ưu cho cả môi trường thực hành Workshop (tận dụng Free Tier) lẫn mở rộng Production Multi-AZ:

| Kịch bản | Cấu hình hạ tầng chính | Chi phí ước tính | Đòn bẩy tối ưu |
| --- | --- | --- | --- |
| Dev / PoC Workshop (Single-AZ) | `1 × t3.small`, EBS `20 GB gp3`, RDS `db.t4g.micro`, S3, ECR, ALB, NAT GW, WAF, CloudFront | **~16,86 USD / tháng** (~202,32 USD/năm) | Lưu ChromaDB cục bộ trên EBS thay Managed Vector DB + dùng Groq 4-Key Pool Free Tier. |
| Production Multi-AZ (10.000 MAU) | `2 × t3.small` Multi-AZ, EFS `/uploads`, RDS Multi-AZ, ALB, `2 × NAT GW`, WAF, Secrets Manager | **~220,95 – 233,45 USD / tháng** | Chỉ ~0,0088 – 0,0093 USD/phiên tư vấn, không cần thuê máy chủ GPU riêng. |
