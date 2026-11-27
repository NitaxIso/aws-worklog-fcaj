---
report_key: "worklogs"
report_language: "vi"
report_fields: {"objectives":"- Bảo mật Lưu trữ Amazon S3: Nắm vững Bucket/Object, Block Public Access, Bucket Policy, Versioning và mã hóa SSE-S3/SSE-KMS.\n- IAM Least Privilege & Zero-SSH (SSM): Áp dụng IAM Role cho EC2 không hardcode Access Key và quản trị máy chủ Private qua AWS Systems Manager (Session Manager) thay cho SSH cổng 22.\n- Cơ sở dữ liệu Private Amazon RDS: Tìm hiểu Amazon RDS for PostgreSQL trong Private Subnet, Security Group cổng 5432, sao lưu tự động và Single-AZ vs Multi-AZ.\n- Lưu trữ Dùng chung & Định tuyến Nội bộ: Tìm hiểu Amazon EFS (Multi-AZ Mount Targets, mã hóa KMS) và VPC S3 Gateway Endpoint tối ưu bảo mật và chi phí NAT.","achievements":"1. Bảo mật Lưu trữ Amazon S3 & Phân quyền IAM Least Privilege:\n- Khóa chặt S3: Thực hành cấu hình Block Public Access, Bucket Policy, Versioning và mã hóa dữ liệu trên S3.\n- IAM Role cho EC2: Áp dụng cấp quyền tạm thời cho EC2 truy cập S3/ECR/Secrets thay vì lưu khóa tĩnh, nhận diện rõ các trường hợp Access Denied.\n\n2. Quản trị Dòng lệnh & Mô hình Zero-SSH với SSM Session Manager:\n- AWS CLI & CloudShell: Thành thạo thao tác liệt kê, đồng bộ dữ liệu S3 và kiểm tra tài nguyên bằng dòng lệnh.\n- Loại bỏ SSH cổng 22: Nắm vững cách kết nối quản trị EC2 nằm trong Private Subnet an toàn qua AWS Systems Manager (Session Manager).\n\n3. Cơ sở dữ liệu Private (RDS), Amazon EFS & S3 Gateway Endpoint:\n- Kiến trúc dữ liệu an toàn: Hiểu rõ mô hình cô lập Amazon RDS for PostgreSQL trong Private Subnet, chia sẻ dữ liệu đa AZ bằng Amazon EFS mã hóa KMS và đi đường nội bộ tới S3 qua VPC Gateway Endpoint.\n\n4. Chuyển tiếp kế hoạch tuần tiếp theo:\n- Định hướng Tuần 4: Kế hoạch — Tìm hiểu các dịch vụ Cybersecurity trọng tâm trên AWS (KMS, Secrets Manager, WAF, ACM, CloudTrail/GuardDuty) và khảo sát, định hình đề tài dự án MediMind Clinical AI.","tasks":[{"day":"2","desc":"- Tìm hiểu Amazon S3 (Bucket, Object, lớp lưu trữ) và các lớp bảo mật cốt lõi: Block Public Access, Bucket Policy, Versioning và mã hóa SSE-S3 / SSE-KMS.\n- Thực hành tạo bucket riêng tư, kiểm thử quyền truy cập và chặn công khai dữ liệu trong môi trường lab.","start":"2026-09-28","end":"2026-09-28","ref":"[Lab Amazon S3](https://000057.awsfcaj.com/); [S3 Security Best Practices](https://000069.awsfcaj.com/)"},{"day":"3","desc":"- Nghiên cứu nguyên tắc đặc quyền tối thiểu (IAM Least Privilege) và cơ chế IAM Role gắn cho máy chủ EC2.\n- Thực hành cấp quyền tạm thời cho EC2 truy cập tài nguyên S3 mà không lưu cứng Access Key, kiểm tra kịch bản từ chối quyền.","start":"2026-09-29","end":"2026-09-29","ref":"[IAM Roles for EC2](https://000048.awsfcaj.com/); [IAM Policies](https://000044.awsfcaj.com/)"},{"day":"4","desc":"- Làm quen AWS CloudShell, AWS CLI và mô hình quản trị Zero-SSH bằng AWS Systems Manager (Session Manager).\n- Thực hành thao tác S3 qua AWS CLI và tìm hiểu cách quản trị máy chủ EC2 trong Private Subnet không cần mở cổng SSH 22 hay Bastion Host.","start":"2026-09-30","end":"2026-09-30","ref":"[AWS CLI](https://000011.awsfcaj.com/); [SSM Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)"},{"day":"5","desc":"- Tìm hiểu Amazon RDS for PostgreSQL: cấu hình DB Subnet Group trong Private Subnet, Security Group chỉ nhận kết nối cổng 5432 từ tầng ứng dụng.\n- Nghiên cứu cơ chế Automated Backup, mã hóa lưu trữ và so sánh khả năng chịu lỗi giữa Single-AZ và Multi-AZ Standby.","start":"2026-10-01","end":"2026-10-01","ref":"[Database Essentials with Amazon RDS](https://000005.awsfcaj.com/)"},{"day":"6","desc":"- Tìm hiểu lưu trữ chia sẻ Amazon EFS (Mount Targets đa AZ, mã hóa KMS) và VPC S3 Gateway Endpoint giúp định tuyến lưu lượng từ Private Subnet tới S3 nội bộ không qua NAT Gateway.\n- Tổng hợp kiến thức hạ tầng lưu trữ – bảo mật trong tuần và dọn dẹp toàn bộ tài nguyên lab.","start":"2026-10-02","end":"2026-10-02","ref":"[Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html); [VPC Gateway Endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html)"}]}
report_index: 2
report_shared: {"weekNum":3}
title: "Worklog Tuần 3"
date: 2026-09-28
weight: 3
chapter: false
pre: " <b> 1.3. </b> "
---

### Mục tiêu tuần 3:

* **Bảo mật Lưu trữ Amazon S3:** Nắm vững Bucket/Object, Block Public Access, Bucket Policy, Versioning và mã hóa SSE-S3/SSE-KMS.
* **IAM Least Privilege & Zero-SSH (SSM):** Áp dụng IAM Role cho EC2 không hardcode Access Key và quản trị máy chủ Private qua AWS Systems Manager (Session Manager) thay cho SSH cổng 22.
* **Cơ sở dữ liệu Private Amazon RDS:** Tìm hiểu Amazon RDS for PostgreSQL trong Private Subnet, Security Group cổng 5432, sao lưu tự động và Single-AZ vs Multi-AZ.
* **Lưu trữ Dùng chung & Định tuyến Nội bộ:** Tìm hiểu Amazon EFS (Multi-AZ Mount Targets, mã hóa KMS) và VPC S3 Gateway Endpoint tối ưu bảo mật và chi phí NAT.

### Các công việc cần triển khai trong tuần này:
| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Nguồn tài liệu |
| --- | --- | --- | --- | --- |
| 2 | - Tìm hiểu Amazon S3 (Bucket, Object, lớp lưu trữ) và các lớp bảo mật cốt lõi: Block Public Access, Bucket Policy, Versioning và mã hóa SSE-S3 / SSE-KMS.<br>- Thực hành tạo bucket riêng tư, kiểm thử quyền truy cập và chặn công khai dữ liệu trong môi trường lab. | 28/09/2026 | 28/09/2026 | [Lab Amazon S3](https://000057.awsfcaj.com/); [S3 Security Best Practices](https://000069.awsfcaj.com/) |
| 3 | - Nghiên cứu nguyên tắc đặc quyền tối thiểu (IAM Least Privilege) và cơ chế IAM Role gắn cho máy chủ EC2.<br>- Thực hành cấp quyền tạm thời cho EC2 truy cập tài nguyên S3 mà không lưu cứng Access Key, kiểm tra kịch bản từ chối quyền. | 29/09/2026 | 29/09/2026 | [IAM Roles for EC2](https://000048.awsfcaj.com/); [IAM Policies](https://000044.awsfcaj.com/) |
| 4 | - Làm quen AWS CloudShell, AWS CLI và mô hình quản trị Zero-SSH bằng AWS Systems Manager (Session Manager).<br>- Thực hành thao tác S3 qua AWS CLI và tìm hiểu cách quản trị máy chủ EC2 trong Private Subnet không cần mở cổng SSH 22 hay Bastion Host. | 30/09/2026 | 30/09/2026 | [AWS CLI](https://000011.awsfcaj.com/); [SSM Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html) |
| 5 | - Tìm hiểu Amazon RDS for PostgreSQL: cấu hình DB Subnet Group trong Private Subnet, Security Group chỉ nhận kết nối cổng 5432 từ tầng ứng dụng.<br>- Nghiên cứu cơ chế Automated Backup, mã hóa lưu trữ và so sánh khả năng chịu lỗi giữa Single-AZ và Multi-AZ Standby. | 01/10/2026 | 01/10/2026 | [Database Essentials with Amazon RDS](https://000005.awsfcaj.com/) |
| 6 | - Tìm hiểu lưu trữ chia sẻ Amazon EFS (Mount Targets đa AZ, mã hóa KMS) và VPC S3 Gateway Endpoint giúp định tuyến lưu lượng từ Private Subnet tới S3 nội bộ không qua NAT Gateway.<br>- Tổng hợp kiến thức hạ tầng lưu trữ – bảo mật trong tuần và dọn dẹp toàn bộ tài nguyên lab. | 02/10/2026 | 02/10/2026 | [Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html); [VPC Gateway Endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html) |

### Kết quả đạt được tuần 3:

* **1. Bảo mật Lưu trữ Amazon S3 & Phân quyền IAM Least Privilege:**
  * **Khóa chặt S3:** Thực hành cấu hình Block Public Access, Bucket Policy, Versioning và mã hóa dữ liệu trên S3.
  * **IAM Role cho EC2:** Áp dụng cấp quyền tạm thời cho EC2 truy cập S3/ECR/Secrets thay vì lưu khóa tĩnh, nhận diện rõ các trường hợp Access Denied.

* **2. Quản trị Dòng lệnh & Mô hình Zero-SSH với SSM Session Manager:**
  * **AWS CLI & CloudShell:** Thành thạo thao tác liệt kê, đồng bộ dữ liệu S3 và kiểm tra tài nguyên bằng dòng lệnh.
  * **Loại bỏ SSH cổng 22:** Nắm vững cách kết nối quản trị EC2 nằm trong Private Subnet an toàn qua AWS Systems Manager (Session Manager).

* **3. Cơ sở dữ liệu Private (RDS), Amazon EFS & S3 Gateway Endpoint:**
  * **Kiến trúc dữ liệu an toàn:** Hiểu rõ mô hình cô lập Amazon RDS for PostgreSQL trong Private Subnet, chia sẻ dữ liệu đa AZ bằng Amazon EFS mã hóa KMS và đi đường nội bộ tới S3 qua VPC Gateway Endpoint.

* **4. Chuyển tiếp kế hoạch tuần tiếp theo:**
  * **Định hướng Tuần 4:** Kế hoạch — Tìm hiểu các dịch vụ Cybersecurity trọng tâm trên AWS (KMS, Secrets Manager, WAF, ACM, CloudTrail/GuardDuty) và khảo sát, định hình đề tài dự án MediMind Clinical AI.
