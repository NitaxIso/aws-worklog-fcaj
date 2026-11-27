---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Phân rã yêu cầu & Cấu trúc mã nguồn: Chuyển yêu cầu dự kiến thành đầu việc cụ thể, tổ chức repository, cấu hình môi trường và dựng giao diện ban đầu.\n- Khung Backend & Xác thực thực tế trên SQLite: Khởi tạo khung Backend cho MediMind Medical AI, chuyển từ dữ liệu mẫu sang tài khoản thực trên SQLite kèm băm mật khẩu an toàn và quản lý phiên bền vững.\n- Định nghĩa API & Tích hợp AI giai đoạn đầu: Xác định hợp đồng API Frontend–Backend và kết nối Google Gemini API cho sàng lọc triệu chứng lâm sàng (Clinical Triage) và phân tích đơn thuốc.\n- Blog số 1 — Amazon GuardDuty: Biên soạn, rà soát sơ đồ/tham khảo và hoàn thiện bài GuardDuty trong BlogsPosted.","achievements":"1. Khởi tạo mã nguồn, Backend & Xác thực SQLite cho MediMind Medical AI:\n- Cấu trúc dự án & Giao diện: Có cấu trúc mã nguồn rõ ràng kèm hướng dẫn chạy phát triển và giao diện ban đầu.\n- Xác thực thực tế: Chuyển đổi thành công từ dữ liệu mẫu sang lưu trữ tài khoản thực trên SQLite với Password Hashing và quản lý phiên đăng nhập bền vững.\n- Tích hợp AI giai đoạn đầu: Định nghĩa cấu trúc API và kết nối Google Gemini API cho luồng sàng lọc triệu chứng lâm sàng và phân tích đơn thuốc.\n\n2. Hoàn thiện Blog số 1 — Amazon GuardDuty:\n- Nội dung & BlogsPosted: Hoàn thiện blog số 1 về Amazon GuardDuty và bổ sung vào mục BlogsPosted.\n- Kỹ năng tài liệu hóa: Củng cố kỹ năng tổng hợp tài liệu và trình bày chủ đề bảo mật trên AWS.\n\n3. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 8: Kế hoạch — Hoàn thiện Google OAuth 2.0 & OTP 6 số, thiết kế Hồ sơ Y tế Cá nhân (EHR Privacy), xây dựng giao diện song ngữ VI ↔ EN và hoàn thiện blog số 2 về AWS CloudTrail.","tasks":[{"day":"2","desc":"- Rà soát các yêu cầu, chức năng ưu tiên và danh sách màn hình chính.\n- Mô tả luồng sử dụng cơ bản của bản thử nghiệm.","start":"2026-10-26","end":"2026-10-26","ref":"[Frontend for Serverless APIs](https://000079.awsfcaj.com/)"},{"day":"3","desc":"- Tổ chức repository và cấu trúc thư mục mã nguồn của dự án.\n- Chuẩn bị cấu hình môi trường và hướng dẫn chạy ứng dụng ở môi trường phát triển.","start":"2026-10-27","end":"2026-10-27","ref":"[AWS Toolkit for VS Code](https://000087.awsfcaj.com/)"},{"day":"4","desc":"- Dựng bố cục giao diện ban đầu và các thành phần dùng lại.\n- Biên soạn bài Amazon GuardDuty về bối cảnh bảo mật, phát hiện bất thường và findings.","start":"2026-10-28","end":"2026-10-28","ref":"[Frontend for Serverless APIs](https://000079.awsfcaj.com/); [Blog Amazon GuardDuty](https://github.com/NitaxIso/aws-worklog-fcaj/blob/main/content/3-BlogsPosted/3.1-Blog1/_index.vi.md)"},{"day":"5","desc":"- Khởi tạo khung Backend cho MediMind Medical AI, phân tách lớp tiếp nhận yêu cầu, xử lý nghiệp vụ và truy cập dữ liệu.\n- Xác thực người dùng thực tế trên CSDL: Chuyển đổi từ dữ liệu mẫu sang lưu trữ tài khoản thực trên SQLite, triển khai băm mật khẩu an toàn (Password Hashing) và quản lý phiên đăng nhập bền vững.","start":"2026-10-29","end":"2026-10-29","ref":"[Serverless Backend](https://000078.awsfcaj.com/); [Serverless CRUD](https://000133.awsfcaj.com/)"},{"day":"6","desc":"- Xác định cấu trúc yêu cầu và phản hồi API giữa Frontend và Backend.\n- Tích hợp AI giai đoạn đầu: Kết nối Google Gemini API cho luồng sàng lọc triệu chứng lâm sàng (Clinical Triage) và phân tích đơn thuốc.\n- Rà soát thuật ngữ, sơ đồ và nguồn tham khảo của blog GuardDuty; hoàn thiện bài trong BlogsPosted.","start":"2026-10-30","end":"2026-10-30","ref":"[Building Serverless APIs](https://000066.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/)"}]}
report_index: 6
report_shared: {"weekNum":7}
title: "Worklog Tuần 7"
date: 2026-10-26
weight: 7
chapter: false
pre: " <b> 1.7. </b> "
---

### Mục tiêu tuần 7:

* **Phân rã yêu cầu & Cấu trúc mã nguồn:** Chuyển yêu cầu dự kiến thành đầu việc cụ thể, tổ chức repository, cấu hình môi trường và dựng giao diện ban đầu.
* **Khung Backend & Xác thực thực tế trên SQLite:** Khởi tạo khung Backend cho MediMind Medical AI, chuyển từ dữ liệu mẫu sang tài khoản thực trên SQLite kèm băm mật khẩu an toàn và quản lý phiên bền vững.
* **Định nghĩa API & Tích hợp AI giai đoạn đầu:** Xác định hợp đồng API Frontend–Backend và kết nối Google Gemini API cho sàng lọc triệu chứng lâm sàng (Clinical Triage) và phân tích đơn thuốc.
* **Blog số 1 — Amazon GuardDuty:** Biên soạn, rà soát sơ đồ/tham khảo và hoàn thiện bài GuardDuty trong BlogsPosted.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Rà soát các yêu cầu, chức năng ưu tiên và danh sách màn hình chính.<br>- Mô tả luồng sử dụng cơ bản của bản thử nghiệm. | 26/10/2026 | 26/10/2026 | [Frontend for Serverless APIs](https://000079.awsfcaj.com/) |
| 3 | - Tổ chức repository và cấu trúc thư mục mã nguồn của dự án.<br>- Chuẩn bị cấu hình môi trường và hướng dẫn chạy ứng dụng ở môi trường phát triển. | 27/10/2026 | 27/10/2026 | [AWS Toolkit for VS Code](https://000087.awsfcaj.com/) |
| 4 | - Dựng bố cục giao diện ban đầu và các thành phần dùng lại.<br>- Biên soạn bài Amazon GuardDuty về bối cảnh bảo mật, phát hiện bất thường và findings. | 28/10/2026 | 28/10/2026 | [Frontend for Serverless APIs](https://000079.awsfcaj.com/); [Blog Amazon GuardDuty](https://github.com/NitaxIso/aws-worklog-fcaj/blob/main/content/3-BlogsPosted/3.1-Blog1/_index.vi.md) |
| 5 | - Khởi tạo khung Backend cho MediMind Medical AI, phân tách lớp tiếp nhận yêu cầu, xử lý nghiệp vụ và truy cập dữ liệu.<br>- Xác thực người dùng thực tế trên CSDL: Chuyển đổi từ dữ liệu mẫu sang lưu trữ tài khoản thực trên SQLite, triển khai băm mật khẩu an toàn (Password Hashing) và quản lý phiên đăng nhập bền vững. | 29/10/2026 | 29/10/2026 | [Serverless Backend](https://000078.awsfcaj.com/); [Serverless CRUD](https://000133.awsfcaj.com/) |
| 6 | - Xác định cấu trúc yêu cầu và phản hồi API giữa Frontend và Backend.<br>- Tích hợp AI giai đoạn đầu: Kết nối Google Gemini API cho luồng sàng lọc triệu chứng lâm sàng (Clinical Triage) và phân tích đơn thuốc.<br>- Rà soát thuật ngữ, sơ đồ và nguồn tham khảo của blog GuardDuty; hoàn thiện bài trong BlogsPosted. | 30/10/2026 | 30/10/2026 | [Building Serverless APIs](https://000066.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/) |

### Kết quả đạt được tuần 7:

* **1. Khởi tạo mã nguồn, Backend & Xác thực SQLite cho MediMind Medical AI:**
  * **Cấu trúc dự án & Giao diện:** Có cấu trúc mã nguồn rõ ràng kèm hướng dẫn chạy phát triển và giao diện ban đầu.
  * **Xác thực thực tế:** Chuyển đổi thành công từ dữ liệu mẫu sang lưu trữ tài khoản thực trên SQLite với Password Hashing và quản lý phiên đăng nhập bền vững.
  * **Tích hợp AI giai đoạn đầu:** Định nghĩa cấu trúc API và kết nối Google Gemini API cho luồng sàng lọc triệu chứng lâm sàng và phân tích đơn thuốc.

* **2. Hoàn thiện Blog số 1 — Amazon GuardDuty:**
  * **Nội dung & BlogsPosted:** Hoàn thiện blog số 1 về Amazon GuardDuty và bổ sung vào mục BlogsPosted.
  * **Kỹ năng tài liệu hóa:** Củng cố kỹ năng tổng hợp tài liệu và trình bày chủ đề bảo mật trên AWS.

* **3. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 8:** Kế hoạch — Hoàn thiện Google OAuth 2.0 & OTP 6 số, thiết kế Hồ sơ Y tế Cá nhân (EHR Privacy), xây dựng giao diện song ngữ VI ↔ EN và hoàn thiện blog số 2 về AWS CloudTrail.
