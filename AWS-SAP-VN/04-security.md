# Phần 04 – Security (Bảo mật)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 102–213, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 19 – CloudTrail](#bài-19--cloudtrail) (slide 102–108)
- [Bài 20 – CloudTrail + EventBridge](#bài-20--cloudtrail--eventbridge) (slide 109–110)
- [Bài 21 – CloudTrail cho SA Pro](#bài-21--cloudtrail-cho-sa-pro) (slide 111–115)
- [Bài 22 – KMS](#bài-22--kms) (slide 116–126)
- [Bài 23 – KMS – Key Policies Deep Dive](#bài-23--kms--key-policies-deep-dive) (slide 127–128)
- [Bài 24 – KMS – Grants](#bài-24--kms--grants) (slide 129–130)
- [Bài 25 – Parameter Store](#bài-25--parameter-store) (slide 131–134)
- [Bài 26 – Secrets Manager](#bài-26--secrets-manager) (slide 135–139)
- [Bài 27 – RDS Security](#bài-27--rds-security) (slide 140)
- [Bài 28 – SSL Encryption, SNI & MITM](#bài-28--ssl-encryption-sni--mitm) (slide 141–145)
- [Bài 29 – AWS Certificate Manager – ACM](#bài-29--aws-certificate-manager--acm) (slide 146–148)
- [Bài 30 – CloudHSM](#bài-30--cloudhsm) (slide 149–153)
- [Bài 31 – Solution Architecture – SSL on ELB](#bài-31--solution-architecture--ssl-on-elb) (slide 154–156)
- [Bài 32 – S3 Security](#bài-32--s3-security) (slide 157–166)
- [Bài 33 – S3 Access Points](#bài-33--s3-access-points) (slide 167–168)
- [Bài 34 – S3 Multi-Region Access Points](#bài-34--s3-multi-region-access-points) (slide 169–171)
- [Bài 35 – S3 Object Lambda](#bài-35--s3-object-lambda) (slide 172)
- [Bài 36 – DDoS and AWS Shield](#bài-36--ddos-and-aws-shield) (slide 173–176)
- [Bài 37 – Shield – Overview](#bài-37--shield--overview) (slide 177–178)
- [Bài 38 – AWS WAF – Web Application Firewall](#bài-38--aws-waf--web-application-firewall) (slide 179–182)
- [Bài 39 – AWS Firewall Manager](#bài-39--aws-firewall-manager) (slide 183)
- [Bài 40 – Firewall Manager – Security Group Policies](#bài-40--firewall-manager--security-group-policies) (slide 184–185)
- [Bài 41 – Blocking an IP Address](#bài-41--blocking-an-ip-address) (slide 186–190)
- [Bài 42 – Amazon Inspector](#bài-42--amazon-inspector) (slide 191–193)
- [Bài 43 – AWS Config](#bài-43--aws-config) (slide 194–197)
- [Bài 44 – AWS Managed Logs](#bài-44--aws-managed-logs) (slide 198)
- [Bài 45 – Amazon GuardDuty](#bài-45--amazon-guardduty) (slide 199–201)
- [Bài 46 – IAM Advanced Policies](#bài-46--iam-advanced-policies) (slide 202–205)
- [Bài 47 – EC2 Instance Connect](#bài-47--ec2-instance-connect) (slide 206)
- [Bài 48 – AWS Security Hub](#bài-48--aws-security-hub) (slide 207–208)
- [Bài 49 – Amazon Macie](#bài-49--amazon-macie) (slide 209)
- [Bài 50 – AWS Artifact](#bài-50--aws-artifact) (slide 210–211)
- [Bài 51 – Amazon Detective](#bài-51--amazon-detective) (slide 212)
- [Bài 52 – Security Lake](#bài-52--security-lake) (slide 213)

---

## Bài 19 – CloudTrail

### Slide 102 · Security
![Slide 102](images/slide-0102.png)

**🎙️ Theo bài giảng**
Slide chương mở đầu, không có lời giảng riêng.

**➕ Bổ sung**
Chương đi qua bốn nhóm: ghi log và kiểm toán (CloudTrail, Config), mã hoá và quản lý bí mật (KMS, CloudHSM, Parameter Store, Secrets Manager, ACM), bảo mật S3, và chống tấn công / phát hiện mối đe doạ (Shield, WAF, Inspector, GuardDuty, Macie…).

---

### Slide 103 · AWS CloudTrail
![Slide 103](images/slide-0103.png)

**🎙️ Theo bài giảng**
- CloudTrail phục vụ governance, compliance và audit cho tài khoản AWS, và **bật sẵn** mặc định.
- Nó giữ lịch sử mọi sự kiện / API call trong tài khoản, dù đến từ Console, SDK, CLI hay một dịch vụ AWS khác.
- Log có thể đẩy sang CloudWatch Logs hoặc S3.
- Một trail áp dụng cho tất cả region hoặc một region; muốn gom lịch sử của mọi region vào một bucket S3 thì dùng trail all-region.
- Tình huống kinh điển: một EC2 instance bị terminate, cần biết ai làm. Câu trả lời là tra CloudTrail trước, vì API call nằm ở đó (ai, làm gì, khi nào).

**➕ Bổ sung**
Mở CloudTrail, lọc theo `TerminateInstances`, bạn thấy IAM user/role gọi, IP nguồn và thời điểm. Event history 90 ngày có sẵn không cần cấu hình.

**Mẹo thi:** Câu hỏi "ai đã xoá / sửa tài nguyên?" → gần như luôn là **CloudTrail**.

**Hiểu sâu hơn**
CloudTrail là "camera giám sát" của tài khoản. Mỗi lần ai đó (người, role, dịch vụ) gọi một API AWS, CloudTrail ghi lại một bản ghi JSON: `eventName`, `userIdentity`, `sourceIPAddress`, `eventTime`, `requestParameters`, `errorCode`. Nó trả lời đúng ba câu: **ai, làm gì, lúc nào**. Nó không cho biết bên trong EC2 hay database diễn ra chuyện gì (đó là việc của log ứng dụng, Database Activity Streams).

**Ví dụ**
Sáng thứ Hai, EC2 production biến mất. Bạn mở CloudTrail > Event history, lọc `EventName = TerminateInstances`, thấy `userIdentity.arn = arn:aws:iam::111122223333:user/dev-an`, IP `203.0.113.7`, 02:14 UTC. Từ đó biết ai làm và kiểm tra có phải credential bị lộ không.

**Tình huống thi**
Công ty phát hiện một security group bị mở port 22 ra `0.0.0.0/0`. Cần tìm *ai* đã sửa. Đáp án: **CloudTrail** (`AuthorizeSecurityGroupIngress`). Sai: AWS Config (cho biết cấu hình đổi thế nào theo thời gian, nhưng người gọi API lấy từ CloudTrail), GuardDuty (phát hiện mối đe doạ, không truy vết thao tác), VPC Flow Logs (chỉ là lưu lượng mạng).

**So sánh**
| Cần biết | Dịch vụ |
|---|---|
| Ai gọi API gì | CloudTrail |
| Cấu hình tài nguyên đổi ra sao, có tuân thủ không | AWS Config |
| Lưu lượng mạng | VPC Flow Logs |
| Hiệu năng, metric | CloudWatch |

---

### Slide 104 · CloudTrail Diagram
![Slide 104](images/slide-0104.png)

**🎙️ Theo bài giảng**
- CloudTrail nằm giữa: hành động từ SDK, CLI, Console, IAM user, IAM role hay dịch vụ khác đều chảy vào đó.
- Bạn vào CloudTrail console để kiểm tra và audit.
- Muốn giữ sự kiện quá 90 ngày thì gửi sang CloudWatch Logs hoặc bucket S3.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mọi đường vào AWS (Console, CLI, SDK, role của dịch vụ khác) đều đi qua API, nên CloudTrail chỉ cần "đứng ở API" là bắt được tất cả. Event history trong console chỉ giữ 90 ngày và chỉ có management events. Muốn lưu lâu hoặc có data events, bạn tạo **trail** để đẩy log ra S3 (và tuỳ chọn CloudWatch Logs).

**Ví dụ**
```
Console/CLI/SDK/Role ──> AWS API ──> CloudTrail ──> Event history (90 ngày)
                                          └──> Trail ──> S3 (lưu lâu) ──> Athena
                                                    └──> CloudWatch Logs ──> metric filter ──> alarm
```
Tạo trail bằng CLI:
```
aws cloudtrail create-trail --name org-audit --s3-bucket-name my-trail-bucket --is-multi-region-trail
aws cloudtrail start-logging --name org-audit
```

**Tình huống thi**
Kiểm toán yêu cầu giữ lịch sử API 7 năm. Đáp án: tạo trail ghi vào S3 + lifecycle sang Glacier. Event history mặc định chỉ 90 ngày nên sai.

**Bẫy**
- "Có sẵn event history" không có nghĩa là đã có trail. Không có trail thì không có data events và không có file log trong S3.

---

### Slide 105 · CloudTrail Events
![Slide 105](images/slide-0105.png)

**🎙️ Theo bài giảng**
- **Management events**: các thao tác lên tài nguyên trong tài khoản, ví dụ IAM `AttachRolePolicy`, EC2 `CreateSubnet`, CloudTrail `CreateTrail`. Ghi mặc định. Có thể tách Read (không đổi gì) với Write (có thể thay đổi tài nguyên).
- **Data events**: không ghi mặc định vì khối lượng lớn. Bật theo từng dịch vụ, chọn Read và/hoặc Write.
  - S3: mức object (`GetObject`, `PutObject`, `DeleteObject`).
  - Lambda: mỗi lần `Invoke`.
  - DynamoDB: mức item (`GetItem`, `PutItem`, `DeleteItem`).
  - Bedrock: agents, knowledge bases, guardrails.
- **Insights events**: loại thứ ba, giải thích ở slide 107.

**➕ Bổ sung**
"Tạo bucket" là management event, "tải một file lên bucket" là data event.

**Mẹo thi:** Cần biết ai đọc / xoá **object** trong S3 → phải bật **S3 data events**.

**Hiểu sâu hơn**
Ba loại event có chi phí và khối lượng rất khác nhau. Management events là "thao tác điều khiển" (tạo, sửa, xoá tài nguyên), ít và quan trọng nên ghi mặc định. Data events là "thao tác trên dữ liệu" (đọc/ghi từng object, từng item, mỗi lần invoke) rất nhiều nên tắt mặc định và tính tiền theo số event. Insights là phân tích bất thường dựa trên các event đó.

**Ví dụ**
Bật data events cho một bucket bằng advanced event selector:
```
aws cloudtrail put-event-selectors --trail-name org-audit --advanced-event-selectors '[
 {"Name":"S3 object ops","FieldSelectors":[
  {"Field":"eventCategory","Equals":["Data"]},
  {"Field":"resources.type","Equals":["AWS::S3::Object"]},
  {"Field":"resources.ARN","StartsWith":["arn:aws:s3:::secret-bucket/"]}]}]'
```
Chỉ bucket `secret-bucket` được ghi, tránh tốn tiền cho bucket khác.

**Tình huống thi**
Một file nhạy cảm trong S3 bị xoá. Trail hiện tại không cho biết ai xoá. Vì sao? Vì `DeleteObject` là **data event**, chưa bật. Sửa: bật S3 data events (Write) cho bucket đó. Từ đây mới điều tra được cho lần sau (không xem lại quá khứ).

**So sánh**
| Event | Ví dụ | Mặc định |
|---|---|---|
| Management | `CreateBucket`, `RunInstances`, `AttachRolePolicy` | Bật |
| Data | `GetObject`, `PutItem`, `Invoke` | Tắt |
| Insights | tăng đột biến `RunInstances` | Tắt, tính phí |

---

### Slide 106 · CloudTrail Data Events – Bedrock Example
![Slide 106](images/slide-0106.png)

**🎙️ Theo bài giảng**
- Ứng dụng gọi Amazon Bedrock. Management events: API `InvokeModel` và `Converse`.
- Data events: agents, knowledge bases, guardrails; lọc bằng advanced event selectors.
- Prompt và response **không** nằm trong CloudTrail (chỉ có metadata). Muốn nội dung đầy đủ thì bật **Model invocation logging** và gửi tới CloudWatch Logs hoặc S3.

**➕ Bổ sung**
Cần lưu nội dung prompt/response để kiểm toán → Bedrock Model Invocation Logging, không phải CloudTrail.

**Hiểu sâu hơn**
CloudTrail chỉ ghi "ai gọi `InvokeModel`, model nào, lúc nào", không ghi nội dung prompt hay câu trả lời (có thể chứa dữ liệu nhạy cảm, và rất lớn). Nếu cần nội dung để kiểm toán hay phát hiện lạm dụng, bạn bật **Bedrock model invocation logging**, nó đẩy input/output vào CloudWatch Logs hoặc S3 (mã hoá bằng KMS được).

**Ví dụ**
Một chatbot y tế dùng Bedrock. Bộ phận compliance muốn kiểm tra không có PII lọt vào prompt. CloudTrail chỉ cho thấy "role chatbot gọi InvokeModel 10.000 lần". Bật model invocation logging vào S3 `bedrock-logs/`, rồi dùng Macie hoặc Athena rà soát nội dung.

**Tình huống thi**
Yêu cầu: lưu đầy đủ prompt và response của mọi lần gọi foundation model để kiểm toán. Đáp án: Model invocation logging (CloudWatch Logs/S3). Sai: bật CloudTrail data events (chỉ có metadata), VPC Flow Logs (chỉ là lưu lượng, và nội dung đã mã hoá TLS).

**Bẫy**
CloudTrail = *hành động API*; log ứng dụng/dịch vụ = *nội dung*. Cùng nguyên tắc với S3: CloudTrail biết ai `GetObject`, không biết trong object có gì.

---

### Slide 107 · CloudTrail Insights
![Slide 107](images/slide-0107.png)

**🎙️ Theo bài giảng**
- Tài khoản có rất nhiều API chạy rất nhanh nên khó thấy cái gì bất thường. CloudTrail Insights giải quyết việc đó; phải tự bật và có tính phí.
- Phát hiện: cấp phát tài nguyên không chính xác, chạm service limit, dồn dập các hành động IAM, ngắt quãng của công việc bảo trì định kỳ.
- Cách hoạt động: phân tích management events bình thường để tạo baseline, rồi liên tục phân tích các write event để tìm mẫu bất thường.
- Khi phát hiện, Insights event hiện trên CloudTrail console, có thể gửi sang S3, và sinh một event EventBridge để tự động hoá (ví dụ gửi email).

**➕ Bổ sung**
Phát hiện *hành vi API bất thường* → CloudTrail Insights. Phát hiện *mối đe doạ* (IP độc hại…) → GuardDuty.

**Hiểu sâu hơn**
Với hàng triệu API call mỗi ngày, con người không thể đọc log để thấy bất thường. Insights học "tốc độ bình thường" của từng loại API (baseline) trong tài khoản, rồi cảnh báo khi tần suất hoặc tỉ lệ lỗi lệch hẳn khỏi baseline. Có hai kiểu: **ApiCallRateInsight** (số lần gọi bất thường) và **ApiErrorRateInsight** (lỗi tăng bất thường). Nó chỉ phân tích write management events.

**Ví dụ**
Bình thường tài khoản gọi `RunInstances` 10 lần/giờ. Một access key bị lộ chạy script đào coin, gọi 500 lần trong 10 phút. Insights sinh event, EventBridge bắt `detail-type = AWS Insight via CloudTrail`, gửi SNS cho đội security. Tương tự, `ThrottlingException` tăng vọt báo hiệu sắp chạm service quota.

**Tình huống thi**
"Cần tự động phát hiện hoạt động API bất thường như tăng đột biến tạo tài nguyên, với ít công sức quản lý nhất." Đáp án: CloudTrail Insights. Sai: tự viết metric filter cho từng API (nhiều việc, cần biết ngưỡng), GuardDuty (tập trung mối đe doạ như IP độc hại, credential bị lộ, dù cũng phát hiện vài API bất thường).

**So sánh**
| | Insights | GuardDuty |
|---|---|---|
| Nhìn vào | Tần suất/lỗi API so với baseline | Mối đe doạ (ML + threat intel) |
| Nguồn | Management write events | CloudTrail, Flow Logs, DNS... |

---

### Slide 108 · CloudTrail Events Retention
![Slide 108](images/slide-0108.png)

**🎙️ Theo bài giảng**
- Event lưu 90 ngày trong CloudTrail rồi bị xoá.
- Cần xem lại chuyện cách đây một năm (audit) thì phải log ra S3.
- Khi cần phân tích, dùng Athena (serverless, truy vấn dữ liệu trong S3) để tìm event cần.
- Cả management, data và Insights events đều đi theo luồng này.

**➕ Bổ sung**
Chuẩn kiểm toán thường yêu cầu giữ 1 năm hoặc hơn; kết hợp S3 lifecycle để giảm chi phí.

**Hiểu sâu hơn**
Event history là bộ đệm 90 ngày, không phải kho lưu trữ. Để lưu dài hạn, bạn tạo trail ghi file `.json.gz` vào S3. Lưu lâu thì dùng S3 lifecycle (Standard > Standard-IA > Glacier). Khi cần điều tra, tạo bảng Athena trên bucket (CloudTrail console có nút tạo sẵn bảng) rồi chạy SQL.

**Ví dụ**
```sql
SELECT eventtime, useridentity.arn, eventname, sourceipaddress
FROM cloudtrail_logs
WHERE eventname = 'DeleteBucket'
  AND eventtime > '2026-01-01'
ORDER BY eventtime;
```
Kiểm toán hỏi "ai xoá bucket X năm ngoái?" Athena trả lời trong vài giây, không cần máy chủ.

**Tình huống thi**
Cần truy vấn hai năm log API với chi phí thấp nhất, không muốn quản lý hạ tầng. Đáp án: trail > S3, truy vấn bằng Athena. Sai: đẩy hết vào CloudWatch Logs rồi Logs Insights (đắt hơn khi lưu lâu), dựng cụm OpenSearch (tốn vận hành).

**Mẹo**
Cần log không bị sửa/xoá: S3 Object Lock + log file integrity validation (xem slide 111).

---

## Bài 20 – CloudTrail + EventBridge

### Slide 109 · Amazon EventBridge – Intercept API Calls
![Slide 109](images/slide-0109.png)

**🎙️ Theo bài giảng**
- Mọi API call trong AWS đều được CloudTrail ghi, và cũng xuất hiện thành event trong EventBridge.
- Ví dụ: muốn nhận SNS mỗi khi ai đó gọi `DeleteTable` của DynamoDB. Tạo rule trong EventBridge khớp đúng API call đó, đích là SNS, vậy là có cảnh báo.

**➕ Bổ sung**
Rule dùng event pattern với `source: aws.dynamodb`, `detail-type: AWS API Call via CloudTrail`, `detail.eventName: DeleteTable`.

**Hiểu sâu hơn**
CloudTrail ghi lại API call; EventBridge nhận chính các call đó dưới dạng event (`detail-type: "AWS API Call via CloudTrail"`). Kết quả: bất cứ API nào cũng có thể là "cò súng" để chạy Lambda, gửi SNS, khởi động Step Functions... gần như thời gian thực. Lưu ý: cần có trail ghi management events trong region đó (với dịch vụ dùng event mặc định trong EventBridge thì có sẵn).

**Ví dụ**
Event pattern bắt `DeleteTable` của DynamoDB:
```json
{
  "source": ["aws.dynamodb"],
  "detail-type": ["AWS API Call via CloudTrail"],
  "detail": {
    "eventSource": ["dynamodb.amazonaws.com"],
    "eventName": ["DeleteTable"]
  }
}
```
Target: SNS topic gửi email cho đội DBA.

**Tình huống thi**
"Gửi cảnh báo ngay khi ai đó xoá một bảng DynamoDB." Đáp án: EventBridge rule trên API call + SNS. Sai: CloudWatch alarm trên metric DynamoDB (không có metric xoá bảng), AWS Config rule (đánh giá tuân thủ, không phải cảnh báo thao tác tức thì).

**Bẫy**
Các API *data events* (như `GetObject`) chỉ vào EventBridge nếu đã bật data events trong một trail.

---

### Slide 110 · Amazon EventBridge + CloudTrail
![Slide 110](images/slide-0110.png)

**🎙️ Theo bài giảng**
- Ví dụ 1: muốn biết khi ai đó assume một role. `AssumeRole` là API của IAM, được CloudTrail ghi, qua EventBridge kích hoạt message vào SNS topic.
- Ví dụ 2: chặn bắt các lệnh đổi inbound rule của security group. API là EC2 `AuthorizeSecurityGroupIngress`, cũng đi CloudTrail → EventBridge → SNS.
- Khả năng tích hợp gần như không giới hạn; đây chỉ là vài ý tưởng.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai ví dụ trong bài cùng một khuôn: `API call > CloudTrail > EventBridge rule > SNS/Lambda`. Phần khác nhau chỉ là `source` và `eventName` trong pattern. Bạn có thể thay đích bằng Lambda để **tự sửa lỗi** (auto-remediation) thay vì chỉ báo.

**Ví dụ**
Phát hiện ai đó mở security group, và tự đóng lại:
```json
{
  "source": ["aws.ec2"],
  "detail-type": ["AWS API Call via CloudTrail"],
  "detail": { "eventName": ["AuthorizeSecurityGroupIngress"] }
}
```
```
SG đổi ──> CloudTrail ──> EventBridge ──> Lambda ──> RevokeSecurityGroupIngress
                                     └──> SNS ──> email security
```
Phát hiện `AssumeRole`: `source = aws.sts`, `eventName = AssumeRole`.

**Tình huống thi**
"Khi có người sửa inbound rule của SG, tự động hoàn tác và báo đội bảo mật." Đáp án: EventBridge + Lambda (+ SNS). Phương án dùng AWS Config rule + SSM Automation remediation cũng hợp lệ nhưng chậm hơn (đánh giá sau khi thay đổi được ghi nhận) và là hướng "tuân thủ" hơn là "phản ứng theo sự kiện". Nếu đề nhấn mạnh "gần như tức thì", chọn EventBridge.

**Mẹo**
`aws.sts` cho AssumeRole, `aws.iam` cho IAM, `aws.ec2` cho EC2.

---

## Bài 21 – CloudTrail cho SA Pro

### Slide 111 · CloudTrail – Solution Architecture: Delivery to S3
![Slide 111](images/slide-0111.png)

**🎙️ Theo bài giảng**
- CloudTrail đẩy file log vào S3 mỗi 5 phút. Mã hoá mặc định SSE-S3, có thể tự đặt SSE-KMS.
- Lifecycle policy chuyển file sang Glacier nếu chỉ cần lưu trữ và chấp nhận chờ khoảng 6-12 giờ khi cần truy cập.
- Khi file vào S3, S3 events có thể báo tới SQS, SNS hoặc Lambda. Ngoài ra CloudTrail có thể gửi notification thẳng vào SNS, rồi từ SNS gọi SQS hoặc Lambda. Không có một cách duy nhất; hiểu cách ghép các mảnh là chìa khoá của đề SA Pro.
- Các tăng cường từ S3: Versioning (tránh xoá nhầm), MFA Delete, lifecycle (S3 IA, Glacier), S3 Object Lock (không xoá, không sửa), mã hoá SSE-S3/SSE-KMS.
- **Log file integrity validation**: kiểm tra file trong S3 đúng nguyên bản, không bị sửa hay làm giả.

**➕ Bổ sung**
Integrity validation dùng hash SHA-256 và ký số, tạo các digest file; kiểm tra bằng `aws cloudtrail validate-logs`.

**Hiểu sâu hơn**
Luồng lưu log CloudTrail an toàn gồm: (1) giao file vào S3 mỗi ~5 phút; (2) bảo vệ file khỏi bị xoá/sửa; (3) tự động hoá khi có file mới. Bảo vệ: versioning + MFA Delete, Object Lock, SSE-KMS, bucket policy chặt, và **log file integrity validation**. Khi bật, mỗi giờ CloudTrail tạo một *digest file* chứa hash SHA-256 của các log file, ký bằng khoá riêng của CloudTrail. Kẻ tấn công sửa log thì hash lệch và bị phát hiện.

**Ví dụ**
```
CloudTrail ──(5 phút)──> S3 (SSE-KMS, Versioning, Object Lock)
                            ├─ S3 event ─> Lambda (phân tích)
                            └─ Lifecycle ─> Glacier sau 90 ngày
aws cloudtrail validate-logs --trail-arn <arn> --start-time 2026-01-01T00:00:00Z
```

**Tình huống thi**
Cơ quan kiểm toán cần bằng chứng log CloudTrail *không bị chỉnh sửa*. Đáp án: bật log file integrity validation (và Object Lock để *ngăn* thay đổi). Chú ý: validation chỉ *phát hiện*, không *ngăn*.

**So sánh**
| Mục tiêu | Cơ chế |
|---|---|
| Phát hiện bị sửa | Integrity validation |
| Ngăn xoá/sửa | Object Lock, MFA Delete, bucket policy |
| Giảm chi phí | Lifecycle sang Glacier |
| Bảo mật nội dung | SSE-KMS |

---

### Slide 112 · CloudTrail – Solution Architecture: Multi Account, Multi Region Logging
![Slide 112](images/slide-0112.png)

**🎙️ Theo bài giảng**
- Có account A, account B và một security account. Mỗi account có CloudTrail riêng, cùng gửi log vào một bucket S3 ở security account.
- Muốn giao log cross-account thì bắt buộc phải có **S3 bucket policy** cho phép CloudTrail ghi; policy này đơn giản và dễ bảo trì.
- Nếu account A cần đọc log: cách 1 tạo cross-account role ở security account rồi assume; cách 2 sửa bucket policy cho account A đọc. Chọn theo use case.
- Security account ở giữa thường có quản lý user chặt hơn, nên log an toàn lâu dài.

**➕ Bổ sung**
**Hiểu sâu hơn**
Nguyên tắc: tách log ra account riêng (log archive/security account) mà developer và admin của workload không có quyền xoá. Dù account A bị chiếm, kẻ tấn công không xoá được bằng chứng. Để CloudTrail của account A, B ghi được vào bucket ở account khác, bucket policy phải cho principal `cloudtrail.amazonaws.com` quyền `s3:PutObject` vào đúng prefix `AWSLogs/<account-id>/`.

**Ví dụ**
```json
{
 "Effect": "Allow",
 "Principal": {"Service": "cloudtrail.amazonaws.com"},
 "Action": "s3:PutObject",
 "Resource": "arn:aws:s3:::central-logs/AWSLogs/*",
 "Condition": {"StringEquals": {"s3:x-amz-acl": "bucket-owner-full-control"}}
}
```
(Có thêm statement `s3:GetBucketAcl` cho CloudTrail.) Với trail multi-region, mỗi account chỉ cần một trail `--is-multi-region-trail`.

**Tình huống thi**
Công ty có 10 account, cần log tập trung, chống xoá, với ít quản lý nhất. Đáp án tốt nhất: **organization trail** (slide 114) vào bucket ở log archive account. Nếu đề chỉ có mỗi account tự tạo trail, chọn bucket policy cross-account như slide này.

**So sánh quyền đọc**
| Cách | Khi dùng |
|---|---|
| Cross-account role, assume | Cần quyền chi tiết, có audit assume |
| Bucket policy cho account A | Đơn giản, chỉ đọc |

---

### Slide 113 · CloudTrail – Solution Architecture: Alert for API calls
![Slide 113](images/slide-0113.png)

**🎙️ Theo bài giảng**
- Stream CloudTrail vào CloudWatch Logs, tạo **metric filter** cho API cần theo dõi (ví dụ terminate instance), rồi CloudWatch alarm trên metric đó, alarm gửi tới SNS; từ SNS có thể gọi Lambda, SQS…
- Metric filter không chỉ cho một API: đếm số lần xuất hiện của một API (`TerminateInstances`), đếm API call theo từng user, hoặc phát hiện số lượng cao các API call bị từ chối (Denied), dấu hiệu có người đang thử xâm nhập.

**➕ Bổ sung**
**Hiểu sâu hơn**
CloudWatch Logs không hiểu "API call", chỉ hiểu dòng log. **Metric filter** biến các dòng khớp mẫu thành metric (đếm), rồi alarm theo ngưỡng. Mẫu phổ biến theo CIS Benchmark: đăng nhập root, đăng nhập Console không MFA, thay đổi IAM policy, đổi route table, xoá CMK.

**Ví dụ**
Cảnh báo khi có đăng nhập bằng root:
```
Filter pattern:
{ $.userIdentity.type = "Root" && $.userIdentity.invokedBy NOT EXISTS && $.eventType != "AwsServiceEvent" }
Metric: RootLoginCount (value 1)
Alarm: >= 1 trong 5 phút ──> SNS ──> email
```
Phát hiện thử đột nhập: filter `{ ($.errorCode = "*UnauthorizedOperation") || ($.errorCode = "AccessDenied*") }`, alarm khi > 10 lần/5 phút.

**Tình huống thi**
"Cần cảnh báo khi số lần API call bị `AccessDenied` vượt ngưỡng." Đáp án: CloudTrail > CloudWatch Logs > metric filter > alarm > SNS. Sai: Config (không đếm API), EventBridge theo từng event (không có "đếm vượt ngưỡng" sẵn; phù hợp khi chỉ cần 1 event là báo).

**So sánh**
| Cần | Dùng |
|---|---|
| Báo ngay mỗi khi 1 API xảy ra | EventBridge |
| Đếm/ngưỡng theo thời gian | Metric filter + alarm |

---

### Slide 114 · CloudTrail – Solution Architecture: Organizational Trail
![Slide 114](images/slide-0114.png)

**🎙️ Theo bài giảng**
- Với AWS Organizations (management account cùng các OU và member account) có thể tạo **organizational trail**.
- Trail này **được tạo ở management account**, không phải ở member account. Cần nhớ kỹ.
- Sau đó sự kiện của mọi member account (OU Prod, Dev…) đều được trail giám sát.
- Log gửi vào một bucket S3 (ở management account); prefix chứa số account để phân biệt account nào bị giám sát.

**➕ Bổ sung**
**Hiểu sâu hơn**
Organization trail là một trail duy nhất, tự áp dụng cho **mọi account hiện tại và mới** trong Organization. Member account thấy trail nhưng **không sửa/xoá được**. Điều này đảm bảo không ai tắt logging. Chỉ management account (hoặc delegated administrator được CloudTrail hỗ trợ) tạo được. Log ghi vào một bucket với đường dẫn có `o-<org-id>/<account-id>/`.

**Ví dụ**
```
aws cloudtrail create-trail --name org-trail --s3-bucket-name org-logs \
  --is-organization-trail --is-multi-region-trail
```
Account mới tạo bằng Control Tower hay Organizations tự được ghi log mà không cần làm gì.

**Tình huống thi**
"Bảo đảm CloudTrail được bật ở tất cả account hiện có và tương lai, member account không thể tắt." Đáp án: organization trail. Sai: StackSets deploy trail từng account (member admin vẫn có thể tắt), AWS Config rule (chỉ báo non-compliant).

**Bẫy**
- Nhiều người nghĩ trail nằm ở account log archive. Với *organization trail* cổ điển, trail tạo ở **management account**; bucket đích có thể ở account khác.
- Có thể kết hợp SCP chặn `cloudtrail:StopLogging` và `DeleteTrail` cho an toàn hơn.

---

### Slide 115 · CloudTrail: How to react to events the fastest?
![Slide 115](images/slide-0115.png)

**🎙️ Theo bài giảng**
- Mọi event của CloudTrail có thể mất tới 15 phút để được giao.
- **EventBridge**: kích hoạt được cho mọi API call trong CloudTrail, cách nhanh và phản ứng tốt nhất.
- **CloudWatch Logs**: event được stream; dùng metric filter để đếm và phát hiện bất thường (ví dụ ai đó thử đăng nhập quá nhanh, dấu hiệu tấn công).
- **S3**: giao mỗi 5 phút; có thể kiểm tra tính toàn vẹn log, giao cross-account, lưu dài hạn và phân tích quy mô lớn.
- Tóm lại: phản ứng ngay → EventBridge; đếm event → CloudWatch Logs; phân tích quy mô lớn → S3.

**➕ Bổ sung**
**Hiểu sâu hơn**
Ba đường đi của cùng một event có độ trễ khác nhau. Chọn theo mục tiêu: phản ứng nhanh, đếm theo ngưỡng, hay phân tích lâu dài. Các số trong bài (tối đa 15 phút cho cả CloudTrail, S3 mỗi 5 phút) là mức cần nhớ để chọn đáp án.

**Ví dụ**
| Yêu cầu | Chọn |
|---|---|
| Khoá tài khoản ngay khi có `DeleteTrail` | EventBridge > Lambda |
| Alarm khi hơn 5 đăng nhập thất bại/phút | CloudWatch Logs metric filter |
| Điều tra 2 năm dữ liệu, truy vấn SQL | S3 + Athena |

**Tình huống thi**
"Phản ứng nhanh nhất khi ai đó thay đổi IAM policy" > **EventBridge**. "Phát hiện đột biến số lần đăng nhập thất bại" > CloudWatch Logs metric filter. "Lưu trữ nhiều năm, kiểm tra tính toàn vẹn, giao cross-account" > S3. Phương án sai thường gặp: chờ file S3 rồi kích Lambda (chậm hơn EventBridge, ~5 phút), hoặc dùng Athena để "cảnh báo" (không phải công cụ cảnh báo).

**Bẫy**
EventBridge nhanh nhưng chỉ trigger theo từng event; không có sẵn khái niệm "đếm trong 5 phút" như metric filter.

---


## Bài 22 – KMS

### Slide 116 · AWS KMS (Key Management Service)
![Slide 116](images/slide-0116.png)

**🎙️ Theo bài giảng**
- Nghe "encryption" ở dịch vụ AWS nào thì nghĩ ngay tới KMS.
- KMS giúp kiểm soát truy cập dữ liệu dễ dàng, AWS quản lý khoá thay bạn.
- Tích hợp đầy đủ với IAM để phân quyền, và tích hợp sẵn với gần như mọi dịch vụ: EBS, S3, Redshift, RDS, SSM Parameter Store…
- **KMS key theo region**: chỉ dùng được ở region đã tạo. Điểm này hay ra thi.

**➕ Bổ sung**
**Hiểu sâu hơn**
KMS giữ khoá trong HSM do AWS quản lý; bạn không bao giờ thấy khoá gốc (plaintext), chỉ gọi API (`Encrypt`, `Decrypt`, `GenerateDataKey`). Quyền dùng khoá = **key policy** + IAM policy (+ grants). Mỗi lần dùng khoá được ghi vào CloudTrail, nên KMS là lựa chọn mặc định khi đề nói "audit việc dùng khoá".

**Ví dụ**
Bật mã hoá EBS bằng KMS key `alias/app-key`: khi EC2 gắn volume, EBS gọi KMS lấy data key để giải mã. Nếu bạn vô hiệu hoá key (`disable-key`), volume không gắn được nữa.
```
aws kms create-key --description "app data key"
aws kms create-alias --alias-name alias/app-key --target-key-id <key-id>
aws kms encrypt --key-id alias/app-key --plaintext fileb://secret.txt --query CiphertextBlob --output text
```
(`encrypt` trực tiếp chỉ cho dữ liệu tối đa 4 KB; dữ liệu lớn dùng envelope encryption.)

**Tình huống thi**
Bạn mã hoá snapshot bằng KMS key ở eu-west-1 và muốn restore ở us-east-1. Không làm trực tiếp được vì **KMS key theo region**. Phải copy snapshot sang region đích và chỉ định key ở region đích (KMS re-encrypt khi copy).

**Bẫy**
KMS key không "đi theo" dữ liệu giữa các region. Muốn cùng key ở nhiều region dùng **multi-Region key** (slide 124-125).

---

### Slide 117 · KMS – KMS Key Types
![Slide 117](images/slide-0117.png)

**🎙️ Theo bài giảng**
- **Symmetric (AES-256)**:
  - Là loại KMS ra mắt đầu tiên; một khoá duy nhất dùng cho cả encrypt và decrypt.
  - Mọi dịch vụ AWS tích hợp KMS đều dùng symmetric key.
  - Bắt buộc cho envelope encryption.
  - Bạn không bao giờ lấy được khoá ở dạng chưa mã hoá; phải gọi KMS API để dùng.
- **Asymmetric (cặp RSA / ECC)**:
  - Có public key và private key; public key để encrypt, private key để decrypt. Dùng cho Encrypt/Decrypt hoặc Sign/Verify.
  - Tải được public key, nên có thể mã hoá từ bất kỳ đâu và đưa public key cho bên không tin cậy; chỉ private key mới giải mã được.
  - Private key cũng không bao giờ lấy ra dạng chưa mã hoá; phải qua KMS API.
  - Use case: mã hoá ngoài AWS bởi người dùng không gọi được KMS API.

**➕ Bổ sung**
**Hiểu sâu hơn**
Symmetric: một khoá cho cả hai chiều, nhanh, và là loại duy nhất các dịch vụ AWS (S3, EBS, RDS...) dùng. Asymmetric: cặp public/private. Public key tải về được, đưa cho ai cũng được. Dùng khi **bên mã hoá không có quyền gọi KMS API** (đối tác bên ngoài) hoặc cần **chữ ký số** (Sign/Verify).

**Ví dụ**
Đối tác gửi file nhạy cảm cho bạn. Bạn tạo khoá RSA_4096 (`KeyUsage=ENCRYPT_DECRYPT`), gửi public key cho đối tác:
```
aws kms get-public-key --key-id alias/partner-rsa --output text --query PublicKey
```
Đối tác mã hoá bằng OpenSSL, bạn gọi `kms:Decrypt` để giải mã. Private key không rời KMS.
Ký số: khoá `KeyUsage=SIGN_VERIFY` (ECC_NIST_P256), ký hợp đồng bằng `kms:Sign`, ai có public key đều `Verify` được.

**Tình huống thi**
"Ứng dụng on-premises của đối tác cần mã hoá dữ liệu gửi vào AWS nhưng không có credential AWS." Đáp án: asymmetric KMS key, đưa public key. Sai: symmetric key (cần gọi KMS API, tức cần credential).

**So sánh**
| | Symmetric | Asymmetric |
|---|---|---|
| Tích hợp dịch vụ AWS | Có | Không |
| Envelope encryption | Có | Không |
| Dùng ngoài AWS | Phải gọi API | Dùng public key |
| Sign/Verify | Không | Có |

---

### Slide 118 · Types of KMS Keys
![Slide 118](images/slide-0118.png)

**🎙️ Theo bài giảng**
- **Customer Managed Key**: tạo trực tiếp trong KMS, tự tạo, quản lý, dùng, bật/tắt.
  - Tự động rotate mặc định mỗi năm (365 ngày) hoặc chu kỳ tự chọn 90 đến 2560 ngày ; key material cũ vẫn được giữ.
  - Có key policy (resource policy), audit qua CloudTrail.
  - Dùng cho envelope encryption.
- **AWS Managed Key**: chỉ các dịch vụ AWS dùng (`aws/s3`, `aws/ebs`, `aws/redshift`…), AWS quản lý, tự rotate mỗi năm. Xem được key policy và audit CloudTrail, nhưng bạn không dùng cho thao tác mã hoá riêng của mình.
- **AWS Owned Key**: AWS tạo và quản lý, dùng nội bộ để bảo vệ tài nguyên của bạn, dùng chung nhiều account nhưng không nằm trong account của bạn. Không xem, dùng, theo dõi hay audit được.

**➕ Bổ sung**
**Hiểu sâu hơn**
Ba loại khác nhau ở "ai kiểm soát". Customer managed key (CMK) cho bạn toàn quyền: key policy, rotation, bật/tắt, lịch xoá (7-30 ngày chờ), chia sẻ cross-account. AWS managed key (`aws/s3`...) tiện, miễn phí phí hàng tháng nhưng bạn không đổi được key policy, không chia sẻ cross-account được. AWS owned key do dịch vụ dùng nội bộ (ví dụ DynamoDB mã hoá mặc định), bạn không thấy.

**Ví dụ**
Account A mã hoá snapshot RDS bằng `aws/rds` (AWS managed) rồi muốn share cho account B: **không được**, vì không sửa được key policy để cho B dùng. Giải pháp: copy snapshot sang dùng CMK, sửa key policy cho phép account B, rồi share snapshot.

**Tình huống thi**
"Cần kiểm soát key policy, tự rotate và chia sẻ khoá với account khác." Đáp án: customer managed key. Sai: AWS managed key (không chia sẻ được), AWS owned key (không nhìn thấy).

**So sánh rotation**
| Loại | Rotation |
|---|---|
| Customer managed (symmetric) | Tuỳ chọn, mặc định 365 ngày nếu bật; hoặc chu kỳ tuỳ chỉnh |
| AWS managed | Tự động, bắt buộc |
| Import (EXTERNAL) | Thủ công |

Khi rotate, **key ID/ARN không đổi**; ciphertext cũ vẫn giải mã được vì KMS giữ material cũ.

---

### Slide 119 · Types of KMS Keys (bảng so sánh)
![Slide 119](images/slide-0119.png)

**🎙️ Theo bài giảng**
- Customer managed: xem được metadata, quản lý được, dùng cho account của bạn, rotation tự động theo chu kỳ 90–2560 ngày (mặc định 365).
- AWS managed: dùng trong account nhưng không quản lý được; bắt buộc rotate mỗi 1 năm, tự động.
- AWS owned: chỉ biết là có tồn tại, không xem/dùng được.

**➕ Bổ sung**
| Loại | Xem metadata | Quản lý | Chỉ dùng cho account của bạn |
|---|---|---|---|
| Customer managed | Có | Có | Có |
| AWS managed | Có | Không | Có |
| AWS owned | Không | Không | Không |

**Hiểu sâu hơn**
Bảng ở slide trả lời ba câu: có xem metadata được không (`DescribeKey`), có quản lý được không (policy, rotation, xoá), key có chỉ thuộc về account bạn không. Với AWS owned key, bạn không có gì trong KMS console, cũng không có dấu vết CloudTrail.

**Ví dụ**
| Tình huống | Loại key |
|---|---|
| DynamoDB bảng mới, chưa chọn gì | AWS owned (miễn phí) |
| Bật SSE-S3 mặc định trên bucket | Không dùng KMS key của bạn |
| Chọn `aws/ebs` khi tạo volume | AWS managed |
| Cần audit từng lần giải mã, key policy riêng | Customer managed |

**Tình huống thi**
Đề yêu cầu "theo dõi mọi lần dùng key trong CloudTrail". AWS owned key không làm được; chọn customer managed hoặc AWS managed (cả hai đều log). Nếu còn yêu cầu "kiểm soát ai được dùng key" thì chỉ có customer managed (vì key policy sửa được).

**Bẫy**
Chi phí: customer managed tính khoảng 1 USD/tháng/key cộng phí request; AWS managed không tính phí hàng tháng; AWS owned miễn phí. Đừng tạo quá nhiều CMK nếu không cần.

---

### Slide 120 · KMS Key Material Origin
![Slide 120](images/slide-0120.png)

**🎙️ Theo bài giảng**
- Origin của key material phải chọn lúc tạo và **không đổi được** sau đó.
- `AWS_KMS` (mặc định): KMS tự tạo và quản lý key material trong key store của nó.
- `EXTERNAL`: bạn import key material vào KMS key và tự chịu trách nhiệm bảo vệ nó bên ngoài AWS (có thể tạo ngoài rồi import, hoặc giữ một bản sao).
- `AWS_CLOUDHSM` (custom key store): KMS tạo key material trong cluster CloudHSM của bạn.
- `EXTERNAL_KEY_STORE` (XKS): key material nằm ở external key manager ngoài AWS.

**➕ Bổ sung**
**Hiểu sâu hơn**
"Origin" là nơi key material (bit thật của khoá) được sinh ra và nằm. Chọn lúc tạo, không đổi được. Càng ra xa AWS, bạn càng nhiều quyền kiểm soát nhưng càng nhiều việc vận hành và rủi ro sẵn sàng.

**Ví dụ**
```
aws kms create-key --origin AWS_KMS             # mặc định
aws kms create-key --origin EXTERNAL            # BYOK, tự import
aws kms create-key --origin AWS_CLOUDHSM --custom-key-store-id cks-123...
```
(External key store dùng `--origin EXTERNAL_KEY_STORE` cùng `--custom-key-store-id` của XKS.)

**Tình huống thi**
Chọn origin theo từ khoá của đề:
| Yêu cầu | Origin |
|---|---|
| Ít việc nhất | `AWS_KMS` |
| "Tự tạo key material, mang vào AWS" | `EXTERNAL` (BYOK) |
| "Khoá nằm trong HSM chuyên dụng của chúng tôi, single-tenant, trong AWS" | `AWS_CLOUDHSM` |
| "Khoá không bao giờ được nằm trong AWS" | External key store (XKS) |

**Bẫy**
Mỗi origin ngoài `AWS_KMS` đều có đánh đổi: EXTERNAL không auto-rotate và bạn tự chịu durability của material; custom key store (CloudHSM) cần tự lo HA của cluster; XKS phụ thuộc proxy luôn sẵn sàng.

---

### Slide 121 · KMS Key Source – Custom Key Store (CloudHSM)
![Slide 121](images/slide-0121.png)

**🎙️ Theo bài giảng**
- Tích hợp KMS với cluster CloudHSM làm custom key store: key material nằm trong cluster HSM do bạn sở hữu và quản lý.
- KMS chỉ quản lý và sử dụng khoá; mọi thao tác mật mã thực hiện trong HSM.
- Cần ít nhất 2 HSM (HA, ví dụ 2 AZ) trước khi tích hợp. Người dùng vẫn gọi KMS API để xem, tạo, quản lý khoá.
- Use case: cần kiểm soát trực tiếp HSM vì yêu cầu bảo mật, hoặc yêu cầu lưu KMS key trong môi trường HSM chuyên dụng.

**➕ Bổ sung**
**Hiểu sâu hơn**
Custom key store nối KMS với cluster CloudHSM của bạn. API vẫn là KMS (`Encrypt`, `Decrypt`, IAM, CloudTrail), nhưng thao tác mật mã chạy trong HSM bạn sở hữu. Bạn được cả hai: giao diện KMS quen thuộc và HSM single-tenant, FIPS 140-2 Level 3. Đánh đổi: bạn lo HA của cluster, nếu cluster ngắt kết nối thì key không dùng được; không có tích hợp một số tính năng.

**Ví dụ**
Ngân hàng yêu cầu "khoá phải nằm trong thiết bị phần cứng chuyên dụng mà chỉ ngân hàng kiểm soát" nhưng developer vẫn muốn bật SSE-KMS cho S3 và RDS.
```
CloudHSM cluster (2 HSM, 2 AZ) <── custom key store ──> KMS key ──> S3 SSE-KMS, EBS, RDS
```
Thứ tự: tạo cluster và HSM, tạo custom key store (cần trust anchor, cert), `connect-custom-key-store`, rồi `create-key --origin AWS_CLOUDHSM`.

**Tình huống thi**
"Cần HSM chuyên dụng, nhưng ứng dụng đã dùng KMS API; hạn chế sửa code." Đáp án: KMS custom key store trên CloudHSM. Sai: dùng CloudHSM trực tiếp (đòi hỏi PKCS#11/JCE, sửa code), import key vào KMS (material vẫn nằm trong HSM chung của KMS).

**Bẫy**
Cần tối thiểu 2 HSM ở 2 AZ cho HA (theo bài giảng). Không ghép được với key EXTERNAL.

---

### Slide 122 · KMS Key Source – External
![Slide 122](images/slide-0122.png)

**🎙️ Theo bài giảng**
- Bring Your Own Key (BYOK): import key material của bạn vào KMS key. Bạn chịu trách nhiệm bảo mật, availability và durability của material ngoài AWS.
- Hỗ trợ cả symmetric và asymmetric key.
- Không dùng chung được với custom key store (CloudHSM).
- **Không hỗ trợ automatic rotation**, phải rotate thủ công.
- Quy trình: (1) tạo KMS key loại EXTERNAL (lúc này mới có "vỏ" khoá, chưa có material); (2) tải về public key và import token; (3) dùng public key mã hoá key material tạo từ bên ngoài; (4) gửi key material đã mã hoá cùng import token lên KMS, KMS giải mã và lưu vào KMS key.

**➕ Bổ sung**
**Hiểu sâu hơn**
BYOK: bạn sinh key material ngoài (ví dụ HSM tại chỗ), mã hoá nó bằng *wrapping public key* mà KMS cung cấp, rồi import. Vì bạn giữ bản gốc, bạn có thể **xoá material trong KMS** và import lại sau (ví dụ để chứng minh quyền kiểm soát). Bạn cũng đặt được ngày hết hạn cho material. Đổi lại: AWS không đảm bảo durability của material, và không auto-rotate.

**Ví dụ**
```
aws kms create-key --origin EXTERNAL
aws kms get-parameters-for-import --key-id <id> --wrapping-algorithm RSAES_OAEP_SHA_256 --wrapping-key-spec RSA_2048
# mã hoá material bằng public key vừa tải (openssl), rồi:
aws kms import-key-material --key-id <id> --encrypted-key-material fileb://mat.bin \
  --import-token fileb://token.bin --expiration-model KEY_MATERIAL_DOES_NOT_EXPIRE
```

**Tình huống thi**
"Công ty phải tự sinh và giữ bản sao khoá, và có thể xoá khoá khỏi AWS bất kỳ lúc nào." Đáp án: KMS key origin EXTERNAL (BYOK). Sai: customer managed key mặc định (AWS_KMS) vì không thể tải về hay giữ bản sao.

**Bẫy**
- Rotation: phải tạo key mới, import và đổi alias (alias là cách "xoay" key thủ công).
- Material hết hạn mà chưa import lại: dữ liệu không giải mã được.

---

### Slide 123 · KMS Key Source – External Key Store (XKS)
![Slide 123](images/slide-0123.png)

**🎙️ Theo bài giảng**
- Dùng khi quy định yêu cầu khoá mã hoá không bao giờ nằm trong AWS.
- Key material nằm ở external key manager (ví dụ HSM trong data center công ty). KMS gọi qua một **XKS proxy**.
- Hiện chỉ hỗ trợ symmetric key, không có automatic rotation; proxy ngừng hoạt động thì không encrypt/decrypt được.
- Bên trong AWS dùng như customer managed key bình thường: S3, EBS, RDS, Aurora…

**➕ Bổ sung**
**Hiểu sâu hơn**
XKS dành cho quy định kiểu "khoá không bao giờ rời khỏi hạ tầng của chúng tôi". KMS gửi mỗi yêu cầu mã hoá/giải mã qua **XKS proxy** (do bạn dựng, có thể ở data center hoặc trong VPC, nói chuyện bằng giao thức XKS với HSM/key manager ngoài). Dữ liệu và data key không nhờ AWS giữ khoá gốc. Hệ quả: độ trễ cao hơn và **bạn chịu trách nhiệm availability**. Proxy chết thì dịch vụ AWS dùng key đó (S3, EBS...) không đọc được dữ liệu.

**Ví dụ**
```
S3 SSE-KMS ──> KMS ──> XKS proxy (on-prem) ──> HSM Thales/Entrust... (giữ khoá)
```
Nhà phân phối dữ liệu tài chính ở EU yêu cầu "khoá giữ ở EU, ngoài AWS". Dùng XKS với key manager của họ.

**Tình huống thi**
"Quy định bắt buộc khoá mã hoá không được lưu trong AWS, vẫn muốn dùng SSE-KMS cho S3." Đáp án: KMS external key store. Sai: CloudHSM (vẫn là HSM trong AWS, dù do bạn quản lý), BYOK (material được import và lưu trong KMS).

**So sánh**
| | BYOK | CloudHSM key store | XKS |
|---|---|---|---|
| Material nằm | trong KMS | HSM của bạn trong AWS | ngoài AWS |
| Rotation tự động | Không | Có thể | Không |

---

### Slide 124 · KMS Multi-Region Keys (sơ đồ)
![Slide 124](images/slide-0124.png)

**🎙️ Theo bài giảng**
- Tạo một key ở us-east-1 (primary) rồi nhân bản sang các region khác (replica); ARN có tiền tố `mrk-` và cùng key ID.

**➕ Bổ sung**
**Hiểu sâu hơn**
Multi-Region key (MRK) là một *họ* key: một primary và các replica có **cùng key ID** (tiền tố `mrk-`) và cùng key material, nhưng mỗi cái là một tài nguyên riêng trong từng region, có key policy và alias riêng. Bạn replicate bằng `replicate-key`.

**Ví dụ**
```
aws kms create-key --multi-region
aws kms replicate-key --key-id mrk-1234... --replica-region ap-northeast-1
```
```
us-east-1: mrk-1234 (primary) ──replicate──> eu-west-1: mrk-1234 (replica)
                             └─────────────> ap-northeast-1: mrk-1234 (replica)
```
Dùng khi: encrypt ở Virginia, bị failover sang Tokyo, giải mã bằng key replica tại chỗ mà không gọi chéo region.

**Tình huống thi**
Cần DR active-passive với RDS/S3 mã hoá: copy snapshot hoặc bật replication sang region khác. Có MRK thì client-side ciphertext không cần re-encrypt. Đáp án thi thường: "dùng multi-Region keys". Sai: copy key sang region khác (KMS key thường không copy được).

**Bẫy**
MRK không tự thành "global key". Dịch vụ AWS (S3, EBS) vẫn xem nó như key thường theo region; lợi ích chính là client-side encryption, DynamoDB global tables, Aurora global database.

---

### Slide 125 · KMS Multi-Region Keys
![Slide 125](images/slide-0125.png)

**🎙️ Theo bài giảng**
- Các key giống hệt nhau ở nhiều region, dùng thay thế cho nhau: cùng key ID, cùng key material, cùng automatic rotation…
- Encrypt ở region này, decrypt ở region khác, không cần re-encrypt hay gọi API cross-region.
- Chúng **không phải global**: có một primary và các replica; mỗi key được quản lý độc lập.
- Chỉ một primary tại một thời điểm, nhưng có thể promote một replica thành primary.
- Use case: disaster recovery, quản lý dữ liệu toàn cầu (ví dụ DynamoDB global tables), ứng dụng active-active nhiều region, distributed signing…

**➕ Bổ sung**
**Hiểu sâu hơn**
Cùng key ID + cùng key material nghĩa là ciphertext tạo ở một region giải mã được ở region khác bằng replica. Mỗi key vẫn **độc lập quản lý**: sửa key policy của primary không tự đổi replica. Chỉ **rotation** (và material) đồng bộ từ primary. Có thể `update-primary-region` để chuyển vai trò primary trong lúc DR.

**Ví dụ**
Ứng dụng toàn cầu dùng DynamoDB global tables với mã hoá client-side (AWS Encryption SDK). Ghi ở us-east-1 bằng `mrk-abc`, dữ liệu sao chép sang eu-west-1; app ở EU giải mã bằng replica `mrk-abc` tại chỗ, không gọi us-east-1.
```
aws kms update-primary-region --key-id mrk-abc --primary-region eu-west-1
```

**Tình huống thi**
"Ứng dụng active-active ở hai region cần giải mã dữ liệu đã mã hoá ở region kia, không muốn re-encrypt và phụ thuộc cross-region." Đáp án: multi-Region KMS keys. Sai: single-region key + cross-region API call (tăng độ trễ và phụ thuộc), copy ciphertext rồi re-encrypt (thêm bước, tốn kém).

**Bẫy**
- Không phải global: có primary và replica.
- Multi-Region key không chia sẻ key policy và grants giữa region; khai báo lại từng nơi.

---

### Slide 126 · Post-Quantum Cryptography on AWS
![Slide 126](images/slide-0126.png)

**🎙️ Theo bài giảng**
- Dữ liệu mã hoá hôm nay có thể bị máy tính lượng tử giải mã trong tương lai. Giả thiết là chúng sẽ phá được RSA và ECC (mã hoá khoá công khai hiện tại); AES-256 vẫn an toàn.
- NIST (cơ quan chuẩn Mỹ) chọn các thuật toán chống lượng tử: **ML-KEM** (hai bên thoả thuận khoá bí mật) và **ML-DSA** (chữ ký số).
- Mã hoá khi truyền: **hybrid TLS** (mã hoá cổ điển cộng thêm ML-KEM) trên endpoint của KMS, ACM, Secrets Manager.
- Ký số: dùng KMS ML-DSA key cho các file cần giữ độ tin cậy nhiều năm.

**➕ Bổ sung**
**Hiểu sâu hơn**
Rủi ro "harvest now, decrypt later": kẻ tấn công thu bản mã TLS hôm nay, chờ máy tính lượng tử đủ mạnh để phá RSA/ECC rồi giải mã sau. Mã hoá đối xứng như AES-256 vẫn an toàn (chỉ cần khoá đủ dài). Vì thế ưu tiên: bảo vệ **trao đổi khoá** (key exchange) trong TLS và **chữ ký** dài hạn.

**Ví dụ**
- Kết nối TLS tới endpoint KMS/ACM/Secrets Manager dùng *hybrid* (cổ điển + ML-KEM): kể cả một nửa bị phá, nửa kia vẫn bảo vệ.
- Firmware cần ký và còn dùng 10 năm: tạo KMS key loại ML-DSA để ký và verify.

**Tình huống thi**
"Chống nguy cơ máy tính lượng tử với dữ liệu đang truyền tới dịch vụ AWS." Đáp án: dùng hybrid post-quantum TLS endpoints (ML-KEM). "Đổi từ AES-256 sang thuật toán khác" là sai vì AES-256 vẫn an toàn; "mã hoá tăng thêm bằng RSA lớn hơn" cũng sai vì RSA vẫn bị Shor phá.

**So sánh**
| Thuật toán | Dùng cho | Loại |
|---|---|---|
| ML-KEM | Thoả thuận khoá (key exchange) | Post-quantum |
| ML-DSA | Chữ ký số | Post-quantum |
| RSA/ECC | Trao đổi khoá, ký | Có thể bị phá bởi quantum |
| AES-256 | Mã hoá dữ liệu | Vẫn an toàn |

---

## Bài 23 – KMS – Key Policies Deep Dive

### Slide 127 · Custom KMS Key Policy – Allow Admins
![Slide 127](images/slide-0127.png)

**🎙️ Theo bài giảng**
- Key administrators có quyền quản lý KMS key. Trong policy mẫu, Principal gồm user `KMSAdminUser` và role `KMSAdminRole`, được nhiều API quản trị.
- Nhưng không có Encrypt/Decrypt trong danh sách, nên họ là administrator chứ không phải user của key.
- Có thể thêm IAM user hoặc role bất kỳ làm key administrator.

**➕ Bổ sung**
**Hiểu sâu hơn**
Key policy tách hai vai trò. **Key administrator** quản trị vòng đời key (`Create*`, `Describe*`, `Enable*`, `Put*`, `Update*`, `Revoke*`, `Disable*`, `ScheduleKeyDeletion`...). **Key user** dùng key để mã hoá/giải mã. Admin không tự động có quyền decrypt. Đây là *separation of duties*: người quản trị khoá không đọc được dữ liệu.

**Ví dụ**
```json
{
 "Sid": "Allow access for Key Administrators",
 "Effect": "Allow",
 "Principal": {"AWS": ["arn:aws:iam::111122223333:role/KMSAdminRole"]},
 "Action": ["kms:Create*","kms:Describe*","kms:Enable*","kms:List*","kms:Put*",
            "kms:Update*","kms:Revoke*","kms:Disable*","kms:Get*","kms:Delete*",
            "kms:ScheduleKeyDeletion","kms:CancelKeyDeletion","kms:TagResource"],
 "Resource": "*"
}
```
Không có `kms:Encrypt`/`kms:Decrypt` trong danh sách nên role này không đọc được dữ liệu mã hoá.

**Tình huống thi**
"Admin bảo mật quản lý key nhưng không được giải mã dữ liệu của ứng dụng." Đáp án: key policy chỉ cấp quyền quản trị cho admin, quyền dùng cho role ứng dụng. Cẩn thận: nếu key policy còn statement cho `arn:aws:iam::<acct>:root` thì IAM policy của admin vẫn có thể thêm quyền decrypt, phải rà soát.

**Bẫy**
Nếu tạo key mà quên đưa bất kỳ ai vào policy và không có statement cho root, key có thể thành "không ai quản lý được" (phải nhờ AWS Support).

---

### Slide 128 · Custom KMS Key Policy – Allow Users to Directly Use the KMS Key
![Slide 128](images/slide-0128.png)

**🎙️ Theo bài giảng**
- Policy này cho user/role (hoặc account khác nếu cross-account) dùng key: các action như Encrypt, Decrypt, ReEncrypt, GenerateDataKey, DescribeKey.
- Vì `ExampleUser` và `ExampleRole` được nêu rõ trong key policy, họ được dùng key mà không cần IAM policy (khi cùng account).
- Cách thay thế: dùng default key policy, rồi cấp quyền bằng IAM policy cho user/role.

**➕ Bổ sung**
Key policy là nguồn quyền chính của KMS: nếu key policy không cho phép (trực tiếp hoặc qua default policy trỏ về IAM), IAM policy một mình không đủ.

**Hiểu sâu hơn**
KMS khác phần lớn dịch vụ: nếu **key policy không cho phép**, IAM policy không có tác dụng. Hai cách cấp quyền: (1) liệt kê principal trực tiếp trong key policy; (2) key policy có statement cho `arn:aws:iam::<account>:root` với `kms:*`, nghĩa là "uỷ quyền cho IAM của account này", sau đó IAM policy quyết định ai dùng được. Cross-account cần **cả hai phía**: key policy cho phép account kia, và IAM policy ở account kia cho principal gọi `kms:Decrypt`.

**Ví dụ**
```json
{
 "Sid": "Allow use of the key",
 "Effect": "Allow",
 "Principal": {"AWS": "arn:aws:iam::444455556666:role/AppRole"},
 "Action": ["kms:Encrypt","kms:Decrypt","kms:ReEncrypt*","kms:GenerateDataKey*","kms:DescribeKey"],
 "Resource": "*"
}
```
Account 4444... còn cần IAM policy cho `AppRole` trên ARN của key.

**Tình huống thi**
Account B không giải mã được snapshot mã hoá share từ account A. Nguyên nhân thường gặp: key policy chưa cho account B (hoặc dùng AWS managed key). Sửa: dùng CMK, thêm account B vào key policy, thêm IAM permission ở B.

**So sánh**
| Cách | Khi dùng |
|---|---|
| Liệt kê principal trong key policy | Ít người, kiểm soát chặt |
| Default policy (root) + IAM | Nhiều role, quản lý tập trung bằng IAM |

---

## Bài 24 – KMS – Grants

### Slide 129 · KMS Grants
![Slide 129](images/slide-0129.png)

**🎙️ Theo bài giảng**
- Grants cho phép cấp quyền dùng KMS key cụ thể cho account khác hoặc IAM user/role trong account.
- Thường dùng cho quyền **tạm thời**.
- Tạo được cho nhiều thao tác: encrypt, decrypt, sign, verify, và cả tạo thêm grant.
- Mỗi grant gắn với đúng một KMS key và một hay nhiều principal. Khi đã cấp, principal làm được mọi thao tác ghi trong grant. Quyền thực tế = key policy + các grant.
- Grants **không tự hết hạn**, phải xoá thủ công.
- Ưu điểm: không phải sửa key policy hay IAM policy.

**➕ Bổ sung**
**Hiểu sâu hơn**
Grant là "giấy uỷ quyền" gắn vào một KMS key, cấp quyền cho một *grantee principal* thực hiện một số thao tác (`Decrypt`, `GenerateDataKey`...), có thể kèm *encryption context constraints*. Điểm mạnh: cấp và thu hồi **bằng API**, có hiệu lực gần như ngay, không đụng key policy. Dùng cho quyền tự động, ngắn hạn, hoặc cấp cho chính dịch vụ AWS.

**Ví dụ**
```
aws kms create-grant --key-id alias/app-key \
  --grantee-principal arn:aws:iam::111122223333:role/BatchJob \
  --operations Decrypt GenerateDataKey
# xong việc thì thu hồi
aws kms retire-grant --grant-token <token>
aws kms revoke-grant --key-id alias/app-key --grant-id <id>
```
Người gọi cần `kms:CreateGrant`.

**Tình huống thi**
"Cấp quyền dùng key tạm thời cho một job, không sửa key policy, dễ thu hồi." Đáp án: KMS grant. Sai: sửa key policy (phải sửa và dọn lại), IAM policy (key policy vẫn phải cho phép). Lưu ý đề có thể nói rõ "tạm thời" > grant; "vĩnh viễn, ít thay đổi" > key policy.

**Bẫy**
Grants **không tự hết hạn**; phải `retire` hoặc `revoke`. Có giới hạn số grant mỗi key, nên quên dọn có thể tràn.

---

### Slide 130 · KMS Grants – AWS Service Usage
![Slide 130](images/slide-0130.png)

**🎙️ Theo bài giảng**
- Lý do grants tồn tại: AWS dùng chúng suốt. Dịch vụ tích hợp KMS mã hoá dữ liệu at rest sẽ tạo grant thay mặt user, dùng quyền đó, rồi retire grant ngay khi xong việc.
- User phải có quyền IAM `CreateGrant`.
- Ví dụ: khởi động EC2 có root EBS volume được mã hoá. EBS tạo grant phía sau, nhờ đó giải mã (và mã hoá) được volume.

**➕ Bổ sung**
**Hiểu sâu hơn**
Khi bạn gắn một EBS volume mã hoá vào EC2, EC2/EBS phải giải mã data key *thay mặt bạn*. Thay vì sửa key policy mỗi lần, dịch vụ gọi `CreateGrant` bằng quyền của bạn, dùng, rồi retire khi volume tách ra (grant có `RetiringPrincipal`). Đó là lý do chính của câu: "user phải có `kms:CreateGrant`".

**Ví dụ**
Policy cho phép dịch vụ tạo grant chỉ khi gọi qua AWS service (an toàn):
```json
{
 "Effect": "Allow",
 "Action": "kms:CreateGrant",
 "Resource": "arn:aws:kms:ap-northeast-1:111122223333:key/abc...",
 "Condition": {"Bool": {"kms:GrantIsForAWSResource": "true"}}
}
```
Điều kiện này cho phép tạo grant cho tài nguyên AWS nhưng chặn tạo grant tuỳ ý.

**Tình huống thi**
Role của một user khởi chạy EC2 với volume mã hoá bằng CMK nhưng báo `Client.InvalidKMSKey.InvalidState` hoặc lỗi quyền. Kiểm tra: user/role có `kms:CreateGrant`, `kms:GenerateDataKeyWithoutPlaintext`, `kms:Decrypt`, `kms:DescribeKey` trên key (và key policy cho phép). Với Auto Scaling, **service-linked role** của Auto Scaling cũng cần được cấp trên key.

**Bẫy**
Auto Scaling group + EBS mã hoá bằng CMK: phải thêm `AWSServiceRoleForAutoScaling` vào key policy, nếu không instance không khởi chạy được.

---

## Bài 25 – Parameter Store

### Slide 131 · SSM Parameter Store
![Slide 131](images/slide-0131.png)

**🎙️ Theo bài giảng**
- Nơi lưu trữ an toàn cho cấu hình và secret. Có thể mã hoá bằng KMS (tuỳ chọn) để biến cấu hình thành secret.
- Serverless, scale tốt, bền, SDK dễ dùng.
- Có version tracking khi cập nhật parameter.
- Bảo mật bằng IAM; có thông báo qua EventBridge (trong một số trường hợp).
- Tích hợp CloudFormation: dùng parameter làm input cho stack.
- Luồng: ứng dụng gọi Parameter Store; plaintext thì chỉ kiểm tra IAM permission (ví dụ role của EC2); encrypted thì Parameter Store dùng KMS để mã hoá/giải mã, nên ứng dụng cũng phải có quyền trên KMS key bên dưới.

**➕ Bổ sung**
**Hiểu sâu hơn**
Parameter Store là "tủ cấu hình" của Systems Manager. Ba loại giá trị: `String`, `StringList`, `SecureString` (mã hoá KMS). Bạn lưu cấu hình (URL DB, feature flag, AMI ID) tách khỏi code, đổi giá trị mà không deploy lại. Khi đọc `SecureString` với `--with-decryption`, người gọi cần cả quyền `ssm:GetParameter` **và** quyền `kms:Decrypt` trên key.

**Ví dụ**
```
aws ssm put-parameter --name /shop/prod/db-password --type SecureString --value 'S3cr3t!' --key-id alias/app-key
aws ssm get-parameter --name /shop/prod/db-password --with-decryption
```
CloudFormation tham chiếu: `{{resolve:ssm:/shop/prod/db-url}}` hoặc kiểu parameter `AWS::SSM::Parameter::Value<String>`.

**Tình huống thi**
"Lưu cấu hình ứng dụng, một số là password, rẻ, serverless, kiểm soát bằng IAM." Đáp án: SSM Parameter Store (SecureString). Nếu đề thêm "tự động rotate password" thì chuyển sang Secrets Manager.

**Bẫy**
Ứng dụng đọc `SecureString` thất bại dù có `ssm:GetParameter`: thiếu `kms:Decrypt`. Đây là bẫy rất hay ra.

---

### Slide 132 · SSM Parameter Store Hierarchy
![Slide 132](images/slide-0132.png)

**🎙️ Theo bài giảng**
- Parameter tổ chức theo cây đường dẫn, ví dụ `/my-department/my-app/dev/db-url`, `db-password`, rồi `prod/…`, app khác, department khác.
- Cấu trúc này giúp IAM policy đơn giản: cấp quyền cho cả department, cả app, hoặc chỉ một path theo môi trường.
- Có thể đọc secret của Secrets Manager qua Parameter Store bằng một đường dẫn tham chiếu đặc biệt (mẹo ít người biết).
- Có **public parameter** do AWS cung cấp, ví dụ lấy AMI Amazon Linux 2 mới nhất của region, lấy qua API.
- Ví dụ: Lambda dev có IAM role chỉ đọc path dev; Lambda prod có policy khác và đọc path prod (phân tách bằng IAM policy và biến môi trường).

**➕ Bổ sung**
**Hiểu sâu hơn**
Dùng path như thư mục. IAM cho phép wildcard theo path, nên cấp quyền theo cấu trúc rất gọn. Bạn gọi `GetParametersByPath` để lấy cả nhánh trong một lần (có `--recursive`).

**Ví dụ**
```
/shop/dev/db-url
/shop/dev/db-password
/shop/prod/db-url
/shop/prod/db-password
```
Role Lambda dev chỉ đọc nhánh dev:
```json
{
 "Effect": "Allow",
 "Action": ["ssm:GetParameter","ssm:GetParametersByPath"],
 "Resource": "arn:aws:ssm:ap-northeast-1:111122223333:parameter/shop/dev/*"
}
```
Lấy AMI mới nhất làm tham số CloudFormation:
```
aws ssm get-parameter --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64
```

**Tình huống thi**
"Cùng một Lambda code chạy ở dev và prod, mỗi môi trường chỉ đọc cấu hình của mình, ít sửa code nhất." Đáp án: path hierarchy `/app/<env>/...`, biến môi trường `ENV` cho Lambda, IAM role giới hạn theo path. Sai: một Secrets Manager secret dùng chung (không tách được quyền theo env một cách gọn), hard-code trong code.

---

### Slide 133 · Standard and advanced parameter tiers
![Slide 133](images/slide-0133.png)

**🎙️ Theo bài giảng**
- Hai tier: Standard và Advanced.
- Khác biệt chính: kích thước (4 KB so với 8 KB) và parameter policies (Standard không có, Advanced có).
- Standard miễn phí; Advanced tính $0.05 mỗi parameter mỗi tháng.

**➕ Bổ sung**
Số parameter tối đa mỗi account/region: 10,000 (Standard), 100,000 (Advanced). Đường dẫn Secrets Manager: /aws/reference/secretsmanager/<secret_ID>; AMI mới nhất: /aws/service/ami-amazon-linux-latest/...; API GetParameters / GetParametersByPath.

**Hiểu sâu hơn**
Standard đủ cho đa số: miễn phí, giá trị tối đa 4 KB, không có parameter policies. Advanced: tối đa 8 KB, hỗ trợ **parameter policies** (hết hạn, thông báo), số lượng nhiều hơn, tính phí theo parameter/tháng. Bạn có thể nâng Standard lên Advanced nhưng **không hạ ngược lại**.

**Ví dụ**
Cần password hết hạn sau 90 ngày và nhận cảnh báo trước 15 ngày, mà vẫn muốn rẻ: tạo SecureString tier Advanced kèm policy:
```
aws ssm put-parameter --name /shop/prod/api-key --type SecureString --tier Advanced \
 --value xyz --policies '[{"Type":"Expiration","Version":"1.0","Attributes":{"Timestamp":"2026-12-31T00:00:00.000Z"}}]'
```

**Tình huống thi**
"Cần TTL cho parameter" hoặc "giá trị lớn hơn 4 KB" > Advanced tier. "Rẻ nhất, cấu hình đơn giản" > Standard.

**So sánh**
| | Standard | Advanced |
|---|---|---|
| Giá trị tối đa | 4 KB | 8 KB |
| Parameter policies | Không | Có |
| Phí | Miễn phí | Có phí theo parameter |
| Số lượng/region | 10.000 | 100.000 |

---

### Slide 134 · Parameters Policies (for advanced parameters)
![Slide 134](images/slide-0134.png)

**🎙️ Theo bài giảng**
- Chỉ cho advanced parameter. Gán TTL (ngày hết hạn) để buộc cập nhật hoặc xoá dữ liệu nhạy cảm như password; gán được nhiều policy cùng lúc.
- **Expiration**: đến mốc thời gian thì xoá parameter.
- **ExpirationNotification**: gửi event EventBridge trước khi hết hạn (ví dụ báo trước 15 ngày để kịp cập nhật, tránh bị xoá).
- **NoChangeNotification**: báo qua EventBridge nếu parameter không đổi trong một khoảng (ví dụ 20 ngày), để ép đổi định kỳ.

**➕ Bổ sung**
**Hiểu sâu hơn**
Parameter policy giúp "vòng đời" của secret kiểu thủ công: tự xoá khi hết hạn, báo trước khi sắp hết hạn, báo khi quá lâu không ai đổi. Cảnh báo đi qua **EventBridge**, nên bạn nối được với SNS hoặc Lambda để tự rotate. Đây là cách "rotation nghèo" của Parameter Store, khác Secrets Manager có rotation sẵn.

**Ví dụ**
```json
[
 {"Type":"Expiration","Version":"1.0","Attributes":{"Timestamp":"2026-12-31T00:00:00.000Z"}},
 {"Type":"ExpirationNotification","Version":"1.0","Attributes":{"Before":"15","Unit":"Days"}},
 {"Type":"NoChangeNotification","Version":"1.0","Attributes":{"After":"20","Unit":"Days"}}
]
```
EventBridge rule bắt `source: aws.ssm`, `detail-type: Parameter Store Policy Action` rồi gọi Lambda đổi password.

**Tình huống thi**
"Báo cho team trước 2 tuần khi token trong Parameter Store sắp hết hạn." Đáp án: Advanced parameter + `ExpirationNotification` + EventBridge > SNS. Sai: Standard parameter (không có policies), CloudWatch alarm (không có metric về hạn).

**Bẫy**
`Expiration` **xoá** parameter. Nếu ứng dụng vẫn đọc, nó lỗi. Luôn kết hợp ExpirationNotification.

---

## Bài 26 – Secrets Manager

### Slide 135 · AWS Secrets Manager
![Slide 135](images/slide-0135.png)

**🎙️ Theo bài giảng**
- Dịch vụ dành riêng để lưu secret (password, API key…).
- Điểm mạnh: ép rotate secret mỗi X ngày, và tự sinh secret mới khi rotate (dùng Lambda), cả on-demand lẫn tự động.
- Hỗ trợ native cho RDS (mọi engine hỗ trợ), Redshift, DocumentDB. DB hay dịch vụ khác thì tự viết Lambda tuỳ biến để sinh secret rồi ghi vào Secrets Manager.
- Secret của DB gắn với RDS database: hai bên đổi cùng nhau.
- Kiểm soát truy cập bằng resource-based policy.
- Tích hợp nhiều dịch vụ để tự lấy secret: CloudFormation, CodeBuild, ECS (biến môi trường), EMR, Fargate, EKS, Parameter Store…
- Ví dụ: ECS task khi boot tự pull secret và inject thành biến môi trường để truy cập RDS an toàn.

**➕ Bổ sung**
**Hiểu sâu hơn**
Secrets Manager sinh ra để giải quyết "password DB đứng yên nhiều năm". Nó lưu secret (mã hoá KMS bắt buộc), và chạy **rotation** theo lịch: Lambda gọi 4 bước (`createSecret`, `setSecret`, `testSecret`, `finishSecret`) bằng cách tạo password mới, đặt vào DB, kiểm tra, rồi chuyển nhãn `AWSCURRENT`. Ứng dụng luôn gọi `GetSecretValue` nên không biết password đã đổi. Có chiến lược *alternating users* để không gián đoạn.

**Ví dụ**
```
aws secretsmanager create-secret --name prod/shop/db --secret-string '{"username":"app","password":"x"}'
aws secretsmanager rotate-secret --secret-id prod/shop/db \
  --rotation-lambda-arn arn:aws:lambda:...:function:SecretsManagerRDSRotation \
  --rotation-rules AutomaticallyAfterDays=30
```
ECS task definition:
```
"secrets":[{"name":"DB_PASS","valueFrom":"arn:aws:secretsmanager:...:secret:prod/shop/db-AbC:password::"}]
```

**Tình huống thi**
"Tự động xoay password RDS mỗi 30 ngày, ứng dụng không phải sửa/restart." Đáp án: Secrets Manager rotation. Sai: Parameter Store + cron (tự lo), KMS rotation (đó là rotation khoá, không phải password).

**Bẫy**
Secrets Manager tính phí theo secret/tháng và theo số API call; Parameter Store Standard thì miễn phí.

---

### Slide 136 · Secrets Manager – with CloudFormation
![Slide 136](images/slide-0136.png)

**🎙️ Theo bài giảng**
- Template CloudFormation gồm 3 phần: (1) sinh secret; (2) tham chiếu secret trong RDS DB instance; (3) tạo **secret attachment** gắn secret với RDS DB instance, để khi rotate Secrets Manager biết phải đổi password trong chính DB.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mục đích: tạo hạ tầng và secret trong một template mà **không ai biết password**. `AWS::SecretsManager::Secret` với `GenerateSecretString` tự sinh password. RDS tham chiếu secret bằng dynamic reference. `AWS::SecretsManager::SecretTargetAttachment` ghi `host`, `port`, `dbname` vào secret và cho Secrets Manager biết DB nào cần đổi password khi rotate.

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
Db:
  Type: AWS::RDS::DBInstance
  Properties:
    MasterUsername: !Sub '{{resolve:secretsmanager:${DbSecret}:SecretString:username}}'
    MasterUserPassword: !Sub '{{resolve:secretsmanager:${DbSecret}:SecretString:password}}'
Attach:
  Type: AWS::SecretsManager::SecretTargetAttachment
  Properties: {SecretId: !Ref DbSecret, TargetId: !Ref Db, TargetType: AWS::RDS::DBInstance}
```

**Tình huống thi**
"Deploy RDS bằng CloudFormation mà password không xuất hiện trong template hay tham số, và có rotation." Đáp án: Secret + GenerateSecretString + SecretTargetAttachment + RotationSchedule. Sai: truyền password qua `NoEcho` parameter (người deploy vẫn biết, không rotate).

---

### Slide 137 · Secrets Manager – Sharing Across Accounts
![Slide 137](images/slide-0137.png)

**🎙️ Theo bài giảng**
- Tình huống: secret ở security account, user ở dev account cần dùng. Secret mã hoá bằng một KMS key.
- **Không** chia sẻ secret bằng Resource Access Manager (RAM); quên cách này đi.
- Bước 1: KMS key policy cho user ở dev account `kms:Decrypt`, kèm điều kiện `kms:ViaService` = `secretsmanager.{region}.amazonaws.com` (chỉ được decrypt khi đi qua Secrets Manager). Điều kiện này khá dễ nhầm.
- Bước 2: resource-based policy trên secret (giống bucket policy S3) cho user/role ở dev account `secretsmanager:GetSecretValue`.
- Cần cả hai quyền: một cho secret, một cho key.

**➕ Bổ sung**
**Hiểu sâu hơn**
Secret mặc định mã hoá bằng `aws/secretsmanager` (AWS managed) mà **không chia sẻ cross-account được**. Muốn share phải dùng **customer managed KMS key**. Sau đó cần hai lớp quyền ở account chứa secret: (1) resource policy của secret cho phép principal bên kia gọi `GetSecretValue`; (2) key policy cho phép `kms:Decrypt`. Bên account dev cũng cần IAM policy cho chính role/user của họ.

**Ví dụ**
Resource policy trên secret (account Security 1111...):
```json
{
 "Effect": "Allow",
 "Principal": {"AWS": "arn:aws:iam::222233334444:role/DevApp"},
 "Action": "secretsmanager:GetSecretValue",
 "Resource": "*"
}
```
Statement trong key policy:
```json
{
 "Effect": "Allow",
 "Principal": {"AWS": "arn:aws:iam::222233334444:role/DevApp"},
 "Action": "kms:Decrypt", "Resource": "*",
 "Condition": {"StringEquals": {"kms:ViaService": "secretsmanager.ap-northeast-1.amazonaws.com"}}
}
```

**Tình huống thi**
Account B gọi `GetSecretValue` bị `AccessDeniedException`, secret dùng khoá mặc định. Nguyên nhân: AWS managed key không chia sẻ được. Sửa: chuyển secret sang CMK, cấp key policy + resource policy.

**Bẫy**
RAM không dùng cho Secrets Manager secret trong đáp án thi (theo bài giảng). `kms:ViaService` giữ không cho dùng key ngoài Secrets Manager.

---

### Slide 138 · SSM Parameter Store vs Secrets Manager
![Slide 138](images/slide-0138.png)

**🎙️ Theo bài giảng**
- **Secrets Manager** (đắt hơn, $$$): tự rotate secret bằng Lambda; Lambda có sẵn cho RDS, Redshift, DocumentDB; bắt buộc mã hoá KMS; tích hợp sâu CloudFormation.
- **Parameter Store** ($): API đơn giản; không có rotation sẵn (nhưng có thể tự làm bằng Lambda kích hoạt từ EventBridge); mã hoá KMS là tuỳ chọn (nên lưu được cả giá trị không bí mật); tích hợp CloudFormation; có thể lấy secret của Secrets Manager qua API Parameter Store.

**➕ Bổ sung**
**Hiểu sâu hơn**
Chọn theo câu hỏi: "có cần rotation tự động và tích hợp DB sẵn không?" Có > Secrets Manager. "Chỉ cần lưu cấu hình, vài secret, ngân sách thấp?" > Parameter Store. Parameter Store lưu được cả giá trị không bí mật; Secrets Manager chỉ cho secret. Hai dịch vụ kết nối: Parameter Store đọc secret qua `/aws/reference/secretsmanager/<tên>`, nên ứng dụng chỉ cần một API.

**Ví dụ**
| Dữ liệu | Nơi lưu |
|---|---|
| `LOG_LEVEL=info`, URL service | Parameter Store (Standard) |
| Password DB, xoay mỗi 30 ngày | Secrets Manager |
| API key ít đổi, cần rẻ | Parameter Store SecureString |
| Secret cần chia sẻ cross-account bằng resource policy | Secrets Manager (Parameter Store Standard không có resource policy) |

**Tình huống thi**
"Ứng dụng cần lưu password DB, rotation tự động 30 ngày, chi phí vận hành thấp nhất." Đáp án: Secrets Manager (rotation tích hợp). Sai: Parameter Store + EventBridge + Lambda (đúng chức năng nhưng tự vận hành nhiều hơn).

**Bẫy**
Nếu đề nhấn mạnh "chi phí thấp nhất" và *không* nhắc rotation, chọn Parameter Store.

---

### Slide 139 · SSM Parameter Store vs. Secrets Manager (Rotation)
![Slide 139](images/slide-0139.png)

**🎙️ Theo bài giảng**
- Secrets Manager: một Lambda (có thể được cung cấp sẵn) chạy mỗi 30 ngày, đổi password trong RDS và cập nhật secret.
- Parameter Store: phải tự tạo rule EventBridge chạy theo lịch (ví dụ 30 ngày) gọi Lambda đổi password trong RDS và đổi giá trị parameter. Tự bảo trì, còn Secrets Manager cung cấp sẵn.

**➕ Bổ sung**
**Hiểu sâu hơn**
Rotation ở Secrets Manager là tính năng; ở Parameter Store là việc bạn tự lắp. Lambda rotation cho RDS/Redshift/DocumentDB do AWS cung cấp mẫu sẵn (dạng Serverless Application Repository hoặc tạo tự động từ console). Lambda cần chạy trong VPC để chạm DB và cần đường tới endpoint Secrets Manager (NAT hoặc VPC endpoint).

**Ví dụ**
```
Secrets Manager: schedule 30 ngày ──> Lambda (AWS cung cấp) ──> đổi password trong RDS ──> cập nhật secret

Parameter Store: EventBridge schedule (rate(30 days)) ──> Lambda (bạn viết) ──> đổi password RDS
                                                                        └──> ssm:PutParameter
```
Với Parameter Store bạn tự xử lý lỗi, retry, nhãn phiên bản.

**Tình huống thi**
Hai phương án cùng đạt "đổi password 30 ngày". Đề hỏi "ít công vận hành nhất" > Secrets Manager. Đề hỏi "không tốn thêm phí dịch vụ lưu secret" > Parameter Store + EventBridge + Lambda.

**Bẫy**
Lambda rotation đặt trong VPC mà thiếu đường ra Secrets Manager > rotation timeout. Thêm VPC endpoint `com.amazonaws.<region>.secretsmanager`.

---

## Bài 27 – RDS Security

### Slide 140 · RDS – Security
![Slide 140](images/slide-0140.png)

**🎙️ Theo bài giảng**
- KMS encryption at rest cho EBS volume và snapshot bên dưới.
- **TDE** (Transparent Data Encryption) dành cho Oracle và SQL Server.
- SSL (in-flight) dùng được cho mọi DB. Ép TLS qua parameter group: `rds.force_ssl = 1` (PostgreSQL, SQL Server); `require_secure_transport = ON` (MySQL, MariaDB).
- IAM authentication cho MySQL, PostgreSQL, MariaDB; chỉ là xác thực, phần phân quyền vẫn nằm trong RDS, không phải IAM. Dù vậy tiện cho quản lý user.
- Có thể copy snapshot RDS chưa mã hoá thành snapshot đã mã hoá (thao tác DevOps rất hay dùng).
- CloudTrail không theo dõi được query chạy trong RDS; dùng **Database Activity Streams**.
- Đề có thể gài: TDE cho MySQL, hoặc IAM authentication cho Oracle — đều sai.

**➕ Bổ sung**
**Hiểu sâu hơn**
Bảo mật RDS có bốn tầng. (1) *At rest*: KMS cho storage/snapshot/replica (chọn lúc tạo; DB chưa mã hoá thì muốn mã hoá phải snapshot > copy snapshot bật mã hoá > restore). TDE là cách khác riêng của Oracle/SQL Server. (2) *In transit*: TLS. (3) *Xác thực*: password hoặc IAM database authentication (token 15 phút, dùng trong ứng dụng). (4) *Mạng*: security group, subnet riêng tư. Ngoài ra **Database Activity Streams** (stream gần thời gian thực qua Kinesis) cho audit query.

**Ví dụ**
Mã hoá RDS chưa mã hoá:
```
aws rds create-db-snapshot --db-instance-identifier prod --db-snapshot-identifier s1
aws rds copy-db-snapshot --source-db-snapshot-identifier s1 --target-db-snapshot-identifier s1-enc --kms-key-id alias/rds-key
aws rds restore-db-instance-from-db-snapshot --db-instance-identifier prod-enc --db-snapshot-identifier s1-enc
```
Kết nối IAM auth: `aws rds generate-db-auth-token --hostname ... --port 3306 --username app`.

**Tình huống thi**
"Theo dõi ai chạy câu SQL nào trên DB." CloudTrail không thấy query. Đáp án: Database Activity Streams (hoặc audit log của engine, đẩy CloudWatch Logs). "Ép mọi kết nối dùng SSL": parameter group (`rds.force_ssl`).

**Bẫy**
Read replica của DB đã mã hoá cũng phải mã hoá; replica cross-region cần KMS key ở region đích.

---

## Bài 28 – SSL Encryption, SNI & MITM

### Slide 141 · SSL/TLS – Basics
![Slide 141](images/slide-0141.png)

**🎙️ Theo bài giảng**
- SSL (Secure Sockets Layer) dùng để mã hoá kết nối; TLS (Transport Layer Security) là phiên bản mới hơn. Ngày nay hầu như chỉ dùng TLS nhưng ai cũng gọi là SSL (thầy cũng vậy), nên nghe "SSL" thì hiểu là TLS.
- Public certificate do Certificate Authority (CA) cấp: Comodo, Symantec, GoDaddy, GlobalSign, DigiCert, Let's Encrypt…
- Certificate có ngày hết hạn (do bạn đặt) và phải gia hạn trước khi hết để dịch vụ không gián đoạn.

**➕ Bổ sung**
**Hiểu sâu hơn**
TLS làm ba việc: **mã hoá** (không ai đọc được), **toàn vẹn** (không bị sửa), **xác thực server** (certificate chứng minh bạn nói chuyện đúng website). Chữ ký trên certificate do CA ký; trình duyệt tin sẵn danh sách CA gốc. Hết hạn certificate là nguyên nhân sự cố phổ biến, nên cần tự gia hạn (ACM làm được).

**Ví dụ**
Kiểm tra certificate của một site:
```
openssl s_client -connect www.example.com:443 -servername www.example.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates
```
Kết quả cho biết chủ thể (`CN`), CA phát hành và ngày hết hạn.

**Tình huống thi**
Người dùng thấy cảnh báo "certificate expired" trên ALB. Nguyên nhân khả dĩ: certificate import thủ công vào ACM không tự gia hạn. Sửa dài hạn: chuyển sang certificate do ACM cấp (DNS validation) để tự gia hạn.

**Bẫy**
- "SSL termination ở ALB" vẫn là TLS. Đề dùng "SSL" chỉ là cách gọi.
- Certificate xác nhận *tên miền*, không phải đảm bảo website "an toàn" về nội dung.

---

### Slide 142 · SSL Encryption – How it works
![Slide 142](images/slide-0142.png)

**🎙️ Theo bài giảng**
- Mã hoá bất đối xứng (nền của SSL) rất tốn CPU; mã hoá đối xứng rẻ hơn nhiều. Vì vậy asymmetric chỉ dùng ở bước handshake để trao đổi một symmetric key riêng cho từng client, sau đó hai bên chỉ dùng symmetric.
- Các bước: (1) client gửi hello, cipher suites và một số ngẫu nhiên; (2) server trả server random và SSL certificate (chứa public key); (3) client xác minh certificate; (4) client sinh master key (symmetric), mã hoá bằng public key rồi gửi; (5) server xác minh certificate của client (tuỳ chọn, two-way certificate); (6) server giải mã master key bằng private key; (7) kênh symmetric an toàn được thiết lập.
- Thầy nói đề thi không hỏi chi tiết handshake, nhưng một Solutions Architect Professional nên hiểu ở mức cao.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai loại mã hoá bổ trợ nhau. Bất đối xứng giải bài toán "hai bên chưa quen nhau, làm sao thống nhất một khoá bí mật qua mạng công cộng" nhưng chậm. Đối xứng nhanh nhưng cần khoá chung. TLS dùng bất đối xứng **một lần** ở handshake để thoả thuận khoá phiên, sau đó mọi dữ liệu mã hoá đối xứng. Ý này cũng là nền của **envelope encryption** trong KMS.

**Ví dụ**
```
Client                              Server
  ClientHello (cipher suites) ─────>
  <───── ServerHello + Certificate (public key)
  kiểm tra cert với CA
  tạo session key, mã hoá bằng public key ─────>
  <───── giải mã bằng private key, cả hai có session key
  ═════ dữ liệu mã hoá AES bằng session key ═════
```

**Tình huống thi**
"Vì sao chuyển SSL termination sang ALB (hoặc CloudHSM) giảm tải cho EC2?" Vì bước handshake bất đối xứng tốn CPU nhất; ALB làm thay, EC2 nhận HTTP. Đây là lý do thiết kế ở slide 154-156.

**So sánh**
| | Đối xứng | Bất đối xứng |
|---|---|---|
| Tốc độ | Nhanh | Chậm |
| Số khoá | 1 | Cặp public/private |
| Dùng trong TLS | Dữ liệu | Handshake |

---

### Slide 143 · SSL – Server Name Indication (SNI)
![Slide 143](images/slide-0143.png)

**🎙️ Theo bài giảng**
- SNI giải quyết bài toán nạp nhiều SSL certificate lên một web server để phục vụ nhiều website.
- Là giao thức mới hơn: client nêu hostname muốn kết nối ngay trong handshake đầu; server tìm đúng certificate hoặc trả về certificate mặc định.
- Chạy với **ALB, NLB (thế hệ mới) và CloudFront**; **không chạy với CLB** (thế hệ cũ).
- Ví dụ: ALB có hai certificate cho hai target group (`www.mycorp.com` và `domain1.example.com`); client SNI yêu cầu `www.mycorp.com` thì ALB dùng đúng certificate và chuyển tới đúng target group.
- Nếu dùng CLB thì không thể dùng một CLB cho nhiều ứng dụng; phải có nhiều CLB cho nhiều ASG.

**➕ Bổ sung**
**Hiểu sâu hơn**
Trước SNI, mỗi IP:443 chỉ trình được **một** certificate, vì server chưa biết client muốn website nào lúc bắt đầu handshake. Với SNI, client gửi tên host (`ClientHello` có `server_name`) *trước*, server chọn đúng certificate. Nhờ vậy một ALB/CloudFront phục vụ hàng trăm domain trên cùng IP.

**Ví dụ**
ALB listener 443 gắn 3 certificate: `shop.example.com`, `blog.example.org`, và `*.example.net` (mặc định). Rule theo host-header chuyển tới các target group tương ứng.
```
aws elbv2 add-listener-certificates --listener-arn <arn> --certificates CertificateArn=<acm-arn>
```
Client cũ không hỗ trợ SNI (rất hiếm) nhận certificate mặc định.

**Tình huống thi**
"Chạy 20 website HTTPS, mỗi site một certificate, ít hạ tầng nhất." Đáp án: một ALB (SNI) hoặc CloudFront. Sai: một Classic Load Balancer (CLB chỉ 1 certificate/listener) hoặc 20 CLB.

**So sánh**
| Load balancer | SNI nhiều certificate |
|---|---|
| ALB | Có |
| NLB | Có (listener TLS) |
| CLB | Không |
| CloudFront | Có |

---

### Slide 144 · SSL – Man in the Middle Attacks
![Slide 144](images/slide-0144.png)

**🎙️ Theo bài giảng**
- Với HTTP, một pirate server ở giữa user và server thật có thể chặn, đọc và sửa gói tin theo ý muốn. Trên web hiện nay hầu như không còn HTTP, nhưng nếu còn thì rất dễ bị MITM.
- Với HTTPS, pirate server gửi cho user một SSL certificate giả, giải mã gói từ server thật rồi mã hoá lại (có thể sửa). Nếu máy user chưa bị nhiễm, nó nhận ra certificate giả và từ chối.
- Nhưng nếu pirate server đã xâm nhập máy user và khiến user tin certificate giả, cuộc tấn công thành công.

**➕ Bổ sung**
**Hiểu sâu hơn**
MITM thành công khi kẻ tấn công **đứng được giữa** và **client chịu tin** certificate của nó. Với HTTP không có gì ngăn. Với HTTPS, client kiểm tra certificate: tên miền khớp, do CA tin cậy ký, chưa hết hạn. Certificate giả sẽ báo lỗi, trừ khi máy nạn nhân đã cài sẵn CA độc hại (do malware hoặc do người dùng bỏ qua cảnh báo).

**Ví dụ**
Wi-Fi quán cà phê giả: user mở `http://bank.example.com`. Kẻ tấn công đọc được cookie, mật khẩu. Nếu bank bật HSTS và HTTPS, trình duyệt từ chối HTTP và không chấp nhận certificate không hợp lệ.

**Tình huống thi**
"Đảm bảo dữ liệu giữa user và ứng dụng web không bị chặn đọc/sửa." Đáp án: HTTPS với certificate từ ACM trên ALB/CloudFront; redirect HTTP > HTTPS. Sai: Security group (L3/L4, không mã hoá), WAF (lọc request, không mã hoá).

**Bẫy**
- TLS bảo vệ *đường truyền*, không phải server bị hack.
- Dùng HTTPS nhưng cho phép người dùng "bỏ qua cảnh báo certificate" thì mất tác dụng.

---

### Slide 145 · SSL – Man in the Middle Attack: How to prevent
![Slide 145](images/slide-0145.png)

**🎙️ Theo bài giảng**
1. Không dùng HTTP công khai; dùng HTTPS (SSL/TLS certificate) để nội dung được mã hoá giữa client và server.
2. Dùng DNS có **DNSSEC**. Vector tấn công thứ hai là DNS: server chặn bắt có thể giả mạo phản hồi DNS để đưa client tới server sai; DNSSEC chống việc này.
- Route 53 hỗ trợ DNSSEC cho domain registration, và từ tháng 12/2020 hỗ trợ DNSSEC cho dịch vụ DNS (dùng KMS).
- Hoặc tự chạy DNS server trên EC2 (BIND phổ biến nhất, dnsmasq, KnotDNS, PowerDNS) và cấu hình DNSSEC.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai tuyến phòng thủ. (1) Mã hoá: HTTPS ở mọi nơi, kể cả giữa CloudFront và origin (`Origin protocol policy = HTTPS only`) và ALB đến EC2 nếu cần end-to-end. (2) Tên: kẻ tấn công làm giả câu trả lời DNS để đưa bạn tới server của nó. **DNSSEC** ký số các bản ghi DNS, resolver kiểm tra chữ ký và loại bỏ bản ghi bị giả.

**Ví dụ**
Bật DNSSEC signing cho hosted zone Route 53 bằng KMS key (phải là **asymmetric ECC_NIST_P256**, tạo ở **us-east-1**):
```
aws kms create-key --region us-east-1 --key-spec ECC_NIST_P256 --key-usage SIGN_VERIFY
aws route53 create-key-signing-key --hosted-zone-id Z123 --name ksk1 --key-management-service-arn <arn> --status ACTIVE
aws route53 enable-hosted-zone-dnssec --hosted-zone-id Z123
```
Sau đó đưa bản ghi DS lên registrar của domain.

**Tình huống thi**
"Chống kẻ tấn công giả mạo phản hồi DNS dẫn người dùng đến website giả." Đáp án: bật DNSSEC cho Route 53. Sai: bật HTTPS một mình (vẫn cần, nhưng không ngăn DNS spoofing), Shield (DDoS).

**Bẫy**
Với chữ ký, KMS key cho DNSSEC là **asymmetric**; đây là điểm gắn kết với slide 117.

---

## Bài 29 – AWS Certificate Manager – ACM

### Slide 146 · AWS Certificate Manager (ACM)
![Slide 146](images/slide-0146.png)

**🎙️ Theo bài giảng**
- Hai cách có public SSL certificate trên AWS: tự mua rồi upload lên ACM bằng CLI, hoặc để ACM cấp và tự gia hạn miễn phí.
- ACM nạp certificate lên: Load Balancer (kể cả LB do Elastic Beanstalk tạo), CloudFront distribution, API trên API Gateway. Chỗ nào cần SSL thì thường có tích hợp ACM.
- Luồng: user gọi ALB qua HTTPS, ALB làm **SSL termination** (kết thúc kết nối rồi mở kết nối mới tới backend); ACM cung cấp và duy trì certificate trên ALB; ALB chuyển HTTP private tới EC2 nên EC2 không tốn CPU mã hoá/giải mã.
- Quản lý SSL thủ công rất khổ, nên nên dùng ACM.

**➕ Bổ sung**
**Hiểu sâu hơn**
ACM giải ba việc khó của certificate: **xin** (cấp miễn phí cho public cert), **cài** (tích hợp ALB, NLB, CloudFront, API Gateway, Elastic Beanstalk), **gia hạn** (tự động). Private key của certificate do ACM cấp **không xuất ra được**, nên không cài trực tiếp lên EC2 (trừ certificate "exportable" cho Private CA hoặc loại mới có phí). Vì vậy kiến trúc chuẩn là termination ở dịch vụ AWS.

**Ví dụ**
```
User ──HTTPS──> ALB (cert ACM, SSL termination) ──HTTP──> EC2 trong private subnet
```
```
aws acm request-certificate --domain-name shop.example.com --subject-alternative-names "*.shop.example.com" --validation-method DNS
```
Thêm CNAME mà ACM trả về vào Route 53, vài phút sau certificate `ISSUED`.

**Tình huống thi**
"Cần HTTPS cho ALB, không muốn tự gia hạn." Đáp án: ACM public cert, DNS validation. Sai: mua certificate bên ngoài rồi import (không tự gia hạn), cài trên từng EC2 (khó quản lý, tốn CPU).

**Bẫy**
Cần certificate cài trên EC2 (end-to-end, không termination)? ACM public cert không export được; dùng certificate tự mua hoặc ACM Private CA.

---

### Slide 147 · ACM – Good to know
![Slide 147](images/slide-0147.png)

**🎙️ Theo bài giảng**
- **Public certificate**: phải chứng minh quyền sở hữu domain, bằng DNS validation (thêm bản ghi CNAME) hoặc email validation (thủ công hơn).
- **Private certificate**: cho ứng dụng nội bộ; bạn có Private CA riêng và ứng dụng phải được cấu hình tin certificate của CA đó.
- Gia hạn: tự động với DNS validation miễn là bản ghi CNAME còn trong DNS (cách ưu tiên). Email validation thì mỗi lần gia hạn phải có người duyệt email (thủ công). Certificate tự upload thì phải tự gia hạn rồi upload lại.
- **ACM là dịch vụ theo region**. Ứng dụng toàn cầu có ALB ở nhiều region thì phải cấp certificate ở từng region; **không copy** certificate giữa các region được. CloudFront là global nên không cần làm vậy.

**➕ Bổ sung**
Certificate cho CloudFront phải được yêu cầu/import ở region us-east-1.

**Hiểu sâu hơn**
Validation chứng minh bạn sở hữu domain. DNS validation: ACM đưa một bản ghi CNAME; bản ghi này **ở lại** thì ACM tự gia hạn mãi. Email validation gửi mail tới `admin@`, `hostmaster@`... và cần người bấm duyệt mỗi lần gia hạn. Với Route 53, console có nút "Create record in Route 53".

**Ví dụ**
ACM là dịch vụ theo region. Hệ thống có ALB ở `ap-northeast-1` và `us-west-2` cần **hai** certificate riêng. CloudFront cần certificate ở **us-east-1**, dù user và origin ở đâu.
```
aws acm request-certificate --region us-east-1 --domain-name cdn.example.com --validation-method DNS
```

**Tình huống thi**
"Certificate trên CloudFront không xuất hiện trong danh sách khi cấu hình." Nguyên nhân: certificate tạo ở region khác us-east-1. "Certificate gia hạn thất bại": thường do CNAME validation bị xoá khỏi DNS, hoặc dùng email validation không ai duyệt.

**So sánh**
| | DNS validation | Email validation |
|---|---|---|
| Tự gia hạn | Có (nếu CNAME còn) | Cần người duyệt |
| Phù hợp | Đa số | Khi không sửa được DNS |

**Bẫy**
ACM có thể tự gia hạn cert của nó, nhưng cert bạn import thì không.

---

### Slide 148 · AWS Private CA
![Slide 148](images/slide-0148.png)

**🎙️ Theo bài giảng**
- Private Certificate Authority: certificate chỉ được tin trong nội bộ tổ chức.
- Website công khai → ACM public cert. TLS nội bộ, mutual TLS (mTLS), IoT → Private CA.
- Dùng cho: MSK client certificate, IAM Roles Anywhere, EKS…
- Certificate cấp qua Private CA được gia hạn tự động.
- Chia sẻ một CA cho account khác bằng AWS RAM.

**➕ Bổ sung**
**Hiểu sâu hơn**
Private CA cho bạn một "CA riêng": phát hành certificate cho server nội bộ, thiết bị, người dùng; **không có trong trust store của trình duyệt** nên chỉ máy nào cài root CA của bạn mới tin. Phân cấp: root CA (offline/ít dùng) > subordinate CA > certificate. Dùng **mTLS** khi *cả hai phía* chứng minh danh tính bằng certificate.

**Ví dụ**
```
Microservice A ──mTLS (cert từ Private CA)──> Microservice B
Thiết bị IoT (cert) ──> IoT Core / API Gateway mutual TLS
On-premises server ──IAM Roles Anywhere (cert Private CA)──> assume IAM role
```
```
aws acm-pca issue-certificate --certificate-authority-arn <arn> --csr fileb://csr.pem \
  --signing-algorithm SHA256WITHRSA --validity Value=365,Type=DAYS
```
Chia sẻ CA cho account khác bằng AWS RAM, tạo certificate ở nhiều account từ một CA.

**Tình huống thi**
"Các dịch vụ nội bộ cần mTLS với certificate do tổ chức tự quản lý, không phải public." Đáp án: AWS Private CA. "Website công khai" > ACM public certificate (miễn phí). 

**Bẫy**
Private CA có phí cố định hàng tháng theo CA; public cert của ACM miễn phí.

---

## Bài 30 – CloudHSM

### Slide 149 · CloudHSM
![Slide 149](images/slide-0149.png)

**🎙️ Theo bài giảng**
- KMS: AWS quản lý phần mềm mã hoá và khoá. CloudHSM: AWS chỉ cấp phát phần cứng mã hoá.
- Thiết bị chuyên dụng (HSM = Hardware Security Module). Bạn tự quản lý hoàn toàn khoá (bảo mật, bảo trì, backup); AWS không khôi phục được nếu bạn mất khoá.
- Chống phá hủy vật lý (tamper resistant), đạt FIPS 140-2 Level 3: nếu ai mở thiết bị thì sẽ phát hiện được.
- Hỗ trợ symmetric và asymmetric (khoá SSL/TLS), hữu ích cho SSL/TLS offloading.
- Không có free tier. Phải dùng **CloudHSM Client** software (không qua API call thông thường).
- Redshift hỗ trợ CloudHSM cho mã hoá database và quản lý khoá.
- Hợp với SSE-C: dùng CloudHSM để sinh khoá tự cung cấp cho S3 là mẫu rất phổ biến.

**➕ Bổ sung**
**Hiểu sâu hơn**
KMS dùng HSM chung của AWS (multi-tenant) và bạn tin AWS vận hành. CloudHSM cho bạn **HSM riêng** (single-tenant) trong VPC; AWS chỉ lo phần cứng, nguồn điện, kết nối. Bạn giữ **crypto officer** và **crypto user**, AWS không thể đọc khoá. Hệ quả hai mặt: kiểm soát tuyệt đối, nhưng **mất credential admin là mất khoá**; backup do bạn quản.

**Ví dụ**
Dùng CloudHSM khi:
- Hợp đồng bắt buộc HSM dành riêng, FIPS 140-2 Level 3.
- Cần PKCS#11, JCE hoặc CNG (ví dụ ứng dụng ký giao dịch).
- Offload SSL private key cho web server.
- Oracle TDE: khoá master giữ trong HSM.

**Tình huống thi**
"Công ty cần tự quản lý khoá mã hoá trong thiết bị phần cứng single-tenant, AWS không được truy cập khoá." Đáp án: CloudHSM. Sai: KMS customer managed key (HSM chung, AWS vận hành), KMS BYOK.

**So sánh nhanh**
| | KMS | CloudHSM |
|---|---|---|
| Quản lý | AWS | Bạn |
| Tenancy | Multi-tenant | Single-tenant |
| Giao diện | KMS API, IAM | PKCS#11, JCE, CNG |
| Mất khoá | AWS lo bền vững | Bạn lo backup |

---

### Slide 150 · CloudHSM Diagram
![Slide 150](images/slide-0150.png)

**🎙️ Theo bài giảng**
- AWS quản lý phần cứng; bạn có thiết bị riêng. Kết nối giữa CloudHSM client và thiết bị được mã hoá (SSL).
- IAM chỉ dùng để tạo, mô tả, xoá (CRUD) HSM cluster.
- Mọi thứ bên trong cluster do bạn quản lý bằng CloudHSM software: quản lý khoá (CRUD) và quản lý user. Gần giống AWS cho bạn database còn bạn tự quản user trong đó.

**➕ Bổ sung**
**Hiểu sâu hơn**
Có hai mặt phẳng quản lý. **Control plane** (IAM, AWS API): tạo cluster, thêm/xoá HSM, tạo backup. **Data plane** (bên trong HSM): tạo user, tạo khoá, ký/mã hoá, qua CloudHSM client và các thư viện PKCS#11/JCE/OpenSSL. IAM **không** cấp quyền dùng khoá; user HSM nội bộ làm việc đó. HSM nằm trong subnet riêng của VPC bạn (ENI), nên chỉ truy cập được từ mạng của bạn.

**Ví dụ**
```
aws cloudhsmv2 create-cluster --hsm-type hsm2m.medium --subnet-ids subnet-a subnet-b
aws cloudhsmv2 create-hsm --cluster-id cluster-123 --availability-zone ap-northeast-1a
```
Sau đó, trên EC2 chạy `cloudhsm-cli` để đăng nhập và tạo user bên trong.

**Tình huống thi**
"Ai được dùng khoá trong CloudHSM?" Câu trả lời: user được tạo *trong HSM*, không phải IAM. Nếu đề muốn dùng IAM để kiểm soát quyền dùng khoá, đó là KMS.

**Bẫy**
Hai bên: IAM chỉ điều khiển *cluster*, không phải *khoá*.

---

### Slide 151 · CloudHSM – High Availability
![Slide 151](images/slide-0151.png)

**🎙️ Theo bài giảng**
- Tạo cluster CloudHSM trải trên nhiều AZ để tăng availability và durability.
- Mẫu cổ điển: hai HSM ở hai AZ ghép thành cluster, client truy cập cả hai; mất một AZ vẫn còn AZ kia.

**➕ Bổ sung**
**Hiểu sâu hơn**
Một cluster nhiều HSM tự đồng bộ khoá. Client SDK cân bằng tải và chuyển sang HSM còn sống. Một HSM duy nhất là **single point of failure**: nếu HSM hỏng và chưa có backup mới, bạn mất khoá. AWS khuyến nghị tối thiểu 2 HSM ở 2 AZ cho môi trường production.

**Ví dụ**
```
VPC
 ├─ AZ-a: private subnet ── HSM 1 ┐
 └─ AZ-c: private subnet ── HSM 2 ┴ Cluster (đồng bộ khoá)
App (EC2/ASG ở cả 2 AZ) ──> CloudHSM client ──> cả hai HSM
```
Backup tự động được lưu mã hoá trong S3 do AWS quản; restore cluster mới từ backup.

**Tình huống thi**
"Ứng dụng dùng CloudHSM phải chịu được mất một AZ." Đáp án: thêm HSM ở AZ thứ hai trong cùng cluster. Sai: một HSM + Multi-AZ cho ứng dụng, một HSM ở mỗi region mà không đồng bộ khoá.

**Bẫy**
Cross-region: dùng backup copy sang region khác và tạo cluster mới từ backup; không tự "stretch" cluster ra hai region.

---

### Slide 152 · CloudHSM vs. KMS (1)
![Slide 152](images/slide-0152.png)

**🎙️ Theo bài giảng**
- Tenancy: KMS multi-tenant, CloudHSM single-tenant.
- Chuẩn: cả hai FIPS 140-2 Level 3.
- Master key: KMS có AWS owned, AWS managed, customer managed; CloudHSM chỉ có customer managed.
- Loại khoá: cả hai có symmetric, asymmetric, digital signing; CloudHSM có thêm hashing.
- Truy cập khoá: KMS theo region (có KMS key replication); CloudHSM triển khai trong VPC, chia sẻ giữa VPC qua VPC peering.
- Tăng tốc mật mã: KMS không; CloudHSM có SSL/TLS acceleration và Oracle TDE acceleration.
- Truy cập và xác thực: KMS dùng IAM; CloudHSM bạn tự tạo user và quản lý quyền trong thiết bị.

**➕ Bổ sung**
**Hiểu sâu hơn**
Cách nhớ: KMS = "dịch vụ quản lý khoá, đa người thuê, tích hợp IAM và hầu hết dịch vụ AWS". CloudHSM = "thiết bị HSM riêng, bạn làm chủ, tích hợp bằng SDK chuẩn". Chuẩn tuân thủ giống nhau (FIPS 140-2 Level 3 theo bài giảng), điểm khác là *ai nắm quyền* và *cách truy cập*.

**Ví dụ**
| Yêu cầu của đề | Chọn |
|---|---|
| Bật SSE-KMS cho S3/EBS/RDS, ít quản lý | KMS |
| Hợp đồng cấm "multi-tenant HSM" | CloudHSM |
| Cần hashing/ký số bằng PKCS#11 | CloudHSM |
| Cần tăng tốc SSL/TLS, Oracle TDE | CloudHSM |
| Replicate khoá nhiều region | KMS multi-Region keys |

**Tình huống thi**
"Dịch vụ chạy trong VPC cần dùng CloudHSM từ VPC khác." CloudHSM nằm trong VPC, truy cập chéo VPC qua **VPC peering** (theo bài giảng). KMS thì là dịch vụ regional, truy cập từ bất kỳ đâu có credential.

**Bẫy**
Đề hay đặt "single-tenant" > CloudHSM, "AWS managed/ít vận hành" > KMS.

---

### Slide 153 · CloudHSM vs. KMS (2)
![Slide 153](images/slide-0153.png)

**🎙️ Theo bài giảng**
- High availability: KMS tích hợp sẵn; CloudHSM phải tự thêm nhiều HSM trên các AZ.
- Audit: cả hai có CloudTrail và CloudWatch; CloudHSM có thêm hỗ trợ MFA.
- Free tier: KMS có, CloudHSM không.

**➕ Bổ sung**
**Hiểu sâu hơn**
HA: KMS tự bền vững nhiều AZ; CloudHSM bạn tự thêm HSM. Audit: cả hai ghi log (CloudTrail ghi các lệnh control plane của CloudHSM, audit log nội bộ HSM đẩy CloudWatch Logs). Giá: KMS tính theo key và request; CloudHSM tính theo giờ cho từng HSM, nên tốn cố định dù không dùng.

**Ví dụ**
Startup nhỏ cần mã hoá S3 và RDS tuân thủ SOC 2: dùng KMS, chi phí rất thấp. Ngân hàng có yêu cầu HSM riêng: CloudHSM, trả theo giờ cho mỗi HSM (cụm 2 HSM chạy liên tục tốn đáng kể hơn nhiều).

**Tình huống thi**
"Giải pháp rẻ nhất để mã hoá dữ liệu at rest, không có yêu cầu HSM riêng." > KMS. "Cần MFA khi quản lý khoá, tuân thủ kiểm soát nội bộ" > CloudHSM hỗ trợ MFA cho quản trị khoá (theo bài giảng). Phương án sai: dùng CloudHSM cho mọi workload "cho chắc" (đắt, nhiều việc).

**Bẫy**
CloudHSM không có free tier. Nhiều người nhớ nhầm là dịch vụ tính theo request như KMS.

---

## Bài 31 – Solution Architecture – SSL on ELB

### Slide 154 · Solution Architecture: SSL on ALB
![Slide 154](images/slide-0154.png)

**🎙️ Theo bài giảng**
- Kiến trúc cổ điển: Auto Scaling group sau ALB; ALB nạp SSL certificate từ ACM. User vào ALB bằng HTTPS, ALB nói chuyện với EC2 bằng HTTP. Đơn giản, scale tốt, rất phổ biến.

**➕ Bổ sung**
**Hiểu sâu hơn**
Đây là mẫu "mặc định" cho web app: kết thúc TLS tại ALB. Certificate ở ACM, tự gia hạn; EC2 trong private subnet chỉ nhận HTTP từ security group của ALB. Lợi ích: không cần quản lý khoá trên instance, CPU EC2 dành cho ứng dụng. Nếu yêu cầu mã hoá cả chặng trong VPC (compliance), cấu hình ALB nói HTTPS tới target (certificate self-signed trên target vẫn dùng được, ALB không kiểm tra hạn).

**Ví dụ**
```
Route 53 ─> ALB :443 (ACM cert) ──HTTP:80──> ASG (EC2, private subnet)
                SG-ALB: 443 từ 0.0.0.0/0
                SG-EC2: 80 từ SG-ALB
```
Thêm listener 80 redirect:
```
aws elbv2 create-listener --load-balancer-arn <arn> --protocol HTTP --port 80 \
  --default-actions Type=redirect,RedirectConfig='{Protocol=HTTPS,Port=443,StatusCode=HTTP_301}'
```

**Tình huống thi**
"Ứng dụng web cần HTTPS, tự gia hạn, tối thiểu tác vụ vận hành." Đáp án này. Sai: cài certificate trên mỗi EC2.

---

### Slide 155 · Solution Architecture: SSL on web server EC2 instances
![Slide 155](images/slide-0155.png)

**🎙️ Theo bài giảng**
- Đôi khi muốn SSL ngay trên EC2: NLB nhận TCP, ASG phía sau thực hiện HTTPS ở mức instance.
- Các instance phải lấy certificate: ví dụ user data lúc boot lấy SSL private key từ SSM Parameter Store rồi cài lên EC2; EC2 cần IAM role tương ứng.
- Nhược điểm: mã hoá/giải mã SSL tốn CPU của EC2; phải lấy certificate ra khỏi Parameter Store nên có rủi ro nếu ai đó SSH được vào instance.

**➕ Bổ sung**
**Hiểu sâu hơn**
Dùng khi cần **TLS đầu cuối đến tận instance** (ví dụ quy định "traffic không được ở dạng plaintext trong VPC") hoặc cần giao thức không phải HTTP. NLB ở chế độ **TCP passthrough** nên không giải mã; certificate và private key phải nằm trên instance. Vì thế phải đưa key vào an toàn lúc khởi động và chấp nhận rủi ro key nằm trên đĩa/RAM instance.

**Ví dụ**
```
Client ─TLS─> NLB (TCP 443, passthrough) ─TLS─> EC2 (nginx giữ cert)
User data lúc boot:
  aws ssm get-parameter --name /shop/prod/tls-key --with-decryption --query Parameter.Value --output text > /etc/ssl/private/site.key
  chmod 600 /etc/ssl/private/site.key
```
Role của EC2 cần `ssm:GetParameter` và `kms:Decrypt`.

**Tình huống thi**
"Cần TLS kết thúc ở instance, không dùng ACM; cách an toàn để phân phối private key?" Parameter Store/Secrets Manager (SecureString) + IAM role. Sai: nhét key vào AMI hoặc user data dạng plaintext (lộ qua IMDS/console).

**Bẫy**
ACM public cert không export được; trường hợp này cần certificate mua ngoài hoặc Private CA.

---

### Slide 156 · Solution Architecture: CloudHSM – SSL Offloading
![Slide 156](images/slide-0156.png)

**🎙️ Theo bài giảng**
- Cùng kiến trúc NLB + EC2 HTTPS, nhưng đẩy phần mã hoá SSL sang CloudHSM (SSL acceleration), để tiết kiệm tài nguyên EC2.
- Web server hỗ trợ: NGINX, Apache, IIS trên Windows Server.
- Bảo mật thêm: SSL private key không bao giờ rời thiết bị HSM.
- Phải tạo một **cryptographic user (CU)** trên CloudHSM; EC2 dùng user này (ví dụ lưu username/password trong SSM Parameter Store).
- Thầy đánh giá đây là một trong những cách an toàn và tiện nhất.

**➕ Bổ sung**
**Hiểu sâu hơn**
Vấn đề của slide 155: mỗi handshake tốn CPU instance, và private key nằm trên máy. CloudHSM giải cả hai: web server (NGINX, Apache, IIS) dùng thư viện (OpenSSL engine / PKCS#11 / CNG) để **uỷ nhiệm phép toán ký/giải mã** cho HSM. Private key được tạo hoặc import vào HSM và **không rời khỏi** nó.

**Ví dụ**
```
Client ─TLS─> NLB ─> EC2 (nginx + CloudHSM client/OpenSSL dynamic engine)
                          └──(phép toán RSA private key)──> CloudHSM cluster (2 AZ)
```
EC2 đăng nhập HSM bằng crypto user (CU); credential của CU lưu trong Secrets Manager hoặc Parameter Store.

**Tình huống thi**
"Web server cần TLS đầu cuối, private key không được lộ trên instance, và giảm tải CPU." Đáp án: CloudHSM SSL offload. Sai: KMS (không có API để làm TLS handshake), ACM (không export), lưu key trong Parameter Store (key vẫn nằm trên instance khi chạy).

**So sánh**
| Cách | Key nằm ở | Tải CPU EC2 |
|---|---|---|
| ALB + ACM | AWS | Không |
| EC2 tự giữ cert | Instance | Cao |
| CloudHSM offload | HSM | Thấp |

---

## Bài 32 – S3 Security

### Slide 157 · S3 Encryption for Objects
![Slide 157](images/slide-0157.png)

**🎙️ Theo bài giảng**
- **SSE-S3**: khoá do AWS xử lý và quản lý; là mặc định cho mọi object mới từ tháng 1/2023.
- **SSE-KMS**: dùng KMS quản lý khoá.
  - Mọi API call hiện trong KMS nên việc dùng khoá xuất hiện trong CloudTrail, hữu ích cho audit.
  - An toàn khi bucket/object bị public: object mã hoá SSE-KMS không đọc được vì user ẩn danh không có quyền trên KMS key.
  - Khi `PutObject` với SSE-KMS phải có quyền `kms:GenerateDataKey`.
- **DSSE-KMS**: mã hoá hai lớp bằng KMS key, chỉ cần khi tuân thủ nghiêm ngặt.
- **SSE-C**: bạn quản lý khoá, truyền cho S3 và việc mã hoá diễn ra phía server.
- **Client-side encryption**: bạn quản lý khoá và tự mã hoá/giải mã phía client.
- **Glacier**: mọi dữ liệu mặc định được mã hoá AES-256, khoá do AWS kiểm soát.
- Đổi default encryption chỉ áp dụng cho object **mới**; muốn mã hoá lại object cũ thì dùng S3 Batch Operations.

**➕ Bổ sung**
**Hiểu sâu hơn**
Câu hỏi quyết định là "**ai giữ khoá, ai mã hoá**".
| Kiểu | Ai giữ khoá | Ai mã hoá | Ghi chú |
|---|---|---|---|
| SSE-S3 | AWS (S3) | S3 | Mặc định, không phí |
| SSE-KMS | KMS (bạn quản key policy) | S3 | Có audit CloudTrail, giới hạn request KMS |
| SSE-C | Bạn gửi khoá mỗi request | S3 | Bắt buộc HTTPS, S3 không lưu khoá |
| Client-side | Bạn | Client | S3 chỉ thấy ciphertext |

**Ví dụ**
Ép mọi upload dùng SSE-KMS bằng bucket policy:
```json
{
 "Effect": "Deny", "Principal": "*", "Action": "s3:PutObject",
 "Resource": "arn:aws:s3:::my-bucket/*",
 "Condition": {"StringNotEquals": {"s3:x-amz-server-side-encryption": "aws:kms"}}
}
```
Bật **S3 Bucket Key** để giảm số lần gọi KMS (và chi phí) với SSE-KMS khi traffic lớn.

**Tình huống thi**
"Mọi lần truy cập khoá phải được audit, và chỉ nhóm X giải mã được." Đáp án: SSE-KMS với CMK + key policy. "Công ty muốn tự giữ khoá, AWS không bao giờ thấy" > client-side hoặc SSE-C. Sai: SSE-S3 (không audit riêng, không phân quyền theo khoá).

**Bẫy**
Throttle KMS khi nhiều request/giây (quota theo region): dùng Bucket Key hoặc tăng quota. Copy cross-account object SSE-KMS cần quyền trên cả hai key.

---

### Slide 158 · S3 Batch – Object Encryption
![Slide 158](images/slide-0158.png)

**🎙️ Theo bài giảng**
- S3 Batch Operations: thực hiện thao tác hàng loạt trên object có sẵn bằng một yêu cầu (ví dụ mã hoá các object chưa mã hoá).
- Quy trình: **S3 Inventory** lấy danh sách object và metadata (chọn trường tùy chọn Encryption Status) → **Athena** lọc ra object chưa mã hoá → đưa danh sách cho **S3 Batch Operations** để mã hoá.
- Job của S3 Batch phải có quyền trên bucket và trên KMS key.

**➕ Bổ sung**
**Hiểu sâu hơn**
Bật default encryption chỉ ảnh hưởng object **mới**. Object cũ giữ nguyên trạng thái. Để "làm sạch" kho cũ, S3 Batch Operations chạy một thao tác (copy-in-place, tag, restore...) trên danh sách object do bạn đưa (manifest từ S3 Inventory hoặc CSV). Với mã hoá, dùng thao tác **Copy** ghi đè chính object với mã hoá mới.

**Ví dụ**
```
S3 Inventory (có trường EncryptionStatus) ──> Athena (WHERE encryption_status = 'NOT-SSE')
        ──> manifest CSV ──> S3 Batch Operations (Copy, SSE-KMS) ──> báo cáo hoàn thành
```
```sql
SELECT bucket, key FROM inventory WHERE encryption_status = 'NOT-SSE';
```
IAM role của job cần `s3:GetObject`, `s3:PutObject`, `kms:GenerateDataKey`.

**Tình huống thi**
"Hàng triệu object trong bucket chưa mã hoá, cần mã hoá với ít công sức nhất." Đáp án: bật default encryption + S3 Batch Operations (copy) theo manifest từ S3 Inventory. Sai: viết script `aws s3 cp` tuần tự (chậm, khó theo dõi), chỉ bật default encryption (không đổi object cũ).

**Bẫy**
Versioning bật: copy-in-place tạo version mới, version cũ chưa mã hoá vẫn còn; dọn bằng lifecycle nếu cần.

---

### Slide 159 · Encryption in transit (SSL / TLS)
![Slide 159](images/slide-0159.png)

**🎙️ Theo bài giảng**
- S3 có hai endpoint: HTTP (không mã hoá) và HTTPS (mã hoá khi truyền, là cái client dùng mặc định).
- Dùng được cả hai nhưng khuyến nghị HTTPS; **bắt buộc HTTPS khi dùng SSE-C**.
- Ép HTTPS: bucket policy với điều kiện `aws:SecureTransport`.

**➕ Bổ sung**
```json
{ "Effect": "Deny", "Principal": "*", "Action": "s3:*",
  "Resource": ["arn:aws:s3:::my-bucket", "arn:aws:s3:::my-bucket/*"],
  "Condition": { "Bool": { "aws:SecureTransport": "false" } } }
```

**Hiểu sâu hơn**
Mã hoá in transit bảo vệ dữ liệu trên đường. S3 mở cả HTTP và HTTPS; **không** tự chặn HTTP. Cách ép: bucket policy `Deny` khi `aws:SecureTransport = false`. Lưu ý "deny rõ ràng luôn thắng allow", nên dù IAM cho phép, request HTTP vẫn bị từ chối.

**Ví dụ**
Với `aws s3 cp`, CLI mặc định dùng HTTPS. Lỗi phổ biến khi kiểm thử: dùng `curl http://...s3.amazonaws.com/obj` nhận `403 AccessDenied` sau khi thêm policy, chứng tỏ policy hoạt động.
Có thể thêm yêu cầu phiên bản TLS tối thiểu:
```json
"Condition": {"NumericLessThan": {"s3:TlsVersion": "1.2"}}
```

**Tình huống thi**
"Đảm bảo mọi kết nối tới bucket đều mã hoá trên đường truyền." Đáp án: bucket policy deny `aws:SecureTransport=false`. Sai: bật SSE-S3 (mã hoá at rest, không bảo vệ đường truyền), VPC endpoint (không ép TLS).

**So sánh**
| Mục tiêu | Cơ chế |
|---|---|
| Mã hoá khi lưu | SSE-S3/KMS/C |
| Mã hoá khi truyền | HTTPS + `aws:SecureTransport` |

---

### Slide 160 · Events in S3 Buckets
![Slide 160](images/slide-0160.png)

**🎙️ Theo bài giảng**
- **S3 Access Logs**: ghi chi tiết mọi request vào bucket, giao sang một bucket khác; có thể mất vài giờ, có thể không đầy đủ (best effort theo tài liệu).
- **S3 Event Notifications**: nhận thông báo khi có sự kiện (tạo object, xoá object, restore, replication…). Đích: SNS, SQS, Lambda. Thường giao trong vài giây, đôi khi mất một hai phút. Bật versioning thì mỗi object đều có thông báo; không bật versioning thì nếu hai lần ghi cùng object xảy ra đồng thời có thể chỉ nhận một thông báo.
- **Trusted Advisor**: kiểm tra quyền bucket (ví dụ bucket có public không).
- **EventBridge**: phải bật CloudTrail object-level logging cho S3 trước; target có thể là Lambda, SQS, SNS…

**➕ Bổ sung**
**Hiểu sâu hơn**
Bốn cách "biết chuyện gì xảy ra với bucket" khác nhau về độ chi tiết và độ trễ: **Access Logs** (mọi request, giao muộn, best effort, ghi sang bucket khác) cho phân tích lưu lượng; **Event Notifications** (sự kiện đối tượng, vài giây) để kích hoạt xử lý; **CloudTrail data events** (ai làm gì, chính xác, có phí) cho audit; **EventBridge** (lọc nâng cao, nhiều đích).

**Ví dụ**
Ảnh upload lên `uploads/` kích Lambda tạo thumbnail:
```
aws s3api put-bucket-notification-configuration --bucket my-bucket --notification-configuration '{
 "LambdaFunctionConfigurations":[{"LambdaFunctionArn":"arn:aws:lambda:...:function:thumb",
  "Events":["s3:ObjectCreated:*"],"Filter":{"Key":{"FilterRules":[{"Name":"prefix","Value":"uploads/"}]}}}]}'
```
Lambda cần resource policy cho `s3.amazonaws.com` invoke.

**Tình huống thi**
"Cần biết user cụ thể nào xoá object." Đáp án: CloudTrail S3 data events. Access Logs có `requester` nhưng chậm và không bảo đảm đầy đủ. "Xử lý file ngay khi vào bucket" > Event Notifications/EventBridge.

**Bẫy**
- Không dùng chung bucket nguồn và đích cho access logs (vòng lặp).
- Event Notifications gốc chỉ có SNS/SQS/Lambda; muốn đích khác hoặc lọc phức tạp thì dùng EventBridge.

---

### Slide 161 · S3 Security
![Slide 161](images/slide-0161.png)

**🎙️ Theo bài giảng**
- **User-based**: IAM policy cho user, cho phép truy cập một bucket cụ thể.
- **Resource-based**: bucket policy (quy tắc cấp bucket, rất hữu ích cho cross-account vì account kia không phải assume role và bỏ quyền hiện có), object ACL (chi tiết hơn), bucket ACL (ít dùng).
- Thầy nói đề thi hầu như không hỏi ACL, chỉ hỏi bucket policy.

**➕ Bổ sung**
**Hiểu sâu hơn**
Quyết định truy cập S3: IAM policy (bên danh tính) + bucket policy/ACL (bên tài nguyên) + Block Public Access + SCP/VPC endpoint policy. Nguyên tắc: **explicit deny thắng**; trong cùng account, chỉ cần *một* bên cho phép (IAM hoặc bucket policy) và không bên nào deny; cross-account cần **cả hai** bên cho phép.

**Ví dụ**
Cho role ở account B ghi vào bucket của account A:
```json
{ "Effect":"Allow",
  "Principal":{"AWS":"arn:aws:iam::222233334444:role/Uploader"},
  "Action":["s3:PutObject"],
  "Resource":"arn:aws:s3:::a-bucket/inbox/*" }
```
Role B cũng cần IAM policy cho `s3:PutObject` trên bucket đó.

**Tình huống thi**
"Cho nhiều account truy cập một bucket, quản lý ở một nơi duy nhất." Đáp án: bucket policy (resource-based). Sai: tạo role trong A và buộc mọi account assume (được, nhưng nhiều việc hơn).

**So sánh**
| | IAM policy | Bucket policy |
|---|---|---|
| Gắn vào | User/role/group | Bucket |
| Có `Principal` | Không | Có |
| Cross-account | Cần thêm bucket policy | Cấp trực tiếp |

**Bẫy**
Object ACL chỉ nên dùng khi bắt buộc; bucket tạo mới mặc định tắt ACL (Bucket owner enforced).

---

### Slide 162 · S3 Bucket Policies
![Slide 162](images/slide-0162.png)

**🎙️ Theo bài giảng**
- Bucket policy dùng để: cấp quyền public, ép object phải mã hoá khi upload, cấp quyền cho account khác (cross-account).
- Các điều kiện cần nhớ:
  - `SourceIp`: theo public IP hoặc Elastic IP.
  - `VpcSourceIp`: theo private IP, chỉ khi truy cập qua VPC endpoint.
  - Source VPC / Source VPC Endpoint: theo VPC hay VPC endpoint, không theo IP; chỉ hoạt động với VPC endpoint.
  - CloudFront Origin Identity: chỉ distribution có origin identity được truy cập.
  - MFA.
- Có link tài liệu ví dụ bucket policy trên slide để xem thêm.

**➕ Bổ sung**
**Hiểu sâu hơn**
Điều kiện nào cũng dựa trên "request đến từ đâu/thế nào". Chọn nhầm khoá điều kiện là lỗi phổ biến: `aws:SourceIp` chỉ nhìn **public IP**; truy cập qua gateway VPC endpoint thì địa chỉ nguồn là private nên `SourceIp` không còn khớp. Khi đó dùng `aws:SourceVpce` hoặc `aws:SourceVpc`.

**Ví dụ**
Chỉ cho phép đọc từ một VPC endpoint:
```json
{ "Effect":"Deny","Principal":"*","Action":"s3:*",
  "Resource":["arn:aws:s3:::secure-bkt","arn:aws:s3:::secure-bkt/*"],
  "Condition":{"StringNotEquals":{"aws:SourceVpce":"vpce-0abc123"}} }
```
Cấp quyền cho cả Organization:
```json
"Condition":{"StringEquals":{"aws:PrincipalOrgID":"o-abc123"}}
```
Ép upload có mã hoá: `s3:x-amz-server-side-encryption`.

**Tình huống thi**
"Chỉ cho phép truy cập bucket từ mạng công ty (dải IP public) và từ VPC của app." Đáp án: Deny khi `NotIpAddress aws:SourceIp` **và** không phải `aws:SourceVpce` (hoặc dùng hai statement Allow tương ứng). Sai: dùng `SourceIp` cho EC2 qua endpoint.

**So sánh**
| Điều kiện | Dùng khi |
|---|---|
| `aws:SourceIp` | Client có public IP/Elastic IP |
| `aws:VpcSourceIp` | Private IP, qua VPC endpoint |
| `aws:SourceVpce` | Một endpoint cụ thể |
| `aws:SourceVpc` | Mọi endpoint của VPC |

---

### Slide 163 · S3 pre-signed URLs
![Slide 163](images/slide-0163.png)

**🎙️ Theo bài giảng**
- Tạo pre-signed URL bằng SDK hoặc CLI, cho cả download lẫn upload.
- URL được ký bằng credential IAM của người tạo; ai có URL đều có quyền y hệt người tạo cho thao tác GET (tải xuống) / PUT (tải lên).
- Hết hạn mặc định 3600 giây, đổi bằng tham số `--expires-in [giây]`.
- Ví dụ: chỉ user đã đăng nhập mới tải video trả phí; danh sách user thay đổi liên tục tải file qua URL sinh động; cho phép user tạm thời upload một file lên đúng vị trí trong bucket rồi không còn quyền.

**➕ Bổ sung**
**Hiểu sâu hơn**
Pre-signed URL "cho mượn" quyền của người tạo, có thời hạn. Nếu người tạo là IAM role tạm (STS), URL **hết hạn sớm hơn** khi credential hết hạn, dù bạn đặt `expires-in` dài. Không có bước xác thực thêm: bất kỳ ai cầm URL đều dùng được, nên giữ thời hạn ngắn và URL kín.

**Ví dụ**
```
aws s3 presign s3://my-bucket/report.pdf --expires-in 900
```
Upload: backend gọi `generate_presigned_url('put_object', Params={'Bucket':..., 'Key':...}, ExpiresIn=300)` rồi trả URL cho browser, browser `PUT` thẳng lên S3, không đi qua server.
```
Browser ─1. xin URL─> API (Lambda) ─2. presign─> trả URL
Browser ─3. PUT trực tiếp─> S3
```

**Tình huống thi**
"Cho user (không có tài khoản AWS) tải một file riêng tư trong 10 phút." Đáp án: pre-signed URL. Sai: bucket public (ai cũng đọc), IAM user cho từng người (không mở rộng được), CloudFront signed URL (cũng hợp lệ nếu đề có CloudFront và cần giới hạn theo edge/IP; xem đề).

**So sánh**
| | S3 pre-signed URL | CloudFront signed URL/cookie |
|---|---|---|
| Phục vụ | Trực tiếp từ S3 | Qua CDN, cache |
| Dùng cho | Một object, upload/download | Nhiều file (cookie), nội dung phân phối |

**Bẫy**
Người tạo URL mất quyền (bị xoá policy) thì URL ngừng hoạt động.

---

### Slide 164 · VPC Endpoint Gateway for S3
![Slide 164](images/slide-0164.png)

**🎙️ Theo bài giảng**
- EC2 ở public subnet truy cập S3: đi qua internet gateway bằng public IP, ra internet công cộng tới S3. Bucket policy có thể lọc bằng `aws:SourceIp` (public hay Elastic IP).
- EC2 ở private subnet: có thể đi qua NAT gateway → internet gateway → public, nhưng có cách tốt hơn là **VPC Endpoint Gateway**: lưu lượng ở lại mạng AWS, private.
- Khi dùng endpoint, bucket policy có hai điều kiện: `aws:SourceVpce` (một hay vài endpoint cụ thể) hoặc `aws:SourceVpc` (gồm mọi endpoint của một VPC).
- Nhớ: `SourceIp` cho public IP; `SourceVpc`/`SourceVpce` khi có VPC endpoint.

**➕ Bổ sung**
**Hiểu sâu hơn**
Gateway endpoint thêm một **route** vào route table của subnet (đích là prefix list của S3 > `vpce-...`). Traffic tới S3 đi qua mạng AWS, không qua NAT/IGW, nên **miễn phí** (khác NAT tính theo GB). Bucket policy có thể khoá bucket chỉ cho đi qua endpoint. Endpoint policy (gắn vào endpoint) cũng giới hạn bucket nào được truy cập.

**Ví dụ**
```
aws ec2 create-vpc-endpoint --vpc-id vpc-1 --service-name com.amazonaws.ap-northeast-1.s3 \
  --route-table-ids rtb-private
# Route table private:
10.0.0.0/16 local
pl-xxxxxxxx (S3) vpce-0abc
0.0.0.0/0 nat-0xyz
```
```
EC2 (private) ─> route S3 ─> Gateway endpoint ─> S3 (không qua internet)
```

**Tình huống thi**
"Tiết kiệm chi phí NAT cho traffic S3 từ private subnet và không để dữ liệu qua internet." Đáp án: Gateway VPC endpoint. Sai: NAT gateway (đắt, đi ra internet), interface endpoint (có phí theo giờ + GB, dùng khi cần truy cập từ on-premises/peered VPC).

**Bẫy**
- Gateway endpoint chỉ cho S3 và DynamoDB, không truy cập từ on-premises/VPC khác. Cần điều đó thì dùng **interface endpoint** (PrivateLink).
- Bucket ở region khác với endpoint: gateway endpoint chỉ cho bucket cùng region.

---

### Slide 165 · S3 Object Lock & Glacier Vault Lock
![Slide 165](images/slide-0165.png)

**🎙️ Theo bài giảng**
- Hai thứ rất giống nhau, đều theo mô hình WORM (write once, read many).
- **S3 Object Lock**: chặn xoá một version của object trong khoảng thời gian định trước.
- **Glacier Vault Lock**: cũng WORM, khoá cả policy để không sửa được nữa; object đưa vào vault sẽ không bao giờ bị xoá.
- Hữu ích cho tuân thủ và lưu giữ dữ liệu, chứng minh với kiểm toán viên.

**➕ Bổ sung**
**Hiểu sâu hơn**
WORM cho bạn bằng chứng "dữ liệu không bị sửa/xoá" theo quy định (SEC 17a-4, FINRA, HIPAA...). S3 Object Lock áp theo **từng version object**. Glacier Vault Lock áp một **vault lock policy** cho cả vault; sau khi *complete* (có 24 giờ để thử và huỷ) thì policy **không thể sửa hay xoá**.

**Ví dụ**
Vault Lock policy chặn xoá archive còn mới hơn 365 ngày:
```json
{ "Effect":"Deny","Principal":"*","Action":"glacier:DeleteArchive",
  "Resource":"arn:aws:glacier:ap-northeast-1:111122223333:vaults/records",
  "Condition":{"NumericLessThan":{"glacier:ArchiveAgeInDays":"365"}} }
```
```
aws glacier initiate-vault-lock --account-id - --vault-name records --policy file://lock.json
aws glacier complete-vault-lock --account-id - --vault-name records --lock-id <id>
```

**Tình huống thi**
"Lưu trữ hồ sơ tài chính 7 năm, không ai (kể cả admin) xoá được, tại S3." > S3 Object Lock **Compliance** mode. "Cấu hình khoá cho cả vault Glacier, không đổi được" > Vault Lock.

**So sánh**
| | Object Lock | Vault Lock |
|---|---|---|
| Phạm vi | Từng object version | Cả vault, bằng policy |
| Sửa được sau khi khoá? | Governance: có quyền thì được | Không, sau khi complete |

---

### Slide 166 · S3 Object Lock (versioning must be enabled)
![Slide 166](images/slide-0166.png)

**🎙️ Theo bài giảng**
- Bật Object Lock thì phải bật versioning trước. Khác Vault Lock (cấp vault), đây là khoá theo từng object (một version cụ thể).
- **Compliance mode**: version không thể bị ghi đè hay xoá bởi bất kỳ ai, kể cả root user; không đổi được retention mode, không rút ngắn được retention period.
- **Governance mode**: đa số user không ghi đè/xoá được hay đổi cấu hình lock, nhưng một số user có quyền đặc biệt (cấp qua IAM) có thể đổi retention hoặc xoá object. Linh hoạt hơn compliance.
- **Retention period**: bảo vệ object trong thời gian cố định, có thể gia hạn. Cả hai mode đều cần đặt retention period.
- **Legal hold**: bảo vệ object vô thời hạn, độc lập với retention mode/period (ví dụ object cần cho phiên tòa). Ai có quyền IAM `s3:PutObjectLegalHold` thì đặt hoặc gỡ được tự do, ví dụ gỡ khi điều tra kết thúc.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai chế độ cho cùng mục tiêu, khác mức nghiêm ngặt. **Compliance**: không ai xoá/ghi đè được trong retention, kể cả root; không rút ngắn. **Governance**: bảo vệ khỏi thao tác thường, nhưng ai có `s3:BypassGovernanceRetention` và gửi header `x-amz-bypass-governance-retention: true` thì vượt được. **Legal hold**: cờ bật/tắt, không có ngày hết hạn, độc lập với retention.

**Ví dụ**
```
aws s3api put-object-lock-configuration --bucket records-bkt --object-lock-configuration \
 '{"ObjectLockEnabled":"Enabled","Rule":{"DefaultRetention":{"Mode":"COMPLIANCE","Days":2555}}}'
aws s3api put-object-legal-hold --bucket records-bkt --key case-42.pdf --legal-hold Status=ON
```

**Tình huống thi**
"Admin có thể phải xoá trong trường hợp đặc biệt, còn lại bảo vệ khỏi xoá nhầm" > Governance. "Quy định cấm bất kỳ ai, kể cả root, xoá trong 7 năm" > Compliance. "Hồ sơ vụ kiện, chưa biết bao lâu" > Legal hold.

**Bẫy**
- Phải bật versioning (Object Lock bật tự động versioning). Xoá object chỉ thêm delete marker, version vẫn được khoá.
- Compliance mode không thể "tắt" bằng tài khoản root. Chọn nhầm là mất linh hoạt (và tiền lưu trữ).

---

## Bài 33 – S3 Access Points

### Slide 167 · S3 – Access Points
![Slide 167](images/slide-0167.png)

**🎙️ Theo bài giảng**
- Vấn đề: một bucket chứa nhiều dữ liệu (finance, sales…) cho nhiều nhóm user; một bucket policy khổng lồ sẽ ngày càng khó quản lý.
- Giải pháp: **S3 Access Points**. Ví dụ Finance access point có access point policy (giống bucket policy) cấp R/W cho prefix `/finance`; Sales access point cấp R/W cho prefix `/sales`; Analytics access point cấp quyền đọc toàn bucket.
- Nhóm user tương ứng (với IAM permission đúng) chỉ vào access point của mình. Bucket policy còn rất đơn giản.
- Tóm tắt: access point đơn giản hóa quản lý bảo mật; mỗi cái có DNS name riêng (Internet origin hoặc VPC origin) và access point policy riêng để quản lý ở quy mô lớn.

**➕ Bổ sung**
**Hiểu sâu hơn**
Access point là một "cổng" có tên riêng, ARN riêng, DNS riêng và **policy riêng** nằm trước bucket. Mỗi nhóm có cổng của mình, mỗi cổng chỉ cho phép prefix/hành động cần thiết. Bucket policy chỉ cần một statement "uỷ quyền cho access point": mọi quyền chi tiết chuyển sang policy của từng cổng. Giới hạn: bucket policy giới hạn 20 KB, nên nhiều nhóm rất dễ vượt, access point giải quyết điều này.

**Ví dụ**
Bucket policy uỷ quyền:
```json
{ "Effect":"Allow","Principal":{"AWS":"*"},"Action":"*",
  "Resource":["arn:aws:s3:::corp-data","arn:aws:s3:::corp-data/*"],
  "Condition":{"StringEquals":{"s3:DataAccessPointAccount":"111122223333"}} }
```
Access point `finance-ap` chỉ cho role `FinanceRole` đọc/ghi `finance/*`:
```
aws s3control create-access-point --account-id 111122223333 --name finance-ap --bucket corp-data
aws s3control put-access-point-policy --account-id 111122223333 --name finance-ap --policy file://ap.json
```

**Tình huống thi**
"Hàng trăm ứng dụng/nhóm truy cập một data lake bucket với quyền khác nhau; bucket policy đã quá lớn." Đáp án: S3 Access Points. Sai: chia thành nhiều bucket (mất tính tập trung, phải replicate), dùng ACL.

**Bẫy**
Quyền hiệu lực = giao của access point policy và bucket policy (cả hai phải cho phép).

---

### Slide 168 · S3 – Access Points – VPC Origin
![Slide 168](images/slide-0168.png)

**🎙️ Theo bài giảng**
- Access point có thể đặt chỉ truy cập được từ trong VPC (VPC origin), để EC2 trong VPC truy cập S3 không qua internet.
- Phải tạo **VPC endpoint** để đi tới access point.
- **VPC endpoint policy** phải cho phép truy cập cả bucket đích và access point.
- Bảo mật ở ba lớp: VPC endpoint policy, access point policy, bucket policy.

**➕ Bổ sung**
**Hiểu sâu hơn**
Access point **VPC-restricted** chỉ nhận request từ VPC chỉ định. Kết hợp ba lớp phòng thủ: endpoint policy (VPC chặn dữ liệu đi đâu), access point policy (ai/prefix nào), bucket policy (nền). Request đi qua S3 gateway/interface endpoint tới ARN access point, không dùng tên bucket.

**Ví dụ**
```
aws s3control create-access-point --account-id 111122223333 --name analytics-ap \
  --bucket corp-data --vpc-configuration VpcId=vpc-0abc
```
Endpoint policy cho phép cả bucket và access point:
```json
{ "Statement":[{ "Effect":"Allow","Principal":"*","Action":"s3:*",
  "Resource":["arn:aws:s3:::corp-data","arn:aws:s3:::corp-data/*",
              "arn:aws:s3:ap-northeast-1:111122223333:accesspoint/analytics-ap",
              "arn:aws:s3:ap-northeast-1:111122223333:accesspoint/analytics-ap/object/*"]}]}
```

**Tình huống thi**
"Truy cập dữ liệu S3 của một nhóm chỉ được từ trong VPC, không từ internet, với policy tách biệt." Đáp án: access point với VPC origin + VPC endpoint. Sai: chỉ bucket policy `aws:SourceVpc` (cũng được nhưng không có policy tách theo nhóm).

**Bẫy**
Quên thêm ARN access point vào endpoint policy > request bị từ chối dù access point và bucket policy đã đúng.

---

## Bài 34 – S3 Multi-Region Access Points

### Slide 169 · S3 – Multi-Region Access Points
![Slide 169](images/slide-0169.png)

**🎙️ Theo bài giảng**
- Một endpoint toàn cầu trải trên nhiều S3 bucket ở nhiều region; bạn chỉ truy cập một endpoint.
- Request được định tuyến động tới bucket gần nhất (latency thấp nhất).
- Có **bi-directional replication** giữa các bucket để dữ liệu đồng bộ giữa các region (S3 tự tạo rule).
- **Failover controls**: chuyển request giữa các bucket ở region khác, chạy được cả active-active và active-passive.

**➕ Bổ sung**
**Hiểu sâu hơn**
MRAP là một endpoint toàn cầu có alias dạng `xxxx.mrap` (dùng ARN, không dùng tên bucket). Nó định tuyến qua AWS Global Accelerator tới bucket có độ trễ thấp nhất, mạng backbone AWS. Bạn **tự bật replication** hai chiều giữa các bucket (S3 giúp cấu hình). Ghi vào bucket gần nhất, rồi đồng bộ.

**Ví dụ**
```
aws s3control create-multi-region-access-point --account-id 111122223333 \
 --details '{"Name":"global-assets","Regions":[{"Bucket":"assets-use1"},{"Bucket":"assets-euw1"}]}'
```
Ứng dụng ở Frankfurt `GetObject` vào alias MRAP, được phục vụ từ `assets-euw1`; ở Virginia thì từ `assets-use1`.

**Tình huống thi**
"Ứng dụng toàn cầu cần một endpoint S3 duy nhất, tự định tuyến tới region gần nhất, và failover khi có sự cố." Đáp án: S3 Multi-Region Access Points. Sai: CloudFront (cache đọc, không ghi nhiều region), S3 CRR đơn lẻ (không có endpoint chung).

**So sánh**
| | MRAP | CRR đơn thuần | CloudFront |
|---|---|---|---|
| Endpoint chung | Có | Không | Có (đọc) |
| Ghi nhiều region | Có | Một chiều | Không |
| Failover | Có | Tự lo | Origin group |

---

### Slide 170 · S3 – Multi-Region Access Points (ví dụ 3 region)
![Slide 170](images/slide-0170.png)

**🎙️ Theo bài giảng**
- Ví dụ ba region: us-east-1, eu-west-1, ap-southeast-1, mỗi region một bucket, có replication rule hai chiều giữa mọi cặp bucket (S3 tự tạo).
- Ứng dụng yêu cầu object qua Multi-Region Access Point sẽ được định tuyến tới region có latency thấp nhất; nếu region đó down có thể chuyển sang region khác.

**➕ Bổ sung**
**Hiểu sâu hơn**
Với ba bucket, replication hai chiều cần 6 hướng (mỗi cặp hai chiều). Replication luôn **bất đồng bộ**, thường vài giây đến vài phút (S3 RTC cam kết 15 phút cho 99,99% object, có phí). Vì vậy đọc ngay sau khi ghi ở region khác có thể chưa thấy: ứng dụng cần chấp nhận *eventual consistency* giữa các region.

**Ví dụ**
```
ap-southeast-1 (bucket C)
        ↕         ↕
us-east-1 (A) ↔ eu-west-1 (B)
Client (Singapore) ──MRAP──> bucket C (độ trễ thấp nhất)
Ghi ở C ──replicate──> A, B
```
Muốn đồng bộ nhanh hơn, bật **Replication Time Control** cho các rule.

**Tình huống thi**
"Người dùng ở 3 châu lục tải/upload file, muốn độ trễ thấp nhất và dữ liệu có ở mọi region." Đáp án: MRAP + replication hai chiều. Lưu ý: nếu hai region ghi cùng key đồng thời, theo mặc định bản **mới nhất** (last writer wins) thắng, cần thiết kế tránh xung đột.

**Bẫy**
Versioning phải bật ở mọi bucket (điều kiện của replication).

---

### Slide 171 · Multi-Region Access Points – Failover Controls
![Slide 171](images/slide-0171.png)

**🎙️ Theo bài giảng**
- Ví dụ bucket nhân bản qua hai region. Với active-passive: một bucket là active, bucket kia passive; request không đi theo latency thấp nhất mà đi tới bucket active. (Nếu có nhiều bucket active thì định tuyến theo latency giữa các bucket active.)
- Khi region active gặp sự cố (ví dụ us-east-1 outage), failover được khởi chạy và request chuyển sang bucket passive, vốn chứa đủ dữ liệu nhờ replication.
- Failover controls dùng được cho cả active-passive lẫn active-active (ghi được nhiều region cùng lúc).

**➕ Bổ sung**
**Hiểu sâu hơn**
Mỗi region trong MRAP có "traffic dial": **Active** (nhận request) hoặc **Passive** (không nhận, dự phòng). Active-active: nhiều region active, định tuyến theo độ trễ. Active-passive: chỉ một active; khi sự cố, bạn (hoặc automation) đổi dial để passive thành active. Dữ liệu đã có sẵn do replication nên failover nhanh (thường vài phút).

**Ví dụ**
```
aws s3control submit-multi-region-access-point-routes --account-id 111122223333 \
  --mrap arn:aws:s3::111122223333:accesspoint/xxxx.mrap --region us-west-2 \
  --route-updates Bucket=assets-use1,TrafficDialPercentage=0 Bucket=assets-euw1,TrafficDialPercentage=100
```
(Gọi API ở một trong các region được hỗ trợ của control plane.) Bạn có thể diễn tập failover định kỳ bằng cách chuyển dial.

**Tình huống thi**
"Cần chủ động chuyển toàn bộ traffic S3 từ us-east-1 sang us-west-2 khi us-east-1 gặp sự cố, mà không đổi cấu hình ứng dụng." Đáp án: MRAP failover controls (đổi routing status). Sai: đổi endpoint trong code (phải redeploy), Route 53 failover (dùng cho DNS, không phải cho S3 access point alias).

**So sánh**
| Chế độ | Khi dùng |
|---|---|
| Active-active | Đọc/ghi gần người dùng ở nhiều region |
| Active-passive | DR, ghi tập trung một region, tiết kiệm egress |

---

## Bài 35 – S3 Object Lambda

### Slide 172 · S3 Object Lambda
![Slide 172](images/slide-0172.png)

**🎙️ Theo bài giảng**
- Muốn sửa object ngay trước khi trả cho ứng dụng gọi, thay vì nhân đôi bucket để có nhiều phiên bản. Dùng Lambda + S3 Access Point.
- Chỉ cần **một bucket**, đặt S3 Access Point (hỗ trợ) và S3 Object Lambda Access Point lên trên.
- Ví dụ: ứng dụng e-commerce truy cập thẳng bucket gốc; ứng dụng analytics truy cập qua Object Lambda Access Point gọi Lambda để **redact** (xoá dữ liệu nhạy cảm) rồi nhận object đã che; ứng dụng marketing dùng một Lambda khác **enrich** object bằng dữ liệu từ customer loyalty database.
- Use case: redact PII cho analytics hoặc môi trường non-prod; chuyển định dạng (XML → JSON); resize và đóng watermark ảnh trên đường, watermark theo người yêu cầu.

**➕ Bổ sung**
**Hiểu sâu hơn**
Thay vì lưu nhiều bản (đầy đủ, đã che PII, đã resize), bạn lưu **một bản gốc** và biến đổi *khi đọc* bằng Lambda. Object Lambda Access Point nhận `GetObject`, gọi Lambda với URL pre-signed của object gốc, Lambda biến đổi rồi trả bằng `WriteGetObjectResponse`. Cũng hỗ trợ `HeadObject` và `ListObjects`.

**Ví dụ**
```python
import boto3, requests
s3 = boto3.client('s3')
def handler(event, ctx):
    ctx_ = event['getObjectContext']
    original = requests.get(ctx_['inputS3Url']).text
    redacted = original.replace('4111-1111-1111-1111', '****')   # ví dụ che số thẻ
    s3.write_get_object_response(Body=redacted, RequestRoute=ctx_['outputRoute'],
                                 RequestToken=ctx_['outputToken'])
```
```
App ─GetObject─> Object Lambda AP ─> Lambda ─> Supporting AP ─> Bucket (1 bản gốc)
```

**Tình huống thi**
"Nhóm analytics cần dữ liệu đã che PII, nhóm ops cần dữ liệu đầy đủ, chỉ muốn một bản dữ liệu trong S3." Đáp án: S3 Object Lambda. Sai: tạo hai bucket đã xử lý bằng batch (nhân đôi lưu trữ, dữ liệu cũ nhanh), CloudFront Lambda@Edge (cho nội dung phân phối web, không phải truy cập nội bộ qua S3 API).

**Bẫy**
Lambda có giới hạn thời gian và chi phí cho mỗi request đọc, không phù hợp cho truy cập tần suất rất cao; cache nếu cần.

---

## Bài 36 – DDoS and AWS Shield

### Slide 173 · What’s a DDoS Attack?
![Slide 173](images/slide-0173.png)

**🎙️ Theo bài giảng**
- DDoS (Distributed Denial of Service) làm máy chủ không nhận thêm được lưu lượng, nên user không truy cập được.
- Kẻ tấn công dùng nhiều máy "master" tạo ra rất nhiều bot, tất cả gửi request bất thường đến server ứng dụng; server quá tải và không trả lời người dùng bình thường. Rất nguy hiểm và phổ biến trên internet.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mục tiêu DDoS là **hết tài nguyên** (băng thông, kết nối, CPU), không phải chiếm dữ liệu. "Distributed" nghĩa là hàng nghìn nguồn (botnet), nên chặn từng IP không hiệu quả. Phòng thủ dựa vào: hấp thụ ở rìa (CDN/Anycast), lọc sớm (Shield, WAF), và co giãn tự động.

**Ví dụ**
Đợt khuyến mãi bị botnet gửi 2 triệu request/giây vào `/login`. Máy chủ gốc đỏ CPU, khách thật không vào được. Nếu có CloudFront + Shield + WAF (rate-based rule) phía trước, phần lớn traffic xấu bị chặn ở edge và origin không bị đụng đến.

**Tình huống thi**
Đề thường mô tả "traffic tăng đột biến từ nhiều IP bất thường, ứng dụng chậm" > nghĩ tới **Shield (và WAF, CloudFront)**. Không nhầm với "tăng đột biến do khách thật" (khi đó là Auto Scaling).

**Bẫy**
Phân biệt: DDoS (làm ngập) vs xâm nhập (đánh cắp). Security group/NACL không đủ vì chúng là bộ lọc theo IP/port, không phân biệt được traffic lớn hợp lệ với traffic tấn công.

---

### Slide 174 · Type of Attacks on your infrastructure
![Slide 174](images/slide-0174.png)

**🎙️ Theo bài giảng**
- **SYN flood** (layer 4): quá nhiều yêu cầu kết nối TCP.
- **UDP reflection** (layer 4): khiến server khác gửi nhiều request UDP lớn tới mục tiêu.
- **DNS flood**: làm quá tải DNS để user không tìm được website.
- **Slow Loris** (layer 7): mở và giữ rất nhiều kết nối HTTP, cạn thread của server.
- **Application-level attacks**: phức tạp và đặc thù, cần hiểu ứng dụng mục tiêu; ví dụ **cache busting** (vô hiệu cache để đổ tải xuống database backend), yêu cầu quá nhiều thứ hay gửi gói lớn; phụ thuộc lỗ hổng do developer để lại.

**➕ Bổ sung**
**Hiểu sâu hơn**
Phân theo tầng OSI quyết định công cụ. Layer 3/4 (SYN flood, UDP reflection): **Shield** (Standard lo mặc định). Layer 7 (HTTP flood, Slow Loris, cache busting, bot): **WAF**, CloudFront, rate-based rules. DNS flood: **Route 53** (anycast, Shield).

**Ví dụ**
| Tấn công | Cơ chế | Giảm thiểu trên AWS |
|---|---|---|
| SYN flood | Nhiều kết nối TCP nửa mở | Shield, ELB (SYN proxy), CloudFront |
| UDP reflection | Giả mạo IP nguồn, server khác phản hồi | Shield, NACL/SG chỉ mở cổng cần thiết |
| DNS flood | Làm ngập resolver | Route 53 |
| HTTP flood/Slow Loris | Giữ nhiều request chậm | WAF rate-based, CloudFront, ALB |
| Cache busting | Query string ngẫu nhiên để lọt cache | CloudFront: bỏ qua query string không cần, WAF |

**Tình huống thi**
"Phòng chống tấn công làm ngập yêu cầu HTTP đến API" > WAF rate-based rule. "Tấn công UDP reflection tới EC2" > Shield, và đóng cổng UDP không dùng. Sai: dùng WAF cho layer 3/4 (WAF chỉ layer 7).

**Mẹo**
Giảm bề mặt tấn công: chỉ mở cổng cần thiết, đặt tài nguyên sau CloudFront/ALB, không để EC2 lộ trực tiếp.

---

### Slide 175 · DDoS Protection on AWS
![Slide 175](images/slide-0175.png)

**🎙️ Theo bài giảng**
- **Shield Standard**: bảo vệ DDoS cho website/ứng dụng, mọi khách hàng, không tốn phí, bật mặc định.
- **Shield Advanced**: bảo vệ DDoS cao cấp 24/7 (chi tiết bài sau).
- **WAF**: không chuyên cho DDoS nhưng lọc request theo rule (ví dụ request lớn hơn 5 MB thì drop), thiên về bảo vệ tầng ứng dụng, vẫn giúp sống sót DDoS.
- **CloudFront và Route 53**: mặc định có Shield, bảo vệ availability nhờ mạng edge toàn cầu; kết hợp Shield để giảm thiểu DDoS ngay tại edge, lưu lượng không đến ứng dụng trong region.
- Sẵn sàng scale: dùng Auto Scaling; khi CPU tăng vọt sẽ thêm instance, khiến tấn công tốn kém hơn (bạn cũng tốn hơn nhưng có bảo vệ).
- Tách tài nguyên tĩnh (S3 / CloudFront, rất khó bị DDoS) khỏi dynamic (EC2 / ALB, request nhỏ hơn, xử lý REST API).
- Thầy gợi ý đọc whitepaper về DDoS để biết thêm.

**➕ Bổ sung**
**Hiểu sâu hơn**
Phòng thủ nhiều lớp: (1) *Rìa*: CloudFront, Route 53, Global Accelerator, kèm Shield. (2) *Lọc*: WAF, Shield Advanced. (3) *Hạ tầng*: ALB/NLB, Auto Scaling, VPC. (4) *Giảm bề mặt*: private subnet, SG chặt. Nguyên tắc: càng xa origin chặn càng rẻ.

**Ví dụ**
```
Route 53 (Shield) ─> CloudFront (Shield + WAF)
        ─> ALB (SG chỉ cho CloudFront) ─> ASG (private subnet)
S3 (tĩnh) ─> CloudFront (tách tĩnh/động)
```
Auto Scaling chỉ nên là lớp **sau cùng** (hấp thụ). Nếu để scale vô hạn, hoá đơn sẽ lớn; Shield Advanced có "cost protection".

**Tình huống thi**
"Làm sao tăng khả năng chịu DDoS cho web app một cách tiết kiệm?" Đưa ứng dụng sau CloudFront/Route 53 (Shield Standard miễn phí), bật WAF, tách nội dung tĩnh sang S3/CloudFront. Sai: chỉ tăng kích cỡ EC2 (tốn kém, không giải quyết).

**So sánh**
| Dịch vụ | Vai trò trong DDoS |
|---|---|
| Shield Standard | L3/L4 mặc định, miễn phí |
| Shield Advanced | Bảo vệ nâng cao, DRT, bảo vệ chi phí |
| WAF | Lọc L7, rate limit |
| CloudFront/Route 53 | Hấp thụ ở edge |

---

### Slide 176 · Sample Reference Architecture
![Slide 176](images/slide-0176.png)

**🎙️ Theo bài giảng**
- Route 53 được Shield bảo vệ mặc định → ứng dụng phân phối qua CloudFront (Shield mặc định, có thể gắn WAF) → nếu lưu lượng vào được thì load balancer cũng có Shield → đến Auto Scaling group có thể scale để đỡ lưu lượng thêm.

**➕ Bổ sung**
**Hiểu sâu hơn**
Kiến trúc tham chiếu cho thấy mỗi lớp có công cụ riêng. Điểm cần nhớ: **chỉ mở origin cho CloudFront** (SG của ALB chỉ cho phép prefix list `com.amazonaws.global.cloudfront.origin-facing`, hoặc custom header bí mật), nếu không kẻ tấn công vào thẳng ALB và vượt qua toàn bộ lớp edge.

**Ví dụ**
```
User ─> Route 53 ─> CloudFront (+WAF) ─> ALB ─> ASG (nhiều AZ)
                          │                       └─> RDS Multi-AZ
                          └─> S3 (static)
SG-ALB inbound 443: pl-CloudFront (managed prefix list)
```
Gắn managed prefix list vào security group:
```
aws ec2 authorize-security-group-ingress --group-id sg-alb \
  --ip-permissions 'IpProtocol=tcp,FromPort=443,ToPort=443,PrefixListIds=[{PrefixListId=pl-xxxxxxxx}]'
```
(ID prefix list khác theo region; tra bằng `aws ec2 describe-managed-prefix-lists`.)

**Tình huống thi**
"Kẻ tấn công gọi thẳng DNS của ALB để né WAF của CloudFront." Sửa: giới hạn SG ALB cho CloudFront prefix list và/hoặc kiểm tra custom header (slide 182).

---

## Bài 37 – Shield – Overview

### Slide 177 · AWS Shield
![Slide 177](images/slide-0177.png)

**🎙️ Theo bài giảng**
- **Shield Standard**: miễn phí, bật cho mọi khách hàng, chống SYN/UDP floods, reflection và các tấn công layer 3/4 khác.
- **Shield Advanced**: dịch vụ tuỳ chọn, khoảng **$3,000/tháng mỗi organization**; bảo vệ trước tấn công tinh vi trên EC2, ELB, CloudFront, Global Accelerator, Route 53.
- Có truy cập 24/7 đội ứng phó DDoS của AWS (DRT) để hướng dẫn khi bị tấn công.
- Bảo vệ khỏi phí tăng cao do DDoS (như do auto scaling mở rộng, bandwidth tăng), giống một dạng bảo hiểm.

**➕ Bổ sung**
**Hiểu sâu hơn**
Standard: có sẵn, tự động, lọc tấn công L3/L4 phổ biến cho mọi tài nguyên AWS. Advanced: dịch vụ trả phí (cam kết 1 năm) thêm các lợi ích: phát hiện/giảm thiểu L7 nâng cao (kết hợp WAF), **Shield Response Team (SRT)** hỗ trợ 24/7, **cost protection** (hoàn tín dụng khi bị phình hoá đơn do DDoS), báo cáo chi tiết, bảo vệ health-based Route 53.

**Ví dụ**
Sàn thương mại điện tử Black Friday, từng bị DDoS: đăng ký Shield Advanced, bảo vệ CloudFront, ALB, Elastic IP. Khi bị tấn công, SRT được liên hệ, tạo rule WAF giúp. Chi phí scale do tấn công được hoàn lại theo chính sách.
```
aws shield create-subscription
aws shield create-protection --name alb-prod --resource-arn arn:aws:elasticloadbalancing:...
```

**Tình huống thi**
"Cần bảo vệ nâng cao, hỗ trợ chuyên gia và bảo vệ chi phí khi bị DDoS." Đáp án: Shield Advanced. "Bảo vệ cơ bản miễn phí" > Standard.

**So sánh**
| | Standard | Advanced |
|---|---|---|
| Giá | Miễn phí | Phí cố định/tháng + dữ liệu |
| Tầng | L3/L4 | L3/L4 + L7 (với WAF) |
| SRT 24/7 | Không | Có |
| Cost protection | Không | Có |

---

### Slide 178 · AWS Shield: protect from DDoS attack
![Slide 178](images/slide-0178.png)

**🎙️ Theo bài giảng**
- Nhắc lại nội dung slide trước (Standard miễn phí, Advanced trả phí kèm DRT và bảo vệ phí tăng).
- Shield Advanced có **automatic application layer DDoS mitigation**: tự tạo, đánh giá và triển khai rule WAF để giảm thiểu tấn công layer 7.
- Thầy nhấn mạnh phải phân biệt Standard và Advanced để chọn đúng trong đề thi.

**➕ Bổ sung**
**Hiểu sâu hơn**
Shield Advanced tự động hoá phòng thủ L7: khi phát hiện tấn công vào tài nguyên được bảo vệ, nó có thể **tự tạo rule trong Web ACL** (mode Count hoặc Block), bạn không cần chờ người. Cần có Web ACL gắn vào tài nguyên. Ngoài ra, Shield Advanced cung cấp metric trên CloudWatch (như `DDoSDetected`) để cảnh báo.

**Ví dụ**
```
aws shield enable-application-layer-automatic-response \
  --resource-arn <cloudfront-or-alb-arn> --action Block={}
```
Cảnh báo: CloudWatch alarm trên `DDoSDetected` > SNS.
Quy trình khi bị tấn công: Shield phát hiện > tạo rule WAF tự động > mitigation > bạn xem báo cáo.

**Tình huống thi**
"Tự động giảm thiểu tấn công HTTP flood không cần can thiệp thủ công." Đáp án: Shield Advanced automatic application layer DDoS mitigation (+ WAF). Sai: Shield Standard (không có L7 tự động), chỉ Auto Scaling (không lọc).

**Bẫy**
Shield Advanced ≠ thay thế WAF; chúng bổ sung nhau (Advanced cần WAF để triển khai rule L7).

---

## Bài 38 – AWS WAF – Web Application Firewall

### Slide 179 · AWS WAF – Web Application Firewall
![Slide 179](images/slide-0179.png)

**🎙️ Theo bài giảng**
- Bảo vệ ứng dụng web khỏi các exploit phổ biến ở **layer 7** (HTTP).
- Nơi triển khai: ALB (rule cục bộ), API Gateway (rule ở mức regional hoặc edge), CloudFront (rule chạy toàn cầu trên mọi edge location; dùng để "che" CLB, EC2, custom origin, S3 website), AppSync (bảo vệ GraphQL API).
- **WAF không dùng cho bảo vệ DDoS**, việc đó của Shield.
- Định nghĩa **Web ACL** với rule dựa trên IP, HTTP header, HTTP body, URI string; chống SQL injection và XSS; ràng buộc kích thước (ví dụ chặn request lớn hơn 20 MB); Geo match (chặn/cho phép quốc gia); **rate-based rules** (đếm số lần, ví dụ hơn 5 lần/giây thì chặn).
- Rule action: Allow, Block, **Count** (xem rule có hiệu lực nhưng vẫn cho traffic qua, để phát hiện false positive trước khi chuyển sang Block), CAPTCHA, Challenge (silent challenge, để chắc là người chứ không phải bot).

**➕ Bổ sung**
**Hiểu sâu hơn**
WAF đọc nội dung HTTP(S) request: URI, query, header, body, cookie, IP, nước. Cấu trúc: **Web ACL** > danh sách **rule** (hoặc rule group) có `Priority`, mỗi rule có action; request khớp rule đầu tiên có action kết thúc thì dừng; không khớp rule nào thì dùng **default action**. Dùng *Count* để thử rule trước khi *Block*.

**Ví dụ**
Rate-based rule chặn IP gọi hơn 2000 request/5 phút:
```json
{ "Name":"RateLimit","Priority":1,
  "Statement":{"RateBasedStatement":{"Limit":2000,"AggregateKeyType":"IP"}},
  "Action":{"Block":{}},
  "VisibilityConfig":{"SampledRequestsEnabled":true,"CloudWatchMetricsEnabled":true,"MetricName":"RateLimit"}}
```
Chặn nước: `GeoMatchStatement` với `CountryCodes`. SQLi: managed rule group `AWSManagedRulesSQLiRuleSet`.

**Tình huống thi**
"Chặn SQL injection và XSS vào ứng dụng sau ALB." Đáp án: WAF Web ACL gắn vào ALB. "Chặn ứng dụng khỏi một quốc gia" có hai cách: WAF geo match, hoặc CloudFront geo restriction (nếu có CloudFront). Sai: security group (không đọc nội dung HTTP), NACL, Shield.

**Bẫy**
- WAF với CloudFront: Web ACL phải tạo ở **us-east-1** (scope CLOUDFRONT). Với ALB: Web ACL regional cùng region.
- WAF **không bảo vệ NLB**.

---

### Slide 180 · AWS WAF – Managed Rules
![Slide 180](images/slide-0180.png)

**🎙️ Theo bài giảng**
- Có hơn 190 managed rule, sẵn dùng, do AWS hoặc AWS Marketplace seller quản lý; giúp khởi động WAF nhanh. Đây là phần cần biết cho đề thi. Bốn nhóm:
  - **Baseline rule groups**: bảo vệ chung trước mối đe doạ phổ biến (`AWSManagedRulesCommonRuleSet`, `AWSManagedRulesAdminProtectionRuleSet`…).
  - **Use-case specific rule groups**: cho từng trường hợp (`AWSManagedRulesSQLiRuleSet`, `...WindowsRuleSet`, `...PHPRuleSet`, `...WordPressRuleSet`…).
  - **IP reputation rule groups**: chặn theo nguồn (IP độc hại), ví dụ `AWSManagedRulesAmazonIpReputationList` (danh sách IP AWS tin/không tin, chặn spammer nhanh), `AWSManagedRulesAnonymousIpList`.
  - **Bot Control**: chặn và quản lý request từ bot (`AWSManagedRulesBotControlRuleSet`).
- Đề thi có thể hỏi một trong số này, kể cả Amazon IP reputation list.

**➕ Bổ sung**
**Hiểu sâu hơn**
Managed rule group tiết kiệm công sức viết regex/chữ ký: AWS cập nhật theo mối đe doạ mới. Mỗi rule group có "WCU" (đơn vị dung lượng); Web ACL có giới hạn WCU. Mặc định các rule trong group có action riêng; bạn có thể **override sang Count** để thử, tránh chặn nhầm (false positive).

**Ví dụ**
Web ACL cho ứng dụng WordPress:
| Ưu tiên | Rule group | Mục đích |
|---|---|---|
| 1 | `AWSManagedRulesAmazonIpReputationList` | Chặn IP tai tiếng |
| 2 | `AWSManagedRulesCommonRuleSet` | OWASP cơ bản |
| 3 | `AWSManagedRulesSQLiRuleSet` | SQL injection |
| 4 | `AWSManagedRulesWordPressRuleSet` | Lỗ hổng WordPress |
| 5 | `AWSManagedRulesBotControlRuleSet` | Bot |

**Tình huống thi**
"Nhanh chóng chặn các IP đã biết độc hại mà không phải duy trì danh sách." Đáp án: managed rule group IP reputation. Sai: tự thêm từng IP vào IP set (không cập nhật), NACL (giới hạn số rule, không tự cập nhật).

**Bẫy**
Bot Control và một số rule group nâng cao tính phí thêm theo request.

---

### Slide 181 · WAF – Web ACL – Logging
![Slide 181](images/slide-0181.png)

**🎙️ Theo bài giảng**
- Gửi log đến: CloudWatch Logs log group (tối đa 5 MB/giây), S3 bucket (giao mỗi 5 phút), hoặc Amazon Data Firehose (chỉ bị giới hạn bởi quota của Firehose).
- Firehose hợp khi lưu lượng/nhu cầu log rất lớn; từ Firehose gửi đến đích bất kỳ nó hỗ trợ như S3, Redshift, OpenSearch.
- Đây là nội dung có thể ra thi.

**➕ Bổ sung**
**Hiểu sâu hơn**
Log WAF chứa từng request đã được đánh giá: IP, URI, header, rule nào khớp, action. Chọn đích theo mục tiêu: CloudWatch Logs (xem nhanh, Logs Insights, giới hạn tốc độ), S3 (lưu rẻ, phân tích Athena), Firehose (stream lớn, chuyển đi OpenSearch/Splunk/S3). Tên đích **phải bắt đầu bằng `aws-waf-logs-`**. Có thể che (redact) trường nhạy cảm và lọc chỉ giữ request bị chặn.

**Ví dụ**
```
aws wafv2 put-logging-configuration --logging-configuration \
 ResourceArn=<web-acl-arn>,LogDestinationConfigs=arn:aws:firehose:ap-northeast-1:111122223333:deliverystream/aws-waf-logs-prod
```
```
WAF ─> Firehose (aws-waf-logs-prod) ─> S3 ─> Athena (tìm IP tấn công)
                                   └─> OpenSearch (dashboard)
```

**Tình huống thi**
"Lưu log WAF lượng lớn, phân tích bằng SQL, chi phí thấp." Đáp án: đẩy tới S3 (hoặc qua Firehose) + Athena. "Cảnh báo gần real-time về pattern" > CloudWatch Logs + metric filter, hoặc Firehose.

**Bẫy**
Tên đích sai tiền tố `aws-waf-logs-` > không bật được logging.

---

### Slide 182 · Solution Architecture – Enhance CloudFront Origin Security with AWS WAF & AWS Secrets Manager
![Slide 182](images/slide-0182.png)

**🎙️ Theo bài giảng**
- Bài toán: CloudFront đứng trước ALB và EC2; chỉ muốn ALB nhận lưu lượng từ CloudFront, không nhận truy cập trực tiếp vào URL của ALB.
- WAF Web ACL đặt ở CloudFront kiểm soát ở phía client nhưng không giúp gì cho ALB.
- CloudFront thêm **custom HTTP header** (ví dụ `X-Origin-Verify: <secret>`) vào mọi request. Gắn WAF lên ALB với filtering rule: chỉ cho qua request có header và giá trị đúng, còn lại từ chối. Người dùng truy cập thẳng ALB không biết header (bị ẩn) nên bị WAF chặn.
- Để an toàn tối đa, **auto-rotate** header: Secrets Manager có secret tự động đổi bằng Lambda; Lambda cập nhật giá trị custom header ở CloudFront và cập nhật filtering rule ở WAF.

**➕ Bổ sung**
**Hiểu sâu hơn**
Vấn đề: CloudFront đã có WAF, nhưng kẻ tấn công biết DNS của ALB và gọi thẳng. Cách khoá: ALB chỉ chấp nhận request có **header bí mật** mà chỉ CloudFront biết. WAF gắn trên ALB kiểm tra header. Rotation secret bằng Secrets Manager + Lambda để header không "cố định mãi" (chống lộ).

**Ví dụ**
CloudFront origin custom header:
```
X-Origin-Verify: 7f3a...random
```
WAF trên ALB: Default action = **Block**; rule "AllowCloudFront" cho request có header `X-Origin-Verify` khớp giá trị.
Rotation (Lambda theo lịch):
1. tạo secret mới (hai giá trị: `AWSCURRENT`, `AWSPENDING`)
2. WAF chấp nhận **cả hai** giá trị trong thời gian chuyển tiếp
3. cập nhật header ở CloudFront
4. xoá giá trị cũ khỏi WAF

**Tình huống thi**
"Đảm bảo người dùng chỉ truy cập ứng dụng qua CloudFront, không gọi trực tiếp ALB, có thể xoay vòng bí mật." Đáp án: custom header + WAF trên ALB + Secrets Manager rotation. Phương án khác cũng đúng (SG với CloudFront prefix list) nhưng không xác thực *distribution cụ thể*, mọi distribution CloudFront đều nằm trong dải đó.

**So sánh**
| Cách | Giới hạn |
|---|---|
| SG theo prefix list CloudFront | Mọi distribution của mọi khách đều qua được |
| Header bí mật + WAF | Chỉ distribution của bạn |

---

## Bài 39 – AWS Firewall Manager

### Slide 183 · AWS Firewall Manager
![Slide 183](images/slide-0183.png)

**🎙️ Theo bài giảng**
- Quản lý tập trung quy tắc firewall ở mọi account trong một AWS Organization.
- Dùng **security policy** (bộ quy tắc bảo mật chung) gồm: rule WAF (ALB, API Gateway, CloudFront); Shield Advanced (ALB, CLB, NLB, Elastic IP, CloudFront); chuẩn hóa Security Group cho EC2, ALB, ENI trong VPC; rule AWS Network Firewall (mức VPC); Route 53 Resolver DNS Firewall.
- Policy tạo ở mức region, rồi áp cho mọi account trong Organization.
- Tài nguyên mới (ví dụ ALB mới) tự nhận rule đã có, tốt cho compliance.

**➕ Bổ sung**
**Hiểu sâu hơn**
Firewall Manager giải bài toán "100 account, mỗi account tự cấu hình WAF/SG sẽ lệch chuẩn". Điều kiện: dùng **AWS Organizations**, tài khoản **Firewall Manager administrator** (delegated), và bật **AWS Config** ở các account. Policy có phạm vi (OU, tag, loại tài nguyên) và có thể **auto-remediate** (tự gắn, tự tạo).

**Ví dụ**
```
aws fms put-policy --policy file://waf-policy.json
```
Policy WAF: "mọi ALB và CloudFront trong OU Prod phải gắn Web ACL có `AWSManagedRulesCommonRuleSet`". Khi team mở ALB mới, Firewall Manager tự gắn Web ACL.

**Tình huống thi**
"Áp cùng bộ rule WAF cho mọi ALB ở mọi account hiện tại và tương lai, tập trung." Đáp án: AWS Firewall Manager. Sai: StackSets deploy WAF (không tự phát hiện tài nguyên mới), Config rule (chỉ báo cáo).

**Bẫy**
Quên điều kiện: cần Organizations + Config + admin account. Firewall Manager **không** tự tạo WAF rule riêng của bạn; bạn cung cấp rule/rule group, nó phân phối.

---

## Bài 40 – Firewall Manager – Security Group Policies

### Slide 184 · AWS Firewall Manager – Security Policies
![Slide 184](images/slide-0184.png)

**🎙️ Theo bài giảng**
- **WAF policy**: tạo Web ACL cho các load balancer ở mọi account; chọn không auto-remediate (chỉ báo tài nguyên chưa gắn Web ACL) hoặc auto-remediate (tự gắn Web ACL cho tài nguyên hiện có).
- **Shield Advanced policy**: bật Shield Advanced ở mọi account; cũng có tùy chọn chỉ xem compliance hay auto-remediate.
- **Security group policy** có 3 kiểu: (1) **Common security groups**: áp SG chung cho mọi EC2 instance trong mọi account; (2) **Auditing**: kiểm tra và quản lý rule của SG; (3) **Usage audit**: tìm SG không dùng/dư thừa và tuỳ chọn dọn dẹp (xoá).
- **Network Firewall policy**: quản lý tập trung Network Firewall; hai chế độ distributed (mỗi VPC có firewall endpoint) hoặc centralized (endpoint quản lý trong một VPC trung tâm); có thể import firewall sẵn có.
- **Route 53 Resolver DNS Firewall policy**: quản lý việc gắn rule group của DNS Firewall với các VPC trong Organization.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mỗi loại policy có chế độ **remediation**. Không auto-remediate: chỉ báo tài nguyên vi phạm (an toàn, dùng thử). Auto-remediate: Firewall Manager sửa tài nguyên (gắn Web ACL, thêm SG, bật Shield). Security group policy có ba kiểu hay bị nhầm: *common* (áp SG chuẩn), *content audit* (kiểm tra rule SG có đúng chuẩn, ví dụ cấm `0.0.0.0/0` ở port 22), *usage audit* (tìm SG không gắn vào đâu hoặc thừa).

**Ví dụ**
| Mục tiêu | Policy |
|---|---|
| Cấm mở SSH ra internet toàn Org | SG content audit (rule cấm 0.0.0.0/0 tcp 22) |
| Mọi EC2 phải có SG "baseline" | SG common |
| Dọn SG rác | SG usage audit |
| Gắn WAF cho ALB mới | WAF policy |
| Firewall mạng ở mức VPC | Network Firewall policy |
| Chặn domain độc hại | DNS Firewall policy |

**Tình huống thi**
"Tìm và tự động xoá security group không dùng ở mọi account." Đáp án: Firewall Manager SG usage audit policy với auto-remediation. "Đảm bảo không SG nào cho phép SSH từ internet" > content audit.

---

### Slide 185 · WAF vs. Firewall Manager vs. Shield
![Slide 185](images/slide-0185.png)

**🎙️ Theo bài giảng**
- WAF, Shield, Firewall Manager dùng cùng nhau để bảo vệ toàn diện.
- Định nghĩa Web ACL trong WAF. Bảo vệ chi tiết theo từng tài nguyên → WAF một mình là đúng.
- Muốn dùng WAF xuyên account, triển khai nhanh, tự động bảo vệ tài nguyên mới → quản lý rule WAF bằng Firewall Manager.
- Shield Advanced thêm tính năng trên WAF: hỗ trợ chuyên biệt từ Shield Response Team (SRT), báo cáo nâng cao, tự tạo rule WAF. Nếu hay bị DDoS thì cân nhắc mua Shield Advanced; Firewall Manager có thể triển khai Shield Advanced cho mọi account.

**➕ Bổ sung**
**Hiểu sâu hơn**
Chúng không thay thế nhau mà xếp lớp: WAF = **cơ chế lọc** L7 (rule trên Web ACL). Shield = **bảo vệ DDoS** L3/4 (Advanced thêm L7, SRT). Firewall Manager = **bộ điều phối** triển khai WAF/Shield/SG/Network Firewall ở quy mô Organization. Hỏi "ở một ứng dụng" > WAF/Shield; hỏi "ở mọi account" > Firewall Manager.

**Ví dụ**
```
Firewall Manager (Org-wide policy)
   ├─ triển khai Web ACL (WAF) lên mọi ALB/CloudFront
   └─ bật Shield Advanced cho tài nguyên
```
Một ứng dụng ở một account, cần chặn SQLi: chỉ cần WAF, không cần Firewall Manager.

**Tình huống thi**
| Đề nói | Chọn |
|---|---|
| Chặn SQLi/XSS một ứng dụng | WAF |
| DDoS L3/4 miễn phí | Shield Standard |
| Hỗ trợ SRT, bảo vệ chi phí | Shield Advanced |
| Chuẩn hoá rule trên nhiều account | Firewall Manager |

**Bẫy**
Firewall Manager không thay WAF: nó cần WAF để có gì mà triển khai.

---

## Bài 41 – Blocking an IP Address

### Slide 186 · Blocking an IP address
![Slide 186](images/slide-0186.png)

**🎙️ Theo bài giảng**
- EC2 ở public subnet, client truy cập trực tiếp (public IP).
- Tuyến đầu: **NACL** – rẻ và đơn giản, viết được rõ ràng rule deny hoặc allow.
- Tuyến hai: **Security Group** – không có deny, chỉ allow; nếu biết trước IP client thì chỉ allow đúng IP đó.
- Nếu lưu lượng tới được EC2 thì tuỳ chọn chạy firewall software trên instance: kiểm soát nhiều hơn, không phụ thuộc AWS, nhưng tốn CPU, có thể làm chậm instance.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai bộ lọc ở EC2 public: **NACL** (cấp subnet, stateless, **có deny**, đánh giá theo số thứ tự rule thấp > cao) và **Security Group** (cấp ENI, stateful, **chỉ allow**). Vì SG không có deny, muốn **chặn một IP cụ thể** phải dùng NACL (hoặc WAF/firewall ở lớp khác).

**Ví dụ**
Chặn IP `198.51.100.23` bằng NACL, rule số thấp hơn rule allow:
```
aws ec2 create-network-acl-entry --network-acl-id acl-1 --ingress --rule-number 50 \
  --protocol -1 --rule-action deny --cidr-block 198.51.100.23/32
```
Rule `100` allow `0.0.0.0/0` port 443 nằm sau, nên IP này bị chặn trước khi tới rule allow. NACL stateless, nhớ cho phép cổng tạm thời (ephemeral 1024-65535) chiều ra.

**Tình huống thi**
"Chặn nhanh một địa chỉ IP đang tấn công EC2 ở public subnet." Đáp án: NACL deny. Sai: security group (không có deny; chỉ bỏ allow, nhưng nếu chỉ có allow `0.0.0.0/0` thì không loại một IP được).

**So sánh**
| | NACL | SG |
|---|---|---|
| Cấp | Subnet | ENI |
| Trạng thái | Stateless | Stateful |
| Deny | Có | Không |
| Thứ tự | Theo số | Tất cả cùng đánh giá |

---

### Slide 187 · Blocking an IP address – with an ALB
![Slide 187](images/slide-0187.png)

**🎙️ Theo bài giảng**
- Client kết nối tới ALB ở public subnet; ALB chuyển tới EC2 ở private subnet (bảo mật tốt hơn). EC2 có private IP, SG chỉ cho kết nối từ ALB.
- ALB thực hiện **connection termination**: client nối tới ALB, ALB nối tới EC2. Vì vậy có thể quản lý bảo mật ở mức ALB bằng SG của ALB và các tính năng của ALB; vẫn có thể dùng NACL ở mức public subnet để allow/deny.

**➕ Bổ sung**
**Hiểu sâu hơn**
Với ALB, kết nối TCP từ client **kết thúc tại ALB**, rồi ALB mở kết nối mới tới EC2. EC2 chỉ thấy IP của ALB (IP client nằm trong header `X-Forwarded-For`). Hệ quả: SG/NACL của *EC2* không lọc được IP client gốc; lọc ở **ALB** (SG của ALB, NACL subnet ALB) hoặc WAF.

**Ví dụ**
```
Client ─> [NACL public subnet] ─> ALB (SG-ALB) ─> [SG-EC2: chỉ từ SG-ALB] ─> EC2 (private)
```
Trên EC2 muốn chặn theo IP client phải đọc `X-Forwarded-For` trong ứng dụng/nginx:
```
set_real_ip_from 10.0.0.0/16;
real_ip_header X-Forwarded-For;
```

**Tình huống thi**
"EC2 sau ALB; thêm deny IP vào SG của EC2 nhưng không có tác dụng. Vì sao?" Vì EC2 thấy IP ALB. Cách đúng: NACL ở subnet của ALB, hoặc WAF trên ALB.

**Bẫy**
SG của EC2 nên chỉ nhận từ SG của ALB (tham chiếu SG), đừng mở `0.0.0.0/0`.

---

### Slide 188 · Blocking an IP address – with an NLB
![Slide 188](images/slide-0188.png)

**🎙️ Theo bài giảng**
- Tương tự với NLB: NLB có security group gắn với EC2; về bảo mật thì ALB và NLB giống nhau.

**➕ Bổ sung**
Với NLB (không tạo connection mới cho client như ALB), IP client thật thường được giữ nguyên ở target nên cần cho phép/chặn đúng ở SG/NACL của target; kiểm tra lại theo cấu hình preserve client IP.

**Hiểu sâu hơn**
NLB làm việc ở L4, mặc định **giữ IP client gốc** khi target là *instance ID* (với target IP thì tuỳ cấu hình, có thể dùng Proxy Protocol v2). Vì vậy EC2 thấy IP thật của client: SG/NACL của EC2 có thể lọc theo IP client. Từ 2023 NLB hỗ trợ security group; trước đó chỉ có thể kiểm soát ở target.

**Ví dụ**
```
Client ─> NLB (TCP 443) ─> EC2 (thấy IP client thật)
SG-EC2: allow 443 từ 0.0.0.0/0 (vì client IP trực tiếp), NACL subnet EC2: deny 198.51.100.23/32
```
Nếu NLB có SG, có thể cấu hình EC2 SG chỉ cho phép từ SG của NLB, và lọc client ở SG của NLB.

**Tình huống thi**
"Ứng dụng sau NLB cần chặn một IP độc hại, EC2 ở private subnet." Với NLB giữ client IP, dùng NACL ở subnet của target. So với ALB phải lọc tại ALB/WAF. Đề hay hỏi sự khác biệt này.

**So sánh**
| | ALB | NLB |
|---|---|---|
| Tầng | L7 | L4 |
| EC2 thấy IP client | Không (qua XFF) | Có (instance target) |
| Gắn WAF | Có | Không |

---

### Slide 189 · Blocking an IP address – ALB + WAF
![Slide 189](images/slide-0189.png)

**🎙️ Theo bài giảng**
- Gắn WAF vào ALB để lọc theo IP. Có chi phí vì thêm firewall ở ALB, nhưng WAF còn nhiều tính năng hơn lọc IP, cho nhiều quyền kiểm soát và phòng thủ nếu ALB được public.

**➕ Bổ sung**
**Hiểu sâu hơn**
WAF chặn IP bằng **IP set** (chứa được rất nhiều CIDR), tự cập nhật được bằng API/Lambda, và kết hợp điều kiện: "IP này **và** path `/admin`". Khác với NACL (giới hạn số rule), WAF linh hoạt hơn nhưng tính phí theo Web ACL, rule và số request.

**Ví dụ**
```
aws wafv2 create-ip-set --name blocked --scope REGIONAL --ip-address-version IPV4 \
  --addresses 198.51.100.23/32 203.0.113.0/24
```
Rule: `IPSetReferenceStatement` > Action Block, gắn vào Web ACL của ALB.
Tự động hoá: GuardDuty finding > EventBridge > Lambda > cập nhật IP set (chặn IP độc hại).

**Tình huống thi**
"Chặn danh sách IP lớn và thay đổi thường xuyên, ứng dụng sau ALB." Đáp án: WAF IP set trên ALB. Sai: NACL (giới hạn số rule), SG (không deny).

**So sánh**
| | NACL | WAF |
|---|---|---|
| Số IP | Ít | Nhiều (IP set) |
| Tầng | L3/4 | L7 |
| Chi phí | Miễn phí | Tính phí |
| Điều kiện thêm | Không | Có (URI, header...) |

---

### Slide 190 · Blocking an IP address – ALB, CloudFront & WAF
![Slide 190](images/slide-0190.png)

**🎙️ Theo bài giảng**
- CloudFront đứng trước ALB (ALB ở chế độ public): CloudFront gửi traffic từ các edge location bằng public IP của chúng vào ALB.
- **NACL không giúp lọc client** vì client không chạm tới hạ tầng AWS mà là CloudFront. Vì vậy phải cấu hình SG của ALB chỉ cho phép public IP của CloudFront.
- Các lớp bảo vệ: **Geo Restriction** của CloudFront để chặn một quốc gia đang tấn công; **WAF** ở CloudFront để lọc IP và dùng các tính năng khác.
- Mẹo học: khi khó hiểu rule, hãy vẽ đường đi của gói tin, sẽ thấy phải đặt rule ở tầng nào.

**➕ Bổ sung**
**Hiểu sâu hơn**
Khi CloudFront đứng trước, IP đến ALB là IP của edge CloudFront; NACL/SG ở ALB không thấy client thật. Do đó phải chặn **ở CloudFront**: **WAF** (IP, rate, geo) và **Geo restriction**. Tại ALB chỉ cho CloudFront đi vào (prefix list hoặc header bí mật), không để ai gọi thẳng.

**Ví dụ**
```
Client ─> CloudFront (WAF: block IP/geo) ─> ALB (SG: chỉ prefix list CloudFront) ─> EC2
```
Geo restriction (allow/deny list) bật ở distribution:
```
aws cloudfront update-distribution ... --restrictions GeoRestriction={RestrictionType=blacklist,Quantity=1,Items=[XX]}
```
Nếu cần theo IP client thật ở origin: header `CloudFront-Viewer-Address`/`X-Forwarded-For`.

**Tình huống thi**
"Chặn một IP cụ thể truy cập ứng dụng sau CloudFront + ALB." Đáp án: WAF ở CloudFront (hoặc geo restriction nếu là cả nước). Sai: NACL ở subnet ALB (chỉ thấy IP edge), SG của ALB (không deny).

**Bẫy**
Geo restriction của CloudFront là allow/deny **theo quốc gia**, không theo IP; theo IP dùng WAF.

---

## Bài 42 – Amazon Inspector

### Slide 191 · Amazon Inspector
![Slide 191](images/slide-0191.png)

**🎙️ Theo bài giảng**
- Đánh giá bảo mật tự động cho ba loại đối tượng:
  - **EC2 instance**: dùng SSM agent; phân tích khả năng truy cập mạng ngoài ý muốn và hệ điều hành đang chạy so với lỗ hổng đã biết, liên tục. Không có agent thì quét agentless trên EBS snapshot.
  - **Container image** push lên Amazon ECR: được quét lỗ hổng ngay khi push.
  - **Lambda function**: tìm lỗ hổng trong code và dependency, đánh giá khi deploy.
- Báo cáo findings vào **Security Hub** và gửi event tới **EventBridge** để tự động hóa.

**➕ Bổ sung**
**Hiểu sâu hơn**
Inspector là máy quét **lỗ hổng** (CVE) và phơi bày mạng, chạy liên tục sau khi bật (Inspector v2), không cần lên lịch. EC2 cần **SSM Agent** (và instance được quản lý bởi Systems Manager) để quét package; không agent thì quét không agent bằng snapshot EBS. ECR: quét khi push và quét liên tục lại khi có CVE mới. Lambda: quét dependency và (tuỳ chọn) code.

**Ví dụ**
```
aws inspector2 enable --resource-types EC2 ECR LAMBDA
aws inspector2 list-findings --filter-criteria '{"severity":[{"comparison":"EQUALS","value":"CRITICAL"}]}'
```
Finding `CVE-2024-xxxx` ở package `openssl` trên 12 instance, severity High, có `inspectorScore`; kèm bản vá đề xuất. EventBridge bắt `Inspector2 Finding` > Lambda tạo ticket hoặc kích SSM Patch Manager.

**Tình huống thi**
"Tự động phát hiện lỗ hổng phần mềm trên EC2 và image container trong ECR." Đáp án: Amazon Inspector. Sai: GuardDuty (mối đe doạ runtime), Macie (dữ liệu nhạy cảm S3), Config (cấu hình).

**So sánh**
| | Inspector | GuardDuty |
|---|---|---|
| Tìm | Lỗ hổng, phơi bày mạng | Hoạt động đáng ngờ |
| Đối tượng | EC2, ECR, Lambda | Account, workload |

---

### Slide 192 · What does Amazon Inspector evaluate?
![Slide 192](images/slide-0192.png)

**🎙️ Theo bài giảng**
- Nhớ: Inspector chỉ dành cho EC2 instance đang chạy, container image trên ECR và Lambda function.
- Quét liên tục, chỉ khi cần: lỗ hổng package (EC2, ECR, Lambda) theo cơ sở dữ liệu CVE; network reachability (EC2). Khi CVE database cập nhật, Inspector tự quét lại toàn bộ hạ tầng.
- Mỗi lỗ hổng có **risk score** để ưu tiên xử lý.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai nhóm kiểm tra. *Package vulnerability*: so sánh danh sách phần mềm cài trên máy/image/function với cơ sở dữ liệu CVE. *Network reachability* (EC2): phân tích SG, NACL, route, IGW... xem cổng nào đạt tới được từ internet (ví dụ SSH mở ra `0.0.0.0/0`). Risk score kết hợp CVSS với ngữ cảnh (có exposed ra internet không), giúp ưu tiên.

**Ví dụ**
Một EC2 chạy Apache lỗi thời, ở public subnet với SG mở 80: Inspector đưa score cao hơn một EC2 cùng lỗi ở private subnet không expose.
Image `app:1.4` push lên ECR, ngày mai có CVE mới cho `glibc`: Inspector tự quét lại và tạo finding mới dù không push gì.

**Tình huống thi**
"Cần biết instance nào có cổng truy cập được từ internet không cần thiết." Đáp án: Inspector network reachability. "Quét lại tự động khi có CVE mới" > Inspector (continuous scanning).

**Bẫy**
Inspector **không** quét S3, RDS, hay nội dung (đó là Macie); không quét instance đã tắt.

---

### Slide 193 · Vulnerability Scanning in CI/CD (Shift Left)
![Slide 193](images/slide-0193.png)

**🎙️ Theo bài giảng**
- Shift left: bắt lỗ hổng ngay trong pipeline trước khi lên production.
- **CodePipeline** có action "Amazon Inspector scan" quét source code hoặc ECR image; nếu có finding vượt ngưỡng severity (critical, high) thì pipeline fail, không thì mới deploy.
- Hoặc trong **CodeBuild**: quét image trước khi push, fail nếu CRITICAL.
- Finding cũng đi qua EventBridge → SNS để thông báo, nhưng EventBridge **không dùng để chặn pipeline** (bất đồng bộ, chỉ notify). Chỗ đặt được gate là CodeBuild hoặc action Inspector trong CodePipeline.

**➕ Bổ sung**
**Hiểu sâu hơn**
Shift left = đẩy kiểm tra bảo mật về sớm trong vòng đời (build/test) vì sửa lúc phát triển rẻ hơn nhiều so với production. Chốt chặn phải ở **bước đồng bộ** của pipeline, nếu không lỗ hổng vẫn được deploy trước khi cảnh báo tới.

**Ví dụ**
```
Code ─> CodeBuild (build image) ─> push ECR ─> Inspector scan
        ─> CodePipeline: bước "InspectorScan" ─ critical > 0 ─> FAIL (dừng)
                                                └ ok ─> Deploy
```
Trong CodeBuild, dùng SBOM + Inspector scan, nếu có finding vượt ngưỡng thì `exit 1`. Cảnh báo bổ sung: EventBridge `Inspector2 Finding` > SNS.

**Tình huống thi**
"Ngăn image có lỗ hổng critical được deploy lên ECS." Đáp án: scan trong pipeline (Inspector/CodeBuild) và fail build. Sai: EventBridge + Lambda xoá image **sau** khi đã deploy (phản ứng, không ngăn), GuardDuty.

**So sánh**
| Cách | Ngăn chặn | Thông báo |
|---|---|---|
| Gate trong CodePipeline/CodeBuild | Có | Có |
| EventBridge > SNS | Không | Có |

---

## Bài 43 – AWS Config

### Slide 194 · AWS Config
![Slide 194](images/slide-0194.png)

**🎙️ Theo bài giảng**
- Giúp audit và ghi nhận tuân thủ của tài nguyên AWS; ghi lại cấu hình và thay đổi theo thời gian.
- Config rule chỉ đánh giá compliance, **không ngăn hành động** (không có deny). Ví dụ: rule kiểm tra SSH mở trong SG; nếu ai đó mở SSH rule vẫn không chặn, chỉ báo non-compliant (qua SNS) để admin xử lý. Muốn chặn thì hợp với SCP.
- Câu hỏi Config trả lời được: có SSH không hạn chế trong SG không? Bucket có public access không? Cấu hình ALB đã thay đổi thế nào theo thời gian (để truy ngược lỗi)?
- Nhận cảnh báo qua SNS khi có thay đổi.
- Config là dịch vụ **theo region**, phải bật ở mỗi region cần; có thể **aggregate** nhiều region và account vào một account trung tâm (hợp security account).

**➕ Bổ sung**
**Hiểu sâu hơn**
Config chạy theo mô hình: **Configuration Recorder** ghi lại *configuration item* (CI) cho mỗi thay đổi tài nguyên > lưu timeline (S3) > **rule** đánh giá CI thành `COMPLIANT`/`NON_COMPLIANT`. Config **phát hiện** chứ không **ngăn**. Muốn ngăn: SCP, IAM, hoặc auto-remediation sau đó (tự đưa về đúng).

**Ví dụ**
Bật managed rule cấm SSH mở rộng:
```
aws configservice put-config-rule --config-rule '{
 "ConfigRuleName":"restricted-ssh",
 "Source":{"Owner":"AWS","SourceIdentifier":"INCOMING_SSH_DISABLED"}}'
```
Query tổng hợp bằng **advanced query** (SQL): 
```sql
SELECT resourceId WHERE resourceType='AWS::EC2::SecurityGroup' AND configuration.ipPermissions.fromPort = 22
```

**Tình huống thi**
"Theo dõi cấu hình security group thay đổi thế nào theo thời gian và kiểm tra tuân thủ." Đáp án: AWS Config. "Ai thực hiện thay đổi" > CloudTrail (Config hiển thị cùng). "Ngăn ai đó mở port" > SCP/IAM, không phải Config.

**So sánh**
| | Config | CloudTrail |
|---|---|---|
| Ghi gì | Trạng thái cấu hình | Lời gọi API |
| Trả lời | "Đang thế nào, trước đó thế nào" | "Ai đã làm" |

**Bẫy**
Config tính phí theo số CI và đánh giá rule; bật cho mọi region sẽ tốn.

---

### Slide 195 · AWS Config Resource
![Slide 195](images/slide-0195.png)

**🎙️ Theo bài giảng**
- Xem compliance của một resource theo thời gian (đỏ khi non-compliant, xanh khi đã tuân thủ).
- Xem cấu hình resource theo thời gian: khi nào và đổi gì.
- Nếu bật CloudTrail thì xem được cả API call: ai đổi và khi nào, ngay trong Config.

**➕ Bổ sung**
**Hiểu sâu hơn**
Trang resource trong Config là "băng thời gian": mỗi mốc là một configuration item, so sánh được hai phiên bản (diff). Kết hợp CloudTrail ta biết *ai* thay đổi. Dùng để điều tra "từ lúc nào thì ứng dụng lỗi", và làm bằng chứng kiểm toán.

**Ví dụ**
Một ALB bắt đầu trả 502 lúc 14:00. Mở Config > resource ALB, thấy lúc 13:55 `idleTimeout` đổi 60 > 1, người đổi: `role/Deployer` (từ CloudTrail). Rollback giá trị.
```
aws configservice get-resource-config-history --resource-type AWS::ElasticLoadBalancingV2::LoadBalancer \
  --resource-id <arn>
```

**Tình huống thi**
"Cần xem cấu hình của EC2 vào một thời điểm trong quá khứ." Đáp án: AWS Config history. Sai: CloudWatch Logs (không lưu cấu hình), CloudTrail (chỉ có API call, không có trạng thái đầy đủ).

**Mẹo**
Cần lưu >7 năm? Config có retention cấu hình (mặc định 7 năm), nhưng nếu cần dài hơn, xuất snapshot/lịch sử sang S3.

---

### Slide 196 · AWS Config Rules
![Slide 196](images/slide-0196.png)

**🎙️ Theo bài giảng**
- Có hàng trăm managed rule; có thể viết custom rule bằng Lambda hoặc CloudFormation Guard (ví dụ mọi EBS phải là gp2, mọi EC2 phải là t2.micro).
- Phạm vi (scope) rule: theo resource type, ID hoặc tag (ví dụ chỉ tài nguyên tag Env=Prod).
- Kích hoạt: mỗi khi có thay đổi cấu hình và/hoặc theo chu kỳ (ví dụ mỗi ngày quét mọi EBS).
- Non-compliant thì kích EventBridge (nối Lambda hoặc bất kỳ đích EventBridge nào).
- Có **auto remediation** qua **SSM Automation**: làm được nhiều hơn Lambda, ví dụ sửa rule security group ngay, dừng instance có tag không được phép; hành động viết trong automation document.

**➕ Bổ sung**
**Hiểu sâu hơn**
Kiểu kích hoạt: *Configuration changes* (khi tài nguyên đổi), *Periodic* (theo lịch). Khi non-compliant có hai đường: **thông báo** (EventBridge > SNS/Lambda) và **remediation** (SSM Automation document). Custom rule viết bằng Lambda hoặc CloudFormation Guard (policy as code, không cần Lambda).

**Ví dụ**
Remediation: nếu S3 bucket public, chạy `AWS-DisableS3BucketPublicReadWrite`:
```
aws configservice put-remediation-configurations --remediation-configurations '[{
 "ConfigRuleName":"s3-bucket-public-read-prohibited",
 "TargetType":"SSM_DOCUMENT","TargetId":"AWS-DisableS3BucketPublicReadWrite",
 "Automatic":true,"MaximumAutomaticAttempts":3,"RetryAttemptSeconds":60,
 "Parameters":{"AutomationAssumeRole":{"StaticValue":{"Values":["arn:aws:iam::111122223333:role/ConfigRemediation"]}},
               "S3BucketName":{"ResourceValue":{"Value":"RESOURCE_ID"}}}}]'
```

**Tình huống thi**
"Tự động khôi phục tuân thủ khi ai đó mở public bucket." Đáp án: Config rule + auto-remediation (SSM Automation). "Rule tuỳ chỉnh phức tạp" > Lambda. "Kiểm tra IaC trước deploy" > CloudFormation Guard (`cfn-guard`).

**So sánh**
| Cần | Chọn |
|---|---|
| Chỉ báo | Config rule + SNS/EventBridge |
| Tự sửa | Config rule + SSM Automation |
| Chặn ngay từ đầu | SCP/IAM, Service Control |

---

### Slide 197 · AWS Config – Conformance Pack
![Slide 197](images/slide-0197.png)

**🎙️ Theo bài giảng**
- Tập hợp các Config rule và remediation action; triển khai cho một account/region hoặc xuyên cả AWS Organization.
- Có pack mẫu dựng sẵn hoặc tự tạo custom pack; có thể chứa custom Config rule.
- Có thể đặt **delegated administrator** (có thể là member account) để triển khai pack cho Organization.
- Trong pack, mỗi Config rule có owner là AWS (managed) hay custom.

**➕ Bổ sung**
**Hiểu sâu hơn**
Conformance pack là *gói YAML* (giống CloudFormation) gồm nhiều rule và remediation, ví dụ "Operational Best Practices for PCI DSS". Triển khai bằng một lệnh tới nhiều account/region, báo cáo tổng hợp tuân thủ. Phù hợp khi cần chứng minh theo khung quy chuẩn (CIS, NIST, HIPAA...).

**Ví dụ**
```
aws configservice put-organization-conformance-pack --organization-conformance-pack-name pci \
  --template-s3-uri s3://my-templates/pci.yaml --delivery-s3-bucket awsconfigconforms-org
```
Chạy ở management hoặc **delegated administrator**. Xem kết quả tổng hợp trong **Config aggregator**.

**Tình huống thi**
"Triển khai bộ kiểm tra tuân thủ PCI cho mọi account trong Organization với một template." Đáp án: Config conformance pack (organization conformance pack). Sai: tạo từng rule bằng tay ở mỗi account, hay StackSets cho từng rule (nhiều việc, thiếu báo cáo gộp).

**So sánh**
| | Config rule đơn | Conformance pack |
|---|---|---|
| Đơn vị | 1 rule | Nhiều rule + remediation |
| Triển khai Org | Từng rule | Một template |

**Bẫy**
Conformance pack nằm ở mức Config, không thay Security Hub (Security Hub gom finding nhiều nguồn và chạy các security standard).

---

## Bài 44 – AWS Managed Logs

### Slide 198 · AWS Managed Logs
![Slide 198](images/slide-0198.png)

**🎙️ Theo bài giảng**
Các log do dịch vụ AWS tạo ra và đích gửi cần nhớ:
- **Load Balancer access logs** (ALB, NLB, CLB) → S3: chi tiết mọi request tới LB.
- **CloudTrail logs** → S3 và CloudWatch Logs: log mọi API call trong account.
- **VPC Flow Logs** → S3, CloudWatch Logs, Amazon Data Firehose: thông tin lưu lượng IP vào/ra network interface trong VPC.
- **Route 53 access logs** → CloudWatch Logs: các query mà Route 53 nhận.
- **S3 access logs** → một bucket S3 khác: chi tiết request vào bucket.
- **CloudFront access logs** → S3: chi tiết mọi request của user tới CloudFront.
- **AWS Config** → S3: xuất cấu hình để backup và phân tích.

**➕ Bổ sung**
| Log | Đích |
|---|---|
| Load Balancer access logs | S3 |
| CloudTrail | S3, CloudWatch Logs |
| VPC Flow Logs | S3, CloudWatch Logs, Data Firehose |
| Route 53 query logs | CloudWatch Logs |
| S3 access logs | S3 |
| CloudFront access logs | S3 |
| AWS Config | S3 |

**Hiểu sâu hơn**
Ghi nhớ bằng câu: "log nào > vào đâu". Nhiều log mặc định **tắt**, bạn phải bật (ELB access logs, VPC Flow Logs, S3 access logs, CloudFront logs, Route 53 query logs). Tất cả đều có phí lưu trữ. Với kiểm toán, tập hợp về S3 tập trung và dùng Athena.

**Ví dụ**
Bật VPC Flow Logs tới S3:
```
aws ec2 create-flow-logs --resource-type VPC --resource-ids vpc-0abc --traffic-type ALL \
  --log-destination-type s3 --log-destination arn:aws:s3:::flow-logs-bkt
```
Truy vấn IP bị REJECT nhiều nhất bằng Athena:
```sql
SELECT srcaddr, count(*) c FROM vpc_flow_logs WHERE action='REJECT' GROUP BY srcaddr ORDER BY c DESC LIMIT 10;
```

**Tình huống thi**
| Đề hỏi | Log |
|---|---|
| Ai gọi API | CloudTrail |
| Lưu lượng IP vào/ra ENI | VPC Flow Logs |
| Request từng client tới ALB | ELB access logs |
| DNS query tới hosted zone | Route 53 query logging (CloudWatch Logs) |
| Request tới bucket | S3 access logs |
| Cấu hình thay đổi | AWS Config |

**Bẫy**
Route 53 query log đi **CloudWatch Logs** (trong vùng us-east-1 cho hosted zone công khai), không đi S3 trực tiếp.

---

## Bài 45 – Amazon GuardDuty

### Slide 199 · Amazon GuardDuty
![Slide 199](images/slide-0199.png)

**🎙️ Theo bài giảng**
- Phát hiện mối đe doạ thông minh để bảo vệ account; dùng machine learning, phát hiện bất thường và dữ liệu bên thứ ba.
- Bật chỉ một click, dùng thử 30 ngày, không cần cài phần mềm.
- Dữ liệu đầu vào:
  - CloudTrail event logs: API call bất thường, triển khai trái phép.
  - CloudTrail management events (ví dụ tạo VPC subnet, tạo trail).
  - CloudTrail S3 data events (get object, list objects, delete object…).
  - VPC Flow Logs: lưu lượng nội bộ hay IP bất thường.
  - DNS logs: EC2 bị xâm nhập gửi dữ liệu mã hoá trong query DNS.
  - Tính năng tuỳ chọn: EKS audit logs, RDS và Aurora, EBS, Lambda, S3 data events…
- Có thể tạo rule EventBridge để nhận thông báo khi có finding; đích là Lambda hoặc SNS.
- Đề thi: GuardDuty bảo vệ chống tấn công tiền điện tử (cryptocurrency) vì có finding riêng cho việc này.

**➕ Bổ sung**
**Hiểu sâu hơn**
GuardDuty đọc **bản sao** log của AWS (bạn không bật gì riêng cho Flow Logs/CloudTrail/DNS), đối chiếu với threat intelligence và mô hình ML để tạo **finding** có mức nghiêm trọng. Ví dụ finding: `UnauthorizedAccess:EC2/SSHBruteForce`, `CryptoCurrency:EC2/BitcoinTool.B`, `Recon:IAMUser/...`, `Exfiltration:S3/...`. Không ảnh hưởng hiệu năng vì không cần agent (trừ Runtime Monitoring).

**Ví dụ**
```
aws guardduty create-detector --enable
```
Tự động đáp ứng: finding > EventBridge > Lambda gắn security group cách ly lên EC2 bị nghi:
```json
{ "source":["aws.guardduty"],"detail-type":["GuardDuty Finding"],"detail":{"severity":[{"numeric":[">=",7]}]} }
```

**Tình huống thi**
"Phát hiện EC2 bị dùng đào tiền điện tử và liên lạc IP độc hại." Đáp án: GuardDuty. Sai: Inspector (lỗ hổng phần mềm), Macie (PII), Detective (điều tra sau khi có finding).

**Bẫy**
GuardDuty **phát hiện**, không **ngăn**. Hành động phản ứng do bạn tự động hoá bằng EventBridge.

---

### Slide 200 · Amazon GuardDuty (sơ đồ)
![Slide 200](images/slide-0200.png)

**🎙️ Theo bài giảng**
- VPC Flow Logs, CloudTrail logs, DNS logs luôn là nguồn đầu vào; thêm các tính năng tuỳ chọn: S3 logs, EBS volumes, Lambda network activity, RDS/Aurora login activity, EKS audit logs và runtime monitoring (sẽ còn thêm theo thời gian).
- GuardDuty sinh finding → tạo event EventBridge → rule kích hoạt tự động hóa (Lambda) hoặc thông báo (SNS).

**➕ Bổ sung**
**Hiểu sâu hơn**
Có hai nhóm nguồn. *Foundational* (luôn đọc): CloudTrail management events, VPC Flow Logs, DNS logs. *Protection plans* (bật thêm): S3, EKS audit logs/Runtime, EBS malware, RDS login, Lambda network activity. Bật thêm thì phát hiện nhiều hơn nhưng tính phí.

**Ví dụ**
```
Nguồn (CloudTrail, Flow, DNS, S3...) ─> GuardDuty ─> Finding
                                                  ├─> EventBridge ─> Lambda (cách ly)
                                                  ├─> EventBridge ─> SNS (báo)
                                                  └─> Security Hub / Detective
```
Finding có thể xuất sang S3 (mã hoá KMS) để lưu lâu.

**Tình huống thi**
"Tự động chặn IP độc hại do GuardDuty phát hiện ở NACL." Đáp án: GuardDuty > EventBridge > Lambda cập nhật NACL/WAF IP set. Sai: GuardDuty tự chặn (không có).

**So sánh**
| Cần | Dịch vụ |
|---|---|
| Phát hiện mối đe doạ | GuardDuty |
| Điều tra root cause | Detective |
| Gom finding nhiều nguồn | Security Hub |

---

### Slide 201 · GuardDuty – Delegated Administrator
![Slide 201](images/slide-0201.png)

**🎙️ Theo bài giảng**
- Trong AWS Organization, một member account có thể được chỉ định là **GuardDuty delegated administrator**, có toàn quyền bật và quản lý GuardDuty cho mọi account trong Organization.
- Việc chỉ định **chỉ thực hiện được bằng management account** của Organization.

**➕ Bổ sung**
**Hiểu sâu hơn**
Quản lý tập trung nhiều account: management account **chỉ định** delegated administrator (bằng `enable-organization-admin-account`), sau đó chính admin đó bật GuardDuty, **tự động bật cho account mới** (auto-enable), và xem finding của mọi account trong một chỗ. Security team không cần quyền management account hằng ngày, đúng *least privilege*.

**Ví dụ**
```
# Chạy ở management account
aws guardduty enable-organization-admin-account --admin-account-id 999988887777
# Chạy ở admin account
aws guardduty update-organization-configuration --detector-id <id> --auto-enable-organization-members ALL
```

**Tình huống thi**
"Security account muốn bật và quản lý GuardDuty cho toàn bộ Organization, tự động với account mới." Đáp án: delegated administrator, chỉ định bởi management account. Sai: mời từng account thủ công (làm được nhưng không mở rộng), chỉ dùng management account vận hành hằng ngày (vi phạm tách quyền).

**Bẫy**
Pattern này lặp ở nhiều dịch vụ (Security Hub, Macie, Config, Inspector, Firewall Manager, Detective): delegate admin cho security account.

---

## Bài 46 – IAM Advanced Policies

### Slide 202 · IAM Conditions (1)
![Slide 202](images/slide-0202.png)

**🎙️ Theo bài giảng**
- Điều kiện áp dụng cho mọi loại policy: user policy, resource policy (ví dụ S3 bucket), endpoint policy…
- **`aws:SourceIp`**: giới hạn IP của client gọi API. Policy mẫu Deny mọi thứ nếu không nằm trong hai dải CIDR; dùng để chỉ cho phép dùng AWS từ mạng công ty.
- **`aws:RequestedRegion`**: giới hạn region gọi API. Policy mẫu Deny EC2, RDS, DynamoDB ở eu-central-1 và eu-west-1; thường dùng ở SCP của Organization để chỉ cho phép/chặn một số region.

**➕ Bổ sung**
**Hiểu sâu hơn**
Condition làm policy "có ngữ cảnh": cùng một action nhưng cho phép khi nào/từ đâu. Cú pháp: `Condition: { <operator>: { <key>: <value> } }`. Nhiều điều kiện cùng operator là AND; nhiều giá trị của một key là OR. Chú ý `aws:SourceIp` **không hoạt động** khi gọi qua VPC endpoint hoặc từ dịch vụ AWS thay mặt bạn (dùng `aws:ViaAWSService` để loại trừ).

**Ví dụ**
Chỉ cho dùng AWS từ mạng công ty, ngoại trừ dịch vụ AWS gọi giúp:
```json
{ "Effect":"Deny","Action":"*","Resource":"*",
  "Condition":{ "NotIpAddress":{"aws:SourceIp":["203.0.113.0/24"]},
                "Bool":{"aws:ViaAWSService":"false"} } }
```
SCP chỉ cho phép Tokyo và Singapore:
```json
{ "Effect":"Deny","NotAction":["iam:*","organizations:*","sts:*","support:*"],"Resource":"*",
  "Condition":{"StringNotEquals":{"aws:RequestedRegion":["ap-northeast-1","ap-southeast-1"]}} }
```

**Tình huống thi**
"Chặn mọi account trong Org tạo tài nguyên ngoài hai region cho phép." Đáp án: SCP với `aws:RequestedRegion` và loại trừ dịch vụ global (IAM...). Sai: IAM policy từng account (admin local gỡ được).

---

### Slide 203 · IAM Conditions (2)
![Slide 203](images/slide-0203.png)

**🎙️ Theo bài giảng**
- **`ec2:ResourceTag`**: tiền tố `ec2:` nên áp cho tag của EC2 instance. Ví dụ cho start/stop instance nếu `ResourceTag/Project = DataAnalytics`. Kết hợp `aws:PrincipalTag` (tag của user, không phải của EC2) → user phải thuộc department data.
- **`aws:MultiFactorAuthPresent`**: ép MFA. Ví dụ user làm được mọi thứ trên EC2 nhưng chỉ stop/terminate khi có MFA (Deny khi giá trị là false).

**➕ Bổ sung**
**Hiểu sâu hơn**
Tag-based access control (ABAC) cho phép một policy dùng cho mọi dự án: so khớp tag của **principal** (`aws:PrincipalTag/...`) với tag của **tài nguyên** (`ec2:ResourceTag/...`, `s3:ExistingObjectTag/...`). Thêm user/dự án mới chỉ cần gắn tag, không sửa policy. MFA condition: `aws:MultiFactorAuthPresent` chỉ có khi phiên đăng nhập có MFA (với access key dài hạn thì key này **không có**, nên dùng `BoolIfExists`).

**Ví dụ**
ABAC: user chỉ start/stop instance cùng project với mình:
```json
{ "Effect":"Allow","Action":["ec2:StartInstances","ec2:StopInstances"],"Resource":"*",
  "Condition":{"StringEquals":{"ec2:ResourceTag/Project":"${aws:PrincipalTag/Project}"}} }
```
Ép MFA cho stop/terminate:
```json
{ "Effect":"Deny","Action":["ec2:StopInstances","ec2:TerminateInstances"],"Resource":"*",
  "Condition":{"BoolIfExists":{"aws:MultiFactorAuthPresent":"false"}} }
```

**Tình huống thi**
"Mỗi team chỉ quản lý EC2 của team mình, không phải sửa policy khi thêm team." Đáp án: ABAC với tag. Sai: một policy cho mỗi team (không mở rộng).

**Bẫy**
Phải kiểm soát ai gắn/sửa tag (thêm Deny `ec2:CreateTags`/`DeleteTags` trên tag quan trọng), nếu không user tự đổi tag để leo quyền.

---

### Slide 204 · IAM for S3
![Slide 204](images/slide-0204.png)

**🎙️ Theo bài giảng**
- Hai statement: `s3:ListBucket` áp cho ARN `arn:aws:s3:::test` (quyền mức bucket nên chỉ định đúng bucket).
- `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject` áp cho `arn:aws:s3:::test/*` (quyền mức object, `/*` đại diện mọi object).
- Hay ra thi: phân biệt ARN bucket và ARN object.

**➕ Bổ sung**
**Hiểu sâu hơn**
S3 có hai kiểu ARN: bucket `arn:aws:s3:::name` (cho thao tác cấp bucket: `ListBucket`, `GetBucketLocation`) và object `arn:aws:s3:::name/*` (cho `GetObject`, `PutObject`, `DeleteObject`). Đặt sai resource là nguyên nhân phổ biến của `AccessDenied`.

**Ví dụ**
```json
{ "Version":"2012-10-17","Statement":[
 { "Effect":"Allow","Action":["s3:ListBucket"],"Resource":"arn:aws:s3:::test" },
 { "Effect":"Allow","Action":["s3:GetObject","s3:PutObject","s3:DeleteObject"],"Resource":"arn:aws:s3:::test/*" }]}
```
Giới hạn một "thư mục" `home/${aws:username}/`:
```json
"Condition":{"StringLike":{"s3:prefix":["home/${aws:username}/*"]}}
```
(áp cho `ListBucket`).

**Tình huống thi**
Người dùng `aws s3 ls s3://test` được nhưng `aws s3 cp` lỗi `AccessDenied`. Nguyên nhân: policy chỉ có quyền trên `arn:aws:s3:::test` (bucket), thiếu `/*` cho object. Sửa: thêm resource `arn:aws:s3:::test/*`.

**Bẫy**
`s3:*` trên `arn:aws:s3:::test/*` không cho `ListBucket` (vì ListBucket cần ARN bucket).

---

### Slide 205 · Resource Policies & aws:PrincipalOrgID
![Slide 205](images/slide-0205.png)

**🎙️ Theo bài giảng**
- `aws:PrincipalOrgID` dùng trong resource policy để chỉ cho phép các account là thành viên của một AWS Organization.
- Ví dụ: bucket policy cho `PutObject`/`GetObject` chỉ khi API call từ account có `PrincipalOrgID` đúng; member account truy cập được, user ngoài Organization bị từ chối.

**➕ Bổ sung**
**Hiểu sâu hơn**
Trước đây để cho cả tổ chức truy cập, bạn phải liệt kê từng account ID, và bổ sung mỗi lần có account mới. `aws:PrincipalOrgID` cho phép "mọi account trong Org của tôi" trong một dòng. Account mới tự được hưởng, account bị rời Org tự mất quyền. Ngoài ra có `aws:PrincipalOrgPaths` để giới hạn theo OU.

**Ví dụ**
Bucket policy cho cả Org đọc từ bucket chia sẻ:
```json
{ "Effect":"Allow","Principal":"*","Action":["s3:GetObject"],
  "Resource":"arn:aws:s3:::shared-assets/*",
  "Condition":{"StringEquals":{"aws:PrincipalOrgID":"o-a1b2c3d4e5"}} }
```
`Principal: "*"` nhưng điều kiện giới hạn thành chỉ thành viên Org. Hoạt động với S3, SQS, SNS, KMS key policy, Secrets Manager...

**Tình huống thi**
"Cho mọi account trong Organization (hiện tại và tương lai) đọc bucket, không liệt kê từng account." Đáp án: `aws:PrincipalOrgID` trong resource policy. Sai: danh sách account ID (phải cập nhật), tạo role ở mỗi account.

**Bẫy**
`Principal: "*"` đi với điều kiện bắt buộc; thiếu điều kiện là public. Truy cập cần cả IAM bên account người gọi.

---

## Bài 47 – EC2 Instance Connect

### Slide 206 · EC2 Instance Connect (SendSSHPublicKey API)
![Slide 206](images/slide-0206.png)

**🎙️ Theo bài giảng**
- Security group của EC2 mở inbound SSH port 22 với source là dải IP của dịch vụ EC2 Instance Connect (lấy từ một URL công bố dải IP của AWS).
- Khi user khởi tạo EC2 Instance Connect (từ Console hoặc CLI), phía sau nó dùng API **`SendSSHPublicKey`** để đẩy một SSH public key dùng một lần lên instance, có hiệu lực **60 giây**.
- Trong 60 giây đó bạn kết nối bằng private key tương ứng. Bạn cũng có thể tự gọi API này.
- Mọi kết nối đều được ghi vào **CloudTrail**, nên có audit đầy đủ.

**➕ Bổ sung**
**Hiểu sâu hơn**
Vấn đề: quản lý và xoay key SSH cho nhiều người rất rắc rối. EC2 Instance Connect đẩy public key **tạm thời** (metadata, hiệu lực 60 giây) lên instance, xác thực người dùng bằng **IAM** (`ec2-instance-connect:SendSSHPublicKey`) thay vì key lâu dài. Bạn không phải phân phối `.pem`. Cần cài agent (Amazon Linux 2/2023, Ubuntu có sẵn) và SG mở port 22 cho dải IP dịch vụ (hoặc dùng **EC2 Instance Connect Endpoint** để vào instance riêng tư không cần public IP).

**Ví dụ**
```
aws ec2-instance-connect send-ssh-public-key --instance-id i-0abc --instance-os-user ec2-user \
  --ssh-public-key file://my_key.pub
ssh -i my_key ec2-user@<ip>      # trong 60 giây
```
IAM policy:
```json
{ "Effect":"Allow","Action":"ec2-instance-connect:SendSSHPublicKey",
  "Resource":"arn:aws:ec2:ap-northeast-1:111122223333:instance/*",
  "Condition":{"StringEquals":{"ec2:ResourceTag/Env":"dev"}} }
```

**Tình huống thi**
"Cho dev SSH vào EC2 theo IAM, có audit, không quản lý key dài hạn." Đáp án: EC2 Instance Connect (hoặc Session Manager). Sai: chia sẻ file `.pem` chung.

**So sánh**
| | Instance Connect | Session Manager |
|---|---|---|
| Port 22 mở | Cần | Không cần |
| Cần agent SSM | Không | Có |
| Audit | CloudTrail | CloudTrail + log phiên |

---

## Bài 48 – AWS Security Hub

### Slide 207 · AWS Security Hub
![Slide 207](images/slide-0207.png)

**🎙️ Theo bài giảng**
- Công cụ bảo mật trung tâm để quản lý bảo mật qua nhiều account và tự động hóa kiểm tra bảo mật.
- Có dashboard tích hợp cho thấy tình trạng bảo mật/compliance để hành động nhanh.
- Tự động gom cảnh báo từ các dịch vụ AWS và công cụ đối tác: Config, GuardDuty, Inspector, Macie, IAM Access Analyzer, Systems Manager, Firewall Manager, AWS Health, AWS Partner solutions (và có thể thêm).
- **Phải bật AWS Config trước**.

**➕ Bổ sung**
**Hiểu sâu hơn**
Security Hub là **bảng điều khiển + chuẩn hoá finding**. Mọi finding đều ở định dạng **ASFF** (AWS Security Finding Format). Nó chạy thêm các **security standards** (AWS Foundational Security Best Practices, CIS, PCI DSS, NIST) bằng Config rule bên dưới, đó là lý do phải bật Config. Hỗ trợ **cross-region aggregation** và **delegated administrator**.

**Ví dụ**
```
GuardDuty ┐
Inspector ├─> Security Hub (ASFF, điểm tuân thủ) ─> EventBridge ─> Lambda/SNS/ticket
Macie     ┤                                     └─> Custom action (Security Hub > Chatops)
Config    ┘
aws securityhub enable-security-hub --enable-default-standards
```
Điểm số: "Foundational Best Practices 78%", danh sách control fail để sửa.

**Tình huống thi**
"Một nơi để xem tình trạng bảo mật và finding từ GuardDuty, Inspector, Macie của nhiều account." Đáp án: Security Hub (với delegated admin). Sai: tự gom bằng Lambda (nhiều việc), CloudWatch dashboard.

**Bẫy**
Security Hub **không tự tạo** finding về mối đe doạ; nó tổng hợp từ dịch vụ khác. Muốn điều tra nguyên nhân dùng Detective.

---

### Slide 208 · AWS Security Hub (sơ đồ)
![Slide 208](images/slide-0208.png)

**🎙️ Theo bài giảng**
- Security Hub phủ nhiều account, thu finding từ Macie, GuardDuty, Inspector, Firewall Manager, IAM Access Analyzer, Systems Manager, Config, Health. Nhờ kiểm tra tự động, finding hiện trên dashboard.
- Mỗi vấn đề bảo mật cũng sinh event EventBridge.
- Để điều tra nguồn gốc vấn đề, dùng **Amazon Detective**.
- Phần demo trên Console (thầy không bật thật): giá tính theo số check (càng nhiều check càng tốn) và theo số finding ingest (10,000 event đầu miễn phí); có thử 30 ngày. Khi bật: phải bật Config trước, chọn một trong ba security standard, rồi xem các integration theo dịch vụ đã bật.

**➕ Bổ sung**
**Hiểu sâu hơn**
Luồng chuẩn cho SOC: phát hiện (GuardDuty, Inspector, Macie, Config...) > tổng hợp ở Security Hub > thông báo/tự động qua EventBridge > điều tra sâu bằng Detective > đóng ticket. Security Hub có thể gửi finding ra SIEM (Splunk...) hoặc hệ thống ticket (Jira/ServiceNow), và có **automation rules** (tự đổi severity, ẩn, thêm ghi chú).

**Ví dụ**
```
{ "source":["aws.securityhub"],"detail-type":["Security Hub Findings - Imported"],
  "detail":{"findings":{"Severity":{"Label":["CRITICAL"]},"Workflow":{"Status":["NEW"]}}} }
```
Rule trên gửi SNS cho mọi finding CRITICAL mới. Ở trang Detective có link ngược từ finding Security Hub để xem biểu đồ hoạt động.

**Tình huống thi**
"Phản ứng tự động khi Security Hub nhận finding mức Critical." Đáp án: EventBridge rule trên finding của Security Hub > Lambda/SNS. "Điều tra finding để tìm nguyên nhân gốc" > Detective.

**So sánh**
| Dịch vụ | Việc |
|---|---|
| GuardDuty/Inspector/Macie | Sinh finding |
| Security Hub | Gom, chấm điểm tuân thủ |
| Detective | Điều tra |
| EventBridge | Tự động phản ứng |

---

## Bài 49 – Amazon Macie

### Slide 209 · Amazon Macie
![Slide 209](images/slide-0209.png)

**🎙️ Theo bài giảng**
- Dịch vụ fully managed dùng machine learning để tìm dữ liệu nhạy cảm trong S3; use case lớn nhất là tìm PII và cảnh báo.
- Có delegated administrator khi dùng AWS Organizations.
- Finding gửi tới Security Hub và EventBridge để thông báo và tích hợp.

**➕ Bổ sung**
**Hiểu sâu hơn**
Macie quét **nội dung** object S3 để nhận dạng dữ liệu nhạy cảm bằng *managed data identifiers* (số thẻ tín dụng, hộ chiếu, khoá AWS...) và *custom data identifiers* (regex của bạn). Có hai phần: **đánh giá bucket** (inventory: bucket nào public, không mã hoá, chia sẻ ngoài) và **sensitive data discovery job** (quét nội dung, theo lịch hoặc một lần). Finding: `SensitiveData:S3Object/Personal`, và các finding chính sách như `Policy:IAMUser/S3BucketPublic`.

**Ví dụ**
```
aws macie2 create-classification-job --job-type SCHEDULED --name pii-scan \
  --s3-job-definition '{"bucketDefinitions":[{"accountId":"111122223333","buckets":["customer-uploads"]}]}' \
  --schedule-frequency '{"dailySchedule":{}}'
```
Macie phát hiện file `customers.csv` chứa 3.000 số thẻ > finding > EventBridge > Lambda chuyển file vào bucket cách ly.

**Tình huống thi**
"Tìm PII trong hàng triệu object S3 và cảnh báo." Đáp án: Amazon Macie. Sai: GuardDuty (hoạt động), Inspector (lỗ hổng), Config (cấu hình bucket, không đọc nội dung).

**Bẫy**
Macie chỉ cho **S3**. PII trong RDS/DynamoDB cần cách khác (xuất ra S3 rồi quét, hoặc công cụ khác).

---

## Bài 50 – AWS Artifact

### Slide 210 · AWS Artifact (not really a service)
![Slide 210](images/slide-0210.png)

**🎙️ Theo bài giảng**
- Không hẳn là một dịch vụ: là portal cho khách hàng truy cập theo yêu cầu tài liệu compliance và thỏa thuận của AWS.
- **Artifact Reports**: tải tài liệu bảo mật/compliance từ bên kiểm toán thứ ba như chứng nhận ISO, báo cáo PCI, SOC.
- **Artifact Agreements**: xem xét, chấp nhận và theo dõi trạng thái thỏa thuận như Business Associate Addendum (BAA) hoặc HIPAA cho từng account hay cả Organization.
- Hỗ trợ audit nội bộ và compliance. Thấy "compliance" hay "reports" trong đề thi → nghĩ đến **AWS Artifact**.

**➕ Bổ sung**
**Hiểu sâu hơn**
Artifact là kho tài liệu tuân thủ **của AWS** (SOC 1/2/3, ISO 27001, PCI AOC, FedRAMP...). Dùng khi kiểm toán viên hỏi "bằng chứng rằng hạ tầng AWS đạt chuẩn". Phần "Agreements" để ký BAA (HIPAA) hay thoả thuận khác theo account hoặc Org. Truy cập qua IAM (`artifact:GetReport`...), tải về miễn phí.

**Ví dụ**
Công ty y tế muốn dùng AWS cho dữ liệu bệnh nhân: vào Artifact > Agreements > chấp nhận **BAA** cho Organization. Kiểm toán PCI yêu cầu báo cáo của AWS: tải **PCI DSS Attestation of Compliance** từ Artifact Reports, nộp cho kiểm toán viên.

**Tình huống thi**
"Nhận báo cáo kiểm toán SOC 2 của AWS cho cuộc kiểm toán nội bộ." Đáp án: AWS Artifact. Sai: AWS Config conformance pack (kiểm tra *cấu hình của bạn*), Security Hub, Inspector.

**Bẫy**
Chia sẻ trách nhiệm: Artifact chứng minh **AWS** tuân thủ phần *của AWS*; bạn vẫn phải tự chứng minh phần của bạn (Config, Security Hub...).

---

### Slide 211 · AWS Artifact – Third-Party Reports
![Slide 211](images/slide-0211.png)

**🎙️ Theo bài giảng**
- Mở rộng sang báo cáo của bên thứ ba: truy cập theo yêu cầu báo cáo compliance của nhà cung cấp phần mềm độc lập (ISV); ISV nộp báo cáo lên Artifact.
- Chỉ khách hàng đã được cấp quyền **AWS Marketplace Vendor Insights** cho ISV đó mới xem được.
- Có thông báo (ví dụ email cho administrator) khi có báo cáo mới.

**➕ Bổ sung**
**Hiểu sâu hơn**
Với phần mềm của bên thứ ba (ISV) bán qua AWS Marketplace, bạn cũng cần đánh giá rủi ro nhà cung cấp. Artifact (kết hợp Marketplace Vendor Insights) cho bạn xem báo cáo bảo mật của ISV (SOC 2, ISO...) ở một nơi, có kiểm soát: chỉ ai có quyền mới truy cập, ISV nộp tài liệu đã ký NDA.

**Ví dụ**
Công ty chuẩn bị mua một giải pháp SIEM trên Marketplace. Bộ phận quản trị rủi ro vào Vendor Insights/Artifact tải báo cáo SOC 2 của ISV, kiểm tra phạm vi, ngày hiệu lực và ngoại lệ, thay vì gửi email xin tài liệu.
IAM cần quyền như `artifact:GetReport`, `artifact:ListReports`.

**Tình huống thi**
"Đánh giá nhanh tuân thủ của nhà cung cấp phần mềm trên Marketplace." Đáp án: Artifact third-party reports / Marketplace Vendor Insights. Sai: tự yêu cầu qua email (chậm, không kiểm soát), Config.

**So sánh**
| Loại tài liệu | Nguồn |
|---|---|
| Báo cáo về AWS | Artifact Reports (AWS) |
| Báo cáo về ISV | Artifact third-party reports |
| Thoả thuận (BAA...) | Artifact Agreements |

---

## Bài 51 – Amazon Detective

### Slide 212 · Amazon Detective
![Slide 212](images/slide-0212.png)

**🎙️ Theo bài giảng**
- GuardDuty, Macie, Security Hub chỉ **phát hiện** vấn đề tiềm ẩn (findings). Phân tích sâu để tìm root cause là việc phức tạp, phải ghép dữ liệu từ nhiều nơi, mất thời gian, trong khi với bảo mật cần tìm ra lỗ hổng càng nhanh càng tốt.
- **Amazon Detective** phân tích, điều tra và nhanh chóng xác định root cause bằng machine learning và graph.
- Tự động thu và xử lý event từ VPC Flow Logs, CloudTrail, GuardDuty để tạo góc nhìn thống nhất, kèm hình minh hoạ có chi tiết và ngữ cảnh để đi tới root cause.

**➕ Bổ sung**
**Hiểu sâu hơn**
Detective xây **behavior graph** từ CloudTrail, VPC Flow Logs, GuardDuty (và EKS audit logs...) trong tối đa một năm. Nhờ đồ thị, từ một finding bạn "bấm" sang: IP này còn kết nối với tài nguyên nào, role này có làm gì khác trong 30 ngày, so với hành vi bình thường. Bạn không phải viết truy vấn Athena thủ công.

**Ví dụ**
GuardDuty báo `UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration`. Mở Detective: thấy credential của role `WebRole` bị dùng từ IP ở nước khác, sau đó tạo user IAM mới và gọi `ListBuckets`. Phạm vi sự cố rõ ràng, thời điểm bắt đầu, tài nguyên liên quan.
```
aws detective create-graph
```
(Phải bật GuardDuty ít nhất 48 giờ trước để Detective hữu ích; chọn delegated administrator trong Org.)

**Tình huống thi**
"Sau khi GuardDuty báo có credential bị lộ, tìm root cause và phạm vi ảnh hưởng nhanh." Đáp án: Amazon Detective. Sai: tự query CloudTrail bằng Athena (được nhưng chậm), thêm một Config rule.

**So sánh**
| | GuardDuty | Detective |
|---|---|---|
| Vai trò | Phát hiện | Điều tra |
| Đầu ra | Finding | Đồ thị, timeline |

---

## Bài 52 – Security Lake

### Slide 213 · Amazon Security Lake
![Slide 213](images/slide-0213.png)

**🎙️ Theo bài giảng**
- Nơi gom log bảo mật của mọi account vào một chỗ, cùng một định dạng: data lake trong S3 của bạn, schema mở **OCSF** ở dạng Parquet.
- Nguồn AWS chỉ vài click: CloudTrail, VPC Flow Logs, Route 53, Security Hub, WAF…
- Nguồn tùy biến được chuyển sang OCSF, ví dụ log firewall của data center riêng.
- Một security account (có thể là delegated administrator khi dùng Organizations) thu log từ mọi account và region.
- Subscriber: Athena để truy vấn, hoặc SIEM (công cụ giám sát bảo mật, ví dụ Splunk).

**➕ Bổ sung**
**Hiểu sâu hơn**
Mỗi nguồn log có định dạng riêng, gom và chuẩn hoá thủ công rất tốn. Security Lake tự thu thập log bảo mật của AWS (và nguồn bên thứ ba), **chuẩn hoá sang OCSF**, lưu dạng **Parquet** trong S3 của *bạn* (bạn giữ quyền sở hữu, lifecycle, mã hoá). Hỗ trợ nhiều account/region (gộp vào *rollup region*), và quản lý quyền truy cập cho **subscriber** theo hai kiểu: truy cập dữ liệu (Athena, Lake Formation) hoặc nhận thông báo.

**Ví dụ**
```
CloudTrail, VPC Flow, Route 53, Security Hub, WAF, ... ─┐
Nguồn custom (firewall on-prem, ghi qua ETL sang OCSF) ──┤
                                                        ▼
                     Security Lake (S3, Parquet, OCSF, nhiều account/region)
                                  ├─> Athena (truy vấn)
                                  └─> SIEM (Splunk, OpenSearch) qua subscriber
```
```sql
SELECT src_endpoint.ip, count(*) FROM amazon_security_lake_table_..._vpc_flow_2_0
WHERE connection_info.direction = 'Inbound' GROUP BY 1 ORDER BY 2 DESC LIMIT 10;
```

**Tình huống thi**
"Gom log bảo mật từ mọi account và nguồn khác nhau vào một data lake thống nhất, định dạng chuẩn, cho SIEM." Đáp án: Amazon Security Lake (OCSF). Sai: Security Hub (gom *finding*, không phải log thô), CloudTrail Lake (chỉ log CloudTrail), tự dựng ETL.

**So sánh**
| | Security Hub | Security Lake |
|---|---|---|
| Dữ liệu | Finding (ASFF) | Log thô (OCSF) |
| Mục đích | Tình trạng bảo mật | Phân tích, săn mối đe doạ |

---
