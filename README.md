# ☁️ AWS Worklog FCAJ — Cloud Learning Portfolio

> **Báo cáo thực tập và hành trình học tập AWS First Cloud AI Journey của Lê Công Luyến.**
> Tổng hợp tiến độ, kiến thức và hoạt động cộng đồng qua một website **song ngữ Việt–Anh**, xây dựng bằng **HTML, CSS & JavaScript**.

[![Platform](https://img.shields.io/badge/Platform-GitHub_Pages-blue.svg)](https://nitaxiso.github.io/aws-worklog-fcaj/)
[![Stack](https://img.shields.io/badge/Stack-HTML_CSS_JavaScript-orange.svg)](static/)
[![Languages](https://img.shields.io/badge/Languages-VI_%7C_EN-green.svg)](https://nitaxiso.github.io/aws-worklog-fcaj/)
[![Content](https://img.shields.io/badge/Content-Markdown-blue.svg)](content/)

**[🌐 Xem báo cáo trực tuyến](https://nitaxiso.github.io/aws-worklog-fcaj/)** · **[🎟️ Sự kiện & hoạt động cộng đồng](https://nitaxiso.github.io/aws-worklog-fcaj/#/events)**

---

## 📖 1. Giới thiệu (Overview)

**AWS Worklog FCAJ** là nơi trình bày báo cáo thực tập của **Lê Công Luyến** trong chương trình **AWS First Cloud AI Journey**: nhật ký 11 tuần, đề xuất dự án, bài viết kỹ thuật, hoạt động cộng đồng, workshop, tự đánh giá và phản hồi.

Website được xuất bản trên **GitHub Pages**. Người đọc không cần cài đặt công cụ hay chạy localhost. Tắt máy phát triển hoặc dừng server local **không làm ngừng website online**; website còn phục vụ khi repository và cấu hình GitHub Pages vẫn khả dụng.

| Điểm truy cập | Đường dẫn |
| :--- | :--- |
| Trang báo cáo chính | https://nitaxiso.github.io/aws-worklog-fcaj/ |
| Sự kiện & hoạt động cộng đồng | https://nitaxiso.github.io/aws-worklog-fcaj/#/events |

Phần `#/events` là tuyến điều hướng phía trình duyệt, cho phép mở thẳng mục sự kiện.

---

## 🌟 2. Điểm nổi bật (Key Features)

- 🌐 **Bilingual Experience**
  - Chuyển đổi nội dung **Việt–Anh**, gồm toàn văn ba bài blog.
- 📚 **Learning Portfolio**
  - Nhật ký **11 tuần**, proposal, blog, sự kiện và workshop trong cùng một giao diện.
  - Hoạt động dự định được ghi rõ trạng thái, không đánh đồng với kết quả đã hoàn thành.
- 🖼️ **Reading Experience**
  - Bài viết kèm sơ đồ, trình xem ảnh, và giao diện responsive.
- 🗂️ **Repository-driven Content**
  - Nội dung lấy từ **Markdown trong repository**, không phụ thuộc dữ liệu báo cáo lưu trong trình duyệt.
  - Website chỉ đọc; có xuất dữ liệu báo cáo, không có trình biên tập hay API ghi nội dung.
- ⚡ **Minimal Static Stack**
  - HTML, CSS và JavaScript thuần; **không React, không Hugo, không database**, không bước biên dịch.

---

## 📂 3. Cấu trúc dự án (Project Structure)

```text
.
├── index.html                   # Điểm vào website
├── README.md                    # Giới thiệu và hướng dẫn
├── content/                     # Nội dung Việt–Anh và hình ảnh
│   ├── 1-Worklog/               # Nhật ký 11 tuần
│   ├── 2-Proposal/              # Đề xuất dự án
│   ├── 3-BlogsPosted/           # Ba bài viết kỹ thuật
│   ├── 4-EventParticipated/     # Sự kiện và minh chứng
│   ├── 5-Workshop/              # Tài liệu workshop
│   ├── 6-Self-evaluation/       # Tự đánh giá
│   └── 7-Feedback/              # Phản hồi
├── static/                      # Tài nguyên giao diện
│   ├── report-runtime.js       # Manifest và xử lý nội dung
│   ├── fcaj-port.js            # Giao diện và điều hướng
│   ├── css/fcaj-port.css       # Responsive và theme
│   └── ui-fcaj/aws-fcaj-logo.png        # Ảnh trang tổng quan
├── checks/                      # Kiểm tra bằng Node.js và Python
└── .github/workflows/           # Triển khai GitHub Pages
```

Cây trên thể hiện các thành phần chính, không liệt kê toàn bộ ảnh và tài nguyên phụ.

---

## 📝 4. Nội dung & quy ước biên tập (Content Guide)

| Nhóm nội dung | Thư mục | Phạm vi |
| :--- | :--- | :--- |
| Hồ sơ | `content/` | Thông tin tổng quan |
| Worklog | `content/1-Worklog/` | Tiến độ từng tuần |
| Proposal | `content/2-Proposal/` | Đề xuất dự án |
| Blog | `content/3-BlogsPosted/` | Bài viết, tham khảo và sơ đồ |
| Events | `content/4-EventParticipated/` | Nội dung và minh chứng sự kiện |
| Workshop | `content/5-Workshop/` | Đủ 7 mục chuẩn FCAJ + mục `5.8` Hướng phát triển tương lai (`5.1–5.5`, `5.7–5.8` hoàn thành; `5.6` đã chuẩn bị đủ hướng dẫn Console + CLI, chờ chạy sau bảo vệ) |
| Evaluation | `content/6-Self-evaluation/` | Tự đánh giá (12 tiêu chí) |
| Feedback | `content/7-Feedback/` | Phản hồi chương trình (8 mục) |

---

## 🛠️ 5. Workshop Thực hành — Triển khai MediMind Clinical AI trên AWS (`ap-southeast-1`)

- **Trang Workshop chi tiết trên Web:** https://nitaxiso.github.io/aws-worklog-fcaj/#/workshop
- **Ứng dụng MediMind Clinical AI đang chạy Live HTTPS:** https://d2typ9pphzk4as.cloudfront.net
- **Video Demo Live (YouTube):** https://www.youtube.com/watch?v=vF3kyvuShqo
- **Kho mã nguồn triển khai (`main`):** https://github.com/MediMind-Clinical-AI/chatbot_medical
- **Dự toán chi phí chính thức (13 dịch vụ):** [AWS Pricing Calculator ($228.76/tháng)](https://calculator.aws/#/estimate?id=ec26a26022ee93e0eb9785a0048f4dca71eb6fb3)

### Lộ trình thực hành (`5.1` → `5.8`)

| Chương | Các bước thực hiện | Trạng thái |
| :--- | :--- | :---: |
| **5.1. Tổng quan & Kiến trúc** | Bài toán lâm sàng, 5 phân hệ MediMind, kiến trúc AWS VPC 3 tầng (`10.0.0.0/16`) & dự toán chi phí (`~$16.86` demo · `$207.28` live · `$228.76` Multi-AZ) | ✅ Hoàn thành |
| **5.2. Các bước chuẩn bị** | Chọn Region `ap-southeast-1`, xác thực AWS CLI trên CloudShell & chuẩn bị nhánh `main` + khóa API | ✅ Hoàn thành |
| **5.3. Hạ tầng AWS 3 Tầng Multi-AZ** | 9 bước tuần tự: VPC & 6 Subnets → IGW/NAT/Route Tables → 3 SG lồng nhau → IAM Role → RDS PostgreSQL 16.16 → S3 Backup → 3 Secrets Manager → S3 Gateway Endpoint → 2 NAT Gateways (Dual-AZ) | ✅ Hoàn thành |
| **5.4. Đóng gói & Triển khai Multi-AZ** | 9 bước tuần tự: ECR & CodeBuild → Private EC2 + EBS `20 GB` → SSM Session Manager & Auto-RAG → ALB/TG → AWS WAF (4 luật) → CloudFront HTTPS → Amazon EFS Dual-AZ → Golden AMI/Launch Template/ASG → Scale `2/2 Healthy` Multi-AZ | ✅ Hoàn thành |
| **5.5. Vận hành, Chi phí & Kiểm thử Live** | 5 bước: CloudWatch Logs (14 ngày) & SNS → 3 Metric Alarms (EC2/ALB/RDS) → AWS Budgets `$20/tháng` → Kiểm thử Live `/health`, `/ready` & AWS WAF chặn SQLi (`403 BLOCK`) → Kiểm thử Cờ Đỏ lâm sàng | ✅ Hoàn thành |
| **5.6. Dọn dẹp tài nguyên** | 5 bước Console + CLI đầy đủ theo thứ tự phụ thuộc (đưa chi phí về `$0.00/ngày`), chờ thực thi sau khi hoàn tất bảo vệ live | ⏳ Chưa thực hiện *(sẵn sàng)* |
| **5.7. Minh chứng sản phẩm chạy thực tế** | Live HTTPS CloudFront, Video Demo YouTube nhúng trực tiếp (`vF3kyvuShqo`), repo GitHub, Calculator & ảnh kiểm chứng thực tế | ✅ Hoàn thành |
| **5.8. Hướng phát triển tương lai** | Mở rộng tính năng người dùng, xây dựng Hybrid Model đọc OCR giảm độ trễ & tăng độ chính xác, nâng cấp AWS (ECS Fargate, SQS, Route 53 + ACM, RDS Multi-AZ) | ✅ Hoàn thành |

---

### 5.1. Tổng quan Kiến trúc AWS 3 Tầng (`ap-southeast-1`)

Toàn bộ hệ thống cô lập theo 3 tầng mạng (`Public` → `Private App` → `Private DB`), bảo vệ lớp biên bằng **AWS WAF** và phân phối HTTPS qua **Amazon CloudFront**:

![Hình 00 — Kiến trúc AWS VPC 3 tầng MediMind Clinical AI](static/images/5-Workshop/5.1-Workshop-overview/medimind-aws-architecture.png)

### 5.2. Chuẩn bị Region & Xác thực CloudShell

1. **Bước 5.2.1:** Chọn khu vực **Asia Pacific (Singapore) `ap-southeast-1`** trên AWS Console.
2. **Bước 5.2.2:** Mở **AWS CloudShell** chạy `aws sts get-caller-identity` xác nhận tài khoản & Region.

| Bước 5.2.1 — Chọn Region `ap-southeast-1` | Bước 5.2.2 — Xác thực AWS CLI trên CloudShell |
| :---: | :---: |
| ![Chọn Region ap-southeast-1](static/images/5-Workshop/5.2-Prerequisite/01-region.png) | ![AWS CLI Identity](static/images/5-Workshop/5.2-Prerequisite/02-aws-identity.png) |

### 5.3. Khởi tạo Hạ tầng AWS 3 Tầng Multi-AZ (9 Bước tuần tự)

1. **Bước 5.3.1 – 5.3.2:** Khởi tạo `medimind-vpc` (`10.0.0.0/16`), **6 Subnets** (`Public`, `Private App`, `Private DB` qua `1a`/`1b`), `medimind-igw`, `medimind-nat-gw` và **3 Route Tables**.
2. **Bước 5.3.3:** Tạo **3 Security Groups lồng nhau** (`sg-medimind-alb` → `sg-medimind-ec2 :8000` không mở SSH 22 → `sg-medimind-rds :5432`).
3. **Bước 5.3.4:** Tạo **IAM Role `medimind-ec2-role`** theo nguyên tắc đặc quyền tối thiểu (`SSM`, `ECR ReadOnly`, inline `MediMindRuntimeAccess`).
4. **Bước 5.3.5:** Khởi tạo **Amazon RDS PostgreSQL 16.16** (`medimind-pg-db`, `db.t4g.micro`, `20 GiB gp3` mã hóa KMS, `Public access: No`).
5. **Bước 5.3.6:** Tạo **Amazon S3 Backup Bucket** bật Block Public Access, Versioning & Lifecycle (`30d Standard-IA` → `90d Glacier`).
6. **Bước 5.3.7:** Khởi tạo **3 nhóm AWS Secrets Manager** (`medimind/app-db`, `medimind/auth-otp`, `medimind/ai-providers`).
7. **Bước 5.3.8 – 5.3.9:** Tạo **S3 Gateway VPC Endpoint** (miễn phí `$0` lưu lượng nội bộ) và bổ sung **NAT Gateway thứ 2** tại `Public Subnet B` (Dual-AZ).

| Bước 5.3.1–5.3.2 — VPC Resource Map (6 Subnets, 3 RT) | Bước 5.3.3 — 3 Security Groups lồng nhau |
| :---: | :---: |
| ![VPC Resource Map](static/images/5-Workshop/5.3-AWS-Infrastructure/03-vpc-resource-map.png) | ![3 Security Groups](static/images/5-Workshop/5.3-AWS-Infrastructure/04-security-groups.png) |

| Bước 5.3.3 — Inbound `sg-medimind-ec2` (chỉ `:8000` từ ALB) | Bước 5.3.4 — IAM Role `medimind-ec2-role` (3 Policies) |
| :---: | :---: |
| ![Inbound EC2 SG](static/images/5-Workshop/5.3-AWS-Infrastructure/04b-sg-ec2-inbound.png) | ![IAM Role](static/images/5-Workshop/5.3-AWS-Infrastructure/05-iam-role.png) |

| Bước 5.3.5 — Amazon RDS PostgreSQL 16.16 (`Available`) | Bước 5.3.6 — S3 Backup Bucket & Lifecycle |
| :---: | :---: |
| ![RDS Available](static/images/5-Workshop/5.3-AWS-Infrastructure/06-rds-available.png) | ![S3 Backup](static/images/5-Workshop/5.3-AWS-Infrastructure/07-s3-backup.png) |

| Bước 5.3.7 — 3 nhóm AWS Secrets Manager (ẩn giá trị mật) |
| :---: |
| ![Secrets Manager](static/images/5-Workshop/5.3-AWS-Infrastructure/08-secrets-manager.png) |

### 5.4. Đóng gói Container & Triển khai MediMind AI Multi-AZ (9 Bước tuần tự)

1. **Bước 5.4.1:** Tạo kho **Amazon ECR** `medimind-clinical-ai` & chạy **AWS CodeBuild** build từ nhánh `main` cho image `v1.0.0` (`333.87 MB`).
2. **Bước 5.4.2:** Khởi tạo **Private EC2** (`medimind-app-server`, `t3.small`, `10.0.11.95`, không Public IP) + ổ **EBS `20 GB gp3`** mã hóa KMS.
3. **Bước 5.4.3:** Kết nối **SSM Session Manager**, gắn EBS vào `/mnt/medimind-data`, nạp 3 Secrets vào `/etc/medimind.env` (`chmod 600`) và chạy Docker container tự nạp 364 tài liệu RAG (`/health` ok, `/ready` ready).
4. **Bước 5.4.4:** Tạo **Target Group `medimind-tg`** & **ALB `medimind-alb`** (`Active` trên 2 AZ).
5. **Bước 5.4.5:** Tạo **AWS WAF `medimind-edge-waf`** (`us-east-1`, 4 luật bảo vệ, loại trừ `SizeRestrictions_BODY` để tải ảnh OCR).
6. **Bước 5.4.6:** Khởi tạo **CloudFront `E3FNAGSNUILKRW`** cấp HTTPS live tại **https://d2typ9pphzk4as.cloudfront.net** và đồng bộ Google OAuth/CORS.
7. **Bước 5.4.7 – 5.4.9:** Gắn **Amazon EFS Dual-AZ** (`medimind-shared-efs`), đóng gói **Golden AMI & Launch Template**, mở rộng **Auto Scaling Group (`medimind-asg`)** đạt **`2/2 Healthy`** trên 2 AZ độc lập.

| Bước 5.4.1 — Amazon ECR `v1.0.0` (`333.87 MB`) | Bước 5.4.2 — Private EC2 `3/3 checks passed` |
| :---: | :---: |
| ![Amazon ECR](static/images/5-Workshop/5.4-Deploy-MediMind/09-ecr-scan.png) | ![EC2 Private Running](static/images/5-Workshop/5.4-Deploy-MediMind/10-ec2-ebs.png) |

| Bước 5.4.3 — SSM Session Manager (EBS, Docker, Auto-RAG `/ready`) | Bước 5.4.4 — Target Group `1 Healthy` & ALB `Active` |
| :---: | :---: |
| ![SSM Health Ready](static/images/5-Workshop/5.4-Deploy-MediMind/11-ssm-health.png) | ![ALB TG Healthy](static/images/5-Workshop/5.4-Deploy-MediMind/12-alb-tg-healthy.png) |

| Bước 5.4.5 — AWS WAF `medimind-edge-waf` (4 luật) | Bước 5.4.6 — CloudFront `E3FNAGSNUILKRW` HTTPS Live |
| :---: | :---: |
| ![AWS WAF 4 Rules](static/images/5-Workshop/5.4-Deploy-MediMind/13-waf-rules.png) | ![CloudFront Deployed](static/images/5-Workshop/5.4-Deploy-MediMind/14-cloudfront-route53.png) |

> **Trạng thái các chương 5.5 – 5.8:** Chương **5.5 (Vận hành, Chi phí & Kiểm thử Live)**, **5.7 (Minh chứng Live HTTPS & Video Demo YouTube)** và **5.8 (Hướng phát triển tương lai)** đã hoàn thành đầy đủ; chương **5.6 (Dọn dẹp tài nguyên)** đã chuẩn bị trọn bộ hướng dẫn AWS Console + CLI để chạy ngay sau khi kết thúc bảo vệ live. Xem trọn bộ tại https://nitaxiso.github.io/aws-worklog-fcaj/#/workshop.
