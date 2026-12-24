# Chương 6 – Domain 4: Monitoring and Logging (Giám sát và ghi log)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: [SAA] CloudWatch Metrics](#bài-saa-cloudwatch-metrics) (slide 403–405)
- [Bài: [DVA/SOA] CloudWatch Custom Metrics](#bài-dvasoa-cloudwatch-custom-metrics) (slide 406)
- [Bài: CloudWatch Anomaly Detection](#bài-cloudwatch-anomaly-detection) (slide 407)
- [Bài: [SAA/DVA/SOA] CloudWatch Logs - Overview](#bài-saadvasoa-cloudwatch-logs---overview) (slide 408–415)
- [Bài: [SAA/DVA/SOA] CloudWatch Logs - Hands On](#bài-saadvasoa-cloudwatch-logs---hands-on) (không có slide)
- [Bài: [SAA/DVA/SOA] CloudWatch Logs - Live Tail - Hands On](#bài-saadvasoa-cloudwatch-logs---live-tail---hands-on) (không có slide)
- [Bài: [DVA] CloudWatch Logs - Metric Filters](#bài-dva-cloudwatch-logs---metric-filters) (slide 416)
- [Bài: [DVA] CloudWatch Logs - Metric Filters Hands On](#bài-dva-cloudwatch-logs---metric-filters-hands-on) (không có slide)
- [Bài: All Kinds of Logs](#bài-all-kinds-of-logs) (slide 417–419)
- [Bài: [SAA/DVA] CloudWatch Agent & CloudWatch Logs Agent](#bài-saadva-cloudwatch-agent--cloudwatch-logs-agent) (slide 420–422)
- [Bài: [SAA/DVA/SOA] CloudWatch Alarms - Overview](#bài-saadvasoa-cloudwatch-alarms---overview) (slide 423–427)
- [Bài: [SAA/DVA/SOA] CloudWatch Alarms - Hands On](#bài-saadvasoa-cloudwatch-alarms---hands-on) (không có slide)
- [Bài: [DVA/SOA] CloudWatch Synthetics](#bài-dvasoa-cloudwatch-synthetics) (slide 428–429)
- [Bài: [SAA/DVA/SOA] Amazon Athena - Overview](#bài-saadvasoa-amazon-athena---overview) (slide 430–432)
- [Bài: [SAA/DVA/SOA] Amazon Athena - Hands On](#bài-saadvasoa-amazon-athena---hands-on) (không có slide)

---

## Bài: [SAA] CloudWatch Metrics

### Slide 403 · Domain 4 – Monitoring and Logging
![Slide 403](images/slide-0403.png)

Slide mở đầu (divider) của Domain 4.

### Slide 404 · Amazon CloudWatch Metrics
![Slide 404](images/slide-0404.png)

**🎙️ Theo bài giảng**
- CloudWatch có metric cho gần như mọi dịch vụ AWS, nên theo dõi được toàn bộ account.
- Metric = một biến cần giám sát (EC2: `CPUUtilization`, `NetworkIn`; S3: dung lượng bucket...).
- Metric nằm trong **namespace**, mỗi dịch vụ một namespace.
- **Dimension** = thuộc tính của metric (instance ID, tên environment...). Tối đa 30 dimension cho mỗi metric.
- Metric theo thời gian nên bắt buộc có timestamp.
- Gom nhiều metric vào **CloudWatch dashboard** để xem cùng lúc.
- Có thể tạo **custom metric**, ví dụ lấy memory usage của EC2 (use case kinh điển).

**➕ Bổ sung**
**Hiểu sâu hơn**
- CloudWatch Metrics là kho dữ liệu chuỗi thời gian. Mỗi điểm dữ liệu gồm: namespace + tên metric + dimension + timestamp + value + unit. Một metric được xác định duy nhất bởi tổ hợp namespace, tên và **toàn bộ** dimension. Cùng tên `CPUUtilization` nhưng khác `InstanceId` là hai metric khác nhau.
- Metric mặc định của dịch vụ AWS miễn phí. Custom metric và detailed monitoring tính phí.
- Metric nằm theo **region**. Dashboard thì có thể gom metric từ nhiều region và nhiều account.

**Ví dụ**
Công ty có 20 EC2 trong Auto Scaling group `web-asg`. Dùng dimension `AutoScalingGroupName=web-asg` để xem CPU trung bình cả nhóm, thay vì xem từng instance.

```bash
aws cloudwatch get-metric-statistics --namespace AWS/EC2 \
  --metric-name CPUUtilization --dimensions Name=AutoScalingGroupName,Value=web-asg \
  --start-time 2026-12-24T00:00:00Z --end-time 2026-12-24T01:00:00Z \
  --period 300 --statistics Average
```

**Tình huống thi**
Đề hỏi: cần theo dõi **memory** của EC2 trong CloudWatch. Đáp án: cài CloudWatch agent (unified agent) để đẩy custom metric. Sai: tìm metric `MemoryUtilization` trong namespace `AWS/EC2`, vì metric này không tồn tại mặc định (hypervisor không thấy RAM bên trong OS).

**So sánh**
| Loại | Tần suất | Chi phí |
|---|---|---|
| Basic monitoring EC2 | 5 phút | Miễn phí |
| Detailed monitoring EC2 | 1 phút | Tính phí |

### Slide 405 · CloudWatch Metric Streams
![Slide 405](images/slide-0405.png)

**🎙️ Theo bài giảng**
- Stream metric liên tục ra ngoài CloudWatch, gần real-time, độ trễ thấp.
- Đích là **Kinesis Data Firehose**, từ đó đẩy tiếp đi đâu cũng được: S3 (rồi Athena), Redshift, OpenSearch.
- Hoặc gửi thẳng tới đối tác bên thứ ba: Datadog, Dynatrace, New Relic, Splunk, Sumo Logic.
- Chọn stream tất cả namespace hoặc chỉ lọc một vài namespace.

**➕ Bổ sung**
- Metric Streams cần tự cấu hình trước (Firehose + IAM role), mặc định không bật.

**Hiểu sâu hơn**
- Cách cũ để lấy metric ra ngoài là gọi API `GetMetricData` liên tục (polling): chậm, tốn tiền API, dễ bị throttle. Metric Streams đảo chiều: CloudWatch chủ động **đẩy** metric ra, gần real-time.
- Định dạng đầu ra là JSON hoặc OpenTelemetry. Firehose có thể chuyển tiếp sang S3 để Athena truy vấn hoặc sang công cụ observability bên thứ ba.

**Ví dụ**
Công ty dùng Datadog làm dashboard trung tâm. Tạo Metric Stream chọn namespace `AWS/EC2` và `AWS/RDS`, đích là Firehose có HTTP endpoint của Datadog. Metric xuất hiện ở Datadog sau vài phút, không cần script polling.

**Tình huống thi**
Cần đưa metric CloudWatch gần real-time sang Splunk với ít công sức vận hành nhất. Đáp án: **Metric Streams → Kinesis Data Firehose → Splunk**. Sai: cron Lambda gọi `GetMetricData` (có độ trễ, phải tự vận hành); export metric sang S3 theo batch (CloudWatch không có export metric theo batch kiểu này).

**Bẫy**
Metric Streams là cho **metric**. Còn log thì dùng Logs Subscription Filter. Đừng nhầm hai thứ.

### Các bước demo chính
**🎙️ Theo bài giảng**
- Metrics → chọn namespace (EC2, EBS, ELB...) → chọn metric theo từng instance, ví dụ `CPUCreditBalance`, rồi chỉnh time range tùy ý.
- Instance không bật detailed monitoring: 1 data point / 5 phút. Bật detailed monitoring: 1 data point / 1 phút.
- Có thể đổi kiểu hiển thị (line, stacked area, number, pie), thêm vào dashboard, tải CSV, chia sẻ, lọc theo region/dimension/resource ID.

- Mẹo: metric cho EC2 chỉ có sau khi instance chạy vài phút. Nếu không thấy metric, kiểm tra đúng region và đúng time range.
- Muốn độ phân giải 1 phút cho EC2 thì bật detailed monitoring (tính phí). Đây là điểm hay gặp trong đề.

---

## Bài: [DVA/SOA] CloudWatch Custom Metrics

### Slide 406 · CloudWatch Custom Metrics
![Slide 406](images/slide-0406.png)

**🎙️ Theo bài giảng**
- Metric mặc định đến từ dịch vụ AWS. Muốn metric riêng (RAM, disk space, số user đang đăng nhập...) thì gọi API `PutMetricData`.
- Tự đặt dimension (instance.id, environment.name...) tùy ý.
- Tham số `StorageResolution` có 2 giá trị:
  - standard: đẩy mỗi 60 giây.
  - high resolution: đẩy mỗi 1, 5, 10 hoặc 30 giây (chi phí cao hơn, theo slide).
- Điểm thi quan trọng: CloudWatch chấp nhận metric có timestamp **lùi tới 2 tuần** và **tiến tới 2 giờ** mà không báo lỗi.
- Hệ quả: đồng hồ của EC2 phải đúng để metric khớp với thời gian thật của AWS.
> "up to two weeks in the past or two hours in the future"
- CloudWatch unified agent cũng dùng chính `PutMetricData` để đẩy metric đều đặn.

**➕ Bổ sung**
```bash
aws cloudwatch put-metric-data --namespace MyNameSpace \
  --metric-name Buffers --unit Bytes --value 231434333 \
  --dimensions InstanceId=i-123,InstanceType=t2.micro \
  --storage-resolution 1
```

**Hiểu sâu hơn**
- `PutMetricData` là API ghi, cần quyền IAM `cloudwatch:PutMetricData`. Instance/Lambda/container của bạn cần role có quyền này.
- Standard resolution (60 giây) đủ cho hầu hết trường hợp. High resolution (dưới 60 giây) dùng khi cần phát hiện sự cố rất nhanh, nhưng tốn tiền hơn.
- Alarm trên high-resolution metric có thể có period 10 hoặc 30 giây.

**Ví dụ**
App thanh toán muốn đếm số giao dịch thất bại mỗi giây. Code gọi `PutMetricData` với namespace `Payments`, metric `FailedTx`, `StorageResolution=1`. Sau đó tạo alarm period 10 giây, 3 datapoint liên tiếp > 5 thì báo SNS.

**Tình huống thi**
Đề hỏi: server on-premises cần đẩy metric tùy chỉnh mỗi 5 giây lên CloudWatch. Đáp án: custom metric **high resolution** (`StorageResolution=1`) qua `PutMetricData`. Sai: standard resolution (tối thiểu 60 giây); metric mặc định của dịch vụ AWS (không áp dụng cho server on-premises).

**Bẫy**
| Điểm | Giá trị |
|---|---|
| Timestamp quá khứ | tối đa 2 tuần |
| Timestamp tương lai | tối đa 2 giờ |
| Standard resolution | 60 giây |
| High resolution | 1, 5, 10, 30 giây |

### Các bước demo chính
**🎙️ Theo bài giảng**
- Lấy lệnh ví dụ `aws cloudwatch put-metric-data` trong tài liệu CLI (có thể dùng file `metric.json` hoặc truyền thẳng value, unit, dimension).
- Chạy lệnh trong CloudShell: đẩy 1 data point, tạo namespace mới `MyNameSpace`.
- Vào Metrics: thấy namespace tự đặt, kèm dimension instance ID / instance type đã truyền trong lệnh.

- Mẹo: nếu lệnh báo thiếu quyền, kiểm tra IAM của user hoặc role CloudShell có `cloudwatch:PutMetricData` chưa.
- Metric custom có thể mất vài phút mới hiện. Namespace mới chỉ xuất hiện sau khi có ít nhất một data point.

---

## Bài: CloudWatch Anomaly Detection

### Slide 407 · CloudWatch Anomaly Detection
![Slide 407](images/slide-0407.png)

**🎙️ Theo bài giảng**
- Dùng thuật toán machine learning phân tích metric, học baseline "bình thường" và tự tính dải giá trị mong đợi.
- Giá trị nằm ngoài dải đó bị coi là bất thường.
- Có thể tạo alarm dựa trên dải giá trị mong đợi thay vì ngưỡng tĩnh (static threshold).
- Có thể loại một số khoảng thời gian hoặc sự kiện khỏi dữ liệu huấn luyện nếu dữ liệu giai đoạn đó không đúng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Static threshold (ví dụ CPU > 80%) dễ sai khi metric có chu kỳ: ban ngày traffic cao là bình thường, ban đêm cao mới bất thường. Anomaly Detection học mẫu theo giờ, theo ngày và theo tuần, rồi vẽ một **band** (dải) giá trị kỳ vọng.
- Bạn chọn độ rộng của band (số độ lệch chuẩn). Band hẹp thì nhạy hơn, band rộng thì ít báo nhầm hơn.
- Alarm có thể báo khi giá trị vượt trên band, dưới band, hoặc cả hai.

**Ví dụ**
Website bán hàng có traffic tăng vào 20h mỗi tối. Alarm tĩnh "request > 1000" báo nhầm mỗi tối. Dùng anomaly detection cho metric `RequestCount` của ALB: 20h cao là bình thường, còn 3h sáng có 1000 request mới bị báo.

**Tình huống thi**
Metric thay đổi theo mùa/giờ và static threshold báo nhầm liên tục. Đáp án: alarm dựa trên **CloudWatch Anomaly Detection**. Sai: tăng ngưỡng tĩnh (bỏ sót sự cố thật); composite alarm (dùng để kết hợp alarm, không học mẫu).

**Bẫy**
Metric mới cần thời gian để mô hình học, nên kết quả ban đầu chưa chính xác. Khi có sự kiện đặc biệt (đợt sale, sự cố cũ), hãy loại khỏi dữ liệu huấn luyện.

---

## Bài: [SAA/DVA/SOA] CloudWatch Logs - Overview

### Slide 408 · CloudWatch Logs
![Slide 408](images/slide-0408.png)

**🎙️ Theo bài giảng**
- CloudWatch Logs là nơi lưu log ứng dụng trên AWS.
- **Log group**: tên tùy ý, thường là một ứng dụng. **Log stream**: từng instance, file log hoặc container trong ứng dụng đó.
- Retention: giữ vô hạn (never expire) hoặc chọn từ 1 ngày đến 10 năm.
- Đích đến: export batch sang S3, hoặc stream tới Kinesis Data Streams, Kinesis Data Firehose, Lambda, OpenSearch.
- Log mã hóa mặc định; có thể dùng KMS key riêng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Cấu trúc: **log group** (ứng dụng) → **log stream** (nguồn cụ thể) → **log event** (một dòng, có timestamp). Retention, KMS key, subscription filter, metric filter đều đặt ở mức **log group**.
- Mặc định retention là never expire, nên log tăng mãi và chi phí lưu trữ tăng. Nên đặt retention hợp lý (30, 90 ngày...) và export sang S3 để lưu lâu dài rẻ hơn.

**Ví dụ**
Lambda `orders` tự tạo log group `/aws/lambda/orders`. Mỗi container chạy của Lambda là một log stream. Đặt retention 30 ngày:

```bash
aws logs put-retention-policy --log-group-name /aws/lambda/orders --retention-in-days 30
```

**Tình huống thi**
Công ty cần giữ log 7 năm với chi phí thấp, hiếm khi truy vấn. Đáp án: export log sang **S3** (kèm S3 Glacier lifecycle) hoặc stream qua Firehose vào S3. Sai: để retention "never expire" trong CloudWatch (đắt hơn nhiều).

**Bẫy**
Muốn mã hóa bằng KMS key riêng thì phải gắn key ở log group, và key policy phải cho phép service CloudWatch Logs dùng key.

### Slide 409 · CloudWatch Logs - Sources
![Slide 409](images/slide-0409.png)

**🎙️ Theo bài giảng**
- SDK, CloudWatch Logs Agent (cũ, gần như deprecated) hoặc CloudWatch Unified Agent.
- Elastic Beanstalk (log ứng dụng), ECS (log từ container), Lambda (log của function).
- VPC Flow Logs (lưu lượng mạng VPC), API Gateway (mọi request), CloudTrail (theo filter), Route 53 (mọi DNS query).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Nhiều dịch vụ AWS ghi log thẳng vào CloudWatch Logs, chỉ cần bật và cấp quyền. Với EC2 hoặc server on-premises thì phải cài agent.
- Lambda cần execution role có quyền `logs:CreateLogGroup`, `logs:CreateLogStream`, `logs:PutLogEvents` (managed policy `AWSLambdaBasicExecutionRole`). Thiếu quyền này thì function chạy nhưng không có log.

**Ví dụ**
Bật VPC Flow Logs cho VPC, đích CloudWatch Logs. Khi cần điều tra "ai đang kết nối bị REJECT", bạn truy vấn bằng Logs Insights thay vì đọc file thô.

**Tình huống thi**
Lambda chạy bình thường nhưng không thấy log. Nguyên nhân thường gặp: execution role thiếu quyền ghi CloudWatch Logs. Sai: tăng timeout hoặc memory (không liên quan tới log).

**Bẫy**
CloudTrail ghi vào CloudWatch Logs cần một IAM role cho CloudTrail. Đừng nhầm với việc CloudTrail ghi vào S3 (dùng bucket policy).

### Slide 410 · CloudWatch Logs Insights
![Slide 410](images/slide-0410.png)

**🎙️ Theo bài giảng**
- Công cụ truy vấn log: viết query, chọn khoảng thời gian, nhận kết quả dạng biểu đồ kèm các dòng log gốc.
- Kết quả có thể export hoặc thêm vào dashboard để chạy lại bất cứ lúc nào.
- Có sẵn query mẫu: 25 event gần nhất, số event lỗi/exception, tìm theo IP...

(Slide chỉ là ảnh minh họa giao diện kèm link workshop.)

**➕ Bổ sung**
**Hiểu sâu hơn**
- Logs Insights chạy trên log đã nằm trong CloudWatch Logs. Bạn trả tiền theo **dung lượng dữ liệu được quét**, nên chọn đúng log group và khoảng thời gian ngắn sẽ rẻ hơn.
- Query mẫu giúp bắt đầu nhanh, sau đó chỉnh theo nhu cầu.

**Ví dụ**
Tìm 20 lỗi gần nhất của một function:

```
fields @timestamp, @message
| filter @message like /ERROR/
| sort @timestamp desc
| limit 20
```

**Tình huống thi**
Cần điều tra nhanh lỗi trong log mà không dựng hạ tầng mới. Đáp án: **Logs Insights**. Sai: export S3 rồi Athena (nhiều bước, chậm hơn cho nhu cầu ad hoc ngắn).

### Slide 411 · CloudWatch Logs Insights
![Slide 411](images/slide-0411.png)

**🎙️ Theo bài giảng**
- Tìm kiếm và phân tích log trong CloudWatch Logs bằng ngôn ngữ query riêng.
- Field được tự phát hiện; hỗ trợ lấy field, filter, thống kê tổng hợp, sort, limit.
- Lưu query, thêm vào dashboard; query được nhiều log group cùng lúc, kể cả khác account.
- Lưu ý thi: Logs Insights là **query engine, không real-time**, chỉ truy vấn dữ liệu lịch sử tại lúc chạy.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Logs Insights tự nhận field cho log JSON và log của dịch vụ AWS (Lambda, VPC Flow, Route 53...). Log dạng văn bản tự do có các field hệ thống như `@message`, `@timestamp`, và bạn dùng `parse` để tách field.
- Có các lệnh chính: `fields`, `filter`, `stats`, `sort`, `limit`, `parse`.

**Ví dụ**
Đếm số lỗi theo mỗi 5 phút:

```
filter @message like /Exception/
| stats count(*) as errors by bin(5m)
```

**Tình huống thi**
Cần cảnh báo ngay khi có lỗi mới xuất hiện trong log. Đáp án: **metric filter + alarm** hoặc subscription filter. Sai: Logs Insights (chỉ chạy khi bạn chạy query, không tự theo dõi liên tục).

**So sánh**
| Công cụ | Real-time | Dùng khi |
|---|---|---|
| Logs Insights | Không | Điều tra ad hoc |
| Metric filter | Có | Đếm và cảnh báo |
| Subscription filter | Có | Đẩy log sang nơi khác |

### Slide 412 · CloudWatch Logs → S3 Export
![Slide 412](images/slide-0412.png)

**🎙️ Theo bài giảng**
- Export S3: dùng API `CreateExportTask`, là batch, có thể mất **tới 12 giờ**, không real-time.
- Muốn real-time thì dùng Logs Subscriptions.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `CreateExportTask` chỉ xuất log của **một khoảng thời gian** đã có sẵn, không phải dòng chảy liên tục. Vì vậy phù hợp lưu trữ lâu dài hoặc phân tích theo lô.
- Bucket S3 đích phải có bucket policy cho phép service CloudWatch Logs ghi vào, và nằm cùng region với log group.

**Ví dụ**
```bash
aws logs create-export-task --log-group-name /app/prod \
  --from 1766534400000 --to 1766620800000 \
  --destination my-log-archive --destination-prefix prod/2026-12-24
```

**Tình huống thi**
Cần đưa log sang S3 **gần real-time**. Đáp án: Subscription filter → **Kinesis Data Firehose** → S3. Sai: `CreateExportTask` (batch, có thể mất đến 12 giờ).

### Slide 413 · CloudWatch Logs Subscriptions
![Slide 413](images/slide-0413.png)

**🎙️ Theo bài giảng**
- **Subscription filter**: stream log event real-time tới Kinesis Data Streams, Kinesis Data Firehose hoặc Lambda; filter chọn event nào được gửi.
- Kinesis Data Streams phù hợp khi cần tích hợp thêm (Firehose, Kinesis Data Analytics, EC2, Lambda).
- Firehose → near real-time vào S3 hoặc OpenSearch. Lambda: tự viết hoặc dùng function managed đẩy realtime vào OpenSearch.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Subscription filter gắn vào log group, có **filter pattern** để chọn event cần gửi. Mỗi log group có số subscription filter giới hạn thấp, nên cần thiết kế gọn.
- Chọn đích theo nhu cầu: Lambda để xử lý ngay; Kinesis Data Streams khi cần nhiều consumer; Firehose khi chỉ cần lưu vào S3/OpenSearch/Splunk, ít vận hành.

**Ví dụ**
```bash
aws logs put-subscription-filter --log-group-name /app/prod \
  --filter-name errors-to-firehose --filter-pattern "ERROR" \
  --destination-arn arn:aws:firehose:ap-northeast-1:111122223333:deliverystream/logs \
  --role-arn arn:aws:iam::111122223333:role/CWLtoFirehose
```

**Tình huống thi**
Cần đẩy log lỗi vào OpenSearch gần real-time, ít quản trị nhất. Đáp án: Subscription filter → **Firehose** → OpenSearch. Sai: export task (không real-time); tự viết app đọc log bằng API (phải vận hành).

**Bẫy**
Subscription filter chỉ gửi log **mới** sau khi tạo, không gửi log cũ.

### Slide 414 · CloudWatch Logs Aggregation – Multi-Account & Multi Region
![Slide 414](images/slide-0414.png)

**🎙️ Theo bài giảng**
- Gom log nhiều account/region: subscription filter ở từng nơi gửi về một Kinesis Data Stream trung tâm, rồi Firehose → S3 (near real-time).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mục tiêu: một chỗ duy nhất để phân tích log toàn tổ chức (security, audit). Mỗi account/region đặt một subscription filter, tất cả trỏ về một Kinesis Data Stream ở account trung tâm.
- Firehose đọc từ stream rồi ghi S3 theo lô gần real-time. Từ S3 dùng Athena để truy vấn chung.

**Ví dụ**
Công ty có 30 account. Mỗi account có subscription filter cho log nhạy cảm. Tất cả chảy vào Kinesis Data Stream ở account `log-archive`, rồi Firehose ghi vào S3 bucket có Object Lock.

**Tình huống thi**
Cần gom log từ nhiều account và region về một bucket S3 gần real-time. Đáp án: **Subscription filter → Kinesis Data Streams (account trung tâm) → Firehose → S3**. Sai: export task từng log group (batch, nhiều việc thủ công).

### Slide 415 · CloudWatch Logs Subscriptions – Cross-Account
![Slide 415](images/slide-0415.png)

**🎙️ Theo bài giảng**
- Account gửi tạo subscription filter, trỏ tới **subscription destination** (đại diện ảo của Kinesis Data Stream ở account nhận).
- Gắn **destination access policy** cho phép account gửi ghi vào destination.
- Ở account nhận, tạo IAM role có quyền `PutRecord` vào Kinesis Data Stream, role này phải assume được bởi account gửi.

**➕ Bổ sung**
**Hiểu sâu hơn**
Quy trình cross-account theo thứ tự:
1. Account nhận: tạo Kinesis Data Stream.
2. Account nhận: tạo IAM role cho CloudWatch Logs có quyền `kinesis:PutRecord` vào stream.
3. Account nhận: tạo **destination** (`put-destination`) trỏ tới stream và role đó.
4. Account nhận: gắn **destination policy** cho phép account gửi (`put-destination-policy`).
5. Account gửi: tạo subscription filter trỏ tới destination.

**Ví dụ (destination policy)**
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {"AWS": "111111111111"},
    "Action": "logs:PutSubscriptionFilter",
    "Resource": "arn:aws:logs:ap-northeast-1:222222222222:destination:CentralDest"
  }]
}
```

**Tình huống thi**
Log từ account A không vào được stream ở account B. Cần kiểm tra: destination access policy ở B đã cho phép A chưa, và IAM role ở B có `PutRecord` chưa. Sai: mở public Kinesis stream (không có chuyện đó).

---

## Bài: [SAA/DVA/SOA] CloudWatch Logs - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Logs → Log management: log group do dịch vụ tạo có tiền tố như `/aws/lambda/...`. Có thể tự tạo log group: đặt tên, retention, storage class (Standard hoặc Infrequent Access), KMS key, deletion protection.
- Ví dụ Lambda `HelloWorld`: mỗi lần invoke ghi log sang log stream; mỗi stream có timestamp và message của từng dòng. Rất tiện debug.
- Tạo **metric filter**: nhập pattern (ví dụ `info`), bấm test pattern để xem số dòng khớp. Cần viết pattern chặt hơn để tránh false positive (ví dụ `init start` cũng khớp từ `start`).
- Khai báo filter name, namespace, metric name, metric value (1 mỗi lần khớp), tùy chọn dimension.
- Metric chỉ có dữ liệu từ lúc tạo filter, không có dữ liệu cũ. Test function vài lần rồi chờ metric xuất hiện.
- Từ metric tạo alarm, ví dụ ">10 lần trong 5 phút".
- Menu Actions: sửa retention, export sang S3, start tailing (xem log real-time), subscription filter (đích: OpenSearch, Kinesis, Firehose, Lambda).
- Logs Insights: viết query bằng Logs Insights QL, chạy ra bảng và biểu đồ theo thời gian; có folder query mẫu (25 event gần nhất, số exception mỗi 5 phút, thống kê latency theo 5 phút).
- Thầy nói chi tiết cú pháp query là để thực hành, không cần cho thi.

---

## Bài: [SAA/DVA/SOA] CloudWatch Logs - Live Tail - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo log group `DemoLogGroup` và log stream `DemoLogStream`.
- Bấm Start tailing: chọn log group (log stream tùy chọn) và filter, rồi chờ event.
- Ở stream, Actions → Create log event "hello world"; ngay lập tức hiện trong Live Tail kèm link tới stream gốc.
- Tiện cho debug khi log chạy nhanh.
- Giá: miễn phí khoảng 1 giờ/ngày. Nhớ đóng session để khỏi bị tính phí.

---

## Bài: [DVA] CloudWatch Logs - Metric Filters

### Slide 416 · CloudWatch Logs Metric Filter
![Slide 416](images/slide-0416.png)

**🎙️ Theo bài giảng**
- Dùng filter expression trên log (tìm một IP, đếm số lần xuất hiện từ `error`...) rồi biến thành metric, dùng để kích hoạt alarm.
- Filter **không áp dụng ngược** (not retroactive): chỉ có dữ liệu cho event xảy ra sau khi tạo filter.
- Tối đa 3 dimension cho mỗi metric filter.
- Luồng ví dụ trên slide: CloudWatch Logs agent trên EC2 → log vào CloudWatch Logs → metric filter → metric → alarm → SNS (ví dụ: đếm 5 lần `error` trong chưa tới 1 phút thì báo).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Metric filter chạy trên log **khi log được ghi vào** log group. Nó biến mỗi dòng khớp pattern thành một giá trị metric (thường là 1 hoặc một số lấy từ log).
- Với log JSON bạn dùng pattern kiểu `{ $.statusCode = 500 }`, và có thể lấy giá trị từ field làm metric value.

**Ví dụ**
```bash
aws logs put-metric-filter --log-group-name /app/prod \
  --filter-name Http500 --filter-pattern '{ $.statusCode = 500 }' \
  --metric-transformations metricName=Http500,metricNamespace=MyApp,metricValue=1,defaultValue=0
```
Sau đó tạo alarm trên `MyApp/Http500`: Sum > 5 trong 1 phút thì gửi SNS.

**Tình huống thi**
Muốn alarm khi log xuất hiện chuỗi `OutOfMemory` quá 3 lần mỗi 5 phút. Đáp án: **metric filter + alarm**. Sai: Logs Insights (không chạy liên tục, không tạo alarm trực tiếp).

**Bẫy**
Log cũ không được tính, chỉ log mới sau khi tạo filter. Alarm sẽ ở `INSUFFICIENT_DATA` nếu không có log khớp và không đặt `defaultValue`.

---

## Bài: [DVA] CloudWatch Logs - Metric Filters Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Dùng log NGINX access của môi trường Beanstalk, tìm mã lỗi `400` (pattern đơn giản `400`). Test pattern: 14 khớp / 50 event mẫu.
- Đặt tên `MetricFilter400Code`, namespace `MetricFilters`, metric `MyDemoFilter`, value 1 khi khớp, default value 0 khi không khớp.
- Ban đầu metric trống vì filter không backfill. Restart app server của Beanstalk và truy cập `/test` để sinh log mới.
- Sau đó thấy namespace `MetricFilters` xuất hiện; giá trị 0 vì chưa có lỗi 400 mới.
- Từ filter bấm tạo alarm: static threshold > 50, gửi tới SNS topic sẵn có, đặt tên `DemoMetricFilterAlarm`. Filter hiển thị đã gắn với alarm này.
- Ví dụ cho thấy nhiều dịch vụ CloudWatch phối hợp: Logs → Metric → Alarm → SNS.

**➕ Bổ sung**
- Mẹo: đặt `default value 0` để metric có dữ liệu liên tục, tránh alarm kẹt ở `INSUFFICIENT_DATA`.
- Pattern đơn giản như `400` có thể khớp nhầm số khác trong dòng log (ví dụ kích thước byte). Dùng pattern chặt hơn cho môi trường thật.

---

## Bài: All Kinds of Logs

### Slide 417 · All kind of Logs (Application Logs, Operating System Logs)
![Slide 417](images/slide-0417.png)

**🎙️ Theo bài giảng**
- Application logs: do code ứng dụng sinh ra (message tùy chỉnh, stack trace...), thường ghi vào file cục bộ.
  - Trên EC2/on-premises: cài CloudWatch Logs hoặc Unified Agent để đẩy vào CloudWatch Logs.
  - Lambda: tích hợp trực tiếp. ECS/Fargate: cấu hình trong task definition. Beanstalk: tự cài agent và cấp IAM role phù hợp.
- Operating system logs: event/system log của Linux hoặc Windows, trên EC2 hay on-premises, cho biết hành vi hệ thống.
  - Ví dụ `/var/log/messages`, `/var/log/auth.log`.
  - Đẩy vào CloudWatch Logs bằng Unified Agent, khai báo các file cần lấy.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Application log mô tả chuyện xảy ra trong code (lỗi, luồng nghiệp vụ). OS log mô tả chuyện xảy ra ở mức hệ điều hành (đăng nhập SSH, lỗi kernel, dịch vụ khởi động).
- Cả hai nằm trong file trên máy, nên nếu instance bị terminate thì mất log. Đẩy sang CloudWatch Logs để giữ lại và tìm kiếm tập trung.

**Ví dụ**
Cấu hình agent đẩy `/var/log/auth.log` (log đăng nhập SSH) vào log group `/ec2/auth`. Sau đó tạo metric filter đếm `Failed password` để phát hiện brute force.

**Tình huống thi**
Auto Scaling terminate instance và log ứng dụng biến mất khi điều tra. Đáp án: cài CloudWatch agent, đẩy log lên CloudWatch Logs (hoặc S3) trước khi instance bị xóa. Sai: lưu log trên instance store (mất khi terminate).

### Slide 418 · All kind of Logs (Access Logs)
![Slide 418](images/slide-0418.png)

**🎙️ Theo bài giảng**
- Liệt kê mọi request vào từng file/tài nguyên của website (ví dụ `httpd access.log`).
- Có trên load balancer, proxy, web server. Khác với application logs.
- AWS cung cấp sẵn một số access log tùy dịch vụ (slide kế tiếp).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Access log trả lời câu hỏi "ai đã gọi gì, lúc nào, kết quả ra sao" ở tầng web/network. Application log thì trả lời "code đã làm gì".
- Access log thường rất lớn, nên hay lưu ở S3 rồi phân tích bằng Athena.

**Ví dụ**
ALB access log có các field như thời gian, client IP, đường dẫn request, `elb_status_code`, thời gian xử lý. Dùng nó để tìm client nào gây nhiều lỗi 5xx.

**Tình huống thi**
Cần biết IP nào gọi nhiều nhất vào website sau ALB. Đáp án: bật **ALB access logs** (S3) và truy vấn bằng Athena. Sai: chỉ dùng application log (không chắc có IP client).

### Slide 419 · AWS Managed Logs
![Slide 419](images/slide-0419.png)

**🎙️ Theo bài giảng**
- Access log của ALB/NLB/CLB → S3.
- CloudTrail (API call trong account) → S3 và/hoặc CloudWatch Logs.
- VPC Flow Logs (IP traffic của network interface) → S3 và CloudWatch Logs.
- Route 53 access logs (query DNS) → **chỉ** CloudWatch Logs. Muốn vào S3: dùng Lambda + CloudWatch Events định kỳ để export, hoặc subscription filter → Firehose → S3.
- S3 access logs (ai truy cập bucket) → một bucket S3 khác.
- CloudFront access logs (chi tiết từng request người dùng) → S3.
- Phân biệt các loại log giúp hiểu đề thi đang hỏi loại log nào.

**➕ Bổ sung**
- Bảng nhớ nhanh đích log: ALB/CloudFront/S3 → S3; Route 53 → CloudWatch Logs; CloudTrail, VPC Flow → cả hai.

**Hiểu sâu hơn**
- Hầu hết log do AWS quản lý phải **bật thủ công** và chỉ định đích. Đích S3 cần bucket policy cho phép dịch vụ ghi vào.
- Cùng lúc phân biệt hai loại: CloudTrail ghi **API call** (ai làm gì với tài nguyên), VPC Flow Logs ghi **traffic mạng**, access log ghi **request vào ứng dụng/bucket**.

**Ví dụ**
Điều tra "ai xóa S3 bucket": xem CloudTrail. "Vì sao EC2 không nhận kết nối": xem VPC Flow Logs (có `REJECT` hay không). "IP nào gọi nhiều nhất vào ALB": xem ALB access logs.

**Tình huống thi**
Cần truy vấn DNS của một hosted zone Route 53 vào S3. Đáp án: query log vào CloudWatch Logs, rồi subscription filter → Firehose → S3. Sai: bật thẳng đích S3 (Route 53 query log không hỗ trợ).

**So sánh**
| Log | Trả lời câu hỏi |
|---|---|
| CloudTrail | Ai gọi API gì |
| VPC Flow Logs | Traffic nào cho phép hay từ chối |
| ALB/CloudFront access log | Request nào đến ứng dụng |
| S3 access log | Ai truy cập object nào |

---

## Bài: [SAA/DVA] CloudWatch Agent & CloudWatch Logs Agent

### Slide 420 · CloudWatch Logs for EC2
![Slide 420](images/slide-0420.png)

**🎙️ Theo bài giảng**
- Mặc định EC2 không gửi log nào lên CloudWatch; phải cài và chạy agent (chương trình nhỏ) đẩy file log bạn chọn.
- EC2 cần IAM role cho phép gửi log lên CloudWatch Logs.
- Có thể cài cùng agent trên server on-premises (VMware...).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Hypervisor của AWS chỉ thấy bên ngoài VM, không đọc được file bên trong. Vì thế log và memory trong OS phải do agent chạy trong instance gửi đi.
- Cần hai thứ: agent đã cài và chạy, và **instance profile** (IAM role) có quyền. Managed policy thường dùng là `CloudWatchAgentServerPolicy`.

**Ví dụ**
Cài và chạy agent bằng Systems Manager, không cần SSH:
```bash
aws ssm send-command --document-name AWS-ConfigureAWSPackage \
  --parameters action=Install,name=AmazonCloudWatchAgent \
  --targets Key=tag:Env,Values=prod
```

**Tình huống thi**
EC2 đã cài agent nhưng log không lên CloudWatch. Nguyên nhân thường gặp: instance profile thiếu quyền, hoặc agent chưa được cấu hình file log nào. Sai: mở port 443 inbound (agent chỉ cần kết nối **ra** tới endpoint).

### Slide 421 · CloudWatch Logs Agent & Unified Agent
![Slide 421](images/slide-0421.png)

**🎙️ Theo bài giảng**
- **CloudWatch Logs Agent**: bản cũ, chỉ gửi log.
- **CloudWatch Unified Agent**: bản mới, gửi cả log lẫn metric cấp hệ thống (RAM, process...) và cấu hình tập trung được qua **SSM Parameter Store** (bản cũ không có).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Unified agent đọc một file cấu hình JSON. Bạn dùng wizard tạo file này rồi lưu ở **SSM Parameter Store**, các instance tải về, nên cấu hình đồng nhất cho cả fleet.
- Agent này thay thế logs agent cũ, và còn gửi được metric của OS.

**Ví dụ**
```bash
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl \
  -a fetch-config -m ec2 -c ssm:AmazonCloudWatch-linux -s
```
Lệnh lấy cấu hình từ Parameter Store tên `AmazonCloudWatch-linux` và khởi động agent.

**Tình huống thi**
Cần metric memory và log từ 500 instance với cấu hình thống nhất, dễ cập nhật. Đáp án: **Unified agent + cấu hình lưu trong SSM Parameter Store**. Sai: logs agent cũ (không có metric RAM, không cấu hình tập trung).

**So sánh**
| | Logs agent (cũ) | Unified agent |
|---|---|---|
| Log | Có | Có |
| Metric RAM/disk/process | Không | Có |
| Cấu hình qua SSM | Không | Có |

### Slide 422 · CloudWatch Unified Agent – Metrics
![Slide 422](images/slide-0422.png)

**🎙️ Theo bài giảng**
- CPU chi tiết (active, guest, idle, system, user, steal), disk (free/used/total), disk IO (writes, reads, bytes, IOPS).
- RAM (free, inactive, used, total, cached), netstat (TCP/UDP connection, packet, bytes), process (total, dead, blocked, idle, running, sleeping), swap (free, used, % used).
- Không cần học thuộc từng metric, chỉ cần nhớ là chi tiết hơn nhiều.
- Metric mặc định của EC2 chỉ có CPU, disk, network ở mức tổng quát, **không có memory, không có swap**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Metric của agent đi vào namespace **`CWAgent`** (mặc định), không phải `AWS/EC2`.
- Chỉ nên bật những metric bạn cần, vì mỗi metric là một custom metric tính phí.

**Ví dụ**
Đoạn cấu hình lấy memory và disk:
```json
{
  "metrics": {
    "metrics_collected": {
      "mem":  {"measurement": ["mem_used_percent"]},
      "disk": {"measurement": ["used_percent"], "resources": ["/"]}
    }
  }
}
```

**Tình huống thi**
Cần alarm khi memory dùng quá 80% trên EC2. Đáp án: unified agent đẩy `mem_used_percent` rồi tạo alarm trên metric này. Sai: alarm trên metric `MemoryUtilization` của `AWS/EC2` (không có).

**Bẫy**
Metric mặc định EC2: CPU, network, disk I/O (của instance store), status check. **Không có** memory và dung lượng disk đã dùng.

---

## Bài: [SAA/DVA/SOA] CloudWatch Alarms - Overview

### Slide 423 · CloudWatch Alarms
![Slide 423](images/slide-0423.png)

**🎙️ Theo bài giảng**
- Alarm kích hoạt thông báo/hành động từ bất kỳ metric; hỗ trợ sampling, percentage, max, min...
- 3 trạng thái: `OK`, `INSUFFICIENT_DATA`, `ALARM`.
- Period: khoảng thời gian đánh giá, ngắn hay dài tùy ý; với high-resolution custom metric có thể là 10 giây, 30 giây hoặc bội số của 60 giây.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Alarm đánh giá metric theo **period**. Bạn có thể cấu hình `Datapoints to alarm` (M trong N) để tránh báo vì một điểm nhiễu: ví dụ 3 trong 5 datapoint vượt ngưỡng mới báo.
- `INSUFFICIENT_DATA` nghĩa là chưa đủ dữ liệu hoặc metric chưa có. Xử lý thiếu dữ liệu bằng `treat missing data` (missing, notBreaching, breaching, ignore).

**Ví dụ**
```bash
aws cloudwatch put-metric-alarm --alarm-name HighCPU \
  --namespace AWS/EC2 --metric-name CPUUtilization \
  --dimensions Name=InstanceId,Value=i-0abc123 \
  --statistic Average --period 300 --evaluation-periods 3 \
  --datapoints-to-alarm 3 --threshold 80 \
  --comparison-operator GreaterThanThreshold \
  --alarm-actions arn:aws:sns:ap-northeast-1:111122223333:ops
```

**Tình huống thi**
Alarm của job batch chạy theo lịch hay ở `INSUFFICIENT_DATA` và gây báo nhầm. Cách xử lý: đặt `treat missing data = notBreaching`. Sai: hạ ngưỡng (không liên quan).

### Slide 424 · CloudWatch Alarm Targets
![Slide 424](images/slide-0424.png)

**🎙️ Theo bài giảng**
- Hành động EC2: stop, terminate, reboot, recover.
- Auto Scaling action (scale out/in).
- Gửi SNS, từ đó nối với Lambda để làm bất cứ việc gì.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Alarm có thể có nhiều action cho từng trạng thái (`ALARM`, `OK`, `INSUFFICIENT_DATA`).
- Ba nhóm action chính: EC2 action, Auto Scaling action, SNS notification. Muốn làm việc tùy ý (đóng ticket, chạy runbook) thì SNS → Lambda, hoặc dùng EventBridge bắt sự kiện đổi trạng thái alarm.

**Ví dụ**
Alarm `CPU > 70%` gắn vào policy scale-out của Auto Scaling group. Alarm `CPU < 30%` gắn vào scale-in. Đây là cách **step/simple scaling** hoạt động.

**Tình huống thi**
Khi alarm chuyển ALARM cần tự chạy runbook trên Systems Manager. Đáp án: alarm → EventBridge rule (bắt `CloudWatch Alarm State Change`) → SSM Automation, hoặc dùng SSM action trực tiếp của alarm. Sai: người trực nhận email rồi tự làm (không tự động).

### Slide 425 · CloudWatch Alarms – Composite Alarms
![Slide 425](images/slide-0425.png)

**🎙️ Theo bài giảng**
- Alarm thường chỉ theo dõi một metric. Composite alarm theo dõi **trạng thái của nhiều alarm khác** bằng điều kiện AND/OR.
- Mục đích: giảm alarm nhiễu (ví dụ chỉ báo khi CPU cao **và** network thấp).
- Ví dụ: Alarm A theo CPU, Alarm B theo IOPS của EC2; composite = A AND B, rồi gửi SNS.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Composite alarm dùng biểu thức như `ALARM(HighCPU) AND ALARM(HighIOPS)`. Chỉ composite alarm có action, các alarm con có thể không có action để tránh báo nhiều lần.
- Tác dụng chính là **giảm nhiễu**: một sự cố ra một thông báo, thay vì mười.

**Ví dụ**
```bash
aws cloudwatch put-composite-alarm --alarm-name AppUnhealthy \
  --alarm-rule 'ALARM("HighCPU") AND ALARM("HighLatency")' \
  --alarm-actions arn:aws:sns:ap-northeast-1:111122223333:ops
```

**Tình huống thi**
Đội ops bị quá nhiều thông báo vì mỗi metric có alarm riêng; chỉ muốn báo khi nhiều điều kiện cùng xảy ra. Đáp án: **composite alarm**. Sai: tăng period của từng alarm (vẫn nhiều alarm riêng).

**Bẫy**
Composite alarm kết hợp **alarm**, không kết hợp metric trực tiếp. Muốn dùng metric math trên nhiều metric thì dùng alarm metric math.

### Slide 426 · EC2 Instance Recovery
![Slide 426](images/slide-0426.png)

**🎙️ Theo bài giảng**
- Có 3 loại status check: instance status (VM EC2), system status (phần cứng bên dưới), attached EBS status (sức khỏe EBS gắn kèm).
- Tạo alarm trên các check này (slide dùng metric `StatusCheckFailed_System`); khi vi phạm thì thực hiện recovery, chuyển instance sang host khác.
- Sau recovery giữ nguyên private/public/Elastic IP, metadata và placement group. Có thể gửi thông báo SNS.

**➕ Bổ sung**
**Hiểu sâu hơn**
- `StatusCheckFailed_System` báo lỗi phần cứng/host bên dưới (mất điện, lỗi mạng của host). Cách sửa là chuyển instance sang host khác, tức **recover**.
- `StatusCheckFailed_Instance` báo lỗi bên trong (OS, cấu hình mạng). Thường xử lý bằng **reboot**.
- Recover chỉ áp dụng cho một số loại instance (EBS-backed, không dùng instance store).

**Ví dụ**
Tạo alarm trên `StatusCheckFailed_System` với action `arn:aws:automate:ap-northeast-1:ec2:recover`. Khi host hỏng, instance tự chuyển host, giữ IP và EBS volume.

**Tình huống thi**
Instance đơn lẻ chạy ứng dụng quan trọng, cần tự phục hồi khi hardware lỗi, giữ nguyên IP. Đáp án: alarm **system status check + EC2 recover action**. Sai: tạo AMI rồi launch instance mới (đổi IP/ID, tốn công); alarm với terminate (mất instance).

**So sánh**
| Check | Lỗi ở đâu | Action thường dùng |
|---|---|---|
| System | Hardware/host AWS | Recover |
| Instance | OS/mạng trong VM | Reboot |

### Slide 427 · CloudWatch Alarm: good to know
![Slide 427](images/slide-0427.png)

**🎙️ Theo bài giảng**
- Có thể tạo alarm trên metric từ metric filter của CloudWatch Logs (ví dụ quá nhiều từ `error` → SNS).
- Test bằng CLI `set-alarm-state` để ép alarm vào trạng thái mong muốn, kiểm tra hành động đi kèm có đúng không.

**➕ Bổ sung**
```bash
aws cloudwatch set-alarm-state --alarm-name "myalarm" \
  --state-value ALARM --state-reason "testing purposes"
```

**Hiểu sâu hơn**
- Alarm đổi trạng thái sẽ phát một event lên EventBridge, nên bạn có thể tự động hóa tiếp (gửi ChatOps, chạy Lambda).
- `set-alarm-state` chỉ đổi trạng thái tạm thời để **test**; lần đánh giá kế tiếp theo dữ liệu thật sẽ ghi đè.

**Tình huống thi**
Cần kiểm tra chuỗi phản ứng (SNS → Lambda → Slack) mà không tạo tải thật. Đáp án: dùng `set-alarm-state` ép alarm sang `ALARM`. Sai: chạy stress test trên production.

---

## Bài: [SAA/DVA/SOA] CloudWatch Alarms - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo EC2 t2.micro, rồi tạo alarm trên `CPUUtilization` của instance đó. Metric mất khoảng 5 phút mới xuất hiện.
- Chọn statistic (average, sum, max...), period 5 phút (vì không bật detailed monitoring, metric 5 phút/lần).
- Condition: static, > 95%, "3 out of 3" datapoints (tức 15 phút liên tục). Cũng có lựa chọn Anomaly detection.
- Action có thể là notification, Auto Scaling, EC2 action hoặc Systems Manager action. Demo chọn EC2 action **terminate** khi alarm.
- Alarm mới ở trạng thái `INSUFFICIENT_DATA`. Thay vì làm CPU cao 15 phút, dùng `aws cloudwatch set-alarm-state` với `--alarm-name`, `--state-value ALARM`, `--state-reason`.
- Kết quả: alarm chuyển OK → In alarm, history ghi action thành công, instance chuyển sang shutting down/terminated.

**➕ Bổ sung**
- Mẹo: EC2 action `terminate` rất mạnh; trong lab chỉ dùng trên instance thử nghiệm.
- Nếu thấy `INSUFFICIENT_DATA` lâu, kiểm tra metric đã có dữ liệu chưa (basic monitoring cần khoảng 5 phút).

---

## Bài: [DVA/SOA] CloudWatch Synthetics

### Slide 428 · CloudWatch Synthetics Canary
![Slide 428](images/slide-0428.png)

**🎙️ Theo bài giảng**
- Synthetics Canary: script cấu hình được, CloudWatch chạy để giám sát API, URL, website, mô phỏng thao tác của khách hàng (xem sản phẩm, add to cart, checkout, nhập thẻ...).
- Script lỗi nghĩa là phát hiện sự cố trước khách hàng. Kiểm tra được availability, latency, lưu load time và chụp screenshot UI.
- Ví dụ kiến trúc: app ở us-east-1, canary lỗi → CloudWatch alarm → Lambda cập nhật Route 53 chuyển sang bản ở us-west-2.
- Script viết bằng Node.js hoặc Python, có headless Google Chrome. Chạy một lần hoặc theo lịch.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Khác với alarm (chờ metric thật từ người dùng), canary là **giám sát chủ động**: chạy script theo lịch kể cả khi không có ai dùng, nên phát hiện lỗi vào lúc 3h sáng ngay cả khi không có traffic.
- Canary chạy trên Lambda (có runtime Synthetics), kết quả lưu ở S3 (screenshot, HAR, log). Mỗi lần chạy phát ra metric (`SuccessPercent`, `Duration`) để tạo alarm.

**Ví dụ**
Canary mỗi 5 phút gọi `https://shop.example.com/checkout` qua các bước đăng nhập → thêm giỏ → thanh toán. Alarm trên `SuccessPercent < 90` gửi SNS cho đội on-call.

**Tình huống thi**
Muốn phát hiện website hỏng **trước khi** khách hàng báo, kể cả giờ ít traffic. Đáp án: **CloudWatch Synthetics canary + alarm**. Sai: alarm trên `RequestCount` của ALB (khi không có traffic thì không biết có hỏng không); health check của ALB (chỉ kiểm tra từng target, không mô phỏng luồng người dùng).

**So sánh**
| | Synthetics | Route 53 health check |
|---|---|---|
| Kiểm tra | Luồng nhiều bước, screenshot | Endpoint đơn giản |
| Dùng cho | Giám sát trải nghiệm | Failover DNS |

### Slide 429 · CloudWatch Synthetics Canary Blueprints
![Slide 429](images/slide-0429.png)

**🎙️ Theo bài giảng**
- **Heartbeat Monitor**: load URL, lưu screenshot và file HTTP archive.
- **API Canary**: test đọc/ghi cơ bản của REST API.
- **Broken Link Checker**: kiểm tra mọi link trong URL.
- **Visual Monitoring**: so screenshot với baseline đã chụp trước.
- **Canary Recorder**: dùng CloudWatch Synthetics Recorder ghi thao tác trên web, tự sinh script.
- **GUI Workflow Builder**: kiểm tra các thao tác giao diện như form đăng nhập.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Blueprint là mẫu script dựng sẵn, giúp tạo canary mà không phải viết từ đầu. Bạn chỉ chọn loại, điền URL và lịch chạy.
- Chọn blueprint theo mục tiêu: kiểm tra trang còn sống (heartbeat), kiểm tra API (API canary), kiểm tra link gãy, so sánh giao diện (visual), hoặc làm theo thao tác đã ghi (recorder, workflow builder).

**Ví dụ**
Trang landing quan trọng: dùng **Heartbeat** mỗi phút. API đặt hàng: dùng **API canary** gọi `POST /orders` rồi `GET /orders/{id}`. Sau mỗi lần release web: **Visual Monitoring** so với baseline để bắt lỗi layout.

**Tình huống thi**
Cần phát hiện link bị hỏng trên website marketing mỗi ngày. Đáp án: canary dùng blueprint **Broken Link Checker**. Sai: viết Lambda tự crawl (tốn công, không cần thiết).

---

## Bài: [SAA/DVA/SOA] Amazon Athena - Overview

### Slide 430 · Amazon Athena
![Slide 430](images/slide-0430.png)

**🎙️ Theo bài giảng**
- Dịch vụ query serverless cho dữ liệu trong S3 bằng SQL chuẩn; nền tảng là engine Presto. Không cần di chuyển dữ liệu.
- Hỗ trợ CSV, JSON, ORC, Avro, Parquet...
- Giá: cố định theo mỗi TB dữ liệu được scan (slide ghi $5.00/TB). Không cần provision database.
- Thường dùng với Amazon QuickSight để làm report/dashboard.
- Use case: ad hoc query, BI, analytics, report, phân tích log AWS (VPC Flow Logs, ELB logs, CloudTrail, Cost and Usage Reports...).
- Mẹo thi: cần phân tích dữ liệu S3 bằng SQL serverless thì nghĩ tới Athena.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Athena đọc file trực tiếp từ S3 bằng schema bạn định nghĩa (table), nên dữ liệu không cần nạp vào database. Metadata của table nằm trong **AWS Glue Data Catalog**.
- Không có server để quản lý, trả tiền theo dung lượng quét mỗi query.
- Kết quả query được ghi vào một bucket S3 bạn chọn.

**Ví dụ**
Bật ALB access logs vào S3, tạo table Athena, rồi hỏi: IP nào gây nhiều lỗi 5xx nhất:
```sql
SELECT client_ip, count(*) AS errors
FROM alb_logs
WHERE elb_status_code >= 500
GROUP BY client_ip ORDER BY errors DESC LIMIT 10;
```

**Tình huống thi**
Cần phân tích CloudTrail/VPC Flow Logs/ALB logs đang nằm ở S3 bằng SQL, không muốn quản lý server. Đáp án: **Athena**. Sai: dựng Redshift hoặc cluster EMR (phải provision và tốn kém hơn cho nhu cầu ad hoc); Logs Insights (chỉ cho log trong CloudWatch Logs).

**So sánh**
| Cần | Chọn |
|---|---|
| SQL trên file S3, ad hoc | Athena |
| Truy vấn log trong CloudWatch Logs | Logs Insights |
| Kho dữ liệu lớn, truy vấn thường xuyên | Redshift |

### Slide 431 · Amazon Athena – Performance Improvement
![Slide 431](images/slide-0431.png)

**🎙️ Theo bài giảng**
- Vì trả tiền theo lượng dữ liệu scan, cần scan ít hơn (có trong đề thi).
- Dùng định dạng cột (columnar): **Parquet** hoặc **ORC**, chỉ đọc cột cần thiết. Chuyển đổi bằng ETL job (ví dụ Glue: CSV → Parquet).
- Nén dữ liệu để đọc ít hơn.
- **Partition** dataset theo cột hay query: cấu trúc path S3 kiểu `year=1991/month=1/day=1`, query lọc theo partition chỉ đọc đúng thư mục.
- Dùng file lớn (từ khoảng 128 MB trở lên), tránh nhiều file nhỏ gây overhead.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Athena tính tiền theo dung lượng quét, nên mọi tối ưu đều xoay quanh việc **đọc ít dữ liệu hơn**.
- Định dạng cột: query `SELECT col1` chỉ đọc cột `col1`. Với CSV phải đọc cả dòng.
- Partition: Athena bỏ qua cả thư mục không khớp điều kiện `WHERE`. Cần khai báo partition trong table (hoặc dùng partition projection).

**Ví dụ**
Log 10 TB dạng CSV, mỗi query quét hết 10 TB. Chuyển sang Parquet nén và partition theo ngày, query một ngày chỉ quét vài GB. Chi phí giảm hàng chục lần.

**Tình huống thi**
Chi phí Athena quá cao và query chậm. Đáp án: chuyển dữ liệu sang **Parquet/ORC, nén, partition** (dùng Glue ETL). Sai: tăng cấu hình server Athena (không có server để tăng); đổi sang CSV (tệ hơn).

**Bẫy**
Nhiều file nhỏ làm chậm hơn vì overhead mở file. Gộp thành file lớn hơn.

### Slide 432 · Amazon Athena – Federated Query
![Slide 432](images/slide-0432.png)

**🎙️ Theo bài giảng**
- Query dữ liệu ngoài S3 (quan hệ, phi quan hệ, nguồn tùy chỉnh, trên AWS hoặc on-premises) qua **data source connector**.
- Connector là một Lambda function, mỗi nguồn một function.
- Nguồn ví dụ: CloudWatch Logs, DynamoDB, RDS, ElastiCache, DocumentDB, Redshift, Aurora, SQL Server, MySQL, HBase trên EMR, DB on-premises. Có thể join giữa các nguồn.
- Kết quả có thể lưu vào S3 để phân tích sau.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Federated query cho phép một câu SQL **JOIN** dữ liệu S3 với dữ liệu ở DynamoDB, RDS, v.v., mà không cần ETL copy dữ liệu trước.
- Connector là Lambda do bạn triển khai (thường từ Serverless Application Repository). Athena gọi Lambda, Lambda đọc nguồn và trả kết quả.

**Ví dụ**
Join log truy cập trong S3 với bảng khách hàng trong RDS:
```sql
SELECT l.user_id, c.plan, count(*) AS hits
FROM s3_logs l JOIN "lambda:rds_connector".public.customers c
ON l.user_id = c.id GROUP BY l.user_id, c.plan;
```

**Tình huống thi**
Cần join dữ liệu S3 với DynamoDB trong một truy vấn SQL, không muốn xây pipeline ETL. Đáp án: **Athena federated query** với data source connector (Lambda). Sai: Glue job copy định kỳ (nhiều thành phần hơn, dữ liệu không mới nhất).

---

## Bài: [SAA/DVA/SOA] Amazon Athena - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Trước khi query, đặt **query result location** là một bucket S3 (tạo bucket mới, chọn trong Settings của query editor).
- Tạo database (ví dụ `s3_access_logs_db`) rồi tạo table mô tả S3 access logs. Câu `CREATE TABLE` lấy từ tài liệu S3/Athena, chỉ cần sửa `LOCATION` thành bucket (và prefix nếu có). Gotcha: `LOCATION` phải có **dấu `/` ở cuối**.
- "Preview table" chạy truy vấn 10 dòng, hiển thị các cột như bucket owner, request datetime, IP, requester, request ID.
- Query nâng cao: đếm request theo HTTP status và operation (scan khoảng 30 MB). Kết quả lộ ra 142 lỗi 404 (không mong đợi) và nhiều lỗi 403 (truy cập không được phép), đáng để điều tra.
- Kết luận: tạo database, tạo table, rồi dùng SQL; không cần server nào.

**➕ Bổ sung**
- Mẹo: luôn đặt query result location trước, nếu không Athena báo lỗi khi chạy query.
- Dùng `LIMIT` hoặc điều kiện partition khi thử nghiệm để giảm dung lượng quét và chi phí.

