---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Lưu trữ đối tượng Amazon S3: Tìm hiểu Amazon S3, cấu trúc Bucket/Object và cách tổ chức, quản lý dữ liệu.\n- Công cụ dòng lệnh AWS: Làm quen AWS CloudShell và AWS CLI để thao tác tài nguyên bằng dòng lệnh.\n- Phân quyền với IAM Role: Hiểu cách sử dụng IAM Role cho EC2 để cấp quyền truy cập tài nguyên an toàn.\n- Cơ sở dữ liệu quan hệ Amazon RDS: Tìm hiểu các khái niệm cơ bản về Amazon RDS, DB Instance, kết nối và sao lưu.","achievements":"1. Lưu trữ đối tượng & Bảo mật Amazon S3:\n- Quản lý dữ liệu S3: Biết cách lưu trữ, tải lên/tải xuống và tổ chức dữ liệu cơ bản trên Amazon S3.\n- Chính sách truy cập: Hiểu vai trò của Block Public Access, Bucket Policy, Versioning và việc hạn chế công khai dữ liệu.\n\n2. Công cụ quản trị dòng lệnh & Phân quyền IAM Role:\n- Thao tác AWS CLI: Thực hiện được một số thao tác liệt kê tài nguyên và sao chép dữ liệu bằng AWS CLI trên môi trường lab.\n- IAM Role cho ứng dụng: Hiểu cách IAM Role cấp quyền truy cập tài nguyên cho EC2 và nhận diện tình huống bị từ chối quyền.\n\n3. Cơ sở dữ liệu quan hệ & So sánh dịch vụ lưu trữ:\n- Phân biệt lưu trữ: Phân biệt được vai trò giữa lưu trữ đối tượng (Amazon S3) và cơ sở dữ liệu quan hệ (Amazon RDS).\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 4: Kế hoạch — Tổng hợp các dịch vụ AWS nền tảng, tìm hiểu NoSQL với Amazon DynamoDB, khái niệm Data Lake và xác định phạm vi ban đầu cho proposal.","tasks":[{"day":"2","desc":"- Tìm hiểu khái niệm S3 Bucket, Object và các lớp lưu trữ trên Amazon S3.\n- Thực hành tạo bucket, tải lên, tải xuống và sắp xếp dữ liệu mẫu.","start":"2026-09-28","end":"2026-09-28","ref":"[Lab Amazon S3](https://000057.awsfcaj.com/)"},{"day":"3","desc":"- Tìm hiểu cơ chế Block Public Access, Bucket Policy và Versioning trên Amazon S3.\n- Kiểm tra quyền truy cập dữ liệu và giới hạn công khai trong môi trường lab.","start":"2026-09-29","end":"2026-09-29","ref":"[S3 Security Best Practices](https://000069.awsfcaj.com/)"},{"day":"4","desc":"- Làm quen giao diện dòng lệnh AWS CloudShell và cấu hình sử dụng AWS CLI.\n- Thực hành liệt kê tài nguyên và sao chép dữ liệu lên Amazon S3 bằng dòng lệnh.","start":"2026-09-30","end":"2026-09-30","ref":"[Command Line Operations with AWS CLI](https://000011.awsfcaj.com/)"},{"day":"5","desc":"- Tìm hiểu cơ chế hoạt động của IAM Role khi gắn cho máy chủ EC2.\n- Thực hành cấp quyền truy cập S3 qua IAM Role và kiểm tra trường hợp ứng dụng bị từ chối quyền.","start":"2026-10-01","end":"2026-10-01","ref":"[IAM Roles for EC2](https://000048.awsfcaj.com/)"},{"day":"6","desc":"- Tìm hiểu Amazon RDS, thành phần DB Instance, phương thức kết nối và cơ chế sao lưu.\n- Tổng hợp kiến thức trọng tâm trong tuần và dọn dẹp tài nguyên lab.","start":"2026-10-02","end":"2026-10-02","ref":"[Database Essentials with Amazon RDS](https://000005.awsfcaj.com/)"}]}
report_index: 2
report_shared: {"weekNum":3}
title: "Worklog Tuần 3"
date: 2026-09-28
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
---

### Mục tiêu tuần 3:

* **Lưu trữ đối tượng Amazon S3:** Tìm hiểu Amazon S3, cấu trúc Bucket/Object và cách tổ chức, quản lý dữ liệu.
* **Công cụ dòng lệnh AWS:** Làm quen AWS CloudShell và AWS CLI để thao tác tài nguyên bằng dòng lệnh.
* **Phân quyền với IAM Role:** Hiểu cách sử dụng IAM Role cho EC2 để cấp quyền truy cập tài nguyên an toàn.
* **Cơ sở dữ liệu quan hệ Amazon RDS:** Tìm hiểu các khái niệm cơ bản về Amazon RDS, DB Instance, kết nối và sao lưu.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Tìm hiểu khái niệm S3 Bucket, Object và các lớp lưu trữ trên Amazon S3.<br>- Thực hành tạo bucket, tải lên, tải xuống và sắp xếp dữ liệu mẫu. | 28/09/2026 | 28/09/2026 | [Lab Amazon S3](https://000057.awsfcaj.com/) |
| 3 | - Tìm hiểu cơ chế Block Public Access, Bucket Policy và Versioning trên Amazon S3.<br>- Kiểm tra quyền truy cập dữ liệu và giới hạn công khai trong môi trường lab. | 29/09/2026 | 29/09/2026 | [S3 Security Best Practices](https://000069.awsfcaj.com/) |
| 4 | - Làm quen giao diện dòng lệnh AWS CloudShell và cấu hình sử dụng AWS CLI.<br>- Thực hành liệt kê tài nguyên và sao chép dữ liệu lên Amazon S3 bằng dòng lệnh. | 30/09/2026 | 30/09/2026 | [Command Line Operations with AWS CLI](https://000011.awsfcaj.com/) |
| 5 | - Tìm hiểu cơ chế hoạt động của IAM Role khi gắn cho máy chủ EC2.<br>- Thực hành cấp quyền truy cập S3 qua IAM Role và kiểm tra trường hợp ứng dụng bị từ chối quyền. | 01/10/2026 | 01/10/2026 | [IAM Roles for EC2](https://000048.awsfcaj.com/) |
| 6 | - Tìm hiểu Amazon RDS, thành phần DB Instance, phương thức kết nối và cơ chế sao lưu.<br>- Tổng hợp kiến thức trọng tâm trong tuần và dọn dẹp tài nguyên lab. | 02/10/2026 | 02/10/2026 | [Database Essentials with Amazon RDS](https://000005.awsfcaj.com/) |

### Kết quả đạt được tuần 3:

* **1. Lưu trữ đối tượng & Bảo mật Amazon S3:**
  * **Quản lý dữ liệu S3:** Biết cách lưu trữ, tải lên/tải xuống và tổ chức dữ liệu cơ bản trên Amazon S3.
  * **Chính sách truy cập:** Hiểu vai trò của Block Public Access, Bucket Policy, Versioning và việc hạn chế công khai dữ liệu.

* **2. Công cụ quản trị dòng lệnh & Phân quyền IAM Role:**
  * **Thao tác AWS CLI:** Thực hiện được một số thao tác liệt kê tài nguyên và sao chép dữ liệu bằng AWS CLI trên môi trường lab.
  * **IAM Role cho ứng dụng:** Hiểu cách IAM Role cấp quyền truy cập tài nguyên cho EC2 và nhận diện tình huống bị từ chối quyền.

* **3. Cơ sở dữ liệu quan hệ & So sánh dịch vụ lưu trữ:**
  * **Phân biệt lưu trữ:** Phân biệt được vai trò giữa lưu trữ đối tượng (Amazon S3) và cơ sở dữ liệu quan hệ (Amazon RDS).

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 4:** Kế hoạch — Tổng hợp các dịch vụ AWS nền tảng, tìm hiểu NoSQL với Amazon DynamoDB, khái niệm Data Lake và xác định phạm vi ban đầu cho proposal.
