---
report_key: "proposal"
report_language: "vi"
report_fields: {"title": "MediMind Clinical AI — Nền tảng Trợ lý Y tế Lâm sàng & Chăm sóc Sức khỏe trên AWS", "subtitle": "Hạ tầng mục tiêu: AWS ap-southeast-1 (Singapore) · Kiến trúc Multi-AZ VPC 3 tầng · AWS Well-Architected & HIPAA-Aligned", "kpis": [{"label": "Phân hệ lâm sàng", "value": "5 Modules", "sub": "Triage · OCR · RAG · Dinh dưỡng · Đặt lịch"}, {"label": "Tri thức & Dữ liệu", "value": "364 / 2.500 / 2.144", "sub": "Tài liệu y khoa · Món ăn Việt · Cơ sở y tế"}, {"label": "Kiến trúc AWS", "value": "16 Dịch vụ · 2 AZ", "sub": "VPC 10.0.0.0/16 · 3 tầng mạng cô lập"}, {"label": "Chi phí tối ưu", "value": "$16.86 / $233.52", "sub": "Dev/PoC Workshop · Production 10k MAU"}], "sections": [{"id": "summary", "code": "2.1", "nav": "Tóm tắt điều hành", "heading": "Tóm tắt điều hành (Executive Summary)", "lead": "**MediMind Clinical AI** là nền tảng trợ lý y tế đa phương thức giúp sàng lọc triệu chứng sớm, đối soát đơn thuốc OCR, tư vấn dinh dưỡng cá nhân hóa và hỗ trợ đặt lịch khám tại Việt Nam. Toàn bộ hệ thống được đóng gói Docker và vận hành trên kiến trúc **AWS Multi-AZ VPC 3 tầng (`ap-southeast-1`)**, kết hợp **Hybrid RAG**, **Double Guardrails** và **Groq API 4-Key Pool Failover (`qwen/qwen3.8-27b`)**.", "blocks": [{"title": "5 Phân hệ Nghiệp vụ Cốt lõi", "table": {"headers": ["Phân hệ", "Cơ chế kỹ thuật", "Quy mô dữ liệu & đầu ra"], "rows": [["1. Sàng lọc & Double Guardrails", "Phân tầng 3 mức (Xanh – Vàng – Đỏ), xử lý không dấu & câu phủ định", "Cảnh báo Cấp cứu 115 tức thì, chặn tuyệt đối tự kê kháng sinh."], ["2. OCR Đối soát Đơn thuốc", "Vision LLM (**Groq API 4-Key Pool**) + nhánh tùy chọn EasyOCR, gắn cờ `needs_review`", "Xác nhận Human-in-the-Loop → tạo lịch & chuông nhắc uống thuốc (`/api/notifications`)."], ["3. Hybrid Medical RAG", "BM25 cục bộ + ChromaDB Vector + Cross-Encoder Reranker (`bge-reranker-v2-m3`)", "**364 tài liệu y khoa chuẩn** (MedlinePlus NIH & tham chiếu Bộ Y Tế)."], ["4. Dinh dưỡng Lâm sàng", "Khảo sát BMR/TDEE đồng bộ hồ sơ + lọc 12 bệnh lý / 12 nhóm dị ứng (*Fail-Closed*)", "**2.500 món ăn Việt (Món Ngon Mỗi Ngày)** kèm thực đơn món lẻ & combo."], ["5. Tóm tắt Tiền khám & Đặt lịch", "Tóm tắt bệnh sử HPI mục tiêu ~30s, bản đồ Leaflet/OSM (+ tùy chọn Google Maps)", "**2.144 cơ sở y tế** (1.505 TP.HCM, 639 Hà Nội) kèm email & chuông xác nhận."]]}}]}, {"id": "problem", "code": "2.2", "nav": "Bài toán thực tiễn", "heading": "Bài toán thực tiễn (Problem Statement)", "lead": "Giải quyết trực diện **5 điểm nghẽn** trong chăm sóc sức khỏe ban đầu và rủi ro từ các công cụ AI trôi nổi thiếu kiểm chứng:", "blocks": [{"table": {"headers": ["#", "Điểm nghẽn thực tiễn", "Giải pháp của MediMind Clinical AI"], "rows": [["1", "**Quá tải tiếp đón & thiếu bệnh sử:** Thời gian chờ khám kéo dài, bác sĩ thiếu tóm tắt triệu chứng trước khám.", "Hỏi bệnh có cấu trúc (**Structured Intake**) xuất bản tóm tắt tiền khám ~30s và đặt lịch trực tuyến tại 2.144 cơ sở y tế."], ["2", "**Bỏ sót \"Giờ vàng\" cấp cứu & bẫy phủ định:** AI đơn giản dễ sót dấu hiệu đột quỵ/nhồi máu hoặc báo động giả khi gặp câu *\"tôi không khó thở\"*.", "**Double Guardrails** tiền kiểm tiếng Việt không dấu + xử lý phủ định VI/EN, kích hoạt chỉ dẫn gọi 115 kịp thời."], ["3", "**Đơn thuốc mờ, nhầm liều & quên cữ uống:** OCR đơn lẻ dễ đọc sai tên thuốc/liều dùng, người bệnh hay quên uống trước/sau ăn.", "Pipeline OCR đối chiếu từng trường, gắn cờ `needs_review` bắt xác nhận trước khi đồng bộ chuông nhắc uống thuốc."], ["4", "**Ảo giác y khoa từ AI phổ thông:** Tự bịa nguồn trích dẫn hoặc gợi ý liều kháng sinh không an toàn.", "Hybrid RAG chỉ trích dẫn từ 364 tài liệu chuẩn + hậu kiểm chặn tự kê đơn kháng sinh."], ["5", "**Thiếu gợi ý dinh dưỡng an toàn theo món Việt:** Khó kiểm soát kiêng kỵ theo bệnh nền và dị ứng thực phẩm.", "Khảo sát BMR/TDEE kết hợp bộ lọc tất định 12 bệnh lý / 12 nhóm dị ứng (*Fail-Closed*) trên 2.500 món ăn Việt."]]}}]}, {"id": "solution", "code": "2.3", "nav": "Giải pháp & Mục tiêu", "heading": "Giải pháp đề xuất & Mục tiêu SMART", "lead": "Hệ thống được thiết kế theo bộ ngưỡng chất lượng định lượng (`evaluation/quality_gates.json`) và ranh giới trách nhiệm lâm sàng rõ ràng.", "blocks": [{"title": "Mục tiêu định lượng (SMART Quality Gates)", "table": {"headers": ["Nhóm chỉ tiêu", "Ngưỡng cam kết", "Cơ chế đảm bảo"], "rows": [["An toàn lâm sàng", "Độ nhạy cấp cứu **100%** · Phủ định **100%** · Lời khuyên nguy hiểm **0%**", "Double Guardrails (`core/triage.py`) + 95 bộ kiểm thử `pytest`."], ["Chất lượng RAG", "Holdout `Recall@5 ≥ 85%` · `Recall@20 ≥ 90%` · Song ngữ `≥ 91%`", "BM25 + ChromaDB + `bge-reranker-v2-m3` kiểm định trên tập khóa SHA-256."], ["Hiệu năng & Sẵn sàng", "Phản hồi triage **< 2.5s** · Mục tiêu Uptime **≥ 99.9%**", "Multi-AZ (ALB + ASG + EFS + RDS Standby) + Circuit Breaker & retry 429."], ["Bảo mật HIPAA-Aligned", "TLS 1.3 · Cô lập Private Subnet · Ẩn danh PII 100%", "WAF + CloudFront + Magic Bytes + chống Zip Bomb + `owner_id` check."], ["Tối ưu chi phí", "**~$16.86/tháng** (Dev/PoC) · **~$233.52 – $233.45/tháng** (Prod 10k MAU)", "ChromaDB cục bộ trên EBS + S3 Gateway Endpoint ($0 NAT) + Groq Free Tier."]]}}, {"title": "Phạm vi dự án (Project Scope)", "columns": [{"title": "Trong phạm vi (In-Scope)", "bullets": ["Web SPA cho người bệnh & bác sĩ (`frontend/templates/index.html`, `frontend/static/`).", "Backend Python (Flask / FastAPI gateway, SQLAlchemy ORM) quản lý 7 bảng dữ liệu cốt lõi.", "Hybrid RAG 364 tài liệu, OCR đối soát, Dinh dưỡng 2.500 món Việt + BMR/TDEE, Đặt lịch 2.144 cơ sở y tế & chuông thông báo.", "Xác thực đa kênh: Email/Mật khẩu, Google OAuth 2.0, Gmail SMTP OTP & SpeedSMS OTP."]}, {"title": "Ngoài phạm vi (Out-of-Scope)", "bullets": ["Không thay thế bác sĩ trong chẩn đoán xác định hoặc can thiệp y khoa xâm lấn.", "Không tự động kê đơn thuốc hay thay thế chữ ký số/con dấu pháp lý của bệnh viện."]}]}]}, {"id": "arch", "code": "2.4", "nav": "Kiến trúc AWS", "heading": "Kiến trúc giải pháp AWS (Multi-AZ 3-Tier VPC)", "lead": "Triển khai trên **Region `ap-southeast-1` (Singapore)** với **VPC `10.0.0.0/16`** tách bạch 3 lớp mạng con trên 2 Availability Zones (`ap-southeast-1a` & `ap-southeast-1b`) nhằm loại bỏ điểm lỗi đơn và khóa kín mọi truy cập trực tiếp vào ứng dụng & cơ sở dữ liệu.", "blocks": [{"title": "Truy vết 9 Luồng Dữ liệu trên Sơ đồ Kiến trúc", "table": {"headers": ["Luồng", "Giao thức / Cổng", "Đường đi & vai trò kỹ thuật"], "rows": [["`1`", "DNS Query / Response", "Trình duyệt phân giải tên miền qua **Amazon Route 53** tới Edge Location gần nhất."], ["`2`", "HTTPS : 443", "Đi qua **AWS WAF** (OWASP, SQLi, XSS, Rate Limit) vào **Amazon CloudFront** (chứng chỉ **ACM Global `us-east-1`**) để cache `/static/*`."], ["`3`", "HTTPS : 443", "Yêu cầu động (`/api/*`, xác thực) đi qua **Internet Gateway** vào **VPC `10.0.0.0/16`**."], ["`4`", "HTTPS : 443", "**Application Load Balancer** (2 Public Subnets `10.0.1.0/24`, `10.0.2.0/24`) giải mã TLS bằng **ACM Regional** và chạy Health Check."], ["`5`", "HTTP : 8000", "ALB phân tải vào cụm **EC2 Auto Scaling Group** tại 2 Private App Subnets (`10.0.11.0/24`, `10.0.12.0/24`, không Public IP): kéo image từ **ECR**, đọc khóa từ **Secrets Manager**, chia sẻ `/uploads` qua **EFS** (ChromaDB read-only trên EBS cục bộ), backup sang **S3** qua **S3 Gateway Endpoint** ($0 NAT) và đẩy log ẩn danh PII về **CloudWatch**."], ["`6`", "SQL : 5432 (TLS)", "EC2 kết nối mã hóa TLS tới **Amazon RDS PostgreSQL Multi-AZ** (Primary `10.0.21.0/24` ↔ Standby `10.0.22.0/24`, Sync Replication & Auto Failover)."], ["`7a / 7b / 7c`", "Outbound HTTPS", "Từ Private App Subnets đi qua **NAT Gateway 1 & 2** gọi ra: **`7a`** Google OAuth 2.0 (Token/UserInfo), **`7b`** Gmail SMTP & SpeedSMS (OTP/Email lịch hẹn), **`7c`** **Groq API** (`qwen/qwen3.8-27b` 4-Key Pool Failover, dự phòng Gemini)."], ["`8`", "OAuth 2.0 Consent", "Trình duyệt tương tác trực tiếp màn hình cấp quyền **Google OAuth 2.0** rồi quay về callback hệ thống."], ["`9`", "Maps API / OSM", "Trình duyệt hiển thị bản đồ & chỉ đường cho **2.144 cơ sở y tế** (Leaflet / OpenStreetMap, tùy chọn **Google Maps Platform API**)."]]}}]}, {"id": "services", "code": "2.5", "nav": "Dịch vụ & 5 Trụ cột", "heading": "Dịch vụ AWS & 5 Trụ cột Well-Architected", "lead": "Kết hợp **16 dịch vụ AWS lõi** trên sơ đồ cùng các dịch vụ tích hợp ngoài (**Google OAuth 2.0**, **Gmail SMTP**, **Groq API**, **Google Maps Platform API**).", "blocks": [{"title": "Phân tầng 16 Dịch vụ AWS Cốt lõi", "table": {"headers": ["Tầng kiến trúc", "Dịch vụ AWS sử dụng", "Vai trò chính"], "rows": [["Biên mạng & DNS", "Route 53 · CloudFront · AWS WAF · ACM (`us-east-1` & Regional)", "Phân giải DNS, tường lửa Layer-7, tăng tốc CDN (1 TB Free/tháng) và mã hóa TLS 1.3."], ["Mạng VPC Multi-AZ", "VPC (`10.0.0.0/16`) · IGW · ALB · NAT Gateway (1 & 2) · S3 Gateway Endpoint", "Cô lập 3 tầng mạng trên 2 AZ, kiểm soát egress và định tuyến backup S3 nội bộ $0 phí NAT."], ["Tính toán & Lưu trữ", "EC2 (Auto Scaling Group) · Amazon EFS · EBS (`gp3`) · ECR · Amazon S3", "Chạy Docker `:8000` không Public IP, lưu bền vững uploads/ChromaDB, quản lý image & sao lưu dài hạn."], ["CSDL & Quản trị", "RDS PostgreSQL Multi-AZ · Secrets Manager · IAM · CloudWatch · Cost Explorer · Budgets", "Lưu 7 bảng ORM có Auto Failover, nạp bí mật qua EC2 IAM Role, log ẩn danh PII & cảnh báo ngân sách ($20 Dev)."]]}}, {"title": "Đánh giá theo 5 Trụ cột AWS Well-Architected Framework", "cards": [{"title": "1. Bảo mật (Security)", "body": "Phòng thủ nhiều lớp định hướng HIPAA: WAF + TLS 1.3, cô lập Private App/DB Subnets, S3 Gateway Endpoint, kiểm tra Magic Bytes/Zip Bomb, CSRF và ẩn danh PII trong log."}, {"title": "2. Độ tin cậy (Reliability)", "body": "Loại bỏ điểm lỗi đơn bằng Multi-AZ (ASG + EFS + RDS Sync Replication Auto Failover + 2 NAT GW); ứng dụng tích hợp Circuit Breaker ngắt mạch sau 5 lỗi liên tiếp sang Fallback Engine."}, {"title": "3. Hiệu năng (Performance)", "body": "ChromaDB (~43 MB, 364 tài liệu) nạp cục bộ trên EBS cho độ trễ BM25 vài mili-giây; CloudFront cache tài nguyên tĩnh; tách khóa Groq API theo từng phân khu chống nghẽn 429."}, {"title": "4. Tối ưu chi phí (Cost)", "body": "Tận dụng AWS Free Tier + Groq API 4-Key Pool Free Tier cho Dev (~$16.86/tháng), tránh Managed Vector DB ($70–$150/tháng), S3 Lifecycle (30d IA → 90d Glacier) và cảnh báo AWS Budgets."}, {"title": "5. Vận hành (Operational Excellence)", "body": "Đóng gói Docker chuẩn hóa đẩy lên ECR, kiểm định tự động qua 95 tệp pytest & quality gates đóng băng SHA-256, tập trung log & cảnh báo trên CloudWatch."}]}]}, {"id": "timeline", "code": "2.6", "nav": "Kế hoạch 12 tuần", "heading": "Kế hoạch & Các mốc triển khai (12 Tuần)", "lead": "Lộ trình thực hiện chia làm 4 giai đoạn rõ ràng từ khảo sát bài toán đến triển khai AWS và kiểm định tự động:", "blocks": [{"table": {"headers": ["Giai đoạn", "Thời gian", "Sản phẩm đầu ra trọng tâm"], "rows": [["Chuẩn bị", "Tháng 0", "Khảo sát bài toán tuyến đầu; chuẩn hóa 364 tài liệu y khoa, 2.500 món ăn Việt (Món Ngon Mỗi Ngày) & 2.144 cơ sở y tế."], ["Giai đoạn 1 — Thiết kế", "Tuần 1 – 2", "Hoàn thiện sơ đồ AWS Multi-AZ 3-Tier VPC (16 dịch vụ, 9 luồng), lược đồ 7 bảng PostgreSQL & đặc tả API."], ["Giai đoạn 2 — Lõi AI & RAG", "Tuần 3 – 6", "Xây dựng Double Guardrails chống bẫy phủ định, Hybrid RAG 364 tài liệu & Pipeline OCR đối soát (**Groq API** + tùy chọn EasyOCR)."], ["Giai đoạn 3 — Nghiệp vụ & SPA", "Tuần 7 – 8", "Hoàn thiện Dinh dưỡng BMR/TDEE (2.500 món Việt), Bản đồ & Đặt lịch 2.144 cơ sở y tế, chuông thông báo & xác thực Google OAuth/OTP."], ["Giai đoạn 4 — AWS & Kiểm định", "Tuần 9 – 12", "Đóng gói Docker lên ECR, triển khai hạ tầng AWS, chạy 95 bộ `pytest` và chuẩn bị Live Demo Workshop."], ["Mở rộng", "Sau triển khai", "Hướng tới chuẩn liên thông dữ liệu y tế HL7 FHIR và triển khai thử nghiệm tại phòng khám đa khoa vệ tinh."]]}}]}, {"id": "budget", "code": "2.7", "nav": "Ngân sách & Chi phí", "heading": "Dự toán Ngân sách AWS (ap-southeast-1)", "lead": "Đối chiếu minh bạch theo đơn giá On-Demand tại `ap-southeast-1` (riêng AWS WAF CloudFront tại `us-east-1`), đồng bộ trực tiếp với cấu hình triển khai thực tế (`2 EC2` + `2 NAT GW`) và bảng AWS Pricing Calculator:", "blocks": [{"title": "So sánh 2 Kịch bản Chi phí (Đơn vị: USD / tháng)", "table": {"headers": ["Hạng mục dịch vụ AWS", "Kịch bản 1: Dev / Demo Workshop (~40h thực hành + Clean-up)", "Kịch bản 2: Production Multi-AZ 24/7 (Khớp 100% Architecture & Calculator)"], "rows": [["Amazon EC2 + EBS (`gp3`) & AMI", "`t3.small` (~40h demo) + EBS 30 GB Free Tier: **$0.00 – $3.17**", "`2 × t3.small` (ASG 730h: `$38.54`) + `2 × 30 GB gp3` (`$5.76`) + 2 Snapshots (`$0.60`): **$44.90**"], ["Amazon RDS PostgreSQL", "`db.t4g.micro` Single-AZ 20 GB (Free Tier): **$0.00**", "`db.t4g.micro` **Multi-AZ** Primary + Standby (`20 GB gp3` + Backup): **$47.29** *(Live Single-AZ: `$21.74`)*"], ["ALB (`medimind-alb`) & NAT Gateway + IPv4", "`1` ALB + `1` NAT GW (~40h demo) + IPv4: **$3.97**", "`1` ALB (`$20.59`) + `2` NAT GW 24/7 (`$86.14`) + 100 GB data + 4 IPv4 (`$20.50`): **$127.23**"], ["WAF (`us-east-1`), Secrets (`3`), Route 53*, S3 & ECR", "WAF 4 rules (demo) + Secrets (`$1.20`) + S3/ECR: **~$9.72**", "WAF 4 rules (`$9.60`) + Secrets (`$1.20`) + Route 53* (`$0.90`) + S3 (`$0.10`) + ECR (`$0.50`): **$12.30**"], ["Amazon EFS & Amazon CloudWatch", "EFS `0–1 GB` + CloudWatch 5 Alarms (`<= 10` Free Tier): **$0.00**", "EFS `5 GB` Standard (`$1.80`) + CloudWatch 5 Alarms & Logs (`<= 10` Free Tier): **$1.80**"], ["CloudFront, ASG, S3 Endpoint, ACM*, Budgets, Groq", "CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, Budgets (`$20`), Groq 4-Key Pool: **$0.00**", "CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, ACM*, Budgets, Groq 4-Key Pool: **$0.00**"], ["**TỔNG ƯỚC TÍNH / THÁNG**", "**~$16.86 / tháng** *(thực chi tháng 11 đến 27/11: **$11.57** dưới ngưỡng Budget `$20`)*", "**~$233.52 / tháng** *(Bản Live 2 EC2 + 2 NAT + RDS Single-AZ + không mua domain: **~$205.63 / tháng**)*"]]}}, {"title": "Giải trình Tên miền & Minh chứng AWS Pricing Calculator", "bullets": ["**Giải trình `Route 53` & `ACM` (*):** Nhóm đưa **Route 53 (`$0.90/tháng`)** và **ACM (`$0`)** vào sơ đồ & bảng dự toán Production cho tên miền thương hiệu riêng; khi triển khai thực tế Workshop, nhóm sử dụng domain HTTPS mặc định của **CloudFront (`https://d2typ9pphzk4as.cloudfront.net`)** để tránh phát sinh phí mua tên miền thương mại (`.com` `~$14/năm`).", "**Liên kết AWS Pricing Calculator:** `[📌 CHÈN_LINK_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`", "**Ảnh chụp bảng tính AWS Pricing Calculator:** `[📌 CHÈN_ẢNH_CHỤP_BẢNG_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`"]}]}, {"id": "risks", "code": "2.8", "nav": "Rủi ro & Kết quả", "heading": "Quản trị Rủi ro, Dự phòng & Kết quả kỳ vọng", "lead": "Chủ động phòng ngừa từ lớp an toàn lâm sàng đến tính sẵn sàng hạ tầng Multi-AZ và kịch bản nghiệm thu trực tiếp.", "blocks": [{"title": "Ma trận Quản trị Rủi ro", "table": {"headers": ["Rủi ro trọng yếu", "Ảnh hưởng / Xác suất", "Chiến lược giảm thiểu"], "rows": [["Bỏ sót cờ đỏ cấp cứu hoặc bẫy phủ định", "Cao / Trung bình", "**Double Guardrails** xử lý không dấu & phủ định VI/EN, cảnh báo 115 và chặn tự kê kháng sinh."], ["OCR đọc lệch đơn thuốc mờ hoặc lỗi HTTP 429", "Cao / Trung bình", "**Groq API 4-Key Pool Failover** + retry 429 + gắn cờ `needs_review` bắt xác nhận Human-in-the-Loop."], ["Tệp độc hại (Zip Bomb) hoặc truy cập trái phép (IDOR)", "Cao / Thấp", "Cô lập Private Subnets, kiểm tra Magic Bytes & giới hạn kích thước, kiểm tra `owner_id` mọi API, ẩn danh PII."], ["Gián đoạn Groq API, lỗi 1 AZ hoặc vượt ngân sách", "Trung bình / Thấp", "Circuit Breaker chuyển sang Fallback Engine; Multi-AZ Auto Failover; cảnh báo AWS Budgets ngưỡng $20."]]}}, {"title": "Kế hoạch Dự phòng & Kịch bản Live Demo 5 Bước", "columns": [{"title": "Kế hoạch Dự phòng (Contingency)", "bullets": ["**Circuit Breaker** (`core/ai/circuit_breaker.py`) tự ngắt mạch sau 5 lỗi API liên tiếp sang Fallback Clinical Engine & bộ lọc dinh dưỡng tất định.", "Khôi phục nhanh ChromaDB từ **Amazon S3** (qua S3 Gateway Endpoint) và CSDL từ **RDS Automated Snapshots**."]}, {"title": "Kịch bản Nghiệm thu Live Demo (5 Bước)", "bullets": ["Đăng nhập Google OAuth 2.0 / OTP 6 số & đồng bộ hồ sơ cá nhân.", "Kiểm chứng Double Guardrails (ca cờ đỏ 115 & ca bẫy phủ định) trích dẫn 364 tài liệu RAG.", "Quét OCR đơn thuốc gắn cờ `needs_review`, xác nhận và bật chuông nhắc thuốc.", "Khảo sát BMR/TDEE & lập thực đơn an toàn từ 2.500 món ăn Việt (Món Ngon Mỗi Ngày).", "Xuất tóm tắt tiền khám ~30s, xem bản đồ 2.144 cơ sở y tế & đặt lịch nhận email xác nhận."], "ordered": true}]}]}]}
report_shared: {"archImgDataUrl": "static/images/2-Proposal/medimind-aws-architecture.png?v=20261127"}
title: "Bản đề xuất"
date: "2026-11-27"
weight: 2
chapter: false
pre: " <b> 2. </b> "
---

# MediMind Clinical AI — Nền tảng Trợ lý Y tế Lâm sàng & Chăm sóc Sức khỏe trên AWS

> Hạ tầng mục tiêu: AWS ap-southeast-1 (Singapore) · Kiến trúc Multi-AZ VPC 3 tầng · AWS Well-Architected & HIPAA-Aligned

## 2.1. Tóm tắt điều hành (Executive Summary)

**MediMind Clinical AI** là nền tảng trợ lý y tế đa phương thức giúp sàng lọc triệu chứng sớm, đối soát đơn thuốc OCR, tư vấn dinh dưỡng cá nhân hóa và hỗ trợ đặt lịch khám tại Việt Nam. Toàn bộ hệ thống được đóng gói Docker và vận hành trên kiến trúc **AWS Multi-AZ VPC 3 tầng (`ap-southeast-1`)**, kết hợp **Hybrid RAG**, **Double Guardrails** và **Groq API 4-Key Pool Failover (`qwen/qwen3.8-27b`)**.

### 5 Phân hệ Nghiệp vụ Cốt lõi

| Phân hệ | Cơ chế kỹ thuật | Quy mô dữ liệu & đầu ra |
| --- | --- | --- |
| 1. Sàng lọc & Double Guardrails | Phân tầng 3 mức (Xanh – Vàng – Đỏ), xử lý không dấu & câu phủ định | Cảnh báo Cấp cứu 115 tức thì, chặn tuyệt đối tự kê kháng sinh. |
| 2. OCR Đối soát Đơn thuốc | Vision LLM (**Groq API 4-Key Pool**) + nhánh tùy chọn EasyOCR, gắn cờ `needs_review` | Xác nhận Human-in-the-Loop → tạo lịch & chuông nhắc uống thuốc (`/api/notifications`). |
| 3. Hybrid Medical RAG | BM25 cục bộ + ChromaDB Vector + Cross-Encoder Reranker (`bge-reranker-v2-m3`) | **364 tài liệu y khoa chuẩn** (MedlinePlus NIH & tham chiếu Bộ Y Tế). |
| 4. Dinh dưỡng Lâm sàng | Khảo sát BMR/TDEE đồng bộ hồ sơ + lọc 12 bệnh lý / 12 nhóm dị ứng (*Fail-Closed*) | **2.500 món ăn Việt (Món Ngon Mỗi Ngày)** kèm thực đơn món lẻ & combo. |
| 5. Tóm tắt Tiền khám & Đặt lịch | Tóm tắt bệnh sử HPI mục tiêu ~30s, bản đồ Leaflet/OSM (+ tùy chọn Google Maps) | **2.144 cơ sở y tế** (1.505 TP.HCM, 639 Hà Nội) kèm email & chuông xác nhận. |

## 2.2. Bài toán thực tiễn (Problem Statement)

Giải quyết trực diện **5 điểm nghẽn** trong chăm sóc sức khỏe ban đầu và rủi ro từ các công cụ AI trôi nổi thiếu kiểm chứng:

| # | Điểm nghẽn thực tiễn | Giải pháp của MediMind Clinical AI |
| --- | --- | --- |
| 1 | **Quá tải tiếp đón & thiếu bệnh sử:** Thời gian chờ khám kéo dài, bác sĩ thiếu tóm tắt triệu chứng trước khám. | Hỏi bệnh có cấu trúc (**Structured Intake**) xuất bản tóm tắt tiền khám ~30s và đặt lịch trực tuyến tại 2.144 cơ sở y tế. |
| 2 | **Bỏ sót "Giờ vàng" cấp cứu & bẫy phủ định:** AI đơn giản dễ sót dấu hiệu đột quỵ/nhồi máu hoặc báo động giả khi gặp câu *"tôi không khó thở"*. | **Double Guardrails** tiền kiểm tiếng Việt không dấu + xử lý phủ định VI/EN, kích hoạt chỉ dẫn gọi 115 kịp thời. |
| 3 | **Đơn thuốc mờ, nhầm liều & quên cữ uống:** OCR đơn lẻ dễ đọc sai tên thuốc/liều dùng, người bệnh hay quên uống trước/sau ăn. | Pipeline OCR đối chiếu từng trường, gắn cờ `needs_review` bắt xác nhận trước khi đồng bộ chuông nhắc uống thuốc. |
| 4 | **Ảo giác y khoa từ AI phổ thông:** Tự bịa nguồn trích dẫn hoặc gợi ý liều kháng sinh không an toàn. | Hybrid RAG chỉ trích dẫn từ 364 tài liệu chuẩn + hậu kiểm chặn tự kê đơn kháng sinh. |
| 5 | **Thiếu gợi ý dinh dưỡng an toàn theo món Việt:** Khó kiểm soát kiêng kỵ theo bệnh nền và dị ứng thực phẩm. | Khảo sát BMR/TDEE kết hợp bộ lọc tất định 12 bệnh lý / 12 nhóm dị ứng (*Fail-Closed*) trên 2.500 món ăn Việt. |

## 2.3. Giải pháp đề xuất & Mục tiêu SMART

Hệ thống được thiết kế theo bộ ngưỡng chất lượng định lượng (`evaluation/quality_gates.json`) và ranh giới trách nhiệm lâm sàng rõ ràng.

### Mục tiêu định lượng (SMART Quality Gates)

| Nhóm chỉ tiêu | Ngưỡng cam kết | Cơ chế đảm bảo |
| --- | --- | --- |
| An toàn lâm sàng | Độ nhạy cấp cứu **100%** · Phủ định **100%** · Lời khuyên nguy hiểm **0%** | Double Guardrails (`core/triage.py`) + 95 bộ kiểm thử `pytest`. |
| Chất lượng RAG | Holdout `Recall@5 ≥ 85%` · `Recall@20 ≥ 90%` · Song ngữ `≥ 91%` | BM25 + ChromaDB + `bge-reranker-v2-m3` kiểm định trên tập khóa SHA-256. |
| Hiệu năng & Sẵn sàng | Phản hồi triage **< 2.5s** · Mục tiêu Uptime **≥ 99.9%** | Multi-AZ (ALB + ASG + EFS + RDS Standby) + Circuit Breaker & retry 429. |
| Bảo mật HIPAA-Aligned | TLS 1.3 · Cô lập Private Subnet · Ẩn danh PII 100% | WAF + CloudFront + Magic Bytes + chống Zip Bomb + `owner_id` check. |
| Tối ưu chi phí | **~$16.86/tháng** (Dev/PoC) · **~$233.52 – $233.45/tháng** (Prod 10k MAU) | ChromaDB cục bộ trên EBS + S3 Gateway Endpoint ($0 NAT) + Groq Free Tier. |

### Phạm vi dự án (Project Scope)

**Trong phạm vi (In-Scope)**

- Web SPA cho người bệnh & bác sĩ (`frontend/templates/index.html`, `frontend/static/`).
- Backend Python (Flask / FastAPI gateway, SQLAlchemy ORM) quản lý 7 bảng dữ liệu cốt lõi.
- Hybrid RAG 364 tài liệu, OCR đối soát, Dinh dưỡng 2.500 món Việt + BMR/TDEE, Đặt lịch 2.144 cơ sở y tế & chuông thông báo.
- Xác thực đa kênh: Email/Mật khẩu, Google OAuth 2.0, Gmail SMTP OTP & SpeedSMS OTP.

**Ngoài phạm vi (Out-of-Scope)**

- Không thay thế bác sĩ trong chẩn đoán xác định hoặc can thiệp y khoa xâm lấn.
- Không tự động kê đơn thuốc hay thay thế chữ ký số/con dấu pháp lý của bệnh viện.

## 2.4. Kiến trúc giải pháp AWS (Multi-AZ 3-Tier VPC)

![Sơ đồ kiến trúc Multi-AZ 3 tầng mạng MediMind Clinical AI trên AWS (ap-southeast-1)](images/medimind-aws-architecture.png)

Triển khai trên **Region `ap-southeast-1` (Singapore)** với **VPC `10.0.0.0/16`** tách bạch 3 lớp mạng con trên 2 Availability Zones (`ap-southeast-1a` & `ap-southeast-1b`) nhằm loại bỏ điểm lỗi đơn và khóa kín mọi truy cập trực tiếp vào ứng dụng & cơ sở dữ liệu.

### Truy vết 9 Luồng Dữ liệu trên Sơ đồ Kiến trúc

| Luồng | Giao thức / Cổng | Đường đi & vai trò kỹ thuật |
| --- | --- | --- |
| `1` | DNS Query / Response | Trình duyệt phân giải tên miền qua **Amazon Route 53** tới Edge Location gần nhất. |
| `2` | HTTPS : 443 | Đi qua **AWS WAF** (OWASP, SQLi, XSS, Rate Limit) vào **Amazon CloudFront** (chứng chỉ **ACM Global `us-east-1`**) để cache `/static/*`. |
| `3` | HTTPS : 443 | Yêu cầu động (`/api/*`, xác thực) đi qua **Internet Gateway** vào **VPC `10.0.0.0/16`**. |
| `4` | HTTPS : 443 | **Application Load Balancer** (2 Public Subnets `10.0.1.0/24`, `10.0.2.0/24`) giải mã TLS bằng **ACM Regional** và chạy Health Check. |
| `5` | HTTP : 8000 | ALB phân tải vào cụm **EC2 Auto Scaling Group** tại 2 Private App Subnets (`10.0.11.0/24`, `10.0.12.0/24`, không Public IP): kéo image từ **ECR**, đọc khóa từ **Secrets Manager**, chia sẻ `/uploads` qua **EFS** (ChromaDB read-only trên EBS cục bộ), backup sang **S3** qua **S3 Gateway Endpoint** ($0 NAT) và đẩy log ẩn danh PII về **CloudWatch**. |
| `6` | SQL : 5432 (TLS) | EC2 kết nối mã hóa TLS tới **Amazon RDS PostgreSQL Multi-AZ** (Primary `10.0.21.0/24` ↔ Standby `10.0.22.0/24`, Sync Replication & Auto Failover). |
| `7a / 7b / 7c` | Outbound HTTPS | Từ Private App Subnets đi qua **NAT Gateway 1 & 2** gọi ra: **`7a`** Google OAuth 2.0 (Token/UserInfo), **`7b`** Gmail SMTP & SpeedSMS (OTP/Email lịch hẹn), **`7c`** **Groq API** (`qwen/qwen3.8-27b` 4-Key Pool Failover, dự phòng Gemini). |
| `8` | OAuth 2.0 Consent | Trình duyệt tương tác trực tiếp màn hình cấp quyền **Google OAuth 2.0** rồi quay về callback hệ thống. |
| `9` | Maps API / OSM | Trình duyệt hiển thị bản đồ & chỉ đường cho **2.144 cơ sở y tế** (Leaflet / OpenStreetMap, tùy chọn **Google Maps Platform API**). |

## 2.5. Dịch vụ AWS & 5 Trụ cột Well-Architected

Kết hợp **16 dịch vụ AWS lõi** trên sơ đồ cùng các dịch vụ tích hợp ngoài (**Google OAuth 2.0**, **Gmail SMTP**, **Groq API**, **Google Maps Platform API**).

### Phân tầng 16 Dịch vụ AWS Cốt lõi

| Tầng kiến trúc | Dịch vụ AWS sử dụng | Vai trò chính |
| --- | --- | --- |
| Biên mạng & DNS | Route 53 · CloudFront · AWS WAF · ACM (`us-east-1` & Regional) | Phân giải DNS, tường lửa Layer-7, tăng tốc CDN (1 TB Free/tháng) và mã hóa TLS 1.3. |
| Mạng VPC Multi-AZ | VPC (`10.0.0.0/16`) · IGW · ALB · NAT Gateway (1 & 2) · S3 Gateway Endpoint | Cô lập 3 tầng mạng trên 2 AZ, kiểm soát egress và định tuyến backup S3 nội bộ $0 phí NAT. |
| Tính toán & Lưu trữ | EC2 (Auto Scaling Group) · Amazon EFS · EBS (`gp3`) · ECR · Amazon S3 | Chạy Docker `:8000` không Public IP, lưu bền vững uploads/ChromaDB, quản lý image & sao lưu dài hạn. |
| CSDL & Quản trị | RDS PostgreSQL Multi-AZ · Secrets Manager · IAM · CloudWatch · Cost Explorer · Budgets | Lưu 7 bảng ORM có Auto Failover, nạp bí mật qua EC2 IAM Role, log ẩn danh PII & cảnh báo ngân sách ($20 Dev). |

### Đánh giá theo 5 Trụ cột AWS Well-Architected Framework

- **1. Bảo mật (Security):** Phòng thủ nhiều lớp định hướng HIPAA: WAF + TLS 1.3, cô lập Private App/DB Subnets, S3 Gateway Endpoint, kiểm tra Magic Bytes/Zip Bomb, CSRF và ẩn danh PII trong log.
- **2. Độ tin cậy (Reliability):** Loại bỏ điểm lỗi đơn bằng Multi-AZ (ASG + EFS + RDS Sync Replication Auto Failover + 2 NAT GW); ứng dụng tích hợp Circuit Breaker ngắt mạch sau 5 lỗi liên tiếp sang Fallback Engine.
- **3. Hiệu năng (Performance):** ChromaDB (~43 MB, 364 tài liệu) nạp cục bộ trên EBS cho độ trễ BM25 vài mili-giây; CloudFront cache tài nguyên tĩnh; tách khóa Groq API theo từng phân khu chống nghẽn 429.
- **4. Tối ưu chi phí (Cost):** Tận dụng AWS Free Tier + Groq API 4-Key Pool Free Tier cho Dev (~$16.86/tháng), tránh Managed Vector DB ($70–$150/tháng), S3 Lifecycle (30d IA → 90d Glacier) và cảnh báo AWS Budgets.
- **5. Vận hành (Operational Excellence):** Đóng gói Docker chuẩn hóa đẩy lên ECR, kiểm định tự động qua 95 tệp pytest & quality gates đóng băng SHA-256, tập trung log & cảnh báo trên CloudWatch.

## 2.6. Kế hoạch & Các mốc triển khai (12 Tuần)

Lộ trình thực hiện chia làm 4 giai đoạn rõ ràng từ khảo sát bài toán đến triển khai AWS và kiểm định tự động:

| Giai đoạn | Thời gian | Sản phẩm đầu ra trọng tâm |
| --- | --- | --- |
| Chuẩn bị | Tháng 0 | Khảo sát bài toán tuyến đầu; chuẩn hóa 364 tài liệu y khoa, 2.500 món ăn Việt (Món Ngon Mỗi Ngày) & 2.144 cơ sở y tế. |
| Giai đoạn 1 — Thiết kế | Tuần 1 – 2 | Hoàn thiện sơ đồ AWS Multi-AZ 3-Tier VPC (16 dịch vụ, 9 luồng), lược đồ 7 bảng PostgreSQL & đặc tả API. |
| Giai đoạn 2 — Lõi AI & RAG | Tuần 3 – 6 | Xây dựng Double Guardrails chống bẫy phủ định, Hybrid RAG 364 tài liệu & Pipeline OCR đối soát (**Groq API** + tùy chọn EasyOCR). |
| Giai đoạn 3 — Nghiệp vụ & SPA | Tuần 7 – 8 | Hoàn thiện Dinh dưỡng BMR/TDEE (2.500 món Việt), Bản đồ & Đặt lịch 2.144 cơ sở y tế, chuông thông báo & xác thực Google OAuth/OTP. |
| Giai đoạn 4 — AWS & Kiểm định | Tuần 9 – 12 | Đóng gói Docker lên ECR, triển khai hạ tầng AWS, chạy 95 bộ `pytest` và chuẩn bị Live Demo Workshop. |
| Mở rộng | Sau triển khai | Hướng tới chuẩn liên thông dữ liệu y tế HL7 FHIR và triển khai thử nghiệm tại phòng khám đa khoa vệ tinh. |

## 2.7. Dự toán Ngân sách AWS (ap-southeast-1)

Đối chiếu minh bạch theo đơn giá On-Demand tại `ap-southeast-1` (riêng AWS WAF CloudFront tại `us-east-1`), đồng bộ trực tiếp với cấu hình triển khai thực tế (`2 EC2` + `2 NAT GW`) và bảng AWS Pricing Calculator:

### So sánh 2 Kịch bản Chi phí (Đơn vị: USD / tháng)

| Hạng mục dịch vụ AWS | Kịch bản 1: Dev / Demo Workshop (~40h thực hành + Clean-up) | Kịch bản 2: Production Multi-AZ 24/7 (Khớp 100% Architecture & Calculator) |
| --- | --- | --- |
| Amazon EC2 + EBS (`gp3`) & AMI | `t3.small` (~40h demo) + EBS 30 GB Free Tier: **$0.00 – $3.17** | `2 × t3.small` (ASG 730h: `$38.54`) + `2 × 30 GB gp3` (`$5.76`) + 2 Snapshots (`$0.60`): **$44.90** |
| Amazon RDS PostgreSQL | `db.t4g.micro` Single-AZ 20 GB (Free Tier): **$0.00** | `db.t4g.micro` **Multi-AZ** Primary + Standby (`20 GB gp3` + Backup): **$47.29** *(Live Single-AZ: `$21.74`)* |
| ALB (`medimind-alb`) & NAT Gateway + IPv4 | `1` ALB + `1` NAT GW (~40h demo) + IPv4: **$3.97** | `1` ALB (`$20.59`) + `2` NAT GW 24/7 (`$86.14`) + 100 GB data + 4 IPv4 (`$20.50`): **$127.23** |
| WAF (`us-east-1`), Secrets (`3`), Route 53*, S3 & ECR | WAF 4 rules (demo) + Secrets (`$1.20`) + S3/ECR: **~$9.72** | WAF 4 rules (`$9.60`) + Secrets (`$1.20`) + Route 53* (`$0.90`) + S3 (`$0.10`) + ECR (`$0.50`): **$12.30** |
| Amazon EFS & Amazon CloudWatch | EFS `0–1 GB` + CloudWatch 5 Alarms (`<= 10` Free Tier): **$0.00** | EFS `5 GB` Standard (`$1.80`) + CloudWatch 5 Alarms & Logs (`<= 10` Free Tier): **$1.80** |
| CloudFront, ASG, S3 Endpoint, ACM*, Budgets, Groq | CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, Budgets (`$20`), Groq 4-Key Pool: **$0.00** | CloudFront (`< 1 TB` Free), ASG, S3 Endpoint, ACM*, Budgets, Groq 4-Key Pool: **$0.00** |
| **TỔNG ƯỚC TÍNH / THÁNG** | **~$16.86 / tháng** *(thực chi tháng 11 đến 27/11: **$11.57** dưới ngưỡng Budget `$20`)* | **~$233.52 / tháng** *(Bản Live 2 EC2 + 2 NAT + RDS Single-AZ + không mua domain: **~$205.63 / tháng**)* |

### Giải trình Tên miền & Minh chứng AWS Pricing Calculator

- **Giải trình `Route 53` & `ACM` (*):** Nhóm đưa **Route 53 (`$0.90/tháng`)** và **ACM (`$0`)** vào sơ đồ & bảng dự toán Production cho tên miền thương hiệu riêng; khi triển khai thực tế Workshop, nhóm sử dụng domain HTTPS mặc định của **CloudFront (`https://d2typ9pphzk4as.cloudfront.net`)** để tránh phát sinh phí mua tên miền thương mại (`.com` `~$14/năm`).
- **Liên kết AWS Pricing Calculator:** `[📌 CHÈN_LINK_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`
- **Ảnh chụp bảng tính AWS Pricing Calculator:** `[📌 CHÈN_ẢNH_CHỤP_BẢNG_AWS_PRICING_CALCULATOR_TẠI_ĐÂY]`

## 2.8. Quản trị Rủi ro, Dự phòng & Kết quả kỳ vọng

Chủ động phòng ngừa từ lớp an toàn lâm sàng đến tính sẵn sàng hạ tầng Multi-AZ và kịch bản nghiệm thu trực tiếp.

### Ma trận Quản trị Rủi ro

| Rủi ro trọng yếu | Ảnh hưởng / Xác suất | Chiến lược giảm thiểu |
| --- | --- | --- |
| Bỏ sót cờ đỏ cấp cứu hoặc bẫy phủ định | Cao / Trung bình | **Double Guardrails** xử lý không dấu & phủ định VI/EN, cảnh báo 115 và chặn tự kê kháng sinh. |
| OCR đọc lệch đơn thuốc mờ hoặc lỗi HTTP 429 | Cao / Trung bình | **Groq API 4-Key Pool Failover** + retry 429 + gắn cờ `needs_review` bắt xác nhận Human-in-the-Loop. |
| Tệp độc hại (Zip Bomb) hoặc truy cập trái phép (IDOR) | Cao / Thấp | Cô lập Private Subnets, kiểm tra Magic Bytes & giới hạn kích thước, kiểm tra `owner_id` mọi API, ẩn danh PII. |
| Gián đoạn Groq API, lỗi 1 AZ hoặc vượt ngân sách | Trung bình / Thấp | Circuit Breaker chuyển sang Fallback Engine; Multi-AZ Auto Failover; cảnh báo AWS Budgets ngưỡng $20. |

### Kế hoạch Dự phòng & Kịch bản Live Demo 5 Bước

**Kế hoạch Dự phòng (Contingency)**

- **Circuit Breaker** (`core/ai/circuit_breaker.py`) tự ngắt mạch sau 5 lỗi API liên tiếp sang Fallback Clinical Engine & bộ lọc dinh dưỡng tất định.
- Khôi phục nhanh ChromaDB từ **Amazon S3** (qua S3 Gateway Endpoint) và CSDL từ **RDS Automated Snapshots**.

**Kịch bản Nghiệm thu Live Demo (5 Bước)**

1. Đăng nhập Google OAuth 2.0 / OTP 6 số & đồng bộ hồ sơ cá nhân.
2. Kiểm chứng Double Guardrails (ca cờ đỏ 115 & ca bẫy phủ định) trích dẫn 364 tài liệu RAG.
3. Quét OCR đơn thuốc gắn cờ `needs_review`, xác nhận và bật chuông nhắc thuốc.
4. Khảo sát BMR/TDEE & lập thực đơn an toàn từ 2.500 món ăn Việt (Món Ngon Mỗi Ngày).
5. Xuất tóm tắt tiền khám ~30s, xem bản đồ 2.144 cơ sở y tế & đặt lịch nhận email xác nhận.
