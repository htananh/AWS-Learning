# Chương 4 – Domain 2: Configuration Management & IaC (Quản lý cấu hình và Infrastructure as Code)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek. Slide 95–168 (phần A: CloudFormation, trước Service Catalog).
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: [DVA/SOA] CloudFormation - Overview](#bài-dvasoa-cloudformation---overview) (slide 95–102)
- [Bài: [DVA/SOA] CloudFormation - Create Stack - Hands On](#bài-dvasoa-cloudformation---create-stack---hands-on) (slide 103–103)
- [Bài: [DVA/SOA] CloudFormation - Update & Delete Stack - Hands On](#bài-dvasoa-cloudformation---update--delete-stack---hands-on) (không có slide)
- [Bài: [DVA/SOA] YAML Crash Course](#bài-dvasoa-yaml-crash-course) (slide 104–104)
- [Bài: [DVA/SOA] CloudFormation - Resources](#bài-dvasoa-cloudformation---resources) (slide 105–108)
- [Bài: [DVA/SOA] CloudFormation - Parameters](#bài-dvasoa-cloudformation---parameters) (slide 109–114)
- [Bài: [DVA/SOA] CloudFormation - Mappings](#bài-dvasoa-cloudformation---mappings) (slide 115–117)
- [Bài: [DVA/SOA] CloudFormation - Outputs & Exports](#bài-dvasoa-cloudformation---outputs--exports) (slide 118–120)
- [Bài: [DVA/SOA] CloudFormation - Conditions](#bài-dvasoa-cloudformation---conditions) (slide 121–123)
- [Bài: [DVA/SOA] CloudFormation - Intrinsic Functions](#bài-dvasoa-cloudformation---intrinsic-functions) (slide 124–130)
- [Bài: [DVA/SOA] CloudFormation - Rollbacks](#bài-dvasoa-cloudformation---rollbacks) (slide 131–131)
- [Bài: [DVA/SOA] CloudFormation - Service Role](#bài-dvasoa-cloudformation---service-role) (slide 132–132)
- [Bài: [DVA/SOA] CloudFormation - Capabilities](#bài-dvasoa-cloudformation---capabilities) (slide 133–133)
- [Bài: [DVA/SOA] CloudFormation - Deletion Policy](#bài-dvasoa-cloudformation---deletion-policy) (slide 134–136)
- [Bài: [DVA/SOA] CloudFormation - Stack Policy](#bài-dvasoa-cloudformation---stack-policy) (slide 137–137)
- [Bài: [DVA/SOA] CloudFormation - Termination Protection](#bài-dvasoa-cloudformation---termination-protection) (slide 138–138)
- [Bài: [DVA/SOA] CloudFormation - Custom Resources](#bài-dvasoa-cloudformation---custom-resources) (slide 139–141)
- [Bài: CloudFormation - Custom Resources - Hands On](#bài-cloudformation---custom-resources---hands-on) (slide 142–143)
- [Bài: [DVA/SOA] CloudFormation - Dynamic References](#bài-dvasoa-cloudformation---dynamic-references) (slide 144–147)
- [Bài: [SOA] CloudFormation - User Data](#bài-soa-cloudformation---user-data) (slide 148–148)
- [Bài: [SOA] CloudFormation - cfn-init](#bài-soa-cloudformation---cfn-init) (slide 149–151)
- [Bài: [SOA] CloudFormation - cfn-signal & Wait Condition](#bài-soa-cloudformation---cfn-signal--wait-condition) (slide 152–152)
- [Bài: [SOA] CloudFormation - cfn-signal Failures](#bài-soa-cloudformation---cfn-signal-failures) (slide 153–153)
- [Bài: [SOA] CloudFormation - Nested Stacks](#bài-soa-cloudformation---nested-stacks) (slide 154–155)
- [Bài: [SOA] CloudFormation - Depends On](#bài-soa-cloudformation---depends-on) (slide 156–156)
- [Bài: StackSets - Warning](#bài-stacksets---warning) (không có slide)
- [Bài: [SOA] CloudFormation - StackSets](#bài-soa-cloudformation---stacksets) (slide 157–160)
- [Bài: [SOA] CloudFormation - Create StackSets - Hands On](#bài-soa-cloudformation---create-stacksets---hands-on) (slide 161–161)
- [Bài: [SOA] CloudFormation - Update StackSets - Hands On](#bài-soa-cloudformation---update-stacksets---hands-on) (không có slide)
- [Bài: [SOA] CloudFormation - Delete StackSets - Hands On](#bài-soa-cloudformation---delete-stacksets---hands-on) (không có slide)
- [Bài: [SOA] CloudFormation - Troubleshooting](#bài-soa-cloudformation---troubleshooting) (slide 162–164)
- [Bài: CloudFormation - ChangeSets](#bài-cloudformation---changesets) (slide 165–165)
- [Bài: CloudFormation - cfn-hup](#bài-cloudformation---cfn-hup) (slide 166–166)
- [Bài: CloudFormation - Drift](#bài-cloudformation---drift) (slide 167–168)
- [Bài: Service Catalog - Overview](#bài-service-catalog---overview) (slide 169–171)
- [Bài: Service Catalog - Extras](#bài-service-catalog---extras) (slide 172–174)
- [Bài: [SAA/DVA/SOA] Elastic Beanstalk - Overview](#bài-saadvasoa-elastic-beanstalk---overview) (slide 175–181)
- [Bài: [SAA/DVA] Elastic Beanstalk - Hands On](#bài-saadva-elastic-beanstalk---hands-on) (không có slide)
- [Bài: [DVA] Elastic Beanstalk - High Availability Environment](#bài-dva-elastic-beanstalk---high-availability-environment) (không có slide)
- [Bài: [DVA] Elastic Beanstalk - Deployment Modes](#bài-dva-elastic-beanstalk---deployment-modes) (slide 182–189)
- [Bài: [DVA] Elastic Beanstalk - Deployment Modes Hands On](#bài-dva-elastic-beanstalk---deployment-modes-hands-on) (không có slide)
- [Bài: Elastic Beanstalk - Extras](#bài-elastic-beanstalk---extras) (slide 190–191)
- [Bài: [DVA] Serverless Application Model (SAM) - Overview](#bài-dva-serverless-application-model-sam---overview) (slide 192–196)
- [Bài: [DVA] Serverless Application Model (SAM) with CodeDeploy](#bài-dva-serverless-application-model-sam-with-codedeploy) (slide 197–198)
- [Bài: [DVA] Cloud Development Kit (CDK) - Overview](#bài-dva-cloud-development-kit-cdk---overview) (slide 199–202)
- [Bài: [DVA] Cloud Development Kit (CDK) - Hands On](#bài-dva-cloud-development-kit-cdk---hands-on) (slide 203–203)
- [Bài: [DVA] Step Functions - Overview](#bài-dva-step-functions---overview) (slide 204–208)
- [Bài: [DVA] Step Functions - Hands On](#bài-dva-step-functions---hands-on) (không có slide)
- [Bài: [DVA] Step Functions - Invoke Lambda - Hands On](#bài-dva-step-functions---invoke-lambda---hands-on) (không có slide)
- [Bài: [DVA] AppConfig - Overview](#bài-dva-appconfig---overview) (slide 209–209)
- [Bài: [SOA] Systems Manager (SSM) - Overview](#bài-soa-systems-manager-ssm---overview) (slide 210–212)
- [Bài: [SOA] Start EC2 Instances with SSM Agent - Hands On](#bài-soa-start-ec2-instances-with-ssm-agent---hands-on) (không có slide)
- [Bài: [SOA] AWS Tags & SSM Resource Groups](#bài-soa-aws-tags--ssm-resource-groups) (slide 213–214)
- [Bài: [SOA] SSM Documents & SSM Run Command](#bài-soa-ssm-documents--ssm-run-command) (slide 215–216)
- [Bài: [SOA] SSM Automations](#bài-soa-ssm-automations) (slide 217–217)
- [Bài: [SAA/DVA/SOA] SSM Parameter Store](#bài-saadvasoa-ssm-parameter-store) (slide 218–221)
- [Bài: [SAA/DVA/SOA] SSM Parameter Store - Hands On](#bài-saadvasoa-ssm-parameter-store---hands-on) (không có slide)
- [Bài: [SOA] SSM Patch Manager and Maintenance Windows](#bài-soa-ssm-patch-manager-and-maintenance-windows) (slide 222–226)
- [Bài: [SOA] SSM Patch Manager and Maintenance Windows - Hands On](#bài-soa-ssm-patch-manager-and-maintenance-windows---hands-on) (không có slide)
- [Bài: [SOA] SSM Session Manager](#bài-soa-ssm-session-manager) (slide 227–229)
- [Bài: [SOA] SSM Session Manager - Hands On](#bài-soa-ssm-session-manager---hands-on) (không có slide)
- [Bài: [SOA] SSM Cleanup](#bài-soa-ssm-cleanup) (không có slide)
- [Bài: SSM Default Host Management Configuration (DHMC)](#bài-ssm-default-host-management-configuration-dhmc) (slide 230–230)
- [Bài: SSM Default Host Management Configuration (DHMC) - Hands On](#bài-ssm-default-host-management-configuration-dhmc---hands-on) (không có slide)
- [Bài: SSM Hybrid Environments](#bài-ssm-hybrid-environments) (slide 231–232)
- [Bài: SSM Hybrid Environments - Hands On](#bài-ssm-hybrid-environments---hands-on) (không có slide)
- [Bài: SSM with IoT Greengrass](#bài-ssm-with-iot-greengrass) (slide 233–233)
- [Bài: SSM Automations - Use Cases](#bài-ssm-automations---use-cases) (slide 234–236)
- [Bài: SSM Compliance](#bài-ssm-compliance) (slide 237–237)
- [Bài: SSM OpsCenter](#bài-ssm-opscenter) (slide 238–240)
- [Bài: SSM Session Manager with VPC Endpoints](#bài-ssm-session-manager-with-vpc-endpoints) (slide 241–241)

---

## Bài: [DVA/SOA] CloudFormation - Overview

### Slide 95 · Domain 2 - Configuration Management and IaC
![Slide 95](images/slide-0095.png)

Slide chia domain (không có lời giảng riêng). Domain 2 mở đầu bằng CloudFormation.

---

### Slide 96 · AWS CloudFormation
![Slide 96](images/slide-0096.png)

**🎙️ Theo bài giảng**
- CloudFormation cho phép mô tả hạ tầng AWS bằng code theo kiểu **declarative**: khai báo "cần có" security group, 2 EC2 dùng security group đó, Elastic IP, S3 bucket, load balancer phía trước.
- CloudFormation tự tạo đúng thứ tự, đúng cấu hình đã khai báo. Không còn cấu hình tay, mọi thứ được cấp phát qua template.
- Có thể xem sơ đồ quan hệ giữa các thành phần bằng Infrastructure Composer.

**➕ Bổ sung**
**Hiểu sâu hơn**
- CloudFormation (CFN) là dịch vụ IaC của AWS. Bạn mô tả **trạng thái mong muốn** trong template, CFN so với trạng thái hiện tại rồi tự gọi API để tạo, sửa hoặc xóa. Bạn không viết từng bước.
- Một template được triển khai thành một **stack**. Stack là đơn vị quản lý: tạo, update, xóa cả nhóm resource cùng lúc.
- Bản thân CloudFormation không tính phí. Bạn chỉ trả tiền cho resource nó tạo ra (EC2, ALB, ...). Một số trường hợp như handler của third-party resource type có tính phí riêng.
- Template viết bằng YAML hoặc JSON. Có thể sinh từ AWS CDK, CDK sẽ synth ra template CloudFormation.

**Ví dụ**
Công ty có 3 môi trường (dev, test, prod) cùng kiến trúc ALB + 2 EC2 + RDS. Thay vì bấm tay 3 lần, team viết một template và tạo 3 stack với parameter khác nhau.

**Tình huống thi**
Team muốn tạo lại chính xác cùng một hạ tầng ở nhiều account và region, có thể review thay đổi qua pull request. Chọn gì? **CloudFormation template lưu trong Git.** Script CLI imperative khó lặp lại đúng trạng thái, còn chỉnh tay trên console không có review và không tái lập được.

**Bẫy thường gặp**
| Declarative (CFN) | Imperative (script CLI) |
|---|---|
| Khai báo kết quả mong muốn | Khai báo từng lệnh |
| CFN tự tính thứ tự và diff | Bạn tự xử lý thứ tự, lỗi giữa chừng |
| Có rollback, change set | Không có sẵn |

---

### Slide 97 · CloudFormation – Template Example
![Slide 97](images/slide-0097.png)

**🎙️ Theo bài giảng**
- Slide minh họa một template hiển thị trong Infrastructure Composer: code và sơ đồ các component đi cùng nhau.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Infrastructure Composer (trước đây là Application Composer) vẽ **hai chiều**: sửa code thì sơ đồ đổi, kéo thả component thì code đổi.
- Sơ đồ chỉ để hiểu và thiết kế. Thứ được deploy vẫn là file template. Đường nối giữa các component thường là `!Ref` hoặc `!GetAtt`.
- Một template tối thiểu chỉ cần section `Resources`.

**Ví dụ**
```yaml
Resources:
  MyBucket:
    Type: AWS::S3::Bucket
```
Template trên đã hợp lệ và tạo một bucket với tên do CFN tự sinh.

**Tình huống thi**
Đề hỏi section nào bắt buộc trong template? Đáp án là **Resources**. Parameters, Outputs, Mappings, Conditions đều tùy chọn. Đừng chọn `Description` hay `AWSTemplateFormatVersion` vì cả hai là tùy chọn.

---

### Slide 98 · Benefits of AWS CloudFormation (1/2)
![Slide 98](images/slide-0098.png)

**🎙️ Theo bài giảng**
- **IaC**: không tạo tài nguyên thủ công nên dễ kiểm soát. Template đưa vào Git để version control, thay đổi hạ tầng được review như thay đổi code.
- **Chi phí**: mọi resource trong stack được gắn tag định danh nên biết được stack tốn bao nhiêu. Có thể ước tính chi phí từ template.
- **Chiến lược tiết kiệm**: môi trường dev tự xóa lúc 17h và tạo lại lúc 8h sáng một cách an toàn vì mọi thứ đã tự động.

**➕ Bổ sung**
**Hiểu sâu hơn**
- **Cost tag**: CFN tự gắn tag hệ thống như `aws:cloudformation:stack-name`, `aws:cloudformation:stack-id`, `aws:cloudformation:logical-id` lên resource hỗ trợ tag. Kích hoạt các tag này làm **cost allocation tag** trong Billing thì Cost Explorer lọc được chi phí theo stack.
- **Estimate cost**: console có nút xem ước tính chi phí từ template, nhưng chỉ là ước tính dựa trên các tham số bạn nhập.
- Template nằm trong Git cho bạn lịch sử, code review, rollback bằng cách deploy lại phiên bản cũ.

**Ví dụ**
Môi trường dev chạy 24/7 tốn tiền. Dùng EventBridge Scheduler (hoặc cron) gọi `delete-stack` lúc 17h và `create-stack` lúc 8h sáng. Dữ liệu cần giữ thì để ngoài stack hoặc dùng `DeletionPolicy: Snapshot`.
```bash
aws cloudformation delete-stack --stack-name dev-env
aws cloudformation create-stack --stack-name dev-env \
  --template-url https://s3.amazonaws.com/my-bkt/env.yaml
```

**Tình huống thi**
Công ty cần biết mỗi ứng dụng tốn bao nhiêu tiền, ứng dụng nào dựng bằng CFN. Cách đơn giản: bật cost allocation tag `aws:cloudformation:stack-name` rồi xem trong Cost Explorer. Không cần tự gắn tag lên từng resource.

---

### Slide 99 · Benefits of AWS CloudFormation (2/2)
![Slide 99](images/slide-0099.png)

**🎙️ Theo bài giảng**
- **Năng suất**: xóa và tạo lại hạ tầng nhanh, đúng tinh thần pay-as-you-go. Tự sinh sơ đồ kiến trúc cho template.
- Declarative: không phải tự tính thứ tự tạo resource và orchestration.
- **Separation of concern**: nhiều stack cho nhiều ứng dụng và nhiều tầng (VPC, network, app).
- Không phải làm lại từ đầu: dùng lại template có sẵn trên web và docs.

**➕ Bổ sung**
**Hiểu sâu hơn**
- CFN dựng **đồ thị phụ thuộc** từ `!Ref`, `!GetAtt` và `DependsOn`. Resource độc lập được tạo song song, nên thường nhanh hơn làm tay.
- **Separation of concern**: tách stack theo vòng đời và nhóm sở hữu. Ví dụ stack network (ít đổi) tách khỏi stack app (đổi hàng ngày). Giảm blast radius khi update và tránh chạm giới hạn 500 resource mỗi stack.
- Nhiều template mẫu có sẵn (AWS Quick Starts, samples trong docs), không cần viết từ đầu.

**Ví dụ**
Ba stack: `network` (VPC, subnet), `data` (RDS), `app` (ALB, ASG). Stack `app` import VPC ID từ `network` qua Export/ImportValue. Team app update thoải mái mà không chạm VPC.

**Tình huống thi**
Một stack quá lớn, mỗi lần update đều rủi ro và gần giới hạn resource. Cách xử lý: **tách thành nhiều stack theo layer**, kết nối bằng cross-stack reference hoặc nested stack. Không nên nhét thêm vào một template và cũng không nên chuyển sang làm tay.

---

### Slide 100 · How CloudFormation Works
![Slide 100](images/slide-0100.png)

**🎙️ Theo bài giảng**
- Template được upload lên **S3**, rồi CloudFormation tham chiếu nó để tạo stack. Stack gồm các AWS resource.
- Không sửa template cũ tại chỗ: phải upload phiên bản mới rồi update stack.
- Stack định danh bằng tên trong một region.
- Xóa stack thì mọi artifact và resource do CloudFormation tạo đều bị xóa.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Luồng: bạn nộp template (upload lên S3 hoặc truyền trực tiếp) → CFN đọc, kiểm tra cú pháp, dựng đồ thị phụ thuộc → gọi API của từng service theo thứ tự → ghi lại từng sự kiện vào tab **Events**.
- Stack có các trạng thái như `CREATE_IN_PROGRESS`, `CREATE_COMPLETE`, `ROLLBACK_COMPLETE`, `UPDATE_COMPLETE`, `UPDATE_ROLLBACK_COMPLETE`, `DELETE_FAILED`. Biết đọc chúng giúp debug.
- Mỗi resource có **logical ID** (tên trong template) và **physical ID** (ID thật như `i-0abc...`). CFN theo dõi bằng cặp này.
- Nếu tạo lỗi, mặc định CFN rollback: xóa những gì đã tạo.

**Ví dụ**
```bash
aws cloudformation describe-stack-events --stack-name demo \
  --query 'StackEvents[?ResourceStatus==`CREATE_FAILED`].[LogicalResourceId,ResourceStatusReason]'
```
Lệnh này lọc ra resource nào lỗi và lý do, rất hữu ích khi stack rollback.

**Tình huống thi**
Stack bị `ROLLBACK_COMPLETE` sau lần tạo đầu. Làm gì? Stack ở trạng thái này **không update được**, phải xóa rồi tạo lại (xem lý do trong Events). Đừng chọn "update stack" vì sẽ bị từ chối.

---

### Slide 101 · Deploying CloudFormation Templates
![Slide 101](images/slide-0101.png)

**🎙️ Theo bài giảng**
- **Cách thủ công**: soạn template bằng Infrastructure Composer hoặc code editor, nhập parameter qua console. Khóa này chủ yếu dùng cách này để học.
- **Cách tự động**: viết YAML, deploy bằng AWS CLI (`create-stack`) hoặc công cụ Continuous Delivery. Nên dùng khi muốn tự động hóa trọn vẹn.

**➕ Bổ sung**
- Template upload qua S3 giới hạn 1 MB. Truyền thẳng bằng `--template-body` giới hạn 51.200 bytes.
**Hiểu sâu hơn**
- Lệnh `create-stack` tạo mới, `update-stack` cập nhật, `deploy` (lệnh CLI cấp cao) tạo hoặc update trong một lệnh, kèm change set tự động.
- Template lớn phải đặt trên S3 và truyền `--template-url`. Cách này cũng là cách chuẩn trong pipeline.
- Trong CI/CD, CodePipeline có action deploy CloudFormation (`CREATE_UPDATE`, `CHANGE_SET_REPLACE`, `CHANGE_SET_EXECUTE`) cho phép thêm bước phê duyệt thủ công giữa tạo change set và execute.

**Ví dụ**
```bash
aws cloudformation deploy \
  --template-file app.yaml \
  --stack-name app-prod \
  --parameter-overrides Env=prod \
  --capabilities CAPABILITY_IAM
```

**Tình huống thi**
Yêu cầu: mọi thay đổi hạ tầng prod cần người duyệt xem trước. Dùng **change set** + manual approval trong CodePipeline rồi mới execute. Chạy `update-stack` thẳng thì không có bước xem trước.

---

### Slide 102 · CloudFormation – Building Blocks
![Slide 102](images/slide-0102.png)

**🎙️ Theo bài giảng**
- `AWSTemplateFormatVersion`: phiên bản cách đọc template (dùng nội bộ AWS, giá trị "2010-09-09").
- `Description`: ghi chú về template.
- `Resources`: **section duy nhất bắt buộc**, khai báo mọi resource.
- `Parameters`: input động. `Mappings`: biến tĩnh. `Outputs`: tham chiếu tới thứ đã tạo. `Conditions`: điều kiện để tạo resource.
- Template helpers: references và functions. Các phần này được giảng chi tiết ở các bài sau.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Thứ tự section chỉ là quy ước, nhưng cần nhớ vai trò: Parameters (input lúc chạy), Mappings (bảng tra cố định), Conditions (bật/tắt resource), Resources (bắt buộc), Outputs (xuất giá trị).
- Còn có `Metadata` (thông tin phụ, ví dụ nhóm parameter trên console), `Rules` (kiểm tra parameter) và `Transform` (ví dụ `AWS::Serverless-2016-10-31` cho SAM, `AWS::Include`).
- `Transform` mở rộng template trước khi CFN xử lý. Đây là điểm khác của SAM so với CFN thuần.

**Ví dụ**
```yaml
AWSTemplateFormatVersion: "2010-09-09"
Description: Demo
Parameters: {Env: {Type: String}}
Conditions: {IsProd: !Equals [!Ref Env, prod]}
Resources:
  Bucket:
    Type: AWS::S3::Bucket
Outputs:
  BucketName: {Value: !Ref Bucket}
```

**Tình huống thi**
Đề liệt kê 5 section và hỏi cái nào là bắt buộc: chỉ **Resources**. Hỏi section nào khai báo giá trị để stack khác dùng: **Outputs** (kèm Export).

---

## Bài: [DVA/SOA] CloudFormation - Create Stack - Hands On

### Slide 103 · Introductory Example
![Slide 103](images/slide-0103.png)

**🎙️ Theo bài giảng**
- Ví dụ mở đầu: tạo một EC2 instance rồi thêm security group (port 22 và 80). Chưa cần hiểu cú pháp, cấu trúc file sẽ học sau.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Template ví dụ chỉ có một `AWS::EC2::Instance`. Update thêm Elastic IP và hai security group, cho thấy cách CFN xử lý thay đổi và phụ thuộc.
- `ImageId` phụ thuộc region. AMI ID `ami-...` ở us-east-1 không dùng được ở region khác, đó là lý do về sau dùng Mappings hoặc SSM parameter.
- Mọi resource do stack tạo đều thuộc về stack. Sửa tay bên ngoài sẽ gây **drift** (lệch so với template).

**Ví dụ**
```yaml
Resources:
  MyInstance:
    Type: AWS::EC2::Instance
    Properties:
      ImageId: ami-0abcdef1234567890
      InstanceType: t2.micro
```

**Tình huống thi**
Template chạy được ở us-east-1 nhưng lỗi `InvalidAMIID.NotFound` ở eu-west-1. Nguyên nhân: AMI ID gắn với region. Sửa bằng `Mappings` theo region hoặc parameter kiểu `AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>`.

### Các bước demo chính
- Chọn region **us-east-1**: template dùng AMI ID theo region nên phải đúng region này.
- Create stack có các lựa chọn: template có sẵn, sample template, hoặc dựng từ Application Composer. Demo mở sample (Multi_AZ_Simple/WordPress) trong Application Composer để xem cùng một template ở dạng code (YAML hoặc JSON, thầy chọn YAML cho dễ đọc) và dạng sơ đồ các component. Không deploy sample vì tốn tiền.
- Tạo stack thật từ `0-just-ec2.yaml`: chỉ có `Resources` với `MyInstance`, type `AWS::EC2::Instance`, `Properties` gồm `AvailabilityZone` (us-east-1a), `ImageId`, `InstanceType` (t2.micro).
- Upload file thì AWS tự đưa lên S3 và CloudFormation tham chiếu file đó. Đặt tên stack `EC2InstanceDemo`, bỏ qua tags/permissions, Submit.
- Tab **Events**: `CREATE_IN_PROGRESS` rồi `CREATE_COMPLETE`. Tab **Resources** có Physical ID, bấm vào dẫn tới EC2 console.
- EC2 được tạo đúng như template và CloudFormation tự gắn tag: stack ID, logical ID (`MyInstance`), stack name.
- Các tab Outputs, Parameters đang trống, tab Template giữ nguyên bản đã upload.

- Dùng `aws cloudformation validate-template --template-body file://0-just-ec2.yaml` hoặc `cfn-lint` để bắt lỗi trước khi bấm Submit.
- Khi stack tạo lỗi, mở tab **Events** và đọc `Status reason` ở dòng `CREATE_FAILED` đầu tiên (từ dưới lên). Các lỗi sau thường chỉ là hậu quả rollback.
- Tag hệ thống `aws:cloudformation:stack-name`, `stack-id`, `logical-id` có sẵn trên resource. Dùng chúng để tìm lại resource thuộc stack nào.

---

## Bài: [DVA/SOA] CloudFormation - Update & Delete Stack - Hands On

### Các bước demo chính
- Update stack bằng cách thay template (chọn "use current template" thì không sửa được gì). Demo dùng `1-ec2-with-sg-eip.yaml`: thêm parameter, Elastic IP và 2 security group gắn vào EC2.
- Parameter `SecurityGroupDescription` hiện ở bước nhập, giá trị nhập sẽ thành description của security group lúc chạy.
- Trước khi submit có **change set preview**: thêm Elastic IP, SSH security group, server security group, và `MyInstance` có **Replacement: True**.
- `Replacement: True` nghĩa là instance cũ bị terminate, instance mới được tạo. `Replacement: False` nghĩa là sửa tại chỗ. CloudFormation quyết định dựa trên thay đổi của bạn. Nếu không muốn replace thì tìm lý do và sửa code.
- Quan sát: security group tạo trước, rồi tạo instance mới ("requested update requires the creation of a new physical resource"), gắn EIP, sau đó instance cũ bị terminate. Trong thời gian ngắn tồn tại cả 2 instance.
- Mọi resource mới đều được tự gắn tag. Security group server có description đúng với parameter đã nhập.
- **Dọn dẹp**: xóa stack (Delete). Không terminate EC2 bằng tay vì SG và EIP vẫn còn. CloudFormation tự xác định thứ tự xóa: EIP, EC2, rồi security group.

**➕ Bổ sung**
- Trong lúc update, đọc kỹ cột **Replacement** của change set. Trên prod, giá trị `True` ở database là dấu hiệu cần dừng lại và kiểm tra, vì dữ liệu có thể mất.
- Có thể tạo change set trước (`create-change-set`) rồi `execute-change-set` sau, hoặc hủy nếu không muốn. Cách này an toàn hơn update trực tiếp.
- Khi xóa stack, CFN tự tính thứ tự ngược. Nếu `DELETE_FAILED` (ví dụ bucket S3 còn object), xóa nội dung rồi retry delete, hoặc chọn retain resource lỗi.

---

## Bài: [DVA/SOA] YAML Crash Course

### Slide 104 · YAML Crash Course
![Slide 104](images/slide-0104.png)

**🎙️ Theo bài giảng**
- YAML và JSON đều viết được template. Thầy cho JSON khó đọc vì nhiều string interpolation, YAML dễ đọc nên khóa dùng YAML.
- YAML gồm cặp **key: value**, value có thể là số hoặc chuỗi.
- **Nested object**: thụt lề vào trong key cha.
- **Array**: mỗi phần tử bắt đầu bằng dấu `-`.
- **Multi-line string**: dùng ký tự `|`.
- **Comment**: dùng `#`.
- Áp vào template: `Resources` → `MyInstance` → `Type` và `Properties` là object lồng nhau. `SecurityGroups` là list, kể cả list chỉ có 1 phần tử.

**➕ Bổ sung**
**Hiểu sâu hơn**
- YAML nhạy cảm với **thụt lề**: dùng khoảng trắng, không dùng tab. Sai một mức thụt lề là đổi ý nghĩa hoặc lỗi cú pháp.
- Hai dạng viết tắt hàm: `!Ref X` (tương đương `Fn::Ref`) và `!GetAtt A.B`. Khi lồng hàm, dạng viết tắt không dùng được dạng nối tiếp như `!Sub !Ref`, cần viết dạng đầy đủ `Fn::Sub` hoặc đặt lồng hợp lệ.
- `|` giữ xuống dòng, `>` gộp dòng. `|` hay dùng cho `UserData` hoặc inline code Lambda.
- Dùng `cfn-lint` để bắt lỗi cú pháp và thuộc tính sai trước khi deploy.

**Ví dụ**
```yaml
Resources:
  Fn:
    Type: AWS::Lambda::Function
    Properties:
      Runtime: python3.12
      Handler: index.handler
      Code:
        ZipFile: |
          def handler(e, c):
              return "ok"
```

**Tình huống thi**
Template bị `Template format error` dù các key đúng. Cách khắc phục nhanh: chạy `aws cloudformation validate-template` hoặc `cfn-lint`, kiểm tra thụt lề và dấu `-` của list.

---

## Bài: [DVA/SOA] CloudFormation - Resources

### Slide 105 · CloudFormation – Resources
![Slide 105](images/slide-0105.png)

**🎙️ Theo bài giảng**
- `Resources` là lõi của template và là section bắt buộc duy nhất. Đại diện cho các thành phần AWS sẽ được tạo và cấu hình.
- Các resource khai báo được và tham chiếu lẫn nhau. AWS tự tính thứ tự create, update, delete.
- Có hơn **700** resource type và còn tăng. Không cần học thuộc, quan trọng là biết đọc docs.
- Định dạng type: `service-provider::service-name::data-type-name`, ví dụ `AWS::EC2::Instance`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mỗi resource có: **logical ID** (chỉ chữ và số, duy nhất trong template), `Type`, `Properties`, và các attribute như `DependsOn`, `DeletionPolicy`, `UpdateReplacePolicy`, `Metadata`, `CreationPolicy`.
- Nếu không đặt tên (ví dụ `BucketName`), CFN tự sinh tên. Cách này tránh xung đột khi tạo nhiều stack từ cùng template. Đặt tên cố định thì không tạo được 2 stack song song cùng tên và đôi khi không thể replace.
- `DependsOn` ép thứ tự khi không có tham chiếu trực tiếp, ví dụ route phải đợi Internet Gateway attach xong.

**Ví dụ**
```yaml
Resources:
  Eip:
    Type: AWS::EC2::EIP
    DependsOn: GatewayAttach
```

**Tình huống thi**
Hai stack dùng cùng template lỗi vì tên bucket đã tồn tại. Gốc nguyên nhân: đặt `BucketName` cố định. Giải pháp: bỏ tên cho CFN tự sinh, hoặc ghép `!Sub "${AWS::StackName}-data"`.

---

### Slide 106 · How do I find Resources documentation?
![Slide 106](images/slide-0106.png)

**🎙️ Theo bài giảng**
- Docs có trang liệt kê mọi resource type. Mỗi type có syntax (JSON/YAML), danh sách Properties, return values và ví dụ.
- Mỗi property cho biết: bắt buộc hay không, kiểu dữ liệu, và **Update requires**. Ví dụ `IamInstanceProfile` đổi thì *no interruption*, còn đổi `ImageId` thì *replacement*.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Trong tài liệu của mỗi property, dòng **Update requires** có ba loại:
  - **No interruption**: sửa tại chỗ, resource không gián đoạn.
  - **Some interruptions**: có thể gián đoạn ngắn (ví dụ đổi instance type của EC2 cần stop/start).
  - **Replacement**: tạo resource mới rồi xóa cái cũ, physical ID đổi.
- Phần **Return values** cho biết `Ref` trả về gì và `Fn::GetAtt` lấy được attribute nào.
- Nên đọc dòng này trước khi update prod. Change set cũng hiển thị `Replacement` cho bạn.

**Ví dụ**
Đổi `BucketName` của S3 là Replacement. Đổi `InstanceType` của EC2 chỉ là Some interruptions. Đổi `Tags` thường là No interruption.

**Tình huống thi**
Update làm RDS mất dữ liệu vì bị replace. Phòng tránh: xem change set trước, đặt `UpdateReplacePolicy: Snapshot`, và dùng `DeletionPolicy`. Không nên update thẳng prod khi chưa xem phần Replacement.

---

### Slide 107 · Analysis of CloudFormation Template
![Slide 107](images/slide-0107.png)

**🎙️ Theo bài giảng**
- Quay lại template ví dụ, đối chiếu từng resource với trang docs: EC2 instance, security group, Elastic IP.
- `SecurityGroups` của EC2 là Array of String. Elastic IP có trang docs riêng (tìm "elastic IP CloudFormation"), cuối trang có ví dụ.
- Mọi thứ cấu hình được trên console thường cũng cấu hình được qua CloudFormation.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Khi đọc template lạ, đi theo ba bước: xem `Type` để biết service, đối chiếu `Properties` với docs, tìm các `!Ref`/`!GetAtt` để thấy quan hệ.
- `!Ref` của resource trả về giá trị khác nhau tùy type: EC2 instance trả instance ID, security group trả group ID, EIP trả địa chỉ IP, S3 bucket trả tên bucket. Docs ghi rõ trong phần Return values.
- Với security group trong VPC mặc định dùng `SecurityGroups` (tên). Trong VPC tự tạo dùng `SecurityGroupIds`.

**Ví dụ**
```yaml
Resources:
  MyEip:
    Type: AWS::EC2::EIP
    Properties:
      InstanceId: !Ref MyInstance
```

**Tình huống thi**
Template cần địa chỉ DNS riêng của EC2. `!Ref` chỉ trả instance ID. Dùng `!GetAtt MyInstance.PublicDnsName`. Chọn `Ref` là lỗi vì Ref chỉ trả giá trị mặc định của type.

---

### Slide 108 · CloudFormation – Resources FAQ
![Slide 108](images/slide-0108.png)

**🎙️ Theo bài giảng**
- Tạo số lượng resource động? Được, bằng **CloudFormation Macros và Transform** (ngoài phạm vi khóa này). Bình thường, template viết gì thì tạo đúng cái đó.
- Mọi AWS service có được hỗ trợ không? Gần như có. Phần chưa hỗ trợ thì xử lý bằng **CloudFormation Custom Resources**. Đây là cách thi mong đợi.

**➕ Bổ sung**
**Hiểu sâu hơn**
- **Macros / Transform**: hàm Lambda chạy trên template trước khi deploy để mở rộng cú pháp (ví dụ lặp tạo N resource). `AWS::Include` chèn đoạn template từ S3, `AWS::Serverless` là macro của SAM.
- **Custom Resource**: resource do bạn định nghĩa, CFN gọi Lambda hoặc SNS khi create/update/delete. Lambda phải gửi phản hồi (success/failed) tới URL **pre-signed S3** trong request, nếu không stack treo đến khi timeout.
- Cũng có **CloudFormation Registry** cho resource type của bên thứ ba hoặc tự phát triển.

**Ví dụ**
Cần dọn sạch bucket S3 trước khi xóa stack (CFN không xóa bucket còn object). Dùng Custom Resource gọi Lambda, trong Lambda xử lý event `Delete` bằng cách empty bucket rồi báo `SUCCESS`.

**Tình huống thi**
Cần cấu hình thứ CFN chưa hỗ trợ, hoặc gọi API ngoài trong lúc tạo stack. Đáp án: **Custom Resource** (Lambda-backed). Macro dùng để biến đổi template, không phải để chạy logic tạo resource.

---

## Bài: [DVA/SOA] CloudFormation - Parameters

### Slide 109 · CloudFormation – Parameters
![Slide 109](images/slide-0109.png)

**🎙️ Theo bài giảng**
- Parameters là input người dùng nhập khi tạo/update stack, khai báo ngay trong template (đã dùng ở demo security group description).
- Cần khi muốn tái sử dụng template trong công ty và khi giá trị không biết trước.
- Có kiểm soát và có kiểu dữ liệu nên giảm lỗi.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Parameter giúp **một template dùng nhiều nơi**. Giá trị nhập lúc create hoặc update stack, có thể khai báo mặc định bằng `Default`.
- Với `Type: String`, validate bằng `AllowedValues`, `AllowedPattern`, độ dài. Việc kiểm tra xảy ra trước khi tạo resource nên lỗi sớm.
- Có thể truyền parameter bằng file JSON: `--parameters file://params.json`, hoặc `--parameter-overrides` với `deploy`.
- Giá trị parameter hiển thị ở tab Parameters của stack (trừ `NoEcho`).

**Ví dụ**
```bash
aws cloudformation create-stack --stack-name app \
  --template-url https://s3.amazonaws.com/b/app.yaml \
  --parameters ParameterKey=Env,ParameterValue=prod
```

**Tình huống thi**
Muốn một template dùng cho dev và prod với kích thước instance khác nhau. Chọn **Parameters** (hoặc Mappings nếu giá trị cố định theo môi trường) thay vì nhân bản template.

---

### Slide 110 · When should you use a Parameter?
![Slide 110](images/slide-0110.png)

**🎙️ Theo bài giảng**
- Câu hỏi để quyết định: cấu hình resource đó có thể đổi trong tương lai không? Nếu có thì làm parameter, vì đổi giá trị không cần upload lại template.
- Nếu không xác định trước được giá trị thì cũng nên là parameter.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Quy tắc ngón tay cái: giá trị nào **người dùng quyết định** hoặc **hay đổi** thì làm parameter. Giá trị nào suy ra được từ context (region, môi trường) thì làm mapping hoặc dùng pseudo parameter.
- Quá nhiều parameter làm template khó dùng. Nhóm lại bằng `Metadata: AWS::CloudFormation::Interface` cho console dễ nhìn.
- Parameter giúp **không phải upload lại template** khi chỉ đổi giá trị: update stack với "use existing template" và đổi parameter.

**Ví dụ**
Parameter `KeyPairName`, `VpcId`, `DBInstanceClass`: mỗi nơi khác nhau. Còn `AMI ID` theo region thì để Mappings hoặc SSM.

**Tình huống thi**
Đề hỏi dùng gì cho giá trị chưa biết trước tới lúc tạo stack, như VPC ID tài khoản khách hàng? **Parameter**. Mapping chỉ hợp khi mọi giá trị đã biết trước và hardcode.

---

### Slide 111 · CloudFormation – Parameters Settings
![Slide 111](images/slide-0111.png)

**🎙️ Theo bài giảng**
- `Type`: `String`, `Number`, `CommaDelimitedList`, `List<Number>`, AWS-specific parameter (giúp bắt giá trị sai, so với giá trị có thật trong account), `List<AWS-specific>`, SSM Parameter.
- Các thuộc tính khác: `Description`, `ConstraintDescription`, `MinLength`/`MaxLength`, `MinValue`/`MaxValue`, `Default`, `AllowedValues`, `AllowedPattern` (regex), `NoEcho`.
- Không cần thuộc hết. Điều cần nhớ: parameter không chỉ là string, có constraint và validation để dùng an toàn.

**➕ Bổ sung**
**Hiểu sâu hơn**
- **AWS-specific parameter** như `AWS::EC2::KeyPair::KeyName`, `AWS::EC2::VPC::Id`, `AWS::EC2::Subnet::Id` làm CFN kiểm tra giá trị có **tồn tại trong account/region** ngay lúc nhập, và console hiển thị dropdown.
- **SSM Parameter type** như `AWS::SSM::Parameter::Value<String>` đọc giá trị từ Parameter Store khi deploy. Với AMI dùng `AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>`.
- `NoEcho` che giá trị trong output của console/API, nhưng không mã hóa.

**Ví dụ**
```yaml
Parameters:
  LatestAmi:
    Type: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>
    Default: /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64
```
Mỗi lần update stack, giá trị AMI mới nhất được tra lại.

**Tình huống thi**
Muốn template luôn dùng AMI mới nhất mà không sửa code. Dùng **SSM public parameter** qua parameter type SSM. Hardcode AMI ID hoặc tự duy trì Mappings thì phải cập nhật tay.

---

### Slide 112 · CloudFormation – Parameters Example
![Slide 112](images/slide-0112.png)

**🎙️ Theo bài giảng**
- `AllowedValues`: parameter `InstanceType` chỉ cho t2.micro, t2.small, t2.medium, default t2.micro. Người dùng chọn từ dropdown nên có lựa chọn mà bạn vẫn kiểm soát.
- `NoEcho: true`: dùng cho password DB để giá trị không hiện ra ở đâu cả (kể cả log).

```yaml
Parameters:
  InstanceType:
    Type: String
    AllowedValues: [t2.micro, t2.small, t2.medium]
    Default: t2.micro
  DBPassword:
    Type: String
    NoEcho: true
```

**➕ Bổ sung**
- `NoEcho` chỉ che giá trị trong console/API describe. Không phải cơ chế quản lý secret: secret nên lấy từ Secrets Manager/SSM qua dynamic reference.
**Hiểu sâu hơn**
- `AllowedValues` hiển thị thành dropdown, `AllowedPattern` dùng regex, `MinLength`/`MaxLength`/`MinValue`/`MaxValue` giới hạn kích thước. Nếu vi phạm, stack không bắt đầu tạo.
- `NoEcho: true` che giá trị trong console, CLI `describe-stacks` (hiện `****`). Nhưng giá trị vẫn có thể nằm trong template nguồn, hay ở chỗ resource sử dụng (ví dụ `MasterUserPassword` của RDS có thể đọc được ở nơi khác).
- Cách tốt hơn cho secret: **dynamic reference** `{{resolve:secretsmanager:name:SecretString:password}}` hoặc `{{resolve:ssm-secure:...}}`. Hoặc để RDS tự quản lý secret.

**Ví dụ**
```yaml
MasterUserPassword: '{{resolve:secretsmanager:prod/db:SecretString:password}}'
```

**Tình huống thi**
Làm sao không để mật khẩu DB lộ trong template và log? Dùng Secrets Manager với dynamic reference. `NoEcho` một mình chưa đủ vì không bảo vệ nơi lưu trữ và không có rotation.

---

### Slide 113 · How to Reference a Parameter?
![Slide 113](images/slide-0113.png)

**🎙️ Theo bài giảng**
- Dùng `Fn::Ref`, trong YAML viết gọn là `!Ref`, để tham chiếu parameter ở bất kỳ đâu trong template.
- `!Ref` cũng tham chiếu **resource** khác: ví dụ `!Ref SSHSecurityGroup` trong `SecurityGroups` của EC2, `!Ref MyInstance` cho Elastic IP.
- Vì cùng cú pháp nên tên resource không được trùng tên parameter.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `Ref` có hai nghĩa: với **parameter** trả về giá trị nhập; với **resource** trả về giá trị mặc định của type (thường là physical ID). Docs mỗi resource ghi rõ.
- `Ref` cũng tạo ra **phụ thuộc ngầm**: resource được ref phải tạo xong trước.
- Trong chuỗi, dùng `!Sub "${Param}"` gọn hơn nhiều so với `!Join`.
- Vì tên parameter và logical ID resource cùng một không gian tên nên không được trùng nhau.

**Ví dụ**
```yaml
Resources:
  Sg:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: !Sub "SG for ${EnvType}"
  Vm:
    Type: AWS::EC2::Instance
    Properties:
      SecurityGroupIds: [!GetAtt Sg.GroupId]
```

**Tình huống thi**
Cần ARN của một resource (không phải ID) mà `Ref` chỉ trả ID/tên. Chọn `Fn::GetAtt` với attribute `Arn` (nếu resource hỗ trợ) thay vì ghép chuỗi tay.

---

### Slide 114 · CloudFormation – Pseudo Parameters
![Slide 114](images/slide-0114.png)

**🎙️ Theo bài giảng**
- **Pseudo parameters** có sẵn mặc định trong mọi template, không cần khai báo.
- `AWS::AccountId` (account ID), `AWS::Region`, `AWS::StackId`, `AWS::StackName`, `AWS::NotificationARNs`, `AWS::NoValue` (không trả giá trị).
- Hay dùng nhất là region và account ID: template tự biết mình ở region nào mà không phải hỏi người dùng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Pseudo parameter dùng bằng `!Ref "AWS::Region"`, không phải khai báo.
- `AWS::NoValue` dùng cùng `Fn::If` để **bỏ hẳn** một property khi điều kiện sai. `AWS::Partition` hữu ích khi viết ARN chạy được ở cả `aws`, `aws-cn`, `aws-us-gov`. `AWS::URLSuffix` trả `amazonaws.com` (hoặc `.com.cn`).
- Dùng `AWS::StackName` để đặt tên resource không đụng nhau giữa các stack.

**Ví dụ**
```yaml
BucketName: !Sub "logs-${AWS::AccountId}-${AWS::Region}"
Iops: !If [IsProd, 3000, !Ref "AWS::NoValue"]
```

**Tình huống thi**
Template cần tạo tên bucket duy nhất toàn cầu mà dùng được ở nhiều account/region. Ghép `AccountId` và `Region` bằng `!Sub`. Không cần parameter cho việc này.

---

## Bài: [DVA/SOA] CloudFormation - Mappings

### Slide 115 · CloudFormation – Mappings
![Slide 115](images/slide-0115.png)

**🎙️ Theo bài giảng**
- Mappings là biến cố định, mọi giá trị hardcode trong template. Hợp để phân biệt môi trường (dev/prod), region, loại AMI...
- Ví dụ `RegionMap`: key cấp 1 là region (us-east-1, us-west-1, eu-west-1), key cấp 2 là kiến trúc (HVM64, HVMG2), giá trị là AMI ID. AMI gắn với region nên rất hợp dùng mapping.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mapping là bảng hai tầng (top-level key → second-level key → giá trị). Tất cả giá trị phải là **literal**, không được dùng `!Ref` hay hàm bên trong Mappings.
- Hợp cho: AMI theo region, instance type theo môi trường, CIDR theo môi trường.
- Mapping nằm trong template nên thay đổi cần update template (khác parameter, đổi lúc chạy).

**Ví dụ**
```yaml
Mappings:
  EnvMap:
    dev:  {Type: t3.micro}
    prod: {Type: m5.large}
```
Chọn `!FindInMap [EnvMap, !Ref Env, Type]` theo parameter `Env`.

**Tình huống thi**
Muốn size instance tự động theo môi trường mà không để người dùng gõ tự do. Dùng **Mappings** + một parameter `Env` có `AllowedValues`. Chỉ dùng Parameter thì người dùng có thể chọn sai kích thước.

---

### Slide 116 · Accessing Mapping Values (Fn::FindInMap)
![Slide 116](images/slide-0116.png)

**🎙️ Theo bài giảng**
- `!FindInMap [MapName, TopLevelKey, SecondLevelKey]`. Ví dụ `!FindInMap [RegionMap, !Ref "AWS::Region", HVM64]`: pseudo parameter `AWS::Region` tự đổi theo region chạy template, nên luôn có đúng AMI cho đúng region và kiến trúc.

```yaml
ImageId: !FindInMap [RegionMap, !Ref "AWS::Region", HVM64]
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Cú pháp YAML: `!FindInMap [MapName, TopKey, SecondKey]`. Key có thể là `!Ref` tới parameter hoặc pseudo parameter.
- Nếu key không tồn tại, stack lỗi lúc tạo. Dùng `AllowedValues` ở parameter để tránh. Phiên bản mới của `Fn::FindInMap` hỗ trợ `DefaultValue` khi có transform `AWS::LanguageExtensions`.
- Dạng JSON đầy đủ: `{"Fn::FindInMap": ["RegionMap", {"Ref": "AWS::Region"}, "HVM64"]}`.

**Ví dụ**
```yaml
Mappings:
  RegionMap:
    us-east-1: {HVM64: ami-0aaaa}
    eu-west-1: {HVM64: ami-0bbbb}
Resources:
  Vm:
    Type: AWS::EC2::Instance
    Properties:
      ImageId: !FindInMap [RegionMap, !Ref "AWS::Region", HVM64]
```

**Tình huống thi**
Template chạy ở region không có trong RegionMap thì lỗi `Template error: Unable to get mapping`. Thêm region vào map, hoặc đổi sang SSM parameter để không phải duy trì.

---

### Slide 117 · When would you use Mappings vs. Parameters?
![Slide 117](images/slide-0117.png)

**🎙️ Theo bài giảng**
- **Mappings**: khi biết trước mọi giá trị có thể có và suy ra được từ region, AZ, account, môi trường (dev/prod)... Kiểm soát template an toàn hơn.
- **Parameters**: khi giá trị phụ thuộc vào ý người dùng lúc chạy, cần cho họ nhiều tự do nhất.

**➕ Bổ sung**
**Hiểu sâu hơn**
| Tiêu chí | Mappings | Parameters |
|---|---|---|
| Khi quyết định | Lúc viết template | Lúc deploy |
| Ai thay đổi | Tác giả template | Người deploy |
| Kiểm soát | Rất chặt, giá trị hardcode | Linh hoạt, dùng validation |
| Dùng hàm bên trong | Không | Có Default, constraint |

- Kết hợp cả hai là phổ biến: Parameter chọn khóa (`Env`), Mappings tra giá trị.
- Nếu giá trị lấy từ account hiện tại (VPC ID, key pair) thì dùng Parameter (AWS-specific), vì Mappings không biết được.

**Tình huống thi**
Đề: "giá trị khác nhau theo region và đã biết trước, muốn người dùng không phải nhập" → **Mappings** với `AWS::Region`. Đề: "người dùng chọn VPC của họ" → **Parameter** (`AWS::EC2::VPC::Id`).

---

## Bài: [DVA/SOA] CloudFormation - Outputs & Exports

### Slide 118 · CloudFormation – Outputs
![Slide 118](images/slide-0118.png)

**🎙️ Theo bài giảng**
- Section `Outputs` là tùy chọn. Nếu **export** thì stack khác import được.
- Giá trị xem được trên console hoặc CLI.
- Ví dụ: stack network export VPC ID và Subnet ID cho stack application dùng. Đây là cách cộng tác giữa các stack, để mỗi nhóm chuyên môn tự quản stack của mình.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `Outputs` có ba công dụng: hiển thị thông tin sau khi tạo (URL của ALB), đọc bằng script (`describe-stacks`), và **Export** để chia sẻ giữa các stack cùng region.
- Output có thể có `Condition`, nên chỉ xuất khi cần.
- Với stack lồng nhau (nested stack), output của stack con được stack cha đọc bằng `!GetAtt ChildStack.Outputs.Name`, không cần Export.

**Ví dụ**
```bash
aws cloudformation describe-stacks --stack-name net \
  --query "Stacks[0].Outputs[?OutputKey=='VpcId'].OutputValue" --output text
```
Pipeline có thể lấy VPC ID từ stack network cho bước sau.

**Tình huống thi**
Hai team muốn tách riêng stack network và stack app, app cần subnet ID của network. Dùng **Outputs + Export** ở stack network và `Fn::ImportValue` ở stack app. Không nên copy ID bằng tay vào parameter vì dễ sai và không có ràng buộc phụ thuộc.

---

### Slide 119 · CloudFormation – Outputs
![Slide 119](images/slide-0119.png)

**🎙️ Theo bài giảng**
- Template 1 tạo SSH security group, rồi có output tham chiếu nó, kèm khối `Export` đặt `Name`.
- Tên export phải **duy nhất trong một region**.

```yaml
Outputs:
  StackSSHSecurityGroup:
    Value: !Ref SSHSecurityGroup
    Export:
      Name: SSHSecurityGroup
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- `Export.Name` phải **duy nhất trong account + region**. Thực tế nên ghép tiền tố: `!Sub "${AWS::StackName}-VpcId"`.
- Export phạm vi chỉ trong **một region của một account**. Cross-region hoặc cross-account không dùng Export được, phải dùng parameter, SSM Parameter Store hoặc StackSets.
- Export tạo ràng buộc: chừng nào stack khác còn import, không xóa hoặc đổi giá trị export được.

**Ví dụ**
```yaml
Outputs:
  VpcId:
    Value: !Ref Vpc
    Export:
      Name: !Sub "${AWS::StackName}-VpcId"
```
```bash
aws cloudformation list-imports --export-name net-VpcId
```
Lệnh `list-imports` cho biết stack nào đang import.

**Tình huống thi**
Muốn chia sẻ giá trị giữa hai region khác nhau. Export/ImportValue **không** làm được. Cách làm: ghi vào SSM Parameter Store ở region đích hoặc truyền qua parameter.

---

### Slide 120 · CloudFormation – Outputs Cross-Stack Reference
![Slide 120](images/slide-0120.png)

**🎙️ Theo bài giảng**
- Template 2 dùng `Fn::ImportValue` để lấy security group ID đã export, ví dụ `- !ImportValue SSHSecurityGroup` trong `SecurityGroups` của EC2.
- Vì hai stack bị ràng buộc, **không thể xóa stack đã export** cho đến khi mọi stack import nó không còn tham chiếu.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `!ImportValue` nhận tên export (chuỗi, có thể là `!Sub`). Nó **không** lấy giá trị từ một stack cụ thể mà từ tên export.
- Khi update stack được import, nếu thay đổi làm export đổi giá trị thì CFN chặn. Bạn cần gỡ import ở stack kia trước.
- Cross-stack tạo **liên kết chặt**. Nếu cần ghép lỏng, lưu giá trị ở SSM Parameter Store và đọc bằng parameter type SSM.

**Ví dụ**
```yaml
Resources:
  Vm:
    Type: AWS::EC2::Instance
    Properties:
      SecurityGroupIds:
        - !ImportValue SSHSecurityGroup
```

**Tình huống thi**
Xóa stack network báo lỗi `Export ... cannot be deleted as it is in use by ...`. Cần xóa (hoặc update bỏ import) stack app trước, rồi mới xóa stack network.

**Bẫy thường gặp**
| | Cross-stack (Export/Import) | Nested stack |
|---|---|---|
| Quan hệ | Stack độc lập | Cha - con |
| Vòng đời | Tạo riêng | Quản lý qua stack cha |
| Truyền giá trị | Export + ImportValue | Parameter + `GetAtt ...Outputs` |

---

## Bài: [DVA/SOA] CloudFormation - Conditions

### Slide 121 · CloudFormation – Conditions
![Slide 121](images/slide-0121.png)

**🎙️ Theo bài giảng**
- Điều khiển việc tạo resource hoặc output theo điều kiện. Ví dụ stack prod có EBS volume còn stack dev thì không.
- Điều kiện hay dựa trên: môi trường (dev/test/prod), region, giá trị parameter. Condition có thể tham chiếu condition khác, parameter và mapping.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Conditions cho phép **một template phục vụ nhiều ngữ cảnh**: bật thêm resource ở prod, bỏ ở dev.
- Điều kiện đánh giá lúc tạo hoặc update stack, dựa trên parameter và pseudo parameter (không dựa trên resource khác).
- Dùng được cho: resource, output, và thuộc tính (qua `Fn::If`).

**Ví dụ**
Parameter `EnvType` (dev/prod). Prod có thêm EBS volume, Multi-AZ RDS và alarm. Dev bỏ để tiết kiệm.

**Tình huống thi**
Một template dùng cho cả dev lẫn prod, prod cần thêm read replica, dev thì không. Giải pháp tối thiểu: **Conditions** theo parameter. Tránh nhân bản hai template vì khó bảo trì.

**Bẫy thường gặp**
- Condition không thể tham chiếu resource, chỉ dùng parameter, mapping, pseudo parameter hoặc condition khác.
- Resource có condition `false` thì `!Ref` đến nó sẽ lỗi nếu nơi dùng không có condition cùng loại.

---

### Slide 122 · How to define a Condition
![Slide 122](images/slide-0122.png)

**🎙️ Theo bài giảng**
- Đặt tên (logical ID) tùy ý trong section `Conditions`, dùng các hàm `Fn::And`, `Fn::Equals`, `Fn::If`, `Fn::Not`, `Fn::Or`.
- Ví dụ `CreateProdResources` đúng khi `EnvType` bằng `prod`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Bốn hàm logic chính: `Fn::Equals` (so sánh hai giá trị), `Fn::Not` (phủ định), `Fn::And` và `Fn::Or` (2 đến 10 điều kiện). `Fn::If` dùng ngoài section Conditions, trong Resources/Outputs để chọn giá trị.
- Có thể ghép: condition này tham chiếu condition kia bằng `Condition: Name` trong `Fn::And`/`Fn::Or`.
- Tên condition là logical ID tùy ý.

**Ví dụ**
```yaml
Conditions:
  IsProd: !Equals [!Ref EnvType, prod]
  IsUsEast: !Equals [!Ref "AWS::Region", us-east-1]
  ProdInUsEast: !And [!Condition IsProd, !Condition IsUsEast]
  NotProd: !Not [!Condition IsProd]
```

**Tình huống thi**
Muốn tạo resource khi môi trường là prod **hoặc** staging. Dùng `Fn::Or` với hai `Fn::Equals`. Không có hàm `Fn::In` nên đừng chọn.

---

### Slide 123 · How to use a Condition
![Slide 123](images/slide-0123.png)

**🎙️ Theo bài giảng**
- Áp vào resource (hoặc output) bằng key `Condition`. Ví dụ `MountPoint` (type `AWS::EC2::VolumeAttachment`) chỉ được tạo khi `CreateProdResources` đúng.
- Thi không cần tự viết condition (quá nâng cao), chỉ cần biết nó tồn tại.

```yaml
Conditions:
  CreateProdResources: !Equals [!Ref EnvType, prod]
Resources:
  MountPoint:
    Type: AWS::EC2::VolumeAttachment
    Condition: CreateProdResources
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Gắn `Condition: Name` ở cấp resource hoặc output. Resource có condition false sẽ **không được tạo**.
- Với thuộc tính con dùng `Fn::If`: `!If [IsProd, valueIfTrue, valueIfFalse]`. Kết hợp `AWS::NoValue` để bỏ thuộc tính.
- Một resource phụ thuộc resource có condition thì thường cần cùng condition để tránh tham chiếu đến resource không tồn tại.

**Ví dụ**
```yaml
Resources:
  Vol:
    Type: AWS::EC2::Volume
    Condition: IsProd
    Properties:
      Size: 100
      AvailabilityZone: !GetAtt Vm.AvailabilityZone
  Vm:
    Type: AWS::EC2::Instance
    Properties:
      InstanceType: !If [IsProd, m5.large, t3.micro]
```

**Tình huống thi**
Template lỗi vì resource A (luôn tạo) `!Ref` resource B (có condition false). Sửa: cho A cũng dùng condition, hoặc dùng `Fn::If` + `AWS::NoValue` ở property tham chiếu B.

---

## Bài: [DVA/SOA] CloudFormation - Intrinsic Functions

### Slide 124 · CloudFormation – Intrinsic Functions
![Slide 124](images/slide-0124.png)

**🎙️ Theo bài giảng**
- Danh sách hàm: `Ref`, `Fn::GetAtt`, `Fn::FindInMap`, `Fn::ImportValue`, `Fn::Join`, `Fn::Sub`, `Fn::ForEach`, `Fn::ToJsonString`, hàm condition (`If`, `Not`, `Equals`...), `Fn::Base64`, `Fn::Cidr`, `Fn::GetAZs`, `Fn::Select`, `Fn::Split`, `Fn::Transform`, `Fn::Length`. Các hàm in xanh trên slide là loại phải biết; hàm nào chưa giảng thì tự tra docs.

**➕ Bổ sung**
- `!Sub` thay biến `${...}` trong chuỗi, `!Join` nối chuỗi bằng dấu phân cách. Hay dùng khi dựng ARN hoặc UserData.
**Hiểu sâu hơn**
- Intrinsic function là hàm built-in mà CloudFormation tính ra lúc deploy, vì template là khai báo tĩnh nên giá trị như ARN, ID, region chưa biết khi bạn viết. Có thể lồng hàm vào nhau (ví dụ `!Join` chứa `!GetAtt`), nhưng không phải hàm nào cũng lồng được ở mọi chỗ.
- Cú pháp YAML gọn dùng `!`, cú pháp đầy đủ là `Fn::Name:`. Riêng `Ref` đầy đủ là `Ref:`. JSON chỉ dùng được dạng đầy đủ.
- `Fn::Transform` gọi macro hoặc `AWS::Include`, `Fn::ForEach` (cần `Transform: AWS::LanguageExtensions`) lặp để sinh nhiều resource từ một danh sách.

**Ví dụ**
```yaml
UserData:
  Fn::Base64: !Sub |
    #!/bin/bash
    echo "Stack ${AWS::StackName} in ${AWS::Region}" > /tmp/info
```

**Tình huống thi**
Template cần truyền chuỗi chứa region và tên bucket vào UserData. Đáp án: `Fn::Base64` bọc `Fn::Sub`. `Fn::Join` cũng làm được nhưng dài dòng hơn; `Fn::Select` chỉ chọn phần tử từ list; `Fn::FindInMap` cần Mappings có sẵn.

**Bẫy thường gặp**
| Hàm | Dùng để |
|---|---|
| `Ref` | ID/giá trị mặc định của resource hoặc parameter |
| `Fn::GetAtt` | Attribute cụ thể của resource |
| `Fn::Sub` | Thay `${}` trong chuỗi |
| `Fn::Join` | Nối list bằng delimiter |
| `Fn::ImportValue` | Lấy giá trị export của stack khác |

---

### Slide 125 · Intrinsic Functions – Fn::Ref
![Slide 125](images/slide-0125.png)

**🎙️ Theo bài giảng**
- `Ref` với **parameter** trả về giá trị của parameter. Với **resource** trả về **physical ID** của resource (ví dụ EC2 instance ID).
- Viết gọn `!Ref`. Ví dụ subnet cần VPC: `VpcId: !Ref MyVPC`, `MyVPC` là resource hoặc parameter.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `Ref` trả về gì phụ thuộc loại resource, và đây là chỗ hay sai: EC2 instance trả instance ID, nhưng `AWS::SQS::Queue` trả URL, `AWS::SNS::Topic` trả ARN, `AWS::S3::Bucket` trả tên bucket. Muốn biết chính xác, đọc mục **Return values > Ref** của resource đó trong docs.
- Ngoài parameter và resource, `Ref` còn đọc được **pseudo parameter** như `AWS::Region`, `AWS::AccountId`, `AWS::StackName`, `AWS::StackId`, `AWS::Partition`, `AWS::NoValue`.
- `Ref` tạo dependency ngầm: resource được Ref sẽ tạo trước.

**Ví dụ**
```yaml
Parameters:
  Env: { Type: String, Default: dev }
Resources:
  Q:
    Type: AWS::SQS::Queue
    Properties:
      QueueName: !Sub "orders-${Env}"
Outputs:
  QueueUrl:
    Value: !Ref Q     # trả về URL của queue
```

**Tình huống thi**
Cần đưa ARN của SNS topic vào policy. `!Ref Topic` trả về ARN nên đủ dùng. Nhưng với SQS cần ARN thì phải dùng `!GetAtt Queue.Arn`, vì `Ref` chỉ ra URL.

---

### Slide 126 · Intrinsic Functions – Fn::GetAtt
![Slide 126](images/slide-0126.png)

**🎙️ Theo bài giảng**
- Attribute gắn với mọi resource bạn tạo. Muốn biết resource có attribute nào thì xem mục **Return values** trong docs: chỉ lấy được những gì AWS cho phép.
- EC2 instance: `Ref` trả instance ID. `GetAtt` lấy được `PrivateDnsName`, `PrivateIp`, `PublicDnsName`, `PublicIp`, `VpcId`.
- Ví dụ: tạo EC2 rồi tạo bản ghi CNAME Route 53 trỏ tới `!GetAtt EC2Instance.PublicDnsName`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `GetAtt` lấy attribute mà resource chỉ biết sau khi tạo xong, ví dụ `Arn`, `DomainName`, `Endpoint.Address`. Cú pháp: `!GetAtt LogicalId.Attribute` hoặc `Fn::GetAtt: [LogicalId, Attribute]`.
- Giống `Ref`, `GetAtt` tạo dependency ngầm nên CloudFormation tự tạo resource nguồn trước.
- Không thể `GetAtt` tới resource ở stack khác. Muốn vậy phải Output + Export rồi `ImportValue`, hoặc dùng `Fn::GetAtt` tới nested stack qua `Outputs.<Name>`.

**Ví dụ**
```yaml
Outputs:
  BucketArn:
    Value: !GetAtt MyBucket.Arn
  DbEndpoint:
    Value: !GetAtt MyDB.Endpoint.Address
  CfnDomain:
    Value: !GetAtt MyDistribution.DomainName
```

**Tình huống thi**
Cần endpoint của RDS để đưa vào cấu hình app. Đáp án: `GetAtt` thuộc tính `Endpoint.Address`. `Ref` của DBInstance chỉ trả tên DB instance identifier, không phải endpoint.

---

### Slide 127 · Intrinsic Functions – Fn::FindInMap
![Slide 127](images/slide-0127.png)

**🎙️ Theo bài giảng**
- Lấy giá trị từ một key của map trong `Mappings`: `!FindInMap [MapName, TopLevelKey, SecondLevelKey]` (đã dùng ở phần mappings).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mappings là bảng tra cứu tĩnh trong template. `FindInMap` tra theo 2 cấp key. Phù hợp khi giá trị biết trước và khác nhau theo region hay môi trường, ví dụ AMI ID theo region.
- Key có thể là hàm: `!Ref AWS::Region` hoặc `!Ref EnvType`. Nhưng giá trị bên trong Mappings thì phải là literal, không dùng `Ref` trong Mappings.
- Nếu key không tồn tại, create/update stack fail.

**Ví dụ**
```yaml
Mappings:
  RegionMap:
    us-east-1: { Type: t3.micro }
    ap-northeast-1: { Type: t3.small }
Resources:
  Web:
    Type: AWS::EC2::Instance
    Properties:
      InstanceType: !FindInMap [RegionMap, !Ref "AWS::Region", Type]
```

**Bẫy thường gặp**
| | Mappings | Parameters |
|---|---|---|
| Giá trị đến từ | Viết cứng trong template | Người dùng nhập lúc deploy |
| Hợp khi | Biết trước theo region/env | Cần người dùng quyết định |

---

### Slide 128 · Intrinsic Functions – Fn::ImportValue
![Slide 128](images/slide-0128.png)

**🎙️ Theo bài giảng**
- Import giá trị đã export ở stack khác. Ví dụ EC2 import security group ID có tên export `SSHSecurityGroup`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Cross-stack reference: stack A khai báo `Outputs` có `Export: Name`, stack B dùng `Fn::ImportValue` với đúng tên đó. Tên export phải duy nhất trong một region của một account.
- Hệ quả quan trọng: khi stack B đang import, **không xóa được stack A** và không sửa/xóa được giá trị export của A. Phải gỡ import ở B trước.
- Chỉ import trong cùng region. Khác region thì dùng parameter hoặc SSM Parameter Store.

**Ví dụ**
```yaml
# Stack network
Outputs:
  VpcId:
    Value: !Ref MyVPC
    Export: { Name: NetworkStack-VpcId }
# Stack app
Resources:
  SG:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: app
      VpcId: !ImportValue NetworkStack-VpcId
```

**Tình huống thi**
Xóa stack network báo lỗi "Export cannot be deleted as it is in use by ...". Đáp án: xóa hoặc update các stack đang import trước. Không nên mở rộng quyền IAM, vì đây không phải lỗi quyền.

---

### Slide 129 · Intrinsic Functions – Fn::Base64
![Slide 129](images/slide-0129.png)

**🎙️ Theo bài giảng**
- Đổi chuỗi sang Base64. Gần như chỉ dùng để truyền dữ liệu cho **UserData** của EC2.

**➕ Bổ sung**
**Hiểu sâu hơn**
- UserData của EC2 bắt buộc ở dạng Base64 trong API. CloudFormation không tự mã hóa nên bạn bọc script bằng `Fn::Base64`.
- Thường kết hợp `Fn::Sub` để chèn biến: `Fn::Base64: !Sub |`. Nếu dùng `!Sub` bên trong script bash có `${}` của bash, phải escape bằng `${!VAR}`.

**Ví dụ**
```yaml
UserData:
  Fn::Base64: !Sub |
    #!/bin/bash
    yum install -y aws-cfn-bootstrap
    /opt/aws/bin/cfn-init -s ${AWS::StackId} -r Web --region ${AWS::Region}
    echo "${!HOME}"   # in ra literal ${HOME}
```

**Bẫy thường gặp**
- Nhầm Base64 với mã hóa bảo mật: Base64 chỉ là encoding, ai đọc được UserData đều giải mã được. Không đặt secret vào UserData.
- Launch Template trong CloudFormation cũng cần UserData Base64.

---

### Slide 130 · Intrinsic Functions – Condition Functions
![Slide 130](images/slide-0130.png)

**🎙️ Theo bài giảng**
- Dùng khi tạo resource có điều kiện: `And`, `Equals`, `If`, `Not`, `Or`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Hàm condition dùng cùng section `Conditions`. Bạn định nghĩa condition có tên, rồi gắn vào resource bằng key `Condition:` hoặc dùng `Fn::If` trong property.
- `Fn::If` trả về một trong hai giá trị. Kết hợp `AWS::NoValue` để bỏ hẳn một property khi điều kiện sai.
- Condition gắn vào Output cũng được, để chỉ xuất output khi tạo resource đó.

**Ví dụ**
```yaml
Conditions:
  IsProd: !Equals [!Ref Env, prod]
Resources:
  ProdDB:
    Type: AWS::RDS::DBInstance
    Condition: IsProd
    Properties:
      MultiAZ: !If [IsProd, true, false]
      KmsKeyId: !If [IsProd, !Ref Key, !Ref "AWS::NoValue"]
```

**Tình huống thi**
Cùng một template cho dev và prod, prod cần thêm read replica. Đáp án: Parameter `Env` + Condition + gắn `Condition` vào resource replica. Không cần hai template riêng hay Mappings.

---

## Bài: [DVA/SOA] CloudFormation - Rollbacks

### Slide 131 · CloudFormation – Rollbacks
![Slide 131](images/slide-0131.png)

**🎙️ Theo bài giảng**
- Rất hay ra thi.
- **Create stack lỗi**: mặc định rollback hết (xóa mọi thứ đã tạo), chỉ đọc được log chứ không xem được resource. Có thể **tắt rollback** (preserve successfully provisioned resources) để giữ resource lại và troubleshoot. Khi đó vẫn phải xóa stack để dọn, và không update stack để sửa tiếp được.
- **Update stack lỗi**: mặc định tự rollback về trạng thái chạy tốt gần nhất, xóa những gì mới tạo. Lỗi xem trong log/events.
- **Rollback cũng lỗi**: thường do resource bị sửa tay. Phải tự sửa resource rồi gọi `ContinueUpdateRollback` (console, API hoặc CLI) để CloudFormation thử rollback lại.
- Demo: `trigger-failure.yaml` dùng AMI ID không tồn tại nên chắc chắn lỗi. Ở phần **Stack failure options** có *Roll back all stack resources* (mặc định) hoặc *Preserve successfully provisioned resources*. Với preserve, SSH security group đã tạo vẫn còn. Tạo stack `FailureOnUpdate` từ `just-ec2.yaml` rồi update bằng template lỗi: chọn rollback all thì các security group mới bị xóa; chọn preserve thì resource đã tạo thành công không bị rollback. Tùy mục đích mà chọn.

**➕ Bổ sung**
- Slide còn nêu **Rollback Trigger** (CloudWatch alarm kêu trong lúc update thì rollback) và nested stack rollback cùng root stack như một khối. Hai ý này không được thầy nhắc kỹ trong bài.
- Trạng thái hay gặp: `ROLLBACK_COMPLETE` (create lỗi, chỉ còn cách xóa stack), `UPDATE_ROLLBACK_FAILED` (dùng `ContinueUpdateRollback`).

```
aws cloudformation continue-update-rollback --stack-name my-stack
```
**Hiểu sâu hơn**
- Rollback giữ cho stack luôn ở trạng thái nhất quán. Create lỗi thì không có "trạng thái tốt trước đó" nên xóa sạch, ra `ROLLBACK_COMPLETE`. Update lỗi thì quay về template cũ, ra `UPDATE_ROLLBACK_COMPLETE`.
- Khi `UPDATE_ROLLBACK_FAILED`, `ContinueUpdateRollback` có thể kèm `--resources-to-skip` để bỏ qua resource không rollback được (sau đó trạng thái resource có thể lệch template, cần xử lý tay).
- Rollback Trigger: CloudWatch alarm được giám sát trong lúc update và một khoảng sau đó (monitoring time, tối đa 180 phút). Alarm vào ALARM thì rollback.

**Ví dụ**
```
aws cloudformation create-stack --stack-name dbg --template-body file://t.yaml \
  --on-failure DO_NOTHING
aws cloudformation continue-update-rollback --stack-name prod \
  --resources-to-skip OldBucket
```

**Tình huống thi**
Update stack fail ở `UPDATE_ROLLBACK_FAILED` vì ai đó xóa tay một security group. Đáp án: tạo lại/sửa resource rồi `ContinueUpdateRollback` (hoặc skip resource). Xóa stack không phải bước đầu, và update lại stack không được khi đang ở trạng thái này.

| Trạng thái | Làm gì |
|---|---|
| `ROLLBACK_COMPLETE` | Chỉ có thể xóa stack |
| `UPDATE_ROLLBACK_COMPLETE` | Update lại bình thường |
| `UPDATE_ROLLBACK_FAILED` | `ContinueUpdateRollback` |

---

## Bài: [DVA/SOA] CloudFormation - Service Role

### Slide 132 · CloudFormation – Service Role
![Slide 132](images/slide-0132.png)

**🎙️ Theo bài giảng**
- Service role là IAM role dành riêng cho CloudFormation, cho phép nó tạo/update/xóa resource của stack thay bạn.
- Dùng khi muốn user được thao tác stack nhưng không có quyền trực tiếp lên các resource. Hợp nguyên tắc **least privilege**: user chỉ cần quyền `cloudformation:*` và `iam:PassRole`, không cần cả bộ quyền tạo resource.
- Ví dụ: service role có quyền S3 nên CloudFormation tạo được bucket dù user không có quyền S3.
- Demo: trong IAM tạo role cho service CloudFormation, gắn `AmazonS3FullAccess`. Khi tạo stack, mục **Permissions** có ô IAM role (tùy chọn). Không chọn thì dùng quyền cá nhân; chọn role thì mọi thao tác stack dùng role đó. Role chỉ có S3 mà stack tạo EC2 thì sẽ fail.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mặc định CloudFormation dùng quyền của người gọi. Có service role thì nó assume role đó (trust policy cho `cloudformation.amazonaws.com`) để tạo resource. Role được gắn với stack và dùng lại cho các lần update/delete sau, trừ khi bạn chỉ định role khác.
- Tách vai: team platform tạo role có quyền rộng, developer chỉ cần `iam:PassRole` cho role đó và quyền CloudFormation. Developer không tự tạo được resource ngoài phạm vi template.

**Ví dụ**
```json
{
  "Effect": "Allow",
  "Action": "iam:PassRole",
  "Resource": "arn:aws:iam::111122223333:role/cfn-service-role",
  "Condition": {"StringEquals": {"iam:PassedToService": "cloudformation.amazonaws.com"}}
}
```
```
aws cloudformation create-stack --stack-name app --template-body file://t.yaml \
  --role-arn arn:aws:iam::111122223333:role/cfn-service-role
```

**Tình huống thi**
Developer cần deploy stack tạo EC2, RDS nhưng công ty cấm cấp quyền EC2/RDS cho developer. Đáp án: service role + quyền `iam:PassRole`. Cấp permission boundary hay SCP không giải quyết việc "ủy quyền cho CloudFormation".

---

## Bài: [DVA/SOA] CloudFormation - Capabilities

### Slide 133 · CloudFormation Capabilities
![Slide 133](images/slide-0133.png)

**🎙️ Theo bài giảng**
- `CAPABILITY_IAM` và `CAPABILITY_NAMED_IAM`: bắt buộc khi template tạo/update resource IAM (user, role, group, policy...). Dùng `NAMED_IAM` nếu IAM resource có tên tự đặt, ngược lại dùng `CAPABILITY_IAM`. Mục đích là xác nhận tường minh rằng bạn biết CloudFormation sẽ tạo IAM resource.
- `CAPABILITY_AUTO_EXPAND`: khi template dùng **macro** hoặc **nested stack**. Xác nhận rằng template có thể thay đổi trước khi deploy.
- `InsufficientCapabilitiesException` nghĩa là template cần capability nhưng bạn chưa xác nhận. Chạy lại và thêm capability (một tham số trong API call hoặc tick một ô trên console).
- Demo: `3-capabilities.yaml` tạo IAM role tên `MyCustomRoleName` với `AmazonEC2FullAccess`. Ở bước cuối console có ô acknowledge "might create IAM resources with custom names"; không tick thì submit fail.

```
aws cloudformation deploy --template-file t.yaml --stack-name demo --capabilities CAPABILITY_NAMED_IAM
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Capability là cơ chế "ký xác nhận" để tránh deploy template có tác động nhạy cảm mà bạn không biết.
- Quy tắc chọn: IAM resource không đặt tên tường minh → `CAPABILITY_IAM`. Có đặt `RoleName`, `UserName`... → `CAPABILITY_NAMED_IAM`. Template có `Transform` (macro, SAM) hoặc nested stack → `CAPABILITY_AUTO_EXPAND`.
- Với change set, bạn phải truyền capability cả lúc `create-change-set`, và cả lúc `execute` thì không cần thêm.

**Ví dụ**
```
aws cloudformation create-stack --stack-name s --template-body file://t.yaml \
  --capabilities CAPABILITY_NAMED_IAM CAPABILITY_AUTO_EXPAND
```

**Tình huống thi**
Pipeline CodePipeline deploy template SAM, lỗi `InsufficientCapabilitiesException`. Đáp án: thêm `CAPABILITY_AUTO_EXPAND` (và `CAPABILITY_IAM` nếu SAM tạo role) vào action CloudFormation, trường Capabilities.

| Capability | Khi nào |
|---|---|
| `CAPABILITY_IAM` | IAM resource không có tên tự đặt |
| `CAPABILITY_NAMED_IAM` | IAM resource có tên tự đặt |
| `CAPABILITY_AUTO_EXPAND` | Macro / nested stack |

---

## Bài: [DVA/SOA] CloudFormation - Deletion Policy

### Slide 134 · CloudFormation – DeletionPolicy Delete
![Slide 134](images/slide-0134.png)

**🎙️ Theo bài giảng**
- `DeletionPolicy` điều khiển chuyện gì xảy ra với resource khi nó bị bỏ khỏi template hoặc khi stack bị xóa. Là lớp an toàn thêm để giữ hoặc backup resource.
- Mặc định là `Delete` (không cần khai báo, có thể ghi tường minh).
- **Ngoại lệ S3**: `Delete` chỉ thành công khi bucket rỗng, nếu không thì xóa fail. Cách xử lý: xóa hết object bằng tay, hoặc dùng **custom resource** để tự empty bucket trước.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `DeletionPolicy` là thuộc tính cấp resource (ngang hàng với `Type`, `Properties`), áp dụng khi resource bị xóa vì xóa stack hoặc vì bị bỏ khỏi template.
- `Delete` là mặc định, trừ vài loại có mặc định khác (ví dụ `AWS::RDS::DBCluster` mặc định `Snapshot` nếu không khai báo). Thiếu chắc chắn thì khai báo tường minh.
- Lỗi hay gặp: `DELETE_FAILED` do S3 bucket còn object. Giải pháp tự động: Lambda custom resource empty bucket.

**Ví dụ**
```yaml
LogBucket:
  Type: AWS::S3::Bucket
  DeletionPolicy: Delete
```

**Bẫy thường gặp**
Stack xóa không được vì bucket chưa rỗng. Đáp án thi: dùng custom resource để empty bucket, không đổi sang `Retain` nếu yêu cầu là bucket phải bị xóa.

---

### Slide 135 · CloudFormation – DeletionPolicy Retain
![Slide 135](images/slide-0135.png)

**🎙️ Theo bài giảng**
- `Retain` giữ resource lại khi xóa stack. Ví dụ DynamoDB table muốn giữ dữ liệu. Áp dụng cho mọi loại resource.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `Retain` làm resource tách khỏi CloudFormation: stack xóa xong nhưng resource vẫn sống và vẫn tính tiền. Events ghi `DELETE_SKIPPED`.
- Cũng áp dụng khi bạn bỏ resource khỏi template rồi update stack: resource vẫn còn.
- Dùng cho dữ liệu quan trọng: DynamoDB table, S3 bucket chứa log pháp lý, KMS key.

**Ví dụ**
```yaml
OrdersTable:
  Type: AWS::DynamoDB::Table
  DeletionPolicy: Retain
  UpdateReplacePolicy: Retain
  Properties: { ... }
```

**Tình huống thi**
Công ty muốn giữ S3 bucket sau khi xóa stack, với ít thay đổi nhất. Đáp án: `DeletionPolicy: Retain`. Termination protection chặn xóa cả stack, không phải giải pháp "xóa stack nhưng giữ bucket".

---

### Slide 136 · CloudFormation – DeletionPolicy Snapshot
![Slide 136](images/slide-0136.png)

**🎙️ Theo bài giảng**
- `Snapshot` tạo một snapshot cuối cùng rồi mới xóa resource. Hỗ trợ: EBS volume, ElastiCache Cluster, ElastiCache ReplicationGroup, RDS DBInstance, DBCluster, Redshift, Neptune, DocumentDB (có thể còn nữa). Rất hữu ích cho backup.
- Demo `deletionpolicy.yaml`: security group `Retain` và EBS volume `Snapshot`. Xóa stack: Events báo security group **DELETE_SKIPPED** nên vẫn còn, phải xóa tay. EBS volume bị xóa nhưng có một snapshot 1 GB được tạo trước. Dọn thủ công cả snapshot lẫn security group.

```yaml
MyDB:
  Type: AWS::RDS::DBInstance
  DeletionPolicy: Snapshot
```

**➕ Bổ sung**
- Có thêm `RetainExceptOnCreate`, và `UpdateReplacePolicy` quyết định số phận resource cũ khi bị replace lúc update.
**Hiểu sâu hơn**
- `Snapshot` chỉ dùng được với resource có khái niệm snapshot. Resource khác khai báo `Snapshot` sẽ bị từ chối.
- Snapshot được tạo trước khi xóa, và snapshot đó **không thuộc stack**, nên tồn tại sau khi stack xóa và vẫn tính phí lưu trữ.
- Khác với `Retain`: Snapshot xóa resource thật (hết tính phí compute), chỉ giữ bản backup.

**Ví dụ**
```yaml
DataVolume:
  Type: AWS::EC2::Volume
  DeletionPolicy: Snapshot
  UpdateReplacePolicy: Snapshot
  Properties:
    AvailabilityZone: !GetAtt Web.AvailabilityZone
    Size: 100
```

**Bẫy thường gặp**
| Policy | Resource sau khi xóa stack |
|---|---|
| `Delete` | Bị xóa |
| `Retain` | Còn nguyên, bạn tự quản |
| `Snapshot` | Bị xóa, còn snapshot cuối |

`UpdateReplacePolicy` áp dụng khi resource bị **replace trong lúc update**, còn `DeletionPolicy` áp dụng khi **xóa**. Hai việc khác nhau.

---

## Bài: [DVA/SOA] CloudFormation - Stack Policy

### Slide 137 · CloudFormation – Stack Policies
![Slide 137](images/slide-0137.png)

**🎙️ Theo bài giảng**
- Mặc định mọi action update được phép trên mọi resource. Stack policy là **JSON document** quy định action update nào được phép trên resource nào, để bảo vệ khỏi update ngoài ý muốn.
- Ví dụ: statement 1 `Allow Update:*` trên tất cả, statement 2 `Deny Update:*` trên `ProductionDatabase`.
- Khi đã đặt stack policy, **mọi resource mặc định được bảo vệ**; cần `Allow` tường minh cho resource nào được phép update.
- Thi chỉ cỡ một câu.

```json
{
  "Statement": [
    {"Effect": "Allow", "Action": "Update:*", "Principal": "*", "Resource": "*"},
    {"Effect": "Deny", "Action": "Update:*", "Principal": "*",
     "Resource": "LogicalResourceId/ProductionDatabase"}
  ]
}
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Stack policy bảo vệ resource khỏi **update** (không phải xóa stack). Nó áp dụng cho mọi người, kể cả admin, và nằm ở cấp stack.
- Khi cần cố ý update resource đang bị chặn, dùng tạm một **override stack policy** cho lần update đó, không sửa policy vĩnh viễn.
- Có thể lọc theo loại resource bằng `Condition` với `ResourceType`, ví dụ chặn mọi `AWS::RDS::DBInstance`.

**Ví dụ**
```
aws cloudformation set-stack-policy --stack-name prod \
  --stack-policy-body file://policy.json
aws cloudformation update-stack --stack-name prod --template-body file://t.yaml \
  --stack-policy-during-update-body file://allow-all.json
```

**Tình huống thi**
Muốn ngăn mọi update vô tình làm replace database production trong stack, nhưng vẫn update được resource khác. Đáp án: stack policy Deny `Update:Replace`/`Update:*` cho resource DB. IAM deny cũng có thể ngăn nhưng chỉ cho từng user; stack policy chặn ở mức stack với mọi principal.

---

## Bài: [DVA/SOA] CloudFormation - Termination Protection

### Slide 138 · CloudFormation – Termination Protection
![Slide 138](images/slide-0138.png)

**🎙️ Theo bài giảng**
- Dùng `TerminationProtection` để chặn xóa stack nhầm. Bật trong console bằng Edit termination protection > Activate.
- Khi bật, thử Delete sẽ báo lỗi, phải tắt trước (cần có quyền chỉnh) rồi mới xóa được.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Termination protection chặn API `DeleteStack`. Nó không ngăn update, và không ngăn xóa tài nguyên bên trong qua cách khác.
- Với nested stack, nested stack kế thừa termination protection từ root stack.
- Mặc định tắt. Nên bật cho stack production.

**Ví dụ**
```
aws cloudformation update-termination-protection \
  --stack-name prod --enable-termination-protection
```

**Bẫy thường gặp**
| Cơ chế | Chặn cái gì |
|---|---|
| Termination protection | Xóa stack |
| Stack policy | Update resource |
| `DeletionPolicy: Retain` | Mất resource khi xóa stack |

Thi: "chặn người dùng xóa nhầm stack" → Termination protection. "Chặn update vào DB" → Stack policy.

---

## Bài: [DVA/SOA] CloudFormation - Custom Resources

### Slide 139 · CloudFormation – Custom Resources
![Slide 139](images/slide-0139.png)

**🎙️ Theo bài giảng**
- Dùng để: định nghĩa resource CloudFormation chưa hỗ trợ; logic provisioning riêng cho thứ nằm ngoài CloudFormation (on-premises, third-party); chạy script tùy ý ở các pha create/update/delete qua Lambda. Ví dụ hay ra thi: Lambda dọn sạch S3 bucket trước khi bucket bị xóa.
- Type là `Custom::MyCustomResourceTypeName` (được khuyến nghị) hoặc `AWS::CloudFormation::CustomResource`. Backend là **Lambda** (phổ biến nhất) hoặc **SNS topic**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Custom resource là điểm mở rộng: CloudFormation gọi code của bạn ở 3 pha **Create, Update, Delete** và chờ kết quả. Code có thể trả dữ liệu về (`Data`) để template dùng qua `!GetAtt`.
- Ngoài ví dụ empty bucket còn: lấy AMI ID mới nhất, đăng ký domain/DNS ngoài AWS, tạo resource của SaaS bên thứ ba, seed dữ liệu vào DynamoDB.
- Với Lambda-backed, nếu Lambda không phản hồi thì stack treo đến hết timeout (mặc định 1 giờ cho custom resource), nên luôn xử lý lỗi và luôn gửi response.

**Ví dụ**
```yaml
GetAmi:
  Type: Custom::LatestAmi
  Properties:
    ServiceToken: !GetAtt AmiLookupFn.Arn
    Arch: arm64
# dùng: !GetAtt GetAmi.ImageId
```

**Tình huống thi**
Xóa stack lỗi do S3 bucket còn object. Đáp án: Lambda-backed custom resource xử lý sự kiện `Delete` để empty bucket. DeletionPolicy `Retain` giữ bucket chứ không giải quyết yêu cầu xóa.

---

### Slide 140 · How to define a Custom Resource?
![Slide 140](images/slide-0140.png)

**🎙️ Theo bài giảng**
- `ServiceToken` là nơi CloudFormation gửi request: ARN của Lambda hoặc SNS. Bắt buộc và **phải cùng region**.
- Các property khác là input data cho Lambda (tùy chọn).

```yaml
EmptyBucket:
  Type: Custom::S3Cleanup
  Properties:
    ServiceToken: !GetAtt CleanupFunction.Arn
    BucketName: !Ref MyBucket
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Request gửi tới Lambda gồm các field: `RequestType` (Create/Update/Delete), `ResponseURL`, `StackId`, `RequestId`, `ResourceType`, `LogicalResourceId`, `ResourceProperties` (các property bạn khai báo), và `PhysicalResourceId` (có ở Update/Delete).
- Trên Update, `OldResourceProperties` cũng được gửi để so sánh.
- Nếu đổi `PhysicalResourceId` ở response khi Update, CloudFormation coi là replace và sẽ gửi tiếp Delete cho ID cũ.
- ServiceToken khác region thì lỗi, vì vậy với template đa region cần Lambda ở từng region.

**Ví dụ**
```json
{
  "RequestType": "Delete",
  "ResponseURL": "https://...presigned-s3-url...",
  "StackId": "arn:aws:cloudformation:...",
  "LogicalResourceId": "EmptyBucket",
  "ResourceProperties": { "BucketName": "my-bucket" }
}
```

---

### Slide 141 · Use Case – Delete content from an S3 bucket
![Slide 141](images/slide-0141.png)

**🎙️ Theo bài giảng**
- Không xóa được bucket không rỗng; phải xóa hết object trước.
- Luồng: delete stack → custom resource gọi Lambda → Lambda gọi API xóa hết object → CloudFormation mới xóa bucket thành công. Đây là use case phổ biến nhất.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Điểm mấu chốt: custom resource phải **được tạo sau bucket và bị xóa trước bucket**. Vì delete đi ngược thứ tự create, cho custom resource phụ thuộc vào bucket (`!Ref` bucket ở property hoặc `DependsOn`). Khi xóa stack, custom resource xóa trước, Lambda chạy empty bucket, rồi bucket xóa.
- Lambda role cần quyền `s3:ListBucket` và `s3:DeleteObject` (và `s3:ListBucketVersions`, `s3:DeleteObjectVersion` nếu bucket bật versioning).

**Ví dụ**
```yaml
EmptyBucket:
  Type: Custom::EmptyBucket
  Properties:
    ServiceToken: !GetAtt CleanupFn.Arn
    BucketName: !Ref MyBucket   # tạo dependency: bucket tạo trước, xóa sau
```

**Tình huống thi**
Bucket có versioning, Lambda chỉ xóa object hiện hành nên bucket vẫn không xóa được. Đáp án: Lambda phải xóa cả các version và delete marker. Hay bị bỏ sót.

---

## Bài: CloudFormation - Custom Resources - Hands On

### Slide 142 · Custom Resources – How does it work?
![Slide 142](images/slide-0142.png)

**🎙️ Theo bài giảng**
- Template developer viết template có custom resource, backend là Lambda hoặc SNS.
- CloudFormation gửi request chứa tham số và một **S3 pre-signed URL**. Lambda/SNS không trả lời trực tiếp: nó thực hiện API call tùy ý rồi upload response JSON lên pre-signed URL. CloudFormation chờ response từ S3 đó.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Luồng: (1) CloudFormation tạo S3 pre-signed URL, (2) gửi request tới Lambda/SNS, (3) Lambda làm việc, (4) PUT một JSON lên URL, (5) CloudFormation đọc JSON và tiếp tục.
- JSON response bắt buộc có `Status` (`SUCCESS` hoặc `FAILED`), `PhysicalResourceId`, `StackId`, `RequestId`, `LogicalResourceId`. Có thể kèm `Data` (cặp key/value cho `GetAtt`) và `Reason` (khi FAILED).
- Vì sao dùng S3 pre-signed URL: backend không cần quyền gọi CloudFormation, nhưng vẫn gửi được kết quả. Cho phép backend nằm ngoài AWS.

**Tình huống thi**
Custom resource treo rất lâu rồi fail ở Delete. Nguyên nhân thường gặp: Lambda lỗi/timeout trước khi gửi response. Cách phòng: bọc try/catch, luôn gửi response (thư viện `cfn-response` hoặc `crhelper`).

| Backend | Ghi chú |
|---|---|
| Lambda | Phổ biến, `cfn-response` có sẵn khi code inline (ZipFile) |
| SNS | Một hệ thống khác nhận message rồi tự PUT response |

---

### Slide 143 · Hands-On: Lambda-backed Custom Resource
![Slide 143](images/slide-0143.png)

**🎙️ Theo bài giảng**
- Mục tiêu demo: Lambda dọn bucket trước khi bị xóa.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Bài này gom toàn bộ cơ chế của custom resource vào một ví dụ. Xem kỹ ba điểm: (1) trả response cho mọi `RequestType`, (2) `PhysicalResourceId` ổn định, (3) execution role đủ quyền.
- `cfn-response` chỉ có sẵn khi code Lambda viết inline trong template bằng `ZipFile`. Nếu dùng package S3 thì phải tự đóng gói thư viện.

**Ví dụ**
```python
import boto3, cfnresponse
def handler(event, context):
    try:
        if event["RequestType"] == "Delete":
            b = boto3.resource("s3").Bucket(event["ResourceProperties"]["BucketName"])
            b.objects.all().delete()
        cfnresponse.send(event, context, cfnresponse.SUCCESS, {})
    except Exception as e:
        cfnresponse.send(event, context, cfnresponse.FAILED, {"Error": str(e)})
```

### Các bước demo chính
- Template gồm: S3 bucket (tên từ parameter), custom resource với `ServiceToken` là `!GetAtt LambdaFunction.Arn` (kèm tên bucket làm input), Lambda Python và execution role có quyền logs, list bucket, delete object.
- Handler đọc `RequestType`: nếu `Delete` thì xóa mọi object rồi gửi SUCCESS về CloudFormation; Create/Update thì chỉ trả thành công. Module `cfn-response` gửi response lên S3 tạm giúp bạn khỏi tự viết.
- Tạo stack (tick acknowledge IAM), upload vài file vào bucket cho nó không rỗng. Xóa stack: Lambda chạy, bucket được dọn rồi bị xóa. Không có custom resource thì xóa fail.
- CloudWatch Logs hiện event Create, rồi Delete cùng pre-signed URL và response body SUCCESS. Thứ tự xóa: custom resource, Lambda, S3 bucket.
- Không cần đào sâu code, chỉ cần hiểu ý tưởng.

- Mở CloudWatch Logs của Lambda khi xóa stack: tìm event `Delete` và dòng response lên pre-signed URL để thấy rõ luồng. Nếu stack treo, thường là Lambda lỗi trước khi gửi response.
- Thử tắt đoạn code xóa object rồi xóa stack, sẽ thấy `DELETE_FAILED` ở bucket. Cách này giúp nhớ lý do dùng custom resource.
- Gán timeout Lambda đủ dài (ví dụ vài chục giây) và thêm `try/except` luôn gọi `cfnresponse.send`, kể cả khi lỗi.

---

## Bài: [DVA/SOA] CloudFormation - Dynamic References

### Slide 144 · CloudFormation – Dynamic References
![Slide 144](images/slide-0144.png)

**🎙️ Theo bài giảng**
- Tham chiếu giá trị lưu ở **SSM Parameter Store** và **Secrets Manager** ngay trong template. CloudFormation lấy giá trị lúc create/update/delete.
- Ví dụ: lấy master password của RDS từ Secrets Manager.
- Cú pháp `{{resolve:service-name:reference-key}}`. Hỗ trợ `ssm` (giá trị plaintext), `ssm-secure` (SecureString) và `secretsmanager`.

**➕ Bổ sung**
- Khác parameter kiểu SSM (`AWS::SSM::Parameter::Value<String>`): dynamic reference được resolve lúc deploy và không hiện giá trị trong template.
**Hiểu sâu hơn**
- Dynamic reference được resolve bởi CloudFormation trong lúc deploy. Giá trị secret không lưu trong template và không hiện ở console/describe-stacks với `ssm-secure` và `secretsmanager`.
- `ssm-secure` chỉ dùng được cho một số property hỗ trợ; không dùng được trong mọi chỗ (ví dụ không hợp với Outputs).
- Nếu không chỉ định version, mỗi lần stack update, CloudFormation lấy giá trị mới nhất ở thời điểm đó. Chỉ định version để cố định.

**Ví dụ**
```yaml
Resources:
  DB:
    Type: AWS::RDS::DBInstance
    Properties:
      MasterUsername: '{{resolve:secretsmanager:prod/db:SecretString:username}}'
      MasterUserPassword: '{{resolve:secretsmanager:prod/db:SecretString:password}}'
```

**Bẫy thường gặp**
| | Dynamic reference | SSM parameter type |
|---|---|---|
| Khai báo ở | Trực tiếp trong property | Mục Parameters |
| Hỗ trợ secret | Có (`ssm-secure`, `secretsmanager`) | Không cho SecureString |
| Hiện giá trị trong console | Không với secret | Có thể hiện |

---

### Slide 145 · CloudFormation – Dynamic References
![Slide 145](images/slide-0145.png)

**🎙️ Theo bài giảng**
- Ba cú pháp cụ thể:
  - `{{resolve:ssm:parameter-name:version}}`
  - `{{resolve:ssm-secure:parameter-name:version}}`
  - `{{resolve:secretsmanager:secret-id:secret-string:json-key:version-stage:version-id}}`

```yaml
MasterUserPassword: '{{resolve:secretsmanager:MySecret:SecretString:password}}'
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Ghi nhớ thứ tự thành phần của `secretsmanager`: `secret-id`, `secret-string`, `json-key`, `version-stage`, `version-id`. Phần sau cùng có thể bỏ.
- `secret-id` dùng tên hoặc ARN. Nếu secret ở account khác, bắt buộc dùng full ARN.
- Version stage mặc định `AWSCURRENT`, nên thường không cần ghi. Khi rotate, update stack sau đó sẽ lấy password mới.

**Ví dụ**
```yaml
# Lấy cả JSON key
'{{resolve:secretsmanager:prod/db:SecretString:password}}'
# Lấy tham số SSM, version 3
'{{resolve:ssm:/app/prod/endpoint:3}}'
# SecureString
'{{resolve:ssm-secure:/app/prod/dbpass:1}}'
```

**Tình huống thi**
Yêu cầu: không lưu password trong template, và CloudFormation tự lấy lúc deploy. Đáp án: dynamic reference tới Secrets Manager hoặc SSM `ssm-secure`. Parameter `NoEcho` vẫn buộc người dùng nhập password lúc deploy nên không đạt "không ai biết".

---

### Slide 146 · CloudFormation, Secrets Manager & RDS – Option 1: ManageMasterUserPassword
![Slide 146](images/slide-0146.png)

**🎙️ Theo bài giảng**
- (slide không được giảng riêng) Slide nói về cách cho RDS/Aurora có password quản lý bởi Secrets Manager. Option 1: đặt `ManageMasterUserPassword`, RDS/Aurora tự tạo secret admin ngầm trong Secrets Manager và tự lo việc rotation.

**➕ Bổ sung**
- Với option này không phải tự đặt `MasterUserPassword`. Chỉ cần `ManageMasterUserPassword: true` trên `AWS::RDS::DBInstance`/`DBCluster`.
**Hiểu sâu hơn**
- Option 1 là cách gọn nhất: RDS tự tạo secret và quản lý rotation, mặc định theo chu kỳ 7 ngày. Bạn không bao giờ thấy password trong template.
- Secret do RDS tạo nằm trong account của bạn, được mã hóa bằng KMS (mặc định `aws/secretsmanager`, hoặc chỉ định `MasterUserSecret.KmsKeyId`).
- Không dùng cùng lúc với `MasterUserPassword`; hai thuộc tính loại trừ nhau.

**Ví dụ**
```yaml
DB:
  Type: AWS::RDS::DBInstance
  Properties:
    Engine: mysql
    DBInstanceClass: db.t3.micro
    AllocatedStorage: 20
    MasterUsername: admin
    ManageMasterUserPassword: true
```

**Tình huống thi**
"Ít công sức vận hành nhất để quản lý và rotate master password của RDS bằng CloudFormation." Đáp án: `ManageMasterUserPassword`. Option 2 (secret tự tạo + Lambda rotation) đạt yêu cầu nhưng nhiều bước hơn.

---

### Slide 147 · CloudFormation, Secrets Manager & RDS – Option 2: Dynamic Reference
![Slide 147](images/slide-0147.png)

**🎙️ Theo bài giảng**
- (slide không được giảng riêng) Option 2 gồm 3 bước: (1) tạo secret (sinh password ngẫu nhiên) bằng resource Secrets Manager, (2) tham chiếu secret đó trong RDS DB instance bằng dynamic reference, (3) link secret với DB instance (`AWS::SecretsManager::SecretTargetAttachment`) để bật rotation.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Option 2 cho bạn kiểm soát đầy đủ: tự định nghĩa secret, quy tắc sinh password, cấu hình rotation.
- Ba resource: `AWS::SecretsManager::Secret` (có `GenerateSecretString`), `AWS::RDS::DBInstance` (dùng dynamic reference tới secret), `AWS::SecretsManager::SecretTargetAttachment` (gắn secret vào DB để Secrets Manager biết đích rotate), thêm `AWS::SecretsManager::RotationSchedule` nếu cần rotate.
- Thứ tự phụ thuộc: secret trước, DB sau, attachment cuối. `Ref`/dynamic reference tạo thứ tự này, attachment tham chiếu cả hai.

**Ví dụ**
```yaml
DbSecret:
  Type: AWS::SecretsManager::Secret
  Properties:
    GenerateSecretString:
      SecretStringTemplate: '{"username":"admin"}'
      GenerateStringKey: password
      PasswordLength: 24
      ExcludeCharacters: '"@/\'
Attach:
  Type: AWS::SecretsManager::SecretTargetAttachment
  Properties:
    SecretId: !Ref DbSecret
    TargetId: !Ref DB
    TargetType: AWS::RDS::DBInstance
```

---

## Bài: [SOA] CloudFormation - User Data

### Slide 148 · User Data in EC2 for CloudFormation
![Slide 148](images/slide-0148.png)

**🎙️ Theo bài giảng**
- User data đặt được ở console, và cũng đặt được trong template. Điều quan trọng là truyền toàn bộ script qua `Fn::Base64`.
- Log của user data nằm ở `/var/log/cloud-init-output.log`.
- Demo `0-user-data.yaml`: EC2 trong AZ chỉ định, security group mở SSH/HTTP khai báo ngay sau, `UserData: Fn::Base64: |` (dấu `|` là multi-line string) chạy `dnf update`, cài và start/enable httpd, tạo `index.html`. Mở public IP thấy "Hello World from user data".
- Kết nối bằng EC2 Instance Connect, `cat /var/log/cloud-init-output.log` thấy từng lệnh và kết quả (tổng khoảng 34 giây).
- Lưu ý: nếu script lỗi, web server không chạy nhưng CloudFormation vẫn báo thành công. Phải có cách nối kết quả user data với CloudFormation (bài sau).

```yaml
UserData:
  Fn::Base64: |
    #!/bin/bash
    dnf update -y
    dnf install -y httpd
    systemctl start httpd
    systemctl enable httpd
```

**➕ Bổ sung**
- User data chạy với quyền root, mặc định chỉ chạy một lần ở lần boot đầu.
**Hiểu sâu hơn**
- User data chạy bởi cloud-init lúc boot đầu. CloudFormation chỉ biết EC2 đã **launch** (trạng thái running) chứ không biết script trong đó chạy xong hay lỗi.
- Nếu đổi `UserData` trong template rồi update stack, với EC2 instance thường thì đây là thay đổi cần **replacement** (instance mới), vì UserData chỉ chạy lúc boot. Với một số trường hợp (instance đã stop) thì chỉ update. Kiểm tra bảng "Update requires" của property.
- Giới hạn kích thước user data là 16 KB (trước khi mã hóa Base64).

**Tình huống thi**
Stack `CREATE_COMPLETE` nhưng web server không chạy. Đáp án: user data lỗi mà CloudFormation không biết. Khắc phục: `cfn-signal` + `CreationPolicy`. Xem log `/var/log/cloud-init-output.log`.

**Bẫy thường gặp**
| | User data | cfn-init |
|---|---|---|
| Kiểu | Script bash | Khai báo (metadata) |
| Idempotent | Không tự có | Có thể |
| Báo kết quả cho CFN | Không | Qua cfn-signal |
| Update khi đổi | Thường replace instance | Có thể chạy lại bằng cfn-hup |

---

## Bài: [SOA] CloudFormation - cfn-init

### Slide 149 · The Problems with EC2 User Data
![Slide 149](images/slide-0149.png)

**🎙️ Theo bài giảng**
- User data là bash script, nên có các vấn đề: cấu hình instance rất lớn thì khó quản, muốn đổi trạng thái instance mà không terminate/tạo lại, script khó đọc, và không biết script có thành công không.
- Giải pháp: **CloudFormation helper scripts**. Đây là các script Python có sẵn trên Amazon Linux AMI, hoặc cài bằng `yum`/`dnf` trên AMI khác. Bốn script quan trọng: `cfn-init`, `cfn-signal`, `cfn-get-metadata`, `cfn-hup`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Bốn helper script và vai trò:
  - `cfn-init`: đọc `AWS::CloudFormation::Init` và cấu hình instance.
  - `cfn-signal`: báo thành công/thất bại về CloudFormation.
  - `cfn-get-metadata`: lấy metadata của resource để dùng trong script.
  - `cfn-hup`: daemon kiểm tra metadata đổi để chạy lại hook (update cấu hình mà không thay instance).
- Chúng cài ở `/opt/aws/bin`, gói tên `aws-cfn-bootstrap`. Instance cần gọi được endpoint CloudFormation (qua internet/NAT hoặc VPC endpoint).

**Tình huống thi**
Cần thay cấu hình của EC2 đang chạy khi update stack mà không tạo lại instance. Đáp án: `cfn-hup` + cfn-init với Metadata. User data chỉ chạy lần boot đầu nên không đạt yêu cầu.

| Script | Chức năng |
|---|---|
| `cfn-init` | Áp cấu hình |
| `cfn-signal` | Báo kết quả |
| `cfn-hup` | Phát hiện thay đổi và chạy lại |
| `cfn-get-metadata` | Đọc metadata |

---

### Slide 150 · AWS::CloudFormation::Init
![Slide 150](images/slide-0150.png)

**🎙️ Theo bài giảng**
- Khối init nằm trong `Metadata` của resource. Một config gồm các phần, chạy theo thứ tự:
  - `packages`: tải và cài app đóng gói sẵn (MySQL, PHP...) trên Linux/Windows.
  - `groups`: định nghĩa user group. `users`: định nghĩa user và group của họ.
  - `sources`: tải file/archive đặt lên EC2.
  - `files`: tạo file trên EC2, nội dung inline hoặc kéo từ URL.
  - `commands`: chạy một chuỗi lệnh.
  - `services`: khởi chạy danh sách service (sysvinit).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Thứ tự áp dụng trong một config trên Linux: `packages` → `groups` → `users` → `sources` → `files` → `commands` → `services`. Nên cần file cấu hình có trước khi `services` start.
- `commands` chạy theo thứ tự chữ cái tên key. Có `test` (chỉ chạy nếu test thành công) và `ignoreErrors`.
- Có thể chia nhiều config và dùng `configSets` để chọn thứ tự chạy, ví dụ `[install, configure]`.

**Ví dụ**
```yaml
Metadata:
  AWS::CloudFormation::Init:
    configSets:
      default: [install, configure]
    install:
      packages:
        yum: { httpd: [] }
    configure:
      files:
        /var/www/html/index.html:
          content: "hello"
          mode: "000644"
          owner: apache
          group: apache
      services:
        sysvinit:
          httpd: { enabled: "true", ensureRunning: "true" }
```

---

### Slide 151 · CloudFormation – cfn-init
![Slide 151](images/slide-0151.png)

**🎙️ Theo bài giảng**
- `cfn-init` đọc và thực thi metadata của resource: cài package, tạo file, start service. Giúp cấu hình EC2 phức tạp trở nên dễ đọc.
- EC2 truy vấn CloudFormation để lấy init data. `AWS::CloudFormation::Init` phải nằm trong Metadata của resource. Log ở `/var/log/cfn-init.log`.
- Demo `cfn-init.yaml`: user data cập nhật `aws-cfn-bootstrap` rồi gọi `cfn-init -s <StackId> -r MyInstance --region <AWS::Region>`; `-r` là logical ID của resource chứa Metadata, báo lỗi nếu fail. Khối init cài `httpd` (yum), tạo `index.html` (kèm mode), chạy lệnh echo, và `services` bật `httpd` với `enabled` và `ensureRunning`. Dễ đọc hơn nhiều so với script bash.
- Debug trên instance: `/var/log/cloud-init.log` chỉ cho biết cfn-init có chạy; `/var/log/cfn-init.log` cho chi tiết các bước; `/var/log/cfn-init-cmd.log` cho output của từng lệnh. Lỗi thì xem log này.
- Hạn chế: chưa biết cfn-init thành công hay không và chưa báo cho CloudFormation (bài sau).

```yaml
Metadata:
  AWS::CloudFormation::Init:
    config:
      packages:
        yum: { httpd: [] }
      services:
        sysvinit:
          httpd: { enabled: "true", ensureRunning: "true" }
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- cfn-init chạy khai báo: nó kiểm tra trạng thái hiện tại rồi áp. Chạy lại cho kết quả như nhau, nên an toàn hơn bash script ngẫu hứng.
- Để chạy configSet cụ thể: `cfn-init -c configSetName`.
- Nó cần quyền gọi API: instance lấy metadata qua CloudFormation endpoint. Nếu Metadata có tham chiếu S3/authentication (`AWS::CloudFormation::Authentication`) thì cần role phù hợp.

**Ví dụ**
```
/opt/aws/bin/cfn-init -v --stack ${AWS::StackName} --resource Web \
  --configsets default --region ${AWS::Region}
```

**Bẫy thường gặp**
| File log | Nội dung |
|---|---|
| `/var/log/cloud-init.log` | cloud-init có chạy user data |
| `/var/log/cloud-init-output.log` | Output của user data |
| `/var/log/cfn-init.log` | Chi tiết cfn-init |
| `/var/log/cfn-init-cmd.log` | Output các `commands` |

---

## Bài: [SOA] CloudFormation - cfn-signal & Wait Condition

### Slide 152 · CloudFormation – cfn-signal & Wait Conditions
![Slide 152](images/slide-0152.png)

**🎙️ Theo bài giảng**
- `cfn-signal` báo cho CloudFormation resource tạo thành công hay thất bại. Quy ước chạy ngay sau `cfn-init`.
- Phải định nghĩa **WaitCondition**: chặn template đến khi nhận được signal. Gắn kèm **CreationPolicy** (cũng dùng được trên EC2 và ASG) có `ResourceSignal` với `Timeout` và `Count`. `Count` > 1 nếu mong nhiều signal.
- Luồng: CloudFormation launch EC2, EC2 chạy cfn-init lấy init data, rồi cfn-signal gửi kết quả về WaitCondition.
- Demo: user data lưu exit code của cfn-init vào `init_status`, rồi `cfn-signal` gửi giá trị đó về stack và resource `SampleWaitCondition`. WaitCondition là resource không vật lý, timeout 2 phút, count 1. Khi EC2 đã `CREATE_COMPLETE`, WaitCondition vẫn `CREATE_IN_PROGRESS` đến khi nhận SUCCESS, rồi stack mới hoàn tất. Mở IP thấy "hello world".

**➕ Bổ sung**
- Với EC2/ASG thường gắn `CreationPolicy` trực tiếp vào resource thay vì tạo WaitCondition riêng.

```
/opt/aws/bin/cfn-signal -e $init_status --stack ${AWS::StackName} --resource MyInstance --region ${AWS::Region}
```
**Hiểu sâu hơn**
- Vấn đề: EC2 được coi là "tạo xong" ngay khi running, khi script còn chạy. `CreationPolicy` làm resource ở `CREATE_IN_PROGRESS` đến khi nhận đủ `Count` signal thành công hoặc hết `Timeout`.
- Timeout dùng định dạng ISO 8601 duration, ví dụ `PT5M`. Nhận signal FAILURE hoặc hết giờ thì resource `CREATE_FAILED` và stack rollback.
- `CreationPolicy` hoạt động với EC2, ASG và WaitCondition. WaitCondition + WaitConditionHandle dùng cho tình huống signal đến từ bên ngoài, không gắn trực tiếp vào resource.

**Ví dụ**
```yaml
Web:
  Type: AWS::EC2::Instance
  CreationPolicy:
    ResourceSignal:
      Count: 1
      Timeout: PT5M
```

**Tình huống thi**
ASG 3 instance, muốn stack chỉ thành công khi cả 3 cấu hình xong. Đáp án: `CreationPolicy` trên ASG với `Count: 3` + `cfn-signal` từ mỗi instance. Với update ASG dùng `UpdatePolicy` (rolling/replacing update). Không dùng `DependsOn`, vì chỉ kiểm soát thứ tự tạo.

---

## Bài: [SOA] CloudFormation - cfn-signal Failures

### Slide 153 · Wait Condition Didn't Receive the Required Number of Signals from an Amazon EC2 Instance
![Slide 153](images/slide-0153.png)

**🎙️ Theo bài giảng**
- Câu hỏi thi hay gặp. Các nguyên nhân/cách kiểm tra:
  - AMI không có helper scripts: cài thêm vào instance.
  - Kiểm tra output của `cfn-init` và `cfn-signal` qua log (`/var/log/cloud-init.log`, `/var/log/cfn-init.log`).
  - Muốn vào instance xem log thì phải **tắt rollback on failure**, nếu không CloudFormation xóa instance lỗi ngay.
  - Instance phải có Internet để nói chuyện với CloudFormation: instance ở private subnet cần NAT device, ở public subnet cần Internet gateway. Kiểm tra bằng `curl -I https://aws.amazon.com`.
- Demo `cfn-signal-failure`: trong init `commands` có `echo boom` rồi `exit 1`. cfn-init fail nên `init_status` = 1, cfn-signal gửi lỗi. Khoảng 30 giây sau khi instance create complete, WaitCondition trả `CREATE_FAILED` (nhận failure signal), toàn bộ stack rollback và xóa.
- Muốn debug thì ở **Stack failure options** chọn *Preserve successfully provisioned resources* để giữ instance, vào EC2 Instance Connect xem log tìm nguyên nhân. Rất hữu ích khi phát triển.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Lỗi này nghĩa là signal không đến được CloudFormation trước timeout. Quy trình kiểm tra: (1) AMI có helper scripts? (2) cfn-init/cfn-signal có lỗi trong log? (3) instance có mạng ra CloudFormation endpoint? (4) `--resource`/`--stack`/`--region` trong cfn-signal có đúng? (5) Timeout có đủ dài?
- Dùng `--on-failure DO_NOTHING` (CLI) hoặc *Preserve successfully provisioned resources* (console) để giữ instance và vào xem log.
- Instance trong private subnet không có NAT thì có thể dùng **VPC endpoint** cho CloudFormation thay vì NAT.

**Ví dụ**
```
aws cloudformation create-stack --stack-name dbg \
  --template-body file://t.yaml --on-failure DO_NOTHING
# vào instance rồi:
curl -I https://cloudformation.us-east-1.amazonaws.com
tail -n 50 /var/log/cfn-init.log
```

**Tình huống thi**
EC2 trong private subnet, stack timeout chờ signal. Đáp án: thêm NAT gateway (hoặc VPC endpoint cho CloudFormation) và route table. Tăng `Timeout` không giúp nếu instance không có đường tới CloudFormation.

---

## Bài: [SOA] CloudFormation - Nested Stacks

### Slide 154 · CloudFormation – Nested Stacks
![Slide 154](images/slide-0154.png)

**🎙️ Theo bài giảng**
- Nested stack là stack nằm trong stack khác. Dùng để tách các pattern lặp lại hoặc thành phần chung (cấu hình load balancer, security group dùng chung) ra stack riêng rồi gọi từ stack khác.
- Là **best practice**, tốt cho tái sử dụng.
- Muốn update nested stack thì **luôn update parent (root) stack**. Nested stack có thể lồng tiếp nested stack khác, sâu bao nhiêu cũng được.
- Demo `nestedstacks.yaml`: có resource `EC2::KeyPair` thường, và `myStack` type `AWS::CloudFormation::Stack` với `TemplateURL` trỏ tới template LAMP (JSON). Template con có parameter (KeyName, DBName, DBUser có constraint, password `NoEcho`, InstanceType có `AllowedValues`), Mappings, EC2 với `CloudFormation::Init` cài mysql/httpd/php, `CreationPolicy` với `ResourceSignal`. Parent truyền parameter cho nested stack và lấy output (`WebsiteURL`).
- Khi tạo phải tick `CAPABILITY_IAM` và `CAPABILITY_AUTO_EXPAND` (vì nested stack làm template mở rộng). Console hiện nested stack có nhãn **NESTED**. Kết quả: trang PHP chạy, kết nối được database localhost.
- Không update hay xóa nested stack trực tiếp; update template của parent, xóa parent thì nested stack bị xóa theo.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Nested stack là resource `AWS::CloudFormation::Stack` với `TemplateURL` (template phải nằm ở S3) và `Parameters` truyền xuống. Giá trị trả lên qua `!GetAtt ChildStack.Outputs.Name`.
- Cây stack có **root stack** ở trên cùng. Update root: CloudFormation tự tìm nested stack nào đổi (template trên S3 đổi) và update chúng.
- Hữu ích khi vượt giới hạn kích thước template (51,200 byte khi gửi trực tiếp, 1 MB từ S3) hoặc 500 resource mỗi stack.

**Ví dụ**
```yaml
Resources:
  Network:
    Type: AWS::CloudFormation::Stack
    Properties:
      TemplateURL: https://s3.amazonaws.com/my-bkt/network.yaml
      Parameters: { Cidr: 10.0.0.0/16 }
  App:
    Type: AWS::CloudFormation::Stack
    Properties:
      TemplateURL: https://s3.amazonaws.com/my-bkt/app.yaml
      Parameters: { VpcId: !GetAtt Network.Outputs.VpcId }
```

**Tình huống thi**
Template vượt giới hạn resource/kích thước, và nhiều stack dùng chung một thành phần như ALB. Đáp án: nested stack. Lưu ý: update nested stack phải thông qua root stack.

---

### Slide 155 · Cross Stacks vs. Nested Stacks
![Slide 155](images/slide-0155.png)

**🎙️ Theo bài giảng**
- **Cross stack**: hợp khi các stack có vòng đời khác nhau. Dùng Outputs Export và `Fn::ImportValue`. Dùng khi cần chia sẻ giá trị cho nhiều stack (ví dụ VPC ID: VPC stack export, các App stack import).
- **Nested stack**: hợp khi component cần tái sử dụng (ví dụ cách cấu hình ALB chuẩn). Nested stack chỉ có ý nghĩa với stack cấp cao hơn, **không được chia sẻ**. App stack có RDS, ASG, ELB stack riêng; thêm một app stack khác thì có bộ stack con riêng.
- Tùy ngữ cảnh mà biết dùng loại nào.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Chọn theo hai câu hỏi: "Vòng đời có khác nhau không?" và "Có nhiều stack dùng chung không?".
- Cross stack tạo liên kết lỏng: stack tiêu thụ chỉ phụ thuộc giá trị export. Nhưng stack được import bị khóa (không xóa/đổi export).
- Nested stack tạo liên kết chặt: cha và con triển khai, rollback và xóa cùng nhau.

**Ví dụ**
Công ty có một VPC dùng chung cho 10 app: dùng cross stack (VPC stack export `VpcId`, mỗi app import). Mỗi app cần một bộ ALB cấu hình giống nhau riêng: dùng nested stack với template ALB chung.

| | Cross stack | Nested stack |
|---|---|---|
| Cơ chế | `Export` + `ImportValue` | Resource `AWS::CloudFormation::Stack` |
| Vòng đời | Độc lập | Gắn với root |
| Chia sẻ | Nhiều stack dùng chung 1 giá trị | Mỗi parent có bản riêng |
| Capability | Không cần thêm | `CAPABILITY_AUTO_EXPAND` có thể cần |

**Tình huống thi**
"Network team quản lý VPC riêng, app team import ID VPC." Đáp án: cross-stack. Nested không hợp vì team khác quản lý vòng đời khác nhau.

---

## Bài: [SOA] CloudFormation - Depends On

### Slide 156 · CloudFormation – DependsOn
![Slide 156](images/slide-0156.png)

**🎙️ Theo bài giảng**
- `DependsOn` chỉ định thứ tự tạo resource: resource này chỉ được tạo sau khi resource nêu trong `DependsOn` tạo xong. Dùng với mọi resource.
- Ví dụ EC2 và RDS: nếu không có `DependsOn: DBInstance` thì hai cái tạo cùng lúc; có thì DB tạo trước, thành công rồi mới tạo EC2.
- CloudFormation tự suy ra dependency khi dùng `!Ref` hoặc `!GetAtt`. Khi hai resource không liên kết bằng hai hàm này thì dùng `DependsOn`.
- Demo `5-dependson.yml`: S3 bucket `DependsOn: MyEC2Instance`. Events cho thấy bucket chỉ bắt đầu tạo sau khi EC2 `CREATE_COMPLETE`. Khi xóa thì ngược lại: xóa bucket xong mới terminate EC2.

```yaml
MyBucket:
  Type: AWS::S3::Bucket
  DependsOn: MyEC2Instance
```

**➕ Bổ sung**
**Hiểu sâu hơn**
- Dependency ngầm (từ `Ref`/`GetAtt`) đã sắp thứ tự. `DependsOn` dùng khi quan hệ chỉ có về mặt logic: ví dụ app cần DB sẵn sàng, hoặc EIP cần Internet Gateway đã gắn vào VPC.
- Khai báo nhiều: `DependsOn: [A, B]`. Không được tạo vòng tròn (circular dependency) nếu không CloudFormation báo lỗi.
- Khi xóa, thứ tự ngược lại: resource phụ thuộc xóa trước.
- Nếu bạn dùng `DependsOn` chỉ để chờ ứng dụng sẵn sàng thì không đủ: `DependsOn` chờ resource ở trạng thái complete, không chờ script chạy xong. Dùng `CreationPolicy` cho việc đó.

**Ví dụ**
```yaml
Eip:
  Type: AWS::EC2::EIP
  DependsOn: GatewayAttachment
  Properties: { InstanceId: !Ref Web }
```

**Tình huống thi**
Template lỗi vì EIP tạo trước khi IGW gắn vào VPC. Đáp án: `DependsOn` trên attachment. Hai resource không có `Ref`/`GetAtt` với nhau nên CloudFormation không tự biết thứ tự.

---

## Bài: StackSets - Warning

(Không có transcript. Bài chỉ là ghi chú trước phần StackSets.)

---

## Bài: [SOA] CloudFormation - StackSets

### Slide 157 · CloudFormation – StackSets
![Slide 157](images/slide-0157.png)

**🎙️ Theo bài giảng**
- StackSets tạo/update/xóa stack trên **nhiều account và region** chỉ với một thao tác/một template.
- **Administrator account** tạo StackSet. **Target account** là nơi stack instance được tạo/update/xóa từ StackSet.
- Khi update StackSet, mọi stack instance ở mọi account và region đều được cập nhật.
- Có thể áp dụng lên mọi account trong AWS Organizations.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Một stack bình thường chỉ sống trong 1 account + 1 region. StackSet là "bản mẫu" nằm ở administrator account; mỗi cặp (account, region) được deploy thì sinh ra một **stack instance**, bên trong là một stack thường do StackSet quản lý.
- Mỗi lần create/update/delete StackSet là một **StackSet operation**, chạy lần lượt qua các target theo deployment options (concurrency, failure tolerance).
- Stack instance có thể ở trạng thái `CURRENT`, `OUTDATED` hoặc `INOPERABLE` (thường do delete lỗi).

**Ví dụ**
Công ty có 20 account và cần bật AWS Config + một IAM role kiểm toán ở 3 region. Thay vì chạy template 60 lần, tạo 1 StackSet, chọn account/region đích, deploy một lần.
```
aws cloudformation create-stack-set --stack-set-name baseline \
  --template-body file://baseline.yaml --capabilities CAPABILITY_NAMED_IAM
aws cloudformation create-stack-instances --stack-set-name baseline \
  --accounts 111111111111 222222222222 --regions eu-west-1 us-east-1
```

**Tình huống thi**
Cần triển khai cùng một template tới nhiều account và region, và cập nhật tập trung. Đáp án: **StackSets**. Nested stacks chỉ nằm trong một account/region. Copy template thủ công hoặc script lặp không có quản lý tập trung và không theo dõi trạng thái từng instance.

---

### Slide 158 · CloudFormation – StackSets Permission Models
![Slide 158](images/slide-0158.png)

**🎙️ Theo bài giảng**
- **Self-managed**: bạn tự tạo IAM role có trust relationship ở cả administrator và target account. Role ở admin là `AWSCloudFormationStackSetAdministrationRole`, trust tới role `AWSCloudFormationStackSetExecutionRole` ở mỗi target. Deploy được tới bất kỳ account nào bạn tạo được role.
- **Service-managed**: dùng AWS Organizations, StackSets tự tạo IAM role thay bạn. Cần bật **trusted access** với Organizations và **all features**. Có **automatic deployments** cho account thêm vào organization sau này.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Hai model chỉ khác nhau ở **cách StackSets có quyền** vào target account. Template bạn deploy thì như nhau.
- Self-managed: bạn tự tạo role ở từng target. Phù hợp khi không dùng Organizations hoặc cần deploy vào account ngoài organization.
- Service-managed: StackSets tự lo role, chỉ cần bật trusted access. Deploy theo **OU**, và bật **automatic deployment** thì account mới gia nhập OU tự nhận stack, account rời OU thì stack bị gỡ (tùy cấu hình retain).

**Ví dụ (cấu hình create-stack-set)**
```
# self-managed
aws cloudformation create-stack-set --stack-set-name s1 \
  --template-body file://t.yaml \
  --administration-role-arn arn:aws:iam::111111111111:role/AWSCloudFormationStackSetAdministrationRole \
  --execution-role-name AWSCloudFormationStackSetExecutionRole
# service-managed
aws cloudformation create-stack-set --stack-set-name s2 \
  --template-body file://t.yaml --permission-model SERVICE_MANAGED \
  --auto-deployment Enabled=true,RetainStacksOnAccountRemoval=false
```

**Tình huống thi**
"Mọi account mới trong organization phải tự nhận baseline stack." Đáp án: **service-managed + automatic deployments**. Self-managed không có tự động cho account mới, bạn phải tạo role và chạy lại thủ công.

**So sánh**
| | Self-managed | Service-managed |
|---|---|---|
| Role | Bạn tạo | StackSets tạo |
| Cần Organizations | Không | Có (all features, trusted access) |
| Auto deploy account mới | Không | Có |
| Đích | Danh sách account | OU hoặc account trong org |

---

### Slide 159 · StackSets with AWS Organizations
![Slide 159](images/slide-0159.png)

**🎙️ Theo bài giảng**
- Tự deploy stack instance tới account mới trong organization (ví dụ một stack chuẩn chạy trên mọi account ngay khi account được tạo).
- Có thể **delegate** quản trị StackSets cho member account vì lý do bảo mật và governance.
- Trusted access với Organizations phải bật trước thì delegated administrator mới deploy được tới các account do Organizations quản lý.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Trusted access cho phép service CloudFormation StackSets hoạt động trong organization. Bật từ management account (console StackSets hoặc `enable-aws-organizations-access`).
- Delegated administrator: một member account được đăng ký làm admin StackSets (qua `register-delegated-administrator` của Organizations). Mục đích là management account không phải là nơi chạy workload hay tạo stack hàng ngày, giảm rủi ro.
- Khi dùng delegated admin, khi tạo StackSet chọn **Delegated administrator account** thay vì management account. Chỉ service-managed permission mới dùng được kiểu delegate này.

**Ví dụ**
Team platform có account riêng "platform-tools". Management account đăng ký account này làm delegated admin cho `member.org.stacksets.cloudformation.amazonaws.com`. Từ đó team platform tạo và update StackSets tới các OU mà không cần vào management account.

**Tình huống thi**
"Không muốn dùng management account để quản lý StackSets, nhưng vẫn deploy tới toàn organization." Đáp án: **delegated administrator** cho StackSets, kèm trusted access. Tạo IAM user trong management account không giải quyết yêu cầu tách quyền.

---

### Slide 160 · StackSets with AWS Organizations
![Slide 160](images/slide-0160.png)

**🎙️ Theo bài giảng**
- Sơ đồ tổng kết: AWS Organization, (delegated) administrator account tạo StackSet và quản lý stack instance tới các member account thuộc các OU (Prod, Dev). Nếu bật tính năng tự deploy, account mới trong OU nhận stack instance tự động.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Đọc sơ đồ theo thứ tự: (1) administrator account tạo StackSet với template; (2) chọn target là OU; (3) StackSets tạo stack instance trong từng member account/region; (4) account mới vào OU thì được tự deploy khi automatic deployment bật.
- Deploy tới OU nghĩa là tới **mọi account trong OU đó (và OU con)** tại thời điểm deploy cộng account vào sau nếu auto deployment bật.
- Có thể dùng account filter (include/exclude) để loại trừ hoặc chỉ chọn một số account trong OU.

**Tình huống thi**
Prod OU cần guardrail như CloudTrail trail và Config rule ở mọi account, kể cả account tạo sau này. Đáp án: StackSet service-managed trỏ tới Prod OU, bật automatic deployment. Distractor: Control Tower-less script chạy theo lịch, hoặc SCP (SCP chỉ chặn hành động, không tạo resource).

---

## Bài: [SOA] CloudFormation - Create StackSets - Hands On

### Slide 161 · Hands-On: StackSets
![Slide 161](images/slide-0161.png)

**🎙️ Theo bài giảng**
- Mục tiêu: dùng StackSets bật **AWS Config** trên nhiều region trong cùng account, để theo dõi cấu hình resource theo thời gian.

**➕ Bổ sung**
**Hiểu sâu hơn**
- AWS Config theo dõi thay đổi cấu hình theo từng region. Muốn bao phủ nhiều region phải bật ở từng region, đây là bài toán điển hình cho StackSets.
- Hai tham số quyết định tốc độ và an toàn: **Maximum concurrent accounts** (số account chạy cùng lúc) và **Failure tolerance** (số account được phép lỗi trước khi dừng operation). Đặt failure tolerance thấp khi deploy lên môi trường prod.
- **Region concurrency**: `Sequential` deploy lần lượt từng region theo thứ tự, `Parallel` chạy các region cùng lúc.

**Tình huống thi**
"Deploy lên 100 account, nếu hơn 2 account lỗi thì phải dừng." Đáp án: đặt **failure tolerance = 2**. Max concurrent accounts chỉ điều khiển tốc độ, không phải ngưỡng dừng.

### Các bước demo chính
- Chuẩn bị self-managed permissions (một account vừa là admin vừa là target): (1) deploy template tạo **StackSet administration role** (assume bởi CloudFormation, được phép assume role tên `AWSCloudFormationStackSetExecutionRole`). (2) Deploy template tạo **execution role** với parameter administrator account ID, có AdministratorAccess. Với nhiều target account phải deploy template này ở từng account (trừ khi dùng Organizations). Cả hai cần tick acknowledge IAM.
- Menu bên trái CloudFormation có Stacks, StackSets và Drifts.
- Template `enable AWS Config` là ví dụ tổng hợp: `Metadata` với `AWS::CloudFormation::Interface` (nhóm parameter), parameter có `AllowedValues`, nhiều **Conditions** lồng nhau (And/Not), **Mappings** đổi frequency thành giá trị hợp lệ, S3 bucket `DeletionPolicy: Retain`, bucket policy dùng `!Sub` và pseudo parameter partition, SNS topic có condition, config recorder `DependsOn` bucket policy, và dùng `Fn::If` với `AWS::NoValue` để bỏ property.
- Tạo StackSet `demo StackSets`: chọn IAM admin role ARN và tên execution role, chọn account (hoặc OU nếu dùng Organizations) và region (eu-central-1, eu-west-1).
- **Deployment options**: *maximum concurrent accounts*, *failure tolerance* (số stack được phép lỗi trước khi cả deployment fail), *region concurrency* (tuần tự hoặc song song). Chọn parallel để nhanh.
- Có StackSet operation đang chạy và 2 stack instance (eu-central-1, eu-west-1). Vào từng region thấy stack do StackSet tạo, hoàn tất thì operation succeeded.

- Thứ tự deploy hai role quan trọng: administration role trước, execution role sau (execution role tin cậy admin account ID). Sai trust thì operation fail với lỗi assume role.
- Khi tạo StackSet, kiểm tra tab **Operations** và **Stack instances** để xem lỗi của từng instance (Status reason).
- Với region đã chọn, nhớ AWS Config recorder chỉ được có một recorder mỗi region mỗi account; nếu đã bật tay thì StackSet sẽ lỗi.

---

## Bài: [SOA] CloudFormation - Update StackSets - Hands On

### Các bước demo chính
- Actions > **Add stacks to StackSet**: thêm account và region mới (ví dụ London), giữ deployment options, có thể override giá trị parameter.
- Một operation mới tạo thêm stack instance; tab Stack instances cho biết nơi stack đã được deploy.

**➕ Bổ sung**
- Thêm account/region mới dùng **Add stacks to StackSet** (không phải sửa template); template giữ nguyên, StackSet sinh thêm stack instance.
- Sửa template thì chọn **Edit StackSet details**/update; mọi instance chuyển sang template mới theo deployment options.

---

## Bài: [SOA] CloudFormation - Delete StackSets - Hands On

### Các bước demo chính
- Muốn xóa StackSet thì phải xóa hết stack instance trước.
- Cách 1: **Delete stacks from StackSet** với tùy chọn **Retain stacks**. Stack bị tách khỏi StackSet nhưng vẫn còn trong account (không còn "managed" trong Stack instances).
- Cách 2: Delete stacks from StackSet không retain (chọn tất cả region, song song). Stack thật bị xóa.
- Khi hết stack instance thì Actions > Delete StackSet. Dọn thêm stack tách rời, execution role và admin role đã tạo.

**➕ Bổ sung**
- Thứ tự dọn dẹp: xóa stack instance trước, xóa StackSet sau, cuối cùng xóa execution/admin role (nếu xóa role trước thì không xóa được instance).
- Retain stacks hữu ích khi muốn bỏ quản lý bằng StackSet nhưng giữ resource thật (ví dụ dữ liệu trong S3 bucket).

---

## Bài: [SOA] CloudFormation - Troubleshooting

### Slide 162 · CloudFormation – Troubleshooting
![Slide 162](images/slide-0162.png)

**🎙️ Theo bài giảng**
- `DELETE_FAILED`: xóa stack không thành công. Nguyên nhân hay gặp:
  - Resource phải rỗng mới xóa được, điển hình **S3 bucket** (câu thi rất hay): làm rỗng bằng tay hoặc dùng **Custom Resource với Lambda** để tự động.
  - Security group không xóa được khi còn EC2 dùng nó (do stack khác dùng chung hoặc gắn tay).
  - Nghĩ tới `DeletionPolicy=Retain` để bỏ qua việc xóa resource đó.
- `UPDATE_ROLLBACK_FAILED`: update lỗi rồi rollback cũng lỗi. Nguyên nhân: resource bị sửa ngoài CloudFormation, thiếu IAM permission, Auto Scaling Group không nhận đủ signal... Xem event log, sửa lỗi bằng tay rồi gọi `ContinueUpdateRollback`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `DELETE_FAILED` gần như luôn do **resource không xóa được**: S3 bucket còn object, security group còn được ENI dùng, IAM role còn gắn policy do ngoài stack, VPC còn resource tạo ngoài stack.
- `UPDATE_ROLLBACK_FAILED` có nghĩa stack kẹt vì rollback không quay về trạng thái cũ được. Dùng `ContinueUpdateRollback` và có thể bỏ qua (skip) resource lỗi bằng `--resources-to-skip`.
- Khác nhau: `ROLLBACK_COMPLETE` (create lỗi, stack chỉ còn để xóa) không update được, phải delete rồi tạo lại.

**Ví dụ**
Xóa bucket tự động qua custom resource: Lambda nhận event `Delete`, liệt kê và xóa object (kể cả version), rồi gửi SUCCESS bằng cfn-response.
```
aws cloudformation continue-update-rollback --stack-name my-stack \
  --resources-to-skip MyAsg
aws cloudformation delete-stack --stack-name my-stack \
  --retain-resources MyBucket
```

**Tình huống thi**
Stack xóa lỗi vì S3 bucket không rỗng, cần tự động hóa lâu dài. Đáp án: **custom resource (Lambda-backed) làm rỗng bucket khi Delete**. Distractor: `DeletionPolicy: Delete` (đã là mặc định cho bucket, không làm rỗng bucket); `Retain` chỉ giữ bucket, không "sửa" lỗi.

**Bẫy**
| Trạng thái | Việc cần làm |
|---|---|
| `DELETE_FAILED` | Sửa nguyên nhân, xóa lại hoặc `--retain-resources` |
| `UPDATE_ROLLBACK_FAILED` | Sửa tay rồi `ContinueUpdateRollback` |
| `ROLLBACK_COMPLETE` | Chỉ còn cách delete stack |

---

### Slide 163 · CloudFormation – StackSet Troubleshooting
![Slide 163](images/slide-0163.png)

**🎙️ Theo bài giảng**
- Stack operation lỗi thì stack instance ở trạng thái **OUTDATED**. Nguyên nhân:
  - Thiếu quyền ở target account để tạo resource trong template.
  - Template tạo resource global phải duy nhất nhưng bị trùng (ví dụ S3 bucket đặt tên cố định: instance đầu OK, account/region khác thì tên đã bị chiếm).
  - Administrator account không có trust relationship với target account.
  - Chạm limit/quota ở target account (ví dụ quá nhiều EC2).
- StackSets khó troubleshoot hơn vì cùng một stack chạy ở nhiều account với quyền, quota, tên khác nhau.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Trạng thái stack instance: `OUTDATED` có nghĩa operation gần nhất trên instance đó không thành công, hoặc instance chưa được cập nhật với template mới. Xem **Status reason** của instance để biết lỗi gốc thay vì đoán.
- Lỗi tên duplicate rất hay gặp: hardcode `BucketName: my-bucket` làm instance thứ hai (account/region khác) fail. Cách sửa: không đặt tên (CloudFormation tự sinh) hoặc ghép `${AWS::AccountId}-${AWS::Region}`.
- Lỗi IAM role: kiểm tra trust policy của `AWSCloudFormationStackSetExecutionRole` có tin cậy administrator account không.

**Ví dụ**
```
BucketName: !Sub "logs-${AWS::AccountId}-${AWS::Region}"
```
Tên này duy nhất theo account và region nên deploy được nhiều nơi.

**Tình huống thi**
StackSet tạo S3 bucket thành công ở account đầu nhưng các account khác `OUTDATED`. Đáp án: tên bucket cố định bị trùng (bucket name là global), sửa bằng tên động. Chọn "tăng quota" là sai vì lỗi do tên.

---

### Slide 164 · CloudFormation – Troubleshooting
![Slide 164](images/slide-0164.png)

**🎙️ Theo bài giảng**
- Không set được `PrivateDnsName` của EC2 trong template (không có attribute đó). Quy tắc: **thứ gì không set được qua console thì cũng không set được qua CloudFormation**. Thi có thể hỏi kiểu "property này có set được không".
- Template chạy ở region này nhưng không chạy ở region khác thì kiểm tra:
  - Service dùng trong template có sẵn ở region đó không.
  - AMI ID hardcode (AMI theo region).
  - Giá trị hardcode theo region (ví dụ ARN).
  - Tên resource cần duy nhất (S3 bucket name là global, nếu chưa xóa bucket cũ thì tạo lại sẽ lỗi).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Template "không portable" giữa region thường do giá trị hardcode: AMI ID, AZ name, ARN có region, service chưa có ở region đó.
- Cách làm portable: dùng **Mappings** theo `AWS::Region`, hoặc tốt hơn là **SSM Parameter Store public parameter** cho AMI mới nhất, và `Fn::GetAZs` thay vì tên AZ.
- Quy tắc "console không làm được thì CloudFormation cũng không" giúp loại nhanh đáp án.

**Ví dụ**
```
Parameters:
  LatestAmi:
    Type: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>
    Default: /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64
```
Cùng template chạy ở mọi region, AMI đúng của region đó.

**Tình huống thi**
Template chạy được ở us-east-1 nhưng lỗi ở ap-northeast-1 với "AMI not found". Đáp án: AMI ID hardcode theo region; dùng SSM parameter hoặc Mappings. Đổi IAM role hoặc tăng timeout không liên quan.

---

## Bài: CloudFormation - ChangeSets

### Slide 165 · CloudFormation – ChangeSets
![Slide 165](images/slide-0165.png)

**🎙️ Theo bài giảng**
- Khi update stack, muốn biết trước thay đổi sẽ xảy ra gì để áp dụng yên tâm hơn. Change set **không cho biết update sẽ thành công hay thất bại**, chỉ cho biết cái gì sẽ thay đổi.
- Quy trình: tạo change set bằng cách áp template mới lên stack, xem (view), rồi execute. Có thể tạo thêm change set khác và chọn cái phù hợp để execute.
- Với **nested stack**, bạn thấy thay đổi trên tất cả các stack trong cây.
- Demo: lúc tạo hoặc update stack, ở cuối nhấn **Create change set** (có tùy chọn bật cho nested stack, mặc định bật). Change set ở trạng thái `CREATE_PENDING`. Stack create thì thấy thêm 4 resource. Stack chuyển sang trạng thái mới **REVIEW_IN_PROGRESS**. Tab Change sets liệt kê các change set; chọn rồi Execute để stack được tạo bình thường. Dùng khi muốn thêm một bước review vì an toàn hoặc quy trình công ty.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Change set là **bản xem trước (preview)** từ template mới + parameter mới so với stack hiện tại, cho ra danh sách `Add`, `Modify`, `Remove` và với Modify có cột **Replacement** (`True`, `False`, `Conditional`). Cột này cho biết resource bị thay thế (mất dữ liệu/đổi physical ID) hay không.
- Change set không đảm bảo update thành công: quota, thiếu quyền, giá trị không hợp lệ vẫn có thể làm update lỗi.
- Execute một change set sẽ làm các change set khác của stack đó hết hiệu lực.

**Ví dụ**
```
aws cloudformation create-change-set --stack-name app \
  --change-set-name v2 --template-body file://v2.yaml
aws cloudformation describe-change-set --stack-name app --change-set-name v2
aws cloudformation execute-change-set --stack-name app --change-set-name v2
```

**Tình huống thi**
Muốn biết một thay đổi template có làm RDS bị replace (mất dữ liệu) hay không trước khi áp dụng. Đáp án: tạo **change set** và xem cột Replacement. Drift detection chỉ so sánh với thực tế, không xem trước update. Stack policy chặn update, không xem trước.

---

## Bài: CloudFormation - cfn-hup

### Slide 166 · cfn-hup
![Slide 166](images/slide-0166.png)

**🎙️ Theo bài giảng**
- `cfn-hup` (cũng thuộc bộ CFN Bootstrap) giúp EC2 kiểm tra thay đổi metadata định kỳ (mặc định 15 phút) và áp lại cấu hình khi có thay đổi.
- Dựa vào cấu hình `/etc/cfn/cfn-hup.conf` và `/etc/cfn/hooks.d/cfn-auto-reloader.conf`.
- Luồng: launch EC2, lấy init data, rồi cfn-hup kiểm tra metadata định kỳ, phát hiện thay đổi thì chạy lại cấu hình (cfn-init).
- Demo `cfn-hup-demo.yml`: security group mở HTTP, EC2 có `CloudFormation::Init` cài httpd, tạo `cfn-hup.conf` (stack, region, `interval` = 1 phút cho dễ demo), `cfn-auto-reloader.conf` (với `triggers=post.update` trên `Resources.MyInstance.Metadata.AWS::CloudFormation::Init`, `action` chạy lại `cfn-init` với `runas=root`), `index.html` "Hello World", và service httpd. User data chạy cfn-init, start cfn-hup rồi cfn-signal. Outputs có website URL và public DNS.
- Sau đó sửa nội dung `index.html` trong Metadata và update stack. Change set chỉ báo thay đổi metadata, không replace. Update xong rất nhanh; khoảng một phút sau tải lại trang thì thấy nội dung mới, tức cfn-hup đã lấy metadata mới và chạy lại cfn-init.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `cfn-init` chỉ chạy một lần khi user data gọi. Nếu bạn update `Metadata` của `AWS::CloudFormation::Init`, instance đang chạy không tự biết. `cfn-hup` là daemon trên instance để phát hiện thay đổi đó.
- `cfn-hup.conf`: thông tin stack, region, `interval`. `hooks.d/*.conf`: định nghĩa `triggers` (ví dụ `post.update`), `path` của metadata cần theo dõi, và `action` cần chạy.
- Nhờ vậy cập nhật cấu hình phần mềm mà **không phải thay instance**. Nhưng chỉ thay đổi Metadata mới được hưởng; thay đổi user data mặc định làm instance bị replace.

**Ví dụ**
```
[cfn-auto-reloader-hook]
triggers=post.update
path=Resources.MyInstance.Metadata.AWS::CloudFormation::Init
action=/opt/aws/bin/cfn-init -v --stack ${AWS::StackName} --resource MyInstance --region ${AWS::Region}
runas=root
```

**Tình huống thi**
Cần áp thay đổi cấu hình (package, file) lên EC2 đang chạy khi update stack mà không replace instance. Đáp án: đổi `Metadata` + chạy **cfn-hup** để gọi lại cfn-init. Chạy lại user data không tự xảy ra sau lần boot đầu.

---

## Bài: CloudFormation - Drift

### Slide 167 · CloudFormation – Drift
![Slide 167](images/slide-0167.png)

**🎙️ Theo bài giảng**
- CloudFormation tạo hạ tầng nhưng **không ngăn** ai đó đổi cấu hình thủ công. "Drift" nghĩa là cấu hình đã bị đổi so với template.
- **CloudFormation Drift** so sánh cấu hình thực tế với template. Ví dụ security group SSH nguồn `10.0.0.115/32` bị sửa trên EC2 console thành `0.0.0.0/0` thì drift báo "Drifted".
- Phát hiện được trên cả stack hoặc từng resource riêng.
- Demo `3-drift-security-group.yaml`: hai security group (SSH, HTTP) với parameter VPC. Sau khi tạo, sửa tay: đổi CIDR và thêm rule HTTPS vào một SG, xóa một rule ở SG còn lại. CloudFormation chưa biết cho đến khi **Stack actions > Detect drift**, rồi **View drift results**: stack `DRIFTED`, hai SG `MODIFIED`. **View drift details** cho thấy expected so với actual (CIDR không bằng nhau, một rule bị thêm/xóa).
- Xử lý: cập nhật template cho khớp thực tế (nếu thay đổi đáng giữ), hoặc khôi phục stack. Dùng CloudTrail để biết ai đổi, khi nào. Nên chạy drift thường xuyên. Có menu Drifts ở bên trái.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Drift detection chỉ so sánh các **property mà template đã khai báo** của resource được hỗ trợ. Cấu hình mặc định hoặc property không có trong template thường không bị coi là drift.
- Trạng thái stack drift: `IN_SYNC`, `DRIFTED`. Từng resource: `IN_SYNC`, `MODIFIED`, `DELETED`, `NOT_CHECKED`.
- Drift **không tự sửa**. Bạn phải chọn: đưa resource về đúng template (sửa tay hoặc update stack), hoặc sửa template theo thực tế.

**Ví dụ**
```
aws cloudformation detect-stack-drift --stack-name app
aws cloudformation describe-stack-resource-drifts --stack-name app \
  --stack-resource-drift-status-filters MODIFIED DELETED
```

**Tình huống thi**
Cần phát hiện ai đó đã đổi security group thủ công, và biết đã đổi gì. Đáp án: **CloudFormation drift detection** (xem expected và actual). Muốn tự động hóa: kết hợp **AWS Config** rule `cloudformation-stack-drift-detection-check`. Muốn biết ai đổi: CloudTrail.

**So sánh**
| Công cụ | Trả lời câu hỏi |
|---|---|
| Drift detection | Resource có khác template không? |
| Change set | Update sắp tới sẽ đổi gì? |
| CloudTrail | Ai gọi API đổi, lúc nào? |

---

### Slide 168 · StackSet Drift Detection
![Slide 168](images/slide-0168.png)

**🎙️ Theo bài giảng**
- Drift detection cũng chạy được trên StackSets: nó chạy trên stack của từng stack instance.
- Nếu resource lệch so với dự kiến thì stack bị coi là drifted, rồi stack instance và cả StackSet cũng bị coi là drifted. Cảnh báo hiện ở cả ba cấp.
- Chỉ phát hiện thay đổi **ngoài CloudFormation** (unmanaged). Thay đổi thực hiện qua CloudFormation trực tiếp trên stack (không qua StackSet) thì không tính là drift, dù đó không phải best practice.
- Có thể dừng drift detection trên StackSet.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Chạy từ administrator account bằng `detect-stack-set-drift`; kết quả có ở 3 cấp: StackSet (`DRIFTED`/`IN_SYNC`), stack instance, resource.
- Để biết instance nào lệch, dùng `list-stack-instances` xem cột drift status, rồi xem chi tiết từng instance.
- Ý nghĩa: StackSet đảm bảo "mọi account giống nhau", drift detection giúp phát hiện account nào bị ai đó đổi tay. Sau đó update StackSet lại sẽ đưa các instance về trạng thái template (xem lại từng trường hợp trước khi ghi đè).

**Ví dụ**
```
aws cloudformation detect-stack-set-drift --stack-set-name baseline
aws cloudformation describe-stack-set-operation \
  --stack-set-name baseline --operation-id <id>
```

**Tình huống thi**
Kiểm tra tuân thủ: các stack do StackSet tạo ở 50 account có còn đúng như template? Đáp án: **StackSet drift detection**. Distractor: chạy drift detection từng stack tại từng account (tốn công, không có cái nhìn tổng).

---

## Bài: Service Catalog - Overview
*(slide 169–171)*

### Slide 169 · AWS Service Catalog
![Slide 169](images/slide-0169.png)

**🎙️ Theo bài giảng**
- Người mới dùng AWS có quá nhiều lựa chọn khi tạo stack, dễ tạo ra thứ không tuân thủ chuẩn của tổ chức.
- Giải pháp: một cổng self-service, user chỉ launch được các **product đã được admin duyệt trước** (VM, database, storage như EFS...). Mục đích là cho user một môi trường được kiểm soát để deploy.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Vấn đề là governance: nếu cho user quyền CloudFormation/EC2 rộng thì họ tạo gì cũng được (instance quá cỡ, thiếu tag, mở port). Service Catalog đảo ngược: user chỉ có quyền chọn product, quyền tạo resource thật nằm ở launch role.
- Thích hợp khi có nhiều người dùng ít kinh nghiệm AWS (data scientist, dev team) cần self-service nhưng trong khuôn khổ.

**Ví dụ**
Công ty cho analyst launch "EMR cluster chuẩn": product cố định loại instance, tag `CostCenter` bắt buộc, VPC/subnet đã định. Analyst chỉ bấm Launch, không phải viết template hay biết subnet.

**Tình huống thi**
"Chuẩn hóa cấu hình, user không cần quyền IAM rộng, tạo self-service". Đáp án: **Service Catalog**. Elastic Beanstalk chỉ lo ứng dụng web; Control Tower lo landing zone nhiều account, không phải self-service product.

### Slide 170 · Service Catalog diagram
![Slide 170](images/slide-0170.png)

**🎙️ Theo bài giảng**
- Hai vai trò: **admin** và **user**.
- Admin viết **product** = một CloudFormation template (admin là power user nên template chuẩn), gom product thành **portfolio** (tập hợp product) và gán quyền IAM cho portfolio: ai được truy cập portfolio nào.
- User chỉ thấy danh sách product mà IAM cho phép. Launch product → CloudFormation chạy template → ra **provisioned product**, đã cấu hình đúng và gắn tag đúng.
- User không được tự launch CloudFormation, chỉ được launch những template admin cho phép. Admin giữ nhiều quyền kiểm soát, user ít.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Các khái niệm: **product** (template + version), **portfolio** (nhóm product), **constraint** (luật cho product), **principal** (IAM user/group/role được truy cập portfolio), **provisioned product** (instance sau khi launch, gắn với một CloudFormation stack).
- Portfolio có thể **share** sang account khác hoặc organization, nên admin trung tâm dựng một lần, nhiều account dùng.
- Product có nhiều **version**; user cập nhật provisioned product lên version mới khi admin phát hành.

**Ví dụ (luồng)**
1. Admin tạo product từ template `rds.yaml` và đưa vào portfolio "Database".
2. Admin gán IAM group `Devs` vào portfolio, thêm launch constraint.
3. Dev đăng nhập, thấy product RDS, bấm Launch, nhập parameter cho phép.
4. Service Catalog tạo stack bằng launch role, dev nhận provisioned product.

**Tình huống thi**
Muốn dùng chung catalog sản phẩm cho cả organization từ một account trung tâm. Đáp án: **share portfolio** (có thể qua AWS Organizations). Copy template thủ công vào từng account khó quản lý.

### Slide 171 · AWS Service Catalog
![Slide 171](images/slide-0171.png)

**🎙️ Theo bài giảng**
- Tạo và quản lý catalog các dịch vụ IT đã được duyệt. Product là CloudFormation template, nên có thể là image VM, server, phần mềm, database, region, dải IP...
- CloudFormation giúp nhất quán và chuẩn hóa do admin định nghĩa; user chỉ được dùng Service Catalog, CloudFormation là nền phía sau.
- Product gán cho portfolio (team); team có cổng self-service, mọi product được quản lý tập trung. Lợi ích: governance, compliance, consistency.
- Dấu hiệu trong đề thi: user cần launch tài nguyên mà không cần hiểu sâu AWS, cần chuẩn hóa tag và cấu hình → **Service Catalog**.
- Tích hợp portal self-service như **ServiceNow**: ẩn Service Catalog, user xin (ví dụ) EMR cluster qua portal nội bộ.

**➕ Bổ sung**
- Phân biệt: CloudFormation = tự do dựng mọi thứ; Service Catalog = lớp kiểm soát phía trên, admin định nghĩa, user chỉ chọn.
**Hiểu sâu hơn**
- Service Catalog không thay CloudFormation mà bọc nó: product thật ra là template, admin vẫn viết bằng CloudFormation (hoặc Terraform ở một số loại product).
- Ứng dụng quan trọng trong thi: **tag** bắt buộc nhờ **TagOptions** (giá trị tag được phép) và **template constraint** (giới hạn giá trị parameter, ví dụ chỉ cho `t3.micro` và `t3.small`).
- Tích hợp ServiceNow/Jira qua connector để người dùng xin tài nguyên trên công cụ quen thuộc.

**Ví dụ (template constraint, rút gọn)**
```
{
  "Rules": {
    "SmallOnly": {
      "Assertions": [{
        "Assert": {"Fn::Contains": [["t3.micro","t3.small"], {"Ref": "InstanceType"}]},
        "AssertDescription": "Only small instances"
      }]
    }
  }
}
```

**So sánh**
| | CloudFormation | Service Catalog |
|---|---|---|
| Người dùng | Người hiểu AWS | Người dùng cuối, cần self-service |
| Kiểm soát | IAM của user | Constraint + launch role |
| Mục tiêu | Dựng hạ tầng | Governance, chuẩn hóa |

---

## Bài: Service Catalog - Extras
*(slide 172–174)*

### Slide 172 · Service Catalog – Stack Set Constraints
![Slide 172](images/slide-0172.png)

**🎙️ Theo bài giảng**
- Dùng để cấu hình product được deploy bằng CloudFormation StackSets: giới hạn **account**, **region** (có thứ tự), và IAM **StackSet administrator role** để quản lý các account đích.
- Ví dụ: chỉ cho eu-west-1 và us-west-2 thì không deploy được sang us-east-1.
- Điểm cần nhớ: bản thân StackSet không giới hạn được nơi deploy; đặt vào Service Catalog mới có guardrail về account, region, permission.

**➕ Bổ sung**
**Hiểu sâu hơn**
- StackSet constraint áp cho product loại StackSets: admin chỉ định danh sách **account**, **region** và **StackSet administrator role** được phép. Khi user launch product, họ chỉ chọn được trong phạm vi này.
- Thứ tự region trong constraint là thứ tự deploy.
- Cần nhớ: StackSets bản thân không có guardrail "chỉ region nào", nên muốn ép giới hạn cho người dùng cuối thì đưa qua Service Catalog.

**Ví dụ**
Policy dữ liệu chỉ cho phép dữ liệu ở EU. Product "Logging baseline" có constraint: account = 2 account prod, region = `eu-west-1`, `eu-central-1`. User không thể chọn `us-east-1`.

**Tình huống thi**
Cho team tự deploy stack tới nhiều account nhưng chỉ trong vài region được duyệt. Đáp án: **Service Catalog + StackSet constraint**. Chỉ dùng SCP chặn region sẽ chặn tất cả, không phải guardrail theo product; và không tạo được trải nghiệm self-service.

### Slide 173 · Service Catalog – Launch Constraints
![Slide 173](images/slide-0173.png)

**🎙️ Theo bài giảng**
- Gán một **IAM role** cho product để user launch, update, terminate product với quyền IAM tối thiểu. Ví dụ user chỉ có quyền Service Catalog; mọi quyền còn lại nằm trong role này.
- Role cần: CloudFormation full access, quyền với các service có trong template (ví dụ EC2, RDS), và quyền đọc S3 chứa template.
- Ai có quyền launch product đều launch được vì việc tạo tài nguyên chạy bằng role đó.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Không có launch constraint, Service Catalog dùng quyền của **chính user** để tạo resource. Có launch constraint, dùng **launch role** nên user không cần quyền trực tiếp trên EC2/RDS/S3.
- Launch role cần: quyền CloudFormation, quyền các service trong template, quyền đọc template trên S3, và tag nếu có. Trust của role tin cậy `servicecatalog.amazonaws.com`.
- Một product trong portfolio chỉ có một launch constraint (role hoặc tên role theo account, dùng role name để dùng được khi share portfolio).

**Ví dụ (trust policy của launch role)**
```
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {"Service": "servicecatalog.amazonaws.com"},
    "Action": "sts:AssumeRole"
  }]
}
```

**Tình huống thi**
User chỉ có quyền Service Catalog nhưng phải launch được product tạo EC2 và RDS (least privilege). Đáp án: **launch constraint với IAM role**. Gán thẳng AdministratorAccess cho user vi phạm least privilege.

### Slide 174 · Service Catalog – Continuous Delivery Pipeline (Syncing with CodeCommit)
![Slide 174](images/slide-0174.png)

**🎙️ Theo bài giảng**
- Đồng bộ repo CodeCommit với Service Catalog để có version control: repo chứa các template (product-vpc.yml, product-alb.yml...) và file `mapping.yml` cho biết product nào ứng với template nào.
- Mỗi lần developer push, một Lambda (SyncServiceCatalogFunction) được gọi, đọc template và `mapping.yml`, rồi tạo hoặc cập nhật product trong Service Catalog.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mục tiêu: quản lý product bằng "infrastructure as code": thay đổi template là một commit, có review (pull request), lịch sử và rollback bằng git.
- Luồng: push lên repo, event kích hoạt Lambda, Lambda đọc `mapping.yml` rồi tạo product hoặc **tạo version mới** cho product đã có.
- Nhờ đó admin không phải vào console cập nhật product bằng tay, giảm sai sót.

**Ví dụ (mapping.yml, ý tưởng minh họa)**
```
- product: VPC
  template: product-vpc.yml
- product: ALB
  template: product-alb.yml
```
Đây chỉ minh họa ý nghĩa; định dạng chính xác theo hướng dẫn của solution đồng bộ.

**Tình huống thi**
Muốn version control và tự động cập nhật product khi template thay đổi. Đáp án: pipeline đồng bộ repo (CodeCommit/Git) với Service Catalog. Cập nhật tay từng version trên console dễ sai và không có lịch sử review.
Lưu ý: CodeCommit không còn nhận khách hàng mới, nên thực tế dùng repo Git khác qua pipeline tương tự; khái niệm thi vẫn là "sync repo với Service Catalog".

---

## Bài: [SAA/DVA/SOA] Elastic Beanstalk - Overview
*(slide 175–181)*

### Slide 175 · Typical architecture: Web App 3-tier
![Slide 175](images/slide-0175.png)

**🎙️ Theo bài giảng**
- Từ đầu khóa, ứng dụng web có cùng kiến trúc: Route 53 → ELB → ASG nhiều AZ (EC2) ở public/private subnet, data subnet có RDS (master, replica), thêm ElastiCache nếu cần cache.
- Nhiều app cùng kiến trúc thì dựng lại mỗi lần rất mệt.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Kiến trúc 3-tier gồm tầng presentation (ELB), tầng application (EC2 trong ASG) và tầng data (RDS, ElastiCache). Đặt EC2 ở private subnet, chỉ ELB nằm ở public subnet, để giảm bề mặt tấn công.
- Mỗi thành phần phải tự cấu hình: security group, target group, health check, scaling policy, subnet group cho RDS. Làm tay cho từng app thì dễ sai và khó lặp lại. Đây chính là động lực để có Beanstalk (và IaC nói chung).

**Ví dụ**
- Công ty có 10 web app cùng khuôn: mỗi app cần 1 ALB, 1 ASG 2-6 instance, 1 RDS Multi-AZ. Nếu dựng tay thì 10 lần lặp lại cùng một chuỗi thao tác.

**Tình huống thi**
- Đề hỏi: "Dev muốn deploy web app chuẩn 3-tier mà không quản lý hạ tầng, vẫn cần kiểm soát cấu hình." Đáp án: **Elastic Beanstalk**. Sai: Lambda (đổi kiến trúc), CodeDeploy (chỉ deploy code, không dựng hạ tầng), OpsWorks (cần quản lý Chef/Puppet).

### Slide 176 · Developer problems on AWS
![Slide 176](images/slide-0176.png)

**🎙️ Theo bài giảng**
- Developer không muốn lo hạ tầng, deploy code, cấu hình database/load balancer, scaling. Phần lớn web app giống nhau (ALB + ASG), họ chỉ muốn code chạy, và muốn một cách deploy nhất quán cho nhiều ngôn ngữ, app, môi trường.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Vấn đề cốt lõi là sự khác nhau về trách nhiệm: dev muốn "code chạy được", còn ops lo VPC, scaling, patching. Beanstalk đứng giữa: dev đưa code, Beanstalk chọn và dựng hạ tầng theo mẫu chuẩn.
- Mức trừu tượng: EC2 thuần (tự lo hết) → Beanstalk (PaaS, vẫn thấy và sửa được tài nguyên) → Lambda (không thấy server).

**Bẫy thường gặp / So sánh**
| Dịch vụ | Bạn quản lý | Dùng khi |
|---|---|---|
| EC2 + tự dựng | Mọi thứ | Cần kiểm soát hoàn toàn |
| Elastic Beanstalk | Code, cấu hình | Web app/worker chuẩn, muốn nhanh |
| CloudFormation | Template hạ tầng | Hạ tầng bất kỳ, lặp lại được |
| Lambda | Chỉ code | Serverless, theo sự kiện |

### Slide 177 · Elastic Beanstalk – Overview
![Slide 177](images/slide-0177.png)

**🎙️ Theo bài giảng**
- Beanstalk là view hướng developer để deploy ứng dụng, dùng lại EC2, ASG, ELB, RDS... dưới dạng dịch vụ managed. Nó tự lo capacity provisioning, load balancing, scaling, giám sát health, cấu hình instance. Developer chỉ chịu trách nhiệm code, nhưng vẫn có toàn quyền chỉnh từng thành phần.
- Có cách cập nhật application rất tiện (các kiểu deploy ở bài sau).
- Bản thân Beanstalk **miễn phí**; chỉ trả tiền tài nguyên bên dưới (EC2, ASG, ELB...).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Beanstalk không tạo ra tài nguyên "riêng": nó dùng **CloudFormation** bên dưới để tạo EC2, ASG, ELB, security group... Các tài nguyên này nằm trong account của bạn nên bạn vẫn có thể xem và chỉnh.
- Tùy chỉnh bằng **option settings** trong console hoặc file cấu hình trong thư mục `.ebextensions` (YAML/JSON) đi cùng source bundle.
- Cũng có thể tạo/điều khiển bằng **EB CLI** (`eb init`, `eb create`, `eb deploy`).

**Ví dụ**
```bash
eb init my-app --platform node.js --region ap-northeast-1
eb create my-app-dev
eb deploy
```

**Tình huống thi**
- "Team muốn một nền tảng deploy tự động xử lý capacity, load balancing, health monitoring nhưng vẫn truy cập được instance." Đáp án: Beanstalk. Lambda không có instance để truy cập; ECS Fargate cũng không cho truy cập host.

### Slide 178 · Elastic Beanstalk – Components
![Slide 178](images/slide-0178.png)

**🎙️ Theo bài giảng**
- **Application**: tập hợp thành phần Beanstalk (environment, version, configuration).
- **Application version**: một bản code (v1, v2, v3...).
- **Environment**: tập tài nguyên chạy một application version; **mỗi lúc chỉ một version**, nhưng có thể cập nhật v1 lên v2. Có hai **tier**: Web Server và Worker. Tạo được nhiều environment (dev, test, prod...).
- Quy trình: tạo application → upload version → launch environment → quản lý vòng đời; muốn cập nhật thì upload version mới rồi deploy lại.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Quan hệ: **Application** (thư mục logic) chứa nhiều **Application version** (mỗi bản là một source bundle lưu trong S3) và nhiều **Environment**. Environment trỏ đến đúng một version tại một thời điểm.
- **Saved configuration** là bản lưu cấu hình environment để tạo lại environment khác giống hệt.
- Application version cũ tích lũy trong S3 và có giới hạn số lượng; có thể bật **application version lifecycle policy** để tự xóa version cũ.

**Bẫy thường gặp / So sánh**
| Thuật ngữ | Ý nghĩa | Nhầm lẫn thường gặp |
|---|---|---|
| Application | Vỏ chứa version và environment | Không phải code đang chạy |
| Application version | Một bản code (file zip/war trên S3) | Không phải hạ tầng |
| Environment | Hạ tầng chạy một version | Một env chỉ chạy 1 version cùng lúc |

### Slide 179 · Elastic Beanstalk – Supported Platforms
![Slide 179](images/slide-0179.png)

**🎙️ Theo bài giảng**
- Go, Java SE, Java Tomcat, .NET Core trên Linux, .NET trên Windows Server, Node.js, PHP, Python, Ruby, Packer Builder, Single Container Docker, Multi-container Docker, Preconfigured Docker. Gần như deploy được mọi thứ.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Platform = OS + runtime + web server + phiên bản Beanstalk. AWS phát hành **platform version** mới định kỳ (patch, bảo mật). Có thể bật **managed platform updates** để tự cập nhật trong maintenance window.
- Nếu ngôn ngữ/runtime không có sẵn, có thể dùng **custom platform** (Packer) hoặc dùng Docker.

**Tình huống thi**
- "Ứng dụng viết bằng ngôn ngữ không có trong danh sách platform của Beanstalk, vẫn muốn dùng Beanstalk." Đáp án: đóng gói bằng **Docker** (single hay multi-container) hoặc tạo **custom platform** bằng Packer. Không cần đổi sang dịch vụ khác.

### Slide 180 · Web Server Tier vs. Worker Tier
![Slide 180](images/slide-0180.png)

**🎙️ Theo bài giảng**
- **Web tier**: ELB → ASG nhiều AZ, EC2 là web server (kiến trúc quen thuộc).
- **Worker tier**: không có client truy cập trực tiếp EC2. Message vào **SQS queue**, EC2 worker kéo message về xử lý; ASG scale theo **số message trong queue**.
- Có thể kết hợp: web environment đẩy message vào queue của worker environment.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Worker tier cài sẵn một **daemon (sqsd)** trên mỗi instance. Daemon này đọc message từ SQS và **POST** nội dung tới ứng dụng của bạn qua HTTP local. App trả HTTP 200 thì daemon xóa message khỏi queue.
- Beanstalk tự tạo SQS queue nếu bạn không chỉ định queue có sẵn. Có thể cấu hình dead letter queue.
- Task định kỳ dùng file `cron.yaml`; sqsd gọi endpoint theo lịch.

**Tình huống thi**
- "Request tạo báo cáo mất 5 phút làm web chậm. Cách giảm tải mà ít sửa nhất?" Đáp án: tách sang **worker environment** + SQS. Sai: tăng instance type web (không giải quyết gốc), dùng Lambda (timeout 15 phút, thay đổi kiến trúc lớn hơn).

**Bẫy thường gặp / So sánh**
| | Web Server tier | Worker tier |
|---|---|---|
| Đầu vào | HTTP qua ELB | Message SQS |
| Scale theo | CPU/network... | Số message trong queue |
| Có ELB | Có | Không |

### Slide 181 · Elastic Beanstalk Deployment Modes
![Slide 181](images/slide-0181.png)

**🎙️ Theo bài giảng**
- **Single instance** (cho dev): một EC2 có Elastic IP, có thể kèm RDS.
- **High availability with load balancer** (cho prod): ALB + ASG nhiều AZ, RDS Multi-AZ (master + standby).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Single instance không có ELB nên không tự phục hồi liên tục như HA: nếu instance hỏng, ASG (min 1, max 1) sẽ tạo lại nhưng có downtime. Chi phí thấp nhất, hợp dev/test.
- High availability: ELB + ASG nhiều AZ; đây là mode cho production. Chọn mode ảnh hưởng đến các deployment policy: một số policy (rolling, immutable...) chỉ có ý nghĩa đầy đủ khi có load balancer.

**Tình huống thi**
- "Môi trường production cần chịu được lỗi một AZ." Đáp án: **load-balanced, multi-AZ** + RDS Multi-AZ. Single instance với Elastic IP thì mất dịch vụ khi AZ đó lỗi.

---

## Bài: [SAA/DVA] Elastic Beanstalk - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Vào console Elastic Beanstalk, tạo application `My Application`, chọn **web server environment** (worker environment dùng khi xử lý task từ queue). Đặt tên environment `My Application Dev`; domain được sinh tự động.
- Chọn platform managed Node.js (default mới nhất), dùng **sample application** (có thể upload code riêng).
- Preset: single instance (đủ free tier), high availability (có load balancer) hoặc custom. Demo chọn single instance.
- Service access: tạo **service role** (AWS Elastic Beanstalk service role) và **EC2 instance profile** (Beanstalk Compute), refresh rồi chọn. Bỏ qua các bước networking..., nhảy thẳng sang review, submit.
- Tab Events cho thấy các sự kiện đến từ **CloudFormation**: vào CloudFormation sẽ thấy stack của Beanstalk (ASG, launch configuration, Elastic IP, security group, wait condition...). Có thể xem template trong Application Composer để thấy hạ tầng dựng phía sau.
- Trong EC2: một instance t3.micro có public IP, Elastic IP đã gán, một ASG quản lý đúng một instance (nên gọi là single instance).
- Xong thì health OK, mở domain thấy trang "Congratulations" chạy trên EC2.
- Các tab khác: upload version mới (tự deploy lên instance), Health, Logs, Monitoring, Alarms, Managed updates, Configuration (xem và sửa cấu hình).
- Một application có thể có nhiều environment (dev, prod...).
- So sánh: Beanstalk xoay quanh code và environment; CloudFormation deploy stack hạ tầng bất kỳ.
- Dọn dẹp: Actions → Delete application nếu không học tiếp các bài Beanstalk khác.

**➕ Bổ sung**
- Nếu env không lên, kiểm tra tab **Events** trước, rồi tới CloudFormation stack `awseb-...` để xem resource nào lỗi.
- Service role và instance profile là hai thứ khác nhau: service role cho Beanstalk gọi API AWS, instance profile cho EC2 trong env.
- Nhớ xóa application sau demo để không tốn tiền EC2/ELB; Beanstalk miễn phí nhưng tài nguyên thì không.

---

## Bài: [DVA] Elastic Beanstalk - High Availability Environment

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo environment thứ hai tên prod, web server, cùng Node.js và sample app, preset **High Availability**, dùng lại hai role đã tạo.
- Các tùy chọn xem qua: networking (VPC, subnet), database, tags, instance settings, ASG (min/max, ví dụ 1 đến 4; On-Demand hay Spot; loại instance; AMI; scaling trigger), load balancer (public, ALB hoặc NLB, ALB riêng hoặc **shared** để tiết kiệm chi phí; listener, rule), health reporting (enhanced), email notification, **rolling updates** (quan trọng cho thi, có bài riêng), platform software (X-Ray, stream log lên CloudWatch Logs).
- Có load balancer nên EC2 không cần public IP; chọn instance ở nhiều subnet để HA.
- **Gotcha:** database tạo trong Beanstalk gắn với vòng đời environment, xóa environment là mất database (nên snapshot rồi restore nếu cần).
- Thầy hủy lần cấu hình thủ công (console mới hơi dễ lỗi) và tạo lại bằng `MyApplication-prod`, High Availability, Skip to review. Mất khoảng 10 phút.
- Kết quả: load balancer ở 3 AZ, target group có instance healthy; security group của EC2 cho port 80 từ security group của load balancer, security group của load balancer mở port 80 từ mọi nơi.
- Có thêm ASG mới (min 1, max 4) với dynamic scaling policy do Beanstalk tự tạo. Chỉ cần upload code và chọn HA là Beanstalk dựng hết.

**➕ Bổ sung**
- Database tạo cùng environment bị xóa khi xóa env; production nên tạo RDS tách riêng rồi cho Beanstalk kết nối qua security group.
- Shared ALB giúp tiết kiệm khi có nhiều env nhỏ; ALB riêng cho env quan trọng.
- Chọn ít nhất 2 subnet ở 2 AZ khác nhau để thật sự HA.

---

## Bài: [DVA] Elastic Beanstalk - Deployment Modes
*(slide 182–189)*

### Slide 182 · Beanstalk Deployment Options for Updates
![Slide 182](images/slide-0182.png)

**🎙️ Theo bài giảng**
- Tổng quan các kiểu deploy khi cập nhật: **All at once**, **Rolling** (cập nhật từng bucket, bucket trước healthy mới sang bucket sau), **Rolling with additional batches** (tạo instance mới để vẫn giữ đủ capacity), **Immutable** (deploy lên instance mới trong ASG mới rồi thay thế), **Blue/green** (tạo cả environment mới rồi chuyển khi sẵn sàng), **Traffic splitting** (canary: gửi một phần nhỏ traffic sang bản mới).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Chọn kiểu deploy là đánh đổi giữa **tốc độ, chi phí, rủi ro và khả năng rollback**. Nhớ thứ tự "an toàn tăng dần, chi phí tăng dần": All at once → Rolling → Rolling with additional batch → Immutable → Traffic splitting / Blue-Green.
- Chỉ **Blue/green** diễn ra giữa hai environment; các kiểu còn lại nằm trong cùng một environment.

**Bẫy thường gặp / So sánh**
| Từ khóa trong đề | Kiểu deploy |
|---|---|
| Nhanh nhất, chấp nhận downtime, dev | All at once |
| Không thêm chi phí, chấp nhận giảm capacity | Rolling |
| Giữ đủ capacity, chi phí thêm rất nhỏ | Rolling with additional batch |
| Zero downtime, rollback nhanh, instance mới | Immutable |
| Canary, thử một phần nhỏ traffic | Traffic splitting |
| Environment mới, swap URL | Blue/green |

### Slide 183 · Elastic Beanstalk Deployment – All at once
![Slide 183](images/slide-0183.png)

**🎙️ Theo bài giảng**
- Beanstalk dừng app trên mọi instance rồi deploy v2 lên chính chúng. Nhanh nhất nhưng **có downtime**, không tốn thêm chi phí.
- Hợp môi trường dev, lặp nhanh, không quan tâm downtime.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Beanstalk deploy bản mới lên tất cả instance cùng lúc. Trong khoảng thời gian ngắn, instance không phục vụ request (health check có thể fail), nên user thấy lỗi.
- Nếu deploy lỗi, môi trường có thể bị hỏng toàn bộ; phải deploy lại version cũ (không có rollback tự động nhanh).

**Tình huống thi**
- "Dev environment, deploy nhanh nhất, không quan tâm downtime." Đáp án: **All at once**. Sai: Immutable (chậm và tốn).

### Slide 184 · Elastic Beanstalk Deployment – Rolling
![Slide 184](images/slide-0184.png)

**🎙️ Theo bài giảng**
- Cập nhật theo **bucket** (kích thước cấu hình được; ví dụ 4 instance, bucket 2): dừng app ở bucket đầu, nâng lên v2, rồi sang bucket kế.
- App chạy **dưới capacity** trong lúc deploy, có thời điểm chạy đồng thời hai version. Không tốn thêm chi phí. Bucket nhỏ mà fleet lớn (hàng trăm instance) thì deploy rất lâu.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Hai tham số chính: **batch size** (số instance hoặc % mỗi đợt) và, với rolling, Beanstalk chờ batch healthy rồi mới sang đợt sau.
- Trong lúc deploy, tổng capacity giảm bằng (tổng - batch size). Ví dụ 10 instance, batch 20% thì chỉ còn 8 instance phục vụ trong từng đợt.
- Nếu deploy fail giữa chừng, một số instance chạy v2, một số v1. Phải deploy lại (rolling tiếp) để khôi phục, có thể cần terminate instance lỗi.

**Tình huống thi**
- "Không chịu thêm chi phí, chấp nhận giảm capacity tạm thời, không downtime hoàn toàn." Đáp án: **Rolling**. Sai: Rolling with additional batch (có tạo instance phụ), Immutable (gấp đôi capacity).

### Slide 185 · Elastic Beanstalk Deployment – Rolling with additional batches
![Slide 185](images/slide-0185.png)

**🎙️ Theo bài giảng**
- Giống rolling nhưng trước tiên tạo thêm batch instance mới chạy v2 (4 thành 6 instance), nên **luôn đủ capacity** (thấp nhất vẫn 4). Cuối cùng batch phụ bị terminate.
- Vẫn chạy hai version cùng lúc, chi phí phụ nhỏ (đề thi hay hỏi có tốn thêm không), deploy lâu hơn; phù hợp prod.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Beanstalk tạo thêm một batch instance mới trước, deploy v2 lên đó, rồi mới rolling qua các instance cũ. Nhờ vậy capacity không bao giờ thấp hơn mức ban đầu.
- Batch phụ bị terminate khi xong. Chi phí chỉ tăng trong thời gian deploy (EC2 tính theo giây/giờ), nên "rất nhỏ".

**Ví dụ**
- Prod có 4 instance, batch size 2. Beanstalk khởi chạy 2 instance phụ (v2) → 6 instance; cập nhật 2 instance cũ → ... → cuối cùng bỏ 2 instance phụ, còn 4 instance v2. Luôn có ít nhất 4 instance healthy.

**Bẫy thường gặp / So sánh**
| | Rolling | Rolling + additional batch |
|---|---|---|
| Capacity khi deploy | Giảm | Giữ nguyên |
| Chi phí thêm | Không | Nhỏ |
| Thời gian | Lâu | Lâu hơn một chút |

### Slide 186 · Elastic Beanstalk Deployment – Immutable
![Slide 186](images/slide-0186.png)

**🎙️ Theo bài giảng**
- Zero downtime; code deploy lên **instance mới** trong **ASG tạm**. Beanstalk khởi chạy trước 1 instance thử; pass health check thì mở nốt phần còn lại, rồi chuyển các instance sang ASG chính, terminate instance v1 và xóa ASG tạm.
- Chi phí cao (gấp đôi capacity), deploy lâu nhất. Bù lại **rollback nhanh**: chỉ cần terminate ASG mới. Rất hợp prod nếu chấp nhận tốn hơn.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mutable (rolling...) sửa trực tiếp instance đang chạy. **Immutable** không sửa: tạo instance mới từ đầu trong ASG tạm. Tránh lỗi do cấu hình tích tụ (configuration drift).
- Rollback nhanh vì instance cũ vẫn còn nguyên cho đến cuối: chỉ cần terminate ASG tạm.

**Tình huống thi**
- "Production cần zero downtime, rollback nhanh, chấp nhận chi phí cao hơn, không muốn tạo environment mới." Đáp án: **Immutable**. Sai: Blue/green (tạo environment mới, thủ công), Rolling (rollback chậm, giảm capacity).

### Slide 187 · Elastic Beanstalk Deployment – Blue / Green
![Slide 187](images/slide-0187.png)

**🎙️ Theo bài giảng**
- Không phải tính năng trực tiếp của Beanstalk; làm khá thủ công (tài liệu có chỗ nói có, chỗ nói không). Zero downtime, dễ phát hành.
- Tạo environment "stage" mới (green) chạy v2, kiểm thử độc lập, lỗi thì rollback. Dùng **Route 53 weighted** chia traffic (ví dụ 90% blue, 10% green) để thử; hài lòng thì dùng Beanstalk console **swap URL** giữa hai environment.
- Khác các kiểu trước: chúng diễn ra trong cùng một environment, còn đây là environment mới.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Blue/green của Beanstalk thực chất là: **clone environment** → deploy v2 vào bản clone → test → **Swap environment URLs**. Swap đổi CNAME của hai environment, nên cần chờ DNS cập nhật (TTL).
- Điểm mạnh: kiểm thử bản mới trên URL riêng với dữ liệu thật trước khi chuyển; rollback chỉ là swap lại.
- Lưu ý: database gắn trong environment sẽ không đi theo. Nên tạo RDS **bên ngoài** Beanstalk khi dùng blue/green để hai environment cùng dùng một database.

**Tình huống thi**
- "Cần kiểm thử bản mới hoàn toàn độc lập với prod, rồi chuyển bằng DNS, rollback bằng cách chuyển ngược." Đáp án: **Blue/green (swap URL)**. Sai: Immutable (vẫn trong cùng environment).

### Slide 188 · Elastic Beanstalk - Traffic Splitting
![Slide 188](images/slide-0188.png)

**🎙️ Theo bài giảng**
- Đề thi nhắc **canary testing** thì nghĩ đến **traffic splitting**.
- Version mới deploy vào ASG tạm cùng capacity (gấp đôi); ALB gửi một tỷ lệ nhỏ traffic (ví dụ 10%) sang ASG tạm trong thời gian cấu hình được. Health của deployment được giám sát.
- Lỗi hoặc metric xấu → **rollback tự động**, rất nhanh (chỉ ngừng gửi traffic sang ASG tạm), không downtime. Ổn thì instance mới được chuyển vào ASG chính, bản cũ bị terminate.
- Thầy xem đây là cải tiến tự động so với blue/green thủ công.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Traffic splitting là **immutable + canary**: Beanstalk dựng ASG tạm chứa v2, ALB (bắt buộc dùng Application Load Balancer) gửi X% traffic sang đó trong một khoảng thời gian đánh giá. Sau đó, nếu khỏe, mới chuyển hoàn toàn.
- Hai tham số cấu hình: **traffic split %** và **evaluation time** (số phút giám sát).

**Bẫy thường gặp / So sánh**
| | Traffic splitting | Blue/green |
|---|---|---|
| Phạm vi | Trong cùng environment | Hai environment |
| Chia traffic | ALB tự chia | Route 53 weighted (thủ công) |
| Rollback | Tự động | Thủ công (swap) |
| Từ khóa | Canary | Swap URL |

### Slide 189 · Elastic Beanstalk Deployment Summary (from AWS Doc)
![Slide 189](images/slide-0189.png)

**🎙️ Theo bài giảng**
- Bảng so sánh trong tài liệu Beanstalk: tên phương pháp, tác động khi deploy fail, thời gian deploy, có zero downtime không, có đổi DNS không, cách rollback, code deploy đến đâu. Nên đọc kỹ; đề thi có 1-2 câu tình huống chọn kiểu deploy theo ràng buộc.

**➕ Bổ sung**
| Kiểu | Downtime | Chi phí thêm | Rollback |
|---|---|---|---|
| All at once | Có | Không | Deploy lại |
| Rolling | Không (giảm capacity) | Không | Deploy lại |
| Rolling + batch | Không | Rất nhỏ | Deploy lại |
| Immutable | Không | Cao | Nhanh, terminate ASG mới |
| Traffic splitting | Không | Cao | Nhanh |
**Hiểu sâu hơn**
- Khi đọc đề, gạch chân các ràng buộc: *zero downtime?*, *chi phí thêm?*, *rollback nhanh?*, *canary?*, *environment mới?*. Mỗi ràng buộc loại bỏ vài lựa chọn.

**Tình huống thi**
- "Cần zero downtime, không được giảm capacity, và không muốn trả chi phí đáng kể." Đáp án: **Rolling with additional batch**. Sai: Immutable/Traffic splitting (gấp đôi capacity), Rolling (giảm capacity), All at once (downtime).

---

## Bài: [DVA] Elastic Beanstalk - Deployment Modes Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Vào environment prod → Configuration → **Updates, monitoring, and logging** → Edit. Có **application deployments** (đề thi tập trung vào đây) và configuration updates (rolling hay immutable khi đổi cấu hình instance/VPC, không thi).
- Deployment policy: All at once (tùy chọn batch size bị vô hiệu hóa), Rolling (batch theo % hoặc số cố định), Rolling with additional batch, Immutable, Traffic splitting (% traffic mới trong X phút).
- Chọn Immutable và apply. Tải sample `nodejs.zip` trong tutorial của Beanstalk gồm `index.html` (trang welcome), `cron.yaml` (task định kỳ), `app.js` (server Node.js), `.ebextensions` (thư mục tùy biến Beanstalk). Đổi màu nền sang xanh dương rồi zip lại.
- **Gotcha:** Beanstalk có thể không chấp nhận file zip tự nén; thầy chuẩn bị sẵn `nodejs-v2-blue.zip`.
- Upload and deploy, version label `MyApplication-Blue`; deployment preferences mặc định theo policy hiện tại, có thể ghi đè.
- Events khi immutable: khởi chạy 1 instance mới trong **ASG tạm** để kiểm tra health, thêm vào load balancer, pass health check, chuyển sang ASG chính, xóa instance cũ và ASG tạm. Kết quả: prod hiện nền xanh dương, dev vẫn xanh lá.
- **Swap environment URLs**: clone prod → deploy bản mới vào bản clone → kiểm thử → swap domain để bản clone thành prod. Thực chất đổi bản ghi DNS nên cần vài phút (demo chờ ~5 phút, hai môi trường đổi màu cho nhau); thầy swap lại sau đó.

**➕ Bổ sung**
- Đề thi chỉ hỏi **application deployments** (All at once, Rolling, Rolling + batch, Immutable, Traffic splitting), không hỏi configuration updates.
- Swap URL chỉ là đổi CNAME nên không tức thì; DNS cache khiến user thấy bản cũ thêm vài phút.
- Luôn dùng file zip chuẩn (index ở thư mục gốc, không bọc thêm một thư mục cha) để tránh lỗi deploy.

---

## Bài: Elastic Beanstalk - Extras
*(slide 190–191)*

### Slide 190 · Web Server vs Worker Environment
![Slide 190](images/slide-0190.png)

**🎙️ Theo bài giảng**
- Tác vụ chạy lâu (xử lý video, tạo file zip...) nên **tách (decoupling)** sang worker environment, không để trong web tier.
- Web tier (load balancer + ASG) đẩy request vào **SQS queue**; worker tier (SQS + EC2) là ASG liên tục poll queue để xử lý, không làm chậm web tier. Cả hai tier đều quản lý trong Beanstalk.
- Task định kỳ định nghĩa trong file `cron.yaml`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Tách web và worker là **decoupling**: web trả lời nhanh (đẩy việc vào SQS rồi trả 202/200), worker xử lý nền với tốc độ riêng. Worker scale độc lập theo độ dài queue, web scale theo traffic.
- Worker environment chạy daemon đọc SQS rồi gọi HTTP POST vào app local; app trả 200 là message được xóa. Việc lỗi sẽ quay lại queue sau visibility timeout.

**Ví dụ**
```yaml
# cron.yaml (nằm trong source bundle của worker)
version: 1
cron:
  - name: "nightly-report"
    url: "/tasks/report"
    schedule: "0 2 * * *"
```

**Tình huống thi**
- "Web app nén ảnh/video khiến request timeout. Cần xử lý bất đồng bộ, scale theo backlog." Đáp án: worker environment + SQS. Sai: tăng timeout ELB (không giải quyết), chạy cron trong web tier (cạnh tranh tài nguyên).

### Slide 191 · Elastic Beanstalk – Notifications
![Slide 191](images/slide-0191.png)

**🎙️ Theo bài giảng**
- Tạo rule **EventBridge** để phản ứng với: trạng thái thao tác environment (create, update, terminate: start, success, fail), trạng thái tài nguyên (ASG, ELB, EC2 được tạo/xóa), trạng thái managed update (started, failed) và **environment health**.
- Ví dụ: health chuyển sang warning/severe → EventBridge kích hoạt SNS gửi email admin, hoặc Lambda gửi tin nhắn vào Slack.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Beanstalk phát event lên **EventBridge** (loại source `aws.elasticbeanstalk`). Bạn viết rule lọc theo `detail-type` rồi chọn target: SNS, Lambda, SQS, Step Functions...
- Ngoài ra cấu hình **notification** trong environment (email SNS) cho sự kiện cơ bản. Với automation (Slack, ticket) thì EventBridge linh hoạt hơn.
- Để có health event chi tiết, dùng **enhanced health reporting**.

**Ví dụ**
```json
{
  "source": ["aws.elasticbeanstalk"],
  "detail-type": ["Health status change"]
}
```

**Tình huống thi**
- "Gửi cảnh báo email khi health của Beanstalk environment chuyển sang xấu." Đáp án: EventBridge rule → SNS (hoặc Lambda). Sai: CloudTrail (ghi API call, không phải health), polling bằng cron Lambda (không cần thiết).

---

## Bài: [DVA] Serverless Application Model (SAM) - Overview
*(slide 192–196)*

### Slide 192 · AWS SAM
![Slide 192](images/slide-0192.png)

**🎙️ Theo bài giảng**
- SAM = Serverless Application Model, framework phát triển và deploy ứng dụng serverless. Toàn bộ cấu hình là YAML; SAM sinh ra CloudFormation phức tạp từ YAML đơn giản.
- Hỗ trợ mọi thứ của CloudFormation (Outputs, Mappings, Parameters, Resources...). Có thể dùng **CodeDeploy** để deploy Lambda, và chạy Lambda, API Gateway, DynamoDB **cục bộ** để debug.

**➕ Bổ sung**
**Hiểu sâu hơn**
- SAM là **extension của CloudFormation**: template SAM được CloudFormation biến đổi (transform) thành template đầy đủ với Lambda, IAM role, API Gateway, event source mapping... Một resource `AWS::Serverless::Function` có thể sinh ra nhiều resource CloudFormation.
- Nghĩa là deploy SAM vẫn có stack, ChangeSet, rollback, drift như CloudFormation thường.
- SAM CLI gồm: `sam init`, `sam build`, `sam deploy`, `sam local invoke`, `sam local start-api`, `sam sync`.

**Tình huống thi**
- "Dev muốn test Lambda + API Gateway trên máy cục bộ trước khi deploy, viết hạ tầng ngắn gọn." Đáp án: **SAM** (`sam local`). Sai: CloudFormation thuần (dài và không có chạy local), Beanstalk (không phải serverless).

### Slide 193 · AWS SAM – Recipe
![Slide 193](images/slide-0193.png)

**🎙️ Theo bài giảng**
- Đầu template có **Transform header** để CloudFormation biết cần biến đổi template SAM thành CloudFormation: `Transform: 'AWS::Serverless-2016-10-31'`.
- Dùng construct SAM thay cho CloudFormation: `AWS::Serverless::Function` (Lambda), `AWS::Serverless::Api` (API Gateway), `AWS::Serverless::SimpleTable` (DynamoDB).
- Package và deploy bằng `sam deploy` (trước đây phải `sam package` trước, nay `sam deploy` đã gồm bước đó). Đồng bộ nhanh thay đổi lên Lambda bằng SAM Accelerate: `sam sync --watch`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Dòng `Transform: AWS::Serverless-2016-10-31` là dấu hiệu nhận biết template SAM. Thiếu dòng này, CloudFormation không hiểu `AWS::Serverless::*` và báo lỗi.
- Khi cần, vẫn dùng chung resource CloudFormation thường (ví dụ SQS, SNS) trong cùng template.

**Ví dụ**
```yaml
Transform: AWS::Serverless-2016-10-31
Resources:
  HelloFn:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: python3.12
      Handler: app.handler
      CodeUri: src/
      Events:
        Api:
          Type: Api
          Properties: { Path: /hello, Method: get }
```

**Bẫy thường gặp / So sánh**
- Đề hay hỏi "template có `Transform: AWS::Serverless-2016-10-31`" → đó là **SAM**; `AWS::Include` là transform khác (chèn snippet từ S3); `AWS::LanguageExtensions` cũng là transform khác.

### Slide 194 · Deep Dive into SAM Deployment
![Slide 194](images/slide-0194.png)

**🎙️ Theo bài giảng**
- Code + template SAM → `sam build` (build cục bộ, chuyển thành template CloudFormation + code) → `sam deploy` (zip, upload lên S3, tạo và thực thi **ChangeSet**) → stack CloudFormation gồm Lambda, API Gateway, DynamoDB...

**➕ Bổ sung**
**Hiểu sâu hơn**
- `sam build` gom dependency, đặt artifact vào `.aws-sam/build`, và sinh template đã xử lý. `sam deploy` zip/upload artifact lên S3 rồi tạo **ChangeSet** và execute. Với `--guided` lần đầu, SAM lưu lựa chọn vào `samconfig.toml` để lần sau chỉ gõ `sam deploy`.
- Cờ `--capabilities CAPABILITY_IAM` cần có khi template tạo IAM role (guided mode hỏi bạn).

**Ví dụ**
```bash
sam build
sam deploy --guided
```

**Tình huống thi**
- "Pipeline CI cần deploy SAM app mà không tương tác." Đáp án: `sam build` + `sam deploy --no-confirm-changeset --no-fail-on-empty-changeset` (hoặc dùng CodeBuild chạy lệnh này). Cần quyền IAM tạo/cập nhật stack và upload S3.

### Slide 195 · SAM Accelerate (sam sync)
![Slide 195](images/slide-0195.png)

**🎙️ Theo bài giảng**
- Tập tính năng giảm độ trễ khi deploy. `sam sync` đồng bộ project khai báo trong template SAM lên AWS.
- Nếu chỉ đổi code (không đổi hạ tầng) thì nó **bỏ qua CloudFormation**, gọi thẳng service API nên rất nhanh; tiện test Lambda trên cloud.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Deploy bằng CloudFormation đúng nhưng chậm với vòng lặp sửa code (cả ChangeSet). SAM Accelerate gọi **service API trực tiếp** (ví dụ cập nhật code Lambda) khi chỉ code đổi.
- Đánh đổi: tài nguyên trên cloud có thể **lệch** so với template CloudFormation cho đến lần `sam sync`/deploy đầy đủ tiếp theo. Vì vậy dùng `sam sync` cho **dev**, không cho production.

**Bẫy thường gặp / So sánh**
| | `sam deploy` | `sam sync` |
|---|---|---|
| Cơ chế | CloudFormation ChangeSet | API trực tiếp khi chỉ đổi code |
| Tốc độ | Chậm hơn | Vài giây |
| Dùng cho | Prod, CI/CD | Dev, test nhanh |

### Slide 196 · SAM Accelerate (sam sync) – Examples
![Slide 196](images/slide-0196.png)

**🎙️ Theo bài giảng**
- `sam sync`: đồng bộ cả code và hạ tầng.
- `sam sync --code`: chỉ code, bỏ qua CloudFormation, xong trong vài giây.
- `sam sync --code --resource AWS::Serverless::Function`: chỉ mọi Lambda function và dependency của chúng.
- `sam sync --code --resource-id HelloWorldLambdaFunction`: chỉ một function cụ thể theo resource ID.
- `sam sync --watch`: chạy nền, theo dõi file và tự đồng bộ khi có thay đổi.
- Có thay đổi cấu hình thì dùng `sam sync`; chỉ code thì thêm `--code`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `--code` nghĩa là "chỉ đẩy code, không đụng hạ tầng"; nếu bạn sửa thuộc tính hạ tầng (memory, timeout, env var) thì phải chạy `sam sync` không có `--code` để CloudFormation cập nhật.
- `--watch` giữ tiến trình chạy và tự đồng bộ mỗi lần lưu file; hợp để làm việc liên tục với Lambda thật trên cloud.

**Tình huống thi**
- "Dev sửa code Lambda liên tục, muốn thấy kết quả trên AWS trong vài giây, không chờ CloudFormation." Đáp án: `sam sync --code` (hoặc `--watch`). Sai: `sam deploy` (qua ChangeSet), `sam local invoke` (chạy local, không lên cloud).

---

## Bài: [DVA] Serverless Application Model (SAM) with CodeDeploy
*(slide 197–198)*

### Slide 197 · SAM and CodeDeploy
![Slide 197](images/slide-0197.png)

**🎙️ Theo bài giảng**
- SAM dùng CodeDeploy cập nhật Lambda, tận dụng **traffic shifting qua alias**. Có **pre-traffic hook** và **post-traffic hook** (Lambda để kiểm tra trước khi bắt đầu và sau khi xong chuyển traffic) và **rollback tự động bằng CloudWatch alarm**.
- Luồng: alias đang trỏ v1 → CodeDeploy deployment (từ CI/CD hoặc SAM) → pre-traffic hook (tùy chọn) → chuyển traffic theo chiến lược, giám sát alarm (tùy chọn) → post-traffic hook (tùy chọn) → alias chỉ còn v2.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Lambda deployment của CodeDeploy dùng **alias** làm điểm chuyển traffic: alias `live` ban đầu trỏ v1, rồi CodeDeploy chia trọng số giữa v1 và v2 theo chiến lược. Client luôn gọi alias nên không đổi gì.
- Có hai kiểu hook Lambda: **PreTraffic** (kiểm tra v2 trước khi nhận traffic) và **PostTraffic** (kiểm tra sau khi đã chuyển hết). Hook phải báo kết quả về CodeDeploy (`PutLifecycleEventHookExecutionStatus`), nếu fail thì rollback.
- Alarm CloudWatch (ví dụ lỗi Lambda tăng) kích hoạt **rollback tự động**: alias trả về v1.

**Bẫy thường gặp / So sánh**
| Chiến lược | Cách chuyển traffic |
|---|---|
| Canary10Percent5Minutes | 10% trước, sau 5 phút chuyển 90% còn lại |
| Linear10PercentEvery1Minute | Mỗi phút thêm 10% cho đến 100% |
| AllAtOnce | Chuyển 100% ngay |

**Tình huống thi**
- "Deploy Lambda mới, chuyển dần traffic, tự rollback khi lỗi tăng." Đáp án: SAM `DeploymentPreference` + CodeDeploy + CloudWatch Alarm. Sai: CodeDeploy in-place (chỉ dành cho EC2/on-prem), Beanstalk.

### Slide 198 · SAM and CodeDeploy (YAML)
![Slide 198](images/slide-0198.png)

**🎙️ Theo bài giảng**
- `AutoPublishAlias`: SAM nhận ra code mới, publish version mới và trỏ alias sang version đó.
- `DeploymentPreference`: tốc độ chuyển traffic, gồm Canary, Linear, AllAtOnce (cài đặt CodeDeploy), ví dụ `Canary10Percent10Minutes`.
- `Alarms`: danh sách alarm kích hoạt rollback (ví dụ quá nhiều lỗi ở version mới).
- `Hooks`: Lambda chạy trước/sau khi chuyển traffic, để kiểm thử hoặc chạy code tùy biến.

**➕ Bổ sung**
```yaml
Properties:
  AutoPublishAlias: live
  DeploymentPreference:
    Type: Canary10Percent10Minutes
    Alarms: [!Ref MyErrorAlarm]
    Hooks:
      PreTraffic: !Ref PreTrafficFn
      PostTraffic: !Ref PostTrafficFn
```
**Hiểu sâu hơn**
- `AutoPublishAlias` làm 2 việc: publish version mới mỗi khi code đổi, và cập nhật alias. SAM tự tạo các resource CodeDeploy (application, deployment group, service role) khi có `DeploymentPreference`.
- `Alarms` và `Hooks` là tùy chọn; không có alarm thì mất rollback tự động theo metric.

**Tình huống thi**
- "Thêm chuyển traffic dần cho Lambda trong template SAM với ít thay đổi nhất." Đáp án: thêm `AutoPublishAlias` và `DeploymentPreference` vào function. Thiếu `AutoPublishAlias` thì không có alias để chuyển traffic.

### Các bước demo chính
**🎙️ Theo bài giảng**
- `sam init` (Python, Quick Start Hello World, project `sam-app`), `sam build`, rồi thêm đoạn YAML CodeDeploy vào `template.yaml` (`AutoPublishAlias: live` phải thẳng hàng với Events), dùng `Canary10Percent10Minutes`.
- `sam build` rồi `sam deploy --guided` (region eu-west-2, cho xem changes trước khi deploy, cho phép tạo IAM role, lưu config). ChangeSet có tạo một **CodeDeployServiceRole**.
- Trong Lambda: alias `live` trỏ version 1, test trả "hello world". Trong CodeDeploy có application `sam-app`.
- Sửa `app.py` thành "hello world v2", build và deploy lại. ChangeSet cho thấy sửa alias, function, tạo version mới. Alias hiển thị version 1 và 2 với trọng số **90/10**.
- Trong CodeDeploy có deployment blue/green cho Lambda: pre-validation (không có hook nên thành công), traffic shift 90/10 kéo dài ~10 phút, post-validation, cuối cùng alias trỏ 100% v2.

- `AutoPublishAlias` phải đặt thẳng hàng cấp `Properties` của function (thụt lề sai là lỗi thường gặp).
- Muốn thấy canary, deploy lần 2 xong vào CodeDeploy console xem trọng số alias thay đổi 90/10 rồi 0/100.
- Pre/Post hook chỉ chạy nếu bạn khai báo; trong demo không có hook nên các bước validation tự thành công.

---

## Bài: [DVA] Cloud Development Kit (CDK) - Overview
*(slide 199–202)*

### Slide 199 · AWS Cloud Development Kit (CDK)
![Slide 199](images/slide-0199.png)

**🎙️ Theo bài giảng**
- Định nghĩa hạ tầng bằng ngôn ngữ quen thuộc: JavaScript/TypeScript, Python, Java, .NET. Dùng các **construct** (thành phần cấp cao).
- Ví dụ TypeScript: tạo VPC 3 AZ, ECS cluster gắn vào VPC, rồi Fargate service có ALB (6 task, CPU/memory, ALB public).
- Code không compile thì không sinh được template; code hợp lệ, type-safe thì được "compile" thành template CloudFormation (JSON/YAML). CDK thực chất vẫn chạy trên CloudFormation nhưng linh hoạt hơn, và deploy được cả hạ tầng lẫn code runtime (Lambda, Docker container trên ECS/EKS) cùng nhau. Thầy xem đây là bước tiến so với YAML không type-safe, chỉ biết lỗi ở cuối.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Ba tầng construct: **L1** (`CfnBucket`, ánh xạ 1-1 với CloudFormation), **L2** (`Bucket`, có mặc định hợp lý và helper như `grantRead`), **L3 / patterns** (ví dụ `ApplicationLoadBalancedFargateService` dựng cả cụm tài nguyên).
- Lợi ích: vòng lặp, điều kiện, hàm, kiểm thử đơn vị, tái sử dụng bằng class/package. CDK tự sinh IAM policy tối thiểu qua các hàm `grant*`.

**Ví dụ**
```typescript
const bucket = new s3.Bucket(this, 'Uploads', {
  versioned: true,
  removalPolicy: RemovalPolicy.DESTROY,
});
bucket.grantRead(myLambda);
```

**Tình huống thi**
- "Team dev muốn định nghĩa hạ tầng bằng TypeScript, tái sử dụng bằng class, vẫn dùng CloudFormation để deploy." Đáp án: **AWS CDK**. Sai: SAM (chỉ serverless, YAML), Terraform (không phải dịch vụ AWS, không dùng CloudFormation).

### Slide 200 · CDK in a diagram
![Slide 200](images/slide-0200.png)

**🎙️ Theo bài giảng**
- App CDK (construct: Lambda, DynamoDB, S3, ECS, Step Functions...) viết bằng ngôn ngữ lập trình → `cdk synth` qua CDK CLI → template CloudFormation → CloudFormation tạo hạ tầng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Luồng: code → `cdk synth` (chạy app, sinh **cloud assembly** gồm template trong thư mục `cdk.out`) → `cdk deploy` (upload asset lên bucket bootstrap rồi tạo stack CloudFormation).
- `cdk diff` so sánh stack đã deploy với code hiện tại, giống xem ChangeSet trước.

**Bẫy thường gặp / So sánh**
| Lệnh | Việc làm |
|---|---|
| `cdk init` | Tạo project mẫu |
| `cdk synth` | Sinh template CloudFormation |
| `cdk diff` | So sánh với stack đang chạy |
| `cdk bootstrap` | Chuẩn bị tài nguyên cho deploy (một lần/account/region) |
| `cdk deploy` | Tạo/cập nhật stack |
| `cdk destroy` | Xóa stack |

### Slide 201 · CDK vs SAM
![Slide 201](images/slide-0201.png)

**🎙️ Theo bài giảng**
- **SAM**: tập trung serverless, viết khai báo bằng JSON/YAML, nhanh để bắt đầu với Lambda, dựa trên CloudFormation.
- **CDK**: mọi dịch vụ AWS, viết bằng ngôn ngữ lập trình, cũng sinh CloudFormation.

**➕ Bổ sung**
**Hiểu sâu hơn**
- SAM và CDK đều ra CloudFormation, nên có thể kết hợp: định nghĩa bằng CDK, test Lambda bằng SAM CLI.
- Chọn theo nhu cầu: chỉ có Lambda/API/DynamoDB và thích YAML → SAM. Hạ tầng rộng (VPC, ECS, RDS...), muốn logic lập trình → CDK.

**Tình huống thi**
- "Hạ tầng gồm VPC, ECS Fargate và nhiều dịch vụ, team thạo Python, cần tái sử dụng." Đáp án: CDK. Sai: SAM (tập trung serverless).

### Slide 202 · CDK + SAM
![Slide 202](images/slide-0202.png)

**🎙️ Theo bài giảng**
- Dùng SAM CLI để test CDK app cục bộ: trước hết chạy `cdk synth` để có template (ví dụ `MyCDKStack.template.json`), sau đó `sam local invoke -t MyCDKStack.template.json myFunction`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `sam local` cần một template CloudFormation, nhưng CDK không có sẵn file đó. Vì vậy phải `cdk synth` trước; template nằm trong `cdk.out`. Sau đó chỉ SAM CLI đọc template để chạy Lambda trong container Docker cục bộ.
- Cần Docker trên máy để `sam local invoke` chạy.

**Ví dụ**
```bash
cdk synth --no-staging > template.yaml
sam local invoke MyFunction -t template.yaml
```

**Tình huống thi**
- "Dev dùng CDK, muốn test Lambda cục bộ." Đáp án: `cdk synth` rồi `sam local invoke`. Sai: chạy `cdk deploy` rồi test trên cloud (không phải cục bộ).

---

## Bài: [DVA] Cloud Development Kit (CDK) - Hands On
*(slide 203)*

### Slide 203 · CDK Hands-On
![Slide 203](images/slide-0203.png)

**🎙️ Theo bài giảng**
- Kiến trúc demo: client upload ảnh lên S3 bucket → trigger Lambda → gọi Amazon Rekognition phân tích ảnh → Lambda lưu kết quả vào DynamoDB. Toàn bộ định nghĩa bằng CDK, chạy trong **CloudShell**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Đây là pipeline sự kiện: S3 `ObjectCreated` → Lambda → Rekognition `DetectLabels` → DynamoDB `PutItem`. Trong CDK, khai báo `S3EventSource`/`addEventNotification` và các lệnh `grant*` sinh ra mọi quyền cần thiết.
- **Bootstrap** tạo bucket và ECR để CDK upload code Lambda và asset. Chưa bootstrap thì `cdk deploy` báo lỗi thiếu CDKToolkit.
- `removalPolicy: DESTROY` chỉ xóa được bucket **rỗng**; với bucket có object cần `autoDeleteObjects: true` (CDK tạo custom resource để dọn) hoặc xóa tay.

**Tình huống thi**
- "Deploy CDK app lần đầu trong account/region mới bị lỗi thiếu tài nguyên bootstrap." Đáp án: chạy `cdk bootstrap aws://ACCOUNT/REGION`. Sai: sửa IAM của dev (không phải gốc vấn đề).

### Các bước demo chính
**🎙️ Theo bài giảng**
- Cài CDK: `sudo npm install` thư viện aws-cdk; tạo thư mục `cdk-app` và vào trong (bắt buộc); `cdk init app --language javascript`; `cdk ls` trả về `CdkAppStack`.
- Thay nội dung `lib/cdk-app-stack.js` (cài `nano` bằng yum nếu thiếu). File này là lõi của CDK: import các construct (S3, IAM, Lambda, DynamoDB); bucket có `removalPolicy` DESTROY (xóa bucket khi xóa stack) và `CfnOutput`; tạo role, `addToPolicy`; bảng DynamoDB với partition key; Lambda có env var trỏ tới bucket/bảng; event source S3 trigger Lambda; shorthand `grantReadWrite` thay cho việc tự viết IAM policy.
- Tạo `lambda/index.py` (phát hiện label bằng Rekognition và ghi vào DynamoDB).
- `cdk bootstrap`: làm **một lần cho mỗi account và mỗi region**, chạy ở thư mục chứa `cdk.json`. Nó tạo stack **CDKToolkit** (SSM parameter, IAM role, ECR repository, S3 bucket).
- `cdk synth` in ra template CloudFormation sinh ra; `cdk deploy` xác nhận thay đổi rồi tạo stack `CdkAppStack` (11 resource).
- Kiểm thử: upload ảnh lên bucket → Lambda → Rekognition → item xuất hiện trong DynamoDB với các label phát hiện được.
- Dọn dẹp: **xóa sạch object trong bucket trước**, sau đó chạy lệnh CDK hủy stack (`cdk` + `destroy`).

- Chạy `cdk diff` trước `cdk deploy` để xem thay đổi, giống đọc ChangeSet.
- `cdk bootstrap` làm một lần cho mỗi account + region; deploy sang region khác phải bootstrap region đó.
- Dọn dẹp: bucket có object thì xóa object trước, nếu không `cdk destroy` thất bại và stack kẹt ở trạng thái lỗi.

---

## Bài: [DVA] Step Functions - Overview
*(slide 204–208)*

### Slide 204 · AWS Step Functions
![Slide 204](images/slide-0204.png)

**🎙️ Theo bài giảng**
- Mô hình hóa workflow thành **state machine** (mỗi workflow một state machine): xử lý đơn hàng, data processing, web app, workflow bất kỳ. Định nghĩa bằng JSON, có visualization của workflow và của execution cùng lịch sử.
- Mỗi bước có thể là Lambda, ghi DynamoDB, ECS task...; Step Functions điều phối.
- Khởi động bằng SDK call, API Gateway, EventBridge (CloudWatch Events), hoặc thủ công trong console.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Step Functions là **orchestrator**: giữ trạng thái giữa các bước, tự retry, catch lỗi, chờ, chạy song song. Nếu dùng Lambda gọi Lambda thì bạn phải tự lo hết, và Lambda có giới hạn 15 phút. State machine Standard chạy được tối đa **1 năm**.
- Hai loại: **Standard** (chạy lâu, exactly-once, có lịch sử execution) và **Express** (ngắn, throughput cao, at-least-once, rẻ hơn khi khối lượng lớn).

**Ví dụ**
- Xử lý đơn hàng: ValidateOrder (Lambda) → ChargeCard (Lambda, retry 3 lần) → UpdateInventory (DynamoDB) → SendEmail (SNS). Lỗi thanh toán thì nhánh Catch hoàn tiền/huỷ đơn.

**Bẫy thường gặp / So sánh**
| | Standard | Express |
|---|---|---|
| Thời lượng tối đa | 1 năm | 5 phút |
| Ngữ nghĩa | Exactly-once | At-least-once |
| Dùng cho | Workflow dài, cần audit | Xử lý sự kiện khối lượng lớn |

### Slide 205 · Step Function – Task States
![Slide 205](images/slide-0205.png)

**🎙️ Theo bài giảng**
- Task state làm một việc trong state machine: invoke Lambda, chạy Batch job, chạy ECS task và chờ xong, ghi item vào DynamoDB, publish SNS/SQS, chạy workflow Step Functions khác.
- Hoặc chạy một **Activity**: worker (EC2, ECS, server on-premises) tự **poll** Step Functions để lấy việc rồi trả kết quả. Server ứng dụng không bị gọi mà tự đi hỏi; giống cách SWF hoạt động.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Task có nhiều **service integration pattern**: *Request Response* (gọi xong đi tiếp), *Run a Job* `.sync` (chờ job xong, ví dụ Batch, ECS), *Wait for Callback* `.waitForTaskToken` (dừng đến khi có người gọi `SendTaskSuccess`).
- Activity khác: worker tự long-poll `GetActivityTask`, phù hợp khi worker nằm on-premises hoặc không gọi được từ Step Functions.

**Ví dụ**
```json
"RunBatch": {
  "Type": "Task",
  "Resource": "arn:aws:states:::batch:submitJob.sync",
  "Next": "Done"
}
```

**Tình huống thi**
- "Workflow cần chờ một người duyệt thủ công (có thể vài ngày) rồi tiếp tục." Đáp án: Standard workflow với **waitForTaskToken** (callback). Sai: Wait state cố định, polling bằng Lambda, Express workflow (tối đa 5 phút).

### Slide 206 · Example – Invoke Lambda Function
![Slide 206](images/slide-0206.png)

**🎙️ Theo bài giảng**
- Ví dụ task gọi Lambda trong JSON: tên state, `Type: Task`, `Resource` (Lambda invoke), `Parameters` (function name, payload đầu vào), `Next` (state kế tiếp), và timeout.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `Resource` dạng `arn:aws:states:::lambda:invoke` là **optimized integration**; payload nằm ở `Parameters`, kết quả của Lambda nằm trong `$.Payload` (trừ khi dùng `OutputPath`/`ResultSelector`).
- Có thể thêm `Retry` (ErrorEquals, IntervalSeconds, MaxAttempts, BackoffRate) và `Catch` ngay trong state.

**Ví dụ**
```json
"Invoke": {
  "Type": "Task",
  "Resource": "arn:aws:states:::lambda:invoke",
  "Parameters": { "FunctionName": "HelloFunction", "Payload.$": "$" },
  "TimeoutSeconds": 30,
  "Next": "Check"
}
```

### Slide 207 · Step Function - States
![Slide 207](images/slide-0207.png)

**🎙️ Theo bài giảng**
- **Choice**: kiểm tra điều kiện để rẽ nhánh (có nhánh default). **Fail / Succeed**: dừng execution với thất bại/thành công. **Pass**: chuyển input sang output hoặc chèn dữ liệu cố định, không làm việc. **Wait**: chờ một khoảng thời gian hoặc đến một thời điểm. **Map**: lặp động qua các bước. **Parallel**: chạy nhiều nhánh song song.
- Cần nhớ cho thi: **Parallel** và **Task**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Phân loại: *làm việc* (Task), *điều khiển luồng* (Choice, Parallel, Map, Wait), *kết thúc* (Succeed, Fail), *chỉ biến đổi dữ liệu* (Pass).
- **Parallel**: mỗi nhánh nhận cùng input; kết quả là mảng output của các nhánh. Một nhánh lỗi thì cả state lỗi (trừ khi Catch).
- **Map**: chạy cùng một chuỗi bước cho mỗi phần tử trong mảng input (khác Parallel là các nhánh khác nhau).

**Bẫy thường gặp / So sánh**
| State | Dùng khi |
|---|---|
| Parallel | Nhiều việc khác nhau cùng lúc |
| Map | Cùng một việc cho nhiều phần tử |
| Choice | Rẽ nhánh theo điều kiện |
| Wait | Chờ thời gian/thời điểm |
| Pass | Chèn/chuyển dữ liệu, không làm việc |

**Tình huống thi**
- "Sau upload ảnh cần đồng thời tạo thumbnail, trích metadata và quét virus." Đáp án: **Parallel**. Sai: Map (cùng một việc), Choice (chỉ chọn một nhánh).

### Slide 208 · Visual workflow in Step Functions
![Slide 208](images/slide-0208.png)

**🎙️ Theo bài giảng**
- Ví dụ workflow: submit job → wait X giây → get job status → job xong chưa? chưa thì quay lại wait (vòng lặp), xong thì lấy kết quả cuối, thất bại thì xử lý lỗi, rồi kết thúc.
- Khi execution chạy, bước đang xử lý được tô màu xanh. Thầy hứa phần hands-on và bài error handling sau sẽ làm rõ sức mạnh của Step Functions.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mẫu "poll bằng vòng lặp": Wait → Task (kiểm tra trạng thái) → Choice → quay lại Wait. Dùng Wait state không tốn tiền compute trong khi chờ (so với Lambda ngủ).

**Tình huống thi**
- "Gọi API bên ngoài, kiểm tra trạng thái job mỗi 30 giây đến khi xong, không giữ Lambda chạy." Đáp án: Step Functions với Wait + Choice loop. Sai: Lambda dùng `sleep` (tốn tiền, giới hạn 15 phút).

---

## Bài: [DVA] Step Functions - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Chạy ví dụ Hello World trong **Workflow Studio**: kéo thả component (Lambda, nhiều service/API, Flow như Choice/Parallel/Map, các pattern có sẵn). Workflow sinh ra code **Amazon States Language (ASL)** dạng JSON.
- Cấu hình: tên state machine, loại **Standard hay Express** (liên quan thời lượng và chi phí), role quyền, logging.
- Luồng ví dụ: Pass state đặt biến (`IsHelloWorldExample = true`, thời gian chờ = 3, `CheckpointCount = 0`) → **Choice** kiểm tra `IsHelloWorldExample == true` (đúng thì sang Wait, không thì vào Fail mặc định) → Wait 3 giây → tăng CheckpointCount → Parallel → checkpoint nữa → tổng kết "chạy 3 giây, qua 2 checkpoint".
- Start Execution, xem graph view, input/output từng state, biến, chi tiết và Event History.
- Đổi giá trị thành `false` rồi chạy lại để thấy execution đi nhánh Fail.

**➕ Bổ sung**
- Chọn **Standard** khi workflow dài hoặc cần xem lịch sử; **Express** cho khối lượng lớn, ngắn.
- Sau mỗi lần chạy, xem **Event History** và input/output từng state để debug.
- Role execution do Step Functions tạo chỉ có quyền cho các service trong state machine; thêm service mới thì cập nhật role.

---

## Bài: [DVA] Step Functions - Invoke Lambda - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Create state machine với format **blank**: có thể kéo thả Lambda Invoke trong designer (cấu hình state name, loại integration, function name, payload, input/output, xử lý lỗi), nhưng thầy dán sẵn `state-machine.json` (thư mục step-functions/0-hello-world) vào phần Code cho nhanh.
- Luồng: Lambda Invoke → **Choice** (nếu kết quả chứa "Stephane" thì sang `Is Teacher`, ngược lại sang `Not Teacher`). `Is Teacher` là Pass state với output "Woohoo!"; `Not Teacher` là Fail state với mã lỗi nói rằng không tìm thấy Stephane trong output của Lambda.
- Tạo Lambda `HelloFunction` (Node.js mới nhất): đọc khóa `who` của event và trả "Hello, <who>!". Test với `who = John` → "Hello, John!". Copy ARN dán vào Lambda Invoke.
- Khi tạo state machine, Step Functions **tự tạo execution role** có quyền gọi Lambda (và X-Ray).
- Start execution với `who = Stephane Maarek` → đi nhánh Is Teacher. Chạy lại với `John Doe` → vào Not Teacher và báo lỗi. Có thể xem từng event và thời gian của execution.

**➕ Bổ sung**
- Nếu Lambda Invoke lỗi `AccessDenied`, kiểm tra execution role đã có `lambda:InvokeFunction` cho đúng ARN hay chưa.
- Choice state đọc từ `$.Payload`... nên kiểm tra path/biến trong Choice khớp output Lambda; sai path là lỗi thường gặp.
- Fail state cho `Error` và `Cause` để dễ thấy nguyên nhân trong Event History.

---

## Bài: [DVA] AppConfig - Overview
*(slide 209)*

### Slide 209 · AWS AppConfig
![Slide 209](images/slide-0209.png)

**🎙️ Theo bài giảng**
- Thường cấu hình được đóng gói cùng app (hoặc tách bằng biến môi trường). **AppConfig** cho phép cấu hình, validate và deploy **cấu hình động** nằm ngoài app: đổi cấu hình mà không cần deploy code hay restart app.
- Ví dụ **feature flag**: deploy app với tính năng đang tắt (false), sau đó bật trong AppConfig, app tự nhận. Còn dùng để tinh chỉnh hiệu năng, sửa IP block list/allow list theo thời gian thực. Dùng với app trên EC2, Lambda, ECS, EKS...
- Có thể **deploy dần** thay đổi cấu hình và rollback nếu có vấn đề: CloudWatch giám sát, alarm sẽ kích hoạt rollback.
- Nguồn cấu hình: Parameter Store, SSM Documents, S3 bucket... Ứng dụng định kỳ **poll** để lấy thay đổi.
- Validate cấu hình trước khi phát hành: **JSON Schema** (kiểm tra cú pháp, kiểu dữ liệu) hoặc **Lambda function** (kiểm tra ngữ nghĩa phức tạp bằng code).

**➕ Bổ sung**
**Hiểu sâu hơn**
- AppConfig là một capability của **Systems Manager**. Khái niệm: **Application** → **Environment** → **Configuration profile** (nguồn: free-form hay feature flags) → **Deployment strategy**.
- Deployment strategy quy định tốc độ rollout (ví dụ linear, có thời gian **bake** để theo dõi alarm). Alarm CloudWatch kích hoạt thì tự **rollback**.
- App dùng **AppConfig Agent/extension** (hoặc API `GetLatestConfiguration`) để poll và cache cấu hình.

**Ví dụ**
- Feature flag `new-checkout=false` khi deploy code. Sau khi QA ổn, bật dần trong AppConfig cho 20% instance, theo dõi error rate; xấu thì tự rollback mà không deploy lại code.

**Bẫy thường gặp / So sánh**
| | Parameter Store | AppConfig |
|---|---|---|
| Mục đích | Lưu giá trị/secret | Phát hành cấu hình có kiểm soát |
| Validate | Hạn chế | JSON Schema / Lambda |
| Rollout dần + rollback | Không | Có |

**Tình huống thi**
- "Thay đổi cấu hình app đang chạy dần dần, có validate, tự rollback khi alarm, không deploy lại code." Đáp án: **AppConfig**. Sai: Parameter Store (không có rollout dần), CodeDeploy (deploy code, không phải cấu hình), Secrets Manager (lưu secret).

---

## Bài: [SOA] Systems Manager (SSM) - Overview
*(slide 210–212)*

### Slide 210 · AWS Systems Manager Overview
![Slide 210](images/slide-0210.png)

**🎙️ Theo bài giảng**
- Dịch vụ hay xuất hiện trong đề thi: quản lý đội EC2 và server on-premises ở quy mô lớn, là một bộ công cụ.
- Cho cái nhìn về trạng thái hạ tầng, dễ phát hiện vấn đề, **tự động hóa patching** và tăng compliance. Khi đề hỏi cách patch instance, hoặc chạy automation, thường đáp án là Systems Manager.
- Chạy được cả Windows và Linux, tích hợp CloudWatch metrics/dashboards và AWS Config. **Miễn phí**; chỉ trả tiền tài nguyên mà nó dùng hoặc tạo.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Systems Manager (SSM) là "bảng điều khiển vận hành" cho nhiều máy mà không cần SSH/RDP và không cần mở cổng inbound. Dùng cả cho EC2, VM on-premises, thiết bị edge (gọi chung là **managed nodes**).
- Dùng cho quy mô lớn: chạy lệnh trên hàng trăm instance theo **tag**, vá lỗi theo lịch, thu thập inventory, lưu cấu hình.

**Tình huống thi**
- "Vá lỗi OS cho 500 EC2 Linux/Windows theo lịch, có báo cáo compliance." Đáp án: **SSM Patch Manager** (kèm Maintenance Window). Sai: viết script SSH (khó scale), Inspector (tìm lỗ hổng, không vá), CodeDeploy (deploy ứng dụng).

### Slide 211 · AWS Systems Manager Features
![Slide 211](images/slide-0211.png)

**🎙️ Theo bài giảng**
- Rất nhiều tính năng, nhóm theo:
  - **Node tools**: Fleet Manager, Compliance, Inventory, Hybrid Activations, Session Manager, Run Command, State Manager, Patch Manager, Distributor.
  - **Change management**: Automation, Change Calendar, Maintenance Windows, Documents, Quick Setup.
  - **Application tools**: Application Manager, AppConfig, Parameter Store.
  - **Resource Groups**.
  - **Operations tools**: Explorer, OpsCenter, CloudWatch Dashboard.
- Thầy tô xanh những mục quan trọng cho kỳ thi; đừng bị choáng, console cũng hay đổi vị trí menu, sẽ đi qua các mục chính.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Ghi nhớ nhanh các tính năng chính cho thi:

| Tính năng | Việc làm |
|---|---|
| Run Command | Chạy lệnh/script trên nhiều node, không SSH |
| Session Manager | Shell trên node qua browser/CLI, không mở port 22, log được vào S3/CloudWatch |
| Patch Manager | Vá OS/app theo baseline |
| State Manager | Giữ node ở trạng thái mong muốn theo lịch |
| Automation | Runbook tự động (ví dụ tạo AMI, khởi động lại) |
| Maintenance Windows | Lịch cho tác vụ rủi ro |
| Inventory | Thu thập phần mềm/cấu hình đã cài |
| Parameter Store | Lưu cấu hình/secret theo hierarchy |
| Documents | Định nghĩa hành động (Command, Automation...) |

**Bẫy thường gặp / So sánh**
- **Run Command** chạy một lần (hoặc theo yêu cầu); **State Manager** áp dụng liên tục để giữ trạng thái. **Automation** thao tác ở mức resource AWS (ví dụ stop instance, tạo AMI), còn Run Command thao tác bên trong OS.

**Tình huống thi**
- "Truy cập shell vào EC2 ở private subnet, không mở SSH, cần audit." Đáp án: **Session Manager**. Sai: bastion host + SSH (mở cổng, quản lý key), EC2 Instance Connect (cần SSH).

### Slide 212 · How Systems Manager works
![Slide 212](images/slide-0212.png)

**🎙️ Theo bài giảng**
- Phải cài **SSM Agent** lên hệ thống muốn quản lý (EC2, server hoặc VM on-premises). Agent có sẵn trên **Amazon Linux 2 AMI** và một số Ubuntu AMI; AMI không có thì chạy vài lệnh để cài.
- Instance phải có **IAM role** đủ quyền để nói chuyện với Systems Manager.
- Nếu instance không điều khiển được bằng SSM, thường là do agent không chạy/lỗi hoặc thiếu IAM role.

---

## Bài: [SOA] Start EC2 Instances with SSM Agent - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Systems Manager → **Fleet Manager** ban đầu có 0 managed node.
- Launch 3 EC2: Amazon Linux 2 (đã có SSM agent), t2.micro, không key pair, tạo security group **không có inbound rule nào** (không SSH/HTTP/HTTPS) để chứng minh instance không cần mở cổng vì chính agent kết nối ra SSM.
- Tạo IAM instance profile: role cho EC2 với policy **AmazonSSMManagedInstanceCore**, đặt tên `Amazon EC2 Role for SSM`, gán vào instance.
- Sau khi chạy, refresh Fleet Manager sẽ thấy 3 managed node (platform, OS, source type, agent online, agent version).

**➕ Bổ sung**
- Role cho EC2 dùng managed policy `AmazonSSMManagedInstanceCore`; sau khi gắn role vào instance đang chạy, node có thể mất vài phút mới hiện.
- Security group không cần inbound; nhưng cần outbound 443 và đường ra Internet/VPC endpoint.
- Instance không hiện: kiểm tra theo thứ tự agent, IAM role, mạng.

---

## Bài: [SOA] AWS Tags & SSM Resource Groups
*(slide 213–214)*

### Slide 213 · AWS Tags
![Slide 213](images/slide-0213.png)

**🎙️ Theo bài giảng**
- Tag là cặp key-value gắn lên nhiều loại tài nguyên AWS (hay dùng nhất ở EC2). Tên tự do, thường là Name, Environment, Team.
- Dùng cho nhóm tài nguyên, automation, bảo mật, cost allocation. Nên có nhiều tag hơn là ít.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Tag là metadata để **lọc, tự động hóa, kiểm soát truy cập và phân bổ chi phí**. AWS không gán ý nghĩa cho tag của bạn (trừ tag có prefix `aws:`).
- Ba mục đích chính trong DevOps: (1) nhóm tài nguyên cho SSM/Resource Groups, (2) **ABAC**: IAM policy dùng điều kiện theo tag, (3) **Cost allocation**: bật cost allocation tags trong Billing để báo cáo chi phí theo tag.
- Tag key phân biệt hoa thường, nên `Environment` và `environment` là hai tag khác nhau. Hãy thống nhất quy ước đặt tên.

**Ví dụ**
```json
{
  "Effect": "Allow",
  "Action": "ssm:StartSession",
  "Resource": "arn:aws:ec2:*:*:instance/*",
  "Condition": {"StringEquals": {"ssm:resourceTag/Environment": "dev"}}
}
```
- Policy này chỉ cho mở Session Manager trên instance tag `Environment=dev`.

**Tình huống thi**
- Cần bắt buộc mọi EC2 phải có tag `CostCenter`. → Dùng **AWS Config rule `required-tags`** (hoặc Tag Policies của AWS Organizations để chuẩn hóa key/giá trị). Chỉ gắn tag thủ công thì không bắt buộc được.

**Bẫy thường gặp**
- Tag Policies chuẩn hóa tag (cho phép giá trị nào), còn Config `required-tags` phát hiện thiếu tag. Cả hai không tự tạo tag cho bạn.

### Slide 214 · Resource Groups
![Slide 214](images/slide-0214.png)

**🎙️ Theo bài giảng**
- **Resource Group** tạo nhóm logic từ các tài nguyên có cùng tag: nhóm theo application, các layer của một stack, hoặc phân biệt production với development. Là dịch vụ **theo region**, dùng được với EC2, S3, DynamoDB, Lambda...
- Ví dụ: 3 EC2, hai cái tag `Environment=dev`, một cái `prod`; group với filter `Environment=dev` sẽ chứa hai cái đầu.
- Mục đích: thao tác SSM trực tiếp ở mức group (patch, chạy lệnh...), nên là điều kiện tiên quyết cho các bài sau.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Resource Group là một **truy vấn lưu sẵn**. Có hai loại: dựa trên **tag** (phổ biến) và dựa trên **CloudFormation stack**. Nhóm tự cập nhật khi tài nguyên mới có tag khớp.
- Resource Group được SSM dùng làm **target**: Run Command, Automation, Patch Manager đều chọn đích là group. Nhờ vậy thêm instance mới chỉ cần gắn tag, không phải sửa cấu hình.
- Là dịch vụ theo region, nên group ở `us-east-1` không chứa tài nguyên `eu-west-1`.

**Ví dụ**
```bash
aws resource-groups create-group --name DevGroup \
  --resource-query '{"Type":"TAG_FILTERS_1_0","Query":"{\"ResourceTypeFilters\":[\"AWS::EC2::Instance\"],\"TagFilters\":[{\"Key\":\"Environment\",\"Values\":[\"dev\"]}]}"}'
```

**Tình huống thi**
- Cần chạy Run Command lên mọi EC2 của một ứng dụng, kể cả instance mới do ASG tạo, mà không sửa target. → Gắn tag nhất quán (qua launch template) và dùng **target theo tag hoặc Resource Group**. Liệt kê Instance ID thủ công sẽ bỏ sót máy mới.

**So sánh nhanh**

| Cách chọn target | Tự cập nhật khi có máy mới |
|---|---|
| Instance IDs thủ công | Không |
| Tag / Resource Group | Có |

### Các bước demo chính
**🎙️ Theo bài giảng**
- Gắn tag cho 3 instance: MyDevInstance (Environment=dev, Team=finance), MyProdInstance (prod, finance), MyOtherDevInstance (dev, operations).
- Vào Resource Groups, tạo group **tag-based**, chọn loại tài nguyên EC2, preview kết quả: DevGroup (Environment=dev, 2 instance), ProdGroup (prod, 1 instance), FinanceGroup (Team=finance, 2 instance).

---

## Bài: [SOA] SSM Documents & SSM Run Command
*(slide 215–216)*

### Slide 215 · SSM – Documents
![Slide 215](images/slide-0215.png)

**🎙️ Theo bài giảng**
- **Document** là trung tâm của SSM, viết bằng JSON hoặc YAML: khai báo parameter và các action (step, mỗi step chạy một lệnh...). Ý tưởng gần giống CloudFormation.
- Nhiều document dựng sẵn của AWS để dùng nhanh; sau này sẽ tự viết.
- Document dùng cho Run Command, State Manager, Patch Manager, Automation, và có thể lấy dữ liệu từ Parameter Store để linh động.
- Xem trong console: mục Documents (ở nhóm shared resources) có tab Owned by Amazon / Owned by me / Shared with me. Ví dụ `AWS-ApplyPatchBaseline`: dùng quét hoặc cài patch theo patch baseline, có parameter `operation` và `snapshot ID`; document của AWS không xem được các version, còn document của mình thì có version.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Document có nhiều **loại** (`DocumentType`): **Command** (cho Run Command, State Manager, Maintenance Window), **Automation** (runbook), **Policy** (cho Inventory), **Session** (cấu hình Session Manager), **Package** (cho Distributor), **ChangeCalendar**...
- Nội dung gồm `schemaVersion`, `parameters`, và `mainSteps` (document Command dùng `aws:runShellScript` hoặc `aws:runPowerShellScript`). Document Automation dùng các action như `aws:executeAwsApi`, `aws:changeInstanceState`, `aws:approve`.
- Document có thể **chia sẻ** cho account khác hoặc public; document của bạn có **version** và đặt được version mặc định.

**Ví dụ**
```yaml
schemaVersion: '2.2'
description: Say hello
parameters:
  message: {type: String, default: Hello}
mainSteps:
  - action: aws:runShellScript
    name: hello
    inputs:
      runCommand: ["echo {{ message }}"]
```

**Tình huống thi**
- Cần một quy trình nhiều bước gồm tạo snapshot rồi stop instance, chạy từ bên ngoài. → Document loại **Automation (runbook)**. Document Command chỉ chạy lệnh bên trong instance.

**Bẫy thường gặp**
- Document `AWS-...` của Amazon không sửa được; muốn tuỳ biến phải tạo bản của riêng bạn.

### Slide 216 · SSM – Run Command
![Slide 216](images/slide-0216.png)

**🎙️ Theo bài giảng**
- Chạy cả document (= script) hoặc một lệnh đơn trên nhiều instance, có thể chọn đích bằng resource group.
- **Rate control / error control**: ví dụ chạy trên 1000 instance mà mỗi máy ngừng 1-2 phút thì chạy dần, và dừng nếu có lỗi.
- Tích hợp IAM và CloudTrail (biết ai chạy lệnh). **Không cần SSH**: agent chạy lệnh.
- Output hiển thị trong console, hoặc gửi sang S3 / CloudWatch Logs; trạng thái (in progress, success, failed) gửi qua SNS. EventBridge có thể kích hoạt Run Command.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Run Command gửi lệnh qua agent. Agent poll Systems Manager, nhận lệnh, chạy và trả kết quả, vì thế không cần inbound port hay SSH key.
- **Targets**: Instance IDs, tag, hoặc Resource Group. **Rate control** gồm `MaxConcurrency` (số hoặc %) và `MaxErrors` (số hoặc %). Khi vượt `MaxErrors`, lệnh dừng gửi cho các node còn lại.
- Quyền chạy được kiểm soát bằng IAM (`ssm:SendCommand`), mọi lần gọi đều có trong CloudTrail.

**Ví dụ**
```bash
aws ssm send-command \
  --document-name "AWS-RunShellScript" \
  --targets "Key=tag:Environment,Values=dev" \
  --parameters 'commands=["yum -y update"]' \
  --max-concurrency "10%" --max-errors "1" \
  --cloud-watch-output-config CloudWatchOutputEnabled=true
```

**Tình huống thi**
- Cần cài bản vá khẩn lên 2.000 instance nhưng không được làm sập dịch vụ nếu bản vá lỗi. → Run Command với `MaxConcurrency` nhỏ (ví dụ 5%) và `MaxErrors` thấp (ví dụ 1). Chạy 100% cùng lúc hoặc SSH vòng lặp đều rủi ro và không có kiểm soát lỗi.

**So sánh: Run Command và Automation**

| | Run Command | Automation |
|---|---|---|
| Chạy ở đâu | Bên trong instance | Gọi API AWS từ bên ngoài |
| Document | Command | Automation (runbook) |
| Ví dụ | Cài httpd | Tạo AMI, restart, snapshot |

### Các bước demo chính
**🎙️ Theo bài giảng**
- Mở inbound HTTP 80 cho security group, kiểm tra trước: IP của instance không trả trang web (chưa có web server).
- Tạo document **InstallApache** (loại Command, YAML): một parameter `message` (mặc định "Hello World"), step `runShellScript` chạy: update, cài httpd, start, enable (chạy lại khi reboot), rồi ghi message kèm hostname vào `index.html`; `{{ message }}` lấy từ parameter.
- Run Command: chọn document (Owned by me), đặt message "Custom Hello World", chọn đích là 3 instance (có thể chọn theo tag, thủ công hoặc resource group). Tùy chọn: timeout 600 giây, **concurrency** (50 target một lúc, 1 target, hoặc phần trăm), **error threshold** (dừng sau N lỗi hoặc tỷ lệ %), output sang S3 hoặc CloudWatch Logs (log group `runCommandOutput`), SNS; console còn sinh sẵn lệnh CLI tương đương.
- Chạy từng target một: lần lượt pending → in progress → success. Output xem trong console tối đa **48.000 ký tự**; stdout/stderr đầy đủ nằm trong CloudWatch Logs.
- Mở IP các instance sẽ thấy "Custom Hello World". Tất cả diễn ra dù **không có cổng SSH mở**; agent đã chạy lệnh nên không đánh đổi bảo mật.

---

## Bài: [SOA] SSM Automations
*(slide 217)*

### Slide 217 · SSM – Automation
![Slide 217](images/slide-0217.png)

**🎙️ Theo bài giảng**
- Automation đơn giản hóa việc bảo trì và deploy cho EC2 và tài nguyên AWS khác: restart instance, tạo AMI, tạo EBS snapshot (hoặc RDS snapshot...).
- Ở mức **cao hơn, từ bên ngoài** instance; còn Run Command chạy từ bên trong instance.
- **Runbook** = SSM Document loại Automation, định nghĩa các action trên EC2 hoặc tài nguyên AWS. Có runbook dựng sẵn của AWS hoặc tự viết.
- Cách kích hoạt: thủ công bằng console/CLI/SDK; **EventBridge** rule (target là SSM Automation); theo lịch bằng **Maintenance Window**; hoặc **AWS Config remediation** khi tài nguyên không tuân thủ rule. Ví dụ runbook `AWS-RestartEC2Instance` có thể chạy từ cả năm nguồn này.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Automation chạy **runbook** gồm các step, mỗi step là một action (`aws:executeAwsApi`, `aws:changeInstanceState`, `aws:runCommand`, `aws:approve`, `aws:waitForAwsResourceProperty`, `aws:branch`...). Vì vậy nó có thể gọi bất kỳ API AWS, kể cả chạy Run Command bên trong một step.
- Có **AutomationAssumeRole**: automation assume role này để thực hiện hành động, nên quyền của người bấm chạy và quyền thực thi có thể tách biệt (least privilege).
- Có thể thêm bước **approval** (`aws:approve`) để người có thẩm quyền duyệt trước khi tiếp tục, và chạy **multi-account/multi-region** từ một nơi.

**Ví dụ**
- Một runbook tự vá AMI: launch instance từ AMI cũ, chạy Run Command cập nhật OS, tạo AMI mới, terminate instance tạm. Đây là mô hình của `AWS-UpdateLinuxAmi`.

**Tình huống thi**
- Rule AWS Config phát hiện security group mở port 22 ra 0.0.0.0/0, cần tự khắc phục. → **Config remediation** gắn với **SSM Automation** runbook. Lambda tự viết cũng làm được nhưng đáp án "managed" và ít code hơn thường được chọn.

**Bẫy thường gặp**
- Khi đề nói "restart/snapshot/AMI hàng loạt theo lịch mà không SSH", nghĩ tới **Automation + Maintenance Window hoặc EventBridge**. Khi đề nói "chạy lệnh/script trong OS", nghĩ tới **Run Command**.

### Các bước demo chính
**🎙️ Theo bài giảng**
- Change Management → Automation → Execute automation, chọn document của Amazon (có các category: Remediation, Patching, Security, Instance Management, Data Backups, AMI Management, Cost Management...). Ví dụ Instance Management: attach EBS volume, gắn IAM role, đưa instance vào/ra standby của ASG.
- Chọn `AWS-RestartEC2Instance` (có bản có bước Approval, thầy bỏ vì cần approver là IAM user). Execution mode: Simple, **Rate Control** (từng đích một), Multi-account/Multi-region, hoặc Manual (step-by-step). Chọn target là Instance IDs lấy từ **resource group** DevGroup. Có thể chỉ định IAM role để automation assume (nếu khác người chạy). Rate control 1 target mỗi lần, dừng nếu có 1 lỗi.
- Quan sát các bước: stop instance rồi start instance, đối chiếu trong EC2 console. Lợi ích: restart cả fleet mà không cần mở SSH, không phải viết script, lại có sẵn rate control, xử lý lỗi và log.
- Nên xem các document loại Automation của AWS để hình dung khả năng.

---

## Bài: [SAA/DVA/SOA] SSM Parameter Store
*(slide 218–221)*

### Slide 218 · SSM Parameter Store
![Slide 218](images/slide-0218.png)

**🎙️ Theo bài giảng**
- Nơi lưu cấu hình và secret an toàn; có thể **mã hóa bằng KMS** (tùy chọn). Serverless, scalable, durable, SDK dễ dùng.
- Có **version tracking**, bảo mật qua IAM, thông báo qua EventBridge (một số trường hợp), tích hợp CloudFormation (lấy parameter làm input cho stack).
- Luồng: app lưu/đọc cấu hình plaintext, IAM permission được kiểm tra (ví dụ role của EC2); với cấu hình mã hóa, Parameter Store dùng KMS để mã hóa/giải mã nên app cũng cần quyền với KMS key.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Parameter Store tách **cấu hình khỏi code**: app đọc giá trị lúc chạy, nên đổi cấu hình không cần build lại hay deploy lại.
- Ba kiểu: **String**, **StringList** (chuỗi phân tách bằng dấu phẩy), **SecureString** (mã hóa bằng KMS). Mỗi lần cập nhật tạo **version** mới; có thể gắn **label** (ví dụ `prod`) vào một version để tham chiếu `name:label`.
- Với SecureString, người đọc cần đủ hai quyền: `ssm:GetParameter` và `kms:Decrypt` trên key. Thiếu quyền KMS là lỗi rất hay gặp.

**Ví dụ**
```bash
aws ssm put-parameter --name /shop/prod/db-password \
  --type SecureString --value 'S3cret!' --key-id alias/my-key
aws ssm get-parameter --name /shop/prod/db-password --with-decryption
```
- CloudFormation lấy giá trị bằng parameter type `AWS::SSM::Parameter::Value<String>` hoặc dynamic reference `{{resolve:ssm:/shop/prod/db-url}}`.

**Tình huống thi**
- Lambda đọc SecureString bị `AccessDeniedException` dù đã có `ssm:GetParameter`. → Thiếu quyền **`kms:Decrypt`** trên key mã hóa (role của Lambda và key policy).

**So sánh: Parameter Store và Secrets Manager**

| | Parameter Store | Secrets Manager |
|---|---|---|
| Xoay vòng secret tự động | Không có sẵn | Có (Lambda, tích hợp RDS) |
| Chi phí | Standard miễn phí | Tính phí theo secret |
| Dùng cho | Config + secret đơn giản | Secret cần rotation, replicate đa region |

### Slide 219 · SSM Parameter Store Hierarchy
![Slide 219](images/slide-0219.png)

**🎙️ Theo bài giảng**
- Lưu theo **cây phân cấp**, ví dụ `/my-department/my-app/dev/db-url`, `.../dev/db-password`, `.../prod/db-url`..., cho phép tổ chức có cấu trúc và đơn giản hóa IAM policy (cấp quyền theo cả department, app, hoặc một path môi trường).
- Ví dụ: Lambda dev có IAM role chỉ đọc path dev, Lambda prod đọc path prod; dùng API `GetParameters` hoặc `GetParametersByPath`.
- Mẹo ít người biết: truy cập secret của Secrets Manager qua Parameter Store với path `/aws/reference/secretsmanager/<secret_ID>`.
- **Public parameters** do AWS cung cấp, ví dụ lấy AMI Amazon Linux 2 mới nhất của region: `/aws/service/ami-amazon-linux-latest/amzn2-ami-hvm-x86_64-gp2`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Path giống đường dẫn thư mục, nên IAM policy dùng wildcard theo path: cấp quyền cho `/shop/dev/*` là đủ cho cả nhánh. Đây là cách tách môi trường dev/prod mà không cần tag hay account riêng.
- `GetParametersByPath` mặc định chỉ lấy con trực tiếp của path; thêm `--recursive` mới lấy xuống các tầng sâu hơn.
- Public parameter của AWS (`/aws/service/...`) cho phép template CloudFormation/Launch Template luôn lấy **AMI mới nhất** mà không hard-code AMI ID.

**Ví dụ**
```json
{
  "Effect": "Allow",
  "Action": ["ssm:GetParametersByPath", "ssm:GetParameter*"],
  "Resource": "arn:aws:ssm:eu-west-1:111122223333:parameter/shop/dev/*"
}
```
```yaml
Parameters:
  LatestAmi:
    Type: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>
    Default: /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64
```

**Tình huống thi**
- Cần mỗi lần deploy stack luôn dùng AMI Amazon Linux mới nhất mà không sửa template. → Parameter kiểu `AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>` trỏ tới public parameter. Hard-code AMI ID hay Lambda custom resource là phức tạp hơn.

### Slide 220 · Standard and advanced parameter tiers
![Slide 220](images/slide-0220.png)

**🎙️ Theo bài giảng**
- Hai tier: Standard và Advanced.
  - Tổng số parameter (mỗi account và region): **10.000** so với **100.000**.
  - Kích thước giá trị tối đa: **4 KB** so với **8 KB**.
  - Parameter policies: không có so với có.
  - Chi phí: miễn phí so với tính phí, **0,05 USD/parameter nâng cao/tháng**.

**➕ Bổ sung**
- Trong demo thầy nhắc advanced parameter có thể chia sẻ với account khác, standard thì không.
**Hiểu sâu hơn**
- Chọn tier theo nhu cầu: Standard đủ cho phần lớn config nhỏ. Cần giá trị lớn hơn 4 KB (ví dụ JSON cấu hình dài), nhiều hơn 10.000 parameter, hoặc **parameter policies**, thì dùng Advanced.
- Có thể nâng Standard lên Advanced, nhưng **không hạ ngược** Advanced về Standard (muốn hạ phải xóa và tạo lại). Đây là điểm hay bị hỏi.
- Advanced parameter chia sẻ được qua AWS RAM giữa các account (theo demo của bài giảng).

**Ví dụ**
- App có file cấu hình JSON 6 KB và cần tự hết hạn sau 90 ngày → bắt buộc Advanced (vượt 4 KB, cần Expiration policy).

**Tình huống thi**
- Cần lưu giá trị 7 KB và có policy tự xóa. → **Advanced tier**. Standard không đủ dung lượng lẫn không có policies; Secrets Manager cũng được cho secret nhưng đề nói Parameter Store thì chọn Advanced.

**So sánh**

| | Standard | Advanced |
|---|---|---|
| Số lượng | 10.000 | 100.000 |
| Kích thước | 4 KB | 8 KB |
| Policies | Không | Có |
| Phí | Miễn phí | 0,05 USD/tháng/parameter |

### Slide 221 · Parameters Policies (for advanced parameters)
![Slide 221](images/slide-0221.png)

**🎙️ Theo bài giảng**
- Chỉ cho advanced parameter. Gán **TTL** (ngày hết hạn) để buộc cập nhật hoặc xóa dữ liệu nhạy cảm như password; gán được nhiều policy cùng lúc.
- Ba loại: **Expiration** (xóa parameter vào thời điểm cho trước), **ExpirationNotification** (EventBridge báo trước, ví dụ 15 ngày trước khi hết hạn để kịp cập nhật), **NoChangeNotification** (EventBridge báo nếu parameter không đổi trong N ngày, ví dụ 20).

**➕ Bổ sung**
```json
[{"Type":"Expiration","Version":"1.0","Attributes":{"Timestamp":"2026-12-31T00:00:00.000Z"}},
 {"Type":"ExpirationNotification","Version":"1.0","Attributes":{"Before":"15","Unit":"Days"}}]
```
**Hiểu sâu hơn**
- Policy chạy ở phía dịch vụ: bạn không cần Lambda hay cron. Đến hạn, Parameter Store tự xóa (Expiration) hoặc phát event để bạn phản ứng.
- Hai policy thông báo gửi sự kiện tới **EventBridge**, từ đó nối SNS/Lambda/email. Có thể gán đồng thời cả ba policy cho một parameter.
- Dùng tốt cho **credential tạm** và nhắc đổi password định kỳ khi Parameter Store dùng như kho secret đơn giản.

**Ví dụ**
```json
[{"Type":"NoChangeNotification","Version":"1.0","Attributes":{"After":"20","Unit":"Days"}}]
```
- Nếu 20 ngày parameter không đổi, EventBridge nhận sự kiện và có thể gửi SNS nhắc xoay password.

**Tình huống thi**
- Yêu cầu: cảnh báo 15 ngày trước khi một parameter hết hạn. → Advanced parameter + **ExpirationNotification** (Before=15, Unit=Days) + EventBridge rule tới SNS. Standard parameter không hỗ trợ policies.

**Bẫy thường gặp**

| Policy | Hành động |
|---|---|
| Expiration | Xóa parameter |
| ExpirationNotification | Báo trước khi bị xóa |
| NoChangeNotification | Báo khi lâu không cập nhật |

---

## Bài: [SAA/DVA/SOA] SSM Parameter Store - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Systems Manager → Application Tools → Parameter Store → Create parameter. Đặt tên theo phân cấp: `/my-app/dev/db-url`.
- Tier Standard (10.000 parameter, 4 KB, không chia sẻ account khác) hay Advanced (100.000, 8 KB, chia sẻ được). Type: **String**, **StringList**, **SecureString**. Với String, data type là text hoặc `aws:ec2:image`.
- `db-url` kiểu String, xem được version history khi cập nhật. `db-password` kiểu **SecureString** mã hóa bằng KMS (key mặc định `alias/aws/ssm` hoặc key tự tạo); console chỉ hiện giá trị sau khi bấm "show decrypted value" và chỉ khi có quyền KMS. Tạo thêm các parameter prod.
- CloudShell: `aws ssm get-parameters --names /my-app/dev/db-url /my-app/dev/db-password` → SecureString trả về dạng mã hóa; thêm `--with-decryption` để giải mã (cần quyền KMS).
- `aws ssm get-parameters-by-path --path /my-app/dev` trả mọi parameter trong namespace; với `/my-app` chỉ ra kết quả khi thêm `--recursive`; có thể kèm `--with-decryption`.

**➕ Bổ sung**
- Đặt tên có tiền tố môi trường (`/my-app/dev/...`) ngay từ đầu để IAM policy theo path hoạt động; đổi tên parameter sau này phải tạo lại.
- Quên `--with-decryption` sẽ nhận giá trị mã hóa; có `--with-decryption` mà vẫn lỗi thì kiểm tra quyền `kms:Decrypt`.
- `get-parameters-by-path` không có `--recursive` chỉ trả về một cấp; nhớ thêm cờ này khi có nhiều tầng.

---

## Bài: [SOA] SSM Patch Manager and Maintenance Windows
*(slide 222–226)*

### Slide 222 · SSM – Patch Manager
![Slide 222](images/slide-0222.png)

**🎙️ Theo bài giảng**
- Patch Manager tự động hóa việc patch managed instance: cập nhật OS, ứng dụng, bảo mật. Hỗ trợ EC2 và server on-premises; Linux, macOS, Windows.
- Patch theo yêu cầu, hoặc theo lịch bằng **Maintenance Window**.
- Quét instance và tạo **patch compliance report** (danh sách patch còn thiếu); report có thể gửi vào S3 để xử lý tiếp.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Patch Manager làm 2 việc: **Scan** (chỉ báo cáo patch thiếu) và **Scan and install**. Kết quả là dữ liệu **compliance** (Compliant/Non-compliant) xem ở Compliance và Patch Manager dashboard.
- Cơ chế: Run Command chạy document `AWS-RunPatchBaseline`; agent hỏi baseline áp dụng rồi quét/cài. Có thể cài kèm **reboot** nếu cần.
- Với Linux, Patch Manager dùng trình quản lý gói của OS (yum/dnf, apt, zypper...). Với Windows dùng Windows Update.

**Ví dụ**
```bash
aws ssm send-command --document-name AWS-RunPatchBaseline \
  --targets Key=tag:Patch Group,Values=Prod \
  --parameters Operation=Install,RebootOption=RebootIfNeeded
```

**Tình huống thi**
- Cần biết instance nào thiếu bản vá bảo mật mà chưa muốn cài. → Chạy `AWS-RunPatchBaseline` với `Operation=Scan` và xem Patch compliance. Chọn "Install" sẽ thay đổi hệ thống ngoài yêu cầu.

**Bẫy thường gặp**
- Patch Manager vá OS và phần mềm theo baseline, nó không thay thế việc build AMI mới (immutable) khi đề yêu cầu "không thay đổi instance đang chạy".

### Slide 223 · SSM – Patch Manager (Patch Baseline, Patch Group)
![Slide 223](images/slide-0223.png)

**🎙️ Theo bài giảng**
- Hai thành phần cần biết: **patch baseline** và **patch group**.
- **Patch baseline**: định nghĩa patch nào nên/không nên cài; tự tạo baseline tùy biến với patch được duyệt/bị từ chối; patch có thể **tự duyệt sau N ngày** kể từ khi phát hành (phòng khi không ai duyệt). Mặc định chỉ cài patch **critical** và liên quan **bảo mật**.
- **Patch group**: gắn một nhóm instance với một patch baseline cụ thể (ví dụ nhóm dev, test, prod). Instance phải có tag với key **`Patch Group`**; một instance chỉ thuộc **một** patch group; một patch group chỉ đăng ký với **một** patch baseline.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Baseline trả lời "vá cái gì", patch group trả lời "vá máy nào bằng baseline nào". Máy không có tag `Patch Group` dùng **default baseline** của OS đó.
- Baseline có **approval rules**: lọc theo classification (Security, CriticalUpdates...), severity, product, kèm **auto-approval delay** (ví dụ duyệt sau 7 ngày kể từ khi patch phát hành). Có thêm danh sách approved/rejected patch riêng.
- Tag key phải đúng là `Patch Group` (có khoảng trắng, phân biệt hoa thường). Nếu bật "Allow instance tags in EC2 metadata" thì dùng key `PatchGroup` (không khoảng trắng).

**Ví dụ**
- Prod chỉ nhận patch đã ra ít nhất 14 ngày (đã được kiểm chứng ở dev), còn Dev nhận sau 0 ngày. → Hai baseline có auto-approval delay khác nhau, gắn với patch group `Dev` và `Prod`.

**Tình huống thi**
- Muốn Dev và Prod dùng hai bộ patch khác nhau. → Tạo 2 patch baseline, gắn tag `Patch Group` vào instance, đăng ký mỗi patch group với baseline của nó. Một instance không thể thuộc 2 patch group.

**So sánh**

| | Patch baseline | Patch group |
|---|---|---|
| Bản chất | Quy tắc patch nào được duyệt | Tag gom instance |
| Quan hệ | 1 baseline có nhiều group | 1 group chỉ 1 baseline |

### Slide 224 · SSM – Patch Manager Patch Baselines
![Slide 224](images/slide-0224.png)

**🎙️ Theo bài giảng**
- **Predefined baseline**: AWS quản lý cho từng hệ điều hành, không sửa được. Để chạy dùng document `AWS-RunPatchBaseline` (áp patch OS và ứng dụng cho Linux, macOS, Windows Server).
- **Custom baseline**: tự chọn OS, patch tự duyệt/cho phép/từ chối, và có thể chỉ định kho patch tùy biến hoặc thay thế (ví dụ kho patch nội bộ của công ty).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Baseline dựng sẵn của AWS cho từng OS nằm ở trạng thái chuẩn và **không sửa được**; để tuỳ biến phải **clone/tạo custom baseline**.
- Với custom baseline, quy tắc điển hình: classification = Security, severity = Critical/Important, auto-approve sau N ngày. Có thể khai báo **alternative patch source** (repo nội bộ) cho Linux.
- Cần compliance cao thì đặt baseline **chặn** một patch gây lỗi (rejected patches) mà không phải dừng hết patch.

**Ví dụ**
- Công ty không cho máy prod ra Internet nên dùng mirror yum nội bộ. → Custom baseline với patch source trỏ tới repo nội bộ.

**Tình huống thi**
- Một bản vá làm hỏng ứng dụng, cần loại nó khỏi mọi lần patch tiếp theo. → Thêm vào danh sách **rejected patches** của custom baseline. Sửa predefined baseline là không thể; xoá Patch Manager là quá mức.

**Bẫy thường gặp**
- Predefined baseline = AWS quản lý, không sửa. Muốn kiểm soát = custom. Nhớ document thực thi là `AWS-RunPatchBaseline`.

### Slide 225 · SSM – Patch Manager (diagram)
![Slide 225](images/slide-0225.png)

**🎙️ Theo bài giảng**
- Ví dụ: 3 EC2 có SSM agent, tag `OS=Windows`; một cái thêm `Patch Group=Dev`, một cái `Patch Group=Prod`, một cái không có patch group.
- Patch Manager có hai baseline: baseline **Default** (dùng cho instance không có patch group) và baseline gắn với patch group `Dev`. Instance nào tag Dev nhận baseline Dev, các instance còn lại nhận baseline mặc định.
- Run Command chạy document `AWS-RunPatchBaseline` (khởi từ console, SDK hoặc maintenance window); SSM agent trên instance hỏi Patch Manager để biết baseline nào áp dụng rồi cài patch.
- Khi dùng Maintenance Window thì dùng **rate control** để giới hạn số lượng/phần trăm đích chạy song song.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Đọc sơ đồ theo thứ tự: (1) Run Command/Maintenance Window gửi `AWS-RunPatchBaseline`, (2) agent trên instance hỏi Patch Manager "baseline của tôi là gì" dựa trên tag `Patch Group`, (3) agent quét/cài theo baseline, (4) kết quả báo về dưới dạng compliance.
- Instance không có tag `Patch Group` rơi vào baseline mặc định. Đây là nguyên nhân khi một số máy bất ngờ nhận patch khác dự kiến.
- Với đội lớn, rate control trong Maintenance Window tránh việc cả fleet reboot cùng lúc.

**Ví dụ**
- 100 instance prod sau ALB: concurrency 10%, error threshold 1 → chỉ 10 máy patch cùng lúc, nếu lỗi thì dừng, dịch vụ vẫn đủ capacity.

**Tình huống thi**
- Một số instance Windows không nhận baseline tuỳ biến dù đã tạo. → Thiếu tag `Patch Group` đúng key, hoặc patch group chưa đăng ký với baseline đó. Máy chạy baseline mặc định thay vì lỗi báo.

### Slide 226 · SSM – Maintenance Windows
![Slide 226](images/slide-0226.png)

**🎙️ Theo bài giảng**
- Định nghĩa lịch thực hiện hành động trên instance: patch OS, cập nhật driver, cài phần mềm... (ví dụ chạy 3-5 giờ sáng).
- Một maintenance window gồm: **schedule**, **duration**, tập **instance đăng ký**, tập **task đăng ký**.
- Cho thi: Patch Manager dùng để patch instance, và có thể chạy trong một maintenance window cụ thể với rate control.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Maintenance Window chạy **task** trên **target** trong khung giờ cho trước. Loại task: **Run Command**, **Automation**, **Lambda**, **Step Functions**.
- Schedule dạng cron/rate, có duration và `cutoff` (ngừng bắt đầu task mới trước khi window đóng một khoảng). Task chưa chạy xong khi hết window có thể bị cắt, nên cần ước lượng đủ thời gian.
- Target đăng ký bằng tag hoặc Resource Group; cùng window có thể có nhiều task với priority khác nhau.

**Ví dụ**
```bash
aws ssm create-maintenance-window --name Sunday3AM \
  --schedule "cron(0 3 ? * SUN *)" --duration 3 --cutoff 1 \
  --no-allow-unassociated-targets
```

**Tình huống thi**
- Cần vá server production chỉ vào 3-5 giờ sáng Chủ nhật, tự động. → **Maintenance Window** với task Run Command `AWS-RunPatchBaseline` và rate control. EventBridge lịch cũng chạy được nhưng không có khái niệm target/duration/cutoff như Maintenance Window và không phải cách SSM chuẩn cho patch.

**Bẫy thường gặp**
- Window định nghĩa **khi nào**; Patch Manager/baseline định nghĩa **vá gì**. Hai thứ kết hợp, không thay thế nhau.

---

## Bài: [SOA] SSM Patch Manager and Maintenance Windows - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Patch Manager → **Create patch policy** (`DemoPolicy`): chọn chỉ **scan** hoặc **scan and install**; lịch quét (ví dụ hàng ngày 1:00 AM) và lịch cài (ví dụ Chủ nhật hàng tuần); cho phép reboot nếu cần.
- Patch baseline: dùng baseline mặc định khuyến nghị của AWS cho từng OS, hoặc tạo baseline riêng. Có thể ghi log patch ra S3.
- Targets: region hiện tại hoặc nhiều region; áp dụng cho mọi managed node hay chọn thủ công. **Rate control** (ví dụ 10% node mỗi lần) và **error threshold** để dừng khi có nhiều lỗi, tránh sập cả fleet; chọn IAM role/instance profile. Thầy không tạo thật.
- Dashboard của Patch Manager: node patching details, danh sách patch baseline theo OS (tạo baseline riêng với approval rules và exceptions), danh sách patch, tích hợp **Security Hub**.
- **Maintenance Windows** (menu bên trái): tạo `DemoMaintenanceWindow`, cho phép unregistered targets, lịch kiểu cron/rate (ví dụ hàng ngày 3:00 AM), duration 2 giờ, "stop initiating tasks" 0 giờ trước khi đóng.
- Trong window, đăng ký task kiểu **Run command** (tên `patch`), document `AWS-RunPatchBaseline`, chọn đích, concurrency 1 và error 0. Tức patch chỉ chạy trong khung giờ này. Xong thì xóa window để dọn dẹp.

**➕ Bổ sung**
- Bắt đầu bằng chế độ **scan only** để xem compliance trước khi bật install; cần reboot thì kiểm tra giờ vá không trùng giờ cao điểm.
- Trong Maintenance Window, đặt concurrency thấp (1) và error threshold nhỏ khi thử để tránh vá hàng loạt lỗi.
- Nhớ xoá window, patch policy sau demo để tránh task chạy ngoài ý muốn.

---

## Bài: [SOA] SSM Session Manager
*(slide 227–229)*

### Slide 227 · SSM – Session Manager
![Slide 227](images/slide-0227.png)

**🎙️ Theo bài giảng**
- Mở **shell an toàn** trên EC2 và server on-premises, qua console, CLI hoặc Session Manager SDK. **Không cần SSH, bastion host hay SSH key.** Hỗ trợ Linux, macOS, Windows.
- Ghi log kết nối và các lệnh đã chạy; log phiên gửi được vào **S3** hoặc **CloudWatch Logs**; CloudTrail có thể bắt sự kiện `StartSession`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Session Manager dùng kênh WebSocket qua endpoint `ssmmessages`, do agent chủ động mở. Vì vậy không cần port 22, bastion host, public IP hay quản lý SSH key.
- Ba lớp kiểm soát/audit: (1) IAM quyết định ai được `ssm:StartSession`, (2) **CloudTrail** ghi sự kiện bắt đầu/kết thúc phiên, (3) **session logging** ghi nội dung lệnh vào S3/CloudWatch Logs.
- Còn hỗ trợ **port forwarding** (ví dụ tới RDS trong private subnet) mà vẫn không mở port.

**Ví dụ**
```bash
aws ssm start-session --target i-0123456789abcdef0
aws ssm start-session --target i-0123456789abcdef0 \
  --document-name AWS-StartPortForwardingSession \
  --parameters portNumber=3306,localPortNumber=3306
```
- CLI cần cài thêm **Session Manager plugin**.

**Tình huống thi**
- Audit yêu cầu ghi lại mọi lệnh admin gõ trên EC2 và không mở port inbound. → Session Manager + bật logging vào S3/CloudWatch Logs. CloudTrail chỉ ghi sự kiện API (bắt đầu phiên), không ghi nội dung lệnh.

### Slide 228 · SSM – Session Manager (IAM permissions)
![Slide 228](images/slide-0228.png)

**🎙️ Theo bài giảng**
- Dùng IAM để kiểm soát user/group nào được dùng Session Manager và trên instance nào; dùng **tag** để giới hạn chỉ vài EC2 cụ thể.
- Instance cần quyền truy cập SSM và ghi vào S3/CloudWatch. Có thể giới hạn các lệnh user được chạy trong phiên.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Có hai phía quyền: **người dùng** cần `ssm:StartSession` (và thường `ssm:TerminateSession`, `ssm:ResumeSession`); **instance** cần instance profile để nhời agent nói chuyện với SSM, cộng quyền ghi log nếu bật logging.
- Giới hạn bằng `Resource` (ARN instance) hoặc `Condition` trên tag `ssm:resourceTag/<key>`. Có thể ép user chỉ dùng một Session document cụ thể để hạn chế kiểu phiên (ví dụ chỉ port forwarding).
- Nếu bật mã hóa phiên bằng KMS, instance và user cần thêm quyền KMS.

**Ví dụ**
- Đội dev chỉ được vào instance tag `Team=dev`; đội ops được vào tất cả. → Hai IAM policy khác nhau dùng cùng một dạng condition tag.

**Tình huống thi**
- User có `ssm:StartSession` nhưng không kết nối được, và instance không hiện "Connect" khả dụng. → Instance **chưa là managed node** (thiếu instance profile/agent/network). Quyền user chưa phải vấn đề.

### Slide 229 · SSH vs. SSM Session Manager
![Slide 229](images/slide-0229.png)

**🎙️ Theo bài giảng**
- Với SSH: security group phải mở **inbound port 22** (ví dụ từ IP của user).
- Với Session Manager: user kết nối qua console/CLI/SDK, instance có SSM agent và IAM instance profile (`AmazonSSMManagedInstanceCore`); **không cần inbound rule nào**, kết nối do agent chủ động ra ngoài. Dữ liệu phiên có thể ghi vào CloudWatch Logs hoặc S3.
- Khác với SSH truyền thống và cả EC2 Instance Connect (bên dưới vẫn là SSH). SSH không để lại lịch sử lệnh nên kém an toàn và kém compliance; Session Manager thì có log.
- Ví dụ IAM policy: cho phép kết nối mọi instance miễn là resource tag `Environment=dev`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Đề thi thường đặt Session Manager cạnh SSH và EC2 Instance Connect. Điểm khác cốt lõi: SSH/EIC cần **inbound 22** (Instance Connect cần đường mạng tới port 22 dù không cần quản lý key lâu dài), Session Manager **không cần inbound**.
- Session Manager là lựa chọn đầu tiên khi đề nói "bảo mật, audit, không mở port, không bastion".

**So sánh**

| | SSH | EC2 Instance Connect | Session Manager |
|---|---|---|---|
| Inbound 22 | Có | Có | Không |
| Quản lý key | Key dài hạn | Key tạm (60 giây) qua IAM | Không cần |
| Log lệnh | Không sẵn | Không sẵn | Có (S3/CWL) |
| Kiểm soát bằng | Key + SG | IAM + SG | IAM (+ tag) |

**Tình huống thi**
- Công ty muốn xóa bastion host, không mở port 22, và có log mọi phiên. → **Session Manager**. Nâng cấp bastion lên instance lớn hơn hay thêm NACL vẫn giữ port 22 và không có audit lệnh.

---

## Bài: [SOA] SSM Session Manager - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Session Manager → Start session trên MyProdInstance dù security group **không có inbound rule SSH**. Vào được shell ngay: chạy `echo`, `ls`, `sudo su` để nâng quyền, `cd /home/ec2-user`, thử `yum install -y httpd` (đã cài từ trước bằng Run Command).
- Toàn bộ phiên được log; kết thúc phiên rồi xem **Session history**.
- **Preferences**: idle timeout, mã hóa phiên bằng KMS, chạy phiên dưới một user cụ thể trên Linux (ví dụ `ec2-user`), bật log CloudWatch Logs và S3, shell profile cho Linux/Windows. Nhiều công ty dùng Session Manager vì kiểm soát và compliance tốt hơn SSH.

**➕ Bổ sung**
- Nếu "Start session" bị mờ, kiểm tra instance có hiện trong Fleet Manager không trước; đây là lỗi hay gặp nhất (IAM profile/agent/network).
- Muốn có bằng chứng audit, bật logging S3/CloudWatch Logs trong Preferences trước khi demo; Session history chỉ cho thấy metadata phiên.
- CLI: `aws ssm start-session --target <instance-id>` cần cài Session Manager plugin.

---

## Bài: [SOA] SSM Cleanup

### Các bước dọn dẹp
**🎙️ Theo bài giảng**
- Fleet Manager đang có 3 managed instance: terminate cả ba EC2 để không phát sinh chi phí.

**➕ Bổ sung**
- Terminate EC2 xong kiểm tra Fleet Manager; node "Connection lost" biến mất sau vài giờ.
- Xoá luôn Resource Group, Document, parameter demo không dùng nữa; phần lớn không mất phí nhưng nên gọn.

---

## Bài: SSM Default Host Management Configuration (DHMC)
*(slide 230)*

### Slide 230 · Systems Manager – Default Host Management Configuration
![Slide 230](images/slide-0230.png)

**🎙️ Theo bài giảng**
- Thông thường EC2 phải có IAM role (instance profile) cho SSM. Với **DHMC**, EC2 trở thành managed instance **không cần instance profile**.
- Cơ chế: mỗi EC2 có **instance identity role**, loại IAM role không có quyền gì ngoài việc định danh instance với dịch vụ AWS (như Systems Manager); bạn không điều khiển nó và nó khác với instance profile. Nhờ role này, instance tự nhận diện với Systems Manager, và Systems Manager truyền một IAM role (`AWSSystemsManagerDefaultEC2InstanceManagementRole`) cho instance để được quản lý.
- Yêu cầu: bật **IMDSv2** (không hỗ trợ IMDSv1) và SSM agent phiên bản đủ mới.
- Khi đã được quản lý sẽ tự bật **Session Manager, Patch Manager, Inventory**, và SSM agent được **tự cập nhật**.
- Phải bật **theo từng region**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Vấn đề DHMC giải quyết: phải gắn instance profile cho **từng** EC2 thật phiền, nhất là với nhiều account và instance do team khác tạo. DHMC cho Systems Manager quyền quản lý **mức account/region**.
- Thứ tự ưu tiên: nếu instance đã có instance profile cho SSM thì dùng profile đó; DHMC chỉ làm nền cho các instance thiếu quyền. Nếu cần quyền bổ sung (ví dụ ghi log S3), vẫn phải gắn instance profile.
- DHMC hỗ trợ EC2, không dành cho server on-premises (dùng Hybrid Activation).

**Ví dụ**
- Tổ chức có 200 account, security muốn mọi EC2 đều patch được. Bật DHMC qua từng region/account (có thể dùng Quick Setup) thay vì sửa từng launch template.

**Tình huống thi**
- EC2 không có IAM role nhưng cần được Patch Manager quản lý. → Bật **Default Host Management Configuration** (cần IMDSv2). Gắn role `AmazonSSMManagedInstanceCore` cho từng instance vẫn được, nhưng đây là cách thủ công, không đúng ý "không cần role".

**Bẫy thường gặp**
- DHMC bật theo **region**, cần **IMDSv2**; agent quá cũ thì instance không hiện (như trong demo).

---

## Bài: SSM Default Host Management Configuration (DHMC) - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Fleet Manager → bật Default host management configuration (một thiết lập, tạo IAM role theo khuyến nghị) → Configure.
- Launch EC2 Amazon Linux 2023 (64-bit x86), IMDS đang là **V2 only** theo mặc định của AL2023; instance **không gắn IAM role** nào.
- Lúc đầu chưa xuất hiện trong managed nodes vì SSM agent chưa đủ phiên bản (cần > 3.2.x). Kết nối vào instance, dừng agent, cài bản mới theo hướng dẫn "manually installing SSM agent" (agent lên 3.2.923), kiểm tra agent đang chạy.
- Refresh Fleet Manager: instance xuất hiện dù **không có IAM role**.
- Dọn dẹp: tắt DHMC (configure → disable) và terminate instance.

**➕ Bổ sung**
- Trước khi tìm lỗi "không hiện", kiểm tra phiên bản SSM agent và IMDSv2 trước; đây là hai nguyên nhân phổ biến nhất.
- Nhớ tắt DHMC khi xong vì nó áp dụng cho cả region.

---

## Bài: SSM Hybrid Environments
*(slide 231–232)*

### Slide 231 · Systems Manager - Hybrid Environments
![Slide 231](images/slide-0231.png)

**🎙️ Theo bài giảng**
- SSM quản lý được server on-premises, thiết bị IoT, edge device và VM (kể cả VM ở cloud khác). EC2 instance có prefix **`i-`**, còn hybrid managed node có prefix **`mi-`**.
- Quy trình: (1) tạo **Hybrid Activation** trên Systems Manager, (2) nhận activation code và ID, (3) cài SSM agent lên server, (4) đăng ký agent với activation code và ID, (5) xuất hiện managed instance `mi-...`.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Hybrid Activation là cách đăng ký máy ngoài AWS: vì không có instance profile, máy dùng **activation code + ID** để nhận một IAM service role do SSM cấp. Đây là lý do cần bước 1-2 trong quy trình.
- Activation có **registration limit** (số máy dùng chung 1 activation) và **hạn sử dụng** (mặc định 24 giờ, tối đa 30 ngày). Hết hạn thì phải tạo activation mới.
- Sau khi đăng ký, mọi tính năng SSM (Run Command, Patch, Session Manager, Inventory) dùng như với EC2.

**Ví dụ**
```bash
aws ssm create-activation --default-instance-name onprem \
  --iam-role AmazonSSMRoleForHybrid --registration-limit 10
```

**Tình huống thi**
- 300 server on-premises cần patch bằng Patch Manager theo lịch. → Hybrid Activation + SSM Agent, rồi Maintenance Window. Không cần VPN/Direct Connect bắt buộc cho SSM nếu máy ra được endpoint HTTPS.

**Nhận biết nhanh**

| Prefix | Loại |
|---|---|
| `i-` | EC2 instance |
| `mi-` | Hybrid managed instance |

### Slide 232 · Automating SSM Hybrid Activations Creation
![Slide 232](images/slide-0232.png)

**🎙️ Theo bài giảng**
- Có thể tự động hóa: server khi khởi động gửi HTTP GET tới **API Gateway**, payload chuyển vào **Lambda**, Lambda gọi API tạo hybrid activation trên Systems Manager, trả code và ID về qua API Gateway cho server để tự đăng ký. Chỉ cần nhớ sơ đồ, không cần nhớ script.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Vấn đề: activation có hạn và giới hạn số lần, nên khi triển khai hàng trăm server không nên tạo tay. Giải pháp: server gọi **API Gateway → Lambda → SSM CreateActivation**, rồi nhận code/ID trả về để tự đăng ký.
- Lambda là nơi **nắm quyền** `ssm:CreateActivation` và `iam:PassRole`; server on-premises chỉ cần gọi được API Gateway, nên không phải giữ credential AWS dài hạn.
- Nên bảo vệ API Gateway (API key, IAM, hay Authorizer) vì ai gọi được sẽ tạo được activation.

**Tình huống thi**
- Cần tự động đăng ký hàng loạt server mới vào SSM mà không nhúng credential IAM cố định vào image. → Mô hình API Gateway + Lambda tạo activation theo yêu cầu. Nhúng access key vào image không an toàn.

---

## Bài: SSM Hybrid Environments - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Systems Manager → Node Management → **Hybrid Activations** → Create activation cho 1 instance (dùng role mặc định); nhận activation code và ID.
- Giả lập server on-premises bằng EC2 Ubuntu (đã có SSM agent, không có IAM role, không được quản lý vì DHMC đang tắt). Kết nối bằng EC2 Instance Connect, kiểm tra agent bằng `systemctl status` rồi **dừng agent**.
- Chạy lệnh đăng ký (copy từ console), thay activation code, activation ID và region (eu-central-1); nhận managed instance ID. Sau đó `sudo snap start amazon-ssm-agent`.
- Refresh Fleet Manager: thấy managed node có ID `mi-...`, OS Ubuntu, phiên bản agent. Xong thì terminate instance.

**➕ Bổ sung**
- Activation code chỉ hiển thị một lần lúc tạo, hãy copy ngay. Nếu máy đã có agent đang chạy, phải dừng agent trước khi đăng ký lại.
- Chú ý region trong lệnh đăng ký phải trùng region của activation.
- Xóa activation và deregister managed instance sau demo nếu không dùng.

---

## Bài: SSM with IoT Greengrass
*(slide 233)*

### Slide 233 · IoT Greengrass Instance Activation
![Slide 233](images/slide-0233.png)

**🎙️ Theo bài giảng**
- Quản lý **IoT Greengrass Core device** bằng SSM: cài SSM agent lên thiết bị (đăng ký thành managed node với prefix `mi-`). Có thể cài thủ công hoặc deploy như một **Greengrass component** (module phần mềm dựng sẵn).
- Phải thêm quyền giao tiếp với Systems Manager vào **Token Exchange Role** (IAM role của thiết bị core, tương đương role của EC2). Systems Manager cũng cần một service role.
- Hỗ trợ mọi tính năng SSM (Patch Manager, Session Manager, Run Command...). Use case: cập nhật OS và phần mềm đồng loạt cho cả fleet thiết bị Greengrass.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Greengrass core device chạy ngoài AWS (nhà máy, xe, gateway). Muốn patch/chạy lệnh hàng loạt thì dùng chung công cụ SSM thay vì tự viết công cụ riêng.
- Thiết bị dùng quyền qua **Token Exchange Role** (cách Greengrass lấy credential tạm), nên role này cần quyền SSM; sau đó thiết bị đăng ký như hybrid node (`mi-`).
- Cài agent bằng **Greengrass component** giúp triển khai SSM agent cho cả nhóm thiết bị qua Greengrass deployment.

**Tình huống thi**
- Cần cập nhật OS đồng loạt cho hàng nghìn Greengrass core device. → Cài SSM agent (component) + thêm quyền SSM vào Token Exchange Role, dùng Patch Manager/Run Command. Không phải SSH từng thiết bị.

---

## Bài: SSM Automations - Use Cases
*(slide 234–236)*

### Slide 234 · Systems Manager – Automation – Use Cases (giảm chi phí)
![Slide 234](images/slide-0234.png)

**🎙️ Theo bài giảng**
- **Tự động start/stop EC2 và RDS** cho môi trường QA: EventBridge schedule gọi SSM Automation lúc 9 giờ sáng (`AWS-StartEC2Instance`, `AWS-StartRdsInstance`) và 5 giờ chiều (`AWS-StopEC2Instance`, `AWS-StopRdsInstance`).
- **Thu nhỏ/phóng to** thay vì tắt: automation `AWS-ResizeInstance`, ví dụ sáng m5.2xlarge, tối m5.large, để người dùng vẫn làm việc nhưng instance yếu hơn.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mẫu: **EventBridge schedule/rule → SSM Automation** với runbook có sẵn. Không cần Lambda hay server chạy cron.
- EventBridge phải có **IAM role** cho phép `ssm:StartAutomationExecution` (và `iam:PassRole` cho AutomationAssumeRole) khi làm target.
- Tiết kiệm phí: EC2 tính theo giây khi running, dừng máy ngoài giờ làm việc cắt phí compute (EBS vẫn tính phí). Lưu ý: dữ liệu trên instance store mất khi stop.

**Ví dụ**
```json
{"Parameters": {"InstanceId": ["i-0123456789abcdef0"],
  "AutomationAssumeRole": ["arn:aws:iam::111122223333:role/SSMAutomationRole"]}}
```
- Đây là input cho target SSM Automation `AWS-StopEC2Instance` từ EventBridge lúc 17:00.

**Tình huống thi**
- Giảm chi phí môi trường QA, tắt đêm và cuối tuần, ít code nhất. → EventBridge schedule + `AWS-StopEC2Instance`/`AWS-StartEC2Instance`. Viết Lambda tự stop/start cũng được nhưng nhiều công hơn; Reserved Instance không phù hợp cho máy chỉ dùng một phần thời gian.

### Slide 235 · Systems Manager – Automation – Use Cases (golden AMI)
![Slide 235](images/slide-0235.png)

**🎙️ Theo bài giảng**
- Dựng **golden AMI**: EventBridge chạy hàng tuần automation `AWS-CreateImage`; khi AMI sẵn sàng sẽ có event kích hoạt Lambda, Lambda lưu AMI ID vào **Parameter Store**.
- EC2 Image Builder phù hợp hơn cho việc này, nhưng cách dùng SSM Automation vẫn làm được.

**➕ Bổ sung**
**Hiểu sâu hơn**
- **Golden AMI** là AMI đã cấu hình/bảo mật sẵn để team lấy ra dùng. Luồng: Automation tạo AMI → event "AMI available" → Lambda ghi AMI ID vào Parameter Store → launch template/CloudFormation đọc ID mới từ parameter.
- Điểm mấu chốt: **Parameter Store làm "con trỏ" tới AMI mới nhất**, nên chỉ đổi giá trị parameter là toàn bộ stack dùng AMI mới, không sửa template.
- Đề thi: nếu nhắc "pipeline build AMI có test/bảo mật/phân phối" thì **EC2 Image Builder** là đáp án đúng hơn.

**So sánh**

| | SSM Automation `AWS-CreateImage` | EC2 Image Builder |
|---|---|---|
| Tạo AMI từ instance có sẵn | Có | Build từ đầu theo recipe |
| Test/harden/phân phối multi-region | Tự dựng | Có sẵn trong pipeline |

### Slide 236 · Systems Manager – Automation – Use Cases (Config remediation)
![Slide 236](images/slide-0236.png)

**🎙️ Theo bài giảng**
- Automation tích hợp chặt với **AWS Config**: rule `s3-bucket-versioning-enabled` đánh dấu bucket tắt versioning là NON_COMPLIANT; **remediation tự động** chạy SSM Automation `AWS-ConfigureS3BucketVersioning` để bật lại versioning.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Config chỉ **phát hiện** (evaluation) các tài nguyên sai quy tắc. **Remediation action** là phần gắn một SSM Automation runbook để sửa.
- Có hai kiểu: **manual** (người bấm) và **automatic** (tự chạy khi NON_COMPLIANT, có retry). Cấu hình remediation phải có `AutomationAssumeRole` và tham số resource ID truyền vào runbook.

**Ví dụ**
```bash
aws configservice put-remediation-configurations --remediation-configurations '[{
 "ConfigRuleName":"s3-bucket-versioning-enabled",
 "TargetType":"SSM_DOCUMENT","TargetId":"AWS-ConfigureS3BucketVersioning",
 "Automatic":true,"MaximumAutomaticAttempts":3,"RetryAttemptSeconds":60,
 "Parameters":{"AutomationAssumeRole":{"StaticValue":{"Values":["arn:aws:iam::111122223333:role/ConfigRemediation"]}},
  "BucketName":{"ResourceValue":{"Value":"RESOURCE_ID"}},
  "VersioningState":{"StaticValue":{"Values":["Enabled"]}}}}]'
```

**Tình huống thi**
- Yêu cầu: bucket nào bị tắt versioning thì tự bật lại. → Config rule + automatic remediation (SSM Automation). CloudTrail chỉ ghi lại API, không tự sửa.

---

## Bài: SSM Compliance
*(slide 237)*

### Slide 237 · Systems Manager – Compliance
![Slide 237](images/slide-0237.png)

**🎙️ Theo bài giảng**
- Module Compliance quét fleet managed node để kiểm tra tuân thủ patch và cấu hình không nhất quán; hiển thị dữ liệu patch từ **Patch Manager** và **associations** từ State Manager.
- Gộp dữ liệu nhiều account và region bằng **Resource Data Sync** vào một S3 bucket, rồi phân tích bằng **Athena** và **QuickSight**.
- Dữ liệu compliance có thể gửi sang **Security Hub**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Compliance trong SSM là bảng tổng hợp “máy nào đạt/không đạt” theo hai nguồn: **Patch compliance** (từ Patch Manager) và **Association compliance** (từ State Manager). Có thêm custom compliance.
- Để nhìn **toàn tổ chức**: bật **Resource Data Sync** gom dữ liệu Inventory/Compliance từ nhiều account và region vào một S3 bucket trung tâm, rồi query bằng Athena và vẽ dashboard bằng QuickSight.
- Báo cáo không tự sửa lỗi. Muốn sửa là State Manager/Automation/Patch Manager.

**Tình huống thi**
- Security cần báo cáo tổng hợp patch compliance của hang trăm account, phân tích bằng SQL. → **Resource Data Sync** tới S3 + **Athena** (+ QuickSight). Xem từng account bằng console là không khả thi.

**So sánh**

| | SSM Compliance | AWS Config |
|---|---|---|
| Đối tượng | Patch, association trên managed node | Cấu hình mọi tài nguyên AWS |

---

## Bài: SSM OpsCenter
*(slide 238–240)*

### Slide 238 · Systems Manager – OpsCenter
![Slide 238](images/slide-0238.png)

**🎙️ Theo bài giảng**
- OpsCenter cho xem, điều tra và xử lý sự cố **tại một nơi** (không phải chuyển qua nhiều dịch vụ): vấn đề bảo mật (Security Hub), hiệu năng (DynamoDB bị throttle), lỗi (ASG không launch được instance)... Mục tiêu giảm thời gian trung bình để xử lý (mean time to resolve).
- **OpsItem** = sự cố/gián đoạn vận hành cần điều tra và xử lý; nguồn có thể là event, resource, thay đổi AWS Config, CloudTrail logs, EventBridge... OpsCenter đề xuất **runbook** có thể giải quyết. Hỗ trợ cả EC2 và managed node on-premises.

**➕ Bổ sung**
**Hiểu sâu hơn**
- OpsCenter là **hàng đợi sự cố vận hành** cho DevOps: mỗi OpsItem gồm tiêu đề, độ ưu tiên, trạng thái, tài nguyên liên quan, alarm liên quan, cùng gợi ý runbook.
- OpsItem có thể tạo **tự động** từ CloudWatch alarm/EventBridge rule hoặc tạo tay. Sau đó chạy runbook ngay từ OpsItem để khắc phục.
- Đừng nhầm với **Incident Manager** (quản lý incident nặng, on-call, escalation) hay CloudWatch alarm (chỉ cảnh báo).

**Ví dụ**
- Alarm CPU cao trên một EC2 → EventBridge tạo OpsItem → kỹ sư mở OpsItem thấy alarm, resource, và bấm chạy runbook phân tích hoặc restart.

**Tình huống thi**
- Đội vận hành muốn một nơi duy nhất để theo dõi, điều tra và xử lý các vấn đề vận hành từ nhiều nguồn kèm runbook gợi ý. → **SSM OpsCenter** (OpsItems). CloudWatch Dashboard chỉ hiển thị số liệu, không quản lý vòng đời sự cố.

### Slide 239 · Systems Manager – OpsCenter (nguồn dữ liệu)
![Slide 239](images/slide-0239.png)

**🎙️ Theo bài giảng**
- Dữ liệu từ CloudWatch và Application Insights, EventBridge, Config, Security Hub, DevOps Guru, SSM Incident Manager được gom về OpsCenter; có thể nhận thông báo (SNS) và xây automation.

**➕ Bổ sung**
**Hiểu sâu hơn**
- OpsCenter là “phễu” gom: mọi dịch vụ giám sát đều có thể đẩy sự cố vào đây, thường qua EventBridge hoặc tích hợp sẵn (CloudWatch alarm, Config, Security Hub, DevOps Guru, Incident Manager).
- Lợi ích: cung cấp ngữ cảnh (resource, log, alarm, OpsItem trùng/tương tự) nên giảm thời gian chẩn đoán. Có SNS để báo khi tạo OpsItem mới.

**Ví dụ**
- Security Hub finding mức cao → OpsItem với runbook khắc phục được gợi ý; đội xử lý từ một màn hình.

**Tình huống thi**
- Muốn tự động tạo ticket vận hành khi CloudWatch alarm hoặc Config rule vi phạm. → EventBridge rule/tích hợp trực tiếp tới OpsCenter tạo OpsItem. Chỉ gửi SNS email không tạo vòng đời xử lý.

### Slide 240 · Systems Manager – OpsCenter – Reduce Costs by Deleting Orphaned EBS Volumes
![Slide 240](images/slide-0240.png)

**🎙️ Theo bài giảng**
- Ví dụ: EventBridge hằng ngày gọi Lambda, Lambda liệt kê EBS volume và tìm volume quá cũ (ví dụ trên 45 ngày); tạo **OpsItem** trong OpsCenter; OpsCenter gợi ý chạy document (`AWS-CreateSnapshot` hoặc xóa volume) dưới dạng SSM Automation.

**➕ Bổ sung**
**Hiểu sâu hơn**
- EBS volume ở trạng thái `available` (không gắn instance) vẫn tính phí theo dung lượng. Volume mồ côi thường sinh ra khi terminate instance mà `DeleteOnTermination` tắt.
- Quy trình: EventBridge schedule → Lambda lọc volume `available` lâu hơn ngưỡng → tạo OpsItem → người duyệt chạy automation (snapshot rồi delete). Bước duyệt người tránh xóa nhầm dữ liệu.

**Ví dụ**
```bash
aws ec2 describe-volumes --filters Name=status,Values=available \
  --query 'Volumes[].[VolumeId,CreateTime,Size]'
```

**Tình huống thi**
- Giảm chi phí EBS mồ côi nhưng phải có bước con người xem lại. → Lambda tạo OpsItem + runbook (snapshot rồi xoá). Lambda xóa thẳng không có duyệt rủi ro mất dữ liệu.

---

## Bài: SSM Session Manager with VPC Endpoints
*(slide 241)*

### Slide 241 · VPC Endpoint – SSM Session Manager
![Slide 241](images/slide-0241.png)

**🎙️ Theo bài giảng**
- Muốn dùng Session Manager cho EC2 ở **private subnet không có Internet** thì dùng **VPC endpoint**:
  - Bắt buộc: interface endpoint cho **SSM** (`com.amazonaws.<region>.ssm`) và cho **Session Manager** (`com.amazonaws.<region>.ssmmessages`). Security group của endpoint cho phép inbound 443; EC2 cần cho phép outbound 443.
  - Tùy chọn: interface endpoint **KMS** nếu mã hóa phiên bằng KMS; interface endpoint **CloudWatch Logs** (`...logs`) nếu đẩy log lên CloudWatch; **gateway endpoint S3** (`...s3`) nếu ghi log vào S3 (nhớ **cập nhật route table**).
- Nhớ: muốn dùng SSM riêng tư thì phải tạo đủ các VPC endpoint tương ứng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Trong private subnet không có NAT/IGW, agent không tới được endpoint công khai. VPC endpoint cho đường riêng qua mạng AWS.
- Ba endpoint SSM cốt lõi: `ssm`, `ssmmessages` (kênh Session Manager/Run Command) và `ec2messages` (cho Run Command với agent cũ hơn). Cần bật **Private DNS** trên interface endpoint để tên mặc định của service trỏ vào endpoint.
- Endpoint bổ sung theo tính năng: S3 (gateway) cho log/ patch, KMS, CloudWatch Logs.

**Ví dụ**
```bash
aws ec2 create-vpc-endpoint --vpc-id vpc-0abc --vpc-endpoint-type Interface \
  --service-name com.amazonaws.eu-west-1.ssmmessages \
  --subnet-ids subnet-0abc --security-group-ids sg-0abc --private-dns-enabled
```

**Tình huống thi**
- EC2 trong private subnet không có Internet, Session Manager báo không kết nối được. → Tạo interface endpoint `ssm` và `ssmmessages` (và `ec2messages` nếu cần) với security group cho phép 443. Thêm NAT là cách khác nhưng đề yêu cầu "không ra Internet" thì chọn VPC endpoint.

**Bẫy thường gặp**

| Endpoint | Loại | Khi nào |
|---|---|---|
| ssm, ssmmessages | Interface | Bắt buộc cho Session Manager |
| s3 | Gateway (route table) | Ghi log S3 |
| logs, kms | Interface | Log CloudWatch / mã hóa KMS |
