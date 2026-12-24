# Chương 7 – Domain 5: Incident and Event Response (Phản ứng sự cố và sự kiện)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: [SAA/DVA/SOA] EventBridge - Overview](#bài-saadvasoa-eventbridge---overview) (slide 433–438)
- [Bài: [SAA/DVA/SOA] EventBridge - Hands On](#bài-saadvasoa-eventbridge---hands-on) (không có slide)
- [Bài: [SOA] EventBridge - Content Filtering Hands On](#bài-soa-eventbridge---content-filtering-hands-on) (không có slide)
- [Bài: [SOA] EventBridge - Input Transformation Hands On](#bài-soa-eventbridge---input-transformation-hands-on) (không có slide)
- [Bài: [SAA/DVA/SOA] Amazon S3 - Event Notifications](#bài-saadvasoa-amazon-s3---event-notifications) (slide 439–441)
- [Bài: [SAA/DVA/SOA] Amazon S3 - Event Notifications Hands On](#bài-saadvasoa-amazon-s3---event-notifications-hands-on) (không có slide)
- [Bài: Amazon S3 - Object Integrity](#bài-amazon-s3---object-integrity) (slide 442)
- [Bài: [SOA] AWS Health Dashboard - Overview](#bài-soa-aws-health-dashboard---overview) (slide 443–445)
- [Bài: [SOA] AWS Health Dashboard - Hands On](#bài-soa-aws-health-dashboard---hands-on) (không có slide)
- [Bài: [SOA] AWS Health Dashboard - Events & Notifications](#bài-soa-aws-health-dashboard---events--notifications) (slide 446–447)
- [Bài: [SOA] EC2 Instance Status Checks - Overview](#bài-soa-ec2-instance-status-checks---overview) (slide 448–449)
- [Bài: [SOA] EC2 Instance Status Checks - Hands On](#bài-soa-ec2-instance-status-checks---hands-on) (không có slide)
- [Bài: [SAA/DVA/SOA] CloudTrail - Overview](#bài-saadvasoa-cloudtrail---overview) (slide 450–454)
- [Bài: [SAA/DVA/SOA] CloudTrail - Hands On](#bài-saadvasoa-cloudtrail---hands-on) (không có slide)
- [Bài: [SAA/DVA/SOA] CloudTrail - EventBridge Integration](#bài-saadvasoa-cloudtrail---eventbridge-integration) (slide 455–456)
- [Bài: [DVA] SQS - Dead Letter Queues](#bài-dva-sqs---dead-letter-queues) (slide 457–458)
- [Bài: [DVA] SQS - Dead Letter Queues - Hands On](#bài-dva-sqs---dead-letter-queues---hands-on) (không có slide)
- [Bài: SNS - Redrive Policy](#bài-sns---redrive-policy) (slide 459)
- [Bài: AWS X-Ray](#bài-aws-x-ray) (slide 460–461)
- [Bài: [DVA] AWS X-Ray with Beanstalk](#bài-dva-aws-x-ray-with-beanstalk) (slide 462)
- [Bài: [DVA] AWS Distro for OpenTelemetry](#bài-dva-aws-distro-for-opentelemetry) (slide 463–464)

---

## Bài: [SAA/DVA/SOA] EventBridge - Overview

### Slide 433 · Domain 5 – Incident and Event Response
![Slide 433](images/slide-0433.png)

Slide mở đầu domain, không có nội dung giảng riêng.

---

### Slide 434 · Amazon EventBridge (formerly CloudWatch Events)
![Slide 434](images/slide-0434.png)

**🎙️ Theo bài giảng**
- EventBridge tên cũ là CloudWatch Events. Đề thi dùng tên EventBridge, nhưng cần biết tên cũ.
- Hai cách kích hoạt: (1) **schedule/cron**, ví dụ mỗi giờ gọi một Lambda chạy script; (2) **event pattern**, tức rule phản ứng khi một dịch vụ làm gì đó.
- Ví dụ event pattern: IAM root user đăng nhập console → gửi SNS → email cảnh báo bảo mật.
- Target gồm Lambda, SNS, SQS và nhiều dịch vụ khác.

**➕ Bổ sung**
- **Hiểu sâu hơn**: EventBridge là dịch vụ "serverless event bus". Nó nhận sự kiện (một JSON nhỏ nói "có chuyện gì vừa xảy ra"), so với các rule, rule nào khớp thì đẩy sự kiện tới target. Ý nghĩa: thay vì viết code polling hỏi "EC2 đã tắt chưa?", bạn khai báo "khi EC2 tắt thì làm X". Hai loại rule: event pattern (phản ứng) và schedule (định kỳ). Giống chuông cửa: có người bấm thì chuông kêu, không cần ra cửa nhìn mỗi phút.
- **Ví dụ**: cảnh báo khi root user đăng nhập console.
```json
{
  "source": ["aws.signin"],
  "detail-type": ["AWS Console Sign In via CloudTrail"],
  "detail": {"userIdentity": {"type": ["Root"]}}
}
```
Target: SNS topic gửi email cho đội bảo mật.
- **Tình huống thi**: "Cần chạy Lambda mỗi giờ, không muốn quản lý server". Đáp án: EventBridge schedule (cron/rate) gọi Lambda. Sai: cron trên EC2 (phải quản lý server), Lambda tự lặp (không có cơ chế).
- **Bẫy**: CloudWatch Events và EventBridge là cùng một dịch vụ, cùng API nền. Đề có thể ghi tên nào cũng được.

---

### Slide 435 · Amazon EventBridge Rules
![Slide 435](images/slide-0435.png)

**🎙️ Theo bài giảng**
- Nguồn sự kiện: EC2 (start/stop/terminate), CodeBuild (build fail), S3 (upload object), Trusted Advisor (finding mới), CloudTrail (**mọi API call** trong account), hoặc lịch (mỗi 4 giờ, 8h sáng thứ Hai, thứ Hai đầu tiên của tháng).
- Sự kiện vào EventBridge, có thể lọc (optional, ví dụ chỉ một bucket S3). EventBridge tạo tài liệu **JSON** mô tả sự kiện: instance nào, ID, thời gian, IP...
- JSON này gửi tới target: Lambda, AWS Batch, ECS task, SQS, SNS, Kinesis Data Streams, Step Functions, CodePipeline, CodeBuild, SSM Automation, các hành động EC2 (start/stop/reboot). Thi không cần biết hết từng dịch vụ, chỉ cần thấy khả năng rất rộng.

**➕ Bổ sung**
- Rule dạng event pattern chạy trên một event bus. Rule theo lịch hiện nên tạo bằng EventBridge Scheduler (xem bài Hands On).

- **Hiểu sâu hơn**: luồng xử lý gồm 4 bước: (1) nguồn phát sự kiện; (2) event bus nhận; (3) rule so khớp pattern; (4) target nhận JSON. Một sự kiện có thể khớp nhiều rule, mỗi rule tối đa vài target, nên một sự kiện kích hoạt nhiều hành động song song. Cấu trúc JSON luôn có các field chuẩn: `source`, `detail-type`, `account`, `region`, `time`, `resources`, `detail`. Pattern chỉ cần nêu field mình quan tâm, field không nhắc tới sẽ bị bỏ qua.
- **Ví dụ**: CodeBuild fail → báo Slack.
```json
{
  "source": ["aws.codebuild"],
  "detail-type": ["CodeBuild Build State Change"],
  "detail": {"build-status": ["FAILED"]}
}
```
Target: SNS hoặc Lambda gọi webhook Slack.
- **Tình huống thi**: "Mỗi khi có ai đó tạo IAM user, phải tự động tag hoặc cảnh báo." Đáp án: rule EventBridge khớp API call `CreateUser` (qua CloudTrail) → Lambda/SNS. Sai: AWS Config rule một mình (chỉ đánh giá compliance, không phải cách phản ứng tức thời theo API call), CloudWatch alarm (cần metric).
- **So sánh**:

| Cần | Dùng |
|---|---|
| Phản ứng khi tài nguyên đổi trạng thái | EventBridge rule (event pattern) |
| Phản ứng khi metric vượt ngưỡng | CloudWatch Alarm |
| Chạy định kỳ | EventBridge Scheduler / schedule rule |

---

### Slide 436 · Amazon EventBridge (event buses, archive, replay)
![Slide 436](images/slide-0436.png)

**🎙️ Theo bài giảng**
- **Default event bus**: nhận sự kiện từ dịch vụ AWS.
- **Partner event bus**: đối tác SaaS (Zendesk, Datadog, Auth0...) gửi sự kiện thẳng vào account bạn, để phản ứng với thay đổi xảy ra ngoài AWS. Cần xem danh sách partner được hỗ trợ.
- **Custom event bus**: ứng dụng của bạn tự gửi sự kiện, vẫn dùng rule để đẩy tới target.
- Bus có thể được account khác truy cập qua resource-based policy.
- **Archive**: lưu toàn bộ hoặc một phần sự kiện (có filter), giữ vô hạn hoặc theo số ngày.
- **Replay**: phát lại sự kiện đã archive. Dùng khi sửa bug Lambda rồi muốn test lại bằng đúng sự kiện cũ, tiện cho debug và sửa production.

**➕ Bổ sung**
- **Hiểu sâu hơn**: event bus là "hộp thư" mà rule gắn vào. Mỗi account có sẵn một default bus. Bạn tạo thêm custom bus để tách sự kiện của ứng dụng khỏi sự kiện AWS, và để gán resource policy riêng. **Archive** lưu bản sao sự kiện (có thể kèm pattern lọc); **replay** phát lại các sự kiện trong một khoảng thời gian đã chọn tới bus. Archive nên bật trước khi cần, vì không archive thì không có gì để replay.
- **Ví dụ**: Lambda xử lý đơn hàng bị bug 2 giờ, 5.000 sự kiện `OrderCreated` bị xử lý sai. Sửa code xong, replay archive của khoảng 2 giờ đó để xử lý lại, không cần người dùng đặt lại đơn.
```bash
aws events create-archive --archive-name orders-archive \
  --event-source-arn arn:aws:events:us-east-1:123456789012:event-bus/orders \
  --retention-days 30
```
- **Tình huống thi**: "Sau khi sửa bug, cần chạy lại các sự kiện đã qua để kiểm thử." Đáp án: EventBridge archive + replay. Sai: tự lưu sự kiện vào S3 rồi viết script (thêm việc), CloudTrail (ghi API call, không phát lại được sự kiện vào bus).
- **So sánh bus**:

| Bus | Nguồn sự kiện |
|---|---|
| Default | Dịch vụ AWS trong account |
| Partner | SaaS đối tác (Zendesk, Datadog, Auth0...) |
| Custom | Ứng dụng của bạn (`PutEvents`) |

---

### Slide 437 · Amazon EventBridge – Schema Registry
![Slide 437](images/slide-0437.png)

**🎙️ Theo bài giảng**
- Sự kiện có cấu trúc JSON, nên cần biết hình dạng của chúng. EventBridge phân tích sự kiện trong bus và suy ra **schema**.
- Từ schema có thể tải code (nút cam trong console, ví dụ cho action của CodePipeline) để ứng dụng biết trước cấu trúc dữ liệu.
- Schema có version, nên thay đổi theo thời gian được.

**➕ Bổ sung**
- **Hiểu sâu hơn**: khi viết consumer cho sự kiện, bạn cần biết field nào tồn tại, kiểu gì. Schema Registry lưu mô tả (định dạng OpenAPI 3 hoặc JSONSchema Draft4) cho sự kiện AWS có sẵn, và có thể bật **schema discovery** trên bus của bạn để tự suy ra schema từ sự kiện thực tế đi qua. Có "code bindings" (Java, Python, TypeScript) để tải về dùng như class có kiểu, giảm lỗi gõ sai tên field.
- **Ví dụ**: team A phát sự kiện `OrderCreated` lên custom bus. Bật discovery, team B tải bindings Python để viết Lambda mà không cần hỏi team A tài liệu. Khi team A thêm field mới, schema ra version mới.
- **Tình huống thi**: "Nhiều team cần biết cấu trúc sự kiện của nhau, và cấu trúc thay đổi theo thời gian." Đáp án: EventBridge Schema Registry với discovery và versioning. Sai: tự viết tài liệu wiki (không tự cập nhật), Glue Schema Registry (dành cho streaming Kafka/Kinesis, không phải sự kiện EventBridge).

---

### Slide 438 · Amazon EventBridge – Resource-based Policy
![Slide 438](images/slide-0438.png)

**🎙️ Theo bài giảng**
- Quản lý quyền cho một event bus cụ thể: cho phép hoặc từ chối sự kiện từ account/region khác.
- Use case: central event bus gom sự kiện của cả AWS Organization vào một account/region. Resource policy cho phép account khác gọi `PutEvents` vào bus trung tâm.
- Tóm lại: default bus, partner bus, custom bus, Schema Registry, và resource policy cho cross-account.

**➕ Bổ sung**
```json
{
  "Effect": "Allow",
  "Principal": {"AWS": "111122223333"},
  "Action": "events:PutEvents",
  "Resource": "arn:aws:events:us-east-1:123456789012:event-bus/central"
}
```
- Bẫy thi: "gom sự kiện nhiều account về một chỗ" → central event bus + resource policy, không cần copy sự kiện bằng Lambda.

- **Hiểu sâu hơn**: mặc định chỉ account sở hữu mới gửi sự kiện vào bus của mình. Resource-based policy mở cổng cho account/region khác (hoặc cả Organization) gọi `events:PutEvents`. Mô hình "hub and spoke": các account con (spoke) có rule chuyển tiếp sự kiện tới bus trung tâm (hub) ở account bảo mật/giám sát; hub có rule xử lý tập trung. Rule ở account gửi cần target là event bus của account nhận, và role cho phép `events:PutEvents`.
- **Ví dụ**: cho cả Organization gửi vào bus trung tâm, thay vì liệt kê từng account.
```json
{
  "Effect": "Allow",
  "Principal": "*",
  "Action": "events:PutEvents",
  "Resource": "arn:aws:events:us-east-1:123456789012:event-bus/central",
  "Condition": {"StringEquals": {"aws:PrincipalOrgID": "o-exampleorgid"}}
}
```
- **Tình huống thi**: "Tập trung sự kiện bảo mật của 50 account về một account, ít vận hành nhất." Đáp án: bus trung tâm + resource policy (có thể dùng `aws:PrincipalOrgID`) + rule forward ở mỗi account. Sai: Lambda copy sự kiện (tự vận hành), tạo IAM user cho từng account.

---

## Bài: [SAA/DVA/SOA] EventBridge - Hands On

### Các bước demo chính
- Trong EventBridge có: Rule (event pattern hoặc schedule), EventBridge Schedule (cách mới), Pipes (nối nguồn → đích, có lọc và làm giàu dữ liệu), Schema registry.
- **Rule event pattern**: bắt sự kiện **EC2 Instance State-change Notification**, lọc `state` là `shutting-down` hoặc `terminated`. Giá trị lấy từ schema/sample events của sự kiện (mẫu 5 và 6). Target là SNS topic; console tự tạo execution role. Có thêm cấu hình retry policy và dead-letter queue cho target.
- **Schedule** (EventBridge Scheduler): one-time hoặc recurring; kiểu cron hoặc rate; có flexible time window. Target gồm ECS task, Firehose, Lambda... Demo: gọi Lambda mỗi giờ.
- **Event buses**: default bus chứa sự kiện AWS; tạo được custom bus để ứng dụng tự gửi sự kiện. Có Archive/Replay.
- **Partner event sources**: ví dụ Auth0 đẩy sự kiện đăng nhập vào EventBridge rồi Lambda xử lý tiếp.
- **API destinations**: gọi tới endpoint HTTP bên ngoài để tích hợp hạ tầng riêng.
- **Schemas**: schema sự kiện AWS, hoặc custom registry cho sự kiện của bạn.
- Rule có thể bị disable khi không cần.

**➕ Bổ sung**
- Mẹo: rule event pattern chỉ bắt sự kiện **sau khi tạo**; để test nhanh, dùng *Sample events* hoặc làm hành động thật (stop một EC2).
- Khi target là SNS/SQS/Lambda, EventBridge cần quyền: console tự tạo; nếu làm bằng CLI/CloudFormation thì phải tự thêm resource policy cho target (hoặc execution role).
- Rule vừa tạo nhưng không thấy kích hoạt: kiểm tra đúng bus (default hay custom), rule đang *Enabled*, và metric `FailedInvocations` trong CloudWatch.

---

## Bài: [SOA] EventBridge - Content Filtering Hands On

### Các bước demo chính
- Các kiểu so khớp trong event pattern (có trong tài liệu): prefix, suffix, anything-but, numeric, IP address, exists, equals-ignore-case, và ví dụ phức hợp. Điều cần nhớ là biết tự viết event pattern, không chỉ dùng mẫu của console.
- Tạo rule `DemoS3Matching`, nguồn AWS events, S3, loại Object Created (sự kiện khá phức tạp: `detail-type`, `source`, `account`, `time`, `region`, `resources`, `detail` gồm bucket name, key, source IP...).
- Vào **Edit pattern** (JSON). Bước 1: khớp chính xác `source` và `detail-type` = `Object Created`.
- Bước 2: khớp `detail.bucket.name`; rồi đổi sang **prefix** để khớp mọi bucket tên bắt đầu bằng `mybuckets`.
- Bước 3: **suffix** trên `detail.object.key` với `.png`.
- Ngoài ra: numeric (lớn hơn 0, nhỏ hơn 5...), IP/CIDR trên `detail.source-ip-address`, `exists` để chắc một field luôn có. Chỉ sự kiện thỏa mọi điều kiện mới tới target.

**➕ Bổ sung**
```json
{
  "source": ["aws.s3"],
  "detail-type": ["Object Created"],
  "detail": {
    "bucket": {"name": [{"prefix": "mybuckets"}]},
    "object": {"key": [{"suffix": ".png"}]}
  }
}
```
- Giá trị trong cùng mảng là OR, các field khác nhau là AND. Muốn S3 gửi sự kiện này, phải bật EventBridge notification trên bucket.

- Mẹo: giá trị trong một field luôn là **mảng**, kể cả khi chỉ có một giá trị (`"source": ["aws.s3"]`). Viết chuỗi trơn sẽ không khớp.
- Ví dụ thêm: loại trừ môi trường test và chỉ nhận IP nội bộ.
```json
{"detail": {"bucket": {"name": [{"anything-but": ["test-bucket"]}]},
            "source-ip-address": [{"cidr": "10.0.0.0/8"}]}}
```
- Dùng *Test pattern* trong console với sample event để kiểm tra trước khi lưu rule.

---

## Bài: [SOA] EventBridge - Input Transformation Hands On

### Các bước demo chính
- Thầy nói phần này có thể ra thi, kể cả dạng hands-on. Mục đích: biến đổi sự kiện cho target, ví dụ đưa `instance-id` lên mức trên cùng thay vì nằm trong `detail`.
- Rule `DemoInputTransformer`, sự kiện EC2 Instance State-change Notification, target là CloudWatch Logs log group (`/aws/events/...`). Cấu hình ở *Additional settings → Configure target input → Input transformer*.
- **Input path** định nghĩa biến bằng JSON, tối đa khoảng **100 biến**. `$` là toàn bộ input, `.` đi vào field: `$.time`, `$.detail.instance-id`, `$.detail.state`; mảng dùng chỉ số, ví dụ `$.resources[0]`.
- **Template** dùng biến để dựng output. Với CloudWatch Logs, output phải là JSON có `timestamp` và `message`.
- Test: tạo một EC2 instance, xem log group: có stream với nội dung dạng "instance ... is in state pending/running at ...". Cuối bài terminate instance.

**➕ Bổ sung**
```json
// Input path
{"timestamp": "$.time", "instance": "$.detail.instance-id", "state": "$.detail.state", "resource": "$.resources[0]"}
// Template
{"timestamp": "<timestamp>", "message": "Instance <instance> is in state <state> at <timestamp> with ARN <resource>"}
```

- Tại sao cần: target như Lambda nhận cả JSON dài; SNS email sẽ in nguyên JSON khó đọc. Transformer cho phép gửi câu chữ gọn, ví dụ "Instance i-123 is stopped".
- Phải biết ba cách cấu hình input: *Matched event* (cả sự kiện), *Part of matched event* (một phần theo JSON path), *Constant* (JSON cố định), và *Input transformer* (path + template).
- Biến trong template viết `<tên>`; biến phải khai báo ở input path trước. Thiếu biến thì lỗi khi lưu rule.

---

## Bài: [SAA/DVA/SOA] Amazon S3 - Event Notifications

### Slide 439 · S3 Event Notifications
![Slide 439](images/slide-0439.png)

**🎙️ Theo bài giảng**
- Sự kiện S3: object created, removed, restored, replication... Có thể lọc theo tên (ví dụ `*.jpg`).
- Use case: tự tạo thumbnail khi có ảnh upload.
- Đích: **SNS, SQS, Lambda**. Tạo bao nhiêu notification cũng được. Sự kiện thường đến trong vài giây, đôi khi chậm hơn một phút.

**➕ Bổ sung**
- **Hiểu sâu hơn**: S3 tự phát thông báo khi có thay đổi trong bucket và đẩy tới đích bạn khai báo ở cấu hình bucket. Bạn lọc bằng **prefix** (`images/`) và **suffix** (`.jpg`) trên tên key. Chỉ có ba loại đích trực tiếp: SNS, SQS, Lambda. Một lưu ý: S3 Event Notifications chỉ đảm bảo "at least once" nên consumer nên xử lý idempotent.
- **Ví dụ**: người dùng upload `uploads/avatar.jpg` → S3 gọi Lambda tạo thumbnail lưu vào bucket **khác** (xem bẫy).
```json
{"LambdaFunctionConfigurations": [{
  "LambdaFunctionArn": "arn:aws:lambda:us-east-1:123456789012:function:thumb",
  "Events": ["s3:ObjectCreated:*"],
  "Filter": {"Key": {"FilterRules": [{"Name": "suffix", "Value": ".jpg"}]}}
}]}
```
- **Tình huống thi**: "Ảnh upload lên S3 phải được xử lý tự động, ít chi phí vận hành." Đáp án: S3 event → Lambda (hoặc SQS để đệm). Sai: EC2 polling bucket định kỳ.
- **Bẫy**: nếu Lambda ghi kết quả vào **cùng bucket** với cùng prefix/suffix thì tạo vòng lặp vô hạn. Dùng bucket khác hoặc prefix khác.

---

### Slide 440 · S3 Event Notifications – IAM Permissions
![Slide 440](images/slide-0440.png)

**🎙️ Theo bài giảng**
- **Không dùng IAM role.** Phải gắn resource policy lên đích: SNS resource access policy, SQS resource access policy, Lambda resource policy, để cho phép S3 gửi/gọi. Giống cách bucket policy hoạt động.

**➕ Bổ sung**
- **Hiểu sâu hơn**: S3 là bên "gọi", nên đích phải tin tưởng S3. Điều này làm bằng resource policy trên đích, với principal là `s3.amazonaws.com`. Để tránh người khác dùng S3 của họ gọi vào đích của bạn (confused deputy), thêm điều kiện `aws:SourceArn` (bucket) và `aws:SourceAccount`.
- **Ví dụ**: policy cho SQS queue.
```json
{
  "Effect": "Allow",
  "Principal": {"Service": "s3.amazonaws.com"},
  "Action": "sqs:SendMessage",
  "Resource": "arn:aws:sqs:us-east-1:123456789012:myqueue",
  "Condition": {"ArnLike": {"aws:SourceArn": "arn:aws:s3:::my-bucket"}}
}
```
Với Lambda dùng `aws lambda add-permission --principal s3.amazonaws.com --source-arn arn:aws:s3:::my-bucket --action lambda:InvokeFunction`.
- **Tình huống thi**: "S3 event notification tới SQS báo lỗi validate đích khi lưu." Đáp án: thiếu SQS access policy cho S3. Sai: gắn IAM role vào bucket (S3 notification không dùng role), sửa bucket policy.
- **Bẫy**: nếu SQS dùng SSE-KMS bằng customer managed key, key policy cũng phải cho S3 dùng key.

---

### Slide 441 · S3 Event Notifications with Amazon EventBridge
![Slide 441](images/slide-0441.png)

**🎙️ Theo bài giảng**
- Mọi sự kiện của bucket đều có thể đi vào EventBridge, rồi qua rule gửi tới hơn 18 dịch vụ AWS.
- Lợi ích: lọc nâng cao bằng JSON (metadata, kích thước, tên object), nhiều đích cùng lúc (Step Functions, Kinesis Data Streams, Firehose...), archive/replay, giao nhận đáng tin cậy hơn.

**➕ Bổ sung**
- Bẫy thi: cần nhiều đích hoặc lọc phức tạp hơn prefix/suffix → EventBridge. Đơn giản, một đích → S3 Event Notifications trực tiếp.

- **Hiểu sâu hơn**: khi bật EventBridge cho bucket, S3 gửi **mọi** loại sự kiện (qua source `aws.s3`) vào default bus. Từ đó bạn dùng rule như mọi sự kiện khác: lọc theo metadata, kích thước, kèm nhiều target (mỗi rule tối đa 5 target), archive/replay, và gửi tới dịch vụ mà S3 không hỗ trợ trực tiếp (Step Functions, Kinesis...).
- **Ví dụ**: file `.csv` lớn hơn 1 MB vào bucket → Step Functions chạy pipeline ETL.
```json
{
  "source": ["aws.s3"],
  "detail-type": ["Object Created"],
  "detail": {"object": {"key": [{"suffix": ".csv"}], "size": [{"numeric": [">", 1048576]}]}}
}
```
- **Tình huống thi**: "Khi object mới vào S3, cần kích hoạt Step Functions và đồng thời gửi SNS, lọc theo kích thước." Đáp án: bật EventBridge cho bucket + rule. Sai: S3 Event Notifications (không có đích Step Functions, không lọc theo kích thước).
- **So sánh**:

| | S3 Event Notifications | S3 → EventBridge |
|---|---|---|
| Đích | SNS, SQS, Lambda | Hơn 18 dịch vụ |
| Lọc | prefix/suffix | JSON pattern đầy đủ |
| Archive/replay | Không | Có |

---

## Bài: [SAA/DVA/SOA] Amazon S3 - Event Notifications Hands On

### Các bước demo chính
- Tạo bucket, vào *Properties → Event notifications*. Hai lựa chọn: tạo event notification, hoặc bật **Amazon EventBridge integration** để gửi mọi sự kiện của bucket vào EventBridge (chỉ cần bật).
- Demo dùng cách đơn giản: notification `DemoEventNotification`, có thể đặt prefix/suffix (bỏ qua), chọn *All object create events*; có thể thêm removal, restore... Đích có ba loại: Lambda, SNS, SQS. Chọn SQS, tạo queue `DemoS3Notification`.
- **Gotcha**: lưu ngay sẽ báo unknown error vì không xác thực được đích; SQS queue chưa cho phép S3 gửi message. Sửa *Access policy* của queue (Policy Generator, action `SendMessage`, resource là ARN queue; demo để principal rất rộng cho nhanh). Sau đó lưu thành công.
- Khi lưu, S3 gửi một **test event** vào queue để kiểm tra kết nối. Xóa message này.
- Upload `coffee.jpg`: queue nhận message có `eventName` = `ObjectCreated:Put` và key = `coffee.jpg`. Từ đó có thể có consumer tạo thumbnail.

**➕ Bổ sung**
- Mẹo: lỗi "unable to validate destination" gần như luôn là thiếu resource policy trên đích. Sửa policy trước, lưu lại sau.
- Trong thực tế, nên giới hạn principal bằng `aws:SourceArn` thay vì cho rộng như demo.
- Nếu không thấy message, kiểm tra prefix/suffix có làm lọc mất sự kiện không.

---

## Bài: Amazon S3 - Object Integrity

### Slide 442 · Amazon S3 – Object Integrity
![Slide 442](images/slide-0442.png)

**🎙️ Theo bài giảng**
- Mục tiêu: chắc chắn object trên S3 đúng là file gốc. Dùng checksum (ví dụ MD5): cùng file thì cùng chuỗi băm.
- **Upload**: gửi header `Content-MD5` trong request. S3 tự tính lại; khác nhau thì upload bị từ chối.
- **So sánh object đã có trên S3** với bản local: S3 có **ETag**. ETag bằng MD5 khi dùng **SSE-S3**. Gọi API lấy metadata để chỉ lấy ETag, không tải object, rồi so với MD5 local.
- Ngoài MD5 còn hỗ trợ **SHA-1, SHA-256, CRC32, CRC32C**.

**➕ Bổ sung**
- ETag của object multipart upload hoặc mã hóa SSE-KMS không phải MD5 nội dung, nên không dùng để so sánh trực tiếp.
- Dùng `--checksum-algorithm` trong `aws s3api put-object` để S3 tính và lưu checksum SHA/CRC.

- **Hiểu sâu hơn**: checksum là "dấu vân tay" của dữ liệu. Có hai chiều kiểm tra: (1) lúc upload, để chắc dữ liệu không hỏng trên đường truyền; (2) về sau, để chắc object lưu trên S3 vẫn giống bản gốc. Với `Content-MD5` hoặc header `x-amz-checksum-*`, S3 tự tính lại và từ chối nếu khác. Với object lớn, multipart upload có checksum cho từng part.
- **Ví dụ**: upload kèm checksum SHA-256 và đọc lại mà không tải object.
```bash
aws s3api put-object --bucket my-bucket --key data.bin --body data.bin \
  --checksum-algorithm SHA256
aws s3api get-object-attributes --bucket my-bucket --key data.bin \
  --object-attributes Checksum ETag
```
- **Tình huống thi**: "Cần đảm bảo file sau khi upload không bị hỏng, kiểm chứng không cần tải về." Đáp án: upload với checksum (MD5 hoặc SHA/CRC), đọc checksum/ETag qua metadata API. Sai: tải về rồi so sánh (tốn băng thông), bật versioning (không kiểm tra tính toàn vẹn).
- **Bẫy**: ETag chỉ bằng MD5 nội dung khi upload một lần và không dùng SSE-KMS/SSE-C. Multipart có ETag dạng `<hash>-<số part>`.

---

## Bài: [SOA] AWS Health Dashboard - Overview

### Slide 443 · AWS Health Dashboard – Service History
![Slide 443](images/slide-0443.png)

**🎙️ Theo bài giảng**
- Trạng thái mọi dịch vụ ở mọi region, theo từng ngày, có lịch sử và RSS feed. Tên cũ là AWS Service Health Dashboard.
- Chỉ là thông tin chung, không riêng cho bạn.

**➕ Bổ sung**
- **Hiểu sâu hơn**: đây là trang trạng thái công khai (status.aws.amazon.com), ai cũng xem được, không cần đăng nhập. Nó nói "dịch vụ X ở region Y đang có sự cố", không nói sự cố đó có ảnh hưởng tài nguyên của bạn hay không.
- **Tình huống thi**: "Cần biết dịch vụ AWS nào đang gặp sự cố, ở region nào, không liên quan account." Đáp án: Service Health (trang status công khai). Nếu hỏi sự cố ảnh hưởng **tài nguyên của bạn** thì là Your Account Health.

---

### Slide 444 · AWS Health Dashboard – Your Account
![Slide 444](images/slide-0444.png)

**🎙️ Theo bài giảng**
- Tên cũ AWS Personal Health Dashboard (PHD). Đưa cảnh báo và hướng dẫn khắc phục khi sự kiện AWS ảnh hưởng trực tiếp tới bạn.
- Khác Service Health (trạng thái chung): Account Health cho cái nhìn riêng về hiệu năng/khả dụng của dịch vụ và tài nguyên bạn đang dùng, thông tin kịp thời, và thông báo trước các hoạt động bảo trì đã lên lịch.
- Có thể **gộp dữ liệu cho cả AWS Organization**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Account Health (trước đây PHD) đối chiếu sự cố AWS với tài nguyên thật trong account bạn. Nếu một EBS volume của bạn nằm trên phần cứng gặp lỗi, bạn nhận thông báo kèm danh sách *Affected resources*. Nó cũng báo trước bảo trì (ví dụ instance retirement) để bạn xử lý chủ động. Bật **organizational view** (qua AWS Organizations) để quản lý tập trung nhiều account.
- **So sánh**:

| | Service Health | Account Health |
|---|---|---|
| Phạm vi | Chung, mọi người | Riêng account của bạn |
| Đăng nhập | Không cần | Cần |
| Danh sách tài nguyên bị ảnh hưởng | Không | Có |
| Có API/EventBridge | Không | Có (`aws.health`) |

- **Tình huống thi**: "Muốn được báo trước khi EC2 của mình bị retire." Đáp án: AWS Health (Account) + EventBridge. Sai: Trusted Advisor (khuyến nghị tối ưu, không phải sự kiện bảo trì cụ thể), CloudWatch alarm.
- Lưu ý: dùng AWS Health API cần gói Business, Enterprise On-Ramp hoặc Enterprise Support. Nếu không chắc, hãy ghi nhớ đây là điểm cần kiểm tra khi triển khai thật.

---

### Slide 445 · AWS Health Dashboard – Your Account (tiếp)
![Slide 445](images/slide-0445.png)

**🎙️ Theo bài giảng**
- Truy cập qua biểu tượng chuông ở góc trên bên phải. Là dịch vụ **global**, hiện trực tiếp các sự cố ảnh hưởng tới bạn.
- Có event log xem sự kiện cũ, ví dụ sự cố EC2 ở us-east-2. Gồm cảnh báo, thông tin khắc phục, thông báo chủ động và hoạt động đã lên lịch.

**➕ Bổ sung**
- **Hiểu sâu hơn**: giao diện chia theo thời điểm: *Open and recent issues* (đang xảy ra hoặc mới đóng), *Scheduled changes* (bảo trì lên lịch), *Other notifications* (thông báo khác, ví dụ cảnh báo bảo mật). Mỗi sự kiện có mô tả, tài nguyên bị ảnh hưởng và hướng dẫn khắc phục. Nhớ: "global" nghĩa là xem một chỗ, nhưng sự kiện vẫn gắn với region cụ thể.
- **Tình huống thi**: "Quản trị viên muốn xem các bảo trì sắp tới trên tất cả tài nguyên." Đáp án: AWS Health Dashboard → Scheduled changes (kèm organizational view nếu nhiều account). Sai: CloudTrail (ghi hành động của người dùng, không phải sự kiện từ phía AWS).

---

## Bài: [SOA] AWS Health Dashboard - Hands On

### Các bước demo chính
- Tìm "Health" trong console. **Service History**: trạng thái theo vùng và theo ngày; sự cố đang mở hiện ở đây. Chỉ là thông tin chung.
- Sự cố liên quan tới bạn nằm ở *Open and recent issues*; chuông có chấm báo khi có sự cố. Tab khác: *Scheduled changes* (ví dụ bảo trì EBS volume) và *Other notifications*.
- **Event Log**: sự cố đã mở và đã đóng, thời gian bắt đầu và cập nhật cuối. Mở một sự cố (ví dụ EC2 operational issue) để xem mô tả, tác động, và tab **Affected resources**.
- **Organization Health**: cấu hình để xem sức khỏe mọi account. Muốn tự động hóa thì tích hợp Health với EventBridge.

**➕ Bổ sung**
- Mẹo: console chỉ để xem. Muốn tự động hóa, tạo rule EventBridge với `source = aws.health`.
- Nhớ phân biệt tên: *Service Health* (công khai) và *Your account health* (riêng).
- Organization Health cần bật trusted access giữa Health và Organizations từ management account.

---

## Bài: [SOA] AWS Health Dashboard - Events & Notifications

### Slide 446 · Health Event Notifications
![Slide 446](images/slide-0446.png)

**🎙️ Theo bài giảng**
- Mọi sự kiện của dịch vụ Health đi vào EventBridge nên phản ứng tự động được. Xem được cả organization qua AWS Organizations. Ví dụ: nhận email khi EC2 instance sắp được bảo trì.
- Hai loại: **account events** (tài nguyên trong account bạn, ví dụ EC2 impaired) và **public events** (trạng thái dịch vụ theo region).
- Mục đích: gửi thông báo, ghi lại thông tin, thực hiện hành động khắc phục. Target: Lambda, SNS, SQS, data stream.

**➕ Bổ sung**
- Rule dùng `source` = `aws.health`, `detail-type` = `AWS Health Event`; lọc theo `detail.eventTypeCode` (ví dụ `AWS_EC2_INSTANCE_RETIREMENT_SCHEDULED`).

- **Hiểu sâu hơn**: Health tự phát sự kiện vào EventBridge. Với **account events**, sự kiện nằm ở bus của account bị ảnh hưởng; với **public events**, bạn nhận trạng thái dịch vụ theo region mà không cần có tài nguyên liên quan. Khi bật organizational view, sự kiện của các account thành viên có thể gom về account quản lý. Vì sự kiện dạng JSON nên tạo rule lọc theo `service`, `eventTypeCategory` (`issue`, `scheduledChange`, `accountNotification`) hoặc `eventTypeCode`.
- **Ví dụ**:
```json
{
  "source": ["aws.health"],
  "detail-type": ["AWS Health Event"],
  "detail": {
    "service": ["EC2"],
    "eventTypeCategory": ["scheduledChange"]
  }
}
```
Target: SNS gửi email đội vận hành.
- **Tình huống thi**: "Nhận email tự động khi AWS lên lịch bảo trì ảnh hưởng EC2 của bạn." Đáp án: EventBridge rule trên `aws.health` → SNS. Sai: polling Health API bằng Lambda theo cron (kém hiệu quả, EventBridge có sẵn).

---

### Slide 447 · AWS Health Dashboard – Examples
![Slide 447](images/slide-0447.png)

**🎙️ Theo bài giảng**
- Ví dụ 1: Health phát sự kiện có **access key IAM bị lộ** → EventBridge → Lambda tự xóa access key.
- Ví dụ 2: EC2 instance **được lên lịch retirement** → EventBridge → hành động EC2 restart instance ngay.

**➕ Bổ sung**
- **Hiểu sâu hơn**: hai ví dụ cho thấy mẫu "Health event → EventBridge → hành động khắc phục tự động" (auto-remediation). Khi AWS phát hiện access key IAM bị lộ công khai (ví dụ đẩy lên GitHub), nó phát sự kiện Health (loại `AWS_RISK_CREDENTIALS_EXPOSED`); Lambda có thể vô hiệu hóa hoặc xóa key ngay, trước khi kẻ xấu dùng. Với EC2 bị retire, hành động EC2 (reboot/stop-start) giúp instance rời phần cứng cũ.
- **Ví dụ**: Lambda nhận sự kiện, lấy access key ID từ nội dung event rồi gọi IAM `update-access-key --status Inactive` (nên Inactive thay vì xóa để còn điều tra).
- **Tình huống thi**: "Phải phản ứng tự động khi AWS báo access key bị lộ." Đáp án: Health event → EventBridge → Lambda. Sai: GuardDuty một mình (phát hiện, không tự xóa key), Config (không bắt sự kiện này).
- **Bẫy**: EC2 retirement với instance dùng EBS-backed thì stop/start sang host mới; instance store thì dữ liệu mất khi stop, cần chuẩn bị trước.

---

## Bài: [SOA] EC2 Instance Status Checks - Overview

### Slide 448 · Status Checks
![Slide 448](images/slide-0448.png)

**🎙️ Theo bài giảng**
- Status check là kiểm tra tự động của AWS để phát hiện lỗi phần cứng/phần mềm của EC2.
- **System status check**: lỗi ở hệ thống AWS, tức máy vật lý chứa instance (lỗi phần cứng/phần mềm host, mất điện). Xem thêm Health Dashboard về bảo trì quan trọng. Cách xử lý: **stop rồi start** instance (không phải reboot) → instance chuyển sang host khác, nên public IP đổi.
- **Instance status check**: kiểm tra phần mềm và cấu hình mạng của instance (cấu hình mạng sai, hết bộ nhớ...). Xử lý: **reboot** hoặc đổi cấu hình instance.
- **Attached EBS status check** (mới): kiểm tra EBS volume gắn vào có truy cập được và hoàn tất I/O không. Xử lý: reboot instance hoặc thay volume lỗi.

**➕ Bổ sung**
- Bẫy thi: lỗi **system** → recover/stop-start; lỗi **instance** → reboot.

- **Hiểu sâu hơn**: AWS tự kiểm tra mỗi phút. Hãy nghĩ theo **tầng**: system = tầng hạ tầng của AWS (host, nguồn điện, mạng host); instance = tầng bên trong máy bạn (OS, kernel, card mạng, bộ nhớ); attached EBS = đường truyền tới volume. Lỗi ở tầng của AWS thì bạn không sửa được, chỉ "dọn nhà" sang host khác (stop/start hoặc recover). Lỗi ở tầng của bạn thì reboot hoặc sửa cấu hình.
- **So sánh**:

| Check | Lỗi do | Cách xử lý |
|---|---|---|
| System | Host AWS | Recover / stop rồi start |
| Instance | OS, mạng, cấu hình trong instance | Reboot, sửa cấu hình |
| Attached EBS | Volume không truy cập được | Reboot, thay volume |

- **Tình huống thi**: "Instance báo system status check fail. Cần phục hồi mà vẫn giữ cùng ID và IP." Đáp án: CloudWatch alarm action **recover** (hoặc stop/start nếu không bắt buộc giữ public IP). Sai: reboot (vẫn trên host lỗi), terminate rồi launch mới (mất ID).
- **Bẫy**: reboot không đổi host. Stop/start đổi host nhưng public IP (không phải Elastic IP) đổi, dữ liệu instance store mất.

---

### Slide 449 · Status Checks – CW Metrics & Recovery
![Slide 449](images/slide-0449.png)

**🎙️ Theo bài giảng**
- Metrics CloudWatch (chu kỳ 1 phút): `StatusCheckFailed_System`, `StatusCheckFailed_Instance`, `StatusCheckFailed_AttachedEBS`, và `StatusCheckFailed` (gộp cả ba).
- **Cách 1: CloudWatch Alarm + action Recover.** Instance được phục hồi giữ nguyên private IP, public IP, Elastic IP, metadata và placement group. Có thể gửi thêm SNS. Nên chọn khi cần một instance cụ thể.
- **Cách 2: Auto Scaling Group min = max = desired = 1** với health check dựa trên status check. Instance lỗi bị terminate và launch cái mới. Cái mới **không giữ** EBS volume, private IP, Elastic IP cũ, nhưng dịch vụ vẫn lên lại; nếu tự động hóa tốt thì khôi phục được trạng thái.

**➕ Bổ sung**
- Alarm action `recover` chỉ dùng được với metric `StatusCheckFailed_System`, và không áp dụng cho instance dùng instance store volume.

- **Hiểu sâu hơn**: có hai chiến lược tự phục hồi. **Alarm recover**: giữ nguyên danh tính instance (ID, IP, EBS), phù hợp "pet" (máy có trạng thái, cần đúng instance này). **ASG 1-1-1**: coi instance là "cattle", lỗi thì thay cái mới, danh tính đổi nhưng cấu hình do launch template/user data dựng lại; phù hợp khi dữ liệu nằm ngoài (EFS, RDS, S3) hoặc có thể dựng lại tự động.
- **Ví dụ**: tạo alarm recover bằng CLI.
```bash
aws cloudwatch put-metric-alarm --alarm-name ec2-recover \
  --namespace AWS/EC2 --metric-name StatusCheckFailed_System \
  --dimensions Name=InstanceId,Value=i-0abc123 \
  --statistic Maximum --period 60 --evaluation-periods 2 \
  --threshold 1 --comparison-operator GreaterThanOrEqualToThreshold \
  --alarm-actions arn:aws:automate:us-east-1:ec2:recover
```
- **Tình huống thi**: "License gắn với Elastic IP và private IP, cần phục hồi đúng instance khi host hỏng." Đáp án: CloudWatch alarm recover. Sai: ASG (instance mới đổi private IP/ENI), reboot.
- **Bẫy**: recover không áp dụng cho instance dùng instance store và chỉ cho loại instance được hỗ trợ; ASG cần bật health check phù hợp để thay instance khi lỗi.

---

## Bài: [SOA] EC2 Instance Status Checks - Hands On

### Các bước demo chính
- Tab *Status checks* của instance hiện system và instance status check; nút *Report instance status* để báo AWS khi bạn nghĩ check sai.
- *Actions → Create status check alarm*: chọn notification (SNS topic mặc định, có thể tắt) và alarm action **recover** hoặc **reboot**. Recover cho lỗi host vật lý của AWS, reboot cho lỗi phần mềm.
- **Gotcha**: chọn recover mà metric là kiểu khác sẽ lỗi; phải chọn `StatusCheckFailed_System`. Ngưỡng 1 chu kỳ 5 phút; giá trị bình thường là 0, lỗi là 1 (ngưỡng 0.99). Alarm ban đầu `INSUFFICIENT_DATA`, sau đó chuyển OK.
- Mô phỏng lỗi bằng CloudShell:
```bash
aws cloudwatch set-alarm-state --alarm-name <name> \
  --state-value ALARM --state-reason "testing recovering action"
```
- Alarm History cho thấy OK → ALARM và hai action thành công: gửi SNS và **EC2 recover**. Recover cần thêm thời gian.
- Bài tập thêm: alarm trên instance status check với action reboot. Cuối bài xóa alarm.

**➕ Bổ sung**
- Mẹo: `set-alarm-state` chỉ đổi trạng thái alarm để thử action, không làm instance hỏng thật. Trạng thái tự trở lại khi metric được đánh giá lại.
- Alarm tạo qua console cần quyền; action recover/reboot dùng ARN dạng `arn:aws:automate:<region>:ec2:recover|reboot`.
- Khi đề hỏi "tự động restart instance khi instance check fail": alarm trên `StatusCheckFailed_Instance` với action reboot.

---

## Bài: [SAA/DVA/SOA] CloudTrail - Overview

### Slide 450 · AWS CloudTrail
![Slide 450](images/slide-0450.png)

**🎙️ Theo bài giảng**
- Governance, compliance và audit cho account. **Bật mặc định.** Ghi lịch sử mọi sự kiện/API call từ console, SDK, CLI và các dịch vụ AWS.
- Có thể đẩy log sang CloudWatch Logs hoặc S3. Một trail áp dụng cho tất cả region hoặc một region, và có thể gom về một S3 bucket.
- Use case: EC2 instance bị terminate, muốn biết ai làm và lúc nào → tra CloudTrail.

**➕ Bổ sung**
- **Hiểu sâu hơn**: CloudTrail trả lời câu hỏi "ai, làm gì, khi nào, từ đâu" (user/role, API, thời gian, source IP). Nó ghi mọi API call vì mọi thao tác AWS (console, CLI, SDK) đều qua API. Mặc định, **event history** giữ 90 ngày management events của region đó. Muốn lưu lâu hơn, tạo **trail** để ghi vào S3 (có thể kèm CloudWatch Logs). Nên bật **log file validation** để phát hiện log bị sửa.
- **Ví dụ**: tạo trail đa region.
```bash
aws cloudtrail create-trail --name org-trail --s3-bucket-name my-trail-bucket \
  --is-multi-region-trail --enable-log-file-validation
aws cloudtrail start-logging --name org-trail
```
- **Tình huống thi**: "Ai đã xóa security group lúc 2 giờ sáng?" Đáp án: CloudTrail. Sai: CloudWatch Logs (log ứng dụng), AWS Config (cho thấy cấu hình thay đổi, nhưng CloudTrail mới cho biết ai gọi API), VPC Flow Logs (lưu lượng mạng).
- **So sánh**: CloudTrail = **ai gọi API**; Config = **cấu hình tài nguyên thay đổi thế nào**; CloudWatch = **metric/log hoạt động**.

---

### Slide 451 · CloudTrail Diagram
![Slide 451](images/slide-0451.png)

**🎙️ Theo bài giảng**
- Hành động từ SDK, CLI, console, IAM user/role và dịch vụ khác đều vào CloudTrail; bạn xem để kiểm tra và audit. Muốn giữ hơn 90 ngày thì gửi sang CloudWatch Logs hoặc S3.

**➕ Bổ sung**
- **Hiểu sâu hơn**: mọi nguồn gọi API đều đi qua CloudTrail, đầu ra có ba hướng: xem trên console (90 ngày), lưu S3 (lâu dài, rẻ), và CloudWatch Logs (để tìm kiếm, metric filter, alarm). Muốn cảnh báo thời gian thực thì CloudTrail → CloudWatch Logs → metric filter → alarm, hoặc dùng EventBridge.
- **Ví dụ**: cảnh báo khi có đăng nhập console không dùng MFA: trail gửi vào CloudWatch Logs, tạo metric filter trên `ConsoleLogin` có `additionalEventData.MFAUsed != "Yes"`, alarm → SNS.
- **Tình huống thi**: "Cần lưu log API 7 năm theo yêu cầu tuân thủ, chi phí thấp." Đáp án: trail ghi vào S3, lifecycle sang Glacier. Sai: để event history (chỉ 90 ngày), CloudWatch Logs với retention vô hạn (đắt hơn).

---

### Slide 452 · CloudTrail Events
![Slide 452](images/slide-0452.png)

**🎙️ Theo bài giảng**
- **Management events**: thao tác trên tài nguyên (IAM `AttachRolePolicy`, EC2 `CreateSubnet`, `CreateTrail`...). **Ghi mặc định.** Tách được read events (không đổi tài nguyên) và write events.
- **Data events**: **không ghi mặc định** vì khối lượng lớn; bật theo từng dịch vụ, chọn read và/hoặc write. Gồm S3 (GetObject, PutObject, DeleteObject), Lambda (mỗi lần invoke), DynamoDB (GetItem, PutItem, DeleteItem), Bedrock (agents, knowledge bases, guardrails).

**➕ Bổ sung**
- Event history trong console chỉ chứa management events. Có data events thì cần tạo trail.

- **Hiểu sâu hơn**: ba loại event: **management** (thao tác lên tài nguyên: tạo, sửa, xóa, đổi quyền), **data** (thao tác trên dữ liệu bên trong tài nguyên: đọc/ghi object, invoke Lambda), và **Insights**. Data events có khối lượng lớn nên tắt mặc định và tính phí riêng. Có thể dùng *advanced event selectors* để chỉ ghi data events cần thiết (ví dụ chỉ một bucket, một prefix, chỉ `PutObject`).
- **Ví dụ**: bật data events S3 cho một bucket.
```bash
aws cloudtrail put-event-selectors --trail-name org-trail --event-selectors \
 '[{"ReadWriteType":"All","IncludeManagementEvents":true,
    "DataResources":[{"Type":"AWS::S3::Object","Values":["arn:aws:s3:::my-bucket/"]}]}]'
```
- **Tình huống thi**: "Cần biết ai đã tải file `GetObject` nào từ bucket nhạy cảm." Đáp án: bật data events S3 trên trail. Sai: chỉ dùng event history (không có data events), S3 server access logs (dùng được, nhưng đề nhắc CloudTrail thì chọn data events).
- **So sánh**:

| Hành động | Loại |
|---|---|
| `CreateBucket`, `RunInstances`, `AttachRolePolicy` | Management |
| `GetObject`, `PutObject` | Data |
| Lambda `Invoke`, DynamoDB `PutItem` | Data |

---

### Slide 453 · CloudTrail Insights
![Slide 453](images/slide-0453.png)

**🎙️ Theo bài giảng**
- Với rất nhiều management event, khó biết cái nào bất thường. Insights phải **bật và tính phí**.
- Phát hiện: provision tài nguyên sai, chạm service limit, đợt tăng đột biến IAM action, thiếu hoạt động bảo trì định kỳ.
- Cách làm: học hoạt động bình thường làm **baseline**, rồi liên tục phân tích để thấy lệch.
- Insights events hiển thị trong console CloudTrail, có thể gửi S3, và phát một sự kiện EventBridge để tự động hóa (ví dụ gửi email).

**➕ Bổ sung**
- **Hiểu sâu hơn**: Insights so sánh tần suất API (và tỷ lệ lỗi) hiện tại với baseline học được, rồi báo khi lệch bất thường. Bạn không phải đặt ngưỡng thủ công. Hai loại insight: `ApiCallRateInsight` (số call tăng bất thường) và `ApiErrorRateInsight` (lỗi tăng bất thường). Nó phân tích **write management events**; muốn xem cần bật trên trail.
- **Ví dụ**: một script lỗi gọi `RunInstances` hàng nghìn lần/giờ. Insights phát sự kiện, EventBridge bắt `detail-type` là "AWS Insight via CloudTrail" và gửi SNS cho đội vận hành.
- **Tình huống thi**: "Phát hiện hoạt động API bất thường (tăng đột biến) mà không tự định ngưỡng." Đáp án: CloudTrail Insights. Sai: CloudWatch alarm với ngưỡng cố định (phải đoán ngưỡng), GuardDuty (tập trung đe dọa bảo mật, không phải bất thường vận hành chung).
- **Bẫy**: Insights không bật mặc định và tính phí; nó phân tích management events, không phải data events.

---

### Slide 454 · CloudTrail Events Retention
![Slide 454](images/slide-0454.png)

**🎙️ Theo bài giảng**
- Event lưu **90 ngày**. Muốn lâu hơn phải log ra **S3**, rồi phân tích bằng **Athena** (serverless query trên S3). Áp dụng cho management, data và Insights events.

**➕ Bổ sung**
- **Hiểu sâu hơn**: có hai nơi lưu: event history (90 ngày, miễn phí, chỉ management events) và trail → S3 (không giới hạn thời gian, bạn kiểm soát). Log trong S3 là file JSON nén `.json.gz`, đặt theo đường dẫn `AWSLogs/<account>/CloudTrail/<region>/yyyy/mm/dd/`. Athena đọc trực tiếp các file này bằng SQL, không cần ETL; có thể tạo bảng Athena ngay từ console CloudTrail.
- **Ví dụ**: tìm ai terminate instance.
```sql
SELECT useridentity.arn, eventtime, sourceipaddress
FROM cloudtrail_logs
WHERE eventname = 'TerminateInstances'
  AND eventtime > '2026-12-01T00:00:00Z';
```
- **Tình huống thi**: "Phân tích log CloudTrail của 1 năm, ít vận hành nhất." Đáp án: trail → S3, truy vấn bằng Athena. Sai: đưa vào RDS (phải quản lý), Redshift (quá nặng cho nhu cầu ad hoc), Event history (90 ngày).
- **Mẹo**: với nhiều account, dùng **organization trail** ghi chung vào một S3 bucket.

---

## Bài: [SAA/DVA/SOA] CloudTrail - Hands On

### Các bước demo chính
- *Event history* hiển thị management events của 90 ngày gần nhất.
- Demo: terminate một EC2 instance, chờ khoảng 5 phút rồi refresh. Thấy API call `TerminateInstances` với event source EC2, access key dùng, region, và toàn bộ nội dung event.
- Thầy nói đây là mức giới thiệu cho practitioner, đủ để trả lời câu hỏi thi.

**➕ Bổ sung**
- Mẹo: event history có độ trễ vài phút, vì vậy không phải công cụ báo động tức thời.
- Event history chỉ cho management events và chỉ trong region đang xem. Muốn xem mọi region phải tạo trail đa region.

---

## Bài: [SAA/DVA/SOA] CloudTrail - EventBridge Integration

### Slide 455 · Amazon EventBridge – Intercept API Calls
![Slide 455](images/slide-0455.png)

**🎙️ Theo bài giảng**
- Mỗi API call được ghi trong CloudTrail, đồng thời xuất hiện thành sự kiện trong EventBridge. Tạo rule khớp một API cụ thể → đích như SNS để cảnh báo.
- Ví dụ: người dùng gọi `DeleteTable` của DynamoDB → rule → SNS.

**➕ Bổ sung**
```json
{
  "source": ["aws.dynamodb"],
  "detail-type": ["AWS API Call via CloudTrail"],
  "detail": {"eventName": ["DeleteTable"]}
}
```

- **Hiểu sâu hơn**: CloudTrail ghi lại API call rồi chuyển chúng thành sự kiện trong EventBridge, với `detail-type` là `AWS API Call via CloudTrail`. Nhờ vậy rule có thể khớp bất kỳ API nào theo `source` (dịch vụ) và `detail.eventName`. Bạn có thể lọc thêm theo tham số request, user, hoặc error code. Cho management events, EventBridge nhận sự kiện mà không cần tạo trail riêng; data events cần trail có bật data events.
- **Ví dụ**: cảnh báo khi security group bị đổi.
```json
{
  "source": ["aws.ec2"],
  "detail-type": ["AWS API Call via CloudTrail"],
  "detail": {"eventName": ["AuthorizeSecurityGroupIngress", "RevokeSecurityGroupIngress"]}
}
```
- **Tình huống thi**: "Gửi thông báo ngay khi ai đó xóa bảng DynamoDB." Đáp án: EventBridge rule khớp `DeleteTable` → SNS. Sai: CloudWatch alarm (không có metric cho API call), Config (phát hiện có độ trễ, không phải trigger theo API).
- **Bẫy**: sự kiện của dịch vụ global (như IAM) chỉ xuất hiện ở `us-east-1`; rule phải đặt ở region đó.

---

### Slide 456 · Amazon EventBridge + CloudTrail
![Slide 456](images/slide-0456.png)

**🎙️ Theo bài giảng**
- IAM `AssumeRole` → CloudTrail log → EventBridge → SNS, để biết khi có ai assume role.
- EC2 `AuthorizeSecurityGroupIngress` (đổi inbound rule của security group) → CloudTrail → EventBridge → SNS.

**➕ Bổ sung**
- **Hiểu sâu hơn**: hai ví dụ cho mẫu "giám sát bảo mật theo API". `AssumeRole` cho biết ai đang lấy quyền tạm (hữu ích với role đặc quyền, break-glass). `AuthorizeSecurityGroupIngress` cảnh báo mở cổng mạng, có thể kèm Lambda tự thu hồi nếu mở `0.0.0.0/0` cổng 22.
- **Ví dụ**: pattern bắt AssumeRole vào role cụ thể.
```json
{
  "source": ["aws.sts"],
  "detail-type": ["AWS API Call via CloudTrail"],
  "detail": {
    "eventName": ["AssumeRole"],
    "requestParameters": {"roleArn": ["arn:aws:iam::123456789012:role/Admin"]}
  }
}
```
- **Tình huống thi**: "Khi ai đó mở cổng 22 ra Internet, phải tự động đóng lại." Đáp án: rule EventBridge `AuthorizeSecurityGroupIngress` → Lambda gỡ rule (hoặc SSM Automation). Sai: chỉ gửi SNS (không tự khắc phục), Security Hub (tổng hợp finding, không tự gỡ).

---

## Bài: [DVA] SQS - Dead Letter Queues

### Slide 457 · Amazon SQS – Dead Letter Queue (DLQ)
![Slide 457](images/slide-0457.png)

**🎙️ Theo bài giảng**
- Khi consumer không xử lý xong message trong visibility timeout, message quay lại queue. Nếu message có vấn đề thì vòng lặp đọc → lỗi → trả lại cứ lặp mãi.
- Đặt ngưỡng `MaximumReceives`. Vượt ngưỡng, SQS chuyển message khỏi queue gốc sang **DLQ** để xử lý sau. Hữu ích cho debug.
- DLQ của FIFO queue phải là FIFO; DLQ của Standard queue phải là Standard.
- Phải xử lý message trong DLQ trước khi hết hạn; nên đặt retention dài, ví dụ **14 ngày**.

**➕ Bổ sung**
- Cấu hình bằng `RedrivePolicy` trên queue gốc: `{"deadLetterTargetArn":"<arn>","maxReceiveCount":"3"}`.
- Retention của message trong DLQ tính từ lúc enqueue ban đầu, không phải lúc vào DLQ, nên DLQ cần retention dài hơn queue gốc.

- **Hiểu sâu hơn**: message gây lỗi ("poison pill") làm consumer lỗi liên tục, mỗi lần nhận tăng `ReceiveCount`. Khi `ReceiveCount` vượt `maxReceiveCount`, SQS đẩy message sang DLQ. Nhờ vậy queue chính không bị nghẽn, và bạn có nơi để điều tra. Nên đặt CloudWatch alarm trên `ApproximateNumberOfMessagesVisible` của DLQ để biết khi có message chết.
- **Ví dụ**: gắn DLQ cho queue chính.
```bash
aws sqs set-queue-attributes --queue-url $QUEUE_URL --attributes \
 '{"RedrivePolicy":"{\"deadLetterTargetArn\":\"arn:aws:sqs:us-east-1:123456789012:orders-dlq\",\"maxReceiveCount\":\"3\"}"}'
```
- **Tình huống thi**: "Một vài message hỏng khiến consumer lỗi mãi và làm chậm xử lý." Đáp án: DLQ với `maxReceiveCount` hợp lý. Sai: tăng visibility timeout (chỉ giãn thời gian thử lại), tăng số consumer.
- **Bẫy**: DLQ cùng loại với queue gốc (FIFO-FIFO, Standard-Standard), cùng account và region. Retention tính từ lúc message vào queue gốc, nên đặt DLQ dài hơn (ví dụ 14 ngày).

---

### Slide 458 · SQS DLQ – Redrive to Source
![Slide 458](images/slide-0458.png)

**🎙️ Theo bài giảng**
- Tính năng giúp xử lý lại message trong DLQ: kiểm tra thủ công, sửa code consumer, rồi **redrive** message từ DLQ về source queue. Consumer xử lý lại mà không biết message từng vào DLQ.
- Slide ghi thêm: redrive theo lô, về source queue hoặc queue khác, không cần viết code riêng.

**➕ Bổ sung**
- **Hiểu sâu hơn**: trước đây phải viết script đọc DLQ rồi gửi lại từng message. **DLQ redrive** cho phép console/API chuyển message từ DLQ về source queue (hoặc queue chỉ định) và điều chỉnh tốc độ để không làm quá tải consumer. Quy trình đúng: (1) điều tra nguyên nhân; (2) sửa code hoặc dữ liệu; (3) redrive.
- **Ví dụ**:
```bash
aws sqs start-message-move-task \
  --source-arn arn:aws:sqs:us-east-1:123456789012:orders-dlq
```
- **Tình huống thi**: "Sau khi sửa bug, cần xử lý lại các message trong DLQ với ít công sức nhất." Đáp án: dùng DLQ redrive về source queue. Sai: viết Lambda đọc DLQ và gửi lại (nhiều việc hơn).
- **Bẫy**: redrive chỉ có ý nghĩa sau khi sửa gốc lỗi; nếu không, message sẽ lại vào DLQ.

---

## Bài: [DVA] SQS - Dead Letter Queues - Hands On

### Các bước demo chính
- Tạo queue `DemoQueueDLQ` với retention **14 ngày**.
- Sửa `DemoQueue`: visibility timeout còn **5 giây** để demo nhanh; bật Dead-letter queue, chọn `DemoQueueDLQ`, **Maximum receives = 3**.
- Gửi message "hello world, poison pill" (mô phỏng message làm consumer lỗi) và poll liên tục: nhận lần 1, sau 5 giây lần 2, rồi lần 3. Message không bị xóa nên quay lại queue; sau lần nhận thứ 3 nó được chuyển sang DLQ.
- Dừng poll và poll lại queue gốc: không còn message. Vào DLQ poll: thấy message đó.
- **Redrive**: ở DLQ bấm *Start DLQ redrive*, đích là source queue, velocity control chọn system default, có thể xem trước message. Task redrive hoàn tất nhanh. Poll lại queue gốc: message xuất hiện lại.

**➕ Bổ sung**
- Mẹo: khi demo, visibility timeout ngắn giúp thấy message quay lại nhanh; production thì đặt theo thời gian xử lý của consumer.
- `Maximum receives = 3` nghĩa là nhận lần thứ 3 mà không xóa, message đi DLQ ở lần nhận kế tiếp.
- Redrive về source queue làm `ReceiveCount` đặt lại, nên message có thêm đủ lượt thử.

---

## Bài: SNS - Redrive Policy

### Slide 459 · Amazon SNS – Dead Letter Queue (DLQ)
![Slide 459](images/slide-0459.png)

**🎙️ Theo bài giảng**
- Subscriber của SNS (HTTP endpoint, Lambda...) đôi khi nhận thất bại. SNS retry nhiều lần; hết retry thì message bị bỏ, trừ khi đã đặt DLQ.
- Đặt **redrive policy** (JSON trỏ tới ARN của DLQ, là SQS hoặc SQS FIFO) để message không giao được chuyển vào DLQ.
- **Mỗi subscription một redrive policy/DLQ**, không phải một DLQ cho cả topic.

**➕ Bổ sung**
- Queue DLQ phải có access policy cho phép SNS gửi vào.

- **Hiểu sâu hơn**: SNS đẩy (push) message tới subscriber. Nếu giao thất bại sau các lần retry theo delivery policy, message bị bỏ. Redrive policy đặt trên **subscription** (không phải topic) để mỗi subscriber có DLQ riêng, giúp điều tra từng đích. Lỗi cấu hình, endpoint không phản hồi, hoặc Lambda throttle đều có thể đẩy message vào DLQ.
- **Ví dụ**:
```bash
aws sns set-subscription-attributes --subscription-arn $SUB_ARN \
  --attribute-name RedrivePolicy \
  --attribute-value '{"deadLetterTargetArn":"arn:aws:sqs:us-east-1:123456789012:sns-dlq"}'
```
- **Tình huống thi**: "Subscriber HTTP đôi lúc ngừng, không được mất message." Đáp án: đặt SQS DLQ qua redrive policy trên subscription. Sai: đặt DLQ trên topic (không có khái niệm này), bật FIFO.
- **Bẫy**: DLQ của SNS khác DLQ của SQS: SNS dùng redrive policy chỉ có `deadLetterTargetArn`, không có `maxReceiveCount`.

---

## Bài: AWS X-Ray

### Slide 460 · AWS X-Ray
![Slide 460](images/slide-0460.png)

Slide tiêu đề: phân tích trực quan ứng dụng. Thầy nói nội dung này chủ yếu thuộc kỳ thi Developer, ở đây chỉ cần mức tổng quan.

---

### Slide 461 · X-Ray
![Slide 461](images/slide-0461.png)

**🎙️ Theo bài giảng**
- X-Ray cho phân tích trực quan và **tracing request** qua các microservice: độ trễ, tỉ lệ lỗi, đường đi của call mạng. Dùng để tìm lỗi bắt nguồn từ đâu trong hệ thống phân tán.
- Tích hợp: **EC2** (cài X-Ray agent), **ECS** (cài agent hoặc dùng Docker container X-Ray), **Lambda** (chỉ cần bật tùy chọn), **Beanstalk** (agent tự cài khi bật tích hợp), **API Gateway** (hữu ích khi debug lỗi như 504 timeout).
- Dịch vụ/agent cần quyền IAM phù hợp để gửi dữ liệu tới X-Ray.
- Gặp đề nói về distributed tracing và troubleshooting ở mức request → chọn X-Ray.

**➕ Bổ sung**
- **Hiểu sâu hơn**: mỗi request được gắn một **trace ID** đi theo qua các dịch vụ. Mỗi dịch vụ ghi một **segment** (và **subsegment** cho call con). X-Ray ghép lại thành **service map** (đồ thị phụ thuộc) và timeline, để thấy đoạn nào chậm hoặc lỗi. Code phải dùng X-Ray SDK (hoặc ADOT) để instrument; daemon/agent nhận dữ liệu UDP và gửi lên X-Ray. Có **sampling** để giảm chi phí.
- **Ví dụ**: API Gateway → Lambda → DynamoDB trả 504. Service map cho thấy Lambda gọi một API bên ngoài mất 29 giây, vượt timeout của API Gateway; ta sửa timeout hoặc call đó.
- **Tình huống thi**: "Microservices, cần tìm service nào gây độ trễ cho request." Đáp án: X-Ray (service map, trace). Sai: CloudWatch metric (thấy tổng, không theo request), CloudTrail (ghi API call, không đo độ trễ).
- **So sánh**:

| Công cụ | Trả lời |
|---|---|
| X-Ray | Request đi qua đâu, chậm ở đâu |
| CloudWatch Logs/Metrics | Log và số liệu của từng thành phần |
| CloudTrail | Ai gọi API gì |

---

## Bài: [DVA] AWS X-Ray with Beanstalk

### Slide 462 · X-Ray with Elastic Beanstalk
![Slide 462](images/slide-0462.png)

**🎙️ Theo bài giảng**
- Platform Beanstalk đã có sẵn **X-Ray daemon**. Bật bằng một tùy chọn trong console, hoặc file `.ebextensions/xray-daemon.config` (một dòng bật daemon).
- Instance profile phải có quyền IAM để daemon ghi vào X-Ray. Code ứng dụng phải được **instrument bằng X-Ray SDK** thì mới có trace.
- Với multi-container Docker, phải tự quản lý X-Ray daemon (làm ở bài ECS).

**Các bước demo chính**
- Tạo web server environment (Node.js, single instance). Ở bước Monitoring, mục *Platform software → Amazon X-Ray*, bật daemon. Submit.
- Kiểm tra role `aws-elasticbeanstalk-ec2-role`: policy `AWSElasticBeanstalkWebTier` đã gồm quyền X-Ray cần thiết.
- **Gotcha**: nếu dùng custom role thay cho role mặc định thì phải tự thêm quyền X-Ray.

**➕ Bổ sung**
```yaml
# .ebextensions/xray-daemon.config
option_settings:
  aws:elasticbeanstalk:xray:
    XRayEnabled: true
```

- **Hiểu sâu hơn**: ba điều kiện để có trace trong Beanstalk: (1) daemon chạy trên instance (bật option); (2) instance profile có quyền ghi X-Ray (`xray:PutTraceSegments`, `xray:PutTelemetryRecords`); (3) code dùng X-Ray SDK. Thiếu một trong ba thì không có trace. Daemon chỉ là bên trung gian nhận segment từ SDK qua UDP port 2000 rồi gửi lên dịch vụ.
- **Tình huống thi**: "Đã bật X-Ray daemon trên Beanstalk nhưng không thấy trace." Đáp án: kiểm tra IAM instance profile và việc app đã instrument bằng X-Ray SDK. Sai: tăng kích thước instance, bật CloudTrail.
- **Bẫy**: bật daemon không tự instrument code. Dùng custom instance profile thì phải thêm quyền X-Ray (ví dụ managed policy `AWSXRayDaemonWriteAccess`).

---

## Bài: [DVA] AWS Distro for OpenTelemetry

### Slide 463 · AWS Distro for OpenTelemetry
![Slide 463](images/slide-0463.png)

**🎙️ Theo bài giảng**
- OpenTelemetry là dự án mã nguồn mở. AWS Distro for OpenTelemetry (ADOT) là bản phân phối do AWS hỗ trợ, "secure, production-ready".
- Cung cấp một bộ API, thư viện, agent và collector chung để thu **distributed traces và metrics**, cùng metadata của tài nguyên AWS. Rất giống X-Ray nhưng open-source.
- Agent có thể **auto-instrument** để thu trace mà không sửa code.
- Đích gửi: traces → X-Ray; metrics → CloudWatch; traces và metrics → Prometheus, hoặc đối tác như Datadog.
- Ứng dụng trên EC2, ECS, EKS, Fargate, Lambda hoặc on-premises đều dùng được.
- Chọn ADOT khi muốn chuyển khỏi X-Ray, chuẩn hóa theo API open-source, hoặc gửi trace tới **nhiều đích cùng lúc**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: X-Ray là SDK/giao thức riêng của AWS; OpenTelemetry là chuẩn mở, độc lập nhà cung cấp. ADOT là bản của AWS, gồm SDK, **collector** (nhận, xử lý, xuất dữ liệu) và exporter cho dịch vụ AWS. Collector đặt giữa ứng dụng và backend, nên đổi backend chỉ cần đổi cấu hình collector, không đổi code ứng dụng.
- **Ví dụ**: ứng dụng trên EKS dùng ADOT collector gửi trace tới X-Ray và metric tới Amazon Managed Service for Prometheus, đồng thời gửi trace tới Datadog.
- **Tình huống thi**: "Muốn dùng chuẩn mở để trace, tránh phụ thuộc nhà cung cấp, vẫn gửi tới X-Ray." Đáp án: ADOT. Sai: X-Ray SDK (gắn với X-Ray), tự viết exporter.
- **So sánh**: X-Ray SDK = đơn giản, chỉ AWS; ADOT = chuẩn mở, nhiều đích, thu cả metrics.

---

### Slide 464 · AWS Distro for OpenTelemetry (sơ đồ)
![Slide 464](images/slide-0464.png)

**🎙️ Theo bài giảng**
- Sơ đồ tóm tắt: ADOT thu traces (request đi qua từng app), thu metrics, và thu dữ liệu ngữ cảnh về tài nguyên AWS. Dữ liệu gửi tới X-Ray, CloudWatch, Amazon Managed Service for Prometheus và các giải pháp đối tác hỗ trợ OpenTelemetry.
- Thầy nói trong đề thi thường chỉ có một câu rất tổng quan về ADOT.

**➕ Bổ sung**
- **Hiểu sâu hơn**: đọc sơ đồ từ trái sang phải: ứng dụng (đã instrument hoặc auto-instrument) → ADOT collector → backend. Nhờ collector, cùng một dòng dữ liệu có thể rẽ nhánh tới nhiều đích. Dữ liệu ngữ cảnh (instance, cluster, region...) được gắn vào trace/metric để lọc dễ hơn.
- **Tình huống thi**: câu hỏi chỉ cần chọn ADOT khi đề nhắc "OpenTelemetry" hoặc "thu trace và metrics bằng chuẩn mở gửi nhiều đích".

