# Chương 8 – Domain 6: Security and Compliance (Bảo mật và tuân thủ)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek. Slide 465–545.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: [SAA/SOA] AWS Config - Overview](#bài-saasoa-aws-config---overview) (slide 465–470)
- [Bài: [SAA/SOA] AWS Config - Hands On](#bài-saasoa-aws-config---hands-on) (demo, không có slide)
- [Bài: AWS Config - Configurations Recorder and Aggregator](#bài-aws-config---configurations-recorder-and-aggregator) (slide 471–472)
- [Bài: AWS Config - Conformance Packs](#bài-aws-config---conformance-packs) (slide 473–475)
- [Bài: AWS Config - Organizational Rules](#bài-aws-config---organizational-rules) (slide 476–477)
- [Bài: AWS Organizations - Overview](#bài-aws-organizations---overview) (slide 478–484)
- [Bài: AWS Organizations - Service Control Policies (SCPs)](#bài-aws-organizations---service-control-policies-scps) (slide 485–487)
- [Bài: AWS Control Tower - Overview](#bài-aws-control-tower---overview) (slide 488–491)
- [Bài: [SOA] AWS Control Tower - Hands On](#bài-soa-aws-control-tower---hands-on) (demo, không có slide)
- [Bài: AWS Control Tower - Landing Zones](#bài-aws-control-tower---landing-zones) (slide 492–493)
- [Bài: AWS Control Tower - Account Factory & Migrating Accounts](#bài-aws-control-tower---account-factory--migrating-accounts) (slide 494–496)
- [Bài: Customizations for AWS Control Tower (CfCT)](#bài-customizations-for-aws-control-tower-cfct) (slide 497–498)
- [Bài: AWS Control Tower - Config Integration](#bài-aws-control-tower---config-integration) (slide 499–500)
- [Bài: AWS Control Tower - Account Factory for Terraform](#bài-aws-control-tower---account-factory-for-terraform) (slide 501–502)
- [Bài: [SAA/SOA] IAM Identity Center - Overview](#bài-saasoa-iam-identity-center---overview) (slide 503–507)
- [Bài: IAM Identity Center - Extras](#bài-iam-identity-center---extras) (slide 508–511)
- [Bài: AWS Web Application Firewall (AWS WAF)](#bài-aws-web-application-firewall-aws-waf) (slide 512–515)
- [Bài: [SAA] AWS Firewall Manager - Overview](#bài-saa-aws-firewall-manager---overview) (slide 516–517)
- [Bài: AWS Firewall Manager - Policies](#bài-aws-firewall-manager---policies) (slide 518–520)
- [Bài: [SAA/SOA] Amazon GuardDuty - Overview](#bài-saasoa-amazon-guardduty---overview) (slide 521–522)
- [Bài: Amazon GuardDuty - Advanced](#bài-amazon-guardduty---advanced) (slide 523–530)
- [Bài: Amazon GuardDuty - CloudFormation Integration](#bài-amazon-guardduty---cloudformation-integration) (slide 531)
- [Bài: Amazon Detective](#bài-amazon-detective) (slide 532)
- [Bài: [SAA/SOA] Amazon Inspector - Overview](#bài-saasoa-amazon-inspector---overview) (slide 533–534)
- [Bài: Amazon Inspector - EC2 Setup](#bài-amazon-inspector---ec2-setup) (slide 535)
- [Bài: [SOA] EC2 Instance Migration using AMIs](#bài-soa-ec2-instance-migration-using-amis) (slide 536–540)
- [Bài: [CCP/SAA/SOA] AWS Trusted Advisor - Overview](#bài-ccpsaasoa-aws-trusted-advisor---overview) (slide 541)
- [Bài: AWS Trusted Advisor - Architectures](#bài-aws-trusted-advisor---architectures) (slide 542–543)
- [Bài: AWS Secrets Manager](#bài-aws-secrets-manager) (slide 544–545)
- [Bài: AWS Secrets Manager - Hands On](#bài-aws-secrets-manager---hands-on) (demo, không có slide)

---

## Bài: [SAA/SOA] AWS Config - Overview

### Slide 465 · Domain 6 – Security and Compliance
![Slide 465](images/slide-0465.png)

Slide mở đầu Domain 6 (không có lời giảng riêng).

---

### Slide 466 · AWS Config
![Slide 466](images/slide-0466.png)

**🎙️ Theo bài giảng**
- AWS Config dùng để audit và ghi nhận mức tuân thủ (compliance) của tài nguyên dựa trên các rule do mình đặt; đồng thời ghi lại cấu hình và lịch sử thay đổi để xem lại chuyện gì đã xảy ra hoặc quay về cấu hình cũ.
- Câu hỏi điển hình Config trả lời: Security group có mở SSH cho mọi nguồn không? Bucket nào public? Cấu hình ALB đã đổi thế nào theo thời gian?
- Rule compliant/non-compliant có thể kích hoạt cảnh báo, SNS notification.
- Config là dịch vụ theo **region**: phải bật ở từng region; có thể aggregate dữ liệu nhiều region/account về một chỗ.
- Có thể lưu cấu hình tài nguyên vào S3 để phân tích sau (ví dụ query bằng Athena).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Config là "camera ghi hình" cấu hình tài nguyên. Mỗi khi resource đổi, Config lưu một bản chụp (configuration item), nhờ đó bạn tua lại được: hôm qua security group này có gì, ai sửa lúc nào. Rule so bản chụp với trạng thái mong muốn và gắn nhãn COMPLIANT / NON_COMPLIANT.
- **Ví dụ**: Công ty fintech cần chứng minh với kiểm toán rằng "không có S3 bucket public trong 12 tháng qua". Bật Config + rule `s3-bucket-public-read-prohibited`, lịch sử compliance làm bằng chứng.
- **Tình huống thi**: Cần biết security group của ALB đã bị đổi thế nào trong 3 tháng qua và đổi bởi ai. Đáp án: AWS Config (timeline cấu hình) + liên kết CloudTrail. CloudTrail một mình chỉ cho thấy API call, không cho thấy "trạng thái cấu hình tại thời điểm X". CloudWatch/Trusted Advisor không lưu lịch sử cấu hình.
- **So sánh**:

| Dịch vụ | Trả lời câu hỏi |
|---|---|
| Config | Resource cấu hình thế nào, có tuân thủ không |
| CloudTrail | Ai gọi API gì, khi nào |
| CloudWatch | Resource đang chạy ra sao (metric, log) |

---

### Slide 467 · Config Rules
![Slide 467](images/slide-0467.png)

**🎙️ Theo bài giảng**
- Rule do AWS quản lý (managed): hơn 75 rule có sẵn. Hoặc custom rule: tự viết bằng **Lambda function** (ví dụ mọi EBS phải là gp2, mọi EC2 ở dev account phải là t2.micro).
- Hai kiểu kích hoạt: khi cấu hình thay đổi (configuration change), hoặc theo chu kỳ (ví dụ mỗi 2 giờ).
- Rule chỉ phục vụ compliance, **không chặn** hành động nào (không phải deny), không thay thế IAM. Nó chỉ cho cái nhìn tổng quan về mức tuân thủ.
- Không có free tier, có thể tốn tiền nhanh: 0,003 USD mỗi configuration item ghi nhận mỗi region và 0,001 USD mỗi lần đánh giá rule mỗi region.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Có hai kiểu trigger. *Configuration changes*: rule chạy khi resource thuộc phạm vi vừa đổi. *Periodic*: chạy theo chu kỳ (1, 3, 6, 12, 24 giờ). Custom rule là một Lambda nhận configuration item, trả về COMPLIANT hoặc NON_COMPLIANT qua API `PutEvaluations`. Config là dịch vụ **detective**: phát hiện sau khi vi phạm đã xảy ra.
- **Ví dụ** (tạo managed rule bằng CLI):
```bash
aws configservice put-config-rule --config-rule '{
  "ConfigRuleName": "restricted-ssh",
  "Source": {"Owner": "AWS", "SourceIdentifier": "INCOMING_SSH_DISABLED"},
  "Scope": {"ComplianceResourceTypes": ["AWS::EC2::SecurityGroup"]}
}'
```
- **Tình huống thi**: Yêu cầu "ngăn" nhân viên launch EC2 loại lớn trong account dev. Đáp án: SCP/IAM policy với điều kiện `ec2:InstanceType`. Config chỉ báo non-compliant sau khi instance đã được tạo; đó là bẫy "detective vs preventive".
- **Bẫy**: Chi phí Config tăng theo số configuration item và số lần đánh giá. Ghi mọi resource ở mọi region cho account lớn có thể rất đắt, nên giới hạn resource type khi không cần.

---

### Slide 468 · AWS Config Resource
![Slide 468](images/slide-0468.png)

**🎙️ Theo bài giảng**
- Với mỗi resource xem được: compliance theo thời gian (ví dụ security group từng non-compliant), cấu hình theo thời gian (đổi lúc nào, ai đổi), và liên kết sang CloudTrail để xem API call của resource đó. Nhờ vậy có bức tranh đầy đủ.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Trang resource gom ba lớp thông tin trên một trục thời gian: (1) cấu hình (configuration item), (2) compliance theo từng rule, (3) sự kiện CloudTrail gây ra thay đổi. Nhờ vậy khi điều tra bạn đi từ "resource này non-compliant" tới "ai đã đổi cái gì lúc mấy giờ" mà không phải tự ghép log.
- **Ví dụ**: Security group `sg-web` đột nhiên mở port 22 cho `0.0.0.0/0` lúc 02:14. Timeline cho thấy sự kiện `AuthorizeSecurityGroupIngress`, user thực hiện, và rule `restricted-ssh` chuyển sang NON_COMPLIANT ngay sau đó.
- **Tình huống thi**: "Auditor muốn biết trạng thái một resource tại một ngày cụ thể trong quá khứ." Đáp án: Config resource timeline / `get-resource-config-history`. Không dùng CloudWatch Logs vì nó không lưu cấu hình.
```bash
aws configservice get-resource-config-history \
  --resource-type AWS::EC2::SecurityGroup --resource-id sg-0abc1234
```

---

### Slide 469 · Config Rules – Remediations
![Slide 469](images/slide-0469.png)

**🎙️ Theo bài giảng**
- Không deny được, nhưng có thể **remediate** tài nguyên non-compliant bằng **SSM Automation document**.
- Ví dụ: rule theo dõi IAM access key quá 90 ngày; key vi phạm bị đánh non-compliant, rồi kích hoạt document `AWSConfigRemediation-RevokeUnusedIAMUserCredentials` để vô hiệu hóa key.
- Dùng document AWS có sẵn hoặc tự tạo; có thể tạo document gọi Lambda để làm bất cứ việc gì.
- Remediation có retry: nếu sau khi tự sửa vẫn non-compliant thì thử lại, ví dụ tối đa 5 lần.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Remediation = Config gọi một **SSM Automation document** để sửa resource non-compliant. Có hai chế độ: *manual* (người bấm) và *automatic* (tự chạy khi phát hiện, kèm số lần retry và khoảng cách giữa các lần). Document cần một **IAM role** (`AutomationAssumeRole`) đủ quyền sửa resource; thiếu role này là lỗi hay gặp. Tham số như resource ID được truyền động từ resource bị đánh giá.
- **Ví dụ**: Rule `s3-bucket-public-read-prohibited` → remediation `AWS-DisableS3BucketPublicReadWrite`. Bucket bị mở public sẽ được đóng lại trong vài phút, không cần người can thiệp.
```bash
aws configservice put-remediation-configurations --remediation-configurations '[{
 "ConfigRuleName":"s3-bucket-public-read-prohibited",
 "TargetType":"SSM_DOCUMENT","TargetId":"AWS-DisableS3BucketPublicReadWrite",
 "Automatic":true,"MaximumAutomaticAttempts":5,"RetryAttemptSeconds":60,
 "Parameters":{"AutomationAssumeRole":{"StaticValue":{"Values":["arn:aws:iam::111122223333:role/ConfigRemediation"]}},
  "S3BucketName":{"ResourceValue":{"Value":"RESOURCE_ID"}}}}]'
```
- **Tình huống thi**: "Tự động vô hiệu hóa access key IAM quá 90 ngày." Đáp án: Config rule `access-keys-rotated` + auto remediation bằng SSM Automation. Phương án "CloudWatch alarm + Lambda" chạy được nhưng nhiều việc tự dựng hơn; đề thường ưu tiên giải pháp managed.

---

### Slide 470 · Config Rules – Notifications
![Slide 470](images/slide-0470.png)

**🎙️ Theo bài giảng**
- Dùng **EventBridge** bắt sự kiện khi resource non-compliant (ví dụ security group) rồi chuyển tới Lambda, SNS, SQS...
- Hoặc cho Config gửi toàn bộ thay đổi cấu hình và trạng thái compliance vào **SNS** (tất cả sự kiện, nên dùng SNS filtering để lọc), rồi gửi tới email admin, Slack...

**➕ Bổ sung**
- **Hiểu sâu hơn**: Có hai đường thông báo. (1) **EventBridge**: Config phát event `Config Rules Compliance Change`, bạn viết pattern để lọc đúng rule/resource rồi gửi tới Lambda, SNS, SQS, Step Functions. (2) **SNS topic của delivery channel**: nhận *mọi* thay đổi cấu hình và compliance, nhiều nhưng không lọc sẵn. Muốn gọn thì dùng EventBridge.
- **Ví dụ** (pattern chỉ bắt rule `restricted-ssh` chuyển sang NON_COMPLIANT):
```json
{ "source": ["aws.config"],
  "detail-type": ["Config Rules Compliance Change"],
  "detail": { "configRuleName": ["restricted-ssh"],
              "newEvaluationResult": { "complianceType": ["NON_COMPLIANT"] } } }
```
- **Tình huống thi**: "Chỉ gửi email khi security group non-compliant, không gửi mọi thay đổi." Đáp án: EventBridge rule lọc theo pattern → SNS. Dùng SNS delivery channel sẽ nhận tất cả sự kiện (trừ khi thêm SNS filter policy).

---

## Bài: [SAA/SOA] AWS Config - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Bật Config (Get started): chọn ghi nhận tất cả resource được hỗ trợ trong region (hoặc chỉ vài resource type), có thể thêm global resources (IAM user, group, role, customer-managed policy). Lưu ý Config không có free tier, ghi càng nhiều càng tốn; thầy khuyên ai không muốn mất tiền thì đừng làm theo.
- Config cần một **service-linked role** để ghi cấu hình và một **S3 bucket** (có thể thêm prefix) để nhận dữ liệu. Có thể tùy chọn stream mọi thay đổi vào một SNS topic (một topic cho tất cả). Bước chọn managed rule có thể bỏ qua, thêm sau.
- Sau vài phút Config discover resource (route table, subnet, VPC...). Ở mục Resources lọc theo type (ví dụ EC2 security group): lúc đầu chưa có compliance status vì chưa có rule.
- Trang một resource có: cấu hình hiện tại, **resource timeline** (các configuration change, sự kiện CloudTrail liên quan như `AuthorizeSecurityGroupIngress`, `CreateSecurityGroup`) và nút "manage resource" nhảy sang console của dịch vụ đó.
- Thêm managed rule: ví dụ `approved-amis-by-id` (cần tham số là danh sách AMI ID được duyệt). Thầy dùng **restricted-ssh** áp lên EC2 security group, trigger khi config thay đổi (rule khác có thể chạy định kỳ).
- Rule tự được đánh giá: có vài security group non-compliant (port 22 mở từ anywhere IPv4). Xóa inbound rule port 22 → Config ghi nhận thay đổi, chạy lại rule, resource chuyển compliant. Timeline hiển thị chuỗi: sự kiện CloudTrail → configuration change → rule được đánh giá lại.
- Remediation: Actions → manage remediation, chọn manual hoặc automatic, số lần retry và khoảng giây giữa các lần, chọn SSM automation document (của AWS hoặc tự tạo) cùng tham số (ví dụ resource ID). Hành động phải phù hợp với rule (thầy chỉ chọn ví dụ vô nghĩa để minh họa).
- Aggregators dùng để gom nhiều account; Settings để xem lại cấu hình, kể cả gửi dữ liệu vào SNS. Muốn bắt riêng vài sự kiện non-compliance thì tạo rule trong EventBridge.

**➕ Bổ sung**
- **Mẹo**: Config tính tiền theo configuration item và lượt đánh giá rule, nên sau khi thực hành hãy xóa rule, dừng recorder, hoặc xóa S3 bucket đích để tránh phát sinh phí.
- **Mẹo**: Khi thêm remediation, nhớ khai báo `AutomationAssumeRole`; thiếu role thì automation chạy lỗi dù document đúng.
- **Mẹo thi**: Rule trigger kiểu "configuration change" chạy lại ngay khi resource đổi, nên sau khi sửa security group bạn thấy trạng thái đổi sang compliant trong vài phút.

---

## Bài: AWS Config - Configurations Recorder and Aggregator

### Slide 471 · AWS Config – Configuration Recorder
![Slide 471](images/slide-0471.png)

**🎙️ Theo bài giảng**
- Config ghi cấu hình dưới dạng **configuration item**: ảnh chụp tại một thời điểm của mọi thuộc tính một resource. Có thay đổi trên resource hoặc quan hệ của nó thì sinh configuration item mới.
- Việc ghi do **configuration recorder** đảm nhiệm. Có thể tạo custom recorder chỉ ghi những resource type chỉ định (ví dụ chỉ EC2).
- Muốn dùng Config phải có recorder; tạo qua console/CLI thì tự có, còn không thì phải bật.
- Cách phổ biến bật recorder (và Config) cho mọi account trong organization: **CloudFormation StackSet** deploy recorder tới các member account.
- Để chắc Config không bị tắt: gắn **SCP** ở root của organization ngăn tắt Config hoặc xóa recorder, áp cho mọi member account.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Configuration recorder là "bộ ghi" của Config trong **mỗi region của mỗi account**. Không có recorder thì không có configuration item và rule không có gì để đánh giá. Cấu hình recorder gồm: ghi mọi resource hay chỉ một số type, có ghi global resource (IAM) hay không.
- **Ví dụ**: Tổ chức 80 account cần Config ở mọi account/region. Dùng CloudFormation **StackSet** (service-managed, target là OU) deploy `AWS::Config::ConfigurationRecorder` + `DeliveryChannel`. Account mới vào OU sẽ tự nhận stack. Thêm SCP chặn việc tắt:
```json
{ "Effect": "Deny",
  "Action": ["config:DeleteConfigurationRecorder","config:StopConfigurationRecorder",
             "config:DeleteDeliveryChannel"],
  "Resource": "*" }
```
- **Tình huống thi**: "Đảm bảo không ai trong member account tắt được Config." Đáp án: SCP deny các action trên ở root/OU. IAM policy trong từng account không đủ vì admin của account có thể gỡ nó.
- **Bẫy**: SCP không áp cho management account, nên account này cần biện pháp khác.

---

### Slide 472 · AWS Config – Aggregators
![Slide 472](images/slide-0472.png)

**🎙️ Theo bài giảng**
- **Aggregator** nằm ở một account trung tâm, gom rule và resource từ nhiều account, nhiều region để xem tổng hợp (account nguồn là source).
- Dùng Organizations thì không cần authorization; không dùng Organizations thì phải tạo authorization ở account nguồn cho phép aggregator thu thập dữ liệu.
- Aggregator chỉ **thu thập dữ liệu**; việc tạo rule và gán compliance cho từng account vẫn làm ở từng account nguồn.
- Muốn deploy một rule tới nhiều account đích thì dùng StackSets.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Aggregator chỉ đọc và gom dữ liệu về một "bảng điều khiển" chung. Nó không tạo rule, không sửa resource ở account nguồn. Có hai cách cấp quyền: dùng Organizations (aggregator ở management hoặc delegated administrator, không cần authorization từng account), hoặc account ngoài organization phải tạo **aggregation authorization** ở mỗi account nguồn.
- **Ví dụ**: Security team ở account `security-audit` muốn thấy mọi security group non-compliant của 50 account ở 3 region. Tạo aggregator với source là organization, chọn "all regions". Từ một màn hình xem tổng compliance.
```bash
aws configservice put-configuration-aggregator --configuration-aggregator-name org-agg \
 --organization-aggregation-source RoleArn=arn:aws:iam::111122223333:role/ConfigAggRole,AllAwsRegions=true
```
- **Tình huống thi**: "Xem compliance của nhiều account/region ở một nơi" → Aggregator. "Đẩy một rule xuống mọi account" → organizational rule hoặc conformance pack/StackSet, không phải aggregator.

---

## Bài: AWS Config - Conformance Packs

### Slide 473 · AWS Config – Conformance Pack
![Slide 473](images/slide-0473.png)

**🎙️ Theo bài giảng**
- Là tập hợp Config rule và remediation action, deploy một lần như một CloudFormation template; viết bằng **YAML** và deploy từ Config console.
- Deploy được lên nhiều account/region, hoặc toàn organization. Dùng pack mẫu của AWS hoặc tự viết custom pack.
- Có thể kèm custom Config rule (backed bởi Lambda), và có parameter để tinh chỉnh khác nhau giữa các account.
- Giống CloudFormation, có thể **delegate administration** việc deploy conformance pack cho một member account.
- Cách nhớ: conformance pack là "CloudFormation của Config rules".

**➕ Bổ sung**
- **Hiểu sâu hơn**: Quản lý từng rule riêng lẻ ở hàng chục account rất mệt. Conformance pack gói các rule và remediation thành một template, bạn deploy một lần và Config tạo ra tất cả. Dùng cho chuẩn tuân thủ như CIS, PCI-DSS, HIPAA (AWS cung cấp sample template).
- **Ví dụ**: Một ngân hàng có 40 account cần cùng bộ 25 rule PCI. Dùng organization conformance pack từ management/delegated admin, một lệnh deploy cho cả organization, account mới tự nhận.
```bash
aws configservice put-organization-conformance-pack \
  --organization-conformance-pack-name pci-pack \
  --template-s3-uri s3://my-bucket/pci-pack.yaml \
  --delivery-s3-bucket awsconfigconforms-pci
```
- **Lưu ý**: Tên bucket delivery của conformance pack phải bắt đầu bằng `awsconfigconforms`.
- **Tình huống thi**: "Triển khai cùng một bộ rule kèm remediation tới nhiều account với ít công sức nhất" → Conformance pack. Viết Lambda tự lặp qua account là phương án sai vì không quản lý được.

---

### Slide 474 · AWS Config – Conformance Pack (template)
![Slide 474](images/slide-0474.png)

**🎙️ Theo bài giảng**
- Template có phần Parameters (tùy biến cách rule hoạt động) rồi các rule; mỗi rule có properties và `Source`. `Owner: AWS` cho managed rule, `Owner: CUSTOM_LAMBDA` cho custom rule (phải deploy kèm Lambda).
- Tất cả được gói trong một file YAML nên triển khai hàng loạt rất tiện.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Template conformance pack giống CloudFormation rút gọn: có `Parameters` và `Resources`, mỗi rule là `AWS::Config::ConfigRule`. Remediation gắn bằng `AWS::Config::RemediationConfiguration`. Custom rule cần ARN của Lambda trong `SourceIdentifier`.
- **Ví dụ**:
```yaml
Parameters:
  MaxKeyAge: { Type: String, Default: "90" }
Resources:
  AccessKeysRotated:
    Type: AWS::Config::ConfigRule
    Properties:
      ConfigRuleName: access-keys-rotated
      InputParameters: { maxAccessKeyAge: !Ref MaxKeyAge }
      Source: { Owner: AWS, SourceIdentifier: ACCESS_KEYS_ROTATED }
  CustomTagRule:
    Type: AWS::Config::ConfigRule
    Properties:
      Source:
        Owner: CUSTOM_LAMBDA
        SourceIdentifier: arn:aws:lambda:us-east-1:111122223333:function:CheckTags
        SourceDetails:
          - { EventSource: aws.config, MessageType: ConfigurationItemChangeNotification }
```
- **Tình huống thi**: Phân biệt `Owner: AWS` (managed rule, dùng `SourceIdentifier` là tên rule) và `Owner: CUSTOM_LAMBDA` (ARN Lambda, kèm `SourceDetails`).

---

### Slide 475 · AWS Config – Conformance Pack – CICD
![Slide 475](images/slide-0475.png)

**🎙️ Theo bài giảng**
- Tự động hóa bằng CI/CD: dev commit conformance pack vào CodeCommit, CodePipeline gọi CodeBuild build và deploy, gồm managed rule, custom rule (Lambda) và SSM automation cho remediation; triển khai đa account qua CloudFormation.
- Thầy nhấn mạnh phần này xuất hiện khá nhiều trong đề thi.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Coi conformance pack như code (compliance as code): template, Lambda và document SSM nằm trong Git, thay đổi đi qua review và pipeline. Pipeline test template (ví dụ lint, deploy vào account test) trước khi đẩy ra production, nhờ đó thay đổi rule không phá hệ thống.
- **Ví dụ**: Repo có `pack.yaml` và `lambda/`. Pipeline: Source (CodeCommit/Git) → CodeBuild (lint bằng `cfn-lint`, đóng gói Lambda, upload S3) → Deploy (CloudFormation StackSet hoặc `put-organization-conformance-pack`) → account member.
```yaml
# buildspec.yml (rút gọn)
version: 0.2
phases:
  build:
    commands:
      - cfn-lint pack.yaml
      - aws s3 cp pack.yaml s3://my-bucket/pack.yaml
      - aws configservice put-organization-conformance-pack --organization-conformance-pack-name my-pack --template-s3-uri s3://my-bucket/pack.yaml --delivery-s3-bucket awsconfigconforms-my
```
- **Tình huống thi**: "Deploy cùng conformance pack và custom Lambda rule tới nhiều account một cách tự động, có kiểm soát thay đổi" → CodePipeline + CloudFormation (StackSets) hoặc Config API từ CodeBuild.

---

## Bài: AWS Config - Organizational Rules

### Slide 476 · AWS Config – Organizational Rules
![Slide 476](images/slide-0476.png)

**🎙️ Theo bài giảng**
- Rule quản lý cho mọi account trong organization: định nghĩa ở management account (hoặc delegated administrator) rồi deploy xuống mọi member account.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Organizational rule là cách "đặt một Config rule, áp cho cả organization". Dùng API `PutOrganizationConfigRule`, chạy từ management account hoặc delegated administrator (cần bật trusted access `config-multiaccountsetup.amazonaws.com` trong Organizations). Có thể loại trừ một số account.
- **Ví dụ**:
```bash
aws configservice put-organization-config-rule \
  --organization-config-rule-name org-restricted-ssh \
  --organization-managed-rule-metadata RuleIdentifier=INCOMING_SSH_DISABLED \
  --excluded-accounts 999988887777
```
- **Tình huống thi**: Account mới tham gia organization cần tự có rule này mà không phải làm thủ công. Đáp án: organizational rule (hoặc organization conformance pack): Config tự deploy tới account mới.
- **Lưu ý**: Rule được tạo trong member account ở dạng read-only, member không sửa được.

---

### Slide 477 · AWS Config – Organizational Rules vs. Conformance Packs
![Slide 477](images/slide-0477.png)

**🎙️ Theo bài giảng**
- Phạm vi giống nhau (đẩy rule từ management account xuống member account) nhưng có khác biệt:
  - Phạm vi: organizational rule chỉ cho organization; conformance pack dùng được cho nhiều account lẫn organization.
  - Số rule: organizational rule một rule mỗi lần; conformance pack nhiều rule, nhiều Lambda, nhiều remediation cùng lúc.
  - Mức compliance: organizational rule quản lý ở cấp organization; conformance pack xem ở cấp từng account.
- Thầy nói đề thi khó hỏi sự khác nhau, chỉ cần biết cả hai đều dùng để triển khai rule ra toàn organization.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Chọn theo quy mô gói triển khai. Một rule đơn lẻ → organizational rule. Một bộ rule + remediation + parameter, hoặc cần cho account ngoài organization → conformance pack.
- **Tình huống thi**: "Tổ chức cần áp một bộ 30 rule kèm remediation cho toàn bộ account, tối thiểu công sức." Đáp án: organization conformance pack. Organizational rule chỉ làm từng rule một.
- **So sánh**:

| Tiêu chí | Organizational rule | Conformance pack |
|---|---|---|
| Số rule/lần | 1 | Nhiều rule + remediation |
| Phạm vi | Chỉ organization | Account đơn, nhiều account, hoặc organization |
| Định dạng | Tham số API | Template YAML |
| Tầm nhìn compliance | Tổng ở cấp organization | Theo từng pack/account |
| Custom Lambda | Có | Có, cùng template |

---

## Bài: AWS Organizations - Overview

### Slide 478 · AWS Organizations
![Slide 478](images/slide-0478.png)

**🎙️ Theo bài giảng**
- Organizations quản lý nhiều account cùng lúc. Trên cùng là **Root OU** chứa **management account** (account dùng cho mọi việc quản trị); bên dưới là các OU (dev, prod...) chứa **member account** (account AWS bình thường).
- OU có thể lồng nhau, ví dụ OU HR/Finance nằm trong OU prod.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Organizations giải bài toán "quá nhiều account, ai cũng có quyền riêng". Management account tạo/mời account, gom hóa đơn, gắn policy. Member account vẫn là account AWS độc lập (tài nguyên, IAM riêng). OU chỉ là thư mục để gắn policy cho cả nhóm.
- **Ví dụ**: Công ty có OU `Prod` và `Dev`. SCP "cấm region ngoài ap-northeast-1" gắn vào OU `Dev` thì mọi account dev bị áp ngay.
- **Tình huống thi**: "Áp một hạn chế cho 30 account dev, account mới cũng phải bị áp." Đáp án: SCP gắn vào OU chứa các account dev. Gắn IAM policy từng account là sai vì không tự mở rộng.
- **Lưu ý**: Không nên chạy workload trong management account; chỉ dùng cho quản trị và billing, vì SCP không áp vào nó.

---

### Slide 479 · AWS Organizations – OrganizationAccountAccessRole
![Slide 479](images/slide-0479.png)

**🎙️ Theo bài giảng**
- Role cần nhớ cho kỳ thi. Khi tạo member account bằng API của Organizations, một IAM role tên **OrganizationAccountAccessRole** tự được tạo trong member account, cấp quyền admin đầy đủ cho management account.
- Management account làm việc quản trị (ví dụ tạo IAM user) bằng cách `AssumeRole` vào role này; IAM user trong management account cũng assume được nếu được phép.
- Nếu **mời** một account đã tồn tại vào organization thì role không tự có, phải tạo thủ công, nếu không thì không quản trị được.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Trust policy của role này tin cậy management account. Ai đó trong management account có quyền `sts:AssumeRole` tới role này thì có quyền admin trong member account. Bạn nên kiểm soát chặt quyền này.
- **Ví dụ** (từ management account vào member account bằng CLI):
```bash
aws sts assume-role \
  --role-arn arn:aws:iam::222233334444:role/OrganizationAccountAccessRole \
  --role-session-name admin-fix
```
- **Tình huống thi**: "Account mới được mời (invite) vào organization, management account không assume được vào." Nguyên nhân: account được mời không tự có `OrganizationAccountAccessRole`. Cách xử lý: tạo role thủ công trong account đó với tên và trust policy tương tự.
- **So sánh**:

| Cách vào organization | Role có tự tạo? |
|---|---|
| Tạo account bằng Organizations | Có (`OrganizationAccountAccessRole`) |
| Mời account sẵn có | Không, phải tạo tay |
| Control Tower Account Factory | Dùng `AWSControlTowerExecution` |

---

### Slide 480 · Multi Account Strategies
![Slide 480](images/slide-0480.png)

**🎙️ Theo bài giảng**
- Chia account theo phòng ban, cost center, môi trường dev/test/prod, hạn chế pháp lý, cách ly tài nguyên (ví dụ VPC), service limit riêng cho mỗi account, account riêng cho logging...
- Cân nhắc nhiều account hay một account nhiều VPC; cần tagging standard để tính phí.
- Bật CloudTrail ở mọi account và gửi log về S3 của account trung tâm; gom CloudWatch Logs về account logging; có thể có account security riêng.
- Không có khuôn mẫu cố định, tùy kiến trúc của bạn.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Account là ranh giới bảo mật và billing mạnh nhất của AWS. Tách account giúp "blast radius" nhỏ: sự cố hoặc lộ credential ở dev không chạm production. Service quota tính theo account nên tách account cũng tránh tranh chấp quota.
- **Ví dụ**: Mô hình phổ biến: `management`, `log-archive`, `security-audit`, `shared-services`, và từng account `dev`, `staging`, `prod` theo workload. CloudTrail organization trail ghi về bucket trong `log-archive`, bucket policy chỉ cho ghi, xóa bị chặn.
- **Tình huống thi**: "Cô lập hoàn toàn môi trường production và tập trung log không bị admin dev xóa." Đáp án: account riêng cho prod + log archive riêng, quyền xóa hạn chế. Một account nhiều VPC không cô lập IAM.
- **Bẫy**: Dùng tag để tính phí giữa các team trong cùng account là khả thi, nhưng cần cost allocation tags; tách account cho báo cáo billing sạch hơn.

---

### Slide 481 · Organizational Units (OU) - Examples
![Slide 481](images/slide-0481.png)

**🎙️ Theo bài giảng**
- Ba cách tổ chức OU làm ví dụ: theo business unit (Sales, Retail, Finance), theo vòng đời môi trường (Prod, Dev, Test), hoặc theo project (Project 1, 2, 3), mỗi OU chứa các account của nó.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Cấu trúc OU nên phản ánh cách bạn áp policy, không phải sơ đồ tổ chức công ty. Hỏi: "những account nào cần cùng SCP?" thì gom chúng vào một OU. AWS khuyến nghị OU theo mục đích workload (ví dụ Security, Infrastructure, Workloads/Prod, Sandbox).
- **Ví dụ**: OU `Sandbox` được gắn SCP rất chặt (cấm tạo Direct Connect, chỉ cho vài region, cảnh báo chi phí); OU `Prod` được gắn SCP chống tắt CloudTrail/GuardDuty.
- **Lưu ý**: OU lồng tối đa 5 cấp dưới root. SCP được kế thừa từ trên xuống.

---

### Slide 482 · AWS Organization - Feature Modes
![Slide 482](images/slide-0482.png)

**🎙️ Theo bài giảng**
- **Consolidated billing**: gộp hóa đơn, một phương thức thanh toán ở management account, được giá tốt nhờ tổng usage (volume discount EC2, S3...).
- **All features** (mặc định): gồm consolidated billing cộng thêm **SCP**. Account được mời phải chấp nhận bật all features. Có SCP thì ngăn được member account rời organization.
- Đã bật all features thì không quay lại chế độ chỉ consolidated billing được.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Consolidated billing chỉ lo phần tiền. All features thêm các tính năng quản trị: SCP, tích hợp dịch vụ (Config, CloudTrail organization trail, Control Tower, IAM Identity Center, ...), tag policy, backup policy. Các dịch vụ này yêu cầu all features.
- **Tình huống thi**: "Muốn dùng SCP nhưng organization đang ở consolidated billing only." Đáp án: bật all features (member account phải chấp nhận). Không cần tạo organization mới.
- **So sánh**:

| | Consolidated billing | All features |
|---|---|---|
| Hóa đơn gộp, volume discount | Có | Có |
| SCP, tích hợp dịch vụ | Không | Có |
| Quay lại chế độ cũ | - | Không |

---

### Slide 483 · AWS Organizations – Reserved Instances
![Slide 483](images/slide-0483.png)

**🎙️ Theo bài giảng**
- Về billing, consolidated billing coi mọi account như một: Reserved Instance của một account mang lại giảm giá theo giờ cho các account khác, nên tiết kiệm tối đa dù account mua không dùng hết.
- Management (payer) account có thể tắt chia sẻ RI và Savings Plan cho từng account (kể cả chính payer). Khi tắt thì RI/Savings Plan không chia sẻ với account đó.
- Để hai account chia sẻ được với nhau thì cả hai đều phải bật sharing (điểm thi hay hỏi).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Giảm giá RI/Savings Plan được áp theo giờ vào account nào trong organization dùng đúng loại instance trước, trong cùng AZ/region theo điều kiện. Account mua RI không dùng hết thì phần dư giảm cho account khác nên không lãng phí.
- **Ví dụ**: Account A mua 10 RI `m5.large`, chỉ dùng 6. 4 RI dư giảm giá cho account B đang chạy `m5.large` On-Demand.
- **Tình huống thi**: "Account dev cần bị loại khỏi chia sẻ RI, vì team muốn tính chi phí riêng." Đáp án: payer tắt RI/Savings Plan sharing cho account đó. Không cần rời organization.
- **Bẫy**: RI zonal áp theo AZ ID và còn đảm bảo capacity chỉ ở account mua; giảm giá thì được chia sẻ.

---

### Slide 484 · AWS Organizations – Moving Accounts
![Slide 484](images/slide-0484.png)

**🎙️ Theo bài giảng**
- Chuyển member account sang organization khác: (1) organization mới gửi invite, (2) account đó accept. Trước đây phải gỡ account khỏi organization cũ trước, giờ không cần nữa.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Quy trình chuyển: organization đích gửi invitation, account accept. Nếu account từng là management account của organization khác thì phải xóa organization cũ đó trước. Khi chuyển, các SCP cũ không còn áp, SCP mới áp ngay.
- **Ví dụ**: Công ty mua lại một startup (đang ở organization riêng). Mời account startup vào organization công ty, rồi dùng `move-account` đưa vào OU phù hợp.
```bash
aws organizations move-account --account-id 222233334444 \
  --source-parent-id r-ab12 --destination-parent-id ou-ab12-abcd1234
```
- **Lưu ý**: Account được mời không có `OrganizationAccountAccessRole`; tạo role đó để management account quản trị được.

---

## Bài: AWS Organizations - Service Control Policies (SCPs)

### Slide 485 · Service Control Policies (SCP)
![Slide 485](images/slide-0485.png)

**🎙️ Theo bài giảng**
- SCP định nghĩa allowlist hoặc blocklist cho IAM action, áp ở cấp OU hoặc account.
- SCP gắn vào **management account bị bỏ qua** (tránh tự khóa mình). SCP áp lên mọi user và role trong account, kể cả **root user**, nhưng **không ảnh hưởng service-linked role** (các role cho phép dịch vụ AWS tích hợp với Organizations).
- Một action chỉ được phép khi mọi cấp từ root, qua các OU, tới account đích đều có explicit allow (mặc định không cho gì).
- Use case: cấm dùng một số dịch vụ (ví dụ EMR), hoặc ép tuân thủ PCI bằng cách tắt dịch vụ không được phép.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Quyền hiệu lực = giao của (SCP các cấp) và (IAM policy/permission boundary). Hãy nghĩ SCP như "hàng rào ngoài cùng": admin của account cũng không vượt qua được. Explicit deny trong SCP luôn thắng. SCP cũng áp cho root user của member account, đây là cách hạn chế root.
- **Ví dụ** (chặn root user dùng hầu hết mọi thứ):
```json
{ "Effect": "Deny", "Action": "*", "Resource": "*",
  "Condition": { "StringLike": { "aws:PrincipalArn": "arn:aws:iam::*:root" } } }
```
- **Tình huống thi**: "Ngăn mọi người, kể cả administrator trong member account, tắt CloudTrail." Đáp án: SCP deny `cloudtrail:StopLogging`, `cloudtrail:DeleteTrail`. IAM policy không đủ vì admin có thể sửa nó.
- **Bẫy**:

| Câu hỏi | Đáp án |
|---|---|
| SCP có cấp quyền không? | Không, chỉ giới hạn |
| SCP áp management account? | Không |
| SCP áp service-linked role? | Không |
| SCP áp root của member account? | Có |

---

### Slide 486 · SCP Hierarchy
![Slide 486](images/slide-0486.png)

**🎙️ Theo bài giảng**
- Root OU có `FullAWSAccess`. SCP deny Athena gắn vào management account: không có tác dụng, management account làm được mọi thứ.
- OU sandbox có `FullAWSAccess` + deny S3; account A có thêm `FullAWSAccess` + deny EC2: A không dùng được S3 lẫn EC2 (hai explicit deny). Account B, C (không có SCP riêng) chỉ bị chặn S3 do thừa hưởng deny của OU.
- Phải gắn `FullAWSAccess` ở mỗi cấp, vì thiếu thì không có gì được phép ở OU đó.
- OU workloads có `FullAWSAccess`, OU test gắn thêm SCP allow chỉ EC2 → account D chỉ dùng được EC2. OU prod gắn `FullAWSAccess` → account E, F làm được mọi thứ.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Cách đọc sơ đồ SCP: với mỗi account, đi từ root xuống account. Ở **mỗi** cấp phải có allow (thường là `FullAWSAccess`) cho action đó, và không cấp nào có explicit deny. Thiếu allow ở một cấp thì action bị chặn ngầm (implicit deny).
- **Ví dụ**: OU `test` bị gắn SCP allow chỉ `ec2:*` (đã gỡ `FullAWSAccess`). Account D trong OU này: `ec2:RunInstances` được (nếu IAM cho phép), `s3:GetObject` bị chặn.
- **Tình huống thi**: "SCP gắn ở OU không có FullAWSAccess nên tất cả action bị chặn." Cách sửa: gắn lại `FullAWSAccess` hoặc thêm SCP allow cần thiết.
- **Mẹo**: Cách an toàn khi thử SCP mới là gắn vào OU thử nghiệm (sandbox) trước, kiểm tra bằng IAM policy simulator và CloudTrail, rồi mới nhân rộng.

---

### Slide 487 · SCP Examples
![Slide 487](images/slide-0487.png)

**🎙️ Theo bài giảng**
- Hai chiến lược: blocklist (allow tất cả rồi deny DynamoDB) và allowlist (chỉ allow EC2 và CloudWatch, không cho gì khác).

**➕ Bổ sung**
- **Hiểu sâu hơn**: *Blocklist* (deny list) là chiến lược mặc định: giữ `FullAWSAccess`, thêm SCP deny thứ cấm. Dễ vận hành, dịch vụ mới ra đời vẫn dùng được. *Allowlist*: gỡ `FullAWSAccess`, chỉ allow các dịch vụ được duyệt. Chặt hơn nhưng phải cập nhật khi cần dịch vụ mới.
- **Ví dụ** (chỉ cho phép region Tokyo, ngoại trừ dịch vụ global):
```json
{ "Effect": "Deny",
  "NotAction": ["iam:*","organizations:*","route53:*","cloudfront:*","support:*"],
  "Resource": "*",
  "Condition": { "StringNotEquals": { "aws:RequestedRegion": ["ap-northeast-1"] } } }
```
- **Tình huống thi**: "Chỉ cho phép EC2 và CloudWatch." Đáp án: allowlist, SCP allow `ec2:*`, `cloudwatch:*` sau khi gỡ `FullAWSAccess`. Phương án chỉ thêm SCP allow mà vẫn giữ `FullAWSAccess` ở cùng cấp thì không chặn gì cả.

---


## Bài: AWS Control Tower - Overview

### Slide 488 · AWS Control Tower
![Slide 488](images/slide-0488.png)

**🎙️ Theo bài giảng**
- Cách dễ để dựng và quản trị môi trường **multi-account** an toàn theo best practice, chỉ vài click: quản lý chính sách liên tục bằng guardrail, phát hiện và tự khắc phục vi phạm, dashboard tương tác theo dõi compliance.
- Chạy trên nền **AWS Organizations**: tự dựng organization, tổ chức account và áp SCP cần thiết.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Control Tower là lớp "dựng sẵn và quản trị" phía trên Organizations, Service Catalog, IAM Identity Center, Config, CloudTrail. Bạn không phải tự ráp từng phần. Lợi ích chính: baseline đồng nhất cho mọi account, guardrail liên tục, Account Factory.
- **Ví dụ**: Công ty mới chuyển lên AWS, muốn 20 account theo chuẩn: bật Control Tower, chọn home region, tạo OU Security và Sandbox, Control Tower dựng log archive, audit account, bật CloudTrail và Config.
- **Tình huống thi**: "Thiết lập landing zone multi-account theo best practice với ít công sức nhất." Đáp án: Control Tower. Tự dựng bằng Organizations + CloudFormation thì nhiều việc hơn.
- **Lưu ý**: Home region chọn lúc đầu khó đổi; một số region có thể bị chặn bằng region deny.

---

### Slide 489 · AWS Control Tower – Account Factory
![Slide 489](images/slide-0489.png)

**🎙️ Theo bài giảng**
- **Account Factory**: tự động hóa cấp phát account, tạo baseline và cấu hình được duyệt sẵn (VPC mặc định, subnet, region...). Bên dưới dùng **AWS Service Catalog** để provision account mới.
- Ví dụ tích hợp: data center có AD/ADFS nối VPN hoặc Direct Connect lên cloud; trung tâm là **IAM Identity Center**. Muốn dùng AD on-premises thì tạo AWS Managed Microsoft AD làm nguồn xác thực cho Identity Center và thiết lập two-way trust với AD on-premises. Account tạo qua landing zone/Account Factory tự cấu hình xác thực qua IAM Identity Center.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Account Factory là một **Service Catalog product**. Người dùng (hoặc pipeline) điền form: tên, email, OU, và Account Factory tạo account, áp baseline, đăng ký vào Control Tower, bật guardrail và cấu hình IAM Identity Center. Nhờ đó cấp account mới trong vài phút theo chuẩn, thay vì ticket thủ công.
- **Ví dụ**: Team dev cần account mới `payments-dev`. Họ chọn product "AWS Control Tower Account Factory" trong Service Catalog, chọn OU Sandbox, điền email. Account tạo xong tự đưa vào IAM Identity Center để team đăng nhập SSO.
- **Tình huống thi**: "Tự động hóa cấp account mới với baseline và VPC được duyệt." Đáp án: Control Tower Account Factory. Tạo từng account thủ công bằng Organizations không đủ baseline.
- **Lưu ý**: Dùng AD on-premises thì cần AWS Managed Microsoft AD (hoặc AD Connector) làm nguồn cho Identity Center.

---

### Slide 490 · AWS Control Tower – Detect and Remediate Policy Violations
![Slide 490](images/slide-0490.png)

**🎙️ Theo bài giảng**
- Guardrail dùng để phát hiện và khắc phục vi phạm chính sách, tức quản trị liên tục. Hai loại:
  - **Preventive**: dùng **SCP** (ví dụ cấm tạo access key cho root user).
  - **Detective**: dùng **AWS Config** (ví dụ phát hiện root user chưa bật MFA).
- Ví dụ detective: guardrail dùng Config theo dõi resource thiếu tag trong member account; khi non-compliant kích hoạt SNS topic báo admin hoặc gọi Lambda tự gắn tag.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Control Tower dùng hai cơ chế khác nhau cho hai loại guardrail. *Preventive* = SCP, hành động bị chặn ngay (API trả lỗi AccessDenied). *Detective* = Config rule, hành động vẫn xảy ra nhưng bị đánh dấu non-compliant. Trạng thái preventive là *enforced* hoặc *not enabled*; detective là *clear*, *in violation*, *not enabled*.
- **Ví dụ**: Guardrail preventive "Disallow creation of access keys for the root user" chặn root tạo key. Guardrail detective "Detect whether MFA for the root user is enabled" báo account nào chưa bật MFA root.
- **Tình huống thi**: "Phát hiện (không chặn) EBS volume không mã hóa ở mọi account và báo admin." Đáp án: detective guardrail (Config) + SNS. Preventive guardrail sẽ chặn luôn, không phải yêu cầu.
- **So sánh**:

| | Preventive | Detective |
|---|---|---|
| Cơ chế | SCP | Config rule |
| Hành vi | Chặn trước | Báo sau |
| Trạng thái | Enforced | Clear / In violation |

---

### Slide 491 · AWS Control Tower – Guardrails Levels
![Slide 491](images/slide-0491.png)

**🎙️ Theo bài giảng**
- **Mandatory**: tự bật và bắt buộc (ví dụ cấm public read vào Log Archive account).
- **Strongly recommended**: theo best practice AWS, tùy chọn (ví dụ mã hóa EBS volume gắn vào EC2).
- **Elective**: doanh nghiệp hay dùng, tùy chọn (ví dụ cấm delete trên S3 bucket khi không có MFA).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Mức độ guardrail cho biết ai quyết định bật. *Mandatory* luôn bật, không tắt được. *Strongly recommended* và *Elective* bạn tự bật theo nhu cầu. Hãy nhớ thang: mandatory (bắt buộc) > strongly recommended (nên có) > elective (tùy chọn).
- **Ví dụ**: Công ty tài chính bật thêm elective "Disallow deletion without MFA on S3 buckets" cho OU Prod; OU Sandbox thì để mặc định.
- **Tình huống thi**: "Muốn tắt guardrail mandatory vì gây khó chịu." Không được, mandatory không tắt được. Đáp án đúng là xin ngoại lệ bằng thiết kế khác (ví dụ OU khác), không phải tắt guardrail.
- **Lưu ý**: Hiện AWS còn gọi chung là "controls" (preventive, detective, proactive).

---

## Bài: [SOA] AWS Control Tower - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Thầy khuyên không nên tự làm: phức tạp, tạo nhiều account và có thể rất tốn tiền; chỉ xem để hiểu.
- Thiết lập **Landing Zone**: chọn **Home Region**; có thể bật region deny để chặn một số region; chọn các region để governance; giữ mặc định.
- OU: tự tạo OU **Security** (chứa log archive và security audit account) và OU **Sandbox**; sau này thêm OU được. Nhập email riêng cho log archive account và audit account.
- Cấu hình thêm: truy cập account qua **IAM Identity Center** (khuyên dùng, tự quản lý thì phức tạp hơn), bật CloudTrail toàn landing zone, tùy chọn gửi log vào S3 và mã hóa KMS (thầy bỏ qua).
- Setup mất khoảng 60 phút. Kết quả: 2 OU, 3 shared account (management, log archive, audit), cloud directory với group và SSO sẵn, **20 preventive guardrail** và **2 detective guardrail**.
- Trong Organizations thấy 3 account và OU core/custom. Thầy lưu ý: **quản lý account qua Control Tower, không quản lý trực tiếp qua Organizations**.
- Dashboard Control Tower: việc khuyến nghị, resource non-compliant, OU đã đăng ký, account đã enroll, danh sách guardrail (ví dụ cấm xóa log archive, cấm public read, cấm đổi cấu hình CloudTrail), Account Factory để enroll account, Users and access (SSO + user portal URL), shared accounts, landing zone settings.
- Đăng nhập SSO portal thấy cả 3 account, vào console hoặc lấy credential CLI cho từng account.

**➕ Bổ sung**
- **Mẹo**: Control Tower khá tốn công và tạo nhiều tài nguyên (Config, CloudTrail, S3, KMS), nên chỉ thử trong account tạm và dọn dẹp bằng chức năng decommission landing zone khi xong.
- **Mẹo thi**: Nhớ danh sách shared account: management, Log Archive, Audit. Quản lý account qua Control Tower, không chỉnh trực tiếp OU/SCP do Control Tower tạo trong Organizations vì có thể gây "drift".
- **Mẹo**: Landing zone mới yêu cầu email chưa dùng cho mỗi account (log archive, audit). Dùng địa chỉ dạng `+alias` nếu nhà cung cấp mail hỗ trợ.

---

## Bài: AWS Control Tower - Landing Zones

### Slide 492 · AWS Control Tower – Landing Zone
![Slide 492](images/slide-0492.png)

**🎙️ Theo bài giảng**
- Landing zone là môi trường multi-account theo best practice AWS, provision tự động, an toàn và tuân thủ. Thuật ngữ chỉ tổ hợp các thành phần:
  - **AWS Organization** để tạo và quản lý cấu trúc multi-account.
  - **Account Factory** để cấu hình account mới đúng chuẩn.
  - **OU** để nhóm account theo mục đích.
  - **SCP** để áp quyền và hạn chế chi tiết.
  - **IAM Identity Center** dựng sẵn, quản lý tập trung quyền vào account/dịch vụ.
  - **Controls**: preventive (SCP, RCP), detective (AWS Config), proactive (CloudFormation hooks).
  - **Shared account**: **Log Archive** (CloudTrail và Config logs) và **Audit** (security team kiểm tra mọi thứ).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Landing zone = kết quả sau khi Control Tower thiết lập xong: cấu trúc account + OU + SCP + identity + logging + guardrail. *Drift* xảy ra khi ai đó sửa tay các thành phần do Control Tower quản lý; có thể "repair" lại landing zone.
- **Ví dụ**: Ai đó sửa tay SCP do Control Tower tạo trong Organizations → landing zone báo drift; chạy repair/update để khôi phục.
- **Tình huống thi**: "Cần một account trung tâm chứa CloudTrail/Config log của toàn bộ account, và account riêng cho security team đọc." Đáp án: Log Archive account và Audit account (hai shared account của landing zone).
- **So sánh**:

| Thành phần | Vai trò |
|---|---|
| Log Archive | Lưu CloudTrail + Config logs |
| Audit | Security team xem/audit mọi account (read-only, cross-account role) |
| Management | Quản trị Organizations/Control Tower |

---

### Slide 493 · AWS Control Tower – Landing Zone (sơ đồ)
![Slide 493](images/slide-0493.png)

**🎙️ Theo bài giảng**
- Sơ đồ: organization gồm management account và các OU; trong Security OU thường có Log Archive và Audit account (kèm Sandbox OU).
- Account Factory tạo account mới đúng cấu hình; IAM Identity Center cho user đăng nhập an toàn vào mọi account bằng một login.
- Guardrail: preventive bằng SCP ở cấp organization, detective bằng Config theo dõi compliance toàn organization.
- Tất cả có sẵn chỉ bằng một lần thiết lập trong Control Tower.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Sơ đồ gộp toàn bộ ý: Organizations làm nền, OU chia nhóm, SCP/Config làm hàng rào, Account Factory tạo account, Identity Center cho đăng nhập. Mỗi account mới sinh ra đã nằm trong khuôn.
- **Tình huống thi**: "Mỗi account mới phải tự có CloudTrail, Config, guardrail và SSO." Đáp án: tạo bằng Account Factory trong landing zone. Tạo thẳng bằng Organizations bỏ qua baseline này.
- **Mẹo nhớ**: SCP = preventive, Config = detective, CloudFormation hooks = proactive (chặn trước khi tài nguyên được tạo qua CloudFormation).

---

## Bài: AWS Control Tower - Account Factory & Migrating Accounts

### Slide 494 · AWS Control Tower – Account Factory Customization (AFC)
![Slide 494](images/slide-0494.png)

**🎙️ Theo bài giảng**
- AFC tùy biến tài nguyên cho account mới và cả account hiện có tạo qua Account Factory, bằng **blueprint**.
- Custom blueprint là một CloudFormation template đóng gói thành **Service Catalog product**. AWS khuyến nghị lưu ở một **hub account**, không để ở management account.
- Cũng có blueprint dựng sẵn của partner AWS. Hạn chế: mỗi account chỉ deploy **một blueprint** (có sẵn hoặc custom).
- Cần IAM role để management account assume (trong sơ đồ là `AWSControlTowerBlueprintAccess`). Khi tạo account mới và chọn blueprint, nó được deploy từ Service Catalog dưới dạng CloudFormation.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Baseline của Control Tower chung cho mọi account, nhưng mỗi workload cần thêm đồ riêng (VPC, role, bucket). AFC cho phép gắn một template CloudFormation làm "blueprint" cho account tạo bởi Account Factory, qua Service Catalog.
- **Ví dụ**: Blueprint `network-baseline.yaml` tạo VPC 10.0.0.0/16, 2 subnet private, VPC endpoint cho S3. Mọi account mới chọn blueprint này nhận ngay mạng chuẩn.
- **Tình huống thi**: "Mỗi account mới trong Control Tower phải có một VPC và IAM role chuẩn." Đáp án: Account Factory Customization với blueprint. Nếu cần nhiều template hoặc SCP kèm theo, nghĩ tới CfCT.
- **So sánh**: AFC = một blueprint cho mỗi account, chọn lúc tạo account (qua Service Catalog). CfCT = GitOps, nhiều template + SCP, áp theo OU qua pipeline.

---

### Slide 495 · AWS Control Tower – Account Factory (event)
![Slide 495](images/slide-0495.png)

**🎙️ Theo bài giảng**
- Mỗi lần tạo account ở Account Factory sinh một event (`CreateManagedAccount`) trên **EventBridge**, dùng để tự động hóa như SNS notification hoặc Lambda.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Control Tower phát *lifecycle events* (như `CreateManagedAccount`, `UpdateManagedAccount`, `EnableGuardrail`) lên EventBridge của management account. Bạn bắt event để chạy tự động hóa sau khi account sẵn sàng.
- **Ví dụ** (pattern):
```json
{ "source": ["aws.controltower"],
  "detail-type": ["AWS Service Event via CloudTrail"],
  "detail": { "eventName": ["CreateManagedAccount"],
              "serviceEventDetails": { "createManagedAccountStatus": { "state": ["SUCCEEDED"] } } } }
```
- **Tình huống thi**: "Khi account mới sẵn sàng, tự gắn thêm tài nguyên và thông báo." Đáp án: EventBridge rule trên `CreateManagedAccount` → Lambda/SNS. Dùng polling Organizations API là thiết kế kém.

---

### Slide 496 · Migrate an AWS Account to Control Tower
![Slide 496](images/slide-0496.png)

**🎙️ Theo bài giảng**
- Quy trình đưa account có sẵn vào Control Tower: đưa account vào một **OU chưa đăng ký** (unregistered OU) làm vùng an toàn trong organization.
- Tạo IAM role **AWSControlTowerExecution** để Control Tower quản lý account.
- Deploy các Config conformance pack lên account, đánh giá kết quả rule, compliance, remediation và ảnh hưởng tới account/organization.
- Theo slide: gỡ Config delivery channel và configuration recorder đã tạo trong quá trình đánh giá, rồi chuyển account sang OU đích (ví dụ dev OU) và setup Control Tower để quản lý account.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Account có sẵn không thể "đăng ký" bừa. Control Tower phải có quyền vào account (role `AWSControlTowerExecution` trust management account) và account không được có sẵn Config recorder/delivery channel xung đột. Vì vậy bước chuẩn bị là dọn cái xung đột trước khi enroll.
- **Ví dụ**: Account `legacy-app` đã bật Config. Muốn enroll: tạo role `AWSControlTowerExecution`, xóa Config recorder + delivery channel cũ, đưa account vào OU đã đăng ký rồi enroll.
- **Tình huống thi**: "Enroll account hiện có vào Control Tower." Điều kiện: role `AWSControlTowerExecution` phải tồn tại; account phải thuộc organization; không xung đột Config.
- **Bẫy**: Không nhầm `AWSControlTowerExecution` (cho account đang enroll) với `OrganizationAccountAccessRole` (do Organizations tạo khi tạo account).

---

## Bài: Customizations for AWS Control Tower (CfCT)

### Slide 497 · CfCT
![Slide 497](images/slide-0497.png)

**🎙️ Theo bài giảng**
- Framework tùy biến kiểu **GitOps** do AWS tạo: commit CloudFormation template và SCP, hệ thống tự áp cho mọi account trong Account Factory, cả account hiện có lẫn account mới.
- Dùng khi muốn mọi account Control Tower có cùng SCP và cùng baseline CloudFormation.
- Gần giống account blueprint nhưng blueprint chỉ cho **một** CloudFormation template; CfCT cho **nhiều** template cùng SCP, tích hợp pipeline. Thầy từng gặp cả hai ở đề thi nhưng hiếm khi đi cùng nhau.

**➕ Bổ sung**
- **Hiểu sâu hơn**: CfCT giải bài toán "mỗi OU cần bộ template + SCP riêng, quản lý bằng Git". Bạn mô tả trong `manifest.yaml`: template nào, deploy vào OU/account/region nào. Commit thay đổi thì pipeline tự áp, kể cả cho account mới sinh sau.
- **Ví dụ** (rút gọn manifest):
```yaml
region: ap-northeast-1
version: 2021-03-15
resources:
  - name: org-baseline-role
    resource_file: templates/baseline-role.yaml
    deploy_method: stack_set
    deployment_targets:
      organizational_units: [Workloads]
  - name: deny-leave-org
    resource_file: policies/deny-leave-org.json
    deploy_method: scp
    deployment_targets:
      organizational_units: [Workloads]
```
- **Tình huống thi**: "Áp nhiều CloudFormation template và SCP tùy biến cho mọi account Control Tower theo kiểu GitOps." Đáp án: CfCT. AFC chỉ cho một blueprint; Control Tower guardrail không nhận SCP tùy ý.
- **So sánh**:

| | AFC | CfCT |
|---|---|---|
| Số template/account | 1 blueprint | Nhiều |
| SCP tùy biến | Không | Có |
| Cách dùng | Chọn lúc tạo account | Git → pipeline, theo OU |

---

### Slide 498 · Customizations for AWS Control Tower (CfCT) – kiến trúc
![Slide 498](images/slide-0498.png)

**🎙️ Theo bài giảng**
- Template và SCP đặt ở **S3 hoặc CodeCommit** → khởi động pipeline với CodeBuild → gọi **Step Functions**. Step Functions deploy template qua **CloudFormation StackSets** tới các managed account; SCP được áp tự động theo OU.
- Với account mới: Control Tower phát event → EventBridge → đẩy vào **SQS FIFO queue** → Lambda (lifecycle event handler) xử lý từng event một → gọi CodePipeline build và áp template, SCP cho account đó. Toàn bộ tự động.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Vì sao có SQS FIFO? Lifecycle event có thể đến dồn dập và cần xử lý **tuần tự, đúng một lần**. FIFO + Lambda đảm bảo mỗi account mới được xử lý một lần theo thứ tự, tránh hai pipeline chạy đè. Step Functions điều phối các bước deploy StackSet.
- **Ví dụ**: Tạo 5 account cùng lúc → 5 event vào SQS FIFO → Lambda xử lý lần lượt, mỗi lần kích hoạt pipeline để deploy template baseline.
- **Tình huống thi**: "Đảm bảo tuần tự khi xử lý sự kiện tạo account." Đáp án: SQS FIFO (không phải SQS standard hay SNS, vì không đảm bảo thứ tự).
- **Mẹo**: Nhìn kiến trúc CfCT: *nguồn* (S3/CodeCommit) → CodePipeline/CodeBuild → Step Functions → CloudFormation StackSets/SCP.

---

## Bài: AWS Control Tower - Config Integration

### Slide 499 · AWS Control Tower – AWS Config Integration
![Slide 499](images/slide-0499.png)

**🎙️ Theo bài giảng**
- Detective guardrail thực chất là **Config rule** deploy tới các member account. Lịch sử cấu hình và compliance được gửi về S3 của **Log Archive account**, xem compliance toàn bộ account ở đó. Áp dụng cho mọi region đã bật trong Control Tower.
- Để triển khai Config tới các account dùng CloudFormation StackSets; cũng bật được Config Aggregator, CloudTrail và centralized logging.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Control Tower tự deploy Config rule làm detective guardrail vào các member account. Dữ liệu cấu hình và compliance gom về Log Archive để audit tập trung. Bạn không cần tự tạo recorder ở từng account, Control Tower đã làm bằng StackSets.
- **Ví dụ**: Bật guardrail "Detect public read access to S3 buckets". Control Tower tạo Config rule tương ứng trong mọi account của OU; khi có bucket public, trạng thái guardrail của account đó chuyển sang *in violation* trên dashboard.
- **Tình huống thi**: "Xem trạng thái compliance của mọi account trong Control Tower ở một nơi." Đáp án: Control Tower dashboard / Config aggregator ở Audit (hoặc management) account, không đăng nhập từng account.
- **Lưu ý**: Config bị Control Tower quản lý, đừng tắt hoặc sửa tay recorder của nó.

---

### Slide 500 · AWS Control Tower – AWS Config Conformance Packs
![Slide 500](images/slide-0500.png)

**🎙️ Theo bài giảng**
- Conformance pack tạo nhiều rule và remediation để deploy hàng loạt theo YAML, cho từng account hoặc cả organization.
- Với account mới: EventBridge → SQS FIFO → Lambda → thêm account/region vào CloudFormation StackSet để deploy conformance pack (ví dụ us-east-1, eu-west-2).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Control Tower tự quản baseline Config, còn conformance pack giúp bạn thêm bộ rule riêng (ví dụ chuẩn công ty). Cơ chế tự động cho account mới: event → EventBridge → SQS FIFO → Lambda → cập nhật StackSet instances → pack được deploy.
- **Ví dụ**: Công ty có `company-pack.yaml` gồm 20 rule. Dùng CfCT/StackSet để deploy pack vào mọi account Control Tower ở hai region.
- **Tình huống thi**: "Triển khai thêm bộ Config rule tùy chỉnh vào mọi account Control Tower, kể cả account tương lai." Đáp án: conformance pack (organization conformance pack) hoặc CfCT/StackSets. Tạo tay từng account là sai.

---

## Bài: AWS Control Tower - Account Factory for Terraform

### Slide 501 · AWS Control Tower – Account Factory for Terraform (AFT)
![Slide 501](images/slide-0501.png)

**🎙️ Theo bài giảng**
- **AFT** cho phép deploy và tùy biến account Control Tower bằng Terraform từ pipeline. Tạo file **account request** Terraform → kích hoạt AFT workflow tự cấp phát account.
- Tính năng tích hợp (mặc định tắt, thi hay hỏi): bật **CloudTrail data events** (tạo trail), bật **Enterprise Support plan**, **xóa default VPC** ở mọi region.
- Terraform module do AWS duy trì; chạy được với Terraform open source, Enterprise và Cloud.

**➕ Bổ sung**
- **Hiểu sâu hơn**: AFT dành cho team dùng Terraform và GitOps. Bạn viết account request bằng HCL, commit lên repo. AFT dựng pipeline gọi Service Catalog để tạo account, rồi chạy "customizations" (global và theo account) bằng Terraform.
- **Ví dụ**:
```hcl
module "account_request_dev" {
  source = "./modules/aft-account-request"
  control_tower_parameters = {
    AccountEmail = "dev+aws@example.com"
    AccountName  = "dev"
    ManagedOrganizationalUnit = "Sandbox"
    SSOUserEmail = "admin@example.com"
    SSOUserFirstName = "Dev"
    SSOUserLastName  = "Admin"
  }
  account_tags = { Team = "payments" }
}
```
- **Tình huống thi**: "Tổ chức đã dùng Terraform; muốn cấp account Control Tower qua pipeline Git." Đáp án: AFT. Nếu họ dùng CloudFormation thì nghĩ tới AFC/CfCT.
- **Lưu ý**: Các feature flag (xóa default VPC, CloudTrail data events, Enterprise Support) mặc định tắt và phải bật khi deploy AFT.

---

### Slide 502 · AWS Control Tower – Account Factory for Terraform (AFT) (luồng)
![Slide 502](images/slide-0502.png)

**🎙️ Theo bài giảng**
- Push `account-request.tf` lên **CodeCommit** → CodePipeline → CodeBuild phân tích và dùng Terraform provision account và resource trong Control Tower.
- File account request có: `source` của module, tham số bắt buộc (management account, log archive account, audit account, home region, backend region), và các feature flag tùy chọn (xóa default VPC, CloudTrail data events, enterprise support).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Luồng: commit account request → CodePipeline (trong AFT management account) → tạo account qua Control Tower/Service Catalog → chạy customization (Terraform) cho account vừa tạo. State Terraform được lưu ở S3 backend trong AFT account.
- **Tình huống thi**: Phân biệt: AFC = CloudFormation blueprint qua Service Catalog; CfCT = CloudFormation + SCP qua Git; AFT = Terraform qua Git pipeline.
- **Mẹo**: Thi hay hỏi "dùng Terraform + Control Tower" thì đáp án là AFT, không cần tự viết pipeline.

---

## Bài: [SAA/SOA] IAM Identity Center - Overview

### Slide 503 · AWS IAM Identity Center (successor to AWS Single Sign-On)
![Slide 503](images/slide-0503.png)

**🎙️ Theo bài giảng**
- Bản đổi tên của **AWS Single Sign-On (SSO)**: một lần đăng nhập cho mọi AWS account trong Organizations, ứng dụng cloud doanh nghiệp (Salesforce, Box, Microsoft 365), ứng dụng hỗ trợ **SAML 2.0** và EC2 Windows instances. Đề thi hay hỏi về một login vào nhiều AWS account.
- Nơi lưu user (identity provider): **identity store tích hợp sẵn**, hoặc IdP bên thứ ba (Active Directory, OneLogin, Okta...).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Vấn đề cũ: mỗi account có IAM user riêng, hoặc phải tự dựng federation SAML cho từng account. Identity Center cho một cổng đăng nhập, ánh xạ user/group → permission set → account. Credential ngắn hạn, không có access key lâu dài.
- **Ví dụ**: Bob vào portal `https://d-xxxx.awsapps.com/start`, thấy danh sách account/role, bấm vào account dev để mở console hoặc lấy credential tạm cho CLI:
```bash
aws configure sso
aws sso login --profile dev
```
- **Tình huống thi**: "Một lần đăng nhập vào nhiều AWS account và ứng dụng SAML, dùng AD của công ty." Đáp án: IAM Identity Center + AD làm identity source. Tạo IAM user ở từng account là sai vì không tập trung.
- **Lưu ý**: Identity Center bật ở một region; chọn region cẩn thận vì khó đổi.

---

### Slide 504 · AWS IAM Identity Center – Login Flow
![Slide 504](images/slide-0504.png)

**🎙️ Theo bài giảng**
- Luồng đăng nhập: vào trang login, nhập username/password, rồi vào portal Identity Center. Chọn account muốn vào, ví dụ vào thẳng management console của account đó mà không đăng nhập lại.
- Không cần nhập mật khẩu nhiều lần; thầy khuyên dùng 100% nếu có nhiều account.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Portal chỉ hiện account/role mà user được gán. Chọn role → Identity Center cấp session tạm bằng cách assume role do nó tạo trong account đích. Không có mật khẩu AWS riêng cho từng account.
- **Tình huống thi**: "Người dùng muốn CLI vào nhiều account mà không lưu access key." Đáp án: AWS CLI v2 với `aws configure sso`. Dùng IAM user + key là phương án kém an toàn.
- **Mẹo**: Khi nhân viên nghỉ việc, vô hiệu hóa user ở identity source là mất quyền ở mọi account.

---

### Slide 505 · AWS IAM Identity Center (kiến trúc)
![Slide 505](images/slide-0505.png)

**🎙️ Theo bài giảng**
- Browser vào trang login Identity Center, tích hợp với nơi lưu user: Active Directory (cloud hoặc on-premises) hoặc built-in identity store (user và group như IAM).
- Identity Center tích hợp SSO cho organization, EC2 Windows, ứng dụng cloud doanh nghiệp và ứng dụng SAML 2.0 tùy chỉnh. Quyền truy cập định nghĩa bằng **permission sets**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Identity Center gồm ba ý: **identity source** (ai là user), **permission set** (làm gì), **assignment** (user/group nào + permission set nào + account nào). Identity source có thể là Identity Center directory, AD (qua AWS Managed Microsoft AD hoặc AD Connector), hoặc IdP ngoài (SAML).
- **Ví dụ**: Group `Developers` + permission set `PowerUserAccess` + account `dev` = Developers có quyền power user ở dev.
- **Tình huống thi**: "Có sẵn Active Directory on-premises, muốn dùng SSO cho AWS accounts." Đáp án: AWS Managed Microsoft AD (trust) hoặc AD Connector làm identity source; hoặc IdP ngoài với SCIM.
- **Bẫy**: Identity Center không thay IAM role cho workload (EC2 dùng instance role); nó dành cho *con người*.

---

### Slide 506 · IAM Identity Center (permission set ví dụ)
![Slide 506](images/slide-0506.png)

**🎙️ Theo bài giảng**
- Identity Center cài ở management account; có OU dev và prod. Tạo group Developers gồm Bob và Alice.
- Permission set full access gán vào account dev rồi gán cho group → họ assume role full access ở dev. Permission set ReadOnlyAccess gán vào các account prod cho cùng group → chỉ đọc.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Một group có thể có quyền khác nhau ở các account khác nhau, chỉ bằng cách gán permission set khác. Identity Center tạo role dạng `AWSReservedSSO_<PermissionSetName>_<id>` trong mỗi account được gán.
- **Ví dụ**: `Developers` → `AdministratorAccess` ở account dev, `ReadOnlyAccess` ở account prod. Cùng người, hai mức quyền tùy account.
- **Tình huống thi**: "Dev được toàn quyền ở dev nhưng chỉ đọc ở prod, quản lý tập trung." Đáp án: một group + hai assignment (hai permission set). Không tạo hai user riêng.

---

### Slide 507 · AWS IAM Identity Center – Fine-grained Permissions and Assignments
![Slide 507](images/slide-0507.png)

**🎙️ Theo bài giảng**
- **Multi-account permissions**: **permission set** là tập một hoặc nhiều IAM policy gán cho user/group. Ví dụ permission set "DB Admins" (RDS, Aurora) gán cho dev và prod; Identity Center **tự tạo IAM role tương ứng** trong từng account, user đăng nhập vào account đó sẽ assume role này.
- **Application assignments**: định nghĩa user/group nào dùng app SAML 2.0 nào; cung cấp sẵn URL, certificate, metadata.
- **ABAC**: quyền chi tiết dựa trên thuộc tính của user trong Identity Store (cost center, chức danh, locale...). Định nghĩa permission set một lần, sau đó chỉ đổi thuộc tính để đổi quyền.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Ba tính năng: (1) permission set cho multi-account; (2) application assignment cho app SAML 2.0; (3) ABAC dựa trên attribute. Permission set có thể chứa AWS managed policy, customer managed policy, inline policy và permissions boundary.
- **Ví dụ** (tạo permission set bằng CLI):
```bash
aws sso-admin create-permission-set --instance-arn $INSTANCE \
  --name DBAdmins --session-duration PT4H
aws sso-admin attach-managed-policy-to-permission-set --instance-arn $INSTANCE \
  --permission-set-arn $PS --managed-policy-arn arn:aws:iam::aws:policy/AmazonRDSFullAccess
```
- **Tình huống thi**: "Thay đổi quyền của cả nhóm ở 30 account." Đáp án: sửa permission set một lần, Identity Center cập nhật role ở các account (re-provision). Không sửa role từng account.
- **Lưu ý**: Session duration của permission set tối đa 12 giờ.

---

## Bài: IAM Identity Center - Extras

### Slide 508 · IAM Identity Center – External IdPs
![Slide 508](images/slide-0508.png)

**🎙️ Theo bài giảng**
- Tích hợp IdP ngoài (Okta, Microsoft Entra ID/Azure AD, OneLogin) qua **SAML 2.0** để user đăng nhập portal bằng định danh công ty.
- Hạn chế: Identity Center không truy vấn được user/group từ IdP, nên phải **tạo thủ công** user/group giống hệt bên IdP, rất tốn công.
- Giải pháp: **SCIM** (System for Cross-domain Identity Management), tự **provision/đồng bộ** user và group từ IdP sang Identity Center. IdP phải hỗ trợ SCIM; bổ trợ hoàn hảo cho SAML 2.0.

**➕ Bổ sung**
- **Hiểu sâu hơn**: SAML 2.0 chỉ lo *xác thực* (người này là ai khi đăng nhập). Nó không cho Identity Center biết danh sách user/group. SCIM bổ sung phần *provisioning*: IdP đẩy user/group/membership sang Identity Center tự động qua SCIM endpoint và access token.
- **Ví dụ**: Công ty dùng Okta. Bật automatic provisioning: Okta tạo user mới → Identity Center tự có user, gán vào group `Developers` theo group bên Okta. Nhân viên nghỉ việc, vô hiệu hóa trong Okta → mất quyền AWS.
- **Tình huống thi**: "Phải tạo user trùng giữa Okta và Identity Center bằng tay, muốn tự động." Đáp án: bật SCIM.
- **So sánh**:

| | SAML 2.0 | SCIM |
|---|---|---|
| Mục đích | Đăng nhập (federation) | Đồng bộ user/group |
| Chiều | IdP → AWS khi login | IdP → AWS theo thời gian |

---

### Slide 509 · IAM Identity Center – Attribute-Based Access Control (ABAC)
![Slide 509](images/slide-0509.png)

**🎙️ Theo bài giảng**
- Gắn attribute (tag) cho user trong Identity Store; dùng trong permission set và resource-based policy để quyết định cho phép. Ví dụ: cost center, title, locale.
- Định nghĩa permission set một lần, sau đó đổi quyền AWS bằng cách đổi attribute của user hoặc tag của resource. Attribute có thể định nghĩa ở IdP dạng key-value rồi map sang AWS.

**➕ Bổ sung**
- **Hiểu sâu hơn**: RBAC (role-based) cần một role cho mỗi tổ hợp, số role tăng nhanh. ABAC dùng một policy chung với điều kiện so khớp tag của user (principal) và tag của resource. Thêm dự án mới chỉ cần gắn tag, không viết policy mới.
- **Ví dụ**: Tag `Project` trên user và trên resource. Policy cho phép action khi hai giá trị bằng nhau. Có 50 dự án vẫn chỉ cần một permission set.
- **Tình huống thi**: "Giảm số lượng policy khi có nhiều team và nhiều dự án; user chỉ truy cập resource cùng dự án." Đáp án: ABAC với tag + điều kiện `aws:PrincipalTag`, `aws:ResourceTag`.
- **Lưu ý**: Attribute lấy từ Identity Center directory hoặc IdP, cần bật tính năng "attributes for access control".

---

### Slide 510 · IAM Identity Center – ABAC (ví dụ)
![Slide 510](images/slide-0510.png)

**🎙️ Theo bài giảng**
- Ba group có tag khác nhau, tài nguyên gắn tag tương ứng; permission set đúng thì mỗi nhóm chỉ truy cập tài nguyên cùng màu.
- Ví dụ cụ thể: EC2 gắn tag `AccessProject=StarProject`; group A có attribute này, group B không. Permission set cho start/stop instance với điều kiện `ec2:ResourceTag/AccessProject` bằng `aws:PrincipalTag/AccessProject`. Group A được, group B bị từ chối; thêm user mới có tag đúng thì tự được phép mà không sửa permission set.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Chìa khóa là điều kiện so khớp động `${aws:PrincipalTag/Key}`. Khi policy được đánh giá, AWS thay giá trị tag của user vào điều kiện, rồi so với tag của resource.
- **Ví dụ** (policy đầy đủ cho start/stop):
```json
{ "Effect": "Allow",
  "Action": ["ec2:StartInstances","ec2:StopInstances"],
  "Resource": "*",
  "Condition": { "StringEquals": {
    "aws:ResourceTag/AccessProject": "${aws:PrincipalTag/AccessProject}" } } }
```
- **Tình huống thi**: "Thêm user mới của dự án StarProject mà không sửa policy." Đáp án: gán attribute `AccessProject=StarProject` cho user; ABAC tự cho phép. RBAC phải tạo role mới.
- **Bẫy**: Resource không có tag thì điều kiện không khớp nên bị từ chối. Tag chuẩn là điều kiện tiên quyết của ABAC.

---

### Slide 511 · IAM Identity Center – Multi-Factor Authentication (MFA)
![Slide 511](images/slide-0511.png)

**🎙️ Theo bài giảng**
- Hai chế độ: **always-on** (mỗi lần đăng nhập đều yêu cầu MFA) và **context-aware** (chỉ yêu cầu khi ngữ cảnh đổi: thiết bị, trình duyệt hoặc vị trí mới).
- Với always-on, user cần thiết bị MFA (ví dụ Google Authenticator), đăng nhập bằng username/password rồi nhập mã.

**➕ Bổ sung**
- **Hiểu sâu hơn**: MFA ở Identity Center bảo vệ cổng đăng nhập (không phải MFA của từng IAM user). Có thể chọn loại thiết bị: authenticator app, security key (FIDO2), built-in authenticator. Context-aware cân bằng bảo mật và trải nghiệm: chỉ hỏi thêm khi có tín hiệu bất thường.
- **Ví dụ**: Công ty bảo mật cao chọn *always-on* cho OU prod; công ty còn lại chọn context-aware để giảm phiền hà.
- **Tình huống thi**: "Bắt buộc MFA mọi lần đăng nhập SSO." Đáp án: always-on. "Chỉ yêu cầu khi đổi thiết bị/vị trí" → context-aware.
- **Lưu ý**: Với IdP ngoài, MFA thường được cấu hình ở chính IdP.

---


## Bài: AWS Web Application Firewall (AWS WAF)

### Slide 512 · AWS WAF – Web Application Firewall
![Slide 512](images/slide-0512.png)

**🎙️ Theo bài giảng**
- WAF bảo vệ web app khỏi các lỗ hổng phổ biến ở **layer 7 (HTTP)**.
- Gắn được vào: **ALB** (rule cục bộ), **API Gateway** (regional hoặc edge), **CloudFront** (rule chạy toàn cầu ở mọi edge location; dùng khi muốn WAF cho Classic Load Balancer, EC2, custom origin, S3 website), **AppSync** (bảo vệ GraphQL API).
- WAF **không** chống DDoS; việc đó của **Shield**.
- Quy tắc nằm trong **Web ACL**: lọc theo IP, HTTP header, body, URI string; chống SQL injection, XSS; ràng buộc kích thước (ví dụ chặn request lớn hơn 20 MB); geo match (chặn/cho phép theo quốc gia); **rate-based rule** (đếm sự kiện, ví dụ vượt 5 lần/giây thì block).
- Action: allow, block, **count** (chỉ đếm, traffic vẫn đi qua; dùng để phát hiện false positive trước khi block), CAPTCHA hoặc challenge (silent) để phân biệt bot với người.

**➕ Bổ sung**
- **Hiểu sâu hơn**: WAF xem nội dung request HTTP (URI, header, body, query string) trước khi tới ứng dụng. Web ACL chứa rule theo thứ tự ưu tiên; rule khớp đầu tiên có action terminating (allow/block) thì dừng. Có *default action* cho request không khớp rule nào.
- **Ví dụ**: Web ACL cho ALB: (1) rate-based 2000 request/5 phút/IP → block; (2) `AWSManagedRulesSQLiRuleSet` → block; (3) geo match ngoài Nhật → count. Chạy ở chế độ count vài ngày để xem false positive, rồi chuyển sang block.
- **Tình huống thi**: "Chặn SQL injection và XSS vào API Gateway." Đáp án: AWS WAF với managed rule / rule tùy biến. Security group/NACL hoạt động ở layer 3-4 nên không đọc được nội dung HTTP.
- **So sánh**:

| Dịch vụ | Tầng | Dùng khi |
|---|---|---|
| Security group/NACL | L3-4 | Lọc IP, port |
| WAF | L7 | SQLi, XSS, bot, rate limit |
| Shield | L3-4 (+L7 với Advanced) | DDoS |

---

### Slide 513 · AWS WAF – Managed Rules
![Slide 513](images/slide-0513.png)

**🎙️ Theo bài giảng**
- Hơn 190 managed rule do AWS hoặc seller trên Marketplace cung cấp, dùng ngay. Bốn nhóm:
  - **Baseline**: bảo vệ chung (`AWSManagedRulesCommonRuleSet`, `AWSManagedRulesAdminProtectionRuleSet`...).
  - **Use-case specific**: SQL, Windows, PHP, WordPress (`AWSManagedRulesSQLiRuleSet`...).
  - **IP reputation**: chặn theo IP nguồn: `AWSManagedRulesAmazonIpReputationList`, `AWSManagedRulesAnonymousIpList`; chặn spammer nhanh.
  - **Bot Control**: `AWSManagedRulesBotControlRuleSet`.
- Thầy nhấn mạnh có thể ra đề về một trong các nhóm này, đặc biệt Amazon IP Reputation List.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Managed rule group tiết kiệm công viết rule. Mỗi group có *WCU* (web ACL capacity units); mỗi web ACL có giới hạn tổng WCU. Bạn có thể đặt từng rule trong group ở chế độ *count* để thử, hoặc override action.
- **Ví dụ**: Muốn chặn IP của botnet, spammer đã biết: thêm `AWSManagedRulesAmazonIpReputationList` vào web ACL, không cần tự duy trì danh sách IP.
- **Tình huống thi**: "Chặn nhanh traffic từ các IP có danh tiếng xấu mà không tự quản lý danh sách." Đáp án: managed rule group IP reputation. Tự viết IP set là sai vì tốn công cập nhật.
- **Lưu ý**: Rule `CommonRuleSet` đôi khi gây false positive (ví dụ chặn body lớn); hãy thử bằng count mode trước.

---

### Slide 514 · WAF - Web ACL – Logging
![Slide 514](images/slide-0514.png)

**🎙️ Theo bài giảng**
- Gửi log tới **CloudWatch Logs log group** (tối đa 5 MB/s), **S3 bucket** (mỗi 5 phút), hoặc **Kinesis Data Firehose** (chỉ bị giới hạn bởi quota của Firehose; hợp với traffic và nhu cầu log lớn), từ đó đi tiếp tới S3, Redshift, OpenSearch...

**➕ Bổ sung**
- **Hiểu sâu hơn**: Chọn đích log theo nhu cầu: CloudWatch Logs để query nhanh bằng Logs Insights; S3 để lưu lâu và truy vấn bằng Athena; Firehose khi cần đẩy tới Splunk/OpenSearch/Redshift hoặc xử lý thêm. Tên log group/bucket/stream phải bắt đầu bằng `aws-waf-logs-`.
- **Ví dụ**:
```bash
aws wafv2 put-logging-configuration --logging-configuration \
 ResourceArn=arn:aws:wafv2:us-east-1:111122223333:regional/webacl/my-acl/abc,LogDestinationConfigs=arn:aws:logs:us-east-1:111122223333:log-group:aws-waf-logs-myapp
```
- **Tình huống thi**: "Lưu log WAF tối thiểu công sức để phân tích bằng Athena." Đáp án: gửi log vào S3 (hoặc Firehose → S3). Có thể lọc log trước khi lưu bằng *logging filter* để giảm chi phí.

---

### Slide 515 · Solution Architecture – Enhance CloudFront Origin Security with AWS WAF & AWS Secrets Manager
![Slide 515](images/slide-0515.png)

**🎙️ Theo bài giảng**
- Bài toán: CloudFront trước ALB trước EC2; muốn ALB chỉ nhận traffic từ CloudFront, không ai gọi thẳng ALB.
- Cách làm: WAF web ACL ở CloudFront; CloudFront thêm **custom HTTP header** (ví dụ `X-Origin-Verify: <secret>`) vào mọi request; WAF ở ALB có rule chỉ cho request có header và giá trị đúng, còn lại bị từ chối. Người dùng không biết header nên không gọi thẳng ALB được.
- Tăng bảo mật: xoay giá trị header tự động bằng **Secrets Manager** + Lambda; Lambda cập nhật header ở CloudFront và rule lọc ở WAF.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Nếu ALB có DNS công khai, ai cũng có thể gọi thẳng và bỏ qua CloudFront/WAF của bạn. Ý tưởng: dùng một "bí mật chia sẻ" mà chỉ CloudFront biết, đặt trong header. ALB kiểm tra header; không có thì từ chối. Xoay secret định kỳ để giảm rủi ro rò rỉ.
- **Ví dụ** (rule WAF ở ALB: chặn nếu thiếu header đúng) — logic: default action = Block; rule "AllowCloudFront" cho phép khi `x-origin-verify` bằng giá trị secret. Secrets Manager rotation Lambda tạo secret mới và cập nhật cả CloudFront origin custom header lẫn rule WAF.
- **Tình huống thi**: "Chỉ cho request đi qua CloudFront mới tới ALB." Đáp án: custom header + rule WAF/ALB listener rule, hoặc security group dùng managed prefix list của CloudFront. Chặn bằng IP của người dùng không dùng được vì IP người dùng không cố định.
- **Mẹo**: Sơ đồ này kết hợp WAF + CloudFront + Secrets Manager, đề thi hay trộn nhiều dịch vụ như thế.

---

## Bài: [SAA] AWS Firewall Manager - Overview

### Slide 516 · AWS Firewall Manager
![Slide 516](images/slide-0516.png)

**🎙️ Theo bài giảng**
- Quản lý firewall rule ở mọi account của một AWS Organization tại một chỗ. **Security policy** là tập rule bảo mật chung, có thể là:
  - Rule **WAF** (ALB, API Gateway, CloudFront).
  - **Shield Advanced** (ALB, CLB, NLB, Elastic IP, CloudFront).
  - Chuẩn hóa **security group** cho EC2, ALB và ENI trong VPC.
  - **AWS Network Firewall** (cấp VPC).
  - **Route 53 Resolver DNS Firewall**.
- Policy tạo ở cấp **region**, rồi áp cho mọi account trong organization. Resource mới tạo (ví dụ ALB mới) tự được áp rule, rất hợp cho compliance, kể cả account tương lai.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Firewall Manager (FMS) không tự là firewall. Nó là "bộ điều phối chính sách" áp WAF, Shield Advanced, security group, Network Firewall, DNS Firewall cho nhiều account. Yêu cầu: dùng Organizations (all features), một **Firewall Manager administrator account**, và bật **AWS Config** ở các account.
- **Ví dụ**: Security team tạo WAF policy "mọi ALB phải có web ACL chứa rule SQLi" với scope là toàn bộ organization. Account mới launch ALB, FMS tự gắn web ACL.
- **Tình huống thi**: "Bảo đảm mọi ALB ở mọi account (kể cả tương lai) có WAF rule chung." Đáp án: Firewall Manager WAF policy. Tạo web ACL thủ công từng account không đảm bảo cho tài nguyên mới.
- **Bẫy**: Firewall Manager cần Config bật; thiếu Config thì policy không đánh giá được.

---

### Slide 517 · WAF vs. Firewall Manager vs. Shield
![Slide 517](images/slide-0517.png)

**🎙️ Theo bài giảng**
- WAF, Shield và Firewall Manager dùng cùng nhau để bảo vệ toàn diện. Định nghĩa Web ACL ở WAF; bảo vệ từng resource thì chỉ cần WAF.
- Muốn dùng WAF qua nhiều account, tăng tốc cấu hình WAF và tự bảo vệ resource mới thì quản lý rule WAF trong Firewall Manager.
- **Shield Advanced** chống DDoS, thêm tính năng so với WAF: hỗ trợ riêng từ Shield Response Team (SRT), báo cáo nâng cao, tự tạo WAF rule. Hay bị DDoS thì nên mua. Firewall Manager cũng giúp deploy Shield Advanced cho mọi account.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Ba dịch vụ có ba vai trò: WAF = bộ lọc L7; Shield = chống DDoS; Firewall Manager = quản trị tập trung. Shield Standard miễn phí và tự bật; Shield Advanced trả phí, gồm SRT, bảo vệ chi phí do DDoS gây ra (cost protection), và phản ứng tự động.
- **Tình huống thi**: "Cần chống DDoS với hỗ trợ 24/7 từ chuyên gia." Đáp án: Shield Advanced. "Quản lý WAF cho 50 account" → Firewall Manager. "Chặn SQLi" → WAF.
- **So sánh**:

| | Phạm vi | Chi phí |
|---|---|---|
| WAF | L7 filter | Theo web ACL + rule + request |
| Shield Standard | DDoS cơ bản | Miễn phí |
| Shield Advanced | DDoS nâng cao + SRT | Phí tháng + dữ liệu |
| Firewall Manager | Quản lý policy nhiều account | Theo policy mỗi region |

---

## Bài: AWS Firewall Manager - Policies

### Slide 518 · AWS Firewall Manager – Security Policies (WAF, Shield Advanced)
![Slide 518](images/slide-0518.png)

**🎙️ Theo bài giảng**
- **WAF policy**: bắt buộc áp Web ACL cho mọi ALB ở mọi account. Hai lựa chọn: không auto remediate (chỉ tạo Web ACL ở mỗi account mà không gắn vào resource, để xác định resource không tuân thủ), hoặc **auto remediate** (tự gắn Web ACL vào resource hiện có).
- **Shield Advanced policy**: bật Shield Advanced ở mọi account của organization; cũng có lựa chọn chỉ xem compliance (đánh giá tác động) hoặc auto remediate.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Mỗi policy có *scope* (account, OU, resource type, tag) và chế độ remediation. Bắt đầu với chế độ không auto-remediate để xem tác động (resource nào không tuân thủ), sau đó mới bật auto remediate để tránh làm hỏng workload.
- **Ví dụ**: WAF policy "Account A, B, C: mọi ALB gắn web ACL `corp-baseline`", auto remediate bật. ALB mới ở account C tự được gắn web ACL.
- **Tình huống thi**: "Muốn đánh giá trước xem bao nhiêu ALB chưa có WAF mà không thay đổi gì." Đáp án: policy không bật auto remediation, xem compliance. Cách này an toàn hơn bật ngay.
- **Lưu ý**: Bạn có thể loại trừ resource theo tag, nên đừng quên gắn tag cho resource ngoại lệ.

---

### Slide 519 · AWS Firewall Manager – Security Policies (Security Groups)
![Slide 519](images/slide-0519.png)

**🎙️ Theo bài giảng**
- **Common security groups**: áp security group chung cho mọi EC2 ở mọi account.
- **Auditing**: kiểm tra và quản lý rule của security group ở mọi account.
- **Usage audit**: tìm security group không dùng hoặc dư thừa và tùy chọn dọn dẹp (xóa).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Ba loại policy security group: (1) *common* — tạo security group chuẩn, gắn cho resource trong scope; (2) *content audit* — kiểm tra rule có vi phạm chuẩn không (ví dụ cấm `0.0.0.0/0` port 22), có thể tự sửa; (3) *usage audit* — tìm security group không dùng hoặc trùng lặp để dọn.
- **Ví dụ**: Policy audit: "Không cho phép security group có rule SSH từ 0.0.0.0/0". FMS tìm security group vi phạm ở mọi account và (nếu bật auto remediation) gỡ rule đó.
- **Tình huống thi**: "Tự động phát hiện và gỡ security group mở SSH ra Internet ở mọi account." Đáp án: Firewall Manager security group audit policy. (Config + remediation cũng làm được ở từng account, nhưng đề nhấn mạnh quản trị tập trung → FMS.)

---

### Slide 520 · AWS Firewall Manager – Security Policies (Network Firewall, DNS Firewall)
![Slide 520](images/slide-0520.png)

**🎙️ Theo bài giảng**
- **Network Firewall policy**: quản lý tập trung firewall ở mọi account. **Distributed**: firewall endpoint ở từng VPC. **Centralized**: firewall endpoint trong một VPC trung tâm. Có thể import firewall hiện có bằng Resource Sets.
- **Route 53 Resolver DNS Firewall policy**: quản lý việc liên kết rule group của DNS Firewall với các VPC ở mọi account.

**➕ Bổ sung**
- **Hiểu sâu hơn**: AWS Network Firewall lọc traffic ở cấp VPC (stateful/stateless, domain filtering, IPS). FMS giúp triển khai nó nhất quán. *Distributed*: mỗi VPC có firewall endpoint riêng. *Centralized*: traffic đi qua VPC inspection trung tâm (thường kèm Transit Gateway), ít endpoint hơn nhưng cần định tuyến.
- **Ví dụ**: Công ty có 30 VPC: dùng centralized, một inspection VPC có firewall; mọi VPC gửi traffic ra Internet qua Transit Gateway tới đó. Rule domain `*.malicious.example` bị chặn tập trung.
- **Tình huống thi**: "Áp cùng DNS Firewall rule group cho VPC ở nhiều account." Đáp án: FMS Route 53 Resolver DNS Firewall policy, thay vì tự liên kết rule group từng VPC.
- **So sánh**: Network Firewall (lọc traffic VPC, L3-L7) ≠ WAF (HTTP L7 cho ALB/CloudFront/API) ≠ DNS Firewall (lọc truy vấn DNS).

---

## Bài: [SAA/SOA] Amazon GuardDuty - Overview

### Slide 521 · Amazon GuardDuty
![Slide 521](images/slide-0521.png)

**🎙️ Theo bài giảng**
- Phát hiện mối đe dọa thông minh cho AWS account: dùng machine learning, phát hiện bất thường (anomaly detection) và dữ liệu bên thứ ba. Bật một click, dùng thử 30 ngày, không cài phần mềm.
- Dữ liệu đầu vào:
  - **CloudTrail event logs**: API call bất thường, deployment trái phép; gồm management events (ví dụ create VPC subnet, create trail) và S3 data events (get/list/delete object).
  - **VPC Flow Logs**: traffic nội bộ bất thường, IP lạ.
  - **DNS logs**: EC2 bị xâm nhập gửi dữ liệu mã hóa trong DNS query.
  - **Tính năng tùy chọn**: EKS audit logs, RDS và Aurora login activity, EBS, Lambda, S3 data events...
- EventBridge rule nhận finding rồi chuyển tới Lambda hoặc SNS.
- Chống tấn công **cryptocurrency** tốt, vì có finding riêng cho loại này (hay ra thi).

**➕ Bổ sung**
- **Hiểu sâu hơn**: GuardDuty đọc *bản sao* của log (CloudTrail, VPC Flow Logs, DNS query log) từ phía AWS, nên bạn không cần bật các log đó và không ảnh hưởng hiệu năng. Nó so hành vi với baseline và danh sách threat intelligence rồi sinh **finding**. Đây là dịch vụ *detective*, không chặn traffic.
- **Ví dụ**: EC2 trong VPC bất ngờ gửi hàng nghìn DNS query tới domain khai thác tiền ảo → finding `CryptoCurrency:EC2/BitcoinTool.B!DNS`. EventBridge → Lambda cô lập instance (đổi security group).
- **Tình huống thi**: "Phát hiện EC2 bị dùng đào tiền ảo hoặc IAM credential bị dùng từ IP lạ, không cài agent." Đáp án: GuardDuty. Inspector tìm lỗ hổng phần mềm, không phát hiện hành vi đang diễn ra. Macie tìm dữ liệu nhạy cảm trong S3.
- **So sánh**:

| Dịch vụ | Làm gì |
|---|---|
| GuardDuty | Phát hiện mối đe dọa/hành vi bất thường |
| Inspector | Quét lỗ hổng, network reachability |
| Detective | Điều tra root cause |
| Macie | Tìm dữ liệu nhạy cảm (PII) ở S3 |
| Security Hub | Gom finding từ nhiều dịch vụ |

---

### Slide 522 · Amazon GuardDuty (kiến trúc)
![Slide 522](images/slide-0522.png)

**🎙️ Theo bài giảng**
- Luôn có VPC Flow Logs, CloudTrail logs và DNS logs làm đầu vào; thêm các tính năng tùy chọn (S3 logs, EBS volumes, Lambda network activity, RDS/Aurora login, EKS audit logs và runtime monitoring...). Từ đó GuardDuty sinh finding, tạo event trong EventBridge, rồi rule kích hoạt Lambda hoặc SNS.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Điểm quan trọng là GuardDuty tự đọc log, bạn không cần cấu hình VPC Flow Logs hay CloudTrail để GuardDuty hoạt động. Finding được đẩy tới EventBridge (cũng tới Security Hub nếu bật), từ đó tự động hóa phản ứng.
- **Ví dụ** (pattern bắt finding mức High):
```json
{ "source": ["aws.guardduty"],
  "detail-type": ["GuardDuty Finding"],
  "detail": { "severity": [{ "numeric": [">=", 7] }] } }
```
- **Tình huống thi**: "Tự động chạy Lambda khi GuardDuty phát hiện finding nghiêm trọng." Đáp án: EventBridge rule (source `aws.guardduty`) → Lambda. Không cần CloudWatch Logs hay polling API.

---

## Bài: Amazon GuardDuty - Advanced

### Slide 523 · Amazon GuardDuty – Multi-Account Strategy
![Slide 523](images/slide-0523.png)

**🎙️ Theo bài giảng**
- Quản lý nhiều account qua một **administrator account**, dùng Organizations hoặc gửi invite qua GuardDuty. Admin thêm/xóa member account, quản lý GuardDuty trong các member account, quản lý finding, suppression rule, trusted IP list và threat list.
- Trong organization, administrator của GuardDuty không nhất thiết là administrator của organization: có thể chỉ định một member account làm **delegated administrator**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Mô hình admin/member: GuardDuty ở member account gửi finding về admin. Với Organizations, dùng **delegated administrator** để tránh dùng management account làm việc bảo mật, và có thể **tự động bật cho account mới** (auto-enable). Member account không tự tắt được khi dùng Organizations.
- **Ví dụ**:
```bash
# Từ management account: chỉ định delegated admin
aws guardduty enable-organization-admin-account --admin-account-id 111122223333
# Từ delegated admin: bật tự động cho account mới
aws guardduty update-organization-configuration --detector-id $DET --auto-enable-organization-members NEW
```
- **Tình huống thi**: "Security team ở account riêng muốn xem finding của toàn organization." Đáp án: delegated administrator của GuardDuty. GuardDuty hoạt động theo **region**, nên cần bật ở mỗi region.

---

### Slide 524 · Amazon GuardDuty – Multi-Account Strategy (sơ đồ)
![Slide 524](images/slide-0524.png)

**🎙️ Theo bài giảng**
- Sơ đồ: một delegated administrator account quản lý GuardDuty ở các member account thuộc các OU prod và dev.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Sơ đồ nhấn mạnh finding của mọi member account hội tụ về một account duy nhất. Security team chỉ cần theo dõi một nơi, không đăng nhập từng account.
- **Mẹo thi**: Cụm "central security account", "delegated administrator" thì nghĩ GuardDuty/Security Hub/Config aggregator đều có mô hình tương tự.

---

### Slide 525 · Amazon GuardDuty – Findings Automated Response
![Slide 525](images/slide-0525.png)

**🎙️ Theo bài giảng**
- Finding là vấn đề bảo mật tiềm ẩn hoặc sự kiện độc hại trong account. Tự động hóa phản ứng qua **EventBridge**: gửi cảnh báo tới SNS (email), Lambda, SQS, HTTP endpoint (Slack...).
- Khi dùng administrator/delegated administrator, event được publish ở cả account admin lẫn member account gốc.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Phản ứng tự động chia hai lớp: *thông báo* (SNS, chat) và *khắc phục* (Lambda, Step Functions, SSM Automation). Với việc nhạy cảm (cô lập EC2), nên lưu snapshot để điều tra trước khi dừng.
- **Ví dụ** (Lambda cô lập instance bằng security group rỗng):
```python
def handler(event, ctx):
    iid = event["detail"]["resource"]["instanceDetails"]["instanceId"]
    ec2.modify_instance_attribute(InstanceId=iid, Groups=[QUARANTINE_SG])
```
- **Tình huống thi**: "Khi GuardDuty phát hiện EC2 bị xâm nhập, tự động cô lập." Đáp án: EventBridge → Lambda/SSM đổi security group. Không dùng CloudWatch alarm vì finding không phải metric.
- **Lưu ý**: Dùng admin account thì event có ở cả admin lẫn member; tránh xử lý trùng.

---

### Slide 526 · Amazon GuardDuty – Findings
![Slide 526](images/slide-0526.png)

**🎙️ Theo bài giảng**
- GuardDuty tự kéo các luồng dữ liệu độc lập từ CloudTrail (management và data events), VPC Flow Logs, EKS logs. Không cần tự bật các nguồn này; bật GuardDuty không có nghĩa là các log này được bật cho bạn.
- Mỗi finding có severity từ 0,1 tới 8+ (High, Medium, Low).
- Quy ước đặt tên (không cần thuộc): `ThreatPurpose:ResourceTypeAffected/ThreatFamilyName.DetectionMechanism!Artifact`: mục đích chính của mối đe dọa (Backdoor, CryptoCurrency), resource bị nhắm (EC2, S3), họ mối đe dọa (NetworkPortUnusual), cách phát hiện (Tcp, Udp), artifact liên quan (DNS).
- Có thể **generate sample findings** để kiểm tra automation.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Severity: High (7.0-8.9), Medium (4.0-6.9), Low (1.0-3.9). Bạn có thể dùng **suppression rule** để ẩn finding đã biết là vô hại (ví dụ máy quét lỗ hổng nội bộ), và **trusted IP list** để không sinh finding cho IP tin cậy.
- **Ví dụ**: Tên `UnauthorizedAccess:EC2/SSHBruteForce` đọc là: mục đích = truy cập trái phép, resource = EC2, cơ chế = SSH brute force.
- **Tình huống thi**: "Kiểm tra pipeline tự động phản ứng mà không cần sự cố thật." Đáp án: **generate sample findings** (`aws guardduty create-sample-findings`).
- **Bẫy**: Bật GuardDuty không có nghĩa là bạn phải bật VPC Flow Logs/CloudTrail riêng; nhưng muốn tự lưu/phân tích log thì vẫn phải bật các log đó.

---

### Slide 527 · Amazon GuardDuty – Findings Types
![Slide 527](images/slide-0527.png)

**🎙️ Theo bài giảng**
- EC2: `UnauthorizedAccess:EC2/SSHBruteForce` (brute force port 22), `CryptoCurrency:EC2/BitcoinTool.B!DNS`.
- IAM: `Stealth:IAMUser/CloudTrailLoggingDisabled` (tắt CloudTrail), `Policy:IAMUser/RootCredentialUsage` (dùng root credential).
- Kubernetes: `CredentialAccess:Kubernetes/MaliciousIPCaller`.
- Malware protection: `Execution:EC2/SuspiciousFile`, `Execution:ECS/SuspiciousFile`.
- RDS: `CredentialAccess:RDS/AnomalousBehavior.SuccessfulLogin` (đăng nhập bất thường).
- S3: `Policy:S3/AccountBlockPublicAccessDisabled` (bucket thành public), `PenTest:S3/KaliLinux` (penetration testing).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Đề hay cho tên finding và hỏi nguyên nhân/hành động. Mẹo đọc nhanh: phần trước dấu `:` là mục đích (Backdoor, Trojan, Recon, UnauthorizedAccess, Stealth, Policy, CryptoCurrency), sau `/` là resource.
- **Bảng tra nhanh**:

| Finding | Ý nghĩa | Hành động |
|---|---|---|
| `UnauthorizedAccess:EC2/SSHBruteForce` | Ai đó dò mật khẩu SSH | Siết security group/NACL, dùng SSM Session Manager |
| `Stealth:IAMUser/CloudTrailLoggingDisabled` | CloudTrail bị tắt | Bật lại, điều tra IAM user, SCP chặn tắt |
| `Policy:IAMUser/RootCredentialUsage` | Dùng root | Dừng dùng root, bật MFA |
| `Policy:S3/AccountBlockPublicAccessDisabled` | Tắt block public access | Bật lại, kiểm tra bucket |
| `CryptoCurrency:EC2/BitcoinTool.B!DNS` | EC2 gọi domain đào coin | Cô lập instance |

- **Tình huống thi**: "Nhận finding `CloudTrailLoggingDisabled`, ngăn tái diễn." Đáp án: SCP deny `cloudtrail:StopLogging`/`DeleteTrail` + tự động bật lại CloudTrail.

---

### Slide 528 · Amazon GuardDuty – Architectures (SSH brute force)
![Slide 528](images/slide-0528.png)

**🎙️ Theo bài giảng**
- GuardDuty phân tích VPC Flow Logs (do GuardDuty tự quản lý) và thấy finding `UnauthorizedAccess:EC2/SSHBruteForce` trên EC2. EventBridge tạo event, nối với SNS để báo security operator qua email, và Lambda.
- Lambda có thể sửa **Web ACL của WAF** để chặn request đáng ngờ (khi có load balancer/WAF), hoặc cập nhật **NACL** để chặn IP độc hại với EC2.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Kiến trúc điển hình: phát hiện → thông báo → khắc phục. Có hai điểm chặn: tầng ứng dụng (WAF web ACL) và tầng mạng (NACL deny). NACL có rule số thứ tự, rule deny cần số nhỏ hơn rule allow để có hiệu lực.
- **Ví dụ** (Lambda thêm deny rule cho IP tấn công):
```python
ec2.create_network_acl_entry(NetworkAclId=ACL, RuleNumber=50, Protocol="6",
    RuleAction="deny", Egress=False, CidrBlock=f"{ip}/32",
    PortRange={"From":22,"To":22})
```
- **Tình huống thi**: "Tự động chặn IP đang brute force SSH." Đáp án: GuardDuty → EventBridge → Lambda cập nhật NACL (hoặc WAF nếu là HTTP). Security group không có rule deny nên không dùng được để *chặn* một IP.

---

### Slide 529 · Amazon GuardDuty – Architectures (Network Firewall)
![Slide 529](images/slide-0529.png)

**🎙️ Theo bài giảng**
- Có firewall subnet với **AWS Network Firewall**. Finding `Backdoor:EC2/C&CActivity.B` phát hiện EC2 có backdoor, EventBridge kích hoạt **Step Functions** gồm nhiều Lambda: (1) `CheckIPInDB` kiểm tra IP kẻ tấn công có trong DB IP độc hại chưa; (2) nếu chưa thì `BlockTraffic`, gọi API Network Firewall thêm IP vào rule group của firewall policy gắn với firewall endpoint.
- Kết quả: traffic của EC2 đi qua firewall subnet, không kết nối được tới host đáng ngờ. Kết quả báo vào SNS topic thành công hoặc thất bại (cần can thiệp thủ công).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Step Functions phù hợp khi cần quy trình nhiều bước có điều kiện (kiểm tra → quyết định → hành động → thông báo kết quả), có retry và xử lý lỗi, thay vì nhồi vào một Lambda.
- **Ví dụ**: Chuỗi: `CheckIPInDB` (DynamoDB) → Choice (đã chặn chưa?) → `BlockTraffic` (Network Firewall rule group) → `NotifySuccess`/`NotifyFailure` (SNS).
- **Tình huống thi**: "Phản ứng phức tạp nhiều bước khi phát hiện backdoor, có theo dõi thất bại." Đáp án: EventBridge → Step Functions. Một Lambda đơn khó quản lý trạng thái và retry.
- **Lưu ý**: Finding `Backdoor:EC2/C&CActivity.B` nghĩa là EC2 đang kết nối tới máy chủ điều khiển (C&C) của botnet.

---

### Slide 530 · Amazon GuardDuty – Trusted and Threat IP Lists
![Slide 530](images/slide-0530.png)

**🎙️ Theo bài giảng**
- Chỉ áp dụng cho **public IP**.
- **Trusted IP list**: IP/CIDR tin cậy; GuardDuty không sinh finding cho chúng (ví dụ cho developer test trên EC2 mà không phát sinh finding).
- **Threat IP list**: IP/CIDR độc hại đã biết; GuardDuty sinh finding dựa trên danh sách này. Lấy từ nhà cung cấp threat intelligence bên thứ ba hoặc tự tạo.
- Trong thiết lập multi-account, chỉ GuardDuty administrator quản lý các list này.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Hai danh sách có tác dụng ngược nhau. Trusted IP *giảm* finding (bỏ qua IP an toàn). Threat IP *thêm* finding (cảnh báo khi có kết nối tới IP xấu). Danh sách lưu ở S3 dưới dạng text (mỗi dòng một IP/CIDR) và đăng ký vào GuardDuty.
- **Ví dụ**: Dải IP công ty bạn chạy pentest → thêm vào trusted list để khỏi nhận finding giả. Feed từ nhà cung cấp threat intel → thêm vào threat list.
- **Tình huống thi**: "Pentest hợp pháp liên tục sinh finding, muốn loại bỏ." Đáp án: trusted IP list (hoặc suppression rule). "Cảnh báo khi kết nối tới IP độc hại do đối tác cung cấp" → threat IP list.
- **Lưu ý**: Chỉ hỗ trợ public IP và quản lý ở admin account trong multi-account.

---

## Bài: Amazon GuardDuty - CloudFormation Integration

### Slide 531 · Amazon GuardDuty – CloudFormation
![Slide 531](images/slide-0531.png)

**🎙️ Theo bài giảng**
- Bật GuardDuty được bằng CloudFormation template, nhưng nếu GuardDuty đã bật ở account đích thì deploy stack **thất bại**.
- Giải pháp (là câu hỏi thi): dùng **CloudFormation custom resource** (Lambda) chỉ bật GuardDuty nếu chưa bật. Sau đó deploy stack này cho cả organization bằng **StackSet**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Mỗi account/region chỉ có **một detector** GuardDuty. Resource `AWS::GuardDuty::Detector` cố tạo detector thứ hai sẽ lỗi, làm cả stack rollback. Custom resource (Lambda) kiểm tra bằng `list-detectors`; nếu chưa có thì `create-detector`, đã có thì bỏ qua.
- **Ví dụ** (đoạn logic Lambda):
```python
ids = gd.list_detectors()["DetectorIds"]
if not ids:
    gd.create_detector(Enable=True)
cfnresponse.send(event, context, cfnresponse.SUCCESS, {})
```
- **Tình huống thi**: "Deploy GuardDuty tới mọi account bằng CloudFormation, một số account đã bật sẵn, stack không được fail." Đáp án: StackSet + custom resource idempotent. Dùng `AWS::GuardDuty::Detector` trực tiếp hoặc `DependsOn` không giải quyết.
- **Mẹo**: Cách chuẩn hơn hiện nay là bật qua Organizations auto-enable; nhưng đề thi vẫn hỏi mẫu custom resource.

---

## Bài: Amazon Detective

### Slide 532 · Amazon Detective
![Slide 532](images/slide-0532.png)

**🎙️ Theo bài giảng**
- GuardDuty, Macie, Security Hub chỉ nhận diện vấn đề (finding). Tìm **root cause** cần phân tích sâu, gom dữ liệu từ nhiều nơi nên phức tạp và lâu, trong khi bảo mật cần xác định nhanh.
- **Amazon Detective** phân tích, điều tra và xác định nhanh root cause của sự cố bảo mật hoặc hoạt động đáng ngờ, dùng machine learning và graph.
- Tự thu thập và xử lý event từ VPC Flow Logs, CloudTrail và GuardDuty để tạo cái nhìn thống nhất, kèm trực quan hóa chi tiết và ngữ cảnh.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Detective xây **behavior graph** theo thời gian từ CloudTrail, VPC Flow Logs, GuardDuty findings. Từ một finding bạn "pivot" sang entity (IP, user, role, EC2) để xem hoạt động trước/sau, so với baseline. Cần GuardDuty bật ít nhất 48 giờ trước khi bật Detective (theo tài liệu AWS).
- **Ví dụ**: GuardDuty cảnh báo IAM role bị dùng từ IP lạ. Mở Detective từ finding, xem role đó đã gọi API nào, từ những IP nào, trong bao lâu, tài nguyên nào bị đụng tới.
- **Tình huống thi**: "Điều tra *nguyên nhân gốc* và phạm vi ảnh hưởng của finding." Đáp án: Amazon Detective. GuardDuty chỉ *phát hiện*; CloudTrail cho log thô nhưng khó tổng hợp.
- **So sánh**: GuardDuty = phát hiện, Detective = điều tra, Security Hub = tổng hợp/chuẩn compliance, Macie = dữ liệu nhạy cảm.

---

## Bài: [SAA/SOA] Amazon Inspector - Overview

### Slide 533 · Amazon Inspector
![Slide 533](images/slide-0533.png)

**🎙️ Theo bài giảng**
- Chạy đánh giá bảo mật tự động cho:
  - **EC2 instance**: dùng **SSM agent**, phân tích khả năng truy cập mạng ngoài ý muốn và lỗ hổng đã biết của OS đang chạy, liên tục. Không có agent thì quét agentless các EBS snapshot.
  - **Container image** push lên **ECR**: phân tích lỗ hổng ngay khi push.
  - **Lambda function**: phân tích lỗ hổng trong code và package dependency khi deploy.
- Kết quả báo vào **AWS Security Hub** và gửi event tới **EventBridge** để xem tập trung và tự động hóa.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Inspector v2 bật một lần, quét liên tục và tự động quét lại khi có thay đổi: EC2 mới, image mới push lên ECR, Lambda mới deploy, hoặc CVE mới công bố. Với container, ECR lưu image, Inspector quét ngay khi push và quét lại liên tục nếu bật continuous scan.
- **Ví dụ** (pattern bắt finding mức Critical để gửi SNS):
```json
{ "source": ["aws.inspector2"],
  "detail-type": ["Inspector2 Finding"],
  "detail": { "severity": ["CRITICAL"], "status": ["ACTIVE"] } }
```
- **Tình huống thi**: "Quét lỗ hổng CVE trên image trong ECR mỗi khi push." Đáp án: Inspector (ECR scanning). "Phát hiện hành vi tấn công" → GuardDuty, không phải Inspector.
- **Bẫy**: Inspector không quét S3, RDS hay ứng dụng ở on-premises (trừ khi dùng cách riêng); phạm vi chính là EC2, ECR, Lambda.

---

### Slide 534 · What does Amazon Inspector evaluate?
![Slide 534](images/slide-0534.png)

**🎙️ Theo bài giảng**
- Chỉ dành cho EC2 instance đang chạy, container image trên ECR và Lambda function.
- Quét liên tục khi cần: kiểm tra lỗ hổng package bằng cơ sở dữ liệu **CVE** (EC2, ECR, Lambda) và **network reachability** (EC2). Khi CVE database cập nhật, Inspector tự chạy lại. Mỗi lỗ hổng có **risk score** để ưu tiên xử lý.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Hai loại phát hiện: *package vulnerability* (CVE trong phần mềm đã cài) và *network reachability* (cổng nào của EC2 có thể truy cập từ Internet, qua security group/NACL/route/IGW). **Inspector risk score** kết hợp CVSS với yếu tố môi trường (ví dụ instance có public không) để xếp ưu tiên.
- **Ví dụ**: Hai EC2 cùng dính CVE như nhau; một cái public, một cái private. Cái public có risk score cao hơn nên cần vá trước.
- **Tình huống thi**: "Xác định instance nào có cổng mở ra Internet ngoài ý muốn." Đáp án: Inspector network reachability. VPC Flow Logs cho thấy traffic đã xảy ra, không phân tích khả năng truy cập.

---

## Bài: Amazon Inspector - EC2 Setup

### Slide 535 · Amazon Inspector – Systems Manager
![Slide 535](images/slide-0535.png)

**🎙️ Theo bài giảng**
- Inspector dùng Systems Manager ở phía sau, nên EC2 cần: **SSM Agent** chạy; là SSM managed instance (IAM role có quyền SSM hoặc bật **Default Host Management Configuration**); kết nối được tới SSM endpoint (outbound 443; public hoặc PrivateLink).
- Khi đó Inspector phân tích kết quả inventory của SSM Agent và đưa khuyến nghị.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Quét EC2 dựa trên inventory của SSM Agent. Nếu instance không phải *managed instance* thì Inspector không thấy được phần mềm cài trên đó. Lỗi hay gặp là "không có IAM instance profile" hoặc "không ra được Internet/VPC endpoint".
- **Ví dụ**: EC2 trong private subnet không có NAT. Cần tạo VPC endpoint `ssm`, `ssmmessages`, `ec2messages` (interface endpoint) để SSM Agent đăng ký được.
```bash
aws ssm describe-instance-information --query "InstanceInformationList[].InstanceId"
```
- **Tình huống thi**: "Inspector không quét EC2." Kiểm tra theo thứ tự: SSM Agent chạy? Instance profile có `AmazonSSMManagedInstanceCore`? Có đường tới endpoint SSM?
- **Lưu ý**: Có thể bật Default Host Management Configuration để SSM tự quản lý instance mà không cần gắn instance profile riêng.

---

## Bài: [SOA] EC2 Instance Migration using AMIs

### Slide 536 · EC2 Instance Migration between AZ
![Slide 536](images/slide-0536.png)

**🎙️ Theo bài giảng**
- Muốn chuyển EC2 sang AZ khác: tạo **AMI** từ instance, rồi launch instance mới từ AMI ở AZ khác (chọn subnet thuộc AZ đích). Instance mới có cùng dữ liệu, file system và ứng dụng. Ví dụ us-east-1a sang us-east-1b.
- Demo: từ AMI chọn Launch, chọn subnet ở AZ khác (ví dụ eu-central-1b thay vì 1c).

**➕ Bổ sung**
- **Hiểu sâu hơn**: EC2 và EBS gắn với một AZ, không "di chuyển" trực tiếp. Cách chuyển: tạo AMI (sinh EBS snapshot), rồi launch từ AMI ở AZ khác. Với EBS riêng thì tạo snapshot và tạo volume ở AZ khác.
- **Ví dụ**:
```bash
aws ec2 create-image --instance-id i-0abc --name web-v1 --no-reboot
aws ec2 run-instances --image-id ami-0new --subnet-id subnet-in-1b --instance-type t3.micro
```
- **Tình huống thi**: "Chuyển EC2 từ us-east-1a sang us-east-1b giữ nguyên dữ liệu." Đáp án: tạo AMI → launch ở subnet thuộc 1b. Không có tính năng "move instance".
- **Lưu ý**: `--no-reboot` có thể làm file system không nhất quán; bình thường tạo AMI sẽ reboot instance. Địa chỉ IP private sẽ khác; Elastic IP gắn lại thủ công.

---

### Slide 537 · Cross-Account AMI Sharing
![Slide 537](images/slide-0537.png)

**🎙️ Theo bài giảng**
- Chia sẻ AMI với account khác **không đổi quyền sở hữu** AMI.
- Chia sẻ được khi volume không mã hóa (có thể cả public), hoặc mã hóa bằng **customer managed key** của bạn. AMI có volume mã hóa thì phải chia sẻ cả key đã mã hóa, nếu không account đích không dùng được.
- Ví dụ không mã hóa: share AMI cho account B, B launch EC2 trực tiếp.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Chia sẻ AMI thực chất cấp quyền *launch* cho account khác. AMI vẫn thuộc account gốc; nếu bạn xóa/hủy chia sẻ, account kia không launch thêm được nữa. AMI dùng *default AWS managed key* mã hóa (aws/ebs) **không** chia sẻ được vì không thể cấp quyền key đó.
- **Ví dụ**:
```bash
aws ec2 modify-image-attribute --image-id ami-0abc \
  --launch-permission "Add=[{UserId=222233334444}]"
```
- **Tình huống thi**: "Chia sẻ AMI mã hóa với account khác." Đáp án: phải mã hóa bằng customer managed KMS key, chia sẻ AMI cộng với quyền key. Dùng key mặc định của AWS không chia sẻ được.

---

### Slide 538 · AMI Sharing with KMS Encryption
![Slide 538](images/slide-0538.png)

**🎙️ Theo bài giảng**
- AMI mã hóa bằng CMK-A: share AMI cho account B và share cả KMS key, cấp quyền cho account đích: `kms:DescribeKey`, `kms:CreateGrant`, `kms:Decrypt`, `kms:GenerateDataKey`, `kms:ReEncrypt`. Nhờ đó B launch được AMI dù mã hóa bằng key của A.
- Trong console: AMI → Actions → Edit AMI permissions. AMI private có thể share cho account ID, organization ARN hoặc OU ARN; AMI không mã hóa có thể public (cẩn thận). Có tùy chọn thêm quyền create volume cho các snapshot liên quan.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Account đích cần hai thứ: quyền launch AMI và quyền dùng KMS key. Quyền key cấp bằng **key policy** (hoặc grant) cho account/role đích. Khi launch, EC2 dùng `kms:CreateGrant` để tạo grant cho phép EBS giải mã volume.
- **Ví dụ** (đoạn key policy):
```json
{ "Sid": "AllowAccountB", "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::222233334444:root" },
  "Action": ["kms:DescribeKey","kms:CreateGrant","kms:Decrypt","kms:GenerateDataKey*","kms:ReEncrypt*"],
  "Resource": "*" }
```
- **Tình huống thi**: "Account B launch AMI mã hóa được chia sẻ nhưng lỗi `KMSKeyNotAccessibleFault`." Nguyên nhân: chưa cấp quyền KMS key cho account B (và IAM của B cũng phải cho phép dùng key).

---

### Slide 539 · Cross-Account AMI Copy
![Slide 539](images/slide-0539.png)

**🎙️ Theo bài giảng**
- Copy AMI được share cho mình thì mình là **chủ sở hữu** bản copy. Chủ AMI nguồn phải cấp quyền đọc **EBS snapshot** nằm sau AMI. Account B gọi API copy image để có bản riêng, có thể mã hóa bằng CMK của mình.
- Nếu snapshot được share là mã hóa thì chủ phải share cả key. Có bản copy riêng thì không phụ thuộc việc share sau này.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Launch từ AMI chia sẻ thì vẫn phụ thuộc AMI gốc. Copy tạo AMI **thuộc về bạn** (và snapshot riêng), không bị ảnh hưởng nếu chủ cũ hủy chia sẻ. Copy cũng là cách đổi key mã hóa hoặc đưa AMI sang region khác.
- **Ví dụ**:
```bash
aws ec2 copy-image --source-image-id ami-0abc --source-region us-east-1 \
  --name web-copy --encrypted --kms-key-id alias/my-key --region ap-northeast-1
```
- **Tình huống thi**: "Cần bản AMI độc lập, mã hóa bằng key của riêng account B, không phụ thuộc account A." Đáp án: copy AMI (chủ sở hữu mới, key mới). Chỉ chia sẻ launch permission thì chưa đủ.

---

### Slide 540 · AMI Copy with KMS Encryption
![Slide 540](images/slide-0540.png)

**🎙️ Theo bài giảng**
- Share EBS snapshot và cấp quyền KMS cho account đích (`kms:DescribeKey`, `kms:CreateGrant`, `kms:Decrypt`). Account đích copy: giải mã bằng CMK-A rồi mã hóa lại bằng CMK-B của mình, ra custom AMI thuộc account B với cơ chế mã hóa riêng. Đây là cross-region/cross-account encrypted AMI copy.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Bên dưới copy là *re-encrypt*: dữ liệu giải mã bằng key nguồn rồi mã hóa lại bằng key đích. Vì vậy account đích cần quyền *dùng key nguồn* (Decrypt) và quyền *dùng key đích* (Encrypt/GenerateDataKey).
- **Ví dụ**: Account A (CMK-A) share snapshot + key permission cho B. B copy sang CMK-B ở region khác → AMI thuộc B, dùng CMK-B, độc lập với A.
- **So sánh**:

| | Share AMI | Copy AMI |
|---|---|---|
| Chủ sở hữu | Account gốc | Account đích |
| Phụ thuộc nguồn | Có | Không |
| Đổi key mã hóa | Không | Có |
| Cần KMS | Key của nguồn | Key nguồn + key đích |

---

## Bài: [CCP/SAA/SOA] AWS Trusted Advisor - Overview

### Slide 541 · Trusted Advisor
![Slide 541](images/slide-0541.png)

**🎙️ Theo bài giảng**
- Không cần cài gì, đánh giá tổng quan ở mức cao cho account: ví dụ có EBS/RDS public snapshot không, có dùng root account không.
- Sáu nhóm: cost optimization, performance, security, fault tolerance, service limits, operational excellence.
- Có core checks (miễn phí) và full set of checks; full set cần **Business hoặc Enterprise Support plan**, kèm truy cập programmatic qua **AWS Support API**.
- Demo console: không có support plan trả phí thì chỉ xem được vài core check ở mục Security (bucket permissions, security group ports, EBS/RDS public snapshot); các nhóm khác bị khóa và có nhắc nâng cấp. Có xem được Service limits (Auto Scaling groups, CloudFormation stacks, DynamoDB capacity...).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Trusted Advisor là bộ kiểm tra *best practice* (không phải audit cấu hình chi tiết như Config). Nó đọc tài nguyên của bạn rồi gợi ý tiết kiệm, tăng bảo mật, v.v. Phần miễn phí có ít check; Business/Enterprise Support mở khóa toàn bộ và API.
- **Ví dụ**: Check "Low Utilization Amazon EC2 Instances" gợi ý dừng/giảm cỡ instance dùng CPU thấp. Check "S3 Bucket Permissions" cảnh báo bucket public.
- **Tình huống thi**: "Muốn gọi API để lấy kết quả Trusted Advisor." Đáp án: cần Business hoặc Enterprise Support (AWS Support API). Developer support không đủ.
- **So sánh**: Trusted Advisor = gợi ý best practice cấp account; Config = lịch sử/compliance chi tiết theo rule bạn đặt; Inspector = lỗ hổng.

---

## Bài: AWS Trusted Advisor - Architectures

### Slide 542 · Trusted Advisor – Monitoring
![Slide 542](images/slide-0542.png)

**🎙️ Theo bài giảng**
- Khi EC2 có mức dùng thấp (low utilization, CPU trung bình 14 ngày rất thấp) thì phát sinh event ở EventBridge, từ đó gửi SNS hoặc kích hoạt Lambda để tự động hóa.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Trusted Advisor đẩy thay đổi trạng thái check lên EventBridge (event source `aws.trustedadvisor`), nên bạn tự động hóa phản ứng được. Để tự động hóa bằng API cần support plan phù hợp.
- **Ví dụ** (pattern rút gọn):
```json
{ "source": ["aws.trustedadvisor"],
  "detail-type": ["Trusted Advisor Check Item Refresh Notification"],
  "detail": { "status": ["ERROR","WARN"] } }
```
- **Tình huống thi**: "Khi Trusted Advisor phát hiện EC2 low utilization, tự động gửi cảnh báo hoặc dừng instance." Đáp án: EventBridge rule → SNS/Lambda. Không cần cron Lambda tự gọi API.

---

### Slide 543 · Trusted Advisor – Service Quotas
![Slide 543](images/slide-0543.png)

**🎙️ Theo bài giảng**
- Trusted Advisor hỗ trợ hơn 50 service quota (không phải tất cả; đầy đủ hơn ở Service Quotas console). Ví dụ giới hạn EC2 On-Demand instances: có thông báo khi đạt 80% hoặc 100% limit (metric `ServiceLimitUsage`), kích hoạt EventBridge để xử lý tiếp.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Service quota là giới hạn mềm theo account/region (ví dụ số EC2 vCPU, số VPC). Chạm giới hạn thì launch thất bại. Cảnh báo sớm ở 80% giúp bạn xin tăng quota trước khi ảnh hưởng.
- **Ví dụ**: Auto Scaling cần thêm instance nhưng đã đủ quota vCPU On-Demand → scale-out lỗi `VcpuLimitExceeded`. Cảnh báo ở 80% cho team thời gian xin tăng.
```bash
aws service-quotas request-service-quota-increase --service-code ec2 \
  --quota-code L-1216C47A --desired-value 512
```
- **Tình huống thi**: "Cảnh báo trước khi chạm giới hạn dịch vụ." Đáp án: Trusted Advisor service limit check + EventBridge/CloudWatch alarm (metric `ServiceLimitUsage`) hoặc Service Quotas với CloudWatch alarm.
- **Lưu ý**: Service Quotas console phủ nhiều dịch vụ hơn Trusted Advisor.

---

## Bài: AWS Secrets Manager

### Slide 544 · AWS Secrets Manager
![Slide 544](images/slide-0544.png)

**🎙️ Theo bài giảng**
- Dịch vụ mới hơn, để lưu secret; khác SSM Parameter Store ở chỗ có thể **ép xoay (rotate) secret mỗi X ngày** và tự sinh secret mới khi xoay (dùng Lambda do bạn định nghĩa).
- Tích hợp sẵn với RDS (MySQL, PostgreSQL, Aurora) và một số database khác: username/password lưu trong Secrets Manager và xoay được. Secret mã hóa bằng **KMS**.
- Thấy secret hoặc tích hợp secret cho RDS/Aurora trong đề thi thì nghĩ tới Secrets Manager.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Secrets Manager giải quyết vấn đề "password cố định mãi mãi". Ứng dụng không giữ password; nó gọi API lấy secret khi cần. Khi rotate, Secrets Manager gọi Lambda: tạo secret mới, đặt vào database, kiểm tra, rồi chuyển nhãn phiên bản (`AWSCURRENT`, `AWSPREVIOUS`). Với RDS, AWS cung cấp sẵn Lambda rotation.
- **Ví dụ**:
```bash
aws secretsmanager get-secret-value --secret-id prod/db --query SecretString --output text
aws secretsmanager rotate-secret --secret-id prod/db --rotation-lambda-arn $ARN \
  --rotation-rules AutomaticallyAfterDays=30
```
- **Tình huống thi**: "Lưu mật khẩu RDS và tự động xoay mỗi 30 ngày với ít công sức nhất." Đáp án: Secrets Manager (rotation tích hợp RDS). Parameter Store *SecureString* lưu được nhưng không có rotation tích hợp.
- **So sánh**:

| | Secrets Manager | Parameter Store |
|---|---|---|
| Rotation tự động | Có | Không (tự làm) |
| Chi phí | Theo secret + API | Standard miễn phí |
| Mã hóa | KMS | KMS (SecureString) |
| Cross-account, replicate region | Có | Hạn chế |
| Tích hợp RDS | Sẵn | Không |

---

### Slide 545 · AWS Secrets Manager – Multi-Region Secrets
![Slide 545](images/slide-0545.png)

**🎙️ Theo bài giảng**
- Replicate secret sang nhiều region; Secrets Manager giữ **read replica** đồng bộ với primary secret. Có thể **promote** replica thành secret độc lập (khi region chính gặp sự cố).
- Use case: ứng dụng multi-region, chiến lược disaster recovery, hoặc RDS database cũng replicate giữa các region thì dùng cùng một secret để truy cập database tương ứng ở mỗi region.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Replica là bản đọc đồng bộ từ primary; khi primary đổi (kể cả rotation), replica cập nhật theo. Khi region chính hỏng, **promote** replica thành secret độc lập để ứng dụng ở DR region tiếp tục hoạt động và ghi.
- **Ví dụ**:
```bash
aws secretsmanager replicate-secret-to-regions --secret-id prod/db \
  --add-replica-regions Region=us-west-2
```
- **Tình huống thi**: "Ứng dụng multi-region cần cùng một credential database, đồng bộ khi xoay." Đáp án: multi-region secrets. Tự copy secret bằng Lambda là phương án tốn công và dễ lệch.
- **Lưu ý**: Replica có thể dùng KMS key riêng ở region đích. Ứng dụng đọc secret từ endpoint của chính region mình.

---

## Bài: AWS Secrets Manager - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Secrets Manager quản lý vòng đời secret: rotate, quản lý, truy xuất; khác Parameter Store ở rotation và tích hợp chặt với database (MySQL, PostgreSQL, Aurora, RDS).
- Giá: 30 ngày dùng thử, sau đó 0,40 USD mỗi secret mỗi tháng và 0,05 USD mỗi 10.000 API call. Muốn ở trong free tier thì tạo xong nên xóa.
- Store a new secret: chọn secret type (RDS, DocumentDB, Redshift, database khác, hoặc "other type of secret" lưu key/value tùy ý, nhập qua UI hoặc JSON plain text). Chọn encryption key (mặc định hoặc KMS key của mình).
- Đặt tên (ví dụ `prod/my-secret`), tùy chọn **resource permission** (resource policy JSON, giống bucket policy, cho phép truy cập cross-account), tùy chọn **replicate** sang region khác (ví dụ us-west-2, ap-southeast-1) với key riêng.
- Bước rotation: bật/tắt tự xoay, chọn lịch xoay và **rotation function** (Lambda thực hiện việc xoay).
- Bước review có sample code để lấy secret trong ứng dụng.
- Với secret kiểu credential cho RDS: nhập username/password rồi chọn database; nhờ tích hợp, nếu bật rotation thì password trong database cũng được cập nhật tự động.

**➕ Bổ sung**
- **Mẹo**: Sau khi thực hành, xóa secret để khỏi tốn phí. Secret bị xóa có thời gian chờ khôi phục (recovery window, mặc định 30 ngày); có thể đặt ngắn hơn.
- **Mẹo thi**: Nhớ hai điểm khác Parameter Store: rotation tự động và tích hợp database/cross-account (resource policy).
- **Mẹo**: Ứng dụng nên cache secret ở phía client (thư viện caching) thay vì gọi API mỗi request để giảm chi phí và độ trễ.
