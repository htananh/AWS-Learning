# Chương 5 – Domain 3: Resilient Cloud Solutions (Giải pháp đám mây có khả năng chịu lỗi)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: [DVA] Lambda - Versions and Aliases](#bài-dva-lambda---versions-and-aliases) (slide 242–244)
- [Bài: [DVA] Lambda - Versions and Aliases Hands On](#bài-dva-lambda---versions-and-aliases-hands-on) (không có slide)
- [Bài: [DVA] Lambda - Environment Variables](#bài-dva-lambda---environment-variables) (slide 245–245)
- [Bài: [DVA] Lambda - Environment Variables Hands On](#bài-dva-lambda---environment-variables-hands-on) (không có slide)
- [Bài: [SAA/DVA/SOA] Lambda - Concurrency](#bài-saadvasoa-lambda---concurrency) (slide 246–250)
- [Bài: [SAA/DVA/SOA] Lambda - Concurrency Hands On](#bài-saadvasoa-lambda---concurrency-hands-on) (không có slide)
- [Bài: [DVA] Lambda - File Systems Mounting](#bài-dva-lambda---file-systems-mounting) (slide 251–252)
- [Bài: Lambda - Cross-Account File Systems Mounting](#bài-lambda---cross-account-file-systems-mounting) (slide 253–253)
- [Bài: [SAA/DVA] API Gateway - Overview](#bài-saadva-api-gateway---overview) (slide 254–259)
- [Bài: [SAA/DVA] API Gateway - Hands On](#bài-saadva-api-gateway---hands-on) (không có slide)
- [Bài: [DVA] API Gateway - Stages and Deployment](#bài-dva-api-gateway---stages-and-deployment) (slide 260–263)
- [Bài: [DVA] API Gateway - Stages and Deployment Hands On](#bài-dva-api-gateway---stages-and-deployment-hands-on) (không có slide)
- [Bài: [DVA] API Gateway - Open API](#bài-dva-api-gateway---open-api) (slide 265–267)
- [Bài: [DVA] API Gateway - Open API Hands On](#bài-dva-api-gateway---open-api-hands-on) (không có slide)
- [Bài: [DVA] API Gateway - Caching](#bài-dva-api-gateway---caching) (slide 268–269)
- [Bài: [DVA] API Gateway - Canary Deployments](#bài-dva-api-gateway---canary-deployments) (slide 264–264)
- [Bài: [DVA] API Gateway - Canary Deployments Hands On](#bài-dva-api-gateway---canary-deployments-hands-on) (không có slide)
- [Bài: [DVA] API Gateway - Monitoring, Logging and Tracing](#bài-dva-api-gateway---monitoring-logging-and-tracing) (slide 270–273)
- [Bài: [SAA/DVA] Amazon ECS - Overview](#bài-saadva-amazon-ecs---overview) (slide 274–279)
- [Bài: [SAA/DVA] Amazon ECS - Auto Scaling](#bài-saadva-amazon-ecs---auto-scaling) (slide 280–282)
- [Bài: [SAA/DVA] Amazon ECS - Solutions Architectures](#bài-saadva-amazon-ecs---solutions-architectures) (slide 283–286)
- [Bài: Amazon ECS - Logging](#bài-amazon-ecs---logging) (slide 287–288)
- [Bài: [SAA/DVA] Amazon ECR - Overview](#bài-saadva-amazon-ecr---overview) (slide 289–289)
- [Bài: Amazon ECR - Extras](#bài-amazon-ecr---extras) (slide 290–291)
- [Bài: [SAA/DVA] Amazon EKS - Overview](#bài-saadva-amazon-eks---overview) (slide 292–295)
- [Bài: Amazon EKS - Logging](#bài-amazon-eks---logging) (slide 296–297)
- [Bài: [SAA/DVA] Amazon Kinesis Data Streams](#bài-saadva-amazon-kinesis-data-streams) (slide 298–300)
- [Bài: [SAA/DVA] Amazon Kinesis Data Streams - Hands On](#bài-saadva-amazon-kinesis-data-streams---hands-on) (không có slide)
- [Bài: [SAA/DVA] Amazon Data Firehose](#bài-saadva-amazon-data-firehose) (slide 301–303)
- [Bài: [SAA/DVA] Amazon Data Firehose - Hands On](#bài-saadva-amazon-data-firehose---hands-on) (không có slide)
- [Bài: [SAA/DVA] Amazon Managed Service for Apache Flink](#bài-saadva-amazon-managed-service-for-apache-flink) (slide 304–304)
- [Bài: [SAA] Amazon Managed Service for Apache Flink - Hands On](#bài-saa-amazon-managed-service-for-apache-flink---hands-on) (không có slide)
- [Bài: [SAA/DVA/SOA] Route 53 - Overview (slide 305–309)](#bài-saadvasoa-route-53---overview-slide-305309) (slide 305–309)
- [Bài: [SAA/DVA/SOA] Route 53 - Routing Policy - Weighted (slide 310)](#bài-saadvasoa-route-53---routing-policy---weighted-slide-310) (slide 310–310)
- [Bài: [SAA/DVA/SOA] Route 53 - Routing Policy - Latency (slide 311)](#bài-saadvasoa-route-53---routing-policy---latency-slide-311) (slide 311–311)
- [Bài: [SAA/DVA/SOA] Route 53 - Routing Policy - Failover (slide 312)](#bài-saadvasoa-route-53---routing-policy---failover-slide-312) (slide 312–312)
- [Bài: [SAA/DVA/SOA] RDS Read Replicas vs. Multi-AZ (slide 313–317)](#bài-saadvasoa-rds-read-replicas-vs-multi-az-slide-313317) (slide 313–317)
- [Bài: Amazon Aurora - Extras (slide 318–321)](#bài-amazon-aurora---extras-slide-318321) (slide 318–321)
- [Bài: [SAA/DVA/SOA] ElastiCache - Overview (slide 322–325)](#bài-saadvasoa-elasticache---overview-slide-322325) (slide 322–325)
- [Bài: [SAA/DVA/SOA] ElastiCache - Hands On (không có slide)](#bài-saadvasoa-elasticache---hands-on-không-có-slide) (không có slide)
- [Bài: [SOA] ElastiCache - Redis Cluster Modes (slide 326–330)](#bài-soa-elasticache---redis-cluster-modes-slide-326330) (slide 326–330)
- [Bài: [SAA] DynamoDB - Overview (slide 331–334)](#bài-saa-dynamodb---overview-slide-331334) (slide 331–334)
- [Bài: [SAA] DynamoDB - Hands On (không có slide)](#bài-saa-dynamodb---hands-on-không-có-slide) (không có slide)
- [Bài: [SAA] DynamoDB - Advanced Features (slide 335–342)](#bài-saa-dynamodb---advanced-features-slide-335342) (slide 335–342)
- [Bài: [SAA] AWS DMS - Overview (slide 343–347)](#bài-saa-aws-dms---overview-slide-343347) (slide 343–347)
- [Bài: [SAA] AWS DMS - Hands On (không có slide)](#bài-saa-aws-dms---hands-on-không-có-slide) (không có slide)
- [Bài: AWS DMS - Monitoring (slide 348–350)](#bài-aws-dms---monitoring-slide-348350) (slide 348–350)
- [Bài: [SAA/DVA/SOA] Amazon S3 - Replication (slide 351)](#bài-saadvasoa-amazon-s3---replication-slide-351) (slide 351–351)
- [Bài: [SAA/DVA/SOA] Amazon S3 - Replication Hands On (slide 352)](#bài-saadvasoa-amazon-s3---replication-hands-on-slide-352) (slide 352–352)
- [Bài: AWS Storage Gateway - Overview (slide 353–355)](#bài-aws-storage-gateway---overview-slide-353355) (slide 353–355)
- [Bài: AWS Storage Gateway - File Gateway Cache Refresh (slide 356–357)](#bài-aws-storage-gateway---file-gateway-cache-refresh-slide-356357) (slide 356–357)
- [Bài: [SAA/DVA/SOA] Auto Scaling Groups - Scaling Policies (slide 358–361)](#bài-saadvasoa-auto-scaling-groups---scaling-policies-slide-358361) (slide 358–361)
- [Bài: [SAA/DVA/SOA] Auto Scaling Groups - Scaling Policies Hands On (không có slide)](#bài-saadvasoa-auto-scaling-groups---scaling-policies-hands-on-không-có-slide) (không có slide)
- [Bài: Auto Scaling Groups - Lifecycle Hooks (slide 362–363)](#bài-auto-scaling-groups---lifecycle-hooks-slide-362363) (slide 362–363)
- [Bài: Auto Scaling Groups - Event Notifications (slide 364–365)](#bài-auto-scaling-groups---event-notifications-slide-364365) (slide 364–365)
- [Bài: Auto Scaling Groups - Termination Policies (slide 366–367)](#bài-auto-scaling-groups---termination-policies-slide-366367) (slide 366–367)
- [Bài: Auto Scaling Groups - Warm Pools (slide 368–374)](#bài-auto-scaling-groups---warm-pools-slide-368374) (slide 368–374)
- [Bài: Application Auto Scaling - Overview (slide 375–377)](#bài-application-auto-scaling---overview-slide-375377) (slide 375–377)
- [Bài: [SOA] Elastic Load Balancer - ALB Rules Deep Dive (slide 378–379)](#bài-soa-elastic-load-balancer---alb-rules-deep-dive-slide-378379) (slide 378–379)
- [Bài: Elastic Load Balancer - Extras (slide 380–381)](#bài-elastic-load-balancer---extras-slide-380381) (slide 380–381)
- [Bài: [SAA/SOA] NAT Gateway (slide 382–385)](#bài-saasoa-nat-gateway-slide-382385) (slide 382–385)
- [Bài: Multi-AZ Architectures (slide 386–387)](#bài-multi-az-architectures-slide-386387) (slide 386–387)
- [Bài: Blue-Green Architectures (slide 388–389)](#bài-blue-green-architectures-slide-388389) (slide 388–389)
- [Bài: Multi-Region Architectures (slide 390–393)](#bài-multi-region-architectures-slide-390393) (slide 390–393)
- [Bài: [SAA] Disaster Recovery in AWS (slide 394–402)](#bài-saa-disaster-recovery-in-aws-slide-394402) (slide 394–402)

---
## Bài: [DVA] Lambda - Versions and Aliases

### Slide 242 · Domain 3 – Resilient Cloud Solutions
![Slide 242](images/slide-0242.png)

Slide mở đầu Domain 3.

### Slide 243 · AWS Lambda Versions
![Slide 243](images/slide-0243.png)

**🎙️ Theo bài giảng**
- Từ đầu tới giờ ta làm việc trên `$LATEST`: bản này **mutable**, sửa code thoải mái.
- Khi hài lòng với code, bấm **Publish** để tạo version mới (V1, V2, ...). Số version chỉ tăng.
- Version đã publish là **immutable**: không đổi được code, environment variables hay bất kỳ cấu hình nào.
- Mỗi version có **ARN riêng**; version = code + configuration đóng băng. `$LATEST` vẫn truy cập được song song.

**➕ Bổ sung**
- ARN version có dạng `arn:aws:lambda:region:acct:function:name:1`; ARN không hậu tố trỏ tới `$LATEST`.

**Hiểu sâu hơn**
- Vấn đề: nếu mọi người gọi thẳng `$LATEST` thì mỗi lần dev sửa code, production đổi theo ngay, rất rủi ro. Version giống một "bức ảnh chụp" tại thời điểm publish: code + runtime + memory + timeout + environment variables đều bị khóa.
- Muốn thay đổi thì sửa `$LATEST`, rồi publish thành version mới. Số version không bao giờ được dùng lại, kể cả khi bạn xóa version cũ.
- Khi gọi không chỉ định gì, Lambda chạy `$LATEST`. Muốn chạy bản cố định, thêm số version vào ARN (qualified ARN).

**Ví dụ**
- Team publish V1 vào thứ Hai. Thứ Ba dev sửa bug trên `$LATEST` và publish V2. Nếu V2 lỗi, các client đang gọi `...:function:orders:1` không hề bị ảnh hưởng.

```bash
aws lambda publish-version --function-name orders --description "fix tax bug"
aws lambda invoke --function-name orders:1 out.json
```

**Tình huống thi**
- Một function đang chạy production cần "đóng băng" code và environment variables để audit, trong khi dev vẫn tiếp tục sửa. Chọn gì?
- Đáp án: **publish một version**. Sao chép function hoặc dùng `$LATEST` đều không đảm bảo bất biến. Tag/layer cũng không đóng băng cấu hình.

**Bẫy thường gặp**
| Điều dễ nhầm | Sự thật |
|---|---|
| Sửa environment variable của V1 | Không được, version immutable |
| `$LATEST` immutable | Sai, đây là bản duy nhất sửa được |
| Xóa V2 rồi publish lại sẽ có số 2 | Sai, số version luôn tăng |

### Slide 244 · AWS Lambda Aliases
![Slide 244](images/slide-0244.png)

**🎙️ Theo bài giảng**
- Muốn cho người dùng endpoint ổn định thì dùng **Alias**: con trỏ tới một Lambda version. Alias **mutable**, đó là lý do dùng nó.
- Ví dụ: `DEV` → `$LATEST` (sửa code là thấy ngay), `TEST` → V2, `PROD` → V1 (bản đã ổn định).
- Alias hỗ trợ **canary / weighted deployment**: PROD chia 95% V1, 5% V2, thử V2 trên PROD trước khi chuyển 100%.
- Trigger và destination trỏ vào alias nên cấu hình ổn định, backend đổi version tùy ý. Alias có **ARN riêng**.
- Bẫy thi: alias **không** trỏ được tới alias khác, chỉ trỏ tới version.

**➕ Bổ sung**
- Weighted alias chia được giữa 2 version; `$LATEST` không dùng làm đích có weight.
- CodeDeploy có thể shift traffic tự động (Canary/Linear) theo alias.

**Hiểu sâu hơn**
- Version là bất biến nên ARN của nó cũng cố định. Nếu S3 trigger hoặc API Gateway trỏ vào `...:1`, mỗi lần có bản mới bạn phải sửa cấu hình ở mọi nơi. Alias là tầng trung gian: nguồn gọi trỏ vào alias `PROD`, còn bạn chỉ đổi alias trỏ sang version khác.
- Rollback cũng nhanh: trỏ alias về version cũ, không cần deploy lại code.
- Weighted alias: alias `PROD` có version chính và một "additional version" kèm trọng số. Hai version phải thuộc cùng function.

**Ví dụ**
```bash
aws lambda create-alias --function-name orders --name PROD \
  --function-version 1
# Thử V2 với 5% traffic
aws lambda update-alias --function-name orders --name PROD \
  --function-version 1 \
  --routing-config AdditionalVersionWeights={"2"=0.05}
# Hài lòng: chuyển hẳn sang V2, xóa weight
aws lambda update-alias --function-name orders --name PROD \
  --function-version 2 --routing-config AdditionalVersionWeights={}
```

**Tình huống thi**
- Cần thử bản mới của Lambda với 10% người dùng production và rollback tức thì nếu lỗi, không đổi cấu hình trigger. Chọn gì?
- Đáp án: **alias với weighted routing** giữa hai version. Tạo function mới rồi chia traffic ở Route 53 cũng chạy được nhưng phức tạp hơn và phải đổi trigger; `$LATEST` không có weight.

**Bẫy thường gặp / So sánh**
| | Version | Alias |
|---|---|---|
| Mutable | Không | Có (đổi được đích) |
| Trỏ tới | Code + config cố định | 1 version (hoặc 2 khi weighted) |
| Trỏ tới alias khác | n/a | Không |
| Dùng cho | Đóng băng bản phát hành | Endpoint ổn định, canary, rollback |

## Bài: [DVA] Lambda - Versions and Aliases Hands On

### Các bước demo chính
- Tạo function `lambda-version-demo` (Python), code trả về "this is version one". Deploy, test.
- **Actions → Publish new version** tạo V1. Ở trang version code chỉ đọc (chỉ sửa được ở `$LATEST`), nhưng vẫn test được.
- Sửa thành "version two", deploy, publish thành V2. Tab **Versions** liệt kê V1, V2.
- Tạo 3 alias: `dev` → `$LATEST`, `test` → V2, `prod` → V1; test từng alias cho ra kết quả tương ứng.
- Sửa alias `prod` thành **weighted alias** V1/V2 50:50 (thầy chọn 50:50 để dễ thấy; thực tế thường 90/10). Test nhiều lần thấy luân phiên V1/V2.
- Khi tin tưởng V2: bỏ weight, trỏ 100% sang V2. Đó là cách nâng cấp PROD mà client không đổi gì.

**➕ Bổ sung**
- Nhớ deploy trước khi publish: publish chỉ lấy code đã deploy ở `$LATEST`.
- Với weighted alias, chia theo xác suất từng request nên vài lần test đầu có thể ra cùng một version; hãy test nhiều lần.
- Trong môi trường thật, đừng xóa version cũ ngay sau khi chuyển 100%; giữ lại để rollback.

## Bài: [DVA] Lambda - Environment Variables

### Slide 245 · Lambda Environment Variables
![Slide 245](images/slide-0245.png)

**🎙️ Theo bài giảng**
- Cặp key-value dạng string, giúp đổi hành vi function mà không sửa code.
- Code đọc được các biến này; Lambda cũng tự thêm các biến hệ thống.
- Có thể **mã hóa bằng KMS** để lưu bí mật: dùng key do Lambda service quản lý hoặc customer-managed key của bạn.

**➕ Bổ sung**
- Biến môi trường là một phần configuration nên bị đóng băng theo từng version; tổng kích thước tối đa 4 KB.

**Hiểu sâu hơn**
- Tách cấu hình khỏi code: cùng một package chạy ở dev/prod, chỉ khác giá trị biến (tên bảng DynamoDB, URL, log level). Code đọc bằng `os.environ` (Python) hoặc `process.env` (Node.js).
- Lambda mã hóa biến lúc lưu (at rest) mặc định bằng key do AWS quản lý. Nếu chọn customer-managed key, function role cần quyền `kms:Decrypt`.
- Lambda còn có tùy chọn **encryption helpers**: mã hóa biến ở phía client trước khi deploy, để giá trị không hiện dạng plaintext trên console. Khi đó code phải tự gọi KMS để giải mã.
- Biến hệ thống có sẵn, ví dụ `AWS_REGION`, `AWS_LAMBDA_FUNCTION_NAME`, `AWS_LAMBDA_FUNCTION_VERSION`.

**Ví dụ**
```bash
aws lambda update-function-configuration --function-name orders \
  --environment "Variables={TABLE_NAME=orders-prod,LOG_LEVEL=INFO}"
```
```python
import os
TABLE = os.environ["TABLE_NAME"]   # đọc ngoài handler, chỉ chạy lúc init
```

**Tình huống thi**
- Function cần mật khẩu DB. Yêu cầu: không hard-code, giá trị phải xoay vòng (rotate) tự động. Chọn gì?
- Đáp án: **Secrets Manager** (có rotation), function lấy secret lúc chạy. Environment variable mã hóa KMS vẫn là plaintext trong runtime và không tự xoay vòng; sửa biến còn tạo ra thay đổi cấu hình.

**Bẫy thường gặp / So sánh**
| | Environment variables | Parameter Store | Secrets Manager |
|---|---|---|---|
| Đổi giá trị | Cập nhật config function | Không cần deploy lại | Không cần deploy lại |
| Rotation tự động | Không | Không | Có |
| Dùng cho | Cấu hình đơn giản | Config/secret nhẹ | Bí mật cần rotate (DB password) |

## Bài: [DVA] Lambda - Environment Variables Hands On

### Các bước demo chính
- Tạo `lambda-config-demo`; code `import os` rồi `return os.getenv("ENVIRONMENT_NAME")`. Deploy.
- Configuration → Environment variables → thêm `ENVIRONMENT_NAME = dev`; test trả `dev`.
- Đổi thành `prod` mà không động vào code, test lại trả `prod`.
- Phần mã hóa biến để dành cho chương security.

**➕ Bổ sung**
- Dùng `os.getenv` trả `None` nếu thiếu biến, còn `os.environ["X"]` báo lỗi ngay; chọn cái sau khi biến là bắt buộc.
- Đổi biến trên `$LATEST` không ảnh hưởng các version đã publish.

## Bài: [SAA/DVA/SOA] Lambda - Concurrency

### Slide 246 · Lambda Concurrency and Throttling
![Slide 246](images/slide-0246.png)

**🎙️ Theo bài giảng**
- Gọi càng nhiều thì càng nhiều lần thực thi đồng thời; có thể lên tới ~1000 concurrent executions mỗi account.
- Nên giới hạn concurrency từng function bằng **reserved concurrency** (mức function), ví dụ 50.
- Vượt giới hạn thì bị **throttle**: synchronous trả **ThrottleError 429**; asynchronous tự retry rồi đẩy vào **DLQ**.
- Cần hơn 1000 thì mở support ticket xin tăng limit.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Concurrency = số request đang được xử lý cùng lúc. Mỗi lần thực thi đồng thời cần một execution environment riêng. Công thức gần đúng: concurrency ≈ số request/giây × thời gian chạy (giây).
- Giới hạn mặc định tính theo **account và theo region**, dùng chung cho mọi function. Reserved concurrency của một function vừa là **đảm bảo** (phần đó chỉ function này dùng) vừa là **mức trần** (không vượt được).
- Throttle xảy ra khi hết slot: gọi đồng bộ báo lỗi 429 ngay cho caller; gọi bất đồng bộ thì Lambda tự đưa event vào hàng đợi và thử lại.

**Ví dụ**
- Function chạy 2 giây, nhận 100 request/giây → cần khoảng 200 concurrent executions. Nếu reserved = 50, khoảng 150 request/giây bị throttle.
```bash
aws lambda put-function-concurrency --function-name orders \
  --reserved-concurrent-executions 50
```

**Tình huống thi**
- Một function batch thỉnh thoảng làm các function API khác bị 429. Làm sao bảo vệ các function API?
- Đáp án: đặt **reserved concurrency cho function batch** để nó không chiếm hết pool. Xin tăng limit chỉ che vấn đề; thêm memory không làm giảm concurrency; DLQ chỉ xử lý event lỗi, không ngăn throttle.

**Bẫy thường gặp**
- 429 với sync invocation: caller phải tự retry. Với async: Lambda retry giúp.
- Reserved concurrency **không tốn thêm tiền**; provisioned concurrency thì có phí.
- Phần pool còn lại của account luôn phải có tối thiểu một lượng unreserved, nên không reserve hết toàn bộ được.

### Slide 247 · Lambda Concurrency Issue
![Slide 247](images/slide-0247.png)

**🎙️ Theo bài giảng**
- Ví dụ: ALB → Lambda (app 1), API Gateway → Lambda (app 2), SDK/CLI → Lambda (app 3). Tải thấp thì ổn.
- Khuyến mãi lớn: app 1 hút hết 1000 concurrent executions, nên app 2 và app 3 **bị throttle**.
- Cần nhớ: giới hạn concurrency áp cho **toàn account**; một function vượt limit có thể làm các function khác bị throttle.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Đây là hiệu ứng "noisy neighbor": các function chia chung một bể concurrency. Function nào tăng đột biến sẽ lấy hết slot, function còn lại không còn chỗ dù traffic của chúng bình thường.
- Cách xử lý: đặt reserved concurrency cho function quan trọng (đảm bảo luôn có slot) và/hoặc đặt trần cho function dễ bùng nổ. Hai app còn lại vẫn cần slot dù app 1 bị giới hạn.

**Ví dụ**
- Account có 1000 slot. Đặt reserved 300 cho `checkout-api`, 100 cho `report-batch`. Còn 600 là unreserved chung. Dù `report-batch` bùng nổ, nó chỉ dùng tối đa 100 và `checkout-api` luôn còn 300 slot riêng.

**Tình huống thi**
- Thương mại điện tử: đợt sale làm Lambda của trang tìm kiếm chiếm hết concurrency, thanh toán bị 429. Cách ít thay đổi nhất?
- Đáp án: **reserved concurrency cho function thanh toán** (và/hoặc trần cho function tìm kiếm). Chuyển region hay thêm account tốn công; provisioned concurrency giảm cold start chứ không đảm bảo chống throttle do hết pool.

**Bẫy thường gặp**
| Hiểu nhầm | Thực tế |
|---|---|
| Mỗi function có 1000 riêng | 1000 là của cả account trong 1 region |
| Reserved làm tăng tổng limit | Không, chỉ chia lại pool |

### Slide 248 · Concurrency and Asynchronous Invocations
![Slide 248](images/slide-0248.png)

**🎙️ Theo bài giảng**
- Ví dụ S3 event notification: upload nhiều file cùng lúc, thiếu concurrency thì request bị throttle.
- Với lỗi throttling (429) và system error (5xx), Lambda trả event về **event queue nội bộ** và thử lại tối đa **6 giờ**.
- Khoảng cách retry tăng theo **exponential backoff**, từ 1 giây tới tối đa 5 phút.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Với asynchronous invocation (S3, SNS, EventBridge), Lambda nhận event, đặt vào hàng đợi nội bộ rồi mới chạy. Nhờ đó nếu hết concurrency, event không mất ngay mà chờ trong hàng đợi.
- Hai loại lỗi có cách retry khác nhau: lỗi do **throttle/system** thì Lambda retry tới 6 giờ; lỗi do **code của function** (exception) thì mặc định retry thêm **2 lần**.
- Có thể chỉnh trong asynchronous invocation config: **Maximum age of event** (tối đa 6 giờ) và **Retry attempts** (0-2). Event hết hạn hoặc hết lượt retry thì bị bỏ, hoặc gửi vào **DLQ / on-failure destination**.

**Ví dụ**
```bash
aws lambda put-function-event-invoke-config --function-name thumbnailer \
  --maximum-retry-attempts 1 --maximum-event-age-in-seconds 3600 \
  --destination-config '{"OnFailure":{"Destination":"arn:aws:sqs:ap-northeast-1:111122223333:failed-events"}}'
```

**Tình huống thi**
- Người dùng upload 5000 ảnh lên S3 cùng lúc, Lambda tạo thumbnail bị throttle. Làm sao không mất ảnh nào mà ít sửa nhất?
- Đáp án: giữ asynchronous invocation, Lambda tự retry tới 6 giờ; thêm **DLQ hoặc on-failure destination** (SQS/SNS) cho event còn lại. Không cần chuyển sang synchronous, vì sync sẽ trả 429 và không có hàng đợi.

**Bẫy thường gặp**
| | Synchronous | Asynchronous |
|---|---|---|
| Throttle (429) | Trả lỗi cho caller, caller retry | Lambda retry tới 6 giờ |
| Lỗi code | Trả lỗi cho caller | Retry 2 lần (mặc định) |
| Event thất bại | Caller xử lý | DLQ / destination |

### Slide 249 · Cold Starts & Provisioned Concurrency
![Slide 249](images/slide-0249.png)

**🎙️ Theo bài giảng**
- **Cold start**: instance mới phải load code và chạy phần code ngoài handler (init). Init nặng (nhiều dependency, kết nối DB, SDK client) thì request đầu chậm, ảnh hưởng người dùng.
- **Provisioned concurrency**: cấp phát concurrency trước khi có invocation, nên không còn cold start, latency thấp.
- Quản lý bằng **Application Auto Scaling** (theo lịch hoặc target utilization).
- Lambda trong VPC trước kia cold start rất lâu; AWS đã cải tiến cuối 2019 nên tác động giờ rất nhỏ.

**➕ Bổ sung**
- Reserved concurrency vừa là mức trần vừa là phần đảm bảo riêng cho function; provisioned concurrency là số môi trường khởi tạo sẵn (tính phí).
- Reserved = 0 là cách chặn hẳn function.
- Bẫy thi: giảm cold start → provisioned concurrency; bảo vệ function khác khỏi bị throttle → reserved concurrency.

**Hiểu sâu hơn**
- Khi có request mà chưa có môi trường rảnh, Lambda: tải code, khởi động runtime, chạy init (code ngoài handler), rồi mới chạy handler. Các bước trước handler chính là cold start. Request sau đó dùng lại môi trường đã "ấm" (warm).
- Provisioned concurrency khởi tạo trước N môi trường và giữ chúng sẵn sàng. Request vào các môi trường này không bị cold start. Vượt N thì request thừa vẫn dùng môi trường on-demand (có thể cold start) trong giới hạn account.
- Cách giảm cold start khác: package nhỏ, giảm dependency, khởi tạo SDK client/kết nối ở ngoài handler để tái dùng.

**Ví dụ**
- API thanh toán cần phản hồi dưới 200 ms vào 9h-18h. Dùng Application Auto Scaling scheduled action: 8h45 đặt provisioned = 100, 18h30 hạ về 5 để đỡ tốn tiền.
```bash
aws lambda put-provisioned-concurrency-config --function-name pay \
  --qualifier PROD --provisioned-concurrent-executions 100
```

**Tình huống thi**
- Function Java nặng ở API công khai, người dùng đầu tiên mỗi sáng chờ 6-8 giây. Cần latency ổn định. Chọn gì?
- Đáp án: **provisioned concurrency** (kèm scheduled scaling). Reserved concurrency chỉ giữ chỗ chứ không khởi tạo sẵn; tăng memory chỉ giảm chút ít; ping định kỳ bằng EventBridge là mẹo không đảm bảo.

**So sánh**
| | Reserved | Provisioned |
|---|---|---|
| Mục đích | Mức trần + đảm bảo slot | Môi trường khởi tạo sẵn |
| Giảm cold start | Không | Có |
| Phí thêm | Không | Có |
| Áp cho | Function | Alias hoặc version (không phải `$LATEST`) |

### Slide 250 · Reserved and Provisioned Concurrency
![Slide 250](images/slide-0250.png)

**🎙️ Theo bài giảng**
- Slide chỉ chứa link tới tài liệu AWS (có 2 sơ đồ minh họa reserved và provisioned concurrency). Thầy khuyên tự xem, vì khó tả bằng lời.

## Bài: [SAA/DVA/SOA] Lambda - Concurrency Hands On

### Các bước demo chính
- Configuration → **Concurrency**. Mặc định function dùng *unreserved account concurrency* (1000 cho cả account, dùng chung).
- Reserve 20: function có 20 reserved, account còn 980 unreserved cho function khác.
- Đặt reserved = **0** để luôn bị throttle: Test báo lỗi "exceeded the rate". Hữu ích để thử cách app xử lý throttling. Trả về unreserved thì chạy lại bình thường.
- **Provisioned concurrency**: cấu hình theo **alias hoặc version**, không áp cho `$LATEST` (phải publish version trước). Có phí nên đặt số hợp lý. Thầy chỉ chỉ chỗ cài đặt, chưa lưu.

**➕ Bổ sung**
- Reserved = 0 là cách "công tắc tắt" khẩn cấp: ngừng function đang lỗi hoặc đang gây tốn kém mà không xóa nó.
- Provisioned concurrency tính phí kể cả khi không có request; nhớ gỡ sau khi thử.
- Vùng account concurrency hiển thị trong console có thể nhỏ hơn 1000 với account mới; xin tăng qua Service Quotas.

## Bài: [DVA] Lambda - File Systems Mounting

### Slide 251 · Lambda – File Systems Mounting
![Slide 251](images/slide-0251.png)

**🎙️ Theo bài giảng**
- Lambda truy cập được EFS nếu chạy **trong VPC**; Lambda mount EFS vào thư mục local lúc khởi tạo.
- Bắt buộc dùng **EFS Access Points**; Lambda ở private subnet có kết nối private tới EFS.
- Giới hạn: mỗi Lambda instance là một connection tới EFS, nên chú ý **connection limit** và **connection burst limit** khi nhiều function khởi động cùng lúc.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Lambda mặc định chỉ có `/tmp` tạm thời. Khi cần dữ liệu lớn, ghi được, chia sẻ giữa nhiều function (ví dụ model ML, thư viện lớn, file xử lý chung), gắn EFS vào đường dẫn như `/mnt/data`.
- Cách làm: đặt function vào VPC, tạo mount target của EFS trong các subnet đó, security group của function cho phép NFS (port 2049) tới EFS, cấu hình file system trong function với access point và local mount path.
- Access point áp thông tin POSIX user/group và thư mục gốc, nên function chỉ thấy phần được phép.
- Function role cần quyền như `elasticfilesystem:ClientMount` (và `ClientWrite` nếu ghi).

**Ví dụ**
```bash
aws lambda update-function-configuration --function-name ml-infer \
  --file-system-configs Arn=arn:aws:elasticfilesystem:ap-northeast-1:111122223333:access-point/fsap-0abc,LocalMountPath=/mnt/models
```

**Tình huống thi**
- Nhiều Lambda cần đọc một tập dữ liệu 20 GB và ghi kết quả vào thư mục chung như file system. Chọn gì?
- Đáp án: **EFS qua access point**, Lambda trong VPC. `/tmp` không chia sẻ giữa các instance; Layer bị giới hạn 250 MB và chỉ đọc; S3 không mount như file system.

**Bẫy thường gặp**
- Lambda dùng EFS phải **nằm trong VPC**; thiếu NAT/VPC endpoint thì function mất đường ra Internet và các dịch vụ AWS public.
- Bùng nổ concurrency làm nhiều kết nối EFS cùng lúc, có thể chạm connection limit.

### Slide 252 · Lambda – Storage Options
![Slide 252](images/slide-0252.png)

**🎙️ Theo bài giảng**
- **/tmp (ephemeral)**: tối đa 10 GB; mất khi instance bị hủy; sửa tự do; 512 MB đầu miễn phí, vượt thì tính phí; chỉ function đó dùng; nhanh nhất; không chia sẻ giữa các invocation.
- **Lambda Layers**: tối đa 5 layer/function, tổng không quá 250 MB; bền vì immutable; dạng archive, tĩnh; nằm trong giá Lambda; cần IAM permission; nhanh nhất; dùng chung cho mọi invocation.
- **S3**: dung lượng không giới hạn; bền; dạng object, dùng S3 API (get/put, versioning, thao tác atomic); tính phí storage + request + transfer; cần IAM; truy cập qua mạng, nhanh nhưng không nhanh nhất; dùng chung.
- **EFS**: elastic, bền, sửa được; dạng file system; trả tiền storage + data transfer + throughput; mount như network file system nên rất nhanh; dùng chung.

**➕ Bổ sung**
- EFS khi cần dữ liệu lớn, ghi được, chia sẻ giữa nhiều Lambda; S3 khi lưu object bền không cần mount; Layers cho thư viện/code dùng chung.

**Hiểu sâu hơn**
- Hỏi hai câu để chọn: (1) dữ liệu cần **tồn tại sau khi function kết thúc** không? (2) cần **chia sẻ** giữa nhiều function/instance không?
- `/tmp` hợp với file trung gian khi xử lý (giải nén, convert ảnh) trong một lần chạy. Có thể còn dữ liệu từ lần gọi trước nếu môi trường được tái dùng, nhưng không được dựa vào điều đó.
- Layers hợp với thư viện và dependency dùng chung (ví dụ pandas, SDK nội bộ), tách khỏi code để package nhỏ.

**Ví dụ**
- Lambda resize ảnh: tải ảnh từ S3 về `/tmp`, xử lý, ghi kết quả lại S3 (bền). Thư viện Pillow đặt trong một Layer.

**Tình huống thi**
- Một fleet Lambda cần cùng đọc và cập nhật một file cấu hình lớn, thay đổi liên tục, có ngữ nghĩa file system. Chọn gì?
- Đáp án: **EFS**. S3 là object (không sửa từng phần), Layer là tĩnh/bất biến, `/tmp` riêng từng instance.

**So sánh nhanh**
| Cần | Chọn |
|---|---|
| File tạm trong 1 lần chạy | `/tmp` |
| Thư viện dùng chung, bất biến | Layers |
| Object bền, không giới hạn dung lượng | S3 |
| File system chia sẻ, ghi được | EFS |

## Bài: Lambda - Cross-Account File Systems Mounting

### Slide 253 · Lambda – Cross-Account EFS Mounting
![Slide 253](images/slide-0253.png)

**🎙️ Theo bài giảng**
- EFS và access point ở VPC B (account B), Lambda ở VPC A (account A).
- Bước 1: **VPC peering** giữa 2 VPC.
- Bước 2: Lambda phải có quyền describe EFS file system, access point, mount target.
- Bước 3: **EFS file system policy** ở account B cho phép client mount/ghi, principal là account A.

**➕ Bổ sung**
- Quyền ghi trên slide: `elasticfilesystem:DescribeFileSystems`, `elasticfilesystem:DescribeMountTargets`, `elasticfilesystem:CreateAccessPoint`, `ec2:DescribeSubnets`, `ec2:DescribeNetworkInterfaces`.

**Hiểu sâu hơn**
- Truy cập cross-account luôn cần **hai phía đồng ý**: identity-based policy ở account A (Lambda role được làm gì) và resource-based policy ở account B (EFS cho phép ai vào). Thiếu một phía thì bị từ chối.
- Về mạng, Lambda phải tới được mount target của EFS qua private IP. Vì hai VPC khác nhau nên cần VPC peering (hoặc Transit Gateway), route table hai phía trỏ về nhau, security group EFS mở NFS (TCP 2049) cho CIDR/SG của Lambda.

**Ví dụ**
- Công ty có account `Shared` giữ thư viện model ML trên EFS, và account `App` chạy Lambda suy luận. File system policy của EFS ở account `Shared`:
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": {"AWS": "arn:aws:iam::111111111111:role/lambda-infer-role"},
    "Action": ["elasticfilesystem:ClientMount", "elasticfilesystem:ClientWrite"],
    "Resource": "arn:aws:elasticfilesystem:ap-northeast-1:222222222222:file-system/fs-0abc"
  }]
}
```

**Tình huống thi**
- Lambda ở account A cần mount EFS ở account B, đã cấu hình IAM role cho Lambda nhưng vẫn lỗi mount. Thiếu gì?
- Đáp án: **EFS file system policy** ở account B cho phép principal của account A (kèm kết nối mạng VPC peering). Chỉ sửa role phía A là chưa đủ. Chia sẻ EFS bằng RAM hay copy dữ liệu sang account A không phải cách yêu cầu ở đây.

**Bẫy thường gặp**
- VPC peering không bắc cầu và không được trùng CIDR.
- Quên sửa route table / security group là nguyên nhân hay gặp khi mount timeout.

## Bài: [SAA/DVA] API Gateway - Overview

### Slide 254 · Example: Building a Serverless API
![Slide 254](images/slide-0254.png)

**🎙️ Theo bài giảng**
- Đã có Lambda và DynamoDB để làm CRUD, nhưng cần cho client gọi Lambda: gọi trực tiếp (client cần IAM), qua ALB, hoặc qua **API Gateway**: dịch vụ serverless tạo REST API public, proxy request tới Lambda.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Lambda không có URL public mặc định. Client (app mobile, web) không có IAM credentials, nên cần một "cửa trước". API Gateway nhận HTTPS request, kiểm tra, rồi gọi Lambda và trả kết quả.
- Kiến trúc kinh điển: client → API Gateway → Lambda → DynamoDB. Không có server nào để quản lý, tự co giãn, trả tiền theo request.
- ALB cũng đặt trước Lambda được, nhưng API Gateway có thêm nhiều tính năng cho API: API key, usage plan, validate request, cache, stage, canary.

**Ví dụ**
- App đặt món: `GET /menu` → Lambda đọc bảng DynamoDB; `POST /orders` → Lambda ghi đơn hàng. Người dùng xác thực qua Cognito, API Gateway kiểm tra token trước khi gọi Lambda.

**Tình huống thi**
- Cần REST API công khai cho app mobile, không quản lý server, giới hạn số request theo khách hàng. Chọn gì?
- Đáp án: **API Gateway + Lambda** (usage plan để giới hạn). ALB không có usage plan/API key; EC2 + Nginx là có server để quản lý.

**Bẫy thường gặp**
- Lambda function URL cũng cho gọi HTTPS trực tiếp, nhưng thiếu các tính năng quản lý API như trên. Khi đề nhắc API key, usage plan, caching, stage thì chọn API Gateway.

### Slide 255 · AWS API Gateway
![Slide 255](images/slide-0255.png)

**🎙️ Theo bài giảng**
- API Gateway cho nhiều hơn một HTTP endpoint: Lambda + API Gateway = không có hạ tầng phải quản lý, hỗ trợ **WebSocket**, API versioning, nhiều môi trường (dev/test/prod), security (authentication, authorization), API keys, request throttling.
- Import/export Swagger / OpenAPI 3.0; transform và validate request/response; sinh SDK và API specification; cache response.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hãy xem API Gateway như một "lễ tân" trước backend: xác thực, giới hạn tốc độ, sửa dữ liệu vào/ra, rồi mới chuyển tiếp.
- Ba loại API: **REST API** (đầy đủ tính năng: usage plan, caching, validation, canary, WAF), **HTTP API** (rẻ hơn, nhẹ hơn, ít tính năng hơn) và **WebSocket API** (kết nối hai chiều, như chat).
- Mapping template (VTL) cho phép biến đổi request/response, ví dụ đổi XML ↔ JSON, mà không sửa backend.

**Tình huống thi**
- App chat thời gian thực cần server đẩy tin nhắn xuống client mà client không phải polling. Chọn gì?
- Đáp án: **API Gateway WebSocket API**. REST API là request-response; polling lãng phí và chậm.

**So sánh**
| | REST API | HTTP API |
|---|---|---|
| Giá | Cao hơn | Rẻ hơn |
| Usage plan / API key | Có | Không |
| Caching, request validation | Có | Không |
| Dùng khi | Cần nhiều tính năng quản lý API | Proxy đơn giản tới Lambda/HTTP, ưu tiên chi phí |

### Slide 256 · API Gateway – Integrations High Level
![Slide 256](images/slide-0256.png)

**🎙️ Theo bài giảng**
- **Lambda**: cách phổ biến, dễ nhất để có REST API serverless.
- **HTTP**: expose HTTP endpoint backend (API on-premises, ALB) để tận dụng rate limiting, caching, authentication, API keys.
- **AWS service**: expose API của dịch vụ AWS (start Step Functions workflow, gửi message vào SQS) để thêm authentication, public hóa, kiểm soát rate.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Integration là "backend" mà method của API Gateway gọi tới. Với Lambda, thường dùng **Lambda proxy integration**: API Gateway chuyển nguyên request thành event cho Lambda, và Lambda phải trả đúng định dạng `statusCode`, `headers`, `body`. Dùng non-proxy thì bạn tự cấu hình mapping template.
- Integration HTTP giúp bọc một API cũ (on-prem) mà không sửa nó, nhưng thêm được auth, throttle, cache.
- Integration AWS service cho gọi thẳng dịch vụ AWS, không cần Lambda ở giữa. API Gateway dùng một IAM role để gọi dịch vụ đó.

**Ví dụ**
- `POST /jobs` gọi thẳng SQS `SendMessage`: client gửi JSON, API Gateway biến thành request SQS. Ít code hơn Lambda, không phải trả tiền Lambda.

**Tình huống thi**
- Muốn client public gửi message vào SQS qua HTTPS, có API key và throttling, không viết code. Chọn gì?
- Đáp án: **API Gateway với AWS service integration (SQS)**. Thêm Lambda ở giữa chạy được nhưng thừa; cấp IAM user cho client là rủi ro bảo mật.

**Bẫy thường gặp**
- Lambda proxy trả sai định dạng thì API Gateway trả **502 Bad Gateway**.

### Slide 257 · API Gateway – AWS Service Integration
![Slide 257](images/slide-0257.png)

**🎙️ Theo bài giảng**
- Ví dụ: client → API Gateway → Kinesis Data Streams → Firehose → S3 (file JSON). Client gửi dữ liệu mà không cần AWS credentials, không quản lý server.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Pipeline thu thập dữ liệu: nhiều thiết bị/ứng dụng gửi sự kiện qua một URL HTTPS. API Gateway nhận, ghi vào Kinesis Data Streams (`PutRecord`), Firehose đọc stream và ghi file xuống S3 theo lô.
- API Gateway giữ vai trò cổng bảo vệ: xác thực, throttle. Phần ghi vào Kinesis dùng IAM role của API Gateway, nên client không cần credentials AWS.
- Role này cần quyền như `kinesis:PutRecord` trên stream.

**Ví dụ**
- Hàng nghìn cảm biến IoT gửi `POST /telemetry`. Dữ liệu tới S3 dạng JSON để Athena truy vấn sau.

**Tình huống thi**
- Web client cần đẩy click-stream vào S3, không dùng server, không nhúng credentials AWS vào client. Chọn gì?
- Đáp án: **API Gateway → Kinesis Data Streams → Firehose → S3**. Nhúng access key vào client không an toàn; EC2 là có server.

### Slide 258 · API Gateway - Endpoint Types
![Slide 258](images/slide-0258.png)

**🎙️ Theo bài giảng**
- **Edge-Optimized** (mặc định): cho client toàn cầu; request đi qua CloudFront edge location để giảm latency; API vẫn nằm ở 1 region.
- **Regional**: client chủ yếu trong cùng region; có thể tự ghép CloudFront để kiểm soát caching tốt hơn.
- **Private**: chỉ truy cập từ trong VPC qua **interface VPC endpoint** (ENI); dùng **resource policy** để quản lý truy cập.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Edge-Optimized: API Gateway tự đặt CloudFront (do AWS quản lý, bạn không thấy trong console CloudFront) phía trước. Client ở xa vào edge gần nhất rồi đi qua mạng AWS tới region, nên giảm latency.
- Regional: không có CloudFront đi kèm. Hợp khi client cùng region (ví dụ service khác trong AWS) hoặc khi bạn muốn tự tạo CloudFront distribution (để đặt WAF hoặc chính sách cache riêng).
- Private: không có đường ra Internet. Chỉ gọi được từ VPC có interface VPC endpoint (`execute-api`). Resource policy giới hạn VPC endpoint hay VPC nào được gọi.

**Ví dụ**
- Microservice nội bộ trong VPC gọi API nội bộ: dùng Private. Ứng dụng khách hàng toàn cầu: Edge-Optimized.

**Tình huống thi**
- API chỉ được dùng bởi ứng dụng bên trong VPC, không được lộ ra Internet. Chọn endpoint type nào?
- Đáp án: **Private** (với interface VPC endpoint và resource policy). Regional/Edge đều có URL public.

**So sánh**
| | Edge-Optimized | Regional | Private |
|---|---|---|---|
| Đường vào | CloudFront edge | Trực tiếp vào region | VPC endpoint |
| Hợp với | Client toàn cầu | Client cùng region | Nội bộ VPC |

### Slide 259 · API Gateway – Security
![Slide 259](images/slide-0259.png)

**🎙️ Theo bài giảng**
- Xác thực người dùng: **IAM roles** (ứng dụng nội bộ, ví dụ EC2), **Cognito** (người dùng ngoài, mobile/web), **Custom Authorizer** (Lambda với logic tự viết).
- HTTPS cho custom domain qua **ACM**. Với endpoint **Edge-Optimized** certificate **phải ở us-east-1**; endpoint Regional thì certificate cùng region với API stage.
- Cần **CNAME hoặc A-alias** trong Route 53 trỏ domain về API Gateway.

**➕ Bổ sung**
- Ngoài REST API còn có HTTP API (rẻ, nhẹ) và WebSocket API. Lambda authorizer có kiểu TOKEN và REQUEST.

**Hiểu sâu hơn**
- Chọn cơ chế theo ai gọi: người dùng app (có tài khoản đăng ký) → **Cognito user pool authorizer**; hệ thống có IAM identity → **IAM auth (SigV4)**; token bên thứ ba hoặc logic riêng (JWT lạ, API key tự quản) → **Lambda authorizer**.
- Lambda authorizer nhận token (kiểu TOKEN) hoặc cả request (kiểu REQUEST), trả về IAM policy cho phép/cấm. Kết quả có thể được cache theo TTL để giảm số lần gọi.
- API key + usage plan dùng để đo lường/giới hạn theo khách hàng, **không** phải cơ chế xác thực mạnh.

**Ví dụ**
- Lambda authorizer kiểu TOKEN trả policy:
```json
{
  "principalId": "user-123",
  "policyDocument": {
    "Version": "2012-10-17",
    "Statement": [{"Action": "execute-api:Invoke", "Effect": "Allow",
      "Resource": "arn:aws:execute-api:ap-northeast-1:111122223333:abc123/prod/GET/orders"}]
  }
}
```

**Tình huống thi**
- API phải xác thực token do một nhà cung cấp danh tính bên thứ ba cấp (không phải Cognito). Chọn gì?
- Đáp án: **Lambda authorizer** để tự kiểm tra token. Cognito authorizer chỉ nhận token của Cognito user pool; IAM auth đòi người gọi ký SigV4; API key không xác thực người dùng.

**Bẫy thường gặp**
- Custom domain Edge-Optimized: chứng chỉ ACM ở **us-east-1** (vì CloudFront). Regional: cùng region với API.

## Bài: [SAA/DVA] API Gateway - Hands On

### Các bước demo chính
- Console có HTTP API, WebSocket API, REST API (public/private). Demo dùng **REST API** "MyFirstAPI", endpoint **Regional**. Cũng có thể import OpenAPI, clone, hoặc dùng example.
- **Create method** GET; integration type có 5 loại: Lambda function, HTTP, Mock, AWS service, VPC link. Chọn Lambda.
- Tạo Lambda (Python) trả `statusCode 200`, header `Content-Type: application/json`, body "hello from Lambda". Dán ARN, bật **Lambda proxy integration**.
- **Timeout** API Gateway mặc định **29 giây**, dù Lambda chạy được tới 15 phút; chỉnh được thấp hơn.
- Tạo method tự thêm **resource-based policy** trên Lambda cho API Gateway gọi (xem ở Configuration → Permissions).
- Tab Test: kiểm tra status, body, header và execution log, tiện debug.
- `print(event)` rồi xem CloudWatch Logs: event chứa resource, path, httpMethod, headers, queryStringParameters...
- Tạo resource `/houses` với GET → Lambda khác. **Deploy API** vào stage mới `dev`, mở **invoke URL**: `/dev` và `/dev/houses` trả hai function. Đường dẫn sai báo "Missing Authentication Token".

**➕ Bổ sung**
- Với Lambda proxy, response phải có `statusCode`, `body` (chuỗi). Thiếu hoặc sai định dạng sẽ thành 502.
- "Missing Authentication Token" thường nghĩa là gọi sai path/method hoặc chưa deploy, không phải lỗi token thật.
- Nhớ **Deploy API** sau mỗi thay đổi, kể cả khi Test trong console đã chạy đúng.

## Bài: [DVA] API Gateway - Stages and Deployment

### Slide 260 · API Gateway – Deployment Stages
![Slide 260](images/slide-0260.png)

**🎙️ Theo bài giảng**
- Thay đổi trên API Gateway **chỉ có hiệu lực sau khi deploy**; hay gặp lỗi sửa API nhưng quên deploy.
- Deploy vào **stage**; số stage và tên tùy ý (dev/test/prod, v1/v2...). Mỗi stage có cấu hình riêng và giữ lịch sử deployment nên **rollback** dễ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Khi sửa resource/method, bạn đang sửa bản "nháp". Deployment là ảnh chụp của bản nháp, được gắn vào một stage. Stage có URL riêng dạng `https://{api-id}.execute-api.{region}.amazonaws.com/{stage}`.
- Mỗi stage có cài đặt riêng: stage variables, caching, throttling, logging, X-Ray, canary.
- Rollback: chọn một deployment cũ trong lịch sử rồi gắn lại cho stage.

**Ví dụ**
```bash
aws apigateway create-deployment --rest-api-id abc123 \
  --stage-name prod --description "release 2024-05"
```

**Tình huống thi**
- Dev thêm method mới, test trong console OK, nhưng client gọi URL thì nhận lỗi. Nguyên nhân?
- Đáp án: **chưa deploy API vào stage**. Không phải do Lambda cold start hay quota; Test console dùng bản nháp nên không phản ánh stage.

### Slide 261 · API Gateway – Stages v1 and v2
![Slide 261](images/slide-0261.png)

**🎙️ Theo bài giảng**
- Breaking change: stage v1 → function v1; tạo stage v2 → function v2 với URL mới (`.../v2`). v1 và v2 chạy song song, chuyển client dần, khi không còn ai dùng v1 thì tắt.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Breaking change nghĩa là client cũ sẽ hỏng nếu API đổi. Giải pháp đơn giản: giữ bản cũ ở `/v1`, đặt bản mới ở `/v2`. Client tự chuyển khi sẵn sàng.
- Khác với canary: canary chia traffic tự động giữa bản cũ và mới trên cùng URL; stage v1/v2 là hai URL khác nhau do client chọn.

**Tình huống thi**
- API đổi cấu trúc response, nhưng một số client chưa kịp cập nhật. Cách phát hành an toàn nhất?
- Đáp án: **tạo stage mới (v2) chạy song song v1**. Canary sẽ trả v2 cho một phần client ngẫu nhiên nên client cũ vẫn vỡ; ghi đè stage prod sẽ làm hỏng mọi client cũ.

### Slide 262 · API Gateway – Stage Variables
![Slide 262](images/slide-0262.png)

**🎙️ Theo bài giảng**
- Như environment variables nhưng cho stage; đổi cấu hình **không cần deploy lại**.
- Dùng trong Lambda function ARN, HTTP endpoint, parameter mapping template.
- Giá trị được truyền vào **context object** của Lambda. Cú pháp: `${stageVariables.variableName}`.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Một API, nhiều stage, mỗi stage cần backend khác (Lambda alias, URL của hệ thống dev/prod). Thay vì hard-code, dùng biến stage, cùng một định nghĩa API dùng cho mọi stage.
- Lambda proxy nhận giá trị ở `event.stageVariables` (khi debug hãy `print(event)` để xem cấu trúc cụ thể).

**Ví dụ**
- Integration HTTP: `http://${stageVariables.backendHost}/orders`. Stage `dev` đặt `backendHost=dev.internal.example.com`, stage `prod` đặt `backendHost=api.example.com`.

**Tình huống thi**
- Cùng một API cần gọi backend khác nhau cho dev và prod mà không nhân đôi API. Chọn gì?
- Đáp án: **stage variables**. Tạo hai API riêng tốn công bảo trì; hard-code ARN thì phải sửa mỗi lần deploy.

**Bẫy thường gặp**
| Environment variables (Lambda) | Stage variables (API Gateway) |
|---|---|
| Gắn với function/version | Gắn với stage |
| Đọc bằng `os.environ` | `${stageVariables.x}` trong cấu hình; Lambda đọc từ event/context |

### Slide 263 · API Gateway Stage Variables & Lambda Aliases
![Slide 263](images/slide-0263.png)

**🎙️ Theo bài giảng**
- Use case phổ biến: stage variable chỉ **Lambda alias**. Stage dev → alias DEV → `$LATEST`; test → alias TEST → V2; prod → alias PROD → 95% V1 / 5% V2.
- Đổi % ở alias mà không phải đụng API Gateway; mỗi stage tự gọi đúng Lambda.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Ghép hai khái niệm: API Gateway có stage `prod` với biến `lambdaAlias=PROD`. Integration đặt ARN dạng `...:function:orders:${stageVariables.lambdaAlias}`. Stage nào cũng gọi đúng alias của mình.
- Muốn đổi version hay chia % chỉ cần sửa alias trong Lambda, không đụng tới API Gateway, không phải deploy lại API.
- Khi trỏ bằng stage variable, nhớ cấp quyền invoke (resource-based policy) cho từng alias.

**Tình huống thi**
- Muốn nâng cấp Lambda sau API Gateway lên version mới cho 5% traffic prod, không thay đổi API và không deploy lại. Làm thế nào?
- Đáp án: stage variable trỏ alias `PROD`, rồi **đặt weighted alias** 95/5 ở Lambda. Dùng canary của API Gateway cũng được nhưng cần deploy vào canary.

## Bài: [DVA] API Gateway - Stages and Deployment Hands On

### Các bước demo chính
- Tạo resource `stage variables` và Lambda `api-gateway-stage-variables-get`: publish V1 ("Hello from Lambda v1"), V2 ("v2"), `$LATEST` ("in DEV", không publish).
- Tạo alias `DEV` → `$LATEST`, `TEST` → V2, `PROD` → V1.
- Method GET (Lambda proxy): dán ARN rồi thêm `:${stageVariables.LambdaAlias}`.
- Console yêu cầu cấp quyền invoke: chạy lệnh `aws lambda add-permission` trong CloudShell **cho từng alias** (DEV, TEST, PROD). Gotcha: lệnh console sinh ra có thể lặp ARN hai lần; sửa còn một ARN và thay phần cuối bằng tên alias.
- Test với stage variable `LambdaAlias` = PROD / TEST / DEV cho ra v1 / v2 / DEV.
- Deploy vào 3 stage `dev`, `test`, `prod`, mỗi stage đặt `LambdaAlias` tương ứng (đúng chữ hoa/thường). Gọi `/prod/stagevariables`, `/dev/...`, `/test/...` đều ra đúng version.

**➕ Bổ sung**
- Quyền invoke là resource-based policy trên mỗi alias; thiếu quyền sẽ báo 500 "Internal server error" hoặc lỗi authorization khi gọi.
- Tên biến stage phân biệt hoa/thường; gõ `prod` thay vì `PROD` là alias không tồn tại.
- Sau khi đổi stage variable, không cần deploy lại nhưng cần đúng giá trị ở từng stage.

## Bài: [DVA] API Gateway - Open API

### Slide 265 · API Gateway - Open API spec
![Slide 265](images/slide-0265.png)

**🎙️ Theo bài giảng**
- OpenAPI spec (3.0) là cách chuẩn mô tả REST API dưới dạng code (YAML hoặc JSON). Import vào API Gateway: method, method request, integration request, method response, cùng **AWS extension** cho API Gateway.
- Ngược lại **export** API hiện có ra OpenAPI, ví dụ để **sinh client SDK**.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Thay vì click console, bạn mô tả API trong file, đưa vào git, review và tái tạo ở mọi môi trường (Infrastructure as Code). Import cần deploy sau đó để có hiệu lực.
- Các `x-amazon-apigateway-*` là phần mở rộng của AWS, ví dụ `x-amazon-apigateway-integration` mô tả backend Lambda.
- Chỉ dùng được cho REST API trong bài này; CloudFormation có thể nhúng file này qua thuộc tính `Body` hoặc `BodyS3Location` của `AWS::ApiGateway::RestApi`.

**Ví dụ**
```yaml
openapi: 3.0.1
info: {title: orders, version: "1.0"}
paths:
  /orders:
    get:
      x-amazon-apigateway-integration:
        type: aws_proxy
        httpMethod: POST
        uri: arn:aws:apigateway:ap-northeast-1:lambda:path/2015-03-31/functions/arn:aws:lambda:ap-northeast-1:111122223333:function:orders/invocations
      responses: {"200": {description: ok}}
```

**Tình huống thi**
- Muốn tạo lại y hệt một API ở account/region khác và sinh SDK cho client. Chọn gì?
- Đáp án: **export OpenAPI rồi import** vào nơi mới; SDK sinh từ API Gateway. Copy thủ công từng method dễ sai sót.

### Slide 266 · REST API – Request Validation
![Slide 266](images/slide-0266.png)

**🎙️ Theo bài giảng**
- API Gateway kiểm tra request trước khi chuyển tới backend; sai thì trả **400** ngay, giảm call thừa.
- Kiểm tra: parameter trong URI, query string, header bắt buộc không rỗng, và body theo JSON Schema model.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mục tiêu: chặn request rác sớm, để Lambda/backend không phải chạy (và bạn không trả tiền Lambda) cho request hỏng.
- Bạn định nghĩa **model** (JSON Schema) mô tả body hợp lệ, rồi bật validator cho method.
- Request khớp lệ mới được chuyển đi; ngược lại API Gateway trả 400 kèm thông điệp lỗi.

**Ví dụ**
```json
{
  "type": "object",
  "required": ["orderId", "quantity"],
  "properties": {
    "orderId": {"type": "string"},
    "quantity": {"type": "integer", "minimum": 1}
  }
}
```

**Tình huống thi**
- Lambda bị gọi nhiều với body JSON thiếu trường, tốn tiền. Làm sao chặn trước khi tới Lambda mà không sửa code?
- Đáp án: **request validation** với model JSON Schema ở API Gateway. Thêm kiểm tra trong Lambda vẫn tính tiền mỗi lần gọi; WAF không kiểm tra theo schema của bạn.

### Slide 267 · REST API – RequestValidation – OpenAPI
![Slide 267](images/slide-0267.png)

**🎙️ Theo bài giảng**
- Cấu hình bằng `x-amazon-apigateway-request-validator` trong file OpenAPI: chọn validate body, parameters; áp cho mọi method hoặc chỉ một method.
- Ví dụ trên slide: params-only validator cho mọi method; validator đầy đủ cho `POST /validation` (override validator thừa kế từ API).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Trong OpenAPI, khai báo các validator ở cấp gốc bằng `x-amazon-apigateway-request-validators`, đặt tên, rồi chỉ định validator mặc định cho cả API bằng `x-amazon-apigateway-request-validator`. Mỗi method có thể ghi đè bằng validator khác.

**Ví dụ**
```yaml
x-amazon-apigateway-request-validators:
  params-only: {validateRequestBody: false, validateRequestParameters: true}
  all: {validateRequestBody: true, validateRequestParameters: true}
x-amazon-apigateway-request-validator: params-only   # mặc định cho mọi method
paths:
  /validation:
    post:
      x-amazon-apigateway-request-validator: all       # ghi đè cho method này
```

**Tình huống thi**
- API import từ OpenAPI cần validate query string cho mọi method nhưng validate cả body cho một method POST. Cách cấu hình?
- Đáp án: validator mặc định ở cấp API (params-only), rồi **override** bằng validator đầy đủ ở method POST. Không cần tách thành hai API.

## Bài: [DVA] API Gateway - Open API Hands On

### Các bước demo chính
- Tạo REST API mới → **Import**, dùng Example API (Pet Store) → API tạo sẵn đủ resource từ file OpenAPI.
- Export: vào stage (ví dụ prod) → Export; chọn Swagger hoặc OpenAPI 3, JSON hoặc YAML, kèm extension của API Gateway và/hoặc Postman.
- Từ API Gateway có thể **sinh SDK** cho Android, iOS, JavaScript, Java, Ruby...

**➕ Bổ sung**
- Khi export để import lại, nhớ chọn kèm **API Gateway extensions**, nếu không sẽ mất cấu hình integration.
- Import xong chưa chạy được cho tới khi **deploy** vào stage.

## Bài: [DVA] API Gateway - Caching

### Slide 268 · Caching API responses
![Slide 268](images/slide-0268.png)

**🎙️ Theo bài giảng**
- Cache giảm số call xuống backend: hit thì trả luôn, miss thì gọi backend.
- **TTL mặc định 300 giây**; min 0 (tắt), max 3600 giây.
- Cache định nghĩa **ở mức stage**, override được theo từng method. Có thể mã hóa; dung lượng **0.5 GB tới 237 GB**.
- Cache khá đắt, chủ yếu dùng ở prod/pre-prod.
- Demo: Stage → Edit → bật cache (không free tier): chọn dung lượng, mã hóa, TTL, per-key invalidation, override theo method; refresh thì kết quả lấy từ cache, không từ Lambda. Nhớ **tắt cache** sau demo để khỏi mất tiền.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cache nằm trong API Gateway. Request GET giống nhau trong TTL được trả từ cache, Lambda/backend không được gọi: nhanh hơn, rẻ hơn phía backend và giảm tải DB.
- Có thể dùng query string, header hay path làm **cache key**, để `?id=1` và `?id=2` có bản cache riêng.
- Đánh đổi: dữ liệu có thể cũ trong thời gian TTL.

**Ví dụ**
- `GET /products` gọi Lambda đọc DB, dữ liệu ít đổi. Bật cache 0.5 GB, TTL 300 giây: 10.000 request/phút chỉ còn khoảng 1 request mỗi 5 phút tới Lambda cho mỗi cache key.

**Tình huống thi**
- API đọc nhiều, dữ liệu ít đổi, DB quá tải. Cách giảm tải mà ít sửa code nhất?
- Đáp án: **bật API Gateway stage cache**. Tăng reserved concurrency không giảm tải DB; thêm read replica tốn công hơn.

**Bẫy thường gặp**
- Cache tính phí theo giờ, không có free tier; nhớ tắt sau khi thử.
- TTL = 0 nghĩa là không cache.

### Slide 269 · API Gateway Cache Invalidation
![Slide 269](images/slide-0269.png)

**🎙️ Theo bài giảng**
- Xóa toàn bộ cache ngay từ console.
- Client xóa bằng header `Cache-Control: max-age=0`, cần quyền IAM (policy cho phép invalidate cache).
- Nếu không áp policy InvalidateCache (hoặc không tick Require authorization) thì **bất kỳ client nào cũng xóa được cache**, rất rủi ro.
- Trong demo, với client không có quyền có thể chọn bỏ qua header, trả 403 hoặc thêm warning.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Khi dữ liệu gốc đổi mà chưa hết TTL, bạn cần ép xóa cache. Console có nút Flush entire cache; client gửi `Cache-Control: max-age=0` để lấy dữ liệu mới từ backend.
- Để an toàn, yêu cầu authorization: chỉ identity có quyền `execute-api:InvalidateCache` mới được xóa.

**Ví dụ**
```json
{
  "Effect": "Allow",
  "Action": "execute-api:InvalidateCache",
  "Resource": "arn:aws:execute-api:ap-northeast-1:111122223333:abc123/prod/GET/products"
}
```

**Tình huống thi**
- Kẻ tấn công gửi liên tục `Cache-Control: max-age=0` làm backend quá tải. Cách phòng ngừa?
- Đáp án: **bật Require authorization cho invalidation** (cấp `InvalidateCache` chỉ cho người cần). Tắt cache sẽ mất lợi ích cache; tăng TTL không chặn header.

## Bài: [DVA] API Gateway - Canary Deployments

### Slide 264 · API Gateway – Canary Deployment
![Slide 264](images/slide-0264.png)

**🎙️ Theo bài giảng**
- Bật canary cho stage (thường prod), chọn % traffic vào canary. Ví dụ prod đang v1: 95% vào prod cũ, 5% vào canary v2. Xem metrics, logs, tin tưởng thì chuyển 100% sang canary.
- Metrics và logs của canary **tách riêng**; override được stage variables cho canary.
- Tương đương blue/green deployment với Lambda + API Gateway.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Canary cho phép thử thay đổi trên một phần nhỏ người dùng thật, cùng URL, trước khi cho tất cả. Nếu lỗi, tắt canary, chỉ ảnh hưởng phần nhỏ.
- Quy trình: tạo canary trên stage → deploy bản mới vào canary → theo dõi CloudWatch metrics/logs riêng của canary → **promote** (bản mới thành stage chính) hoặc xóa canary.
- Chỉ dùng cho REST API.

**Ví dụ**
```bash
aws apigateway create-deployment --rest-api-id abc123 --stage-name prod \
  --canary-settings percentTraffic=5
```

**Tình huống thi**
- Cần phát hành phiên bản API mới cho 10% người dùng, theo dõi lỗi riêng, rồi mới mở cho tất cả, cùng URL. Chọn gì?
- Đáp án: **API Gateway canary release** trên stage. Stage mới (v2) đổi URL; ghi đè stage prod đổi 100% ngay.

**So sánh**
| Cách | Chia traffic ở đâu | URL |
|---|---|---|
| API Gateway canary | Stage | Giữ nguyên |
| Lambda weighted alias | Alias Lambda | Giữ nguyên |
| Stage mới (v1/v2) | Client tự chọn | Khác nhau |

## Bài: [DVA] API Gateway - Canary Deployments Hands On

### Các bước demo chính
- Tạo resource `canary-demo`, GET → function `stage-variables-get` với ARN thêm `:1` (V1). Deploy vào stage mới `canary`; URL trả "v1".
- Tab **Canary** → Create canary, chia 50/50 (thực tế dùng nhỏ như 10%).
- Sửa integration request sang `:2` rồi **Deploy chọn canary**. Refresh URL thì luân phiên v1 / v2.
- **Promote canary**: stage cập nhật bản mới, 100% ra v2 (có thể mất ít thời gian mới thấy).
- Quy trình: sửa resource → tạo canary → deploy vào canary → promote.

**➕ Bổ sung**
- Khi deploy, phải chọn đúng đích là canary; nếu chọn stage chính thì bản mới ra 100% ngay.
- Thử nhiều lần khi chia 50/50 vì phân bổ mang tính ngẫu nhiên.
- Nếu bản canary lỗi, xóa canary (không promote) là rollback.

## Bài: [DVA] API Gateway - Monitoring, Logging and Tracing

### Slide 270 · API Gateway – Logging & Tracing
![Slide 270](images/slide-0270.png)

**🎙️ Theo bài giảng**
- **CloudWatch Logs**: ghi request/response body. Bật ở mức stage, log level **ERROR**, **DEBUG**, **INFO** (DEBUG nhiều nhất), override theo API. Cẩn thận log chứa dữ liệu nhạy cảm.
- **X-Ray**: tracing; bật cho cả API Gateway và Lambda để có bức tranh đầy đủ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Logging cho biết từng request đi qua API Gateway như thế nào (lỗi mapping, authorizer, lỗi integration). Muốn bật, cần cho API Gateway một IAM role có quyền ghi CloudWatch Logs (cấu hình ở account settings).
- X-Ray cho thấy thời gian mỗi đoạn: API Gateway → Lambda → DynamoDB. Bật ở stage và bật 'Active tracing' ở Lambda.
- Log dùng khi tìm lỗi; đừng bật DEBUG liên tục ở prod vì tốn chi phí và có thể lộ dữ liệu nhạy cảm.

**Tình huống thi**
- API trả chậm; cần biết đoạn nào (API Gateway, Lambda hay DynamoDB) chậm. Chọn gì?
- Đáp án: **bật X-Ray tracing** ở API Gateway và Lambda. CloudWatch Logs cho từng dòng log nhưng không dựng được bản đồ service; CloudTrail ghi lại API call quản trị, không phải độ trễ request.

### Slide 271 · API Gateway – CloudWatch Metrics
![Slide 271](images/slide-0271.png)

**🎙️ Theo bài giảng**
- Metrics theo stage, có thể bật detailed metrics.
- **CacheHitCount** / **CacheMissCount**: hiệu quả cache. **Count**: số request trong một khoảng thời gian.
- **IntegrationLatency**: từ lúc API Gateway chuyển request tới backend đến lúc nhận response.
- **Latency**: từ lúc nhận request của client đến lúc trả response; gồm IntegrationLatency cộng việc của API Gateway (authorization, cache, mapping template), nên luôn lớn hơn.
- Thời gian tối đa một request là **29 giây**; vượt thì timeout.
- **4XXError** (client), **5XXError** (server/backend).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cách đọc nhanh: nếu **Latency cao nhưng IntegrationLatency thấp** thì chậm nằm ở API Gateway (authorizer, mapping, validation). Nếu **cả hai cao** thì backend (Lambda, DB) chậm.
- CacheHitCount cao và CacheMissCount thấp nghĩa là cache hoạt động tốt. Nếu miss nhiều, kiểm tra cache key/TTL.
- Tạo CloudWatch alarm trên `5XXError` hoặc `Latency` để được báo sớm.

**Ví dụ**
```bash
aws cloudwatch put-metric-alarm --alarm-name api-5xx --namespace AWS/ApiGateway \
  --metric-name 5XXError --dimensions Name=ApiName,Value=orders Name=Stage,Value=prod \
  --statistic Sum --period 60 --evaluation-periods 3 --threshold 5 \
  --comparison-operator GreaterThanOrEqualToThreshold
```

**Tình huống thi**
- Latency của API cao nhưng IntegrationLatency thấp. Chậm ở đâu?
- Đáp án: **ở phía API Gateway** (ví dụ Lambda authorizer, mapping template), không phải Lambda backend.

### Slide 272 · API Gateway Throttling
![Slide 272](images/slide-0272.png)

**🎙️ Theo bài giảng**
- Account limit mặc định **10.000 request/giây** cho mọi API, soft limit, xin tăng được.
- Bị throttle trả **429 Too Many Requests** (lỗi client, retry được, nên exponential backoff).
- Cải thiện: **stage limit** và **method limit**, hoặc **usage plan** throttle theo khách hàng.
- Giống reserved concurrency của Lambda: một API quá tải, nếu không giới hạn, có thể khiến API khác bị throttle.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Throttle bảo vệ backend và chia công bằng cho người dùng. Có nhiều lớp: account (10.000 rps chung), stage/method, và usage plan theo từng khách hàng (gắn **API key**).
- Usage plan cho đặt **rate** (request/giây), **burst**, và **quota** (số request/ngày, tuần, tháng) cho từng API key. Đây là cách bán API theo gói.

**Ví dụ**
- Gói Free: 10 rps, quota 1000 request/ngày. Gói Pro: 100 rps, quota 100.000/ngày. Khách free vượt quota nhận 429.
```bash
aws apigateway create-usage-plan --name Free \
  --throttle burstLimit=20,rateLimit=10 --quota limit=1000,period=DAY
```

**Tình huống thi**
- Một khách hàng gọi quá nhiều làm khách khác bị 429. Cách công bằng nhất?
- Đáp án: **usage plan + API key** để throttle/quota theo khách. Xin tăng account limit chỉ nâng trần chung; Lambda reserved concurrency bảo vệ Lambda chứ không chia theo khách.

**Bẫy thường gặp**
- API key không phải cơ chế xác thực; dùng để đo và giới hạn.
- 429 ở Lambda (concurrency) khác 429 ở API Gateway (rate limit), nhưng cùng mã lỗi; xem metric để phân biệt.

### Slide 273 · API Gateway - Errors
![Slide 273](images/slide-0273.png)

**🎙️ Theo bài giảng**
- 4XX (lỗi client): 400 Bad Request; 403 Access Denied (hoặc WAF chặn); 429 quota exceeded/throttle.
- 5XX (lỗi server/backend): 502 Bad Gateway (ví dụ Lambda proxy integration trả response sai); 503 Service Unavailable; 504 **Integration failure/timeout** (sau 29 giây không nhận được phản hồi).

**➕ Bổ sung**
- Lambda chạy lâu hơn 29 giây sau API Gateway REST thì client vẫn nhận 504; cần asynchronous pattern hoặc Step Functions.

**Hiểu sâu hơn**
- Cách phân loại nhanh: **4XX** = client làm sai (body sai, thiếu quyền, quá nhiều request); **5XX** = phía server/backend lỗi.
- 502 hay gặp nhất với Lambda proxy: function trả object không đúng (`body` không phải string, thiếu `statusCode`) hoặc Lambda ném exception.
- 504: backend không trả lời kịp thời gian (mặc định 29 giây).

**Ví dụ**
- Lambda trả `{"message": "ok"}` (không có `statusCode`) qua proxy integration → 502. Sửa:
```python
import json
def handler(event, context):
    return {"statusCode": 200, "body": json.dumps({"message": "ok"})}
```

**Tình huống thi**
- API Gateway trả 502 sau khi chuyển sang Lambda proxy; log Lambda không có lỗi. Nguyên nhân?
- Đáp án: **định dạng response của Lambda sai** (thiếu `statusCode` hoặc `body` không phải string). Không phải do throttle (429) hay timeout (504).

**So sánh mã lỗi**
| Mã | Thường do | Giải pháp |
|---|---|---|
| 400 | Request sai / không qua validation | Sửa request |
| 403 | IAM/authorizer từ chối, WAF chặn | Kiểm tra quyền |
| 429 | Throttle / hết quota | Backoff, usage plan |
| 502 | Backend trả sai định dạng | Sửa response Lambda |
| 504 | Backend quá 29 giây | Tối ưu / async |
## Bài: [SAA/DVA] Amazon ECS - Overview

### Slide 274 · Amazon ECS – EC2 Launch Type
![Slide 274](images/slide-0274.png)

**🎙️ Theo bài giảng**
- ECS = Elastic Container Service. Chạy Docker container trên AWS là chạy **ECS task** trên **ECS cluster**.
- **EC2 launch type**: tự cấp phát và duy trì hạ tầng; cluster gồm các EC2 instance, mỗi instance chạy **ECS agent** để đăng ký vào ECS service và cluster. AWS lo start/stop container, đặt lên các instance.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ECS là "bộ điều phối" (orchestrator). Bạn khai báo *task definition* (image nào, CPU/RAM bao nhiêu, port nào). ECS quyết định task chạy ở instance nào còn trống tài nguyên. Với EC2 launch type, bạn vẫn là người sở hữu các EC2: phải chọn instance type, patch OS, dùng ECS-optimized AMI, và tự lo scale cluster. Đổi lại bạn được kiểm soát sâu: chọn GPU instance, Spot, Reserved Instance/Savings Plans, SSH vào host, chạy daemon riêng.
- **Ví dụ**: công ty chạy 40 task web cần 2 vCPU/4 GB mỗi task. Họ dùng 10 instance `m5.2xlarge` (8 vCPU/32 GB) và mua Savings Plans cho cả cụm để giảm giá. Khi tải ổn định 24/7, cách này thường rẻ hơn Fargate.
- **Tình huống thi**: "Ứng dụng container cần GPU và phải chạy trên instance có kernel tùy chỉnh. Chọn gì?" → **EC2 launch type**, vì cần kiểm soát host. Fargate không cho truy cập host/OS nên sai.
- **Bẫy**: ECS agent chỉ có trên EC2 launch type (bạn phải cài hoặc dùng ECS-optimized AMI). Nếu instance không đăng ký được vào cluster, kiểm tra **instance profile** và `ECS_CLUSTER` trong `/etc/ecs/ecs.config`.

### Slide 275 · Amazon ECS – Fargate Launch Type
![Slide 275](images/slide-0275.png)

**🎙️ Theo bài giảng**
- Không cần quản lý EC2 (serverless). Chỉ tạo **task definition** với CPU và RAM; AWS chạy task. Scale bằng cách tăng số task.
- Đề thi rất thích đáp án Fargate vì serverless, dễ quản lý hơn EC2.

**➕ Bổ sung**
- **Hiểu sâu hơn**: với Fargate, mỗi task chạy trong một môi trường cô lập riêng (có ENI riêng trong VPC của bạn, network mode `awsvpc`). Bạn không thấy, không patch, không scale EC2. Bạn trả tiền theo vCPU và GB RAM của task theo thời gian chạy. Vì vậy Fargate hợp với tải thay đổi, team nhỏ, hoặc batch job ngắn.
- **Ví dụ** (rút gọn task definition):

```json
{
  "family": "web",
  "requiresCompatibilities": ["FARGATE"],
  "networkMode": "awsvpc",
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::111122223333:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {"name": "app", "image": "111122223333.dkr.ecr.us-east-1.amazonaws.com/web:1.0",
     "portMappings": [{"containerPort": 80}]}
  ]
}
```

- **Tình huống thi**: "Team nhỏ muốn chạy container, giảm tối đa công việc vận hành, không muốn patch OS." → **ECS với Fargate**. EC2 launch type sai vì còn phải quản lý instance.
- **So sánh**:

| | EC2 launch type | Fargate |
|---|---|---|
| Quản lý host | Bạn | AWS |
| Chọn instance type/GPU | Có | Không (chọn CPU/RAM của task) |
| Tính tiền | Theo EC2 | Theo vCPU/RAM của task |
| Hợp với | Tải ổn định, cần kiểm soát | Tải biến động, ít vận hành |

### Slide 276 · Amazon ECS – IAM Roles for ECS
![Slide 276](images/slide-0276.png)

**🎙️ Theo bài giảng**
- **EC2 instance profile** (chỉ EC2 launch type): ECS agent dùng để đăng ký instance và gọi ECS service.
- **Task execution role**: ECS/Fargate dùng để khởi động task: pull image từ ECR, gửi log, lấy secrets.
- **Task role**: cho code ứng dụng gọi API AWS (S3, DynamoDB...); một task role cho mỗi task definition.
- Không đặt access key vào container.

**➕ Bổ sung**
- **Hiểu sâu hơn**: có hai "người" khác nhau. *Task execution role* là quyền của **hạ tầng ECS** lúc chuẩn bị task (trước khi code của bạn chạy). *Task role* là quyền của **code của bạn** lúc đang chạy. Cách nhớ: execution role = "người giao hàng" mang image và log đến, task role = "nhân viên" làm việc bên trong.
- **Ví dụ**: app đọc file từ S3 và ghi DynamoDB → task role có `s3:GetObject` và `dynamodb:PutItem`. Image nằm trong ECR và log đi CloudWatch → execution role dùng policy managed `AmazonECSTaskExecutionRolePolicy`. Hai role gắn vào task definition:

```json
"taskRoleArn": "arn:aws:iam::111122223333:role/myAppTaskRole",
"executionRoleArn": "arn:aws:iam::111122223333:role/ecsTaskExecutionRole"
```

Trust policy của cả hai role có principal `ecs-tasks.amazonaws.com`.
- **Tình huống thi**: "Task Fargate báo lỗi `CannotPullContainerError` khi pull image từ ECR (và không ghi được log)." → thiếu quyền ở **task execution role** (hoặc thiếu đường ra ECR như NAT/VPC endpoint). Thêm quyền cho task role là sai vì task role chỉ có hiệu lực sau khi container đã chạy.
- **Bẫy**: "App trong container nhận `AccessDenied` khi gọi S3" → sửa **task role**, không phải execution role. Instance profile chỉ dành cho agent trên EC2, không cho code ứng dụng.

### Slide 277 · Amazon ECS – Load Balancer Integrations
![Slide 277](images/slide-0277.png)

**🎙️ Theo bài giảng**
- **ALB** dùng được cho hầu hết use case, kể cả Fargate.
- **NLB** chỉ khi throughput/hiệu năng rất cao, hoặc để dùng với **AWS PrivateLink**.
- Classic Load Balancer không khuyến khích: thiếu tính năng nâng cao và **không dùng với Fargate**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: khi tạo ECS service, bạn gắn nó với một **target group**. ECS tự đăng ký/hủy đăng ký IP (hoặc instance) của task vào target group khi task bắt đầu/dừng. Với Fargate (và network mode `awsvpc`), target type là `ip`. Với **dynamic port mapping** trên EC2, ALB cho phép nhiều task cùng service chạy trên một instance với port host ngẫu nhiên, nên không bị đụng port.
- **Ví dụ**: web API chạy 6 task, route `/api/*` tới service A và `/admin/*` tới service B. Một ALB với 2 listener rule (path-based routing) đủ cho cả hai service, tiết kiệm hơn dùng 2 load balancer.
- **Tình huống thi**: "Microservices trên ECS cần route theo path và host header." → **ALB**. NLB là layer 4 nên không đọc được path.
- **So sánh**:

| LB | Dùng khi | Ghi chú |
|---|---|---|
| ALB | HTTP/HTTPS, path/host routing | Lựa chọn mặc định |
| NLB | Hàng triệu request/s, latency thấp, IP tĩnh, PrivateLink | Layer 4 |
| CLB | Không nên | Không dùng với Fargate |

### Slide 278 · Amazon ECS – Data Volumes (EFS)
![Slide 278](images/slide-0278.png)

**🎙️ Theo bài giảng**
- Mount **EFS** vào task; dùng được cả EC2 và Fargate launch type; task ở mọi AZ cùng thấy một dữ liệu và có thể trao đổi qua file system.
- **Fargate + EFS** = serverless hoàn toàn. Use case: storage dùng chung, bền, Multi-AZ cho container.

**➕ Bổ sung**
- EBS volume cũng gắn được cho task (một task một volume); Docker volume và bind mount dùng cho EC2.
- **Hiểu sâu hơn**: ổ đĩa tạm của container sẽ mất khi task dừng. Nếu nhiều task cần chung một thư mục dữ liệu (ví dụ thư mục upload của CMS), dùng EFS: nó là NFS managed, nằm ở nhiều AZ, nhiều task đọc/ghi cùng lúc. Task phải đến được mount target của EFS qua security group (cho phép NFS, port 2049).
- **Ví dụ** (trích task definition):

```json
"volumes": [{"name": "shared",
  "efsVolumeConfiguration": {"fileSystemId": "fs-0123abcd", "transitEncryption": "ENABLED"}}],
"containerDefinitions": [{"name": "app",
  "mountPoints": [{"sourceVolume": "shared", "containerPath": "/data"}]}]
```

- **Tình huống thi**: "Nhiều task Fargate ở nhiều AZ cần chia sẻ dữ liệu, không quản lý server." → **EFS**. EBS chỉ gắn một task nên không chia sẻ được; S3 không phải file system POSIX.
- **So sánh**: EBS = một task, hiệu năng block, theo AZ. EFS = nhiều task, nhiều AZ, chia sẻ. Docker/bind volume = chỉ EC2, gắn với vòng đời host.

### Slide 279 · Amazon ECS – Data Volumes (S3 Files)
![Slide 279](images/slide-0279.png)

**🎙️ Theo bài giảng**
- Mới có: mount **S3 bucket như file system** vào task. Dùng được với ECS managed instances và Fargate; thay đổi tự đồng bộ về S3.
- Use case: container cần truy cập file dùng chung đã nằm sẵn trong S3.
- Lưu ý trên slide: EC2 launch type **không** hỗ trợ.

**➕ Bổ sung**
- **Hiểu sâu hơn**: nhiều ứng dụng cũ chỉ biết đọc/ghi file theo đường dẫn, không biết gọi S3 API. Tính năng này cho container thấy bucket như một thư mục, nên không cần sửa code hay copy dữ liệu về EFS. Dữ liệu vẫn nằm trong S3 (bền, rẻ), thay đổi được đồng bộ.
- **Ví dụ**: đội phân tích có sẵn hàng TB ảnh trong S3 và một tool xử lý ảnh chỉ đọc đường dẫn `/data/images`. Mount bucket vào task Fargate tại `/data`, tool chạy mà không cần sửa.
- **Bẫy**: tính năng này còn mới và slide ghi rõ không hỗ trợ EC2 launch type. Hãy xem lại phạm vi hỗ trợ trong tài liệu AWS hiện hành trước khi dựa vào nó. Trên đề thi, nếu cần file system POSIX dùng chung, nhiều AZ, độ trễ thấp và ghi nhiều, **EFS** vẫn là đáp án an toàn hơn.

## Bài: [SAA/DVA] Amazon ECS - Auto Scaling

### Slide 280 · ECS Service Auto Scaling
![Slide 280](images/slide-0280.png)

**🎙️ Theo bài giảng**
- Tự tăng/giảm số task của service bằng **AWS Application Auto Scaling**. Ba metric cần nhớ: **CPU Utilization**, **Memory Utilization** của service, và **ALB RequestCountPerTarget**.
- Kiểu scaling: **Target Tracking**, **Step Scaling** (theo CloudWatch alarm), **Scheduled Scaling** (thay đổi dự đoán được).
- Scale **task** không đồng nghĩa scale **EC2**; Fargate dễ hơn nhiều vì serverless, đề thi hay hướng tới Fargate.

**➕ Bổ sung**
- **Hiểu sâu hơn**: "desired count" của service là số task bạn muốn chạy. Application Auto Scaling thay đổi con số này trong khoảng `min` và `max` bạn đặt. Target Tracking giống bộ điều nhiệt: bạn nói "giữ CPU trung bình 50%", AWS tự tạo alarm và tăng/giảm task. Step Scaling cho bạn tự định nghĩa bậc (CPU 60-80% thêm 1 task, trên 80% thêm 3 task). Scheduled Scaling hợp với tải biết trước (ví dụ 9h sáng đầu giờ làm việc).
- **Ví dụ** (CLI, Target Tracking theo CPU):

```bash
aws application-autoscaling register-scalable-target \
  --service-namespace ecs --scalable-dimension ecs:service:DesiredCount \
  --resource-id service/my-cluster/web --min-capacity 2 --max-capacity 20

aws application-autoscaling put-scaling-policy --policy-name cpu50 \
  --service-namespace ecs --scalable-dimension ecs:service:DesiredCount \
  --resource-id service/my-cluster/web --policy-type TargetTrackingScaling \
  --target-tracking-scaling-policy-configuration \
  '{"TargetValue":50,"PredefinedMetricSpecification":{"PredefinedMetricType":"ECSServiceAverageCPUUtilization"}}'
```

- **Tình huống thi**: "Số request mỗi task tăng đột biến, muốn scale theo lượng request thay vì CPU." → Target Tracking với **ALBRequestCountPerTarget**. Scale theo CPU của EC2 là sai mức (đó là host, không phải service).
- **Bẫy**: scale task xong mà cluster EC2 hết chỗ thì task mới ở trạng thái pending. Cần thêm cơ chế scale EC2 (slide sau).

### Slide 281 · EC2 Launch Type – Auto Scaling EC2 Instances
![Slide 281](images/slide-0281.png)

**🎙️ Theo bài giảng**
- Cách 1: **Auto Scaling Group scaling** (ví dụ theo CPU), thêm EC2 theo thời gian.
- Cách 2: **ECS Cluster Capacity Provider**: gắn với ASG, hễ thiếu CPU/RAM để chạy task mới thì tự thêm EC2. Thông minh hơn nên nếu phải chọn thì dùng Capacity Provider.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ASG scale theo CPU của instance chỉ phản ứng sau khi instance đã nóng. Nó không biết có task đang chờ chỗ. Capacity Provider (managed scaling) theo dõi tỷ lệ tài nguyên cluster đã được đặt chỗ so với tổng, nên khi task mới không còn chỗ để đặt thì ASG được báo thêm instance. Khi scale-in, bật **managed termination protection** để ECS không tắt instance đang chạy task.
- **Ví dụ**: cluster 5 instance đã kín chỗ. Service scale từ 20 lên 30 task. Capacity Provider thấy 10 task không có chỗ, yêu cầu ASG thêm instance, task chờ rồi được đặt lên instance mới. Dùng ASG scale theo CPU có thể không kích hoạt vì CPU host vẫn thấp trong khi RAM đã hết.
- **Tình huống thi**: "Task mới ở PENDING vì thiếu RAM trên cluster EC2, muốn tự thêm instance." → **Capacity Provider** gắn với ASG. Chỉ đặt CPU alarm cho ASG là chưa đủ vì metric không phản ánh nhu cầu đặt task.
- **So sánh**: ASG scaling = theo metric của instance, phản ứng chậm. Capacity Provider = theo nhu cầu task, thông minh hơn. Fargate = không cần cả hai.

### Slide 282 · ECS Scaling – Service CPU Usage Example
![Slide 282](images/slide-0282.png)

**🎙️ Theo bài giảng**
- Luồng: CPU của service tăng → CloudWatch metric → CloudWatch Alarm → Application Auto Scaling tăng desired count → task mới (Task 3). Nếu chạy EC2 thì Capacity Provider (tùy chọn) mở rộng cluster.

**➕ Bổ sung**
- **Hiểu sâu hơn**: đây là chuỗi nhân quả để bạn truy lỗi khi service không scale. Kiểm tra theo thứ tự: (1) metric có được publish không (CPU service nằm trong namespace `AWS/ECS`); (2) alarm có chuyển sang `ALARM`; (3) scalable target có `max-capacity` còn dư; (4) có cooldown đang chạy; (5) cluster còn chỗ (EC2) hoặc đủ quota (Fargate).
- **Ví dụ**: service đang 2 task, CPU trung bình 85%, target 50%. Target Tracking tính ra cần khoảng 4 task (2 × 85/50 ≈ 3,4, làm tròn lên) nên đặt desired count lên 4. Khi CPU hạ, nó scale-in chậm hơn scale-out để tránh dao động.
- **Tình huống thi**: "Service không tăng quá 10 task dù CPU rất cao." → `max-capacity` của scalable target đang là 10, hoặc đã chạm service quota. Việc tăng instance size không giải quyết.
- **Bẫy**: nhầm scale ở mức service (task) với mức cluster (EC2). Hai tầng độc lập trên EC2 launch type.

## Bài: [SAA/DVA] Amazon ECS - Solutions Architectures

### Slide 283 · ECS tasks invoked by Event Bridge
![Slide 283](images/slide-0283.png)

**🎙️ Theo bài giảng**
- Upload object vào S3 → S3 gửi event tới EventBridge → rule chạy **ECS task** (Fargate). Task có task role, lấy object, xử lý, ghi kết quả vào DynamoDB. Kiến trúc serverless xử lý object bằng container.

**➕ Bổ sung**
- **Hiểu sâu hơn**: khi xử lý mất lâu (vượt giới hạn 15 phút của Lambda) hoặc cần thư viện lớn (ffmpeg, mô hình ML), container trên Fargate phù hợp hơn Lambda. Cần bật gửi event S3 sang EventBridge trên bucket. Target của rule là ECS task; EventBridge cần một **IAM role** cho phép `ecs:RunTask` và `iam:PassRole` (cho task role/execution role), cùng subnet và security group cho task `awsvpc`.
- **Ví dụ** (event pattern):

```json
{"source": ["aws.s3"], "detail-type": ["Object Created"],
 "detail": {"bucket": {"name": ["my-uploads"]}}}
```

- **Tình huống thi**: "Xử lý video upload lên S3 mất ~40 phút mỗi file, muốn serverless." → S3 → EventBridge → **Fargate task**. Lambda sai vì timeout tối đa 15 phút.
- **Bẫy**: quên `iam:PassRole` trong role của EventBridge sẽ khiến rule không chạy được task.

### Slide 284 · ECS tasks invoked by Event Bridge Schedule
![Slide 284](images/slide-0284.png)

**🎙️ Theo bài giảng**
- Rule **EventBridge theo lịch** (ví dụ mỗi 1 giờ) chạy ECS task Fargate, task role truy cập S3, xử lý batch file. Hoàn toàn serverless.

**➕ Bổ sung**
- **Hiểu sâu hơn**: đây là "cron job" kiểu container. Không có server nào chạy khi chưa đến giờ, nên bạn chỉ trả tiền trong lúc task chạy. Lịch dùng `rate(1 hour)` hoặc `cron(0 2 * * ? *)` (có 6 trường theo kiểu AWS). EventBridge Scheduler cũng làm được việc này.
- **Ví dụ**: mỗi đêm 2h UTC, task Fargate đọc file CSV trong `s3://sales-in/`, tổng hợp và ghi `s3://sales-out/`, rồi dừng. Chi phí chỉ là vài phút Fargate mỗi đêm.
- **Tình huống thi**: "Job batch chạy mỗi giờ, 20 phút, không muốn giữ server chạy 24/7." → EventBridge schedule + **Fargate task**. Một service ECS chạy liên tục hay EC2 cron đều lãng phí.
- **So sánh**: *service* = chạy mãi, tự khởi động lại khi chết (web, worker). *task* chạy một lần = job batch (chạy xong thì dừng).

### Slide 285 · ECS – SQS Queue Example
![Slide 285](images/slide-0285.png)

**🎙️ Theo bài giảng**
- Service ECS có vài task poll message từ SQS và xử lý. Bật ECS Service Auto Scaling: càng nhiều message trong queue thì càng nhiều task.

**➕ Bổ sung**
- **Hiểu sâu hơn**: SQS tách producer khỏi worker, nên khi tải tăng, message chờ trong queue thay vì làm mất request. Metric hay dùng để scale là `ApproximateNumberOfMessagesVisible` của queue (CloudWatch). Cách tốt hơn là scale theo "backlog per task" = số message / số task, để mỗi task xử lý một lượng ổn định.
- **Ví dụ**: queue có 1.000 message, mỗi task xử lý 10 message/phút và bạn chấp nhận độ trễ tối đa 10 phút → cần 1.000 / (10 × 10) = 10 task. Đặt target tracking trên custom metric "backlog per task" để tự đạt con số này.
- **Tình huống thi**: "Worker xử lý ảnh bị quá tải khi lượng upload tăng; muốn tách rời và scale tự động." → SQS + ECS service scale theo độ dài queue. Scale theo CPU của ALB là sai vì worker không đứng sau ALB.
- **Bẫy**: đặt `visibility timeout` ngắn hơn thời gian xử lý sẽ làm một message bị xử lý hai lần. Dùng **DLQ** cho message lỗi.

### Slide 286 · ECS – Intercept Stopped Tasks using EventBridge
![Slide 286](images/slide-0286.png)

**🎙️ Theo bài giảng**
- Task bắt đầu/dừng trong cluster sinh event vào EventBridge, ví dụ "ECS Task State Change" với `STOPPED` và stopped reason. Từ đó kích SNS gửi email admin. EventBridge giúp hiểu vòng đời container.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ECS tự gửi event về mọi thay đổi trạng thái (task, container instance, deployment) vào EventBridge mà bạn không phải cấu hình gì. Bạn chỉ cần tạo rule lọc đúng event và chọn target (SNS, Lambda...). Dùng cho cảnh báo task chết bất thường (OOM, lỗi pull image), tự động ghi ticket, hay chạy remediation.
- **Ví dụ** (event pattern bắt task dừng):

```json
{"source": ["aws.ecs"], "detail-type": ["ECS Task State Change"],
 "detail": {"lastStatus": ["STOPPED"], "clusterArn": ["arn:aws:ecs:us-east-1:111122223333:cluster/prod"]}}
```

  Target là SNS topic gửi email; nội dung event có `stoppedReason` (ví dụ "Essential container in task exited").
- **Tình huống thi**: "Cần thông báo cho admin mỗi khi task ECS dừng bất ngờ, ít code nhất." → EventBridge rule trên `ECS Task State Change` → SNS. Polling `DescribeTasks` bằng Lambda cũng chạy được nhưng tốn công hơn.
- **Bẫy**: CloudWatch Logs hay Container Insights cho biết log và metric, không phải sự kiện vòng đời; để bắt "task đã STOPPED" dùng EventBridge.

## Bài: Amazon ECS - Logging

### Slide 287 · ECS – Logging with "awslogs" driver
![Slide 287](images/slide-0287.png)

**🎙️ Theo bài giảng**
- Log container ghi ra output được gửi thẳng vào CloudWatch Logs bằng log driver **awslogs**, bật qua **`logConfiguration`** trong task definition (log group, region, stream prefix).
- Fargate: **task execution role** phải có quyền ghi CloudWatch Logs. Hỗ trợ awslogs, Splunk, **AWS FireLens**.
- EC2 launch type: dùng log driver để log không chiếm đĩa của container instance; kết hợp **CloudWatch Unified Agent** và ECS container agent. Bật qua `ECS_AVAILABLE_LOGGING_DRIVERS` trong `/etc/ecs/ecs.config`; instance cần IAM permission.

**➕ Bổ sung**
- **Hiểu sâu hơn**: container theo chuẩn Docker ghi log ra `stdout`/`stderr`. Log driver bắt luồng này và đẩy đi nơi khác, nên bạn không cần cài agent trong image. Log group phải tồn tại trước, hoặc bật tùy chọn `awslogs-create-group` (khi đó role cần thêm `logs:CreateLogGroup`).
- **Ví dụ** (trích task definition):

```json
"logConfiguration": {
  "logDriver": "awslogs",
  "options": {
    "awslogs-group": "/ecs/web",
    "awslogs-region": "us-east-1",
    "awslogs-stream-prefix": "app"
  }
}
```

  Stream sẽ có tên dạng `app/<container-name>/<task-id>`.
- **Tình huống thi**: "Task Fargate chạy được nhưng không có log nào trong CloudWatch Logs." → kiểm tra `logConfiguration` có trong task definition và **task execution role** có `logs:CreateLogStream`, `logs:PutLogEvents`. Task role không liên quan vì việc gửi log do ECS làm, không phải code của bạn.
- **So sánh**: awslogs = đơn giản, chỉ CloudWatch Logs. **FireLens** (Fluent Bit/Fluentd) = định tuyến, lọc, gửi tới nhiều đích (S3, Firehose, OpenSearch, đối tác).

### Slide 288 · ECS – Logging with Sidecar Container
![Slide 288](images/slide-0288.png)

**🎙️ Theo bài giảng**
- Khi container ghi **file log** trên file system thay vì output, chạy **sidecar container** cạnh container chính để lấy file và gửi về CloudWatch Logs hoặc nơi lưu log khác.

**➕ Bổ sung**
- **Hiểu sâu hơn**: sidecar là container phụ nằm trong cùng task với container chính. Hai container dùng chung một volume (bind mount hoặc volume của task). App ghi file `/var/log/app.log` vào volume, sidecar (ví dụ CloudWatch agent hoặc Fluent Bit) đọc file từ cùng volume rồi gửi đi. Cùng task nghĩa là cùng vòng đời, cùng host, dễ chia sẻ file.
- **Ví dụ**: ứng dụng Java legacy chỉ ghi log ra file, không sửa được code. Task definition có container `app` và `log-shipper` cùng mount volume `logs`; `log-shipper` đẩy file lên CloudWatch Logs.
- **Tình huống thi**: "Ứng dụng ghi log ra file trong container, không đổi được mã nguồn, muốn log trong CloudWatch Logs." → thêm **sidecar** đọc file và gửi. `awslogs` driver một mình sai vì nó chỉ bắt `stdout/stderr`.
- **Bẫy**: log nằm trong file của container sẽ mất khi task dừng nếu không có ai gửi đi.

## Bài: [SAA/DVA] Amazon ECR - Overview

### Slide 289 · Amazon ECR
![Slide 289](images/slide-0289.png)

**🎙️ Theo bài giảng**
- Elastic Container Registry: lưu và quản lý Docker image. Có **private repository** và **public repository** (ECR Public Gallery).
- Tích hợp chặt với ECS; image lưu bên dưới bằng S3.
- Truy cập qua IAM: ví dụ EC2 instance trong cluster ECS cần IAM role để pull image; lỗi quyền thì kiểm tra policy.
- Tính năng: **image vulnerability scanning**, versioning, image tags, image lifecycle.
- Thi: thấy "lưu Docker image" thì nghĩ **ECR**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ECR giống Docker Hub nhưng nằm trong tài khoản AWS của bạn, dùng IAM để cấp quyền và có thể chia sẻ giữa account/region (cross-account bằng repository policy, replication cho cross-region). Image được mã hóa at-rest, truyền qua HTTPS.
- **Ví dụ** (đẩy image từ CLI):

```bash
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin 111122223333.dkr.ecr.us-east-1.amazonaws.com
docker build -t web .
docker tag web:latest 111122223333.dkr.ecr.us-east-1.amazonaws.com/web:1.0
docker push 111122223333.dkr.ecr.us-east-1.amazonaws.com/web:1.0
```

- **Tình huống thi**: "Task ECS không pull được image từ ECR cùng account." → kiểm tra quyền `ecr:GetAuthorizationToken`, `ecr:BatchGetImage`, `ecr:GetDownloadUrlForLayer` ở **task execution role** (Fargate) hoặc instance profile (EC2). Đáp án "mở repository public" là sai về bảo mật.
- **Bẫy**: với subnet private không có NAT, task cần **VPC endpoint** cho ECR (api và dkr) và S3 (vì layer nằm ở S3).

## Bài: Amazon ECR - Extras

### Slide 290 · Amazon ECR – Lifecycle Policies
![Slide 290](images/slide-0290.png)

**🎙️ Theo bài giảng**
- Tự xóa image cũ/không dùng theo **tuổi** hoặc **số lượng**. Ví dụ: hết hạn untagged image cũ hơn 14 ngày; hoặc chỉ giữ 1 untagged image.
- Một policy có một hay nhiều rule; các rule đánh giá cùng lúc và áp theo **priority**.
- Image đủ điều kiện sẽ bị xóa trong vòng **24 giờ**. Mục đích: giảm chi phí storage.

**➕ Bổ sung**
- **Hiểu sâu hơn**: pipeline CI đẩy image mới mỗi lần commit, nên repository phình ra và bạn trả tiền theo GB lưu. Lifecycle policy dọn tự động. Rule có `tagStatus` (`tagged`, `untagged`, `any`) và `countType` (theo số lượng hoặc theo số ngày kể từ lúc push).
- **Ví dụ** (xóa untagged cũ hơn 14 ngày):

```json
{"rules": [{
  "rulePriority": 1,
  "description": "expire untagged",
  "selection": {"tagStatus": "untagged", "countType": "sinceImagePushed",
                "countUnit": "days", "countNumber": 14},
  "action": {"type": "expire"}
}]}
```

- **Tình huống thi**: "Repository ECR chứa hàng nghìn image cũ, muốn giảm chi phí mà ít công vận hành nhất." → **ECR lifecycle policy**. Viết Lambda chạy theo lịch để xóa là đúng nhưng nhiều công hơn.
- **Bẫy**: lifecycle không xóa tức thì (trong vòng 24 giờ), và image đang được task dùng vẫn có thể bị xóa nếu khớp rule, nên hãy giữ các tag production bằng rule riêng với priority thích hợp.

### Slide 291 · Amazon ECR – Uniform Pipeline
![Slide 291](images/slide-0291.png)

**🎙️ Theo bài giảng**
- Code (CodeCommit) bằng Python, Ruby, Node.js... → CodePipeline/CodeBuild build thành Docker image → push lên ECR. Ở khâu deploy image nào cũng như nhau nên triển khai lên ECS/Fargate theo cùng một cách.

**➕ Bổ sung**
- **Hiểu sâu hơn**: container "đóng gói" khác biệt ngôn ngữ vào trong image. Phía pipeline và deploy chỉ cần biết "có image mới trong ECR", nên một pipeline mẫu dùng được cho mọi team. Đây là lý do container giúp chuẩn hóa CI/CD.
- **Ví dụ** (`buildspec.yml` tối giản cho CodeBuild):

```yaml
version: 0.2
phases:
  pre_build:
    commands:
      - aws ecr get-login-password | docker login --username AWS --password-stdin $REPO_URI
  build:
    commands:
      - docker build -t $REPO_URI:$CODEBUILD_RESOLVED_SOURCE_VERSION .
  post_build:
    commands:
      - docker push $REPO_URI:$CODEBUILD_RESOLVED_SOURCE_VERSION
      - printf '[{"name":"app","imageUri":"%s"}]' $REPO_URI:$CODEBUILD_RESOLVED_SOURCE_VERSION > imagedefinitions.json
artifacts:
  files: imagedefinitions.json
```

  File `imagedefinitions.json` là thứ action deploy ECS của CodePipeline đọc để cập nhật service. CodeBuild project cần bật **privileged mode** để chạy Docker.
- **Tình huống thi**: "CodeBuild build image nhưng lỗi `Cannot connect to the Docker daemon`." → bật **privileged mode** trên project. Thêm quyền S3 không giải quyết.

## Bài: [SAA/DVA] Amazon EKS - Overview

### Slide 292 · Amazon EKS Overview
![Slide 292](images/slide-0292.png)

**🎙️ Theo bài giảng**
- EKS = Elastic Kubernetes Service: chạy Kubernetes cluster do AWS quản lý. **Kubernetes** là hệ thống mã nguồn mở để tự động deploy, scale, quản lý ứng dụng container.
- Là lựa chọn thay thế ECS (mục tiêu giống, API khác). ECS không open source; Kubernetes open source, **cloud-agnostic**, dùng ở nhiều cloud nên dễ chuyển cloud.
- Hỗ trợ EC2 mode (worker node là EC2) và **Fargate** mode.
- Use case: công ty đã dùng Kubernetes on-premises/cloud khác, hoặc muốn dùng Kubernetes API và để AWS quản lý cluster.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Kubernetes có *control plane* (API server, scheduler, etcd) và *worker node*. EKS chạy control plane cho bạn trên nhiều AZ, bạn lo phần node (hoặc dùng Fargate). Bạn dùng `kubectl` và manifest YAML như mọi cluster Kubernetes khác.
- **Ví dụ**: công ty đang chạy Kubernetes on-premises, muốn chuyển lên AWS mà giữ nguyên manifest, Helm chart và công cụ. Chọn EKS. Nếu là team mới, chỉ cần chạy container đơn giản trên AWS, ECS ít khái niệm hơn.
- **Tình huống thi**: "Công ty dùng Kubernetes tại chỗ, cần chạy cùng workload trên AWS và giữ khả năng chuyển sang cloud khác." → **EKS**. ECS là dịch vụ độc quyền AWS nên sai mục tiêu portability.
- **So sánh**:

| | ECS | EKS |
|---|---|---|
| Điều phối | AWS riêng | Kubernetes (open source) |
| Khái niệm | Task, service | Pod, deployment, node |
| Portability | Thấp | Cao |
| Độ phức tạp | Thấp hơn | Cao hơn |

### Slide 293 · Amazon EKS - Diagram
![Slide 293](images/slide-0293.png)

**🎙️ Theo bài giảng**
- VPC nhiều AZ, public/private subnet. **Worker node** (EC2) chạy **pod** (tương tự ECS task); node thuộc Auto Scaling Group.
- Expose service qua load balancer public hoặc private.

**➕ Bổ sung**
- **Hiểu sâu hơn**: *pod* là đơn vị nhỏ nhất, gồm một hoặc vài container chia sẻ network và storage. Kubernetes lên lịch pod vào node có đủ tài nguyên. Node thường đặt ở private subnet; muốn truy cập từ Internet thì tạo Service kiểu `LoadBalancer` (EKS tạo NLB/CLB) hoặc dùng Ingress với **AWS Load Balancer Controller** (tạo ALB).
- **Ví dụ**: cluster 3 AZ, mỗi AZ có node trong private subnet, ALB ở public subnet nhận traffic rồi chuyển cho pod qua Ingress. Khi một AZ hỏng, pod ở hai AZ còn lại tiếp tục phục vụ.
- **Tình huống thi**: "Pod trong EKS cần gọi S3 an toàn, không dùng access key." → dùng **IAM Roles for Service Accounts (IRSA)** hoặc EKS Pod Identity để cấp IAM role cho pod. Gắn quyền vào node instance profile là quá rộng vì mọi pod trên node đều được hưởng.
- **Bẫy**: *pod* ≈ ECS *task*, nhưng một pod có thể có nhiều container chia sẻ network.

### Slide 294 · Amazon EKS – Node Types
![Slide 294](images/slide-0294.png)

**🎙️ Theo bài giảng**
- **Managed Node Groups**: AWS tạo và quản lý node (EC2) trong ASG do EKS quản lý; hỗ trợ On-Demand và Spot.
- **Self-managed nodes**: tự tạo, đăng ký vào cluster, quản lý trong ASG; có thể dùng EKS Optimized AMI hoặc AMI riêng; On-Demand và Spot.
- **Fargate**: không có node phải quản lý.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ba mức "ai lo node". Managed node group: AWS lo tạo, cập nhật phiên bản, drain node khi nâng cấp. Self-managed: bạn lo tất cả, đổi lại được tùy biến (AMI riêng, cấu hình đặc biệt). Fargate: bạn chỉ khai báo pod, mỗi pod chạy trong môi trường riêng.
- **Ví dụ**: đội ít người chọn managed node group với Spot cho tải batch, On-Demand cho dịch vụ chính. Đội cần AMI đã hardening theo chuẩn bảo mật riêng chọn self-managed nodes.
- **Tình huống thi**: "Chạy EKS, không muốn quản lý node và việc patch OS." → **Fargate** (hoặc managed node group nếu vẫn cần EC2). Self-managed là sai vì nhiều việc nhất.
- **So sánh**:

| | Managed node group | Self-managed | Fargate |
|---|---|---|---|
| Tạo/cập nhật node | AWS | Bạn | Không có node |
| AMI tùy chỉnh | Hạn chế | Có | Không |
| Spot | Có | Có | Không |

### Slide 295 · Amazon EKS – Data Volumes
![Slide 295](images/slide-0295.png)

**🎙️ Theo bài giảng**
- Khai báo **StorageClass** manifest trên cluster, dùng driver tuân thủ **CSI** (Container Storage Interface).
- Hỗ trợ: **EBS**, **EFS** (loại duy nhất dùng được với Fargate), **FSx for Lustre**, **FSx for NetApp ONTAP**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: trong Kubernetes, pod xin storage qua *PersistentVolumeClaim* (PVC). *StorageClass* mô tả loại storage; driver CSI (ví dụ EBS CSI driver, EFS CSI driver) tạo volume thật trên AWS khi có PVC. Bạn cần cài driver (add-on) và cấp IAM permission cho nó.
- **Ví dụ** (StorageClass dùng EBS CSI):

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: gp3
provisioner: ebs.csi.aws.com
parameters:
  type: gp3
volumeBindingMode: WaitForFirstConsumer
```

- **Tình huống thi**: "Pod trên EKS Fargate cần storage bền, dùng chung." → **EFS**. EBS không dùng được với Fargate trên EKS theo bài giảng, và FSx for Lustre cũng không nằm trong danh sách hỗ trợ Fargate.
- **So sánh**: EBS = một pod/một AZ, block. EFS = nhiều pod, nhiều AZ, NFS. FSx for Lustre = HPC, hiệu năng cao, thường nối với S3.

## Bài: Amazon EKS - Logging

### Slide 296 · Amazon EKS – Control Plane Logging
![Slide 296](images/slide-0296.png)

**🎙️ Theo bài giảng**
- **Control plane logs** (API server, audit, authenticator, controller manager, scheduler) tích hợp sẵn với CloudWatch Logs; chọn loại log muốn gửi.

**➕ Bổ sung**
- **Hiểu sâu hơn**: control plane do AWS quản lý nên bạn không SSH vào được. Để biết "ai làm gì" trên cluster, bạn bật log. Mặc định các loại log này **tắt**; bạn bật theo từng loại và chúng đi vào log group `/aws/eks/<cluster>/cluster`. Log **audit** ghi lại các lời gọi API tới Kubernetes API server, hữu ích cho điều tra bảo mật. Log tính phí theo CloudWatch Logs.
- **Ví dụ** (bật audit và api):

```bash
aws eks update-cluster-config --name prod \
  --logging '{"clusterLogging":[{"types":["api","audit"],"enabled":true}]}'
```

- **Tình huống thi**: "Cần điều tra ai đã xóa một deployment trong cluster EKS." → bật **audit log** của control plane. Container log hay metric của node không ghi lại lời gọi API.
- **Bẫy**: control plane log ≠ log ứng dụng của pod. Hai thứ này đi theo hai cơ chế khác nhau.

### Slide 297 · Amazon EKS – Nodes & Containers Logging
![Slide 297](images/slide-0297.png)

**🎙️ Theo bài giảng**
- Log node/container: **CloudWatch agent** chỉ gửi **metrics**; để lấy **logs** phải dùng **Fluent Bit** hoặc **Fluentd** gửi vào CloudWatch Logs.
- Có logs và metrics rồi thì dùng **CloudWatch Container Insights** làm dashboard giám sát node, pod, task, service.

**➕ Bổ sung**
- Log container nằm ở `/var/log/containers` trên node (theo slide), là nơi Fluent Bit/Fluentd đọc.
- **Hiểu sâu hơn**: Fluent Bit/Fluentd chạy dưới dạng **DaemonSet** (mỗi node một pod), đọc file log container trên node và gửi đi CloudWatch Logs. Nhờ vậy ứng dụng không cần biết gì về logging. Container Insights dùng CloudWatch agent (metrics) kết hợp Fluent Bit (logs) và hiển thị trên một dashboard tự động.
- **Ví dụ**: cluster 20 node chạy 200 pod. Triển khai Fluent Bit DaemonSet, log mỗi pod vào log group `/aws/containerinsights/<cluster>/application`. Bật Container Insights để xem CPU/RAM theo pod và namespace.
- **Tình huống thi**: "Cần log của pod EKS trong CloudWatch Logs." → **Fluent Bit/Fluentd** DaemonSet. CloudWatch agent một mình chỉ cho metrics theo bài giảng nên chưa đủ.
- **So sánh**: control plane logs = bật bằng cấu hình cluster; node/pod logs = cài Fluent Bit; metrics và dashboard = CloudWatch agent + Container Insights.

## Bài: [SAA/DVA] Amazon Kinesis Data Streams

### Slide 298 · Amazon Kinesis Data Streams
![Slide 298](images/slide-0298.png)

**🎙️ Theo bài giảng**
- Thu thập và lưu streaming data **real-time**; từ khóa trong đề thi: real-time.
- **Producers**: ứng dụng (code dùng SDK) gửi click stream, thiết bị IoT, metrics/logs; hoặc **Kinesis Agent** cài trên server.
- **Consumers**: ứng dụng tự viết, **Lambda**, **Amazon Data Firehose**, **Managed Service for Apache Flink**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Kinesis Data Streams như một "băng chuyền" dữ liệu. Producer đặt record lên băng chuyền, nhiều consumer đọc độc lập mà không làm mất dữ liệu của nhau. Nó tách rời nguồn phát dữ liệu khỏi nơi xử lý, và giữ dữ liệu lại đủ lâu để phát lại khi consumer lỗi.
- **Ví dụ**: web app thương mại điện tử gửi mỗi lần click lên stream. Một Lambda cập nhật dashboard thời gian thực, một Firehose lưu toàn bộ vào S3 để phân tích sau, một ứng dụng Flink phát hiện bất thường. Tất cả đọc cùng stream.
- **Tình huống thi**: "Nhiều ứng dụng cần xử lý cùng luồng click theo thời gian thực, mỗi app đọc độc lập." → **Kinesis Data Streams**. SQS sai vì message bị xóa sau khi một consumer xử lý, không phải một log nhiều người đọc.
- **So sánh**: producer có 3 cách (SDK, KPL, Agent); consumer có 4 cách (code tự viết/KCL, Lambda, Firehose, Flink).

### Slide 299 · Kinesis Data Streams
![Slide 299](images/slide-0299.png)

**🎙️ Theo bài giảng**
- Retention tới **365 ngày**; có thể **replay**. Không xóa được, chỉ chờ hết hạn.
- Record tối đa 10 MB, nhưng thực tế nhiều dữ liệu nhỏ. Cùng **partition key** thì **đúng thứ tự**.
- Bảo mật: KMS at-rest, HTTPS in-flight.
- **KPL** cho producer tối ưu throughput cao; **KCL** cho consumer tối ưu.

**➕ Bổ sung**
- **Hiểu sâu hơn**: stream chia thành nhiều **shard**. Khi ghi, Kinesis băm (hash) **partition key** để chọn shard. Cùng key luôn vào cùng shard nên giữ được thứ tự *trong shard đó*; không có đảm bảo thứ tự giữa các shard. Nếu một key chiếm quá nhiều traffic, shard đó quá tải ("hot shard"), cần key phân bố đều hơn.
- **Ví dụ**: để thứ tự giao dịch của từng khách hàng chính xác, dùng `customerId` làm partition key. Mỗi khách hàng vào một shard cố định, các giao dịch của họ được đọc theo đúng thứ tự ghi.
- **Tình huống thi**: "Consumer lỗi 2 ngày, cần xử lý lại dữ liệu bị bỏ lỡ." → dùng **replay** (stream giữ dữ liệu trong thời gian retention; cần đặt retention đủ dài). Firehose không làm được việc này.
- **Bẫy**: trên đề thi, "xóa dữ liệu khỏi stream" không là thao tác có sẵn: dữ liệu chỉ biến mất khi hết hạn. KPL = thư viện phía producer (gom batch, nén); KCL = thư viện phía consumer (chia shard giữa nhiều worker, checkpoint trong DynamoDB). Đừng nhầm hai tên.

### Slide 300 · Kinesis Data Streams – Capacity Modes
![Slide 300](images/slide-0300.png)

**🎙️ Theo bài giảng**
- **Provisioned**: chọn số **shard**. Mỗi shard ghi vào **1 MB/s hoặc 1000 record/s**, đọc ra **2 MB/s**. Ví dụ 10.000 record/s hoặc 10 MB/s cần 10 shard. Scale thủ công, theo dõi throughput; trả theo shard-giờ.
- **On-demand**: không cần cấp phát; mặc định khoảng 4 MB/s hoặc 4000 record/s vào, tự scale theo throughput quan sát trong **30 ngày** gần nhất; trả theo stream-giờ cộng dữ liệu vào/ra.

**➕ Bổ sung**
- **Hiểu sâu hơn**: provisioned giống thuê số làn đường cố định, on-demand giống đường tự mở rộng theo xe. Khi vượt dung lượng shard, producer nhận `ProvisionedThroughputExceededException` và phải thử lại (retry với backoff). Với provisioned, bạn tách (split) shard để thêm dung lượng, gộp (merge) để giảm.
- **Ví dụ**: phép tính số shard khi ghi 5 MB/s và 3.000 record/s: theo MB cần 5 shard, theo record cần 3 shard → chọn mức lớn hơn = **5 shard**. Nếu ba consumer dùng chung (shared) đọc, mỗi shard chỉ có 2 MB/s đọc chia cho cả ba; muốn mỗi consumer đủ 2 MB/s riêng thì dùng **enhanced fan-out**.
- **Tình huống thi**: "Traffic khó đoán, không muốn quản lý số shard." → **On-demand**. "Traffic ổn định, biết trước, muốn tối ưu chi phí" → **Provisioned**.
- **So sánh**:

| | Provisioned | On-demand |
|---|---|---|
| Quản lý shard | Bạn | AWS |
| Scale | Thủ công | Tự động |
| Trả tiền | Shard-giờ | Stream-giờ + GB vào/ra |
| Hợp với | Tải ổn định | Tải biến động |

## Bài: [SAA/DVA] Amazon Kinesis Data Streams - Hands On

### Các bước demo chính
- Tạo stream `DemoStream`. Console có On-demand (tối đa 200 MB/s và 200.000 record/s ghi; đọc 400 MB/s mỗi consumer với enhanced fan-out) và Provisioned (có Shard estimator). Demo dùng 1 shard (1 MB/s ghi, 2 MB/s đọc), rẻ nhất, vẫn tốn một ít tiền (~$0.015/shard-giờ) nên xóa sớm.
- Tab Applications gợi ý producer: Kinesis Agent, SDK (mức thấp), KPL (mức cao). Consumer: Data Analytics, Firehose, KCL, Lambda. Có thể scale số shard và cấu hình enhanced fan-out ở đây.
- Mở **CloudShell** (có sẵn IAM credential và region). `aws --version`: v2 dùng cú pháp có `--cli-binary-format raw-in-base64-out`.
- **Gửi**: `aws kinesis put-record --stream-name DemoStream --partition-key user1 --data "user signup" --cli-binary-format raw-in-base64-out`; kết quả trả shardId và sequence number. Gửi thêm vài record.
- **Đọc**: `describe-stream` lấy shard ID → `get-shard-iterator` với `--shard-iterator-type TRIM_HORIZON` (đọc từ đầu stream) → `get-records` với ShardIterator.
- Dữ liệu trả về là **base64**; decode ra "user signup"... Kết quả có `NextShardIterator` để đọc tiếp.
- Đây là cách đọc mức thấp (shared consumption, không enhanced fan-out); với KCL thư viện lo hết. Giữ stream lại cho bài Firehose.

**➕ Bổ sung**
- `get-shard-iterator` còn có `LATEST` (chỉ record mới), `AT_TIMESTAMP`, `AT_SEQUENCE_NUMBER`. `TRIM_HORIZON` dùng khi muốn đọc lại từ record cũ nhất còn giữ. Shard iterator có hạn dùng ngắn, hết hạn thì lấy cái mới.
- Để giải mã base64 trong CloudShell: `echo '<data>' | base64 --decode`.
- Nhớ xóa stream sau demo nếu không tiếp tục bài Firehose, vì shard tốn tiền theo giờ dù không có dữ liệu.

## Bài: [SAA/DVA] Amazon Data Firehose

### Slide 301 · Amazon Data Firehose
![Slide 301](images/slide-0301.png)

**🎙️ Theo bài giảng**
- Đưa dữ liệu từ nguồn tới đích. **Nguồn**: ứng dụng/SDK, Kinesis Agent, hoặc Firehose tự kéo từ Kinesis Data Streams, CloudWatch Logs và Events, AWS IoT.
- Có thể **transform bằng Lambda** (ví dụ đổi format), rồi gom vào **buffer** và flush theo đợt.
- **Đích AWS**: S3, Redshift, OpenSearch. **Đối tác**: Datadog, Splunk, New Relic, MongoDB. **HTTP endpoint** tự chọn. Có thể ghi toàn bộ hoặc chỉ dữ liệu lỗi sang S3 backup.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Firehose là "ống dẫn" từ nguồn đến kho. Bạn không viết consumer, không quản lý server hay shard. Nó gom dữ liệu vào buffer, (tùy chọn) đưa qua Lambda để biến đổi, rồi ghi đến đích. Record không biến đổi được hoặc lỗi giao sẽ được lưu ở S3 để không mất.
- **Ví dụ**: gom log CloudWatch Logs từ nhiều account để đổ vào S3 dạng nén, sau đó dùng Athena truy vấn. Hoặc đẩy log ứng dụng sang Splunk/OpenSearch để tìm kiếm.
- **Tình huống thi**: "Ghi dữ liệu streaming vào S3 và Redshift, ít việc quản trị nhất, không cần real-time tuyệt đối." → **Firehose**. Viết consumer KCL trên EC2 để đẩy vào S3 là thừa công.
- **Bẫy**: Firehose có 3 đích AWS cần nhớ (S3, Redshift, OpenSearch). Redshift được nạp qua S3 trung gian (COPY), không ghi trực tiếp.

### Slide 302 · Amazon Data Firehose
![Slide 302](images/slide-0302.png)

**🎙️ Theo bài giảng**
- Trước đây tên Kinesis Data Firehose, nay là Amazon Data Firehose vì làm nhiều hơn Kinesis.
- Fully managed, serverless, tự scale, trả theo mức dùng.
- **Near real-time** vì có buffer theo kích thước/thời gian; từ khóa trong đề thi trỏ tới Firehose.
- Hỗ trợ CSV, JSON, Parquet, Avro, text, binary. Chuyển sang **Parquet/ORC**, nén **GZIP/Snappy**. Chuyển đổi tùy chỉnh (ví dụ CSV → JSON) dùng Lambda.

**➕ Bổ sung**
- **Hiểu sâu hơn**: "near real-time" nghĩa là có độ trễ vài chuục giây tới vài phút, vì Firehose chờ buffer đầy (theo MB) hoặc hết thời gian (theo giây) mới ghi. Cho nên nó không phải lựa chọn đúng khi đề yêu cầu phản hồi dưới 1 giây. Đổi sang Parquet/ORC (định dạng cột) giúp Athena quét ít dữ liệu hơn nên rẻ và nhanh hơn.
- **Ví dụ**: Firehose nhận JSON, dùng Glue Data Catalog để chuyển sang Parquet, nén Snappy, ghi vào S3 theo prefix ngày. Athena truy vấn phần dữ liệu này với chi phí thấp hơn so với JSON thô.
- **Tình huống thi**: "Cần biến đổi CSV thành JSON trước khi lưu vào S3." → bật **Lambda transform** trong Firehose. Chuyển đổi kiểu Parquet/ORC là tính năng có sẵn, không cần Lambda.
- **Bẫy**: không nhầm Firehose (ghi đích, near real-time, không lưu) với Data Streams (real-time, lưu để replay).

### Slide 303 · Kinesis Data Streams vs Amazon Data Firehose
![Slide 303](images/slide-0303.png)

**🎙️ Theo bài giảng**
- **Data Streams**: thu thập streaming, tự viết producer/consumer, real-time, 2 mode (provisioned/on-demand), lưu tới 1 năm, có replay.
- **Firehose**: nạp dữ liệu vào đích (S3, Redshift, OpenSearch...), fully managed, near real-time, tự scale, **không lưu dữ liệu, không replay**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: chọn theo câu hỏi "ai xử lý dữ liệu?". Nếu bạn cần tự viết logic đọc, cần độ trễ thấp, nhiều consumer, hoặc phát lại dữ liệu → Data Streams. Nếu chỉ cần "đổ vào S3/Redshift/OpenSearch" không phải viết code → Firehose. Hai dịch vụ hay đi cùng nhau: Data Streams đứng trước, Firehose làm một consumer để lưu lại vào S3.
- **Ví dụ**: IoT gửi dữ liệu vào Data Streams. Lambda tính cảnh báo tức thời, Firehose lưu bản gốc vào S3 cho phân tích sau.
- **Tình huống thi**: "Nhận dữ liệu, tự động đổ vào S3, không cần quản lý shard, không cần đọc lại." → **Firehose**. "Cần đọc lại dữ liệu từ 3 ngày trước" → **Data Streams**.
- **So sánh**:

| | Data Streams | Firehose |
|---|---|---|
| Độ trễ | Real-time | Near real-time |
| Consumer | Tự viết | Không cần (có đích sẵn) |
| Lưu trữ/replay | Có (tới 365 ngày) | Không |
| Scale | Shard (hoặc on-demand) | Tự động |

## Bài: [SAA/DVA] Amazon Data Firehose - Hands On

### Các bước demo chính
- Tạo **delivery stream**: nguồn là Kinesis Data Stream `DemoStream` (còn có Direct PUT, CloudWatch, IoT Core, EventBridge...), đích **S3** (cần nhớ 3 đích chính: S3, Redshift, OpenSearch).
- Tùy chọn **Transform with Lambda** (lọc, giải nén, chuyển đổi) và **Convert record format** sang Parquet/ORC.
- Chọn S3 bucket; có thể đặt prefix, error output prefix, dynamic partitioning (demo tắt hết).
- **Buffer hints**: mặc định 5 MB (có thể tới 128 MB) và **buffer interval** 60–900 giây (mặc định 300); một điều kiện đạt thì flush. Demo chọn 1 MB và 60 giây để thấy kết quả nhanh.
- Có thể bật nén (GZIP, Snappy, Zip, Hadoop-compatible Snappy) và mã hóa. Firehose tự tạo **IAM role** để ghi S3 và đọc từ Kinesis Data Stream. Log lỗi gửi CloudWatch Logs.
- **Gotcha**: phải gửi dữ liệu **mới** vào stream sau khi tạo Firehose. Gửi 3 record bằng CloudShell, chờ hơn 60 giây thì S3 xuất hiện object (phân vùng theo ngày), một file chứa 3 record.
- **Dọn dẹp**: xóa delivery stream trước, rồi xóa `DemoStream` (để chạy sẽ tốn tiền mỗi giờ).

**➕ Bổ sung**
- Khi nguồn là Kinesis Data Stream, Firehose đọc như một consumer, nên bạn không phải viết code. Thời gian trễ phụ thuộc buffer bạn đặt: buffer nhỏ = dữ liệu tới S3 sớm nhưng nhiều file nhỏ; buffer lớn = ít file lớn, phù hợp Athena hơn.
- Nếu S3 không có object, kiểm tra theo thứ tự: đã gửi record mới chưa, đã qua buffer interval chưa, IAM role có quyền ghi bucket, và log lỗi trong CloudWatch Logs.

## Bài: [SAA/DVA] Amazon Managed Service for Apache Flink

### Slide 304 · Amazon Managed Service for Apache Flink
![Slide 304](images/slide-0304.png)

**🎙️ Theo bài giảng**
- Trước đây là Kinesis Data Analytics for Apache Flink. Flink là framework (Java, SQL, Scala) xử lý data stream real-time.
- Đọc từ **Kinesis Data Streams** hoặc **Amazon MSK** (Managed Kafka).
- AWS cấp compute, cho tính toán song song, tự scale, và quản lý backup ứng dụng bằng **checkpoint** và **snapshot**. Dùng mọi tính năng lập trình của Flink để biến đổi dữ liệu.
- Bẫy thi: Flink đọc được Kinesis Data Streams nhưng **không đọc được Amazon Data Firehose**.
- Chỉ dùng cho streaming.

**➕ Bổ sung**
- **Hiểu sâu hơn**: Data Streams và Firehose chủ yếu *chuyển* dữ liệu. Khi bạn cần *phân tích ngay trên dòng chảy* (cửa sổ thời gian, tổng hợp, phát hiện bất thường, join nhiều stream) thì dùng Flink. Flink giữ *state* (ví dụ tổng đang tích lũy), nên checkpoint/snapshot giúp khôi phục state khi ứng dụng lỗi mà không tính lại từ đầu.
- **Ví dụ**: sàn giao dịch cần tính giá trung bình mỗi mã cổ phiếu theo cửa sổ trượt 1 phút, cập nhật mỗi giây, rồi ghi kết quả sang Data Stream khác hoặc S3. Đây là bài toán của Flink, không phải Firehose.
- **Tình huống thi**: "Phân tích real-time theo cửa sổ thời gian trên dữ liệu từ Kinesis Data Streams, viết bằng SQL/Java." → **Managed Service for Apache Flink**. Firehose chỉ gom và giao, không phân tích phức tạp; "Flink đọc từ Firehose" là đáp án bẫy vì không được.
- **So sánh**: Lambda = xử lý từng batch ngắn, đơn giản. Flink = xử lý có trạng thái, cửa sổ, thông lượng lớn. Nguồn đọc được: Kinesis Data Streams, MSK.

## Bài: [SAA] Amazon Managed Service for Apache Flink - Hands On

### Các bước demo chính
- Trong Kinesis console có 2 lựa chọn Flink: **Streaming application** (chọn runtime version, upload ứng dụng, giám sát qua Flink dashboard) và **Studio notebook** cho phân tích nhanh một lần.
- **SQL applications (legacy)** ở thanh bên trái, dùng để đọc từ Firehose; hiện khuyên dùng Studio và Flink. Chỉ xem tổng quan, thi không cần biết sâu.

**➕ Bổ sung**
- Ghi nhớ nhanh: Studio notebook = khám phá dữ liệu tương tác; Streaming application = chạy production liên tục.
- Không tạo application trong demo nếu chưa cần, vì Flink tính tiền theo thời gian chạy (KPU), nhất là khi để quên.

---
## Bài: [SAA/DVA/SOA] Route 53 - Overview (slide 305–309)

### Slide 305 · Amazon Route 53
![Slide 305](images/slide-0305.png)

**🎙️ Theo bài giảng**
- Route 53 là DNS **authoritative**, availability cao, scale tốt, fully managed. "Authoritative" nghĩa là khách hàng tự cập nhật được record, toàn quyền kiểm soát.
- Ví dụ: client muốn vào `example.com`, EC2 chỉ có public IP. Ta ghi record vào **hosted zone** của Route 53, client hỏi thì Route 53 trả IP, client kết nối thẳng vào EC2.
- Route 53 còn là **domain registrar** (đăng ký domain ngay trên đó, sẽ làm trong phần demo).
- Có tính năng **health check** cho tài nguyên.
- Là dịch vụ AWS duy nhất cam kết **SLA 100% availability**.
- Tên "53" lấy từ port 53 truyền thống của DNS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- DNS giống danh bạ điện thoại: bạn nhớ tên (`example.com`), danh bạ trả số (IP). Route 53 là cuốn danh bạ do bạn tự viết và AWS lo vận hành.
- Luồng thực tế: trình duyệt hỏi **DNS resolver** (thường của ISP) → resolver hỏi Route 53 (nơi giữ bản ghi gốc) → nhận IP → resolver cache theo **TTL** → trình duyệt kết nối tới IP.
- Route 53 làm ba việc tách biệt: (1) đăng ký domain, (2) host DNS (hosted zone + record), (3) health check. Có thể dùng riêng từng việc, ví dụ domain mua ở nơi khác nhưng DNS đặt ở Route 53 (đổi NS record tại registrar).

**Ví dụ**
- Công ty có web chạy trên ALB. Tạo hosted zone `shop.com`, thêm Alias A record `shop.com` → ALB. Người dùng gõ `shop.com` là vào đúng ALB, khi ALB đổi IP thì không phải sửa gì.

**Tình huống thi**
- Câu hỏi: cần dịch vụ DNS managed, route theo health của endpoint và có SLA 100%. Chọn gì? → **Route 53**. Sai: CloudFront (CDN, không phải DNS), ELB (chỉ cân bằng tải trong một region), Global Accelerator (dùng anycast IP, không phải DNS).

**Bẫy thường gặp**
- Route 53 **không** phải CDN và không tự cân bằng tải theo thời gian thực: nó chỉ trả lời DNS khác nhau, còn client cache theo TTL.
- Health check của Route 53 là tính năng riêng, không thay thế health check của ELB/ASG.

---

### Slide 306 · Route 53 – Records
![Slide 306](images/slide-0306.png)

**🎙️ Theo bài giảng**
- Record định nghĩa cách route traffic cho một domain. Mỗi record gồm: domain/subdomain (vd `example.com`), record type (A, AAAA...), value (vd IP), routing policy (cách Route 53 trả lời query), TTL (thời gian record được cache ở DNS resolver).
- Phải biết cho kỳ thi: **A, AAAA, CNAME, NS**. Các loại nâng cao (CAA, DS, MX, NAPTR, PTR, SOA, TXT, SPF, SRV) không cần nhớ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hãy coi một record là một dòng trong bảng: *tên + loại + giá trị + TTL + (policy)*. Query DNS khớp theo **tên và loại** rồi Route 53 trả giá trị.
- **TTL** là đòn bẩy quan trọng. TTL cao (vd 86400s) giảm số query và chi phí nhưng khi đổi IP, người dùng vẫn nhận IP cũ đến hết TTL. TTL thấp (60s) đổi nhanh nhưng nhiều query hơn. Trước khi migrate/failover, hãy hạ TTL từ trước.
- **Routing policy** chỉ quyết định *chọn record nào để trả*, không phải proxy traffic.

**Ví dụ (CLI tạo record A)**
```bash
aws route53 change-resource-record-sets --hosted-zone-id Z123ABC \
  --change-batch '{"Changes":[{"Action":"UPSERT","ResourceRecordSet":{
    "Name":"app.example.com","Type":"A","TTL":60,
    "ResourceRecords":[{"Value":"203.0.113.10"}]}}]}'
```
- `UPSERT` = tạo mới nếu chưa có, ghi đè nếu đã có.

**Tình huống thi**
- Sau khi đổi IP của web server, một số người dùng vẫn vào IP cũ cả giờ. Nguyên nhân? → **TTL** cũ còn cao nên resolver còn cache. Cách tránh: hạ TTL trước khi đổi. Sai: "Route 53 chưa đồng bộ" (Route 53 cập nhật nhanh, vấn đề nằm ở cache phía resolver).

---

### Slide 307 · Route 53 – Record Types
![Slide 307](images/slide-0307.png)

**🎙️ Theo bài giảng**
- **A**: hostname → IPv4. **AAAA**: hostname → IPv6.
- **CNAME**: hostname → hostname khác; đích phải có record A hoặc AAAA. **Không tạo được CNAME cho zone apex** (top node của namespace): không có CNAME cho `example.com` nhưng có cho `www.example.com`. Cách xử lý sẽ học ở bài sau.
- **NS**: tên/IP các name server của hosted zone, quyết định traffic tới domain được route thế nào.

**➕ Bổ sung**
- Với zone apex, dùng **Alias record** (A/AAAA trỏ tới ALB, CloudFront, S3 website...) thay cho CNAME; query tới AWS resource qua Alias không tính phí.

**Hiểu sâu hơn**
- Lý do không có CNAME ở apex: theo chuẩn DNS, apex bắt buộc có record SOA và NS, mà CNAME không được tồn tại cùng record khác cùng tên. Vì vậy `example.com` không thể là CNAME.
- Alias là phần mở rộng riêng của Route 53: trông như A/AAAA nhưng trỏ tới AWS resource; Route 53 tự theo dõi IP thay đổi của resource đó. Alias không có TTL tự đặt (dùng TTL của resource) và có thể kết hợp **Evaluate Target Health**.

**Ví dụ**
```text
www.example.com   CNAME   d111abc.cloudfront.net   (OK, không phải apex)
example.com       A-Alias d111abc.cloudfront.net   (apex phải dùng Alias)
```

**Tình huống thi**
- Cần `example.com` (không phải `www`) trỏ tới ALB, chi phí thấp nhất. → **Alias A record**. Sai: CNAME (không được ở apex), A record với IP của ALB (IP ALB thay đổi), tự dựng reverse proxy (thừa).

**So sánh CNAME và Alias**

| | CNAME | Alias |
|---|---|---|
| Dùng ở apex | Không | Có |
| Đích | Bất kỳ hostname | Chỉ một số AWS resource (ELB, CloudFront, S3 website, API Gateway...) |
| Phí query | Tính phí | Miễn phí khi trỏ AWS resource |
| Không trỏ được | | EC2 DNS name |

---

### Slide 308 · Route 53 – Hosted Zones
![Slide 308](images/slide-0308.png)

**🎙️ Theo bài giảng**
- Hosted zone là container chứa record, định nghĩa cách route traffic cho một domain và subdomain của nó.
- **Public hosted zone**: cho domain công khai (vd `application1.mypublicdomain.com`), trả lời query từ client trên internet.
- **Private hosted zone**: cho tên miền nội bộ (vd `application1.company.internal`), chỉ resolve được từ bên trong **VPC** được gắn.
- Chi phí: mỗi hosted zone **$0.50/tháng**; đăng ký domain tối thiểu khoảng **$12/năm**, nên phần demo không miễn phí.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hosted zone là "hồ sơ" của một domain trong Route 53. Khi tạo, Route 53 cấp sẵn 4 name server (NS record) và một SOA. Muốn DNS hoạt động, domain phải được **delegate** tới 4 NS này (nếu mua domain ở nơi khác, sửa NS tại registrar).
- Private hosted zone cần gắn với một hoặc nhiều VPC, và VPC phải bật **enableDnsHostnames** và **enableDnsSupport**. Có thể gắn VPC khác account/region.

**Ví dụ**
- Công ty chạy `app.corp.internal` trong VPC. Tạo private hosted zone `corp.internal`, gắn VPC production. EC2 trong VPC resolve được, còn máy ngoài internet thì không.

**Tình huống thi**
- Có thể dùng cùng một tên miền ở hai nơi: người dùng internet thấy IP public, nhân viên trong VPC thấy IP private? → **Split-view DNS**: tạo public và private hosted zone cùng tên, VPC sẽ ưu tiên private zone. Sai: một hosted zone duy nhất với hai record (không phân biệt được nguồn query).

**Bẫy**
- Tạo hosted zone xong mà domain vẫn không resolve: thường do chưa cập nhật NS ở registrar.
- Xoá hosted zone rồi tạo lại sẽ có bộ NS **khác**, phải cập nhật lại ở registrar.

---

### Slide 309 · Route 53 – Public vs. Private Hosted Zones
![Slide 309](images/slide-0309.png)

**🎙️ Theo bài giảng**
- Public hosted zone trả lời client công khai: trình duyệt hỏi `example.com` thì nhận IP.
- Private hosted zone dùng trong VPC để đặt tên cho tài nguyên riêng: `webapp.example.internal`, `api.example.internal`, `db.example.internal`. EC2 hỏi `api.example.internal` thì nhận private IP `10.0.0.10`; rồi gọi tiếp database bằng tên nội bộ.
- Hai loại hoạt động giống nhau; khác ở chỗ public cho mọi người trên internet query, private chỉ query được từ bên trong VPC.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Lợi ích của tên nội bộ: app cấu hình `db.example.internal` thay vì IP. Khi thay DB (restore, failover), chỉ sửa record, không phải build lại app.
- Query vào private zone đi qua **Route 53 Resolver** (địa chỉ VPC+2, ví dụ `10.0.0.2`) của VPC.

**So sánh**

| | Public | Private |
|---|---|---|
| Ai query được | Mọi nơi trên internet | Chỉ VPC được gắn |
| Health check | Kiểm tra được endpoint public | Health checker nằm ngoài VPC nên không tới được private IP; dùng CloudWatch alarm làm health check |
| Dùng cho | Website, API công khai | Tên cho DB, service nội bộ |

**Tình huống thi**
- EC2 trong VPC không resolve được tên của private hosted zone. Kiểm tra gì? → VPC đã được **associate** với zone chưa, và `enableDnsSupport`/`enableDnsHostnames` đã bật chưa. Sai: mở security group port 53 (resolver của VPC không bị SG chặn theo cách này) hay tạo thêm public zone.

---

## Bài: [SAA/DVA/SOA] Route 53 - Routing Policy - Weighted (slide 310)

### Slide 310 · Routing Policies – Weighted
![Slide 310](images/slide-0310.png)

**🎙️ Theo bài giảng**
- Weighted routing: điều khiển % request tới từng resource bằng **weight** tương đối. Ví dụ 3 EC2 với weight 70/20/10 → 70%, 20%, 10% DNS response.
- Tỷ lệ = weight của record / tổng weight của mọi record cùng tên. Tổng **không cần bằng 100**.
- Các record phải có **cùng name và type**; có thể gắn health check.
- Use case: load balancing (cả giữa các region), thử phiên bản ứng dụng mới bằng lượng traffic nhỏ.
- Weight = 0: ngừng gửi traffic tới resource đó. Nếu **tất cả** record đều weight 0 thì các record được trả với xác suất bằng nhau.

**➕ Bổ sung**
- Record có health check fail sẽ bị loại khỏi câu trả lời.

**Hiểu sâu hơn**
- Weighted hoạt động ở mức **DNS response**, không phải từng request HTTP. Mỗi lần resolver hỏi, Route 53 tung "xúc xắc" theo weight. Resolver sau đó cache theo TTL nên tỷ lệ thực tế chỉ đúng khi có nhiều client/resolver khác nhau.
- Dùng cho **canary / blue-green qua DNS**: đặt bản cũ weight 95, bản mới weight 5, quan sát lỗi, rồi tăng dần. Muốn rollback thì đặt bản mới weight 0.

**Ví dụ**
```text
api.example.com  A  203.0.113.10  weight 95  id=v1
api.example.com  A  203.0.113.20  weight 5   id=v2
```
- v2 nhận 5/(95+5) = 5% query.

**Tình huống thi**
- Muốn đưa 10% người dùng sang phiên bản mới của ứng dụng trên ALB riêng, chỉnh được từng bước. → Route 53 **Weighted** (hoặc weighted target group của ALB nếu cùng một ALB). Sai: Latency (dựa vị trí), Failover (chỉ active-passive), Geolocation (theo quốc gia).

**Bẫy**
- Weight không phải phần trăm: 1 và 3 cho 25%/75%.
- Một record weight 0 cùng các record khác weight > 0 thì nhận 0% traffic; chỉ khi **tất cả** bằng 0 mới chia đều.

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo 3 record A cùng tên `weighted.<domain>`, routing policy Weighted: ap-southeast-1 weight 10, us-east-1 weight 70, eu-central-1 weight 20. Mỗi record có **Record ID** riêng để phân biệt trong nhóm weighted.
- TTL đặt rất thấp (3 giây) chỉ để demo; thực tế không dùng.
- Khác simple record (một record nhiều value): ở đây có 3 record, mỗi record một value.
- Refresh trình duyệt hoặc chạy `dig` nhiều lần: phần lớn ra us-east-1, thỉnh thoảng ra eu-central-1 hoặc ap-southeast-1.

- Mẹo: dùng `dig weighted.<domain> +short` lặp nhiều lần (hoặc `nslookup`) để thấy phân bố; trình duyệt có cache riêng nên đôi khi không đổi.
- Record ID (SetIdentifier) phải **duy nhất** trong nhóm cùng name+type.

---

## Bài: [SAA/DVA/SOA] Route 53 - Routing Policy - Latency (slide 311)

### Slide 311 · Routing Policies – Latency-based
![Slide 311](images/slide-0311.png)

**🎙️ Theo bài giảng**
- Chuyển người dùng tới resource có **độ trễ thấp nhất** (gần nhất), hữu ích khi latency là ưu tiên chính.
- Latency đo dựa trên tốc độ kết nối từ user tới AWS region được khai báo trong record. Vd user ở Đức mà latency tới US thấp nhất thì bị chuyển sang US.
- Kết hợp được với health check (có khả năng failover).
- Ví dụ: ALB ở us-east-1 và ap-southeast-1; user nào có latency thấp hơn tới ALB nào thì vào ALB đó.

**➕ Bổ sung**

**Hiểu sâu hơn**
- AWS giữ bảng đo latency giữa các khối mạng (IP của resolver/user) và từng region. Khi query tới, Route 53 so latency của người hỏi tới các region có record, rồi trả record của region nhanh nhất.
- "Gần nhất về địa lý" không phải lúc nào cũng "nhanh nhất về mạng". Latency routing chọn theo số đo, không theo khoảng cách địa lý.

**Ví dụ**
- App game có ALB ở `us-east-1` và `ap-northeast-1`. Tạo hai Alias A record `play.example.com`, mỗi record gắn Region tương ứng. Người chơi ở Tokyo thường được trả ALB Tokyo; người ở New York được trả ALB us-east-1.

**Tình huống thi**
- Ứng dụng đặt ở nhiều region, yêu cầu người dùng luôn có phản hồi nhanh nhất. → **Latency routing**. Sai: Geolocation (theo quốc gia, dùng cho tuân thủ/ngôn ngữ, không đảm bảo nhanh nhất), Geoproximity (theo khoảng cách và bias, cần Traffic Flow), Weighted (chia tỷ lệ cố định).

**So sánh nhanh**

| Policy | Chọn theo |
|---|---|
| Latency | Độ trễ đo được tới region |
| Geolocation | Vị trí người dùng (lục địa/quốc gia/bang) |
| Weighted | Tỷ lệ weight |
| Failover | Health check, active-passive |

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo 3 record A tên `latency.<domain>`, routing policy Latency, mỗi record phải **chỉ định Region** (ap-southeast-1, us-east-1, eu-central-1) và một Record ID.
- Lý do phải chọn region thủ công: nhập IP thô thì AWS không tự biết IP đó là EC2 ở region nào.
- `dig` từ CloudShell (đang ở eu-central-1) luôn ra IP eu-central-1. Dùng VPN đổi vị trí (Canada → ra US; Hong Kong → ra ap-southeast-1) để thấy record đổi theo; đổi vị trí cũng xoá cache DNS local nên thấy giá trị mới ngay.

- Nếu dùng Alias tới ELB thì Route 53 suy ra region của ELB, nhưng record vẫn cần khai báo Region cho latency.
- Có thể kết hợp health check: nếu region nhanh nhất unhealthy, Route 53 trả region nhanh nhất kế tiếp.

---

## Bài: [SAA/DVA/SOA] Route 53 - Routing Policy - Failover (slide 312)

### Slide 312 · Routing Policies – Failover (Active-Passive)
![Slide 312](images/slide-0312.png)

**🎙️ Theo bài giảng**
- Có một EC2 **primary** và một EC2 **secondary** (disaster recovery). Record primary **bắt buộc** gắn health check; health check unhealthy thì Route 53 tự trả record secondary.
- Secondary có thể gắn health check, không bắt buộc. Chỉ có **một primary và một secondary**.
- Client luôn nhận record đang healthy.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Health checker của Route 53 là các điểm kiểm tra phân tán trên thế giới, gửi request (HTTP/HTTPS/TCP) tới endpoint theo chu kỳ (30s mặc định, hoặc 10s nếu chọn fast). Endpoint được coi là healthy khi đủ tỷ lệ checker báo OK (mặc định trên 18%).
- Có 3 loại health check: kiểm tra **endpoint**, kiểm tra **calculated** (gộp nhiều health check khác bằng AND/OR/NOT), và kiểm tra theo **CloudWatch alarm** (dùng cho tài nguyên private).
- Thời gian failover thực tế = thời gian phát hiện lỗi + TTL còn lại ở cache của client. TTL thấp giúp failover nhanh hơn.

**Ví dụ**
- Website chính chạy ở `eu-central-1` (primary), trang tĩnh "bảo trì" trên S3 hoặc bản sao ở `us-east-1` (secondary). Khi primary chết, người dùng tự động thấy bản dự phòng sau vài phút.

**Tình huống thi**
- Primary là ALB trong VPC, cần failover sang site tĩnh S3 mà không cần can thiệp tay. → Failover routing với **Alias + Evaluate Target Health** cho primary, secondary là Alias tới S3 website. Sai: Weighted với weight 0 (không tự chuyển khi lỗi), Latency (không có khái niệm primary/secondary).
- Resource là **private** (EC2 trong private subnet), health checker không tới được. → Dùng **CloudWatch alarm** làm health check (alarm theo metric của resource), không phải endpoint health check.

**Bẫy**
- Primary không có health check thì Route 53 không biết khi nào failover.
- Chỉ **một** primary và **một** secondary; muốn nhiều endpoint cùng healthy thì dùng Multivalue Answer hoặc Weighted.

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo record A `failover.<domain>`: primary trỏ EC2 eu-central-1 (kèm health check, TTL 60s), secondary trỏ EC2 us-east-1 (health check tuỳ chọn).
- Gây lỗi: xoá rule port 80 khỏi inbound của security group để health checker không tới được instance.
- Health check chuyển unhealthy (xem trong tab Monitoring), refresh URL thì kết quả chuyển sang us-east-1.
- Khôi phục: thêm lại rule HTTP, health check pass lại và traffic quay về primary.

- Security group của endpoint phải cho phép dải IP của health checker Route 53 (lấy từ `ip-ranges.json`, service `ROUTE53_HEALTHCHECKS`), nếu không health check sẽ luôn fail dù app khoẻ.
- Sau khi sửa lỗi cần chờ vài chu kỳ check, cộng TTL, rồi client mới quay lại primary.

---

## Bài: [SAA/DVA/SOA] RDS Read Replicas vs. Multi-AZ (slide 313–317)

### Slide 313 · RDS Read Replicas for read scalability
![Slide 313](images/slide-0313.png)

**🎙️ Theo bài giảng**
- Read Replica dùng để **scale read** khi DB chính không chịu nổi lượng request. Tối đa **15 replica**, cùng AZ, khác AZ hoặc khác region.
- Replication **asynchronous** → đọc là **eventually consistent** (đọc từ replica trước khi kịp đồng bộ có thể ra dữ liệu cũ).
- Replica có thể được **promote** thành database độc lập (thoát khỏi replication, có vòng đời riêng, nhận write).
- Ứng dụng phải tự cập nhật connection string để dùng danh sách replica.

**➕ Bổ sung**

**Hiểu sâu hơn**
- RDS ghi thay đổi từ DB chính (source) và gửi sang replica để replica "phát lại" (cơ chế tuỳ engine). Vì không chờ replica xác nhận nên ghi vào source vẫn nhanh, đổi lại có **replica lag**.
- Theo dõi bằng metric CloudWatch `ReplicaLag`. Lag cao nghĩa là người đọc replica thấy dữ liệu cũ hơn.
- Muốn dùng Read Replica, source phải bật **automated backups** (retention > 0).
- Replica có endpoint riêng; RDS không tự cân bằng tải giữa các replica như Aurora reader endpoint (với RDS, app hoặc RDS Proxy/Route 53 weighted tự chia).

**Ví dụ**
```bash
aws rds create-db-instance-read-replica \
  --db-instance-identifier mydb-replica1 \
  --source-db-instance-identifier mydb
```

**Tình huống thi**
- Ứng dụng đọc nhiều, DB CPU cao, chấp nhận dữ liệu hơi cũ vài giây. → Thêm **Read Replica**. Sai: Multi-AZ (standby không nhận read), tăng IOPS chưa chắc giải quyết CPU/đọc, ElastiCache (cũng đúng nhưng phải sửa code; câu hỏi nếu nhấn mạnh "RDS và ít thay đổi code" thì Read Replica).

**Bẫy**
- "Read replica có thể cho đọc dữ liệu strongly consistent" là sai, chỉ eventually consistent.
- Promote replica là thao tác **một chiều**, không quay lại làm replica.

---

### Slide 314 · RDS Read Replicas – Use Cases
![Slide 314](images/slide-0314.png)

**🎙️ Theo bài giảng**
- Tình huống: production DB đang chạy tải bình thường, team mới muốn chạy reporting/analytics. Nếu cắm thẳng vào DB chính sẽ làm chậm production.
- Giải pháp: tạo Read Replica cho workload mới; production không bị ảnh hưởng.
- Replica chỉ dành cho **SELECT** (đọc), không dùng INSERT/UPDATE/DELETE.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Query báo cáo thường nặng (quét bảng lớn, JOIN, GROUP BY) và chạy lâu, dễ chiếm CPU/IO của DB chính. Đẩy sang replica cô lập tải này; nếu replica quá tải, production vẫn ổn.

**Ví dụ**
- Công ty thương mại điện tử: DB chính xử lý đơn hàng. Team BI tạo replica `orders-reporting` và trỏ công cụ báo cáo vào endpoint của replica.

**Tình huống thi**
- Team analytics chạy query nặng làm chậm app production, yêu cầu **không đổi kiến trúc app**. → Tạo **Read Replica** cho analytics. Sai: nâng instance DB chính (tốn kém, vẫn tranh tài nguyên), Multi-AZ (standby không đọc được).

**So sánh nhanh**
- Cần báo cáo/đọc nhiều → Read Replica. Cần chịu lỗi AZ → Multi-AZ.

---

### Slide 315 · RDS Read Replicas – Network Cost
![Slide 315](images/slide-0315.png)

**🎙️ Theo bài giảng**
- Thông thường traffic giữa các AZ bị tính phí, nhưng dịch vụ managed có ngoại lệ: replication Read Replica **cùng region** (khác AZ, vd us-east-1a → us-east-1b) là **miễn phí**.
- Replica **cross-region** (vd us-east-1 → eu-west-1) thì có phí network cho traffic replication.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Với EC2 tự quản, truyền dữ liệu giữa AZ bị tính phí theo GB. RDS là ngoại lệ cho replication nội bộ cùng region nên bạn có thể đặt replica ở AZ khác để tăng độ sẵn sàng mà không tốn phí transfer đó.

**Ví dụ**
- Replica ở `us-east-1b` cho source `us-east-1a`: không phí data transfer cho replication. Replica ở `eu-west-1` cho source `us-east-1`: tính phí inter-region theo lượng dữ liệu replicate.

**Tình huống thi**
- Cần giảm chi phí network khi dùng Read Replica. → Đặt replica **cùng region** (khác AZ nếu cần). Sai: chuyển sang cross-region để "gần người dùng hơn" nếu mục tiêu chỉ là giảm chi phí.

---

### Slide 316 · RDS Multi AZ (Disaster Recovery)
![Slide 316](images/slide-0316.png)

**🎙️ Theo bài giảng**
- Multi-AZ chủ yếu để **DR/high availability**: Master ở AZ A, standby ở AZ B, replication **synchronous** (ghi ở Master phải được ghi sang standby mới hoàn tất).
- Ứng dụng dùng **một DNS name**; khi lỗi (mất AZ, mất network, hỏng instance hoặc storage) sẽ **tự động failover** sang standby, không cần can thiệp tay.
- Standby **không phục vụ read/write**, không dùng để scale.
- Read Replica **có thể đặt ở chế độ Multi-AZ** để DR (câu hỏi hay gặp).

**➕ Bổ sung**
- Phân biệt nhanh: cần **scale đọc** → Read Replica; cần **HA/failover** → Multi-AZ. Hai thứ dùng cùng lúc được.

**Hiểu sâu hơn**
- Khi failover, RDS đổi **DNS CNAME** của endpoint sang IP của standby. Vì vậy app phải dùng **endpoint DNS** (không cache IP lâu, không hard-code IP). Thời gian failover thường từ khoảng 60 đến 120 giây.
- Failover được kích hoạt khi: lỗi AZ, instance primary hỏng, mất kết nối mạng, lỗi storage, hoặc bạn **reboot with failover** (cách test).
- Backup được chụp từ standby nên giảm ảnh hưởng I/O lên primary (với kiểu Multi-AZ instance deployment).

**Ví dụ**
```bash
aws rds reboot-db-instance --db-instance-identifier mydb --force-failover
```
- Lệnh này ép failover để kiểm tra app có kết nối lại được không.

**Tình huống thi**
- Ứng dụng quan trọng cần chịu được sự cố mất một AZ với **RPO gần 0** và failover tự động. → **RDS Multi-AZ** (synchronous). Sai: Read Replica (async, có thể mất dữ liệu gần nhất, promote là thao tác thủ công), snapshot (RPO lớn).

**So sánh**

| | Multi-AZ | Read Replica |
|---|---|---|
| Mục đích | HA / DR | Scale đọc |
| Replication | Synchronous | Asynchronous |
| Phục vụ đọc | Không (standby) | Có |
| Failover | Tự động | Promote thủ công |
| Vị trí | Cùng region | Cùng AZ / khác AZ / khác region |

---

### Slide 317 · RDS – From Single-AZ to Multi-AZ
![Slide 317](images/slide-0317.png)

**🎙️ Theo bài giảng**
- Là thao tác **zero downtime**: chỉ cần Modify DB và bật Multi-AZ, không cần dừng database.
- Bên trong: RDS tự chụp snapshot DB chính, restore thành standby mới ở AZ khác, rồi thiết lập đồng bộ để standby bắt kịp.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Bạn không phải tạo DB mới hay migrate dữ liệu. Chỉ cần đổi một thuộc tính; RDS làm phần nặng ở nền. Trong lúc đồng bộ, hiệu năng có thể giảm nhẹ nên nên chọn khung giờ thấp tải hoặc dùng maintenance window.

**Ví dụ**
```bash
aws rds modify-db-instance --db-instance-identifier mydb \
  --multi-az --apply-immediately
```

**Tình huống thi**
- DB production đang Single-AZ, cần HA mà **không có downtime**. → **Modify** instance bật Multi-AZ. Sai: tự snapshot rồi restore sang DB mới (tạo endpoint mới, phải chuyển app), dùng Read Replica rồi promote (ngoài ý).

---
## Bài: Amazon Aurora - Extras (slide 318–321)

### Slide 318 · Replicas Auto Scaling
![Slide 318](images/slide-0318.png)

**🎙️ Theo bài giảng**
- Aurora có storage tự scale; một **writer** và nhiều read replica dùng chung storage volume.
- **Writer endpoint** luôn trỏ tới writer hiện tại: nếu writer chết, instance khác được promote và endpoint được cập nhật.
- **Reader endpoint** tự cập nhật theo số replica. Khi CPU tăng, **replica auto scaling** thêm replica (vd thêm 2) và reader endpoint mở rộng theo.
- Client phải kết nối **writer endpoint** để ghi, **reader endpoint** để đọc.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Khác RDS thường, các instance Aurora trong một cluster **dùng chung một cluster volume** (6 bản sao dữ liệu trên 3 AZ). Replica không phải copy dữ liệu riêng nên thêm replica rất nhanh và replica lag thường chỉ vài chục mili giây.
- Reader endpoint **cân bằng tải ở mức connection** (DNS round-robin) qua các replica. Auto scaling của Aurora Replicas dùng **Application Auto Scaling** với policy target tracking, metric thường là `RDSReaderAverageCPUUtilization` hoặc `RDSReaderAverageDatabaseConnections`.

**Ví dụ**
- Cluster có 1 writer + 1 reader. Đặt target tracking CPU reader 60%, min 1, max 5. Khi giờ cao điểm CPU vượt 60%, Aurora thêm reader; kết nối mới qua reader endpoint tự chia vào replica mới.

**Tình huống thi**
- Lượng đọc tăng đột biến theo giờ, cần tự thêm/bớt replica và app không đổi cấu hình. → Aurora **Replica Auto Scaling** + **reader endpoint**. Sai: trỏ app vào instance endpoint của từng replica (không cập nhật khi scale), hoặc tăng instance size của writer.

**Bẫy**
- Auto scaling chỉ thêm **read replica**, không scale được writer.
- Kết nối ghi vào reader endpoint sẽ bị từ chối (replica là read-only).

---

### Slide 319 · Aurora Global Database
![Slide 319](images/slide-0319.png)

**🎙️ Theo bài giảng**
- Hai cách đa region: **Cross-Region Read Replicas** (đơn giản, dùng cho DR) hoặc **Aurora Global Database** (được khuyến nghị).
- Global Database: một **primary region** nhận cả read và write, tối đa **10 secondary region** chỉ đọc; replication lag **< 1 giây**.
- Mỗi secondary region có tối đa **16 read replica** để giảm latency đọc.
- Promote region khác khi có sự cố có **RTO < 1 phút**.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Global Database replicate ở tầng **storage** (hạ tầng chuyên dụng), không dùng cơ chế replication của engine nên không làm chậm DB. Vì vậy lag thấp (thường dưới 1 giây) so với cross-region replica truyền thống.
- Hai mục tiêu chính: (1) **đọc cục bộ** với latency thấp cho người dùng ở nhiều region; (2) **DR** khi cả một region gặp sự cố.

**Ví dụ**
- App SaaS ở Tokyo (primary) có khách ở Mỹ và châu Âu. Tạo secondary tại `us-east-1` và `eu-west-1`. Khách đọc dữ liệu từ region gần mình; nếu Tokyo hỏng, promote `us-east-1` làm primary mới.

**Tình huống thi**
- Cần DR đa region với **RPO tính bằng giây** và **RTO dưới 1 phút** cho DB quan hệ, cộng với đọc latency thấp ở nhiều region. → **Aurora Global Database**. Sai: snapshot copy cross-region (RPO/RTO lớn), RDS cross-region read replica (lag cao hơn, promote thủ công chậm hơn), DynamoDB Global Tables (không phải DB quan hệ).

**So sánh**

| | Cross-Region Read Replica | Global Database |
|---|---|---|
| Số region phụ | Nhiều replica riêng lẻ | Tối đa 10 secondary |
| Lag | Cao hơn | Thường < 1 giây |
| RTO khi DR | Phút đến lâu hơn | Dưới 1 phút |
| Ghi | Chỉ primary | Chỉ primary region |

---

### Slide 320 · Amazon Aurora – Unplanned Failover
![Slide 320](images/slide-0320.png)

**🎙️ Theo bài giảng**
- Lưu writer endpoint của Aurora trong **SSM Parameter Store** (đang trỏ us-west-2 làm primary); app đọc endpoint từ đó.
- Một **Lambda** health check Aurora; nếu fail thì báo qua **SNS** (email cho admin; có thể cần người quyết định vì có khi là bảo trì có kế hoạch).
- Admin promote DB ở region kia và cập nhật Parameter Store sang writer endpoint mới; app cần logic đọc lại endpoint từ Parameter Store. Kết quả là failover sang region khác.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Vấn đề cần giải: sau khi promote secondary region, **endpoint ghi đổi**. App không nên hard-code endpoint. Lưu endpoint vào Parameter Store để đổi một chỗ, mọi app cùng cập nhật.
- Có **người quyết định** (qua SNS) vì failover cross-region là việc lớn, có thể mất một ít dữ liệu chưa kịp replicate (lag), và có thể là false alarm hoặc bảo trì.

**Ví dụ**
```bash
aws ssm put-parameter --name /prod/db/writer-endpoint \
  --type String --overwrite \
  --value mydb.cluster-xxxx.eu-west-1.rds.amazonaws.com
```
- Sau lệnh này, app đọc lại tham số sẽ kết nối tới region mới.

**Tình huống thi**
- Sau khi failover Aurora Global Database sang region khác, app vẫn ghi vào endpoint cũ và lỗi. Cách thiết kế tốt? → Lưu endpoint ở **Parameter Store** (hoặc dùng record Route 53) và để app đọc lại khi lỗi kết nối. Sai: hard-code endpoint trong code; mở rộng writer (không liên quan).

---

### Slide 321 · Amazon Aurora – Global Application
![Slide 321](images/slide-0321.png)

**🎙️ Theo bài giảng**
- Có thể kết hợp Aurora **local** (dữ liệu riêng của region) và Aurora **global** (dữ liệu dùng chung): app truy cập dữ liệu local ở DB local và dữ liệu chia sẻ ở DB global.
- Trong global chỉ một region là writer, các region còn lại là reader.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Không phải dữ liệu nào cũng cần toàn cầu. Dữ liệu theo vùng (đơn hàng của người dùng EU, vì lý do độ trễ hoặc tuân thủ) để ở Aurora local; dữ liệu chung (danh mục sản phẩm, cấu hình) đặt ở Aurora Global để mọi region đọc nhanh.

**Ví dụ**
- App ở EU và US. Mỗi region có Aurora riêng cho `orders` của khách tại đó, ghi nhanh tại chỗ. Bảng `catalog` nằm ở Aurora Global (primary tại US): EU đọc từ secondary; muốn **ghi** catalog phải gửi tới primary region.

**Tình huống thi**
- Ghi từ mọi region đều cần độ trễ thấp cho dữ liệu chung. Aurora Global có đáp ứng không? → Không, vì chỉ primary region nhận ghi. Cần multi-writer đa region thì cân nhắc DynamoDB Global Tables. Lưu ý: dạng "write forwarding" có thể chuyển tiếp ghi từ secondary về primary nhưng vẫn chịu latency liên region.

---

## Bài: [SAA/DVA/SOA] ElastiCache - Overview (slide 322–325)

### Slide 322 · Amazon ElastiCache Overview
![Slide 322](images/slide-0322.png)

**🎙️ Theo bài giảng**
- ElastiCache là managed **Redis** hoặc **Memcached** (như RDS là managed relational DB). Cache là DB in-memory, hiệu năng cao, latency thấp.
- Giảm tải DB cho workload nặng về đọc (query phổ biến được cache); giúp ứng dụng **stateless** bằng cách lưu state vào cache.
- AWS lo OS, patching, tối ưu, setup, cấu hình, monitoring, khôi phục lỗi, backup.
- Cần **sửa code ứng dụng khá nhiều** để dùng cache trước/sau khi hỏi DB; không phải bật lên là xong.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Dữ liệu trong RAM truy cập ở mức micro/mili giây, nhanh hơn nhiều so với DB trên đĩa. Query lặp lại (trang chủ, danh sách sản phẩm hot) chỉ cần tính một lần rồi lấy từ cache.
- Cache không thay thế DB: nó là bản sao tạm. App phải tự quyết khi nào đọc cache, khi nào đọc DB, khi nào xoá/cập nhật cache.

**Ví dụ**
- Trang chủ báo điện tử gọi RDS 10.000 lần/giây để lấy 20 bài hot. Lưu kết quả vào ElastiCache với TTL 30 giây: RDS chỉ nhận vài query mỗi phút thay vì hàng nghìn.

**Tình huống thi**
- RDS bị quá tải vì cùng một truy vấn đọc lặp lại nhiều, cần giảm tải với latency thấp nhất, chấp nhận sửa code. → **ElastiCache**. Sai: Multi-AZ (không giúp đọc), tăng dung lượng storage (không liên quan CPU), CloudFront (cache nội dung HTTP ở edge, không cache kết quả query DB trong app).

**Bẫy**
- ElastiCache không "tự động" cache RDS; cần code (lazy loading/write-through).
- Cần cách xử lý dữ liệu cũ (TTL, invalidation).

---

### Slide 323 · ElastiCache Solution Architecture – DB Cache
![Slide 323](images/slide-0323.png)

**🎙️ Theo bài giảng**
- App hỏi ElastiCache trước. **Cache hit**: có kết quả, bỏ qua DB. **Cache miss**: đọc từ RDS rồi ghi lại vào cache để lần sau là hit.
- Giảm tải cho RDS. Phải có **chiến lược cache invalidation** để chỉ dùng dữ liệu mới nhất; đây là phần khó nhất của caching.

**➕ Bổ sung**
- Hai chiến lược hay gặp: **lazy loading** (như mô tả hit/miss) và **write-through** (ghi DB thì ghi cache luôn).

**Hiểu sâu hơn**
- **Lazy loading (cache-aside)**: chỉ cache khi có người đọc. Ưu: chỉ lưu dữ liệu thật sự cần, cache chết thì app vẫn chạy (chậm hơn). Nhược: lần đọc đầu bị miss (chậm hơn), dữ liệu có thể **stale** nếu DB đổi mà cache chưa hết hạn.
- **Write-through**: mỗi lần ghi DB đều ghi cache. Ưu: cache luôn mới. Nhược: tốn bộ nhớ vì cache cả dữ liệu không ai đọc, ghi chậm hơn (hai nơi).
- Thường kết hợp cả hai và đặt **TTL** để dữ liệu tự hết hạn.

**Ví dụ (pseudo-code lazy loading)**
```python
def get_user(uid):
    v = cache.get(uid)
    if v: return v              # cache hit
    v = db.query(uid)           # cache miss
    cache.set(uid, v, ex=300)   # TTL 300s
    return v
```

**Tình huống thi**
- Muốn dữ liệu trong cache luôn khớp DB sau mỗi lần ghi, chấp nhận ghi chậm hơn. → **Write-through**. Sai: lazy loading (có thể stale), chỉ dùng TTL (vẫn có khoảng stale).

**So sánh**

| | Lazy loading | Write-through |
|---|---|---|
| Dữ liệu stale | Có thể | Ít |
| Miss đầu tiên | Có | Không (đã được ghi) |
| Lãng phí bộ nhớ | Ít | Có thể nhiều |
| Cache lỗi | App vẫn chạy | Ghi vẫn xong ở DB |

---

### Slide 324 · ElastiCache Solution Architecture – User Session Store
![Slide 324](images/slide-0324.png)

**🎙️ Theo bài giảng**
- User đăng nhập vào một instance, app ghi session vào ElastiCache. Khi user bị chuyển sang instance khác, instance đó đọc session từ cache nên user vẫn đăng nhập sẵn.
- Nhờ vậy app trở nên stateless.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Nếu session lưu trong RAM của từng EC2, khi ASG scale-in hoặc ALB gửi request sang instance khác, user bị mất đăng nhập. Đưa session ra ElastiCache (chia sẻ) thì mọi instance đều thấy cùng session, nên không cần sticky session.
- Session thường có **TTL** (vd 30 phút không hoạt động thì hết hạn), rất hợp với cache.

**Ví dụ**
- Web chạy trên ASG sau ALB. Khi đăng nhập, app tạo `session:<id>` trong Redis với TTL 1800s. Mọi instance đọc cùng key này.

**Tình huống thi**
- Muốn ứng dụng stateless để ASG scale thoải mái mà người dùng không phải đăng nhập lại, độ trễ thấp. → Lưu session ở **ElastiCache** (hoặc DynamoDB). Sai: sticky session (instance bị scale-in vẫn làm mất session), lưu local trên EBS/instance store.
- Chọn Redis hay Memcached cho session mà cần **không mất session khi node lỗi**? → **Redis** (có replication/persistence).

---

### Slide 325 · ElastiCache – Redis vs Memcached
![Slide 325](images/slide-0325.png)

**🎙️ Theo bài giảng**
- **Redis**: Multi-AZ với auto-failover, read replica để scale đọc và tăng availability, bền dữ liệu bằng **AOF persistence**, có backup/restore, hỗ trợ **sets và sorted sets** (vd leaderboard). Hình dung: một node replicate sang node khác.
- **Memcached**: nhiều node **sharding** (chia dữ liệu), **không có HA/replication**, dữ liệu không persistent (lỗi có thể mất cả cache), **multi-threaded**. Backup/restore chỉ có ở bản **serverless**, không có ở bản self-managed.
- Kỳ thi ít hỏi chọn Redis hay Memcached nhưng nên biết để so sánh theo use case.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Redis là "kho cấu trúc dữ liệu" (string, hash, list, set, sorted set) với replication và persistence. Memcached đơn giản hơn: key-value thuần, scale ngang bằng cách thêm node và chia khoá.
- **Sorted set** giữ phần tử theo điểm số, rất hợp bảng xếp hạng: lấy top 10 người chơi chỉ bằng một lệnh.

**Ví dụ**
```text
ZADD leaderboard 1500 "alice"
ZADD leaderboard 1800 "bob"
ZREVRANGE leaderboard 0 9 WITHSCORES   # top 10
```

**Tình huống thi**
- Cần bảng xếp hạng game thời gian thực, có HA và tự failover. → **Redis** (sorted sets, Multi-AZ). Sai: Memcached (không có sorted set, không có replication).
- Cần cache đơn giản, nhiều lõi CPU, scale ngang bằng sharding, không cần bền dữ liệu. → **Memcached** là lựa chọn hợp lý.

**So sánh**

| | Redis | Memcached |
|---|---|---|
| HA / Multi-AZ / failover | Có | Không |
| Replication | Có | Không |
| Persistence | Có (AOF) | Không |
| Cấu trúc dữ liệu | Phong phú (set, sorted set...) | Key-value đơn giản |
| Threading | Chủ yếu single-threaded cho lệnh | Multi-threaded |
| Sharding | Có (cluster mode enabled) | Có |

---
## Bài: [SAA/DVA/SOA] ElastiCache - Hands On (không có slide)

### Các bước demo chính
**🎙️ Theo bài giảng**
- Engine: Valkey (thay thế Redis, được khuyến nghị), Redis OSS hoặc Memcached. Deployment: **serverless** hoặc **node-based cluster** (demo chọn node-based để thấy mọi option).
- Có thể restore từ backup, hoặc Easy create theo mẫu (production, dev/test, demo).
- **Cluster mode disabled**: một shard, 1 primary + tối đa **5 read replica**. **Cluster mode enabled**: nhiều shard trên nhiều server.
- Chạy trên AWS Cloud hoặc on-premises qua **AWS Outposts**.
- Tuỳ chọn: **Multi-AZ** và **auto-failover** (HA khi primary lỗi, tốn thêm chi phí), engine version, port, parameter group, node type (t2/t3/t4g micro; t2/t3 thuộc free tier), số replica (demo đặt 0 để tiết kiệm).
- **Subnet group**: chỉ định các subnet mà cache được chạy; có thể chọn AZ placement cho replica.
- Bảo mật: **encryption at rest** (cần key), **encryption in transit**; bật in-transit thì có access control: **Redis AUTH** (token/password) hoặc **user group ACL**. Security group kiểm soát network access.
- Còn có backup, maintenance window (minor version upgrade), logs (slow log, engine log gửi CloudWatch Logs), tags.
- Sau khi tạo, app dùng **primary endpoint** để ghi và **reader endpoint** để đọc; console xem được nodes, metrics, logs, network. Giao diện giống RDS.
- Cuối demo: xoá cluster (Actions → Delete, không backup, gõ tên cluster).

**➕ Bổ sung**
- Cache nằm trong VPC, không có public endpoint. App (EC2/Lambda) phải ở VPC có đường tới subnet group, và security group của cache phải mở port (Redis mặc định 6379) cho security group của app.
- Encryption in transit bật thì client phải kết nối bằng **TLS**; quên điều này là lỗi kết nối thường gặp.
- Nhớ xoá cluster sau khi thực hành vì node-based tính tiền theo giờ.

---

## Bài: [SOA] ElastiCache - Redis Cluster Modes (slide 326–330)

### Slide 326 · ElastiCache Replication: Cluster Mode Disabled
![Slide 326](images/slide-0326.png)

**🎙️ Theo bài giảng**
- **Cluster Mode Disabled**: **một shard**, 1 primary + 0–5 replica; mọi node chứa toàn bộ dữ liệu.
- Replication **asynchronous**; primary đọc/ghi, replica chỉ đọc. Mục đích: chống mất dữ liệu khi node lỗi (replica tiếp quản), và scale đọc.
- **Multi-AZ** bật mặc định để failover.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Một shard = một nhóm (1 primary + các replica) giữ **toàn bộ** tập dữ liệu. Vì chỉ có một primary nên **ghi không scale ngang**: tổng dữ liệu và lượng ghi bị giới hạn bởi một node.
- Replica đặt ở các AZ khác nhau; nếu primary lỗi, một replica được promote làm primary.

**Ví dụ**
- Cache 20 GB, đọc nhiều, ghi ít: 1 primary + 2 replica ở 3 AZ. Đọc qua **reader endpoint**, ghi qua **primary endpoint**.

**Tình huống thi**
- Redis cần scale **đọc** và chịu lỗi AZ, dữ liệu vừa trong một node. → **Cluster mode disabled** + replica + Multi-AZ. Sai: bật cluster mode chỉ để scale đọc (phức tạp hơn mức cần, dùng khi cần scale ghi hoặc dữ liệu vượt một node).

---

### Slide 327 · Redis Scaling – Cluster Mode Disabled
![Slide 327](images/slide-0327.png)

**🎙️ Theo bài giảng**
- Scale ngang: thêm/bớt read replica (tối đa 5).
- Scale dọc: đổi node type lớn/nhỏ hơn. Phía sau, AWS tạo node group mới, replicate dữ liệu tự động, xong thì cập nhật DNS để app dùng node group mới.

**➕ Bổ sung**

**Hiểu sâu hơn**
- **Ngang** = thêm replica, tăng khả năng đọc (không tăng khả năng ghi hay dung lượng).
- **Dọc** = tăng kích thước node (nhiều RAM/CPU hơn), là cách duy nhất để tăng dung lượng/ghi ở mode này. Vì AWS đổi DNS sang node group mới, app dùng **endpoint** (không dùng IP) nên không cần sửa gì.

**Ví dụ**
- Cache đầy bộ nhớ: đổi từ `cache.r6g.large` lên `cache.r6g.xlarge`. Đọc nặng hơn: thêm replica thứ 3, 4.

**Tình huống thi**
- Redis cluster mode disabled hết dung lượng bộ nhớ. → Scale **dọc** (node type lớn hơn) hoặc chuyển sang cluster mode enabled để chia shard. Sai: thêm read replica (mỗi replica vẫn chứa toàn bộ dữ liệu nên không thêm dung lượng).

---

### Slide 328 · ElastiCache Replication: Cluster Mode Enabled
![Slide 328](images/slide-0328.png)

**🎙️ Theo bài giảng**
- Dữ liệu được **phân vùng qua nhiều shard** → scale **ghi**. Mỗi shard hoạt động như trên: 1 primary + tối đa 5 replica, số replica đặt đều cho mọi shard. Multi-AZ mặc định bật, failover khi mất AZ.
- Tối đa **500 node/cluster**: không replica → 500 shard; 1 primary + 1 replica → 250 shard; 1 primary + 5 replica → 83 shard.
- Chọn mode này khi muốn scale ghi và sharding dữ liệu; đó là khác biệt chính so với mode disabled.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Redis Cluster chia không gian khoá thành **16384 hash slot**, mỗi shard giữ một phần slot. Khi ghi key, client tính slot của key để biết gửi tới shard nào. Tổng dữ liệu và tổng khả năng ghi tăng theo số shard.
- Công thức số shard tối đa: `500 / (1 primary + số replica)`. Ví dụ 500/6 ≈ 83.
- Client cần **hỗ trợ cluster mode** (hiểu MOVED/ASK redirect).

**Ví dụ**
- Cache 2 TB, ghi nhiều: 20 shard, mỗi shard 1 primary + 2 replica = 60 node. Mỗi shard giữ khoảng 100 GB.

**Tình huống thi**
- Redis cần scale **ghi** và dữ liệu vượt dung lượng một node. → **Cluster mode enabled** (nhiều shard). Sai: thêm replica (chỉ scale đọc), Memcached (không có HA/replication nếu cần chịu lỗi).

**So sánh**

| | Cluster mode disabled | Cluster mode enabled |
|---|---|---|
| Số shard | 1 | Nhiều |
| Scale ghi | Không (chỉ dọc) | Có (thêm shard) |
| Dữ liệu mỗi node | Toàn bộ | Một phần (slot) |
| Endpoint | Primary / Reader | Configuration endpoint |

---

### Slide 329 · ElastiCache for Redis – Auto Scaling
![Slide 329](images/slide-0329.png)

**🎙️ Theo bài giảng**
- Tự tăng/giảm số shard hoặc replica; hỗ trợ **Target Tracking** và **Scheduled Scaling**. Chỉ dùng được với Redis **cluster mode enabled**.
- Ví dụ: theo dõi metric CPU, target ~60%; CloudWatch alarm kích hoạt thêm shard. Ứng dụng nên dùng **Cluster Configuration Endpoint** để tận dụng shard mới.

**➕ Bổ sung**
- Metric trên slide là `ElastiCachePrimaryEngineCPUUtilization`.

**Hiểu sâu hơn**
- Dịch vụ dùng **Application Auto Scaling** (cùng cơ chế với ECS, DynamoDB...). Bạn đăng ký một scalable target (số shard hoặc replica), rồi gắn policy. **Target tracking**: đặt mục tiêu (vd CPU 60%), hệ thống tự thêm/bớt. **Scheduled**: đổi min/max theo lịch (vd tăng trước giờ khuyến mại).
- Có hai chiều scale: **shards** (thêm sức ghi/dung lượng) và **replicas** (thêm sức đọc).

**Ví dụ**
```bash
aws application-autoscaling register-scalable-target \
  --service-namespace elasticache \
  --resource-id replication-group/my-redis \
  --scalable-dimension elasticache:replication-group:NodeGroups \
  --min-capacity 2 --max-capacity 10
```

**Tình huống thi**
- Redis cluster mode enabled có tải tăng theo giờ cao điểm cố định mỗi ngày. → **Scheduled scaling**; nếu tải khó đoán → **target tracking**. Sai: auto scaling cho cluster mode disabled (không hỗ trợ), thêm node thủ công mỗi lần.

---

### Slide 330 · ElastiCache – Redis Connection Endpoints
![Slide 330](images/slide-0330.png)

**🎙️ Theo bài giảng**
- Node đơn: một endpoint cho đọc/ghi.
- Cluster Mode Disabled: **primary endpoint** (ghi), **reader endpoint** (đọc chia đều qua các replica), **node endpoint** (đọc từng node).
- Cluster Mode Enabled: **Configuration Endpoint** cho mọi thao tác đọc/ghi hỗ trợ cluster mode (client cần đủ mới); node endpoint vẫn dùng để đọc từng node.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Endpoint là tên DNS ổn định che đi chuyện node nào là primary. Khi failover hoặc scale, tên không đổi nên app không phải sửa cấu hình.
- Với cluster mode enabled, client lấy từ **Configuration Endpoint** danh sách shard/slot, rồi tự gửi từng lệnh tới đúng shard.

**Ví dụ**
- Mode disabled: ghi vào `mycache.xxxx.use1.cache.amazonaws.com` (primary endpoint), đọc qua `mycache-ro.xxxx...` (reader endpoint). Mode enabled: mọi lệnh đi qua `mycache.xxxx.clustercfg.use1.cache.amazonaws.com` (configuration endpoint).

**Tình huống thi**
- App ghi vào Redis cluster mode disabled và cần đọc phân tải qua các replica. → Ghi vào **primary endpoint**, đọc qua **reader endpoint**. Sai: dùng node endpoint của từng replica (không cân bằng, phải tự cập nhật khi đổi node), ghi vào reader endpoint (replica read-only).

**Bẫy**
- Dùng client không hỗ trợ cluster mode với configuration endpoint sẽ lỗi (MOVED).

---
## Bài: [SAA] DynamoDB - Overview (slide 331–334)

### Slide 331 · Amazon DynamoDB
![Slide 331](images/slide-0331.png)

**🎙️ Theo bài giảng**
- DynamoDB hay xuất hiện ở kỳ thi về mặt kiến trúc. Fully managed, highly available, replicate dữ liệu qua nhiều AZ; cloud native, proprietary của AWS, **NoSQL** (không phải relational) nhưng hỗ trợ **transaction**.
- Scale tới hàng triệu request/giây, hàng nghìn tỷ row, hàng trăm TB; hiệu năng **single-digit millisecond** ổn định.
- Tích hợp IAM cho bảo mật/phân quyền/quản trị; chi phí thấp, có auto scaling; không bảo trì, không patch, luôn sẵn sàng.
- Không cần tạo database, chỉ cần tạo **table** và chọn capacity.
- Hai **table class**: **Standard** (truy cập thường xuyên) và **Standard-IA** (ít truy cập).

**➕ Bổ sung**
- **Hiểu sâu hơn**: DynamoDB là key-value/document database serverless. Bạn không quản lý server, không chọn instance, không patch. AWS tự chia dữ liệu thành các **partition** và tự phân bố qua nhiều AZ. Vì truy cập luôn đi qua primary key nên độ trễ gần như không đổi dù bảng lớn lên. Đổi lại, DynamoDB không có JOIN và query linh hoạt kiểu SQL; bạn phải thiết kế table theo cách app truy cập dữ liệu.
- **Ví dụ**: app game lưu điểm người chơi, cần đọc/ghi dưới 10 ms với hàng triệu người chơi cùng lúc. Dùng DynamoDB, không phải lo sizing cluster. Chọn **Standard-IA** cho bảng lịch sử đơn hàng cũ: chi phí lưu trữ thấp hơn, phí đọc/ghi cao hơn.
- **Tình huống thi**: "Ứng dụng serverless cần database có độ trễ một chữ số mili giây, tự scale, không muốn quản trị server." Đáp án: **DynamoDB**. RDS/Aurora cần chọn instance và scale phức tạp hơn; Redshift là data warehouse (OLAP), không phải OLTP độ trễ thấp.
- **Bẫy thường gặp**:

| Cần | Chọn |
|---|---|
| Key-value, scale vô hạn, serverless | DynamoDB |
| JOIN, SQL phức tạp, transaction quan hệ | RDS/Aurora |
| Phân tích dữ liệu lớn (OLAP) | Redshift |
| Cache in-memory | ElastiCache / DAX |

---

### Slide 332 · DynamoDB - Basics
![Slide 332](images/slide-0332.png)

**🎙️ Theo bài giảng**
- DynamoDB gồm các table; mỗi table có **primary key** quyết định lúc tạo. Số item (row) không giới hạn; mỗi item có attribute (giống cột), thêm theo thời gian, có thể null.
- Khác RDS: schema đổi rất dễ, không cần chuẩn bị trước. Đề nói schema cần **thay đổi nhanh** thì DynamoDB phù hợp hơn Aurora/RDS.
- Kích thước item tối đa **400 KB** (không dành cho object lớn).
- Kiểu dữ liệu: scalar (String, Number, Binary, Boolean, Null), document (List, Map), set (String/Number/Binary Set).

**➕ Bổ sung**
- **Hiểu sâu hơn**: chỉ primary key là bắt buộc phải khai báo trước. Các attribute khác tuỳ ý, mỗi item có thể có tập attribute riêng (schemaless). Primary key có hai dạng: chỉ **partition key**, hoặc **partition key + sort key**. Partition key được hash để chọn partition lưu item, nên nó cần có nhiều giá trị khác nhau để tải phân bố đều.
- **Ví dụ**: lưu ảnh 5 MB trực tiếp vào DynamoDB sẽ vượt giới hạn 400 KB. Cách đúng: lưu ảnh vào **S3**, còn DynamoDB chỉ giữ metadata và S3 key:

```json
{ "photo_id": "p-1001", "owner": "an", "s3_key": "photos/p-1001.jpg", "size": 5242880 }
```

- **Tình huống thi**: "Cần lưu object 2 MB cùng metadata có thể truy vấn nhanh." Đáp án: object vào S3, metadata/pointer vào DynamoDB. Nhét cả vào DynamoDB sai vì giới hạn 400 KB.
- **Bẫy thường gặp**: schema linh hoạt nghĩa là thêm attribute dễ, không có nghĩa là query theo attribute bất kỳ hiệu quả. Query hiệu quả luôn dựa trên primary key (hoặc index).

---

### Slide 333 · DynamoDB – Table example
![Slide 333](images/slide-0333.png)

**🎙️ Theo bài giảng**
- Bảng ví dụ: `User_ID` là partition key, `Game_ID` là sort key (tuỳ chọn); hai cột này tạo thành primary key, các cột còn lại (Score, Result) là attribute.
- Attribute có thể null hoặc thêm dần theo thời gian, đó là thế mạnh của DynamoDB.

**➕ Bổ sung**
- **Hiểu sâu hơn**: với composite key, cặp (partition key, sort key) phải **duy nhất**. Một user (`User_ID`) có thể có nhiều dòng, mỗi dòng ứng với một `Game_ID`. Các item cùng partition key được lưu gần nhau và sắp xếp theo sort key, nên lấy "tất cả game của user X" hoặc "game có ID bắt đầu bằng ..." rất nhanh.
- **Ví dụ**: lấy mọi ván của một người chơi bằng CLI:

```bash
aws dynamodb query --table-name GameScores \
  --key-condition-expression "User_ID = :u" \
  --expression-attribute-values '{":u":{"S":"user-1"}}'
```

- **Tình huống thi**: "Cần lấy toàn bộ bản ghi của một khách hàng, sắp theo thời gian." Chọn `customer_id` làm partition key, `timestamp` làm sort key. Chọn timestamp làm partition key sai vì không gom được dữ liệu theo khách hàng và dễ gây hot partition.
- **Bẫy thường gặp**: `Query` dùng key và hiệu quả; `Scan` đọc cả bảng, chậm và tốn RCU.

---

### Slide 334 · DynamoDB – Read/Write Capacity Modes
![Slide 334](images/slide-0334.png)

**🎙️ Theo bài giảng**
- **Provisioned** (mặc định): khai báo trước số read/write mỗi giây, trả tiền theo **RCU/WCU** đã provision; có thể bật **auto scaling** cho RCU/WCU. Hợp khi tải dễ đoán, thay đổi mượt, muốn tiết kiệm.
- **On-Demand**: tự scale theo tải, không có khái niệm RCU/WCU, trả theo từng lần đọc/ghi thực tế. Đắt hơn nhiều, hợp tải **khó đoán hoặc tăng vọt**.
- Dấu hiệu trong đề: app tăng từ 1.000 lên 1 triệu giao dịch trong chưa đầy một phút → Provisioned scale không kịp, chọn On-Demand. Chỉ vài giao dịch mỗi ngày → On-Demand cũng hợp vì chỉ trả đúng lần dùng.

**➕ Bổ sung**
- **Hiểu sâu hơn**: 1 **RCU** = một lần đọc strongly consistent mỗi giây cho item tới 4 KB (hoặc hai lần eventually consistent). 1 **WCU** = một lần ghi mỗi giây cho item tới 1 KB. Vượt capacity đã provision thì request bị throttle (`ProvisionedThroughputExceededException`). Auto scaling điều chỉnh theo CloudWatch nhưng phản ứng sau vài phút, nên không theo kịp đợt tăng đột biến.
- **Ví dụ**: web bán vé mở bán lúc 12:00, lượng request từ vài trăm lên hàng trăm nghìn trong vài giây. Chọn On-Demand. Ngược lại, hệ thống báo cáo chạy đều 200 request/giây cả ngày thì Provisioned (kèm auto scaling) rẻ hơn.
- **Tình huống thi**: "Tải khó đoán, không muốn quản lý capacity, chấp nhận chi phí cao hơn." Đáp án: **On-Demand**. Provisioned + auto scaling sai vì scaling chậm hơn spike. Chiều ngược lại: "tải ổn định, tối ưu chi phí" → Provisioned (có thể thêm reserved capacity).
- **So sánh**:

| | Provisioned | On-Demand |
|---|---|---|
| Khai báo capacity | Có (RCU/WCU) | Không |
| Tải đột biến | Dễ bị throttle | Xử lý tốt |
| Chi phí | Thấp khi tải đều | Cao hơn trên mỗi request |

---

## Bài: [SAA] DynamoDB - Hands On (không có slide)

### Các bước demo chính
**🎙️ Theo bài giảng**
- Vào DynamoDB là tạo **table** ngay (không có bước tạo database, đây là serverless). Demo: `DemoTable`, partition key `user_id`, không có sort key.
- Read/write capacity: **On-demand** (trả theo thực tế, đắt hơn provisioned khoảng 2–3 lần, hợp tải khó đoán) hoặc **Provisioned**.
- Provisioned: auto scaling **Off** thì tự điền số capacity unit cố định; **On** thì đặt min, max và **target utilization** (vd min 1, max 100, target 70%) cho cả read và write. Demo đặt 1 RCU, 1 WCU, ước tính khoảng $0.71/tháng.
- Có **capacity calculator** (thiên về kỳ thi Developer). Bật **encryption at rest**.
- Thêm item bằng "View items → Create item": item đầu có `user_id`, `name`, `favorite movie`, `favorite number`; item thứ hai có tập attribute khác (vd `age`). Mỗi item có thể có attribute khác nhau, đây là điểm mạnh của NoSQL.
- Cần nhớ cho kỳ thi: cách đặt capacity (on-demand vs provisioned) và cách chèn dữ liệu.

**➕ Bổ sung**
- Mẹo: chỉ có primary key là bắt buộc; thêm attribute mới khi tạo item không cần `ALTER TABLE`.
- Mẹo: có thể tạo item bằng CLI để nhớ cú pháp kiểu dữ liệu: `aws dynamodb put-item --table-name DemoTable --item '{"user_id":{"S":"1"},"age":{"N":"30"}}'`.
- Mẹo: đổi capacity mode sau khi tạo vẫn được, nhưng AWS giới hạn số lần đổi trong một khoảng thời gian, nên chọn cẩn thận.

---


## Bài: [SAA] DynamoDB - Advanced Features (slide 335–342)

### Slide 335 · DynamoDB Accelerator (DAX)
![Slide 335](images/slide-0335.png)

**🎙️ Theo bài giảng**
- DAX là cache in-memory managed, HA, "seamless" cho DynamoDB; giải quyết **read congestion**, latency **microsecond** cho dữ liệu đã cache (từ khoá hay gặp).
- Không cần sửa logic ứng dụng vì tương thích API DynamoDB: tạo DAX cluster vài node, app kết nối vào DAX, DAX nối tới table.
- TTL cache mặc định **5 phút** (đổi được).

**➕ Bổ sung**
- **Hiểu sâu hơn**: app dùng DAX client thay cho DynamoDB client, các lệnh `GetItem`, `Query`, `Scan` giữ nguyên. Cache hit thì DAX trả ngay từ RAM (microsecond). Cache miss thì DAX đọc DynamoDB, lưu lại rồi trả. Nhờ vậy các "hot key" bị đọc quá nhiều không còn làm throttle table.
- **Ví dụ**: trang sản phẩm bán chạy được đọc 50.000 lần/giây, nội dung ít đổi. Đặt DAX cluster phía trước, RCU của table giảm mạnh, latency từ vài ms xuống vài trăm microsecond.
- **Tình huống thi**: "Bảng DynamoDB bị `ProvisionedThroughputExceededException` vì đọc lặp lại cùng dữ liệu, cần giảm latency xuống microsecond mà ít sửa code nhất." Đáp án: **DAX**. Tăng RCU chỉ giảm throttle, không đạt microsecond. ElastiCache cần tự viết logic cache trong code.
- **Bẫy thường gặp**: DAX chỉ lợi cho workload **đọc nhiều, đọc lặp lại, eventually consistent**. Ghi nhiều, hoặc đọc strongly consistent, DAX không giúp được nhiều (strongly consistent read đi thẳng tới DynamoDB).

---

### Slide 336 · DynamoDB Accelerator (DAX) vs. ElastiCache
![Slide 336](images/slide-0336.png)

**🎙️ Theo bài giảng**
- DAX đứng trước DynamoDB, cache từng object, kết quả query và scan.
- Muốn lưu kết quả tổng hợp/tính toán lớn từ dữ liệu DynamoDB thì dùng ElastiCache.
- Hai thứ bổ trợ nhau, không thay thế nhau; cache thông thường cho DynamoDB là DAX.

**➕ Bổ sung**
- **Hiểu sâu hơn**: DAX "hiểu" API DynamoDB nên tự quản lý cache cho item và kết quả query/scan. ElastiCache là cache đa năng: app tự quyết định key, value và khi nào xoá. Vì thế ElastiCache hợp để lưu kết quả đã xử lý (tổng hợp, join nhiều nguồn) thay vì dữ liệu thô.
- **Ví dụ**: bảng `Orders` đọc nhiều theo `order_id` → DAX. Bảng xếp hạng "top 100 sản phẩm tháng này" được tính bằng cách quét nhiều nghìn item rồi gộp → tính một lần, lưu vào ElastiCache (Redis) để các request sau đọc luôn.
- **Tình huống thi**: "Cache kết quả tính toán nặng dựa trên dữ liệu DynamoDB" → **ElastiCache**. "Tăng tốc đọc item DynamoDB, không đổi code" → **DAX**.
- **So sánh**:

| | DAX | ElastiCache |
|---|---|---|
| Tích hợp DynamoDB | Native, đổi client là xong | Tự viết logic cache |
| Cache gì | Item, query, scan | Bất cứ dữ liệu app muốn |
| Dùng khi | Tăng tốc đọc DynamoDB | Lưu kết quả tổng hợp, session, dùng cho DB khác |

---

### Slide 337 · DynamoDB – Stream Processing
![Slide 337](images/slide-0337.png)

**🎙️ Theo bài giảng**
- Stream ghi lại thay đổi mức item (create/update/delete). Use case: phản ứng realtime (vd welcome email cho user mới), analytics realtime, ghi vào bảng dẫn xuất, cross-region replication, gọi Lambda.
- **DynamoDB Streams**: retention **24 giờ**, số consumer hạn chế, hay dùng với **Lambda trigger**; tự đọc thì dùng **DynamoDB Streams Kinesis Adapter**.
- **Kinesis Data Streams** (mới hơn): retention tới **1 năm**, nhiều consumer hơn, nhiều cách xử lý hơn (Lambda, Kinesis Data Analytics, Firehose, Glue Streaming ETL...).

**➕ Bổ sung**
- **Hiểu sâu hơn**: mỗi thay đổi trên table tạo ra một stream record theo thứ tự. Khi bật DynamoDB Streams, bạn chọn **StreamViewType**: `KEYS_ONLY`, `NEW_IMAGE`, `OLD_IMAGE`, hoặc `NEW_AND_OLD_IMAGES`. Với Lambda, event source mapping tự poll stream và gọi function theo batch.
- **Ví dụ**: bảng `Users`; khi có item mới, Lambda đọc record `INSERT` rồi gửi email chào mừng qua SES. Pattern lọc event ở event source mapping:

```json
{ "Filters": [ { "Pattern": "{ \"eventName\": [\"INSERT\"] }" } ] }
```

- **Tình huống thi**: "Cần giữ thay đổi của bảng trong 6 tháng và có nhiều ứng dụng cùng đọc." Đáp án: **Kinesis Data Streams** (retention tới 1 năm, nhiều consumer). DynamoDB Streams chỉ giữ 24 giờ.
- **So sánh**:

| | DynamoDB Streams | Kinesis Data Streams |
|---|---|---|
| Retention | 24 giờ | Tới 1 năm |
| Consumer | Hạn chế | Nhiều hơn |
| Hay dùng với | Lambda trigger | Firehose, Analytics, Glue... |

---

### Slide 338 · DynamoDB Streams (kiến trúc)
![Slide 338](images/slide-0338.png)

**🎙️ Theo bài giảng**
- App thực hiện create/update/delete trên table; thay đổi đi vào DynamoDB Streams hoặc Kinesis Data Streams.
- Với Kinesis Data Streams → Firehose → Redshift (analytics), S3 (archive), OpenSearch (indexing/search).
- Với DynamoDB Streams → lớp xử lý (KCL adapter trên EC2 hoặc Lambda) → SNS thông báo, lọc/biến đổi vào bảng DynamoDB khác, hoặc đẩy sang OpenSearch.
- Slide chưa liệt kê hết khả năng (vd EC2 đọc từ Kinesis, Kinesis Data Analytics...).

**➕ Bổ sung**
- **Hiểu sâu hơn**: DynamoDB không tự làm analytics hay full-text search. Mô hình chuẩn là giữ DynamoDB cho OLTP rồi "đẩy" thay đổi sang dịch vụ chuyên dụng qua stream. Firehose là cầu nối giúp nạp dữ liệu vào S3, Redshift, OpenSearch mà không cần viết consumer.
- **Ví dụ**: shop online lưu đơn hàng ở DynamoDB. Kinesis Data Streams → Firehose → S3 để lưu lịch sử, rồi Athena phân tích. Song song, DynamoDB Streams → Lambda → OpenSearch để khách tìm đơn hàng theo từ khoá.
- **Tình huống thi**: "Cần tìm kiếm full-text trên dữ liệu đang lưu ở DynamoDB." Đáp án: stream + Lambda đẩy sang **OpenSearch**. Dùng `Scan` với filter sai vì chậm và tốn capacity; DynamoDB không có full-text search.
- **Bẫy thường gặp**: DynamoDB Streams không đi thẳng vào Firehose; muốn vào Firehose thì dùng Kinesis Data Streams làm đích của table (hoặc có Lambda trung gian).

---

### Slide 339 · DynamoDB Global Tables
![Slide 339](images/slide-0339.png)

**🎙️ Theo bài giảng**
- Table được replicate qua nhiều region (vd us-east-1 và ap-southeast-2), replication **hai chiều, Active-Active**: app đọc/ghi ở region nào cũng được. Mục đích: latency thấp ở nhiều region.
- Phải bật **DynamoDB Streams** trước, vì đó là cơ chế replicate nền.

**➕ Bổ sung**
- **Hiểu sâu hơn**: mỗi region có một replica của table và đều nhận được ghi. Thay đổi ở một replica được đẩy sang các replica còn lại, thường trong vòng dưới một giây, theo kiểu eventually consistent giữa các region. Nếu hai region ghi cùng item cùng lúc, kết quả được giải quyết theo cơ chế "last writer wins".
- **Ví dụ**: game có người chơi ở Mỹ và Nhật. Tạo global table ở `us-east-1` và `ap-northeast-1`; mỗi nhóm người chơi đọc/ghi ở region gần mình. Nếu một region lỗi, app chuyển sang region còn lại.
- **Tình huống thi**: "Cần database có độ trễ thấp ở nhiều region, ghi được ở mọi region." Đáp án: **DynamoDB Global Tables**. Read replica của RDS/Aurora cross-region chỉ đọc; backup cross-region không phục vụ ghi.
- **Bẫy thường gặp**: Global Tables dùng cho **multi-region active-active** và DR; còn TTL, Streams, PITR là các tính năng khác, đừng nhầm.

---

### Slide 340 · DynamoDB – Time To Live (TTL)
![Slide 340](images/slide-0340.png)

**🎙️ Theo bài giảng**
- TTL tự xoá item sau một thời điểm hết hạn: thêm attribute (vd `ExpTime`) chứa **Epoch timestamp**; khi thời gian hiện tại vượt giá trị này, tiến trình expiration đánh dấu hết hạn và tiến trình deletion xoá item.
- Use case: chỉ giữ dữ liệu mới, tuân thủ quy định (xoá sau 2 năm), và rất hay gặp trong đề: **web session** (giữ session 2 giờ ở nơi chung như DynamoDB, hết hạn thì tự biến mất).

**➕ Bổ sung**
- **Hiểu sâu hơn**: bạn chỉ định tên attribute TTL, giá trị là số giây theo Unix epoch. Việc xoá chạy nền và **không tốn WCU**. Xoá không xảy ra chính xác tại giây hết hạn; có thể trễ (thường vài ngày trong trường hợp xấu), nên truy vấn nên lọc thêm theo thời gian nếu cần chính xác. Item bị xoá sẽ xuất hiện trong DynamoDB Streams nên có thể xử lý tiếp (vd lưu sang S3).
- **Ví dụ**: bật TTL trên attribute `ExpTime` rồi ghi session hết hạn sau 2 giờ:

```bash
aws dynamodb update-time-to-live --table-name Sessions \
  --time-to-live-specification "Enabled=true,AttributeName=ExpTime"
```

Giá trị `ExpTime` = thời điểm hiện tại + 7200 giây (epoch).
- **Tình huống thi**: "Lưu session người dùng, tự xoá sau 2 giờ, ít công sức vận hành nhất." Đáp án: DynamoDB + **TTL**. Cron Lambda quét bảng và xoá sai vì tốn WCU và phải tự vận hành.
- **Bẫy thường gặp**: giá trị TTL phải là kiểu **Number** theo **epoch giây**, không phải milliseconds hay chuỗi ISO. Sai định dạng thì item không bị xoá.

---

### Slide 341 · DynamoDB – Backups for disaster recovery
![Slide 341](images/slide-0341.png)

**🎙️ Theo bài giảng**
- **Continuous backups + PITR**: tuỳ chọn bật, khôi phục về bất kỳ thời điểm nào trong **35 ngày**; restore luôn tạo **table mới**.
- **On-demand backup**: giữ lâu dài đến khi xoá thủ công; không ảnh hưởng hiệu năng/latency.
- **AWS Backup**: quản lý tốt hơn, có lifecycle policy, copy backup **cross-region** cho DR; restore cũng tạo table mới.

**➕ Bổ sung**
- **Hiểu sâu hơn**: PITR bảo vệ khỏi lỗi vận hành (xoá nhầm, ghi đè sai) bằng cách quay về giây bất kỳ trong cửa sổ 35 ngày. On-demand backup là "snapshot" thủ công, giữ vô hạn. AWS Backup gom lịch chạy, retention, copy cross-region/cross-account cho nhiều dịch vụ vào một chỗ.
- **Ví dụ**: lập trình viên chạy nhầm script xoá dữ liệu lúc 14:03. Bật PITR từ trước thì restore về 14:02 vào table mới `Orders-restored`, rồi chuyển app sang hoặc copy lại dữ liệu cần thiết:

```bash
aws dynamodb restore-table-to-point-in-time \
  --source-table-name Orders --target-table-name Orders-restored \
  --restore-date-time 2026-12-24T14:02:00Z
```

- **Tình huống thi**: "Cần khôi phục table về thời điểm 3 tuần trước, và lưu bản sao ở region khác." Đáp án: PITR cho thời điểm bất kỳ (trong 35 ngày); **AWS Backup** để copy cross-region theo lịch. Nếu cần giữ 7 năm, dùng on-demand backup/AWS Backup chứ không phải PITR.
- **Bẫy thường gặp**: restore **không ghi đè** table cũ mà tạo table mới; bạn phải tự trỏ app sang table mới. PITR không bật mặc định.

---

### Slide 342 · DynamoDB – Integration with Amazon S3
![Slide 342](images/slide-0342.png)

**🎙️ Theo bài giảng**
- **Export to S3** yêu cầu bật **PITR**; export tại bất kỳ thời điểm nào trong 35 ngày; **không ảnh hưởng read capacity**. Dùng để phân tích (vd Athena), lưu snapshot phục vụ audit, ETL rồi import lại vào table mới. Định dạng **DynamoDB JSON** hoặc **ION**.
- **Import from S3** (CSV, DynamoDB JSON, ION) vào **table mới**, **không tốn write capacity**; lỗi import được ghi vào CloudWatch Logs.

**➕ Bổ sung**
- **Hiểu sâu hơn**: export đọc từ dữ liệu backup liên tục của PITR chứ không đọc table đang chạy, nên không làm chậm production và không tốn RCU. Import cũng chạy ngoài đường ghi thông thường nên không tốn WCU, nhưng luôn vào một table **mới**.
- **Ví dụ**: nhóm phân tích muốn chạy SQL trên dữ liệu đơn hàng. Export table sang S3, tạo bảng Athena trên đó, truy vấn thoải mái mà không đụng tới table production.
- **Tình huống thi**: "Phân tích dữ liệu DynamoDB bằng Athena mà không ảnh hưởng hiệu năng table." Đáp án: **Export to S3** (cần PITR) rồi query bằng Athena. `Scan` toàn bảng sai vì tốn RCU và làm chậm app.
- **Bẫy thường gặp**:

| | Export to S3 | Import from S3 |
|---|---|---|
| Điều kiện | Bật PITR | Không cần |
| Capacity | Không tốn RCU | Không tốn WCU |
| Đích | Bucket S3 | **Table mới** (không vào table có sẵn) |

---

## Bài: [SAA] AWS DMS - Overview (slide 343–347)

### Slide 343 · DMS – Database Migration Service
![Slide 343](images/slide-0343.png)

**🎙️ Theo bài giảng**
- Dùng DMS để migrate database từ on-premises lên AWS nhanh và an toàn; resilient, self-healing; database nguồn **vẫn hoạt động** trong lúc migrate.
- Hỗ trợ **homogeneous** (Oracle→Oracle, Postgres→Postgres) và **heterogeneous** (SQL Server→Aurora), và **replication liên tục bằng CDC** (Change Data Capture).
- Cần một **EC2 instance** chạy phần mềm DMS để kéo dữ liệu từ nguồn và ghi vào đích.

**➕ Bổ sung**
- **Hiểu sâu hơn**: DMS chạy trên một **replication instance**. Nó đọc dữ liệu nguồn qua **source endpoint**, ghi vào đích qua **target endpoint**. Bước đầu là **full load** (chép toàn bộ), sau đó **CDC** đọc log thay đổi của nguồn và áp dụng liên tục. Nhờ vậy app vẫn chạy bình thường, đến lúc cutover chỉ cần ngắt kết nối ngắn.
- **Ví dụ**: công ty có Oracle 2 TB on-premises, chỉ chấp nhận downtime vài phút. Tạo DMS task kiểu full load + CDC sang Aurora PostgreSQL. Khi độ trễ replication gần 0, dừng ghi vào Oracle, chờ CDC bắt kịp, rồi chuyển app sang Aurora.
- **Tình huống thi**: "Migrate database lên AWS với downtime tối thiểu, nguồn vẫn nhận ghi." Đáp án: **DMS với CDC**. Dump/restore thủ công sai vì dữ liệu ghi trong lúc dump bị mất và downtime dài.
- **Bẫy thường gặp**: DMS chuyển **dữ liệu**; nó không chuyển đổi schema phức tạp giữa hai engine khác nhau (cần SCT, slide 345).

---

### Slide 344 · DMS Sources and Targets
![Slide 344](images/slide-0344.png)

**🎙️ Theo bài giảng**
- Không cần nhớ hết, chỉ cần nắm ý tưởng: DMS đưa dữ liệu từ nguồn bất kỳ sang gần như mọi DB mà AWS cung cấp.
- Source: DB on-premises hoặc trên EC2 (Oracle, SQL Server, MySQL, MariaDB, PostgreSQL, MongoDB, SAP, DB2), Azure SQL Database, mọi DB trên RDS kể cả Aurora, S3, DocumentDB.
- Target: DB on-premises/EC2, mọi DB trên RDS, Redshift, DynamoDB, S3, OpenSearch, Kinesis Data Streams, Apache Kafka, DocumentDB, Neptune, Redis, Babelfish.

**➕ Bổ sung**
- **Hiểu sâu hơn**: điểm mạnh của DMS là **một công cụ cho nhiều hướng**: SQL → NoSQL, DB → stream, DB → data lake. Vì thế nó còn dùng cho mục đích ngoài migrate: nạp dữ liệu liên tục vào S3 hay Kinesis để phân tích.
- **Ví dụ**: MySQL trên RDS → DMS (CDC) → S3 (định dạng Parquet) → Athena. Hoặc Oracle → DMS → Kinesis Data Streams để các hệ thống khác phản ứng theo thay đổi.
- **Tình huống thi**: "Replicate liên tục từ RDS sang Redshift/S3 để phân tích, ít code nhất." Đáp án: **DMS** với target Redshift hoặc S3. Tự viết Lambda đọc binlog sai vì tốn công vận hành.
- **Bẫy thường gặp**: nếu đề cho sẵn cặp nguồn/đích cụ thể mà hai bên đều là engine DB khác nhau, hãy nhớ ngay câu hỏi "có cần SCT không?".

---

### Slide 345 · AWS Schema Conversion Tool (SCT)
![Slide 345](images/slide-0345.png)

**🎙️ Theo bài giảng**
- Khi nguồn và đích **khác database engine** thì cần **SCT** để chuyển đổi schema. OLTP: SQL Server/Oracle → MySQL/PostgreSQL/Aurora; analytics: Teradata/Oracle → Redshift.
- Slide gợi ý nên dùng instance thiên về compute để tối ưu việc chuyển đổi.
- **Cùng engine thì không cần SCT** (vd PostgreSQL on-premises → RDS PostgreSQL, vì RDS chỉ là nền tảng chạy engine PostgreSQL). Oracle → Postgres thì cần.

**➕ Bổ sung**
- **Hiểu sâu hơn**: mỗi engine có kiểu dữ liệu, stored procedure, function và cú pháp riêng. SCT đọc schema nguồn, chuyển sang schema tương ứng ở đích, và tạo **báo cáo đánh giá** cho biết phần nào tự chuyển được, phần nào phải sửa tay. SCT chuyển cấu trúc và code; còn **dữ liệu** do DMS chép.
- **Ví dụ**: chuyển Oracle (nhiều PL/SQL) sang Aurora PostgreSQL: chạy SCT → xem assessment report → sửa các procedure không tự chuyển được → áp schema vào Aurora → dùng DMS để chép dữ liệu.
- **Tình huống thi**: "Migrate SQL Server on-premises sang RDS for SQL Server." Đáp án: chỉ cần DMS (hoặc backup/restore), **không cần SCT** vì cùng engine. "Migrate Oracle sang Aurora PostgreSQL" → **SCT + DMS**.
- **So sánh**:

| | SCT | DMS |
|---|---|---|
| Làm gì | Chuyển schema/code | Chép dữ liệu (full load + CDC) |
| Cần khi | Khác engine | Luôn cần để di chuyển dữ liệu |

---

### Slide 346 · DMS – Continuous Replication
![Slide 346](images/slide-0346.png)

**🎙️ Theo bài giảng**
- Ví dụ: Oracle ở data center → RDS for MySQL. Hai engine khác nhau nên bắt buộc dùng SCT.
- Cài SCT trên một server (best practice: đặt on-premises) để chuyển schema vào RDS MySQL.
- Dùng DMS replication instance làm **full load + CDC** để replicate liên tục, đọc DB Oracle nguồn và ghi vào RDS trong private subnet.

**➕ Bổ sung**
- **Hiểu sâu hơn**: thứ tự chuẩn là 1) SCT chuyển schema, 2) DMS full load, 3) DMS CDC giữ đồng bộ, 4) cutover. Replication instance cần kết nối mạng tới cả nguồn và đích, thường qua **VPN hoặc Direct Connect** từ data center vào VPC; đích RDS nằm trong private subnet nên replication instance phải ở VPC đó.
- **Ví dụ**: data center nối VPC bằng Site-to-Site VPN. Replication instance đặt trong private subnet, security group của RDS cho phép cổng 3306 từ security group của replication instance, và on-premises firewall cho phép replication instance truy cập cổng của Oracle.
- **Tình huống thi**: "Migrate Oracle on-premises sang RDS MySQL, DB vẫn dùng trong lúc migrate." Đáp án: SCT chuyển schema + DMS full load và CDC. Chỉ dùng DMS sai vì schema khác engine; chỉ dùng SCT sai vì nó không chép dữ liệu liên tục.
- **Bẫy thường gặp**: nếu đề có DMS nhưng không có đường mạng giữa on-premises và VPC (VPN/Direct Connect) thì kiến trúc chưa hoàn chỉnh.

---

### Slide 347 · AWS DMS – Multi-AZ Deployment
![Slide 347](images/slide-0347.png)

**🎙️ Theo bài giảng**
- Bật Multi-AZ thì DMS giữ một replication instance **standby ở AZ khác**, replicate **synchronous**.
- Lợi ích: chịu được lỗi một AZ, dư thừa dữ liệu, loại bỏ IO freeze, giảm latency spike.

**➕ Bổ sung**
- **Hiểu sâu hơn**: replication instance là một điểm lỗi. Nếu nó chết giữa chừng, task dừng và độ trễ tăng. Multi-AZ tạo bản standby ở AZ khác; khi primary lỗi, DMS tự failover sang standby và task tiếp tục. Đây là High Availability cho **chính DMS**, không phải cho database nguồn hay đích.
- **Ví dụ**: task CDC chạy 24/7 cho hệ thống thanh toán, cần không gián đoạn khi một AZ gặp sự cố. Bật **Multi-AZ** khi tạo replication instance.
- **Tình huống thi**: "Migration task cần chịu được sự cố AZ của replication instance." Đáp án: bật **Multi-AZ** cho DMS replication instance. Tạo thêm task thứ hai chạy song song sai vì dễ ghi trùng và tốn công quản lý.
- **Bẫy thường gặp**: Multi-AZ của DMS (standby instance) khác Multi-AZ của RDS (standby DB); hai tính năng độc lập.

---

## Bài: [SAA] AWS DMS - Hands On (không có slide)

### Các bước demo chính
**🎙️ Theo bài giảng**
- Màn hình DMS có các nhóm: discovery & assessment (data collector, tìm DB, phân tích inventory), convert (Schema Conversion), migrate/replicate data (endpoints, replication instance, task). Có cả **provisioned** và **serverless**; không đổi schema thì dùng **homogeneous data migration**.
- **Endpoints**: phải tạo endpoint cho cả source và target. Chọn engine (vd Aurora MySQL cho source, DynamoDB cho target), nhập thông tin kết nối (target DynamoDB cần service role), có thể **test connection** để kiểm tra replication instance có kết nối được không.
- **Replication instance**: một server thật, chọn kích cỡ theo khối lượng (có công cụ ước tính instance class/storage), cấu hình high availability, network, subnet group, security group. Hoặc chọn **serverless** để khỏi quản lý instance (DMS tự điều chỉnh compute).
- **Task**: chọn source endpoint, target endpoint, task mode (provisioned thì chọn replication instance; serverless thì không), **task type**: migrate một lần (full load), migrate + replicate (full load rồi CDC khi nguồn thay đổi), hoặc chỉ replicate. Có thêm cài đặt logging, connectivity.

**➕ Bổ sung**
- Mẹo: thứ tự tạo luôn là replication instance → 2 endpoint (test connection) → task. Test connection lỗi thường do security group hoặc route.
- Mẹo: nhớ ba **task type**: full load, full load + CDC, CDC only. Đề thi hay hỏi chọn loại nào khi "nguồn vẫn đang ghi".
- Mẹo: muốn CDC chạy được thì nguồn thường cần bật binary log / supplemental logging (tuỳ engine).

---

## Bài: AWS DMS - Monitoring (slide 348–350)

### Slide 348 · AWS DMS – Replication Task Monitoring
![Slide 348](images/slide-0348.png)

**🎙️ Theo bài giảng**
- **Task status** (creating, running, stopped), thanh tiến độ ước tính.
- **Table state** (before load, table completed...), cùng thống kê số insert, delete, update của từng table.

**➕ Bổ sung**
- **Hiểu sâu hơn**: task status cho biết task còn sống không; table state cho biết từng bảng đã chép xong chưa. Khi full load lâu, nhìn table state để biết bảng nào chưa xong hoặc lỗi. Thống kê insert/update/delete cho thấy CDC có đang áp thay đổi hay không.
- **Tình huống thi**: "Cần biết bảng nào đã migrate xong và số bản ghi đã áp dụng." Đáp án: xem **table statistics** của DMS task (console hoặc API). Không cần tự đếm bằng query trên hai DB.
- **Mẹo**: bật task logging lên CloudWatch Logs để điều tra lỗi khi table state là error.

---

### Slide 349 · AWS DMS – CloudWatch Metrics
![Slide 349](images/slide-0349.png)

**🎙️ Theo bài giảng**
- Slide minh hoạ hai nhóm biểu đồ CloudWatch: Host Metrics và Replication Task Metrics (slide không được giảng riêng; chi tiết ở slide kế).

**➕ Bổ sung**
- Hai nhóm metric trả lời hai câu hỏi khác nhau: **host** (máy replication instance có đủ sức không?) và **task** (dữ liệu có đang đuổi kịp nguồn không?). Bạn có thể đặt CloudWatch alarm trên cả hai.

---

### Slide 350 · AWS DMS – CloudWatch Metrics
![Slide 350](images/slide-0350.png)

**🎙️ Theo bài giảng**
- **Host metrics**: hiệu năng replication host (`CPUUtilization`, `FreeableMemory`, `FreeStorageSpace`, `WriteIOPS`...).
- **Replication task metrics**: số thay đổi đến/đã commit, latency giữa replication host với source và target; vd `FullLoadThroughputRowsSource`/`Target` (full load), `CDCThroughputRowsSource`/`Target` (replication liên tục).
- **Table metrics**: số insert, update, delete, DDL đã hoàn tất của các table đang migrate.

**➕ Bổ sung**
- **Hiểu sâu hơn**: `CDCLatencySource` và `CDCLatencyTarget` là chỉ số hay dùng để biết replication đang chậm bao nhiêu giây. `FreeableMemory` thấp hay `FreeStorageSpace` thấp thường báo hiệu replication instance quá nhỏ.
- **Ví dụ**: tạo alarm khi `CDCLatencyTarget` vượt 60 giây trong 5 phút liên tiếp, gửi SNS cho đội vận hành:

```bash
aws cloudwatch put-metric-alarm --alarm-name dms-cdc-lag \
  --namespace AWS/DMS --metric-name CDCLatencyTarget \
  --dimensions Name=ReplicationInstanceIdentifier,Value=my-repl \
               Name=ReplicationTaskIdentifier,Value=MYTASKID \
  --statistic Average --period 60 --evaluation-periods 5 \
  --threshold 60 --comparison-operator GreaterThanThreshold \
  --alarm-actions arn:aws:sns:us-east-1:111122223333:ops
```

- **Tình huống thi**: "CDC task bị trễ, cần phát hiện sớm." Đáp án: CloudWatch alarm trên CDC latency metrics. Nếu host thiếu RAM/CPU thì tăng kích cỡ replication instance.

---

## Bài: [SAA/DVA/SOA] Amazon S3 - Replication (slide 351)

### Slide 351 · Amazon S3 – Replication (CRR & SRR)
![Slide 351](images/slide-0351.png)

**🎙️ Theo bài giảng**
- Hai loại: **CRR** (Cross-Region Replication, hai region khác nhau) và **SRR** (Same-Region Replication).
- Replication **asynchronous**, chạy nền; hai bucket có thể ở **account khác nhau**.
- Bắt buộc bật **Versioning** ở cả bucket nguồn và đích.
- Phải cấp **IAM permission** cho S3 để đọc/ghi các bucket liên quan.
- Use case CRR: compliance, truy cập latency thấp hơn, replicate sang account khác. SRR: gom log từ nhiều bucket, live replication giữa production và test.

**➕ Bổ sung**
- **Hiểu sâu hơn**: bạn tạo **replication rule** trên bucket nguồn (có thể lọc theo prefix hoặc tag). S3 dùng một **IAM role** mà bạn gán cho rule, role này cần quyền đọc nguồn và ghi đích. Khi có object mới, S3 sao chép sang đích không đồng bộ (thường vài giây đến vài phút). Vì versioning bắt buộc, mỗi version được giữ với cùng version ID.
- **Ví dụ**: rule tối thiểu (JSON rút gọn) cho CRR:

```json
{
  "Role": "arn:aws:iam::111122223333:role/s3-repl-role",
  "Rules": [{
    "ID": "DemoReplicationRule",
    "Status": "Enabled",
    "Priority": 1,
    "Filter": {},
    "DeleteMarkerReplication": { "Status": "Disabled" },
    "Destination": { "Bucket": "arn:aws:s3:::my-dest-bucket" }
  }]
}
```

- **Tình huống thi**: "Giữ bản sao dữ liệu ở region khác để tuân thủ, và đích thuộc account khác." Đáp án: **S3 CRR** (bật versioning cả hai bucket, cấp IAM role, bucket policy ở đích cho phép). "Gom log từ nhiều bucket về một bucket cùng region" → **SRR**.
- **So sánh**:

| | CRR | SRR |
|---|---|---|
| Region | Khác nhau | Cùng region |
| Use case | Compliance, latency, DR | Gom log, prod↔test |
| Chung | Versioning, IAM role, async | Versioning, IAM role, async |

---

## Bài: [SAA/DVA/SOA] Amazon S3 - Replication Hands On (slide 352)

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo bucket nguồn (eu-west-1) và bucket đích (us-east-1; cùng region cũng được cho SRR), **bật versioning ở cả hai** vì replication chỉ chạy khi có versioning.
- Upload `beach.jpg` vào bucket nguồn trước khi có rule: file này không được replicate.
- Vào bucket nguồn → Management → Replication rules → tạo rule (vd `DemoReplicationRule`), enabled, áp cho mọi object, đích là bucket trong account (region đích được nhận diện, nên đây là CRR), tạo IAM role mới.
- Khi lưu, console hỏi có replicate object đã có không; trả lời No. Replication chỉ áp dụng cho object **mới** từ lúc bật rule; object cũ muốn replicate cần **S3 Batch Operation** (tính năng riêng).
- Upload `coffee.jpg`: sau khoảng 5–10 giây xuất hiện ở bucket đích, **version ID giống hệt** bucket nguồn.
- Muốn đưa `beach.jpg` sang thì phải upload version mới của nó.
- Cài đặt **delete marker replication**: mặc định delete marker **không** được replicate, bật tùy chọn thì có. Xoá `coffee.jpg` ở nguồn (tạo delete marker) → delete marker xuất hiện ở bucket đích.
- Xoá **một version cụ thể** (permanent delete) thì **không** được replicate; chỉ delete marker mới được.

**➕ Bổ sung**
- Mẹo: nếu object không sang đích, kiểm tra theo thứ tự: versioning cả hai bucket, rule đang Enabled, object upload **sau** khi tạo rule, IAM role đủ quyền.
- Mẹo: trên đích, object replicate có trạng thái `REPLICA`; ở nguồn, `ReplicationStatus` là PENDING, COMPLETED hoặc FAILED. Dùng `aws s3api head-object` để xem.
- Mẹo: câu "có sẵn hàng triệu object cần replicate" → **S3 Batch Replication**, không phải bật rule đơn thuần.

### Slide 352 · Amazon S3 – Replication (Notes)
![Slide 352](images/slide-0352.png)

**🎙️ Theo bài giảng**
- Sau khi bật replication, chỉ object mới được replicate; object cũ (và object replicate lỗi) dùng **S3 Batch Replication**.
- Với thao tác DELETE: có thể replicate delete marker (tuỳ chọn); xoá có version ID thì không được replicate (tránh xoá độc hại).
- Slide còn nêu: **không có "chaining"**. Bucket 1 → bucket 2 → bucket 3 thì object tạo ở bucket 1 không tới bucket 3 (không được giảng riêng).

**➕ Bổ sung**
- **Hiểu sâu hơn**: ba quy tắc đều nhằm tránh mất dữ liệu hoặc lặp vòng: (1) chỉ object mới; (2) xoá vĩnh viễn một version không lan sang đích, nên kẻ tấn công hoặc người xoá nhầm ở nguồn không xóa được bản sao; (3) không chaining. Nếu cần bucket 3 cũng có dữ liệu, tạo thêm rule **từ bucket 1 sang bucket 3** trực tiếp.
- **Ví dụ**: 100 triệu object đã có trong bucket trước khi bật rule. Bật rule thì chỉ object mới được sao; dùng **S3 Batch Replication** để sao phần còn lại (và cả object đã thất bại trước đó).
- **Tình huống thi**: "Bucket đích cần luôn giữ bản sao dù ai đó xoá object có version ID ở nguồn." Đáp án: mặc định của replication đã không sao chép thao tác xoá có version ID. "Replicate chuỗi A→B→C" thì **không** hoạt động; phải tạo rule A→C.
- **Bẫy thường gặp**:

| Hành động ở nguồn | Có replicate? |
|---|---|
| Upload object mới | Có |
| Object có sẵn trước rule | Không (dùng Batch Replication) |
| Tạo delete marker | Chỉ khi bật delete marker replication |
| Xoá version cụ thể | Không |
| Object đã là bản replica từ bucket khác | Không (không chaining) |

---

## Bài: AWS Storage Gateway - Overview (slide 353–355)

### Slide 353 · Hybrid Cloud for Storage
![Slide 353](images/slide-0353.png)

**🎙️ Theo bài giảng**
- AWS thúc đẩy **hybrid cloud**: một phần hạ tầng on-premises, một phần trên cloud. Lý do: migrate cloud kéo dài, yêu cầu bảo mật, compliance, chiến lược IT.
- S3 là công nghệ lưu trữ độc quyền (không như EFS/NFS gắn thẳng vào server on-premises), nên để đưa dữ liệu S3 ra on-premises phải dùng **AWS Storage Gateway**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: S3 truy cập bằng API HTTP, còn máy chủ on-premises quen với giao thức file/block như NFS, SMB, iSCSI. Cần một lớp "phiên dịch" giữa hai bên; đó là vai trò của Storage Gateway.
- **Ví dụ**: công ty chưa thể chuyển hết sang cloud, nhưng muốn backup file server lên S3 mà người dùng vẫn mở file như thư mục mạng quen thuộc.
- **Tình huống thi**: "Ứng dụng on-premises cần dùng S3 qua giao thức NFS/SMB." Đáp án: **Storage Gateway (File Gateway)**. Viết code gọi S3 API trong ứng dụng cũ sai vì phải sửa app, trong khi gateway cho app dùng giao thức file quen thuộc mà không đổi code.

---

### Slide 354 · AWS Storage Cloud Native Options
![Slide 354](images/slide-0354.png)

**🎙️ Theo bài giảng**
- Tóm tắt storage trên AWS: **block** = EBS hoặc EC2 instance store; **file** = EFS; **object** = S3 và Glacier.

**➕ Bổ sung**
- **Hiểu sâu hơn**: chọn theo cách app truy cập dữ liệu. Block là "ổ đĩa" gắn vào một EC2, file là thư mục dùng chung nhiều máy, object là kho lưu trữ phẳng truy cập qua API.
- **So sánh**:

| Loại | Dịch vụ | Dùng khi |
|---|---|---|
| Block | EBS, instance store | Đĩa cho EC2, database; instance store mất dữ liệu khi stop/terminate |
| File | EFS | Nhiều EC2 chia sẻ một file system (Linux/NFS) |
| Object | S3, Glacier | Lưu trữ lớn, backup, data lake, static content |

- **Tình huống thi**: "Nhiều EC2 ở nhiều AZ cùng đọc/ghi chung một file system." Đáp án: **EFS**. EBS chỉ gắn được cho một instance (trừ Multi-Attach hạn chế), instance store không bền.

---

### Slide 355 · AWS Storage Gateway
![Slide 355](images/slide-0355.png)

**🎙️ Theo bài giảng**
- Storage Gateway là cầu nối giữa dữ liệu on-premises và cloud, cho hệ thống on-premises dùng cloud để mở rộng dung lượng. Use case: disaster recovery, backup & restore, tiered storage.
- Có 3 loại: **File Gateway**, **Volume Gateway**, **Tape Gateway**. Thầy nói không cần nhớ các loại ở kỳ thi này.
- Phía sau dùng EBS, S3, Glacier.

**➕ Bổ sung**
- **Hiểu sâu hơn**: gateway là một appliance (VM hoặc thiết bị) đặt tại on-premises, có cache cục bộ cho dữ liệu hay dùng. App on-premises nói chuyện bằng giao thức quen thuộc, gateway đẩy dữ liệu lên AWS.
- **So sánh nhanh** (để nhận ra từ khoá trong đề, không cần học sâu):

| Loại | Giao thức phía on-premises | Phía sau |
|---|---|---|
| File Gateway | NFS, SMB | S3 |
| Volume Gateway | iSCSI (block) | S3, snapshot EBS |
| Tape Gateway | iSCSI VTL (thư viện băng ảo) | S3, Glacier |

- **Tình huống thi**: "Thay thế bang từ vật lý mà vẫn giữ phần mềm backup hiện tại." Đáp án: **Tape Gateway**. "Chia sẻ file qua SMB/NFS, dữ liệu lưu ở S3" → **File Gateway**.

---

## Bài: AWS Storage Gateway - File Gateway Cache Refresh (slide 356–357)

### Slide 356 · File Gateway – RefreshCache API
![Slide 356](images/slide-0356.png)

**🎙️ Theo bài giảng**
- File Gateway dựa trên S3 và giữ danh sách file để chia sẻ. File ghi qua File Gateway được sync lên S3 và gateway biết ngay.
- File upload **trực tiếp vào S3** thì gateway không biết ngay → người dùng có thể thấy dữ liệu cũ (stale).
- Cách xử lý: gọi **RefreshCache API** để làm mới danh sách file: theo yêu cầu (on-demand), định kỳ qua Lambda, hoặc trigger tự động từ S3 qua Lambda (có thể tốn kém nếu ghi nhiều file).

**➕ Bổ sung**
- **Hiểu sâu hơn**: gateway lưu bản "mục lục" (metadata) của bucket trong cache. Nếu có hệ thống khác ghi thẳng vào S3 (không qua gateway), mục lục này cũ cho đến khi được làm mới.
- **Ví dụ**: pipeline ETL trên AWS ghi file báo cáo vào S3; nhân viên on-premises đọc qua File Gateway nhưng không thấy file mới. Giải pháp: S3 Event → Lambda → gọi `RefreshCache`:

```bash
aws storagegateway refresh-cache \
  --file-share-arn arn:aws:storagegateway:us-east-1:111122223333:share/share-ABC123 \
  --folder-list "/" --recursive
```

- **Tình huống thi**: "File Gateway không hiện file do hệ thống khác ghi trực tiếp vào S3." Đáp án: gọi **RefreshCache** (bằng Lambda trên sự kiện S3 hoặc theo lịch). Khởi động lại gateway là cách thủ công, không đúng thiết kế.
- **Bẫy thường gặp**: ghi qua File Gateway thì không cần refresh. Chỉ cần khi có ghi **ngoài gateway**. Trigger Lambda cho mỗi object có thể đắt khi ghi nhiều file.

---

### Slide 357 · File Gateway – Automating Cache Refresh
![Slide 357](images/slide-0357.png)

**🎙️ Theo bài giảng**
- **Automated Cache Refresh**: File Gateway tự động và định kỳ làm mới cache để khớp với thay đổi trong S3 bucket, không cần gọi RefreshCache API thủ công.
- Vẫn có thể gọi API khi muốn file vừa upload vào S3 hiện ra ngay trên gateway.

**➕ Bổ sung**
- **Hiểu sâu hơn**: thay vì tự dựng Lambda/EventBridge, bạn đặt khoảng thời gian làm mới (cache refresh TTL) trên file share. Tần suất đó quyết định độ trễ tối đa giữa lúc file xuất hiện ở S3 và lúc gateway thấy nó.
- **Tình huống thi**: "Cần gateway tự cập nhật thay đổi trên S3 với ít công vận hành nhất." Đáp án: bật **Automated Cache Refresh** trên file share. Tự viết Lambda theo lịch cũng làm được nhưng nhiều thành phần hơn.
- **So sánh**:

| Cách | Khi nào | Công vận hành |
|---|---|---|
| RefreshCache thủ công/Lambda | Cần thấy ngay khi có sự kiện | Cao hơn |
| Automated Cache Refresh | Chấp nhận độ trễ theo chu kỳ | Thấp |

---
## Bài: [SAA/DVA/SOA] Auto Scaling Groups - Scaling Policies (slide 358–361)

### Slide 358 · Auto Scaling Groups – Scaling Policies
![Slide 358](images/slide-0358.png)

**🎙️ Theo bài giảng**
- **Target tracking**: đơn giản nhất. Chọn metric (vd CPU) và target (vd 40%); ASG tự scale out/in để giữ metric quanh giá trị đó.
- **Simple/Step scaling**: tự định nghĩa **CloudWatch alarm** để thêm hoặc bớt capacity (vd CPU > 70% thêm 2 unit; CPU < 30% bớt 1).
- **Scheduled scaling**: dựa trên pattern đã biết, vd 5 giờ chiều thứ Sáu tăng min capacity lên 10.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ASG cần một "luật" để biết khi nào đổi **desired capacity**. Mỗi loại policy trả lời một câu hỏi khác nhau:
  - *Target tracking*: giống bộ điều nhiệt máy lạnh. Bạn đặt 40 độ, máy tự bật/tắt. Policy tự tạo và quản lý alarm (AlarmHigh/AlarmLow), bạn không phải viết alarm.
  - *Step scaling*: bạn tự tạo alarm, rồi định nghĩa nhiều "bậc". Alarm càng vượt ngưỡng nhiều thì thêm càng nhiều instance. Phản ứng được cả khi alarm đang trong lúc scale (không bị chặn bởi cooldown như simple).
  - *Simple scaling*: một alarm, một hành động cố định, sau đó phải chờ cooldown xong mới phản ứng tiếp. Là loại cũ, ít dùng.
  - *Scheduled*: đặt min/max/desired vào một thời điểm đã biết trước.
- **Ví dụ**: cửa hàng online chạy sale lúc 12:00 mỗi thứ Sáu. Dùng scheduled để nâng min lên 10 lúc 11:45, đồng thời giữ target tracking CPU 50% để xử lý phần tải bất ngờ thêm. Hai loại policy dùng cùng nhau được.
```bash
aws autoscaling put-scaling-policy --auto-scaling-group-name web-asg \
  --policy-name cpu40 --policy-type TargetTrackingScaling \
  --target-tracking-configuration '{"PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},"TargetValue":40.0}'
```
- **Tình huống thi**: "Ứng dụng web cần giữ CPU trung bình quanh 50% với ít công sức quản lý nhất." Đáp án: **target tracking**. Step/simple đúng về kỹ thuật nhưng phải tự tạo và tinh chỉnh alarm. Scheduled sai vì tải không theo giờ cố định.
- **So sánh**:

| Policy | Ai tạo alarm | Dùng khi |
|---|---|---|
| Target tracking | ASG tự tạo | Giữ một metric ở mức mong muốn (mặc định nên chọn) |
| Step | Bạn | Cần phản ứng theo mức độ (nhẹ/nặng) |
| Simple | Bạn | Đơn giản, có cooldown |
| Scheduled | Không cần alarm | Tải biết trước theo giờ/ngày |
| Predictive | Không cần alarm | Tải lặp theo chu kỳ, dự báo bằng ML |

---

### Slide 359 · Auto Scaling Groups – Scaling Policies (Predictive)
![Slide 359](images/slide-0359.png)

**🎙️ Theo bài giảng**
- **Predictive scaling**: liên tục dự báo tải và lên lịch scale trước. ASG phân tích tải lịch sử, tạo forecast rồi lên lịch scaling action; hợp với tải lặp lại theo chu kỳ.

**➕ Bổ sung**
- **Hiểu sâu hơn**: các policy dynamic (target tracking, step) chỉ phản ứng **sau khi** tải đã tăng, nên luôn chậm một nhịp (instance cần vài phút để boot). Predictive scaling dùng machine learning trên dữ liệu CloudWatch của các ngày trước (cần lịch sử, tối thiểu khoảng 24 giờ, càng nhiều càng chính xác) để dự báo 48 giờ tới, rồi launch instance **trước** lúc tải đến. Nó lặp lại việc dự báo mỗi 6 giờ.
- **Ví dụ**: ứng dụng nội bộ công ty, 8:00 sáng mỗi ngày làm việc có 2.000 người đăng nhập cùng lúc. Predictive scaling học được mẫu này, tới 7:40 đã có đủ instance, nhân viên không gặp độ trễ.
- **Mẹo cấu hình**: có chế độ **forecast only** (chỉ dự báo, chưa scale) để kiểm tra độ chính xác trước, rồi mới chuyển sang **forecast and scale**. Thường kết hợp với target tracking: predictive lo phần tải đều đặn, target tracking lo phần đột biến.
- **Tình huống thi**: "Tải tăng đều đặn mỗi sáng thứ Hai, instance mất 10 phút để sẵn sàng, người dùng thấy chậm trong 10 phút đầu." Đáp án: **predictive scaling**. Target tracking sai vì phản ứng sau khi đã chậm. Scheduled cũng giải được, nhưng phải tự đoán giờ và số lượng; đề nói "học từ lịch sử" thì chọn predictive.
- **Bẫy**: predictive không xử lý được tải ngẫu nhiên, không lặp lại (vd flash sale bất ngờ).

---

### Slide 360 · Good metrics to scale on
![Slide 360](images/slide-0360.png)

**🎙️ Theo bài giảng**
- Tuỳ ứng dụng, thường là:
  - **CPUUtilization**: CPU trung bình của các instance; nhận request thì dùng CPU nên cao nghĩa là tải cao.
  - **RequestCountPerTarget**: số request mỗi instance; hợp khi qua test biết mỗi instance chạy tối ưu ở mức nào (ví dụ slide: ALB chia đều, mỗi instance trung bình 3 request, target value 3).
  - **Average Network In/Out** khi ứng dụng bị giới hạn network (nhiều upload/download).
  - **Custom metric** do mình đẩy lên CloudWatch.

**➕ Bổ sung**
- **Hiểu sâu hơn**: metric tốt phải (1) tỉ lệ thuận với tải, (2) **giảm khi thêm instance** (vì tải chia đều), (3) cập nhật đủ nhanh. Vì thế *tổng* số request không tốt (không giảm khi thêm instance), còn *request mỗi instance* thì tốt. Tương tự, metric nên là **trung bình** theo instance.
- **Ví dụ**: ứng dụng API xử lý ảnh, mỗi instance chịu tốt 100 request/phút. Dùng `ALBRequestCountPerTarget` với target 100: có 1.000 request/phút thì ASG giữ khoảng 10 instance. Với CPU thì chưa chắc phản ánh đúng nếu nghẽn nằm ở I/O.
- **Custom metric**: ví dụ ứng dụng worker xử lý hàng đợi SQS. Dùng metric "backlog per instance" = `ApproximateNumberOfMessagesVisible` / số instance đang chạy. Vì số message trong queue không tự giảm khi thêm instance theo kiểu tỉ lệ, nên phải chia theo số instance rồi đẩy lên CloudWatch làm custom metric.
- **Tình huống thi**: "Hàng đợi SQS tăng, worker EC2 cần scale, CPU worker luôn thấp vì phần lớn thời gian chờ I/O." Đáp án: scale theo **backlog per instance** (custom metric). CPU sai vì không phản ánh tải; chỉ dùng `ApproximateNumberOfMessagesVisible` thô cũng kém vì không chia theo số instance.
- **Bẫy**: detailed monitoring (1 phút) giúp scale nhanh hơn so với 5 phút mặc định của basic monitoring.

---

### Slide 361 · Auto Scaling Groups – Scaling Cooldowns
![Slide 361](images/slide-0361.png)

**🎙️ Theo bài giảng**
- Sau một scaling activity, ASG vào **cooldown** (mặc định **300 giây**): không launch/terminate thêm instance để metric ổn định.
- Khi có scaling action: nếu đang cooldown thì bỏ qua; nếu không thì thực hiện.
- Khuyến nghị: dùng **AMI dựng sẵn** để instance sẵn sàng nhanh, nhờ đó giảm được cooldown và scale linh hoạt hơn. Bật **detailed monitoring** để có metric mỗi 1 phút.

**➕ Bổ sung**
- **Hiểu sâu hơn**: cooldown tránh hiện tượng "giật cục" (flapping). Instance mới cần vài phút để boot và bắt đầu nhận tải. Nếu ASG nhìn CPU vẫn cao ngay sau khi vừa launch, nó có thể launch thêm một cách thừa. Cooldown cho metric thời gian để ổn định.
- **Ví dụ**: CPU 90%, ASG thêm 2 instance rồi nghỉ 300 giây. Trong lúc nghỉ, các instance mới nhận tải và CPU giảm về 55%. Không có cooldown, ASG có thể thêm 4-6 instance thừa rồi lại scale in.
- **Tình huống thi**: "ASG scale out quá nhiều instance, rồi scale in ngay, lặp lại liên tục." Đáp án: tăng cooldown (hoặc dùng target tracking có **instance warmup** phù hợp). Giảm cooldown làm tệ hơn. Ngược lại, nếu "scale chậm dù tải cao" thì giảm cooldown và dùng AMI dựng sẵn.
- **So sánh**:

| Khái niệm | Áp dụng | Ý nghĩa |
|---|---|---|
| Default cooldown | Simple scaling (và mặc định của ASG) | Chờ sau mỗi activity |
| Instance warmup | Target tracking, step | Thời gian instance mới chưa được tính vào metric |
| Default instance warmup | Cấp ASG | Giá trị warmup mặc định cho các policy |

- **Bẫy**: cooldown chỉ liên quan tới scaling policy. Việc thay instance không healthy (health check) không bị cooldown này chi phối.

---

## Bài: [SAA/DVA/SOA] Auto Scaling Groups - Scaling Policies Hands On (không có slide)

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tab Automatic scaling có 3 nhóm: dynamic, predictive, scheduled actions.
- **Scheduled action**: đặt desired/min/max, chạy một lần hoặc lặp, có start/end time (vd chuẩn bị cho đợt khuyến mãi biết trước).
- **Predictive scaling**: dựa trên machine learning; chọn metric (CPU, network out, ALB request count hoặc custom) và target (vd 50% CPU/instance); forecast lấy từ dữ liệu cũ nên không demo được ngay (cần chạy khoảng một tuần).
- **Dynamic scaling** có 3 loại. Simple: gắn một CloudWatch alarm (phải tạo trước), khi alarm kích hoạt thì thêm N unit hoặc N%. Step: các bước khác nhau theo mức độ alarm (rất cao thêm 10, cao vừa thêm 1). Target tracking: tự tạo alarm.
- Demo target tracking: average CPU target 40. Đặt max capacity lớn hơn min (vd 3) để có chỗ scale. SSH bằng EC2 Instance Connect, cài `stress` rồi chạy `stress -c 4` để CPU lên 100%.
- Kết quả: Activity history ghi alarm kích hoạt, capacity từ 1 → 2 (rồi lên 3 vì CPU vẫn cao).
- Trong CloudWatch có **2 alarm do target tracking tự tạo**: **AlarmHigh** (scale out; CPU > 40% trong 3 data point/3 phút) và **AlarmLow** (scale in; CPU thấp hơn khoảng 28% trong 15 data point).
- Reboot instance để CPU về thấp thì sau một lúc ASG scale in về 1. Cuối cùng xoá policy để dọn dẹp.

**➕ Bổ sung**
- **Mẹo**: không sửa hay xoá alarm do target tracking tạo; hãy sửa/xoá policy, AWS sẽ tự dọn alarm. Alarm tự tạo có tên bắt đầu bằng `TargetTracking-`.
- **Mẹo**: scale in của target tracking cố ý chậm hơn scale out (AlarmLow cần 15 data point) để tránh cắt capacity quá sớm; max capacity phải lớn hơn min thì mới có chỗ scale.
- **Mẹo**: nếu thi hỏi "làm sao biết vì sao ASG scale?" thì xem **Activity history** của ASG và lịch sử alarm trong CloudWatch.

---

## Bài: Auto Scaling Groups - Lifecycle Hooks (slide 362–363)

### Slide 362 · ASG – Lifecycle Hooks
![Slide 362](images/slide-0362.png)

**🎙️ Theo bài giảng**
- Mặc định instance mới vào **InService** ngay. Với lifecycle hook, instance ở lại **Pending** cho tới khi làm xong việc (vd chạy script): `Pending` → `Pending:Wait` (hook `EC2_Instance_Launching`) → báo lại ASG → `Pending:Proceed` → `InService`.
- Khi terminate cũng vậy: `Terminating` → `Terminating:Wait` (hook `EC2_Instance_Terminating`) → `Terminating:Proceed` → `Terminated`. Có thể tạm dừng để troubleshooting.
- Use case: cleanup, log extraction, health check đặc biệt trước khi vào service.
- Tích hợp qua **EventBridge**, **SNS**, **SQS**; EventBridge là phổ biến nhất (vd kích hoạt Lambda).

**➕ Bổ sung**
- **Hiểu sâu hơn**: lifecycle hook "giữ cửa" instance ở trạng thái Wait để bạn chạy việc của mình. Khi xong, bạn gọi **CompleteLifecycleAction** với kết quả `CONTINUE` hoặc `ABANDON`. Nếu không ai gọi, hết **heartbeat timeout** (mặc định 3600 giây, tối đa 48 giờ) thì ASG áp dụng **default result** (`CONTINUE` hoặc `ABANDON`). Có thể gọi **RecordLifecycleActionHeartbeat** để gia hạn.
- **Ví dụ (launch)**: instance mới phải đăng ký với hệ thống giám sát nội bộ và tải license trước khi nhận traffic. Hook launching giữ instance ở `Pending:Wait`, Lambda làm việc xong rồi gọi complete.
- **Ví dụ (terminate)**: trước khi tắt, upload log ứng dụng lên S3.
```bash
aws autoscaling put-lifecycle-hook --auto-scaling-group-name web-asg \
  --lifecycle-hook-name drain-logs \
  --lifecycle-transition autoscaling:EC2_INSTANCE_TERMINATING \
  --heartbeat-timeout 300 --default-result CONTINUE
aws autoscaling complete-lifecycle-action --auto-scaling-group-name web-asg \
  --lifecycle-hook-name drain-logs --instance-id i-0abc123 --lifecycle-action-result CONTINUE
```
- **Tình huống thi**: "Cần thu thập log từ instance trước khi ASG terminate khi scale in, instance bị xoá nhanh nên log mất." Đáp án: **lifecycle hook Terminating** + EventBridge + Lambda/SSM Run Command đẩy log lên S3. Chỉ dùng CloudWatch agent sẽ mất log chưa kịp gửi; thêm termination protection không giúp vì ASG scale-in vẫn terminate (đó là *scale-in protection* khác).
- **Bẫy**: instance ở `Pending:Wait` **chưa InService** nên chưa nhận traffic từ ELB, và hook launching không làm instance tính vào capacity đang phục vụ.

---

### Slide 363 · ASG – Lifecycle Hooks (ví dụ thu log)
![Slide 363](images/slide-0363.png)

**🎙️ Theo bài giảng**
- Ví dụ: instance vào `Terminating:Wait` → sinh event trên EventBridge → gọi **Systems Manager Run Command** thu log, gửi lên S3 để phân tích hoặc CloudWatch Logs.

**➕ Bổ sung**
- **Hiểu sâu hơn**: luồng này không cần SSH hay agent tự chạy. EventBridge bắt event "EC2 Instance-terminate Lifecycle Action", target gọi Lambda hoặc SSM Automation/Run Command. Run Command chạy script trên instance (vd `aws s3 sync /var/log/app s3://my-logs/`). Cuối cùng gọi `complete-lifecycle-action` để ASG terminate tiếp.
- **Ví dụ pattern EventBridge**:
```json
{
  "source": ["aws.autoscaling"],
  "detail-type": ["EC2 Instance-terminate Lifecycle Action"],
  "detail": {"AutoScalingGroupName": ["web-asg"]}
}
```
- **Tình huống thi**: "Thu log trước khi terminate, ít code nhất, tự động." Đáp án: lifecycle hook + EventBridge rule + SSM Run Command (qua Automation hoặc Lambda). Instance cần **SSM Agent** và IAM instance profile cho SSM; thiếu thì Run Command không chạy.
- **Bẫy**: nếu script chạy lâu hơn heartbeat timeout, instance bị terminate khi chưa upload xong; hãy đặt timeout đủ lớn hoặc gửi heartbeat.

---

## Bài: Auto Scaling Groups - Event Notifications (slide 364–365)

### Slide 364 · ASG – SNS Notifications
![Slide 364](images/slide-0364.png)

**🎙️ Theo bài giảng**
- ASG gửi SNS cho 4 loại event: `autoscaling:EC2_INSTANCE_LAUNCH`, `EC2_INSTANCE_LAUNCH_ERROR`, `EC2_INSTANCE_TERMINATE`, `EC2_INSTANCE_TERMINATE_ERROR`. Không điều chỉnh được dạng message.

**➕ Bổ sung**
- **Hiểu sâu hơn**: bạn gắn một **SNS topic** vào ASG và chọn loại event muốn nhận. SNS rồi fan-out ra email, SMS, SQS, Lambda, HTTP endpoint. Message có nội dung cố định (JSON của ASG), nên muốn chỉ nhận một phần hoặc định dạng lại thì phải qua Lambda.
- **Ví dụ**: team vận hành muốn nhận email mỗi khi launch lỗi vì hết capacity hoặc AMI bị xoá.
```bash
aws autoscaling put-notification-configuration --auto-scaling-group-name web-asg \
  --topic-arn arn:aws:sns:ap-northeast-1:111122223333:asg-events \
  --notification-types autoscaling:EC2_INSTANCE_LAUNCH_ERROR autoscaling:EC2_INSTANCE_TERMINATE_ERROR
```
- **Tình huống thi**: "Cần báo cho team khi ASG launch instance thất bại, giải pháp đơn giản nhất." Đáp án: **ASG notification tới SNS topic** (event `EC2_INSTANCE_LAUNCH_ERROR`). Không cần tạo alarm CloudWatch hay viết Lambda poll API.
- **Bẫy**: SNS notification chỉ báo 4 loại event cơ bản. Muốn lọc theo rule, nhận event của Instance Refresh, hay kích hoạt tự động nhiều target thì dùng **EventBridge** (slide sau).

---

### Slide 365 · ASG – EventBridge Events
![Slide 365](images/slide-0365.png)

**🎙️ Theo bài giảng**
- Cách đầy đủ hơn: tích hợp trực tiếp với **EventBridge**, event ở dạng JSON dễ xử lý, và lọc được theo rule.
- Event: Launching, Launch Successful/Unsuccessful; Terminating, Terminate Successful/Unsuccessful; với **Instance Refresh**: Checkpoint Reached, Started, Succeeded, Failed, Cancelled.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ASG tự phát event lên **default event bus** của EventBridge (không cần cấu hình gì ở ASG). Bạn chỉ tạo **rule** với event pattern rồi gắn target (Lambda, SNS, SQS, Step Functions, SSM Automation...). Nhờ đó một event có thể kích hoạt nhiều hành động và lọc theo tên ASG, loại event.
- **Ví dụ**: khi Instance Refresh của `web-asg` thất bại, gọi Lambda để rollback và gửi cảnh báo Slack.
```json
{
  "source": ["aws.autoscaling"],
  "detail-type": ["EC2 Auto Scaling Instance Refresh Failed"],
  "detail": {"AutoScalingGroupName": ["web-asg"]}
}
```
- **Tình huống thi**: "Khi instance launch thành công, tự đăng ký instance vào hệ thống CMDB và chỉ với ASG `prod-*`." Đáp án: **EventBridge rule** lọc `EC2 Instance Launch Successful` + Lambda. SNS notification không lọc được theo điều kiện và không có định dạng JSON dễ dùng.
- **So sánh**:

| | SNS notification | EventBridge |
|---|---|---|
| Loại event | 4 event launch/terminate | Cả launch/terminate và Instance Refresh, lifecycle action |
| Lọc | Không | Có (event pattern) |
| Target | Topic SNS | Nhiều dịch vụ AWS |
| Cấu hình | Gắn vào ASG | Tạo rule |

---

## Bài: Auto Scaling Groups - Termination Policies (slide 366–367)

### Slide 366 · ASG – Termination Policies
![Slide 366](images/slide-0366.png)

**🎙️ Theo bài giảng**
- Quyết định instance nào bị terminate khi **scale-in**, **Instance Refresh** hoặc **AZ rebalancing**.
- **Default policy**: (1) chọn AZ có nhiều instance nhất; (2) terminate instance có launch template (hoặc launch configuration) cũ nhất; (3) nếu cùng launch template thì chọn instance gần chu kỳ billing hour kế tiếp nhất.
- Ví dụ: 2 instance dùng template cũ, 3 dùng template mới; khi scale in, chọn AZ-A (nhiều instance nhất) rồi terminate instance dùng template cũ nhất.

**➕ Bổ sung**
- **Hiểu sâu hơn**: khi scale in, ASG phải chọn "nạn nhân". Mục tiêu đầu tiên là giữ cân bằng giữa các AZ để không mất tính sẵn sàng cao. Vì vậy bước đầu luôn là chọn AZ đang có **nhiều instance nhất**. Chỉ sau đó mới so tuổi launch template.
- **Ví dụ**: ASG có 3 instance ở AZ-A (2 dùng template v1, 1 dùng v2) và 2 ở AZ-B (dùng v2). Scale in 1 instance: chọn AZ-A, rồi terminate một instance v1. Kết quả còn 2/2 giữa hai AZ, template mới được giữ.
- **Tình huống thi**: "Sau khi nâng template mới, muốn scale in luôn loại instance chạy cấu hình cũ trước." Đáp án: giữ **Default** hoặc đặt `OldestLaunchTemplate`. Cả hai đều ưu tiên bỏ cấu hình cũ, nhưng nhớ rằng bước chọn AZ luôn diễn ra trước.
- **Bẫy**: nhiều người nhớ "terminate instance cũ nhất". Thực tế là "AZ nhiều instance nhất" trước, rồi mới "launch template cũ nhất". **Scale-in protection** có thể bảo vệ instance khỏi bị chọn.

---

### Slide 367 · ASG – Different Termination Policies
![Slide 367](images/slide-0367.png)

**🎙️ Theo bài giảng**
- `Default`; `AllocationStrategy` (giữ các instance còn lại khớp allocation strategy, vd lowest-price cho Spot hoặc On-Demand priority thấp hơn); `OldestLaunchTemplate`; `OldestLaunchConfiguration`; `ClosestToNextInstanceHour`.
- `NewestInstance`: hữu ích khi thử launch template mới rồi scale in thì bỏ luôn instance mới.
- `OldestInstance`: hữu ích khi nâng cỡ instance (vd m5.large → m5.4xlarge) mà không đổi launch template, nên cần xoá instance cũ.
- Có thể dùng một hoặc nhiều policy và chỉ định **thứ tự đánh giá**; cũng có **custom termination policy** chạy bằng Lambda.

**➕ Bổ sung**
- **Hiểu sâu hơn**: chọn policy theo mục tiêu. Muốn tiết kiệm tiền với Spot mix thì `AllocationStrategy`. Muốn thử nghiệm an toàn thì `NewestInstance`. Muốn dọn instance cũ thì `OldestInstance` hoặc `OldestLaunchTemplate`. Custom (Lambda) dùng khi cần logic riêng, vd không terminate instance đang xử lý job dở.
- **Ví dụ**: bạn thử canary launch template mới trên vài instance. Nếu có vấn đề, scale in với `NewestInstance` loại ngay instance mới. Một ví dụ khác: đổi m5.large lên m5.4xlarge bằng cách sửa instance type trong cùng launch template rồi scale in với `OldestInstance` để dần thay.
```bash
aws autoscaling update-auto-scaling-group --auto-scaling-group-name web-asg \
  --termination-policies "OldestLaunchTemplate" "ClosestToNextInstanceHour"
```
- **Tình huống thi**: "Job xử lý dài trên instance, không muốn bị terminate giữa chừng khi scale in." Đáp án: **scale-in protection** cho instance đang bận, hoặc **custom termination policy** (Lambda), hoặc lifecycle hook để chờ job xong. `OldestInstance` sai vì không biết instance nào bận.
- **So sánh**:

| Policy | Chọn terminate | Dùng khi |
|---|---|---|
| Default | AZ đông nhất, template cũ nhất, gần giờ billing | Mặc định, cân bằng AZ |
| OldestInstance | Instance tuổi cao nhất | Đổi instance type trong cùng template |
| NewestInstance | Instance mới nhất | Thử nghiệm template mới |
| AllocationStrategy | Theo chiến lược allocation | Spot/On-Demand mix |
| Custom (Lambda) | Theo logic của bạn | Cần quy tắc riêng |

---

## Bài: Auto Scaling Groups - Warm Pools (slide 368–374)

### Slide 368 · ASG – Scale-out Latency Problem
![Slide 368](images/slide-0368.png)

**🎙️ Theo bài giảng**
- Khi scale out, ASG launch càng nhanh càng tốt, nhưng nhiều app có bước khởi tạo/bootstrap mất vài phút (cập nhật, nạp dữ liệu/state, chạy script cấu hình, nạp cache...).
- Cách cũ: over-provision (tăng chi phí) hoặc dùng Golden Image để giảm thời gian boot; cả hai chưa hoàn hảo. Cách mới: **Warm Pools**.

**➕ Bổ sung**
- **Hiểu sâu hơn**: thời gian từ lúc ASG quyết định scale out đến lúc instance nhận traffic gồm: launch EC2 + boot OS + chạy user data/cấu hình + khởi động app + qua health check của ELB. Với app nặng (Java lớn, nạp cache, cài package) phần này có thể là nhiều phút, trong lúc đó người dùng vẫn chịu tải cao.
- **Ví dụ**: app cần 6 phút để sẵn sàng. Tải tăng đột ngột lúc 9:00, instance mới chỉ phục vụ được lúc 9:06. Trong 6 phút đó, các instance cũ bị quá tải.
- **So sánh các cách giảm độ trễ**:

| Cách | Ưu | Nhược |
|---|---|---|
| Over-provision | Luôn sẵn sàng | Tốn tiền cả khi không dùng |
| Golden AMI | Bỏ bước cài đặt, boot nhanh hơn | Vẫn phải boot OS và khởi động app |
| Predictive scaling | Scale trước khi tải tới | Chỉ hợp tải có chu kỳ |
| Warm Pool | Instance đã khởi tạo sẵn, chi phí thấp khi Stopped/Hibernated | Cần thiết kế lifecycle hook |

- **Tình huống thi**: "Instance mất nhiều phút khởi tạo, scale out chậm, cần giảm chi phí hơn là chạy dư instance." Đáp án: **Warm Pool** (state Stopped hoặc Hibernated). Chỉ tăng min capacity sai vì tốn tiền; giảm cooldown không rút ngắn thời gian khởi tạo của app.

---

### Slide 369 · ASG – Warm Pools
![Slide 369](images/slide-0369.png)

**🎙️ Theo bài giảng**
- Warm pool là nhóm instance **đã khởi tạo sẵn**; khi scale out, ASG lấy instance từ pool thay vì launch mới → giảm latency.
- Ví dụ: desired 3, max 6 → warm pool size mặc định 3 (max capacity − desired).
- Cấu hình size: **minimum warm pool size** (luôn có trong pool); **max prepared capacity** = max capacity của ASG (mặc định) hoặc một số cố định (vd max 1.500, desired 1.000 thì chỉ để 100 trong pool cho dễ quản lý).
- **Trạng thái** instance sau khi khởi tạo: Running, Stopped hoặc Hibernated (Stopped/Hibernated tiết kiệm nhất).
- Instance trong warm pool **không tính vào metric ASG** ảnh hưởng scaling policy cho tới khi được đưa vào ASG.

**➕ Bổ sung**
- **Hiểu sâu hơn**: warm pool như "đội dự bị đã khởi động và làm nóng người". ASG launch instance, chạy toàn bộ bước khởi tạo (qua lifecycle hook), rồi đưa chúng về Stopped/Hibernated/Running chờ sẵn. Khi cần, ASG chỉ việc start chúng và đưa vào `InService`, bỏ qua phần khởi tạo nặng.
- **Cách tính kích thước**: pool size = max prepared capacity − desired capacity (nếu không đặt min size). Ví dụ max 10, desired 4 → pool giữ 6. Nếu đặt `MinSize` = 2 thì pool luôn có ít nhất 2 dù tính ra ít hơn. Vì instance trong pool không tính vào metric ASG nên không làm sai lệch target tracking.
```bash
aws autoscaling put-warm-pool --auto-scaling-group-name web-asg \
  --pool-state Hibernated --min-size 2 --max-group-prepared-capacity 10
```
- **Tình huống thi**: "ASG có max 6, desired 3, warm pool mặc định, hỏi pool giữ bao nhiêu instance?" Đáp án: **3** (max − desired). Đừng nhầm với min size.
- **Bẫy**: warm pool chỉ tiết kiệm khi để pool ở Stopped/Hibernated. Để Running thì gần như trả tiền như over-provision.

---

### Slide 370 · ASG – Warm Pools Pricing: m5.large
![Slide 370](images/slide-0370.png)

**🎙️ Theo bài giảng**
- Over-provision một m5.large chạy liên tục: $0.096/giờ × 24 × 30 = **$69.12/tháng** + EBS.
- Nếu instance ở trạng thái stopped trong warm pool thì chỉ trả EBS: 10 GB × $0.10/GB-tháng = **$1/tháng**. Rẻ nên có thể giữ pool lớn.

**➕ Bổ sung**
- **Hiểu sâu hơn**: instance Stopped không tính tiền compute, chỉ tính EBS (và Elastic IP nếu có). Nên giữ 10 instance warm Stopped chỉ khoảng $10/tháng so với khoảng $691 nếu để chạy.
- **Ví dụ tính nhanh**: 10 instance m5.large, mỗi instance EBS 10 GB. Running: 10 × $69.12 ≈ $691/tháng. Stopped: 10 × $1 = $10/tháng. Tiết kiệm khoảng 98%.
- **Tình huống thi**: "Cần sẵn sàng scale nhanh, tối ưu chi phí." Đáp án: warm pool trạng thái **Stopped** (hoặc Hibernated). Distractor "tăng min size" tốn gấp nhiều lần.
- **Bẫy**: với Hibernated phải cộng dung lượng EBS đủ chứa RAM (nên EBS lớn hơn, chi phí cao hơn một chút nhưng vẫn rẻ so với Running). Instance Running trong warm pool vẫn bị tính tiền như bình thường. Con số giá chỉ là ví dụ của bài giảng, giá thật tuỳ region.

---

### Slide 371 · ASG – Warm Pools – Instance States
![Slide 371](images/slide-0371.png)

**🎙️ Theo bài giảng**
- **Running**: scale-out delay thấp nhất, sẵn sàng nhận traffic ngay, nhưng **tốn tiền** như instance chạy dù chưa phục vụ; thầy không ưu tiên.
- **Stopped**: phải start trước khi phục vụ, và app phải chạy lại quy trình khởi động (chậm); không tính tiền compute, chỉ trả tài nguyên gắn kèm (EBS) nên tiết kiệm.
- **Hibernated**: RAM được ghi xuống disk; khi scale out khởi động nhanh hơn Stopped vì app đã khởi tạo trong bộ nhớ; chi phí như Stopped (chỉ EBS). Lưu ý trạng thái hibernate phải **vừa với EBS volume** (có thể cần volume lớn hơn). Thầy thích lựa chọn này vì kết hợp ưu điểm của stopped và running.

**➕ Bổ sung**
- **Hiểu sâu hơn**: ba trạng thái là ba điểm đánh đổi giữa tốc độ và tiền:

| State | Tốc độ scale out | Chi phí khi chờ | Ghi chú |
|---|---|---|---|
| Running | Nhanh nhất | Tính tiền compute đầy đủ | Gần như over-provision |
| Hibernated | Nhanh (RAM nạp lại từ disk) | Chỉ EBS | Cần bật hibernation và EBS đủ lớn, EBS phải mã hoá |
| Stopped | Chậm hơn (boot lại + khởi động app) | Chỉ EBS | Rẻ nhất, đơn giản nhất |

- **Ví dụ**: app Java mất 4 phút nạp cache vào RAM. Với Stopped, mỗi lần scale out vẫn phải nạp 4 phút. Với Hibernated, RAM (kể cả cache) được khôi phục, instance phục vụ sau vài chục giây.
- **Tình huống thi**: "Cần nạp trạng thái trong bộ nhớ nhanh nhất khi scale out mà vẫn không trả tiền compute cho instance chờ." Đáp án: **Hibernated**. Stopped sai vì mất RAM, Running sai vì tốn tiền.
- **Bẫy**: Hibernate cần launch template bật hibernation, loại instance và AMI hỗ trợ, và root volume EBS mã hoá có dung lượng đủ chứa RAM. Trạng thái Hibernated cũng không thay thế việc cần lifecycle hook.

---

### Slide 372 · ASG – Warm Pools – Instance Reuse Policy
![Slide 372](images/slide-0372.png)

**🎙️ Theo bài giảng**
- Mặc định khi scale in, ASG terminate instance rồi launch instance mới vào warm pool.
- **Instance Reuse Policy** cho phép đưa instance **quay lại warm pool** khi scale in thay vì terminate.

**➕ Bổ sung**
- **Hiểu sâu hơn**: không có reuse policy, vòng đời tốn kém: scale in terminate instance, rồi ASG phải launch instance mới tinh vào pool và khởi tạo lại từ đầu để bù. Có reuse policy thì instance đã khởi tạo được giữ lại, đưa về pool, đỡ tốn thời gian và công launch.
- **Ví dụ**: tải ban ngày cao, ban đêm thấp. Mỗi tối ASG scale in 20 instance. Với reuse, 20 instance này về pool, sáng hôm sau start lại ngay. Không reuse thì phải terminate 20 instance rồi tạo 20 instance mới vào pool.
```bash
aws autoscaling put-warm-pool --auto-scaling-group-name web-asg \
  --pool-state Stopped --instance-reuse-policy ReuseOnScaleIn=true
```
- **Tình huống thi**: "Scale in và scale out lặp lại nhiều lần mỗi ngày, muốn tránh launch lại instance và chạy lại khởi tạo." Đáp án: bật **ReuseOnScaleIn** trong warm pool. Tăng cooldown không giải quyết vấn đề.
- **Bẫy**: reuse chỉ áp dụng khi **scale in**. Instance bị terminate vì unhealthy hoặc Instance Refresh thì vẫn bị thay thế bình thường.

---

### Slide 373 · ASG – Warm Pools – Lifecycle Hooks
![Slide 373](images/slide-0373.png)

**🎙️ Theo bài giảng**
- Dùng warm pool phải kết hợp **lifecycle hooks**. Instance vào pool: `Warmed:Pending` → `Warmed:Pending:Wait` (chờ xác nhận khởi tạo xong) → `Warmed:Pending:Proceed` → `Warmed:Stopped`/`Warmed:Running`/`Warmed:Hibernated`.
- Khi scale out: vào ASG qua `Pending` → `Pending:Wait` → `Pending:Proceed` → `InService` (giống hook thường).
- Scale in không có reuse policy: `Terminating` → `Terminating:Wait` → `Terminating:Proceed` → `Terminated`. Có reuse policy: instance quay lại `Warmed:Pending...` rồi vào trạng thái warm đã chọn.

**➕ Bổ sung**
- **Hiểu sâu hơn**: lifecycle hook là cách để ASG biết "instance đã khởi tạo xong chưa". Nếu không có hook launching, instance vào pool và có thể bị đóng băng (Stopped) khi app còn đang khởi tạo dở, nên pool chứa instance chưa sẵn sàng thật.
- **Cách nhớ**: ba giai đoạn.
  1. **Vào pool**: `Warmed:Pending` → `Wait` (chạy khởi tạo) → `Proceed` → `Warmed:Stopped/Running/Hibernated`.
  2. **Ra pool khi scale out**: instance start lại, đi `Pending:Wait` → `InService` (chạy phần việc còn lại như đăng ký với service discovery).
  3. **Scale in**: terminate hoặc quay về pool nếu có reuse policy.
- **Ví dụ**: hook launching chạy script nạp cache; xong gọi `complete-lifecycle-action`. Instance mới chuyển sang Stopped. Khi scale out, hook Pending có thể chỉ làm thao tác nhẹ (đăng ký vào hệ thống service discovery).
- **Tình huống thi**: "Warm pool giữ instance nhưng app chưa khởi tạo xong, instance bị stop giữa chừng." Đáp án: thêm **lifecycle hook launching** để ASG chờ app khởi tạo xong trước khi chuyển sang `Warmed:*`. Tăng kích thước pool không giúp.
- **Bẫy**: tên trạng thái `Warmed:...` chỉ có khi instance ở/đi vào warm pool, còn `Pending:Wait`, `Pending:Proceed` là trạng thái đưa vào ASG chính.

---

### Slide 374 · ASG – Warm Pools – Lifecycle Hooks (timeline)
![Slide 374](images/slide-0374.png)

**🎙️ Theo bài giảng**
- Tóm tắt một lần scale out: trước tiên instance ở `Warmed:Pending:Wait`, có lifecycle action hoàn tất rồi mới sang trạng thái Stopped (hoặc state đã chọn). Khi có scale-out, instance start lại và vào `Pending:Wait`, làm thêm lifecycle action nếu cần, rồi `InService` để phục vụ traffic.

**➕ Bổ sung**
- **Hiểu sâu hơn**: đọc timeline từ trái sang phải. Giai đoạn 1 (làm nóng) diễn ra **một lần, trước khi có tải**, nên thời gian dài ở đây không ảnh hưởng người dùng. Giai đoạn 2 (scale out thật) chỉ còn phần ngắn: start, hook nhẹ, health check, `InService`.
- **Ví dụ số**: không warm pool: launch 1 phút + khởi tạo 5 phút = 6 phút. Với warm pool Stopped: start khoảng 1 phút + hook nhẹ khoảng 30 giây, tổng khoảng 1,5 phút. Với Hibernated có thể thấp hơn. (Số liệu minh hoạ.)
- **Tình huống thi**: "Muốn khởi tạo nặng xong trước, scale out chỉ làm việc nhẹ." Đáp án: warm pool + lifecycle hook launching. Ghi nhớ: việc nặng chạy ở hook giai đoạn vào pool (`Warmed:Pending:Wait`).
- **Bẫy**: cùng một hook `autoscaling:EC2_INSTANCE_LAUNCHING` được kích hoạt cả khi vào pool và khi vào ASG; script cần phân biệt bằng trường **Origin / Destination** trong event (`EC2`, `WarmPool`, `AutoScalingGroup`).

---

## Bài: Application Auto Scaling - Overview (slide 375–377)

### Slide 375 · AWS Application Auto Scaling
![Slide 375](images/slide-0375.png)

**🎙️ Theo bài giảng**
- Dịch vụ quản lý auto scaling: điều chỉnh capacity để hiệu năng ổn định với chi phí thấp nhất. Quản lý scaling cho **nhiều resource ở nhiều dịch vụ từ một nơi**.
- Chỉ cần trỏ tới app, chọn dịch vụ/resource cần scale (tìm theo **CloudFormation stack, tag** hoặc **EC2 ASG**); không phải tạo alarm và scaling action riêng cho từng dịch vụ.
- Xây scaling plan; hỗ trợ **Target Tracking, Step, Scheduled** scaling policy.

**➕ Bổ sung**
- **Hiểu sâu hơn**: **EC2 Auto Scaling** chỉ scale số instance trong một ASG. **Application Auto Scaling** là API chung để scale capacity của các dịch vụ khác (DynamoDB, ECS, Aurora, Lambda provisioned concurrency...). Cùng khái niệm quen thuộc: scalable target (min/max), scaling policy, scheduled action. Bạn đăng ký resource làm **scalable target** rồi gắn policy.
- **Ví dụ**: bảng DynamoDB provisioned có tải thay đổi theo giờ. Đăng ký read capacity làm scalable target (min 5, max 500) và đặt target tracking để dùng khoảng 70% capacity đã cấp.
```bash
aws application-autoscaling register-scalable-target \
  --service-namespace dynamodb --resource-id table/Orders \
  --scalable-dimension dynamodb:table:ReadCapacityUnits \
  --min-capacity 5 --max-capacity 500
aws application-autoscaling put-scaling-policy --policy-name orders-read \
  --service-namespace dynamodb --resource-id table/Orders \
  --scalable-dimension dynamodb:table:ReadCapacityUnits \
  --policy-type TargetTrackingScaling \
  --target-tracking-scaling-policy-configuration '{"TargetValue":70.0,"PredefinedMetricSpecification":{"PredefinedMetricType":"DynamoDBReadCapacityUtilization"}}'
```
- **Tình huống thi**: "Tự động scale read/write capacity của DynamoDB provisioned theo tải." Đáp án: **Application Auto Scaling** (target tracking). Auto Scaling group sai vì ASG chỉ dành cho EC2. Nếu đề cho phép, on-demand capacity mode cũng bỏ nhu cầu scale, nhưng đề nói "provisioned" thì chọn Application Auto Scaling.
- **So sánh**:

| | EC2 Auto Scaling | Application Auto Scaling |
|---|---|---|
| Phạm vi | Instance EC2 trong ASG | DynamoDB, ECS, Aurora, Lambda... |
| Đơn vị scale | Số instance | Capacity của resource (RCU/WCU, task, replica) |
| API | `autoscaling` | `application-autoscaling` |

---

### Slide 376 · AWS Application Auto Scaling
![Slide 376](images/slide-0376.png)

**🎙️ Theo bài giảng**
- Minh hoạ: một plan có thể gồm cả policy cho EC2 Auto Scaling Group lẫn DynamoDB table (provisioned capacity).

**➕ Bổ sung**
- **Hiểu sâu hơn**: ý của hình là một ứng dụng nhiều tầng (web trên EC2, dữ liệu trên DynamoDB) cần scale **đồng bộ**. Nếu chỉ scale tầng web mà DynamoDB giữ capacity cố định, DynamoDB trở thành nút thắt và request bị throttle. Mỗi tầng vẫn có policy riêng, nhưng được quản lý cùng một chỗ.
- **Ví dụ**: ứng dụng đặt hàng. Lúc sale, ASG tăng từ 4 lên 20 instance, trong khi write capacity của bảng `Orders` được Application Auto Scaling tăng từ 100 lên 1.000 WCU. Nếu quên tầng database, người dùng gặp lỗi `ProvisionedThroughputExceededException` dù web vẫn khoẻ.
- **Tình huống thi**: "Ứng dụng web scale tốt nhưng DynamoDB bị throttle khi tải tăng." Đáp án: bật Application Auto Scaling cho bảng (hoặc chuyển on-demand). Thêm instance vào ASG không giải quyết vì nút thắt ở database.
- **Bẫy**: AWS Auto Scaling (scaling plan) và Application Auto Scaling là hai thứ khác nhau về tên gọi và API. Cách an toàn khi thi: dịch vụ không phải EC2 ASG thì nghĩ tới Application Auto Scaling.

---

### Slide 377 · AWS Application Auto Scaling – Integrated
![Slide 377](images/slide-0377.png)

**🎙️ Theo bài giảng**
- Không cần nhớ hết danh sách. Nên nhớ: **Aurora replicas**, **DynamoDB table và GSI**, **ECS service**, **Lambda provisioned concurrency**, EC2 ASG/Spot Fleet, custom resources.

**➕ Bổ sung**
- Slide còn liệt kê AppStream 2.0, Comprehend, ElastiCache (Valkey/Redis OSS replication group), EMR, Keyspaces, MSK broker storage, Neptune, SageMaker endpoint variants.
- **Hiểu sâu hơn**: mỗi dịch vụ có một **scalable dimension** riêng, là thứ được scale. Ví dụ: `ecs:service:DesiredCount` (số task), `rds:cluster:ReadReplicaCount` (số Aurora replica), `dynamodb:table:WriteCapacityUnits`, `lambda:function:ProvisionedConcurrency`. Với bảng DynamoDB, GSI cũng có dimension riêng nên cần scale riêng.
- **Ví dụ**:
  - ECS service trên Fargate: scale `DesiredCount` theo `ECSServiceAverageCPUUtilization` hoặc `ALBRequestCountPerTarget`.
  - Lambda: đặt scheduled action tăng provisioned concurrency trước giờ cao điểm để tránh cold start.
  - Aurora: thêm/bớt read replica theo CPU của reader.
- **Tình huống thi**: "Giảm cold start của Lambda vào giờ cao điểm đã biết, tối ưu chi phí." Đáp án: Application Auto Scaling với **scheduled scaling** cho provisioned concurrency. Cấu hình provisioned concurrency cố định cả ngày tốn tiền; chỉ tăng memory không giải quyết cold start.
- **Bẫy**: ECS có hai tầng scale. Scale **service** (số task) bằng Application Auto Scaling; scale **instance EC2 của cluster** (nếu dùng EC2 launch type) bằng ASG/capacity provider. Fargate chỉ cần scale service.

---
## Bài: [SOA] Elastic Load Balancer - ALB Rules Deep Dive (slide 378–379)

### Slide 378 · ALB – Listener Rules
![Slide 378](images/slide-0378.png)

**🎙️ Theo bài giảng**
- ALB có nhiều rule (rule 1, rule 2... và **default rule** ở cuối); mỗi rule có target riêng. Rule được xử lý **theo thứ tự**, default rule xử lý sau cùng.
- Action: **forward** tới target group, **redirect** sang URL khác, **fixed-response**.
- Condition: `host-header`, `http-request-method` (GET/POST/PUT...), `path-pattern` (vd `/myapp1`), `source-ip`, `http-header`, `query-string`. Cho phép routing phức tạp tới các target group theo request gốc.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Một **listener** (vd HTTPS:443) chứa danh sách rule. Mỗi rule gồm **priority**, một hoặc nhiều **condition** và **action**. ALB duyệt từ priority nhỏ nhất; rule đầu tiên khớp sẽ được dùng, các rule sau bị bỏ qua. Không rule nào khớp thì chạy default rule.
- Nhiều condition trong cùng một rule là **AND**. Nhiều giá trị trong cùng một condition (vd 2 path) là **OR**.
- Nhờ vậy một ALB duy nhất thay được nhiều ALB: `api.shop.com` → TG API, `/images/*` → TG ảnh, mọi thứ còn lại → TG web. Tiết kiệm chi phí (mỗi ALB tính tiền theo giờ).

**Ví dụ**: redirect HTTP sang HTTPS bằng một rule/action trên listener 80:
```bash
aws elbv2 create-rule --listener-arn <listener-arn> --priority 10 \
  --conditions Field=path-pattern,Values='/old/*' \
  --actions Type=redirect,RedirectConfig='{Protocol=HTTPS,Port=443,Host="#{host}",Path="/new/#{path}",Query="#{query}",StatusCode=HTTP_301}'
```

**Tình huống thi**: Một ALB phục vụ `/api/*` và `/web/*` bằng hai nhóm EC2 khác nhau, bạn muốn tránh tạo thêm load balancer. Đáp án: **path-based routing** bằng listener rule `path-pattern` tới hai target group. Sai: tạo hai ALB (tốn tiền), dùng Route 53 weighted (không phân theo path), dùng NLB (không có rule layer 7).

**Bẫy thường gặp**
| Cần | Dùng |
|---|---|
| Phân theo URL path / host / header | **ALB** listener rule |
| Trả trang bảo trì tĩnh | action **fixed-response** |
| Ép HTTP → HTTPS | action **redirect** |
| Phân theo IP client | condition `source-ip` |

NLB (layer 4) **không** có rule theo path/host.

---

### Slide 379 · Target Group Weighting
![Slide 379](images/slide-0379.png)

**🎙️ Theo bài giảng**
- Trong **một rule** có thể có nhiều target group kèm **weight**. Dùng để phát triển backend từ version này sang version khác, hay còn gọi **blue/green deployment**.
- Ví dụ: users → ALB; Target Group 1 (blue, version cũ) weight 8, Target Group 2 (green, version mới) weight 2 → 80% / 20% traffic. Theo dõi metric của nhóm mới để đánh giá version 2.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Tỷ lệ = weight của TG chia tổng weight. Weight 8 và 2 cho 80/20; 1 và 1 cho 50/50. Đổi weight là đổi ngay trên ALB, **không cần chờ DNS**.
- Đây là kỹ thuật **canary/linear** thủ công: cho 5–10% vào green, xem `HTTPCode_Target_5XX_Count`, `TargetResponseTime` theo từng target group trên CloudWatch, ổn thì tăng dần. Có sự cố thì đặt lại weight green = 0 để rollback tức thì.
- Có thể bật **stickiness ở mức target group** để một user không nhảy qua lại giữa hai version.

**Ví dụ**:
```bash
aws elbv2 modify-listener --listener-arn <arn> --default-actions '[{
  "Type":"forward",
  "ForwardConfig":{"TargetGroups":[
    {"TargetGroupArn":"<blue-tg>","Weight":90},
    {"TargetGroupArn":"<green-tg>","Weight":10}]}}]'
```

**Tình huống thi**: Cần đưa 10% traffic sang bản mới và rollback trong vài giây, client không được phụ thuộc DNS cache. Đáp án: **weighted target groups** trên cùng ALB. Sai: Route 53 weighted (bị cache DNS, rollback chậm), thay AMI trong ASG (không điều khiển được tỷ lệ).

**So sánh**
| | Weighted TG (ALB) | Route 53 weighted |
|---|---|---|
| Tốc độ đổi | Tức thì | Chờ TTL/cache |
| Phạm vi | 1 ALB | Nhiều ALB/region |

---

## Bài: Elastic Load Balancer - Extras (slide 380–381)

### Slide 380 · ELB – DualStack Networking
![Slide 380](images/slide-0380.png)

**🎙️ Theo bài giảng**
- **DualStack** cho client kết nối ELB bằng IPv4 hoặc IPv6; áp dụng cho **ALB và NLB**. VPC phải có IPv6 CIDR và subnet có IPv6.
- Internet-facing ELB có 3 DNS name: IPv4, IPv6 (`ipv6.` prefix) và **dualstack** (`dualstack.` prefix, tự resolve đúng loại IP theo client). Không biết client dùng IP gì thì đưa URL dualstack.
- Target group hỗ trợ IPv4 hoặc IPv6 nhưng **không trộn trong cùng một group**, phải dùng hai target group riêng. ELB đảm bảo IPv4 client vào IPv4 target, IPv6 client vào IPv6 target.
- Nếu chỉ có target IPv4 vẫn bật DualStack được: ELB tự **chuyển IPv6 sang IPv4**.
- Nhắc lại: phải **enable AZ** trên load balancer thì instance ở AZ đó mới nhận traffic.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Địa chỉ IPv4 công khai ngày càng thiếu và có phí, còn nhiều client (mobile, ISP) đã dùng IPv6. DualStack cho phép phục vụ cả hai mà không cần hai load balancer.
- Các bước: (1) thêm IPv6 CIDR vào VPC, (2) gán IPv6 CIDR cho subnet, (3) đặt **IP address type = dualstack** trên ELB, (4) cập nhật route table/security group cho IPv6 (`::/0`).
- ELB là điểm "dịch": client IPv6 vào ELB, ELB nói chuyện IPv4 với backend nếu backend chỉ có IPv4. Backend không phải đổi gì.

**Ví dụ**:
```bash
aws elbv2 set-ip-address-type --load-balancer-arn <arn> --ip-address-type dualstack
```
Trong Route 53 tạo record **A** và **AAAA** kiểu Alias trỏ tới ELB.

**Tình huống thi**: Một ứng dụng cần phục vụ client IPv6 nhưng EC2 phía sau chỉ có IPv4 và không muốn sửa. Đáp án: bật **dualstack** trên ALB/NLB, ELB tự đổi IPv6 sang IPv4. Sai: chạy IPv6 trên mọi EC2 (tốn công).

**Bẫy**: Trộn IPv4 và IPv6 trong cùng target group là **không được**; cần hai target group riêng.

---

### Slide 381 · NLB – PrivateLink Integration
![Slide 381](images/slide-0381.png)

**🎙️ Theo bài giảng**
- Khi service provider VPC và consumer VPC có **IP chồng lấn** thì không peering được. Giải pháp: expose service bằng **NLB** ở VPC provider và tạo **PrivateLink**, sinh **VPC interface endpoint** trong VPC consumer; giao tiếp đi nội bộ trên mạng AWS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- VPC peering yêu cầu CIDR **không chồng lấn**, và peering mở rộng kết nối cho cả VPC. PrivateLink khác: consumer chỉ thấy **một service** qua một ENI (interface endpoint) có IP riêng ngay trong subnet của mình. Traffic không đi qua internet, IGW hay NAT.
- Luồng: provider đặt service sau **NLB** → tạo **endpoint service** (VPC endpoint service) → consumer tạo **interface endpoint** trỏ tới service đó → provider chấp nhận (accept) kết nối nếu bật manual acceptance.
- Kết nối một chiều: consumer gọi provider, provider không tự gọi ngược vào VPC consumer.

**Ví dụ**: Công ty SaaS A bán API cho 500 khách hàng, nhiều khách dùng cùng dải `10.0.0.0/16`. Peering 500 VPC là bất khả thi do chồng CIDR. A đặt API sau NLB và publish endpoint service; mỗi khách tạo interface endpoint trong VPC của họ.

**Tình huống thi**: Hai VPC khác account có CIDR trùng nhau, cần cho app ở VPC B gọi một service nội bộ ở VPC A, bảo mật cao, tối thiểu cấu hình mạng. Đáp án: **PrivateLink** (NLB + endpoint service + interface endpoint). Sai: VPC peering (CIDR trùng), Site-to-Site VPN (phức tạp, chồng IP), IGW công khai (đi qua internet).

**So sánh**
| | VPC Peering | PrivateLink |
|---|---|---|
| CIDR chồng lấn | Không được | Được |
| Phạm vi truy cập | Toàn VPC | Một service |
| Quy mô nhiều consumer | Khó (không transitive) | Tốt |

Ghi nhớ: service phải đứng sau **NLB** (hoặc Gateway Load Balancer).

---

## Bài: [SAA/SOA] NAT Gateway (slide 382–385)

### Slide 382 · NAT Gateway
![Slide 382](images/slide-0382.png)

**🎙️ Theo bài giảng**
- NAT Gateway là NAT do AWS quản lý: băng thông cao hơn, HA, không phải quản trị. Trả tiền theo giờ và băng thông.
- Tạo trong **một AZ cụ thể**, dùng **Elastic IP**. Không dùng được cho EC2 trong **cùng subnet**, chỉ dùng từ subnet khác.
- Cần **Internet Gateway**: Private Subnet → NATGW → IGW.
- Băng thông **5 Gbps**, tự scale tới **100 Gbps**. **Không có security group** để quản lý.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Instance trong private subnet không có IP công khai nên không ra internet trực tiếp được. NAT Gateway đổi IP nguồn (private) thành Elastic IP của nó khi đi ra, và chỉ cho **phản hồi** của kết nối do bên trong khởi tạo đi vào. Internet không chủ động mở kết nối vào instance được.
- Dùng cho: cài/cập nhật package (`yum update`), gọi API bên ngoài, kéo image container.
- NATGW là **zonal**: nó nằm trong một subnet **public** ở một AZ.

**Ví dụ**: tạo NATGW và route:
```bash
aws ec2 create-nat-gateway --subnet-id subnet-pub1 --allocation-id eipalloc-123
aws ec2 create-route --route-table-id rtb-private1 \
  --destination-cidr-block 0.0.0.0/0 --nat-gateway-id nat-0abc
```

**Tình huống thi**: Instance trong private subnet cần tải bản vá từ internet, nhưng không được phép nhận kết nối từ internet, và team không muốn quản trị server. Đáp án: **NAT Gateway** ở public subnet + route `0.0.0.0/0` trong private route table. Sai: gán Elastic IP cho instance (cho phép kết nối vào), đặt instance vào public subnet, NAT instance (phải tự quản trị).

**Bẫy**: Không gắn security group cho NATGW; kiểm soát bằng **NACL** và security group của instance nguồn. NATGW ở public subnet, không phải private.

---

### Slide 383 · NAT Gateway (luồng mạng)
![Slide 383](images/slide-0383.png)

**🎙️ Theo bài giảng**
- Ban đầu EC2 trong private subnet không ra internet được. Tạo NAT Gateway ở **public subnet** (đã nối IGW) nên NATGW có internet; rồi sửa **route table của private subnet** để trỏ về NATGW.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Phân biệt hai route table: **public** có `0.0.0.0/0 → igw-xxx`; **private** có `0.0.0.0/0 → nat-xxx`. Subnet là "public" chỉ vì route table của nó trỏ tới IGW.
- Đường đi gói tin ra: EC2 (private) → route table private → NATGW (public subnet, đổi sang Elastic IP) → route table public → IGW → internet. Phản hồi quay lại theo chiều ngược.

**Tình huống thi**: Đã tạo NATGW nhưng EC2 private vẫn không ra internet. Nguyên nhân thường gặp: (1) route table của private subnet chưa có `0.0.0.0/0 → NATGW`; (2) NATGW đặt nhầm vào private subnet nên không có đường tới IGW; (3) public subnet chứa NATGW chưa có route tới IGW; (4) NACL/security group chặn outbound. 

**Bẫy**: Đặt route `0.0.0.0/0 → NATGW` trong **public** route table sẽ làm hỏng đường tới IGW. NATGW không dùng để cho internet kết nối vào; muốn vậy cần ELB hoặc IP công khai.

---

### Slide 384 · NAT Gateway with High Availability
![Slide 384](images/slide-0384.png)

**🎙️ Theo bài giảng**
- NATGW resilient **trong một AZ**; muốn chịu lỗi AZ phải tạo **nhiều NATGW ở nhiều AZ**.
- Không cần failover chéo AZ: nếu một AZ sập thì EC2 ở AZ đó cũng không truy cập được, nên không cần NAT của nó; mỗi AZ có route table riêng trỏ về NATGW cùng AZ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Một NATGW dự phòng phần cứng trong AZ của nó, nhưng nếu cả AZ gặp sự cố thì NATGW đó mất. Nếu mọi AZ cùng dùng một NATGW, các AZ còn khoẻ cũng mất đường ra internet.
- Mẫu chuẩn: mỗi AZ 1 public subnet + 1 NATGW; mỗi private subnet dùng route table trỏ NATGW **cùng AZ**.
- Lợi ích phụ: tránh phí data transfer chéo AZ giữa EC2 và NATGW.

**Ví dụ**
| AZ | Private route table | Default route |
|---|---|---|
| 1a | rtb-priv-1a | `0.0.0.0/0 → nat-1a` |
| 1b | rtb-priv-1b | `0.0.0.0/0 → nat-1b` |

**Tình huống thi**: Hệ thống 3 AZ yêu cầu truy cập internet vẫn hoạt động khi mất 1 AZ, chi phí hợp lý. Đáp án: **một NATGW mỗi AZ**, route table mỗi AZ trỏ về NATGW của AZ đó. Sai: một NATGW dùng chung (single point of failure theo AZ), ASG NAT instance chạy script failover (phức tạp hơn).

---

### Slide 385 · NAT Gateway vs. NAT Instance
![Slide 385](images/slide-0385.png)

**🎙️ Theo bài giảng**
- **Availability**: NATGW HA trong AZ (tạo thêm ở AZ khác); NAT instance cần script để quản lý failover.
- **Bandwidth**: NATGW tới 100 Gbps; NAT instance tuỳ instance type.
- **Maintenance**: NATGW do AWS quản lý; NAT instance bạn tự vá OS, phần mềm.
- **Cost**: NATGW theo giờ + lượng dữ liệu; NAT instance theo giờ, loại/size EC2 + network.
- **IP**: NATGW có public và private IPv4. **Security group**: NATGW không dùng; NAT instance phải cấu hình. **Bastion host**: NATGW không dùng làm được; NAT instance làm được.
- Với kỳ thi, bấy nhiêu đủ để chọn NATGW hay NAT instance.

**➕ Bổ sung**

**Hiểu sâu hơn**
- NAT instance là EC2 bạn tự chạy. Vì nó chuyển tiếp gói tin không phải do nó làm đích, phải **tắt Source/Destination check** trên instance, nếu không gói tin bị loại.
- NAT instance rẻ cho môi trường nhỏ/dev (một t3.nano), và linh hoạt: port forwarding, làm bastion, gắn security group. NATGW tiện, mạnh, nhưng tốn phí theo giờ và theo GB xử lý.

**Ví dụ**: môi trường dev lưu lượng thấp, cần tiết kiệm → NAT instance. Production 3 AZ, lưu lượng lớn, ít người vận hành → NATGW mỗi AZ.

**Tình huống thi**: Cần NAT, yêu cầu tự động HA, băng thông lớn, không muốn vá lỗi. Đáp án: **NAT Gateway**. Nếu đề nói cần **port forwarding** hoặc **dùng làm bastion host** hoặc **security group trên NAT**, đáp án là **NAT instance**.

**So sánh nhanh**
| Cần | Chọn |
|---|---|
| HA, băng thông cao, ít vận hành | NATGW |
| Port forwarding / bastion / SG | NAT instance |
| Rẻ nhất cho lab | NAT instance |

**Bẫy**: Quên tắt Source/Destination check trên NAT instance là lỗi hay gặp.

---

## Bài: Multi-AZ Architectures (slide 386–387)

### Slide 386 · Multi AZ in AWS
![Slide 386](images/slide-0386.png)

**🎙️ Theo bài giảng**
- Dịch vụ phải **tự bật/chọn** Multi-AZ: EFS, ELB, ASG, Beanstalk (chọn AZ triển khai).
- **RDS, ElastiCache**: Multi-AZ nghĩa là standby synchronous để failover, không phải phục vụ từ nhiều AZ.
- **Aurora**: dữ liệu tự lưu trên nhiều AZ; nhưng các Aurora instance phải tự rải qua nhiều AZ mới có Multi-AZ cho DB.
- **OpenSearch** (managed): multi-master qua nhiều AZ. **Jenkins** tự triển khai: multi-master, tự đảm bảo rải AZ.
- Multi-AZ **có sẵn ngầm định**: S3 (trừ One Zone-IA), DynamoDB, và nhìn chung mọi dịch vụ managed độc quyền của AWS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Một AZ là một hoặc nhiều data center tách biệt trong cùng Region. Chạy ở nhiều AZ để một AZ hỏng không làm sập ứng dụng. Câu hỏi thi thường là: "dịch vụ này đã Multi-AZ sẵn, hay mình phải bật?"
- Ba nhóm cần nhớ:
  1. **Tự bật/cấu hình**: ELB (chọn subnet nhiều AZ), ASG (chọn nhiều subnet), EFS (mount target mỗi AZ), RDS Multi-AZ, ElastiCache Multi-AZ.
  2. **Có sẵn**: S3 (trừ One Zone-IA), DynamoDB, SQS, SNS.
  3. **Tự quản lý**: phần mềm tự cài trên EC2 (Jenkins, DB tự dựng) phải tự rải AZ.
- RDS Multi-AZ chỉ để **HA/failover**, standby **không dùng để đọc** (khác với read replica để scale đọc).

**Ví dụ**: Bật Multi-AZ cho RDS:
```bash
aws rds modify-db-instance --db-instance-identifier mydb --multi-az --apply-immediately
```

**Tình huống thi**: Cần DB quan hệ chịu được lỗi cả AZ, failover tự động, không đổi connection string. Đáp án: **RDS Multi-AZ** (endpoint DNS giữ nguyên, tự chuyển sang standby). Sai: Read Replica (không failover tự động mặc định, replicate async), snapshot (phục hồi thủ công).

**Bẫy**
| Dịch vụ | Multi-AZ nghĩa là gì |
|---|---|
| RDS | Standby sync, không phục vụ đọc |
| Aurora | Storage 6 bản sao qua 3 AZ; instance phải tự thêm ở AZ khác |
| S3 One Zone-IA | **Chỉ một AZ** |
| ASG/ELB | Phải chọn subnet ở nhiều AZ |

---

### Slide 387 · Multi-AZ Architectures
![Slide 387](images/slide-0387.png)

**🎙️ Theo bài giảng**
- Kiến trúc 3 tầng: public subnet cho ALB, private subnet tầng app, private subnet tầng dữ liệu.
- ALB trải trên nhiều subnet/AZ; target group cũng trải nhiều AZ. ALB gửi traffic tới target cùng AZ (tiết kiệm phí network), hoặc qua AZ khác nếu bật **cross-zone load balancing**.
- RDS Multi-AZ: một instance chính và một standby replicate synchronous; request DB đi vào instance chính.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mỗi tầng đặt trong subnet riêng để kiểm soát truy cập bằng security group: ALB SG mở 443 từ internet; app SG chỉ nhận từ ALB SG; DB SG chỉ nhận từ app SG (tham chiếu theo SG, không theo IP).
- Mỗi ELB node nằm ở một AZ. Khi **cross-zone tắt**, mỗi node chỉ chia traffic cho target cùng AZ của nó, nên AZ ít instance sẽ bị quá tải nếu số target mỗi AZ không đều. Khi **bật**, traffic chia đều theo tổng target. Với ALB, cross-zone luôn bật ở mức load balancer và không tính phí data giữa AZ; với NLB/GWLB mặc định tắt và có phí khi bật.

**Ví dụ**: 2 AZ, AZ-a có 2 instance, AZ-b có 8 instance. Cross-zone tắt: mỗi AZ nhận 50% traffic, nên mỗi instance ở AZ-a nhận 25%, ở AZ-b chỉ 6,25%. Cross-zone bật: mỗi instance nhận 10%.

**Tình huống thi**: NLB đưa traffic không đều giữa các instance ở hai AZ có số instance khác nhau. Đáp án: bật **cross-zone load balancing** trên NLB (có tính phí data xuyên AZ). Sai: thêm Elastic IP, đổi sang CLB.

**Bẫy**: Multi-AZ cho web tier (ASG/ALB) khác với Multi-AZ cho DB tier (standby). Hai tầng đều cần cấu hình riêng.

---

## Bài: Blue-Green Architectures (slide 388–389)

### Slide 388 · Blue-Green Architectures (ALB, Route 53)
![Slide 388](images/slide-0388.png)

**🎙️ Theo bài giảng**
- **Cùng một ALB**: listener có target group blue (đang nhận request) và thêm target group green. Chuyển toàn bộ ngay (swap) hoặc dùng **weighted target group** (vd 90% blue/10% green, nếu ổn thì chuyển dần hoặc chuyển hết). ALB tự lo việc điều hướng nên đổi tức thì.
- **Mỗi target group một ALB**: phải chuyển từ ALB này sang ALB kia bằng **DNS (Route 53)**. Vì client cache kết quả DNS nên chuyển chậm, ít kiểm soát, không thể "đổi một phát"; phải chờ client refresh dần.

**➕ Bổ sung**

**Hiểu sâu hơn**
- **Blue/green**: giữ hai môi trường song song. Blue = bản đang chạy, green = bản mới. Chuyển traffic sang green khi sẵn sàng; sự cố thì chuyển ngược về blue (blue vẫn còn nguyên). Khác in-place: không sửa trên môi trường đang chạy.
- Cách 1 (một ALB, hai TG): rollback bằng cách đổi weight, vài giây.
- Cách 2 (hai ALB + Route 53 weighted/failover): linh hoạt hơn khi cần đổi cả hạ tầng (vd ALB, ASG, thậm chí cả stack CloudFormation), nhưng chịu độ trễ DNS (TTL, resolver và browser cache). Nên đặt TTL thấp (vd 60 giây) trước khi chuyển.

**Ví dụ**: Beanstalk có sẵn thao tác **Swap environment URLs** (thực chất là đổi CNAME) cho blue/green giữa hai environment.

**Tình huống thi**: Cần chuyển dần 10% rồi 100% traffic sang bản mới, rollback tức thì, không phụ thuộc cache DNS. Đáp án: **weighted target groups trên một ALB**. Sai: Route 53 weighted giữa hai ALB (bị cache), cập nhật in-place ASG launch template (không có bản cũ để quay lại ngay).

**So sánh**
| | Một ALB, 2 TG | Hai ALB + Route 53 |
|---|---|---|
| Tốc độ chuyển / rollback | Tức thì | Chậm theo DNS |
| Kiểm soát | Cao | Thấp hơn |
| Khi nào dùng | Chỉ đổi backend | Đổi cả hạ tầng hoặc cross-region |

---

### Slide 389 · Blue-Green Architectures (API Gateway, Lambda)
![Slide 389](images/slide-0389.png)

**🎙️ Theo bài giảng**
- **API Gateway stage**: stage Prod nối Lambda v1; triển khai **canary stage** nối Lambda v2, một phần traffic được chuyển sang canary; hài lòng thì **promote**. Kiểm soát toàn bộ traffic, chuyển hết từ prod sang canary khi muốn.
- **Lambda alias**: API Gateway chỉ có một stage không đổi; alias (vd Prod) trỏ v1, deploy v2 rồi điều chỉnh tốc độ/tỷ lệ chuyển traffic v1 → v2 trên alias. Không cần đổi API Gateway hay client.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Lambda **version** là bản bất biến của code. **Alias** là con trỏ có tên (`prod`) tới một version, và có thể chia traffic có trọng số giữa **hai version**. API Gateway gọi alias, nên đổi version phía sau không cần chạm API Gateway.
- CodeDeploy tự động hoá việc này cho Lambda: các cấu hình như `Canary10Percent5Minutes`, `Linear10PercentEvery1Minute`, `AllAtOnce`, kèm CloudWatch alarm để tự rollback.
- API Gateway canary: một phần phần trăm request của stage đi vào canary deployment; có thể promote để canary thành bản chính.

**Ví dụ**: chuyển 10% sang version 2 của alias `prod`:
```bash
aws lambda update-alias --function-name myfn --name prod \
  --function-version 1 \
  --routing-config AdditionalVersionWeights={"2"=0.1}
```

**Tình huống thi**: Cần triển khai dần phiên bản Lambda mới, tự động rollback nếu alarm lỗi tăng, không đổi endpoint API. Đáp án: **Lambda alias weighted + CodeDeploy** (canary/linear). Sai: tạo function mới và đổi URL ở client, Route 53 weighted (không áp dụng cho alias nội bộ).

**So sánh**
| | API Gateway canary | Lambda alias |
|---|---|---|
| Chia traffic ở | Stage API | Alias của function |
| Client/API đổi? | Giữ nguyên URL | Không đổi gì |
| Phù hợp | Đổi cả API/integration | Chỉ đổi code Lambda |

---

## Bài: Multi-Region Architectures (slide 390–393)

### Slide 390 · Multi Region Services
![Slide 390](images/slide-0390.png)

**🎙️ Theo bài giảng**
- (Slide không được giảng riêng.) Các dịch vụ đa region: DynamoDB Global Tables (multi-way replication nhờ Streams), AWS Config Aggregators (multi-region và multi-account), RDS Cross-Region Read Replicas (đọc và DR), Aurora Global Database (một region master, region khác đọc và DR), copy EBS snapshot/AMI/RDS snapshot sang region khác, VPC peering giữa region, Route 53 (mạng DNS toàn cầu), S3 CRR, CloudFront (CDN toàn cầu), Lambda@Edge (vd A/B testing).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Multi-Region dùng cho hai mục đích: **DR** (chịu được mất cả Region) và **giảm độ trễ** cho người dùng ở xa. Phần khó nhất là dữ liệu: phải chọn dịch vụ có sẵn replication liên region.
- Hai kiểu replication cần phân biệt: **active-active** (ghi ở nhiều region: DynamoDB Global Tables) và **active-passive** (một region ghi, các region khác đọc/DR: Aurora Global Database, RDS cross-region read replica).

**Bảng tra nhanh**
| Cần | Dịch vụ |
|---|---|
| NoSQL ghi ở nhiều region | DynamoDB Global Tables |
| SQL, đọc nhanh ở region khác, RPO ~ giây | Aurora Global Database |
| Sao chép object | S3 Cross-Region Replication |
| Nhìn tổng hợp cấu hình nhiều region/account | AWS Config Aggregator |
| Chạy code gần user | Lambda@Edge / CloudFront Functions |

**Tình huống thi**: Ứng dụng toàn cầu cần người dùng ở EU và US cùng **ghi** dữ liệu với độ trễ thấp tại region gần họ. Đáp án: **DynamoDB Global Tables**. Sai: Aurora Global Database (chỉ một region ghi), RDS cross-region read replica (chỉ đọc).

---

### Slide 391 · Multi Region with Route 53
![Slide 391](images/slide-0391.png)

**🎙️ Theo bài giảng**
- Dùng **health check** để DNS failover tự động; record có thể là latency, geoproximity... miễn tương thích với health check.
- Ba loại health check: (1) theo dõi **endpoint** (app, server, resource AWS), nên tạo route `/health` trả HTTP 200; (2) theo dõi **các health check khác** (calculated health check, cho logic phức tạp); (3) theo dõi **CloudWatch alarm**, kiểm soát hoàn toàn: vd throttle của DynamoDB table hay custom metric kích hoạt alarm khiến health check fail.
- Bản thân health check được tích hợp CloudWatch metrics để biết pass hay fail.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Route 53 health checker là các điểm kiểm tra công khai ở nhiều nơi trên thế giới gọi endpoint của bạn. Endpoint **phải truy cập được từ internet** (vì thế cho đúng dải IP của health checker vào security group). Resource **private** (trong VPC) không kiểm tra trực tiếp được.
- Giải pháp cho resource private: tạo **CloudWatch alarm** trên metric của resource rồi cho health check theo dõi alarm đó (loại 3). Đây là điểm thi hay hỏi.
- **Calculated health check** gộp nhiều child bằng AND/OR/NOT, vd "healthy nếu ít nhất 2 trong 3 child healthy". Giúp bảo trì: tắt child để bảo trì mà không kích hoạt failover.

**Ví dụ**: Endpoint `/health` kiểm tra cả kết nối tới DB trước khi trả 200, để failover xảy ra khi app thực sự không phục vụ được, không chỉ khi server sống.

**Tình huống thi**: ALB nằm trong **private** VPC, Route 53 cần failover khi ALB mất khả năng phục vụ. Đáp án: health check **theo dõi CloudWatch alarm** (vd `UnHealthyHostCount`). Sai: health check endpoint trực tiếp (health checker không chạm được IP private).

**So sánh**
| Loại | Dùng khi |
|---|---|
| Endpoint | Public endpoint đơn giản |
| Calculated | Logic gộp nhiều check |
| CloudWatch alarm | Resource private hoặc metric tùy biến |

---

### Slide 392 · Multi-Region Architectures
![Slide 392](images/slide-0392.png)

**🎙️ Theo bài giảng**
- Hai region cùng kiến trúc; **Route 53 latency-based** đưa user tới region gần nhất. Cũng áp dụng với API Gateway + Lambda.
- Tầng dữ liệu dùng **DynamoDB Global Table** nên Lambda mỗi region truy cập dữ liệu độ trễ thấp.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Latency-based routing trả về record của region có độ trễ thấp nhất từ phía user (dựa trên dữ liệu đo của AWS giữa vùng mạng của user và các region), không nhất thiết là gần nhất theo địa lý. Kết hợp **health check** để nếu một region hỏng, user tự được chuyển sang region còn lại.
- Kiến trúc serverless tốt cho multi-region: API Gateway Regional + Lambda + DynamoDB Global Table, mỗi region độc lập và giống hệt nhau (dễ dùng IaC triển khai hai lần).

**Ví dụ** (record latency, CloudFormation):
```yaml
ApiUS:
  Type: AWS::Route53::RecordSet
  Properties:
    HostedZoneName: example.com.
    Name: api.example.com.
    Type: A
    SetIdentifier: us-east-1
    Region: us-east-1
    AliasTarget: { DNSName: !Ref UsApiDomain, HostedZoneId: !Ref UsApiZoneId }
    # tuỳ chọn: HealthCheckId: !Ref UsHealthCheck
```

**Tình huống thi**: User toàn cầu cần độ trễ thấp, hệ thống serverless, dữ liệu phải đọc/ghi ở region gần. Đáp án: Route 53 **latency** + API Gateway/Lambda mỗi region + **DynamoDB Global Tables**. Sai: Route 53 geolocation (chia theo quốc gia, không tối ưu latency), DynamoDB + cross-region read replica (DynamoDB không có khái niệm đó).

---

### Slide 393 · Multi-Region Architectures – Complex Routing
![Slide 393](images/slide-0393.png)

**🎙️ Theo bài giảng**
- Ví dụ routing phức tạp với hai region: `us.example.com` dùng **failover** (primary US, secondary EU); `eu.example.com` dùng failover (primary EU, secondary US); `example.com` là các **alias latency-based** trỏ tới `us.example.com` và `eu.example.com`. Vừa chịu lỗi vừa có latency tốt nhất.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Một record không thể vừa latency vừa failover. Giải pháp: **xếp lớp** (nested) bằng alias. Lớp dưới (`us.`/`eu.`) quyết định primary/secondary; lớp trên (`example.com`) chọn region có latency tốt nhất.
- Luồng: user ở châu Âu → `example.com` chọn latency → `eu.example.com` → nếu EU healthy trả về EU; nếu EU hỏng, failover trả về US.
- Không phải chỉ hai kiểu này: có thể đặt weighted, geolocation... ở từng lớp miễn hợp lý.

**Tình huống thi**: Cần user được đưa tới region có latency tốt nhất, nhưng khi region đó hỏng phải chuyển sang region còn lại. Đáp án: latency record + health check; hoặc nested alias như trên khi cần thêm failover primary/secondary tùy biến. Sai: chỉ failover (không tối ưu latency), chỉ weighted (không tự theo health nếu thiếu check).

**Bẫy**: Alias record không tốn phí truy vấn khi trỏ tới resource AWS; lớp CNAME không được dùng ở zone apex (`example.com`), phải dùng Alias.

---

## Bài: [SAA] Disaster Recovery in AWS (slide 394–402)

### Slide 394 · Disaster Recovery Overview
![Slide 394](images/slide-0394.png)

**🎙️ Theo bài giảng**
- Disaster là sự kiện ảnh hưởng tiêu cực tới business continuity hoặc tài chính; disaster recovery (DR) là chuẩn bị và phục hồi sau đó. Kỳ thi có hỏi về DR (có whitepaper).
- Các kiểu: on-premises → on-premises (DR truyền thống, rất đắt); on-premises → AWS (hybrid recovery); AWS Region A → AWS Region B (full cloud).
- Cần định nghĩa hai khái niệm: **RPO** (Recovery Point Objective) và **RTO** (Recovery Time Objective).

**➕ Bổ sung**

**Hiểu sâu hơn**
- DR khác HA: **HA** xử lý lỗi nhỏ (một instance, một AZ) để không gián đoạn; **DR** xử lý sự cố lớn (mất cả Region, lỗi dữ liệu/ransomware, cháy data center).
- Trên AWS, DR sang Region khác rẻ hơn nhiều so với xây data center thứ hai: chỉ trả phí cho những gì đang dùng.
- Quy trình: xác định RPO/RTO theo yêu cầu business → chọn chiến lược → tự động hoá → **diễn tập định kỳ** (backup chưa từng restore thì chưa chắc dùng được).

**Tình huống thi**: Doanh nghiệp muốn dùng AWS làm nơi phục hồi cho data center on-premises mà không phải xây site thứ hai. Đáp án: DR kiểu **on-premises → AWS (hybrid)**. Sai: thuê thêm co-location (đắt, không linh hoạt), chỉ dùng Multi-AZ (không áp dụng cho on-premises).

**Bẫy**: Multi-AZ ≠ DR. Multi-AZ chỉ bảo vệ khi mất một AZ; mất cả Region cần multi-Region.

---

### Slide 395 · RPO and RTO
![Slide 395](images/slide-0395.png)

**🎙️ Theo bài giảng**
- **RPO**: bao lâu backup một lần, tức bạn chấp nhận mất bao nhiêu dữ liệu. Khoảng từ lần backup cuối tới lúc xảy ra disaster là **data loss** (backup mỗi giờ → mất tối đa 1 giờ; có thể là 1 giờ hoặc 1 phút tuỳ yêu cầu).
- **RTO**: khoảng từ lúc disaster tới lúc phục hồi xong, tức **downtime**. Có thể chấp nhận 24 giờ hoặc chỉ 1 phút.
- RPO/RTO càng nhỏ thì chi phí thường càng cao và quyết định kiến trúc.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Vẽ trục thời gian: `backup cuối` ──(RPO)── `DISASTER` ──(RTO)── `hệ thống chạy lại`. RPO nhìn **về quá khứ** (mất dữ liệu bao lâu), RTO nhìn **về tương lai** (mất dịch vụ bao lâu).
- RPO do **tần suất sao chép dữ liệu** quyết định (snapshot mỗi 24h → RPO 24h; replication liên tục → RPO gần 0). RTO do **tốc độ dựng lại** quyết định (restore thủ công từ snapshot có thể mất nhiều giờ; hệ thống đang chạy sẵn thì vài phút).

**Ví dụ**: Backup lúc 2:00, disaster lúc 2:40, hệ thống lên lại lúc 4:00. Mất dữ liệu 40 phút (nằm trong RPO nếu RPO ≥ 1 giờ). Downtime 80 phút (phải ≤ RTO).

**Tình huống thi**: "Chỉ được mất tối đa 5 phút giao dịch" là **RPO = 5 phút** (không phải RTO). "Dịch vụ phải hoạt động lại trong 15 phút" là **RTO = 15 phút**. Nhầm hai khái niệm này là sai phổ biến.

**So sánh**
| | RPO | RTO |
|---|---|---|
| Đo | Dữ liệu mất | Thời gian ngừng |
| Giảm bằng | Backup/replicate thường xuyên hơn | Tự động hoá, hệ thống chạy sẵn |

---

### Slide 396 · Disaster Recovery Strategies
![Slide 396](images/slide-0396.png)

**🎙️ Theo bài giảng**
- Bốn chiến lược: **Backup and Restore**, **Pilot Light**, **Warm Standby**, **Hot Site / Multi Site**. Đi từ trái sang phải RTO nhanh hơn nhưng tốn tiền hơn.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cách nhớ: "độ sẵn sàng của hệ thống dự phòng" tăng dần.
  - **Backup & Restore**: chỉ có dữ liệu backup, mọi thứ dựng khi cần.
  - **Pilot Light**: chỉ phần lõi (thường DB) chạy, phần còn lại tắt.
  - **Warm Standby**: cả hệ thống chạy cỡ nhỏ, scale khi cần.
  - **Multi Site**: cả hệ thống chạy full ở hai nơi.

**Bảng so sánh**
| Chiến lược | RPO/RTO | Chi phí | Trạng thái dự phòng |
|---|---|---|---|
| Backup & Restore | Giờ | $ | Chỉ backup |
| Pilot Light | Phút → giờ | $$ | DB chạy, app tắt |
| Warm Standby | Phút | $$$ | Full, cỡ nhỏ |
| Multi Site | Giây/gần 0 | $$$$ | Full, active-active |

**Tình huống thi**: Đề cho RTO vài giờ, ngân sách thấp nhất → **Backup & Restore**. RTO vài phút, chỉ cần loài lõi → **Pilot Light/Warm Standby**. Gần như không downtime → **Multi Site**.

---

### Slide 397 · Backup and Restore (High RPO)
![Slide 397](images/slide-0397.png)

**🎙️ Theo bài giảng**
- Từ data center dùng **Storage Gateway** đẩy backup lên S3, lifecycle chuyển sang Glacier để tiết kiệm. Trên cloud: snapshot định kỳ của EBS, Redshift, RDS.
- RPO tuỳ tần suất snapshot (vd 24 giờ hoặc 1 giờ). Khi có disaster mới dùng **AMI** dựng EC2 và restore từ snapshot (RDS, EBS, Redshift).
- Phục hồi lâu nên **RPO và RTO đều cao**, nhưng **rẻ**: không vận hành hạ tầng, chỉ trả phí lưu backup.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Giống như giữ bản sao hồ sơ trong tủ sắt: rất rẻ, nhưng khi cháy nhà phải mất thời gian xây lại nhà.
- Nên dùng **AWS Backup** để lập lịch và quản lý backup tập trung (EBS, RDS, DynamoDB, EFS...), copy sang **Region/account khác**, và dùng IaC (CloudFormation) để dựng lại hạ tầng nhanh.
- Snapshot cần **copy sang Region khác** thì mới sống sót khi mất cả Region.

**Ví dụ**:
```bash
aws ec2 copy-snapshot --source-region ap-northeast-1 --source-snapshot-id snap-0abc \
  --region ap-southeast-1 --description "DR copy"
```

**Tình huống thi**: Công ty chấp nhận phục hồi trong 24 giờ, mất tối đa 24 giờ dữ liệu, cần chi phí thấp nhất. Đáp án: **Backup and Restore** (snapshot hàng ngày, copy sang Region khác). Sai: Warm Standby/Multi Site (quá đắt so với yêu cầu).

---

### Slide 398 · Disaster Recovery – Pilot Light
![Slide 398](images/slide-0398.png)

**🎙️ Theo bài giảng**
- Một bản thu nhỏ của app luôn chạy trên cloud, thường là **lõi quan trọng (pilot light)**. Giống backup/restore nhưng nhanh hơn vì hệ thống quan trọng đã chạy.
- Ví dụ: replicate liên tục DB quan trọng sang **RDS đang chạy**; EC2 chưa chạy. Khi disaster, **Route 53** failover và tạo EC2 trên cloud; RDS đã sẵn sàng.
- RPO và RTO thấp hơn, chi phí vẫn kiểm soát. Là lựa chọn phổ biến, chỉ cho hệ thống lõi quan trọng.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Ẩn dụ: ngọn lửa mồi nhỏ trong bếp gas, luôn cháy; cần nấu lớn thì vặn lửa lên ngay. Dữ liệu (DB) luôn được đồng bộ, phần tính toán (EC2) chỉ bật khi cần.
- EC2 được chuẩn bị sẵn dưới dạng **AMI + launch template + ASG (desired = 0)** hoặc CloudFormation, nên khi disaster chỉ cần tăng số lượng hoặc chạy stack.
- Chi phí chủ yếu: DB đang chạy + lưu trữ; không trả tiền compute khi EC2 tắt.

**Tình huống thi**: Đề yêu cầu RTO vài chục phút, ngân sách hạn chế, dữ liệu phải gần như đồng bộ liên tục. Đáp án: **Pilot Light** (replicate DB liên tục, compute dựng khi cần). Sai: Backup/Restore (RPO cao), Warm Standby (chạy cả app nên đắt hơn).

**Phân biệt với Warm Standby**
| | Pilot Light | Warm Standby |
|---|---|---|
| App tier | Tắt | Đang chạy cỡ nhỏ |
| Có thể nhận request ngay | Không | Có (có thể) |

---

### Slide 399 · Warm Standby
![Slide 399](images/slide-0399.png)

**🎙️ Theo bài giảng**
- Cả hệ thống chạy nhưng ở **kích thước tối thiểu**; khi disaster thì scale lên tải production.
- Ví dụ: data center có reverse proxy, app server, DB chính; Route 53 đang trỏ về đó. Trên cloud có RDS secondary đang chạy (nhận replication), ELB, EC2 Auto Scaling ở mức tối thiểu.
- Disaster thì Route 53 failover sang ELB, app chuyển sang dùng DB RDS, Auto Scaling scale nhanh. Đắt hơn Pilot Light nhưng giảm RPO/RTO.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Khác Pilot Light: toàn bộ stack (ELB, app, DB) đã **chạy**, đã kiểm tra được. Có thể nhận một phần traffic nhỏ hoặc dùng cho test, nên bạn biết chắc nó hoạt động.
- Khi failover, việc chính là **scale out** (ASG tăng desired capacity, nâng cỡ DB nếu cần) và đổi DNS, nên RTO tính bằng phút.

**Ví dụ**: Production ở Tokyo chạy 20 instance. Region DR ở Osaka chạy 2 instance + Aurora replica. Khi sự cố: Route 53 đổi sang Osaka, ASG scale 2 → 20.

**Tình huống thi**: RTO chỉ vài phút, chấp nhận chạy sẵn một phiên bản thu nhỏ để kiểm chứng, không cần active-active. Đáp án: **Warm Standby**. Sai: Pilot Light (phải khởi động app, chậm hơn), Multi Site (quá đắt).

---

### Slide 400 · Multi Site / Hot Site Approach
![Slide 400](images/slide-0400.png)

**🎙️ Theo bài giảng**
- **RTO rất thấp (phút hoặc giây)**, nhưng rất đắt. Chạy **full production scale cả ở AWS lẫn on-premises**; Route 53 điều hướng tới cả hai (**active-active**), có data replication.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cả hai site đều phục vụ user thật nên khi một bên hỏng, bên kia đã đủ công suất (mỗi site phải chịu được 100% tải). Failover thường chỉ là Route 53 bỏ record hỏng nhờ health check.
- Thách thức chính là **đồng bộ dữ liệu hai chiều** (xung đột ghi). Vì thế hay dùng DynamoDB Global Tables hoặc thiết kế dữ liệu phân vùng.
- Chi phí ≈ gấp đôi chạy một site.

**Tình huống thi**: Sàn giao dịch không chấp nhận downtime quá vài giây và dữ liệu gần như không mất, ngân sách không là vấn đề. Đáp án: **Multi Site / Hot Site (active-active)**. Sai: Warm Standby (cần scale nên có khoảng trễ), Pilot Light (phải bật app).

---

### Slide 401 · All AWS Multi Region
![Slide 401](images/slide-0401.png)

**🎙️ Theo bài giảng**
- Phiên bản toàn cloud: nhiều region, vd **Aurora Global Database** (primary ở một region, secondary replicate sang region kia); cả hai region chạy production, failover bất cứ lúc nào.
- Đề thi sẽ hỏi theo kịch bản: nên chọn backup/restore, pilot light, warm standby hay multi site.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Aurora Global Database: một **primary region** nhận ghi, các **secondary region** (đọc) nhận dữ liệu qua replication ở tầng storage, độ trễ thường dưới 1 giây. Khi sự cố có thể **promote** một secondary thành primary, RTO thường tính bằng phút và RPO tính bằng giây.
- Phần lớn kiến trúc đã định nghĩa bằng IaC (CloudFormation/StackSets) để dựng đúng hệ thống ở region thứ hai.

**Câu đố thường gặp**
| Yêu cầu | Chọn |
|---|---|
| SQL, đọc local ở region khác, RPO giây | Aurora Global Database |
| NoSQL ghi ở nhiều region | DynamoDB Global Tables |
| RDS (không Aurora) DR sang region khác | Cross-region read replica, promote khi cần |

**Tình huống thi**: Cần DR cho Aurora MySQL sang region khác với RPO dưới 1 phút và RTO dưới 1 giờ, ít thao tác. Đáp án: **Aurora Global Database**. Sai: copy snapshot mỗi giờ (RPO ~1 giờ), Aurora Multi-AZ (chỉ trong một region).

---

### Slide 402 · Disaster Recovery Tips
![Slide 402](images/slide-0402.png)

**🎙️ Theo bài giảng**
- **Backup**: EBS snapshot, RDS automated backup/snapshot; đẩy định kỳ lên S3/S3 IA/Glacier với lifecycle policy, Cross-Region Replication; từ on-premises dùng Snowball hoặc **Storage Gateway**.
- **High availability**: dùng Route 53 chuyển DNS giữa các region; RDS Multi-AZ, ElastiCache Multi-AZ, EFS, S3; dùng **Site-to-Site VPN** làm phương án dự phòng khi Direct Connect hỏng.
- **Replication**: RDS cross-region replication, Aurora + Global Database, phần mềm replicate DB từ on-premises sang RDS, Storage Gateway.
- **Automation**: CloudFormation/Elastic Beanstalk dựng lại cả môi trường; CloudWatch alarm để recover/reboot EC2; Lambda cho automation tuỳ biến. Tự động hoá toàn bộ DR là rất tốt.
- **Chaos**: cố tình gây lỗi để biết hệ thống chịu được. Netflix có **Simian Army** (chaos monkey) terminate ngẫu nhiên EC2 ngay trên production.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Danh sách trên chia theo vai trò: **Backup** (có bản sao), **HA** (không gián đoạn), **Replication** (dữ liệu ở nơi khác gần real-time), **Automation** (dựng lại không cần tay), **Chaos** (kiểm chứng định kỳ).
- AWS có dịch vụ **AWS Fault Injection Service (FIS)** để làm chaos engineering có kiểm soát (stop instance, làm chậm network...), kèm stop condition dựa trên CloudWatch alarm.
- **Site-to-Site VPN** làm backup cho **Direct Connect**: Direct Connect nhanh và ổn định nhưng lắp đặt lâu và là một đường vật lý; VPN qua internet chạy nhanh để dự phòng.

**Ví dụ** (CloudWatch alarm tự recover EC2):
```bash
aws cloudwatch put-metric-alarm --alarm-name ec2-recover --namespace AWS/EC2 \
  --metric-name StatusCheckFailed_System --dimensions Name=InstanceId,Value=i-0abc \
  --statistic Maximum --period 60 --evaluation-periods 2 --threshold 1 \
  --comparison-operator GreaterThanOrEqualToThreshold \
  --alarm-actions arn:aws:automate:ap-northeast-1:ec2:recover
```

**Tình huống thi**: Muốn kiểm chứng hệ thống chịu lỗi bằng cách cố ý làm hỏng thành phần. Đáp án: **chaos engineering** (ví dụ AWS FIS, Simian Army). Sai: chỉ viết tài liệu DR mà không diễn tập, hoặc chỉ xem metric.

**Bẫy**: Direct Connect không tự mã hoá; VPN dự phòng được mã hoá IPsec. Recover action chỉ áp dụng cho lỗi **system status** (phần cứng), không phải instance status.
