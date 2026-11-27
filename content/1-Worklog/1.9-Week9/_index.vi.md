---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Hạ tầng mạng & Phân quyền: Chuẩn bị VPC, Subnet, Route Table, IAM Role, Policy và Security Group cho môi trường thử nghiệm.\n- Kết nối lớp dữ liệu: Chuẩn bị cơ sở dữ liệu phù hợp và kiểm tra kết nối giữa Backend với dữ liệu mẫu.\n- Nghiên cứu bảo mật nâng cao: Tìm hiểu nhu cầu áp dụng mã hóa khóa với AWS KMS và bảo vệ ứng dụng web với AWS WAF.\n- Blog số 3 — AWS End User Messaging Notify: Biên soạn, rà soát sơ đồ/tham khảo và hoàn thiện bài Notify trong BlogsPosted.","achievements":"1. Hạ tầng nền tảng & Kết nối lớp dữ liệu:\n- Thành phần hạ tầng: Chuẩn bị được các thành phần mạng và quyền truy cập nền tảng cho môi trường thử nghiệm.\n- Kết nối dữ liệu: Kiểm tra được kết nối giữa ứng dụng Backend và lớp cơ sở dữ liệu với dữ liệu mẫu.\n\n2. Phạm vi bảo mật cấu hình vs Nghiên cứu:\n- Mạng & Phân quyền: Hiểu rõ hơn mối liên hệ giữa cấu hình mạng (VPC/SG) và phân quyền truy cập (IAM).\n- Phân tách ranh giới: Phân biệt rõ các thành phần bảo mật đã cấu hình với phần mới dừng ở mức nghiên cứu (KMS/WAF).\n\n3. Hoàn thiện Blog số 3 — AWS End User Messaging Notify:\n- Đủ 3 bài trong BlogsPosted: Hoàn thiện blog số 3 về AWS End User Messaging Notify và bổ sung đủ ba bài viết vào BlogsPosted.\n- Lưu ý phạm vi: Việc nghiên cứu bài OTP chưa đồng nghĩa đã tích hợp dịch vụ End User Messaging Notify vào dự án.\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 10: Kế hoạch — Triển khai ứng dụng mẫu lên môi trường thử nghiệm, kiểm thử các luồng, theo dõi logs/chi phí và đồng bộ ba bài blog với Worklog.","tasks":[{"day":"2","desc":"- Rà soát kiến trúc; chuẩn bị VPC, Subnet và Route Table theo phương án triển khai.\n- Kiểm tra luồng kết nối mạng dự kiến giữa các thành phần.","start":"2026-11-09","end":"2026-11-09","ref":"[Amazon VPC](https://000003.awsfcaj.com/); [Networking on AWS Workshop](https://000092.awsfcaj.com/)"},{"day":"3","desc":"- Thiết lập IAM Role, Policy và Security Group theo nhu cầu truy cập của ứng dụng.\n- Biên soạn bài AWS End User Messaging Notify về bài toán xác minh người dùng và luồng gửi OTP.","start":"2026-11-10","end":"2026-11-10","ref":"[IAM](https://000002.awsfcaj.com/); [IAM Policies and Conditions](https://000044.awsfcaj.com/); [Blog AWS End User Messaging Notify](https://github.com/NitaxIso/aws-worklog-fcaj/blob/main/content/3-BlogsPosted/3.3-Blog3/_index.vi.md)"},{"day":"4","desc":"- Chuẩn bị cơ sở dữ liệu phù hợp với kiến trúc đề tài (RDS hoặc DynamoDB).\n- Cấu hình quyền truy cập và thử kết nối từ Backend bằng dữ liệu mẫu.","start":"2026-11-11","end":"2026-11-11","ref":"[Lab RDS](https://000005.awsfcaj.com/); [Lab DynamoDB](https://000060.awsfcaj.com/)"},{"day":"5","desc":"- Tìm hiểu mã hóa dữ liệu, quản lý khóa với AWS KMS và bảo vệ lớp ứng dụng với AWS WAF.\n- Rà soát nội dung bài Notify về thị trường hỗ trợ, giới hạn yêu cầu, thời hạn mã và chi phí.","start":"2026-11-12","end":"2026-11-12","ref":"[AWS KMS](https://000033.awsfcaj.com/); [AWS WAF](https://000026.awsfcaj.com/)"},{"day":"6","desc":"- Kiểm tra lại kết nối mạng, quyền truy cập và cấu hình lớp dữ liệu.\n- Hoàn thiện sơ đồ, nguồn tham khảo và bổ sung blog Notify vào mục BlogsPosted.","start":"2026-11-13","end":"2026-11-13","ref":"[VPC Flow Logs](https://000074.awsfcaj.com/); [CloudWatch](https://000008.awsfcaj.com/); [BlogsPosted](https://github.com/NitaxIso/aws-worklog-fcaj/tree/main/content/3-BlogsPosted)"}]}
report_index: 8
report_shared: {"weekNum":9}
title: "Worklog Tuần 9"
date: 2026-11-09
weight: 9
chapter: false
pre: " <b> 1.9. </b> "
---

### Mục tiêu tuần 9:

* **Hạ tầng mạng & Phân quyền:** Chuẩn bị VPC, Subnet, Route Table, IAM Role, Policy và Security Group cho môi trường thử nghiệm.
* **Kết nối lớp dữ liệu:** Chuẩn bị cơ sở dữ liệu phù hợp và kiểm tra kết nối giữa Backend với dữ liệu mẫu.
* **Nghiên cứu bảo mật nâng cao:** Tìm hiểu nhu cầu áp dụng mã hóa khóa với AWS KMS và bảo vệ ứng dụng web với AWS WAF.
* **Blog số 3 — AWS End User Messaging Notify:** Biên soạn, rà soát sơ đồ/tham khảo và hoàn thiện bài Notify trong BlogsPosted.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Rà soát kiến trúc; chuẩn bị VPC, Subnet và Route Table theo phương án triển khai.<br>- Kiểm tra luồng kết nối mạng dự kiến giữa các thành phần. | 09/11/2026 | 09/11/2026 | [Amazon VPC](https://000003.awsfcaj.com/); [Networking on AWS Workshop](https://000092.awsfcaj.com/) |
| 3 | - Thiết lập IAM Role, Policy và Security Group theo nhu cầu truy cập của ứng dụng.<br>- Biên soạn bài AWS End User Messaging Notify về bài toán xác minh người dùng và luồng gửi OTP. | 10/11/2026 | 10/11/2026 | [IAM](https://000002.awsfcaj.com/); [IAM Policies and Conditions](https://000044.awsfcaj.com/); [Blog AWS End User Messaging Notify](https://github.com/NitaxIso/aws-worklog-fcaj/blob/main/content/3-BlogsPosted/3.3-Blog3/_index.vi.md) |
| 4 | - Chuẩn bị cơ sở dữ liệu phù hợp với kiến trúc đề tài (RDS hoặc DynamoDB).<br>- Cấu hình quyền truy cập và thử kết nối từ Backend bằng dữ liệu mẫu. | 11/11/2026 | 11/11/2026 | [Lab RDS](https://000005.awsfcaj.com/); [Lab DynamoDB](https://000060.awsfcaj.com/) |
| 5 | - Tìm hiểu mã hóa dữ liệu, quản lý khóa với AWS KMS và bảo vệ lớp ứng dụng với AWS WAF.<br>- Rà soát nội dung bài Notify về thị trường hỗ trợ, giới hạn yêu cầu, thời hạn mã và chi phí. | 12/11/2026 | 12/11/2026 | [AWS KMS](https://000033.awsfcaj.com/); [AWS WAF](https://000026.awsfcaj.com/) |
| 6 | - Kiểm tra lại kết nối mạng, quyền truy cập và cấu hình lớp dữ liệu.<br>- Hoàn thiện sơ đồ, nguồn tham khảo và bổ sung blog Notify vào mục BlogsPosted. | 13/11/2026 | 13/11/2026 | [VPC Flow Logs](https://000074.awsfcaj.com/); [CloudWatch](https://000008.awsfcaj.com/); [BlogsPosted](https://github.com/NitaxIso/aws-worklog-fcaj/tree/main/content/3-BlogsPosted) |

### Kết quả đạt được tuần 9:

* **1. Hạ tầng nền tảng & Kết nối lớp dữ liệu:**
  * **Thành phần hạ tầng:** Chuẩn bị được các thành phần mạng và quyền truy cập nền tảng cho môi trường thử nghiệm.
  * **Kết nối dữ liệu:** Kiểm tra được kết nối giữa ứng dụng Backend và lớp cơ sở dữ liệu với dữ liệu mẫu.

* **2. Phạm vi bảo mật cấu hình vs Nghiên cứu:**
  * **Mạng & Phân quyền:** Hiểu rõ hơn mối liên hệ giữa cấu hình mạng (VPC/SG) và phân quyền truy cập (IAM).
  * **Phân tách ranh giới:** Phân biệt rõ các thành phần bảo mật đã cấu hình với phần mới dừng ở mức nghiên cứu (KMS/WAF).

* **3. Hoàn thiện Blog số 3 — AWS End User Messaging Notify:**
  * **Đủ 3 bài trong BlogsPosted:** Hoàn thiện blog số 3 về AWS End User Messaging Notify và bổ sung đủ ba bài viết vào BlogsPosted.
  * **Lưu ý phạm vi:** Việc nghiên cứu bài OTP chưa đồng nghĩa đã tích hợp dịch vụ End User Messaging Notify vào dự án.

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 10:** Kế hoạch — Triển khai ứng dụng mẫu lên môi trường thử nghiệm, kiểm thử các luồng, theo dõi logs/chi phí và đồng bộ ba bài blog với Worklog.
