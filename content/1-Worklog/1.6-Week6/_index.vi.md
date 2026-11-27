---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Cân bằng tải & Mở rộng hệ thống: Tìm hiểu Elastic Load Balancing, Auto Scaling Group và cách phân phối tải ứng dụng.\n- Giám sát với Amazon CloudWatch: Làm quen CloudWatch Logs, Metrics và Alarms để quan sát tài nguyên.\n- Đánh giá hiệu năng & Chi phí: Rà soát các thành phần kiến trúc (Route 53, CloudFront, ElastiCache) và yếu tố ảnh hưởng chi phí.\n- Định hướng Blog kỹ thuật: Lựa chọn ba chủ đề blog và chuẩn bị dàn ý cho bài viết đầu tiên về Amazon GuardDuty.","achievements":"1. Tính sẵn sàng cao & Quan sát hệ thống:\n- Cân bằng tải & Mở rộng: Hiểu vai trò của Load Balancer và Auto Scaling trong kiến trúc ứng dụng.\n- Giám sát CloudWatch: Biết cách sử dụng logs và metrics cơ bản để quan sát trạng thái hệ thống.\n\n2. Nhận diện yếu tố chi phí kiến trúc:\n- Rà soát chi phí: Nhận diện được các thành phần kiến trúc có thể ảnh hưởng đến chi phí vận hành.\n\n3. Kế hoạch nội dung 3 bài Blog & Dàn ý GuardDuty:\n- Ba chủ đề blog: Xác định được ba chủ đề blog (GuardDuty, CloudTrail, End User Messaging Notify) và cấu trúc trình bày chung.\n- Chuẩn bị bài số 1: Chuẩn bị được dàn ý cùng nguồn tham khảo cho bài viết về Amazon GuardDuty.\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 7: Kế hoạch — Tổ chức mã nguồn, dựng giao diện mẫu, khung Backend và hoàn thiện blog số 1 về Amazon GuardDuty.","tasks":[{"day":"2","desc":"- Tìm hiểu Elastic Load Balancing, Target Group và cơ chế Health Check.\n- Phác thảo cách phân phối yêu cầu từ người dùng đến các máy chủ phía sau.","start":"2026-10-19","end":"2026-10-19","ref":"[Highly Available Web Applications](https://000101.awsfcaj.com/); [EC2 Auto Scaling](https://000006.awsfcaj.com/)"},{"day":"3","desc":"- Tìm hiểu Launch Template, Auto Scaling Group và các chính sách mở rộng.\n- Thực hành cấu hình theo bài lab phù hợp về EC2 Auto Scaling.","start":"2026-10-20","end":"2026-10-20","ref":"[Scaling Applications with EC2 Auto Scaling](https://000006.awsfcaj.com/)"},{"day":"4","desc":"- Làm quen CloudWatch Logs, Metrics và cách thiết lập Alarms.\n- Thử theo dõi một số chỉ số vận hành của tài nguyên trong môi trường lab.","start":"2026-10-21","end":"2026-10-21","ref":"[Monitoring with CloudWatch](https://000008.awsfcaj.com/); [CloudWatch Advanced](https://000036.awsfcaj.com/)"},{"day":"5","desc":"- Tìm hiểu tổng quan vai trò của Route 53, CloudFront và ElastiCache.\n- Lựa chọn ba chủ đề blog kỹ thuật: GuardDuty, CloudTrail và End User Messaging Notify.","start":"2026-10-22","end":"2026-10-22","ref":"[Route 53](https://000010.awsfcaj.com/); [CloudFront](https://000094.awsfcaj.com/); [ElastiCache](https://000061.awsfcaj.com/); [BlogsPosted](https://github.com/NitaxIso/aws-worklog-fcaj/tree/main/content/3-BlogsPosted)"},{"day":"6","desc":"- Rà soát kiến trúc dự kiến và các thành phần có thể tác động đến chi phí.\n- Thu thập tài liệu và lập dàn ý bài GuardDuty (vấn đề, cách hoạt động, trường hợp sử dụng và lưu ý).","start":"2026-10-23","end":"2026-10-23","ref":"[Cost and Usage Management](https://000064.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/)"}]}
report_index: 5
report_shared: {"weekNum":6}
title: "Worklog Tuần 6"
date: 2026-10-19
weight: 6
chapter: false
pre: " <b> 1.6. </b> "
---

### Mục tiêu tuần 6:

* **Cân bằng tải & Mở rộng hệ thống:** Tìm hiểu Elastic Load Balancing, Auto Scaling Group và cách phân phối tải ứng dụng.
* **Giám sát với Amazon CloudWatch:** Làm quen CloudWatch Logs, Metrics và Alarms để quan sát tài nguyên.
* **Đánh giá hiệu năng & Chi phí:** Rà soát các thành phần kiến trúc (Route 53, CloudFront, ElastiCache) và yếu tố ảnh hưởng chi phí.
* **Định hướng Blog kỹ thuật:** Lựa chọn ba chủ đề blog và chuẩn bị dàn ý cho bài viết đầu tiên về Amazon GuardDuty.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Tìm hiểu Elastic Load Balancing, Target Group và cơ chế Health Check.<br>- Phác thảo cách phân phối yêu cầu từ người dùng đến các máy chủ phía sau. | 19/10/2026 | 19/10/2026 | [Highly Available Web Applications](https://000101.awsfcaj.com/); [EC2 Auto Scaling](https://000006.awsfcaj.com/) |
| 3 | - Tìm hiểu Launch Template, Auto Scaling Group và các chính sách mở rộng.<br>- Thực hành cấu hình theo bài lab phù hợp về EC2 Auto Scaling. | 20/10/2026 | 20/10/2026 | [Scaling Applications with EC2 Auto Scaling](https://000006.awsfcaj.com/) |
| 4 | - Làm quen CloudWatch Logs, Metrics và cách thiết lập Alarms.<br>- Thử theo dõi một số chỉ số vận hành của tài nguyên trong môi trường lab. | 21/10/2026 | 21/10/2026 | [Monitoring with CloudWatch](https://000008.awsfcaj.com/); [CloudWatch Advanced](https://000036.awsfcaj.com/) |
| 5 | - Tìm hiểu tổng quan vai trò của Route 53, CloudFront và ElastiCache.<br>- Lựa chọn ba chủ đề blog kỹ thuật: GuardDuty, CloudTrail và End User Messaging Notify. | 22/10/2026 | 22/10/2026 | [Route 53](https://000010.awsfcaj.com/); [CloudFront](https://000094.awsfcaj.com/); [ElastiCache](https://000061.awsfcaj.com/); [BlogsPosted](https://github.com/NitaxIso/aws-worklog-fcaj/tree/main/content/3-BlogsPosted) |
| 6 | - Rà soát kiến trúc dự kiến và các thành phần có thể tác động đến chi phí.<br>- Thu thập tài liệu và lập dàn ý bài GuardDuty (vấn đề, cách hoạt động, trường hợp sử dụng và lưu ý). | 23/10/2026 | 23/10/2026 | [Cost and Usage Management](https://000064.awsfcaj.com/); [Lab GuardDuty](https://000098.awsfcaj.com/) |

### Kết quả đạt được tuần 6:

* **1. Tính sẵn sàng cao & Quan sát hệ thống:**
  * **Cân bằng tải & Mở rộng:** Hiểu vai trò của Load Balancer và Auto Scaling trong kiến trúc ứng dụng.
  * **Giám sát CloudWatch:** Biết cách sử dụng logs và metrics cơ bản để quan sát trạng thái hệ thống.

* **2. Nhận diện yếu tố chi phí kiến trúc:**
  * **Rà soát chi phí:** Nhận diện được các thành phần kiến trúc có thể ảnh hưởng đến chi phí vận hành.

* **3. Kế hoạch nội dung 3 bài Blog & Dàn ý GuardDuty:**
  * **Ba chủ đề blog:** Xác định được ba chủ đề blog (GuardDuty, CloudTrail, End User Messaging Notify) và cấu trúc trình bày chung.
  * **Chuẩn bị bài số 1:** Chuẩn bị được dàn ý cùng nguồn tham khảo cho bài viết về Amazon GuardDuty.

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 7:** Kế hoạch — Tổ chức mã nguồn, dựng giao diện mẫu, khung Backend và hoàn thiện blog số 1 về Amazon GuardDuty.
