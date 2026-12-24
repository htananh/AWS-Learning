# Phần 08 – Databases (Cơ sở dữ liệu)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 454–492, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 99 – DynamoDB](#bài-99--dynamodb) (slide 454–466)
- [Bài 100 – Amazon OpenSearch](#bài-100--amazon-opensearch) (slide 467–470)
- [Bài 101 – RDS](#bài-101--rds) (slide 471–479)
- [Bài 102 – Aurora – Part 1](#bài-102--aurora--part-1) (slide 480–486)
- [Bài 103 – Aurora – Part 2](#bài-103--aurora--part-2) (slide 487–492)

---

## Bài 99 – DynamoDB

### Slide 454 · Databases
![Slide 454](images/slide-0454.png)

**🎙️ Theo bài giảng**
Slide chuyển đề mục sang phần Databases, mở đầu bằng DynamoDB. Thầy nhấn mạnh phần này xét ở góc độ kiến trúc, đó là mức cần cho kỳ thi.

**➕ Bổ sung**
Phần này so sánh DynamoDB (NoSQL), OpenSearch (tìm kiếm), RDS và Aurora (quan hệ). Với SA Pro, câu hỏi thường là "khi nào chọn dịch vụ nào".

---

### Slide 455 · DynamoDB – in short
![Slide 455](images/slide-0455.png)

**🎙️ Theo bài giảng**
- DynamoDB: NoSQL, managed hoàn toàn, serverless, scale tới 1 triệu request/giây.
- Kiến trúc gần giống Apache Cassandra, nên người dùng Cassandra có thể chuyển sang DynamoDB.
- Không phải cấp phát ổ đĩa. Mỗi object tối đa 400 KB. Muốn lưu object lớn hơn: để file trong S3 và lưu tham chiếu tới nó trong DynamoDB.
- Hai chế độ dung lượng:
  - **Provisioned**: tự khai báo WCU/RCU, có thể bật auto scaling. Scale mượt nhất, chi phí tốt hơn.
  - **On-demand**: trả tiền theo từng lần đọc/ghi. Hợp khi tải không đoán trước, hoặc lúc đang phát triển.
- Hỗ trợ CRUD. Đọc có thể eventually consistent hoặc strongly consistent.
- Hỗ trợ transaction trên nhiều bảng, tức có ACID.
- Có backup và point-in-time recovery.
- Table class **Standard-IA**: lưu trữ rẻ hơn, đọc/ghi đắt hơn, hiệu năng bảng không đổi.
- Có thể reserve RCU/WCU (chế độ provisioned) với cam kết 1 hoặc 3 năm.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| RCU / WCU | Đơn vị dung lượng đọc / ghi |
| Eventually / strongly consistent | Nhất quán cuối cùng / nhất quán mạnh |
| PITR | Khôi phục về một thời điểm |

**Mẹo thi:** Tải spiky, không đoán được → on-demand. Tải ổn định, dự đoán được → provisioned + reserved capacity.

**Hiểu sâu hơn**
- RCU: 1 RCU = 1 lần đọc strongly consistent/giây cho item tới 4 KB (hoặc 2 lần eventually consistent). WCU: 1 WCU = 1 lần ghi/giây cho item tới 1 KB. Item lớn tốn nhiều đơn vị hơn.
- On-demand không cần khai báo gì, nhưng giá mỗi request cao hơn. Provisioned rẻ hơn khi tải ổn định. Auto scaling của provisioned phản ứng theo vài phút, nên không theo kịp đỉnh tải tăng đột ngột.
- Standard-IA hợp với bảng lưu nhiều dữ liệu ít truy cập (log, lịch sử đơn hàng).

**Ví dụ**
Game mobile ra mắt, lượng người chơi không ai đoán được → bật on-demand. Sau 3 tháng tải ổn định → chuyển sang provisioned + auto scaling + reserved capacity để giảm chi phí.

**Tình huống thi**
Ứng dụng thương mại điện tử có đợt flash sale bất ngờ, DB hay bị `ProvisionedThroughputExceededException`. Cần giải pháp ít vận hành nhất.
→ Chuyển bảng sang **on-demand**. Sai: tăng RCU/WCU thủ công (phải đoán trước, vẫn có thể thiếu); chuyển sang RDS (không phải NoSQL, scale kém hơn, tốn việc di chuyển).

**So sánh**
| | Provisioned | On-demand |
|---|---|---|
| Khai báo capacity | Có | Không |
| Giá | Rẻ hơn khi ổn định | Đắt hơn mỗi request |
| Tải đột biến | Dễ throttle | Xử lý tốt |

---

### Slide 456 · DynamoDB - Basics
![Slide 456](images/slide-0456.png)

**🎙️ Theo bài giảng**
- DynamoDB gồm các **table**. Mỗi table có primary key, phải quyết định ngay lúc tạo.
- Số item (tương đương row) không giới hạn.
- Mỗi item có các attribute (giống cột), thêm dần theo thời gian được, giá trị có thể null.
- Item tối đa 400 KB.
- Kiểu dữ liệu:
  - Scalar: String, Number, Binary, Boolean, Null.
  - Document: List, Map.
  - Set: String Set, Number Set, Binary Set.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Khác RDS, DynamoDB không có schema cố định ngoài primary key. Hai item trong cùng bảng có thể có attribute khác nhau.
- Kiểu Map/List cho phép lưu JSON lồng nhau trong một item (ví dụ địa chỉ giao hàng), nhưng item vẫn bị giới hạn 400 KB.

**Ví dụ**
```json
{
  "user_id": {"S": "u-1001"},
  "name":    {"S": "An"},
  "tags":    {"SS": ["vip", "beta"]},
  "address": {"M": {"city": {"S": "Hanoi"}, "zip": {"S": "100000"}}}
}
```

**Tình huống thi**
Ứng dụng cần lưu đối tượng 2 MB gắn với từng user và tra cứu nhanh theo `user_id`. → Lưu file trong **S3**, lưu key S3 + metadata trong DynamoDB. Sai: nhét thẳng vào item (vượt 400 KB).

---

### Slide 457 · DynamoDB – Primary Keys (Partition key)
![Slide 457](images/slide-0457.png)

**🎙️ Theo bài giảng**
- Lựa chọn 1: chỉ **partition key** (còn gọi là HASH).
- Giá trị phải duy nhất cho từng item, vì cốt lõi của primary key là tính duy nhất.
- Partition key cần đủ "đa dạng" để dữ liệu được phân phối đều.
- Ví dụ: bảng users dùng `user_id`. Mỗi người (John, Katie) có một `user_id` riêng, nên đây là lựa chọn tốt.

**➕ Bổ sung**
Đừng dùng khóa ít giá trị như `country` hay `status`, vì dễ tạo hot partition.

**Hiểu sâu hơn**
DynamoDB băm (hash) partition key để quyết định item nằm ở partition vật lý nào. Nếu quá nhiều request dồn vào cùng một giá trị key, partition đó bị quá tải trong khi các partition khác rảnh. Đó là **hot partition**: bảng bị throttle dù tổng capacity vẫn còn.

**Ví dụ**
| Partition key | Đánh giá |
|---|---|
| `user_id` (UUID) | Tốt, phân bố đều |
| `device_id` | Tốt nếu nhiều thiết bị |
| `status` (ACTIVE/INACTIVE) | Tệ, chỉ 2 giá trị |
| `date` (hôm nay) | Tệ, mọi ghi hôm nay vào một key |

**Tình huống thi**
Bảng ghi sự kiện dùng ngày làm partition key và bị throttle vào giờ cao điểm. → Đổi sang key có cardinality cao (ví dụ `device_id`, hoặc thêm hậu tố ngẫu nhiên); thêm DAX nếu là hot key đọc. Sai: chỉ tăng WCU (capacity chia cho các partition, hot key vẫn nghẽn).

---

### Slide 458 · DynamoDB – Primary Keys (Partition + Sort key)
![Slide 458](images/slide-0458.png)

**🎙️ Theo bài giảng**
- Lựa chọn 2: **partition key + sort key**. Cái phải duy nhất là tổ hợp của hai giá trị. Partition key có thể lặp lại, miễn sort key đi kèm khác nhau.
- Dữ liệu được nhóm theo partition key. Sort key còn được gọi là range key.
- Ví dụ bảng users-games: partition key là `user_id`, sort key là `game_id`. Một user chơi nhiều game, mỗi cặp `user_id` + `game_id` là duy nhất.
- Sort key tốt khác: timestamp, khi mô tả sự kiện xảy ra theo thời gian của một `user_id`.
- Bảng ví dụ: user `12broiu45` có hai game, một thắng một thua. Cột Result là attribute.

**➕ Bổ sung**

**Hiểu sâu hơn**
Composite key cho phép mô hình "một-nhiều": một partition key giữ nhiều item, sắp xếp theo sort key. Nhờ vậy `Query` có thể lấy một dải item cùng partition bằng một lệnh (ví dụ `begins_with`, `between`). `Scan` thì đọc toàn bảng nên chậm và tốn RCU.

**Ví dụ**
```bash
aws dynamodb query --table-name UserGames \
  --key-condition-expression "user_id = :u AND game_id BETWEEN :a AND :b" \
  --expression-attribute-values '{":u":{"S":"12broiu45"},":a":{"S":"g100"},":b":{"S":"g200"}}'
```

**Tình huống thi**
Cần lấy 50 đơn hàng mới nhất của một khách. → Partition key `customer_id`, sort key `order_timestamp`, `Query` với `ScanIndexForward=false` và `Limit=50`. Sai: Scan rồi lọc (đọc cả bảng, đắt).

---

### Slide 459 · DynamoDB – Indexes
![Slide 459](images/slide-0459.png)

**🎙️ Theo bài giảng**
- Một object gồm partition key, sort key (tùy chọn) và các attribute. Index được định nghĩa thêm lên trên.
- **LSI** (Local Secondary Index): giữ nguyên partition key, chọn sort key khác. Phải định nghĩa **lúc tạo bảng**, không thêm sau được.
- **GSI** (Global Secondary Index): đổi được primary key, sort key là tùy chọn. Tạo **sau khi bảng đã có** được.
- Chỉ query được theo PK + sort key của bảng chính và của các index. Khác RDS là query tùy ý theo cột nào cũng được. Với DynamoDB phải nghĩ trước các query rồi tạo index tương ứng.
- Thầy nói DynamoDB là trọng tâm của kỳ thi developer, ít hơn ở SA Pro. Không cần nhớ hết chi tiết, chỉ cần nhớ sự khác nhau giữa LSI và GSI, và rằng muốn query một attribute thì cần index.

**➕ Bổ sung**
| | LSI | GSI |
|---|---|---|
| Partition key | Giữ nguyên | Có thể đổi |
| Thời điểm tạo | Chỉ lúc tạo bảng | Bất kỳ lúc nào |

GSI có RCU/WCU riêng. Nếu GSI bị throttle thì ghi vào bảng chính cũng bị ảnh hưởng.

**Hiểu sâu hơn**
Bảng chính chỉ truy vấn hiệu quả theo primary key. Muốn tra cứu theo attribute khác (ví dụ email), cần một index: DynamoDB giữ bản sao dữ liệu đã sắp xếp theo khóa mới. Index tốn thêm dung lượng lưu trữ và (với GSI) thêm capacity ghi.

**Ví dụ**
Bảng `Orders` (PK `customer_id`, SK `order_id`). Cần "tất cả đơn theo trạng thái trong ngày" → tạo GSI: PK `status`, SK `order_date`. Cần "đơn của một khách theo tổng tiền" → LSI: PK `customer_id`, SK `total`, nhưng phải quyết định từ lúc tạo bảng.

**Tình huống thi**
Bảng đang chạy production, cần thêm kiểu truy vấn theo attribute `email`. → Tạo **GSI** (LSI không thêm được sau khi tạo bảng). Sai: tạo LSI; hoặc dùng Scan với filter (chậm, đắt).

**Bẫy thường gặp**
- GSI chỉ hỗ trợ eventually consistent. LSI hỗ trợ cả strongly consistent.
- GSI thiếu WCU → request ghi vào bảng chính cũng bị throttle.
- Cần "tìm kiếm văn bản tự do" thì index DynamoDB không đủ, dùng OpenSearch.

---

### Slide 460 · DynamoDB – Important Features
![Slide 460](images/slide-0460.png)

**🎙️ Theo bài giảng**
- **TTL**: item tự hết hạn sau một mốc thời gian (epoch) chỉ định.
- **DynamoDB Streams**: phản ứng theo thời gian thực với thay đổi trên bảng. Lambda đọc rất phổ biến, EC2 cũng được. Dữ liệu stream lưu **24 giờ**.
- Kiến trúc rất phổ biến: các thao tác create/update/delete vào bảng được đẩy vào stream, Lambda đọc stream, rồi ghi tiếp sang OpenSearch, hoặc Kinesis (ví dụ để có ứng dụng Kinesis Analytics phía sau).
- **Global Tables**: bảng nhân bản qua nhiều region, kiểu **active-active**, nhiều region được. Phải bật DynamoDB Streams trước.
- Dùng cho truy cập độ trễ thấp ở nhiều region, hoặc chiến lược DR có RTO rất thấp.
- Ví dụ: bảng ở us-east-1 và ap-southeast-2. Thay đổi ở bên nào cũng được nhân bản sang bên kia.

**➕ Bổ sung**
- Xóa bằng TTL không tốn WCU.
- "Ghi được ở nhiều region với độ trễ thấp" → Global Tables. Aurora Global Database chỉ ghi ở một region chính.

**Hiểu sâu hơn**
- **Streams**: mỗi thay đổi (insert/modify/remove) tạo một bản ghi theo thứ tự theo từng item. Bạn chọn nội dung bản ghi: chỉ key, ảnh mới, ảnh cũ, hoặc cả hai. Lambda đọc qua event source mapping.
- **TTL**: bạn chọn một attribute kiểu Number chứa epoch time. DynamoDB xóa nền sau khi hết hạn; item không bị xóa đúng giây, nên đừng dựa vào TTL cho logic bảo mật chính xác.
- **Global Tables**: ghi vào region nào cũng được, DynamoDB nhân bản sang các region còn lại. Xung đột ghi cùng lúc được giải quyết kiểu "last writer wins".

**Ví dụ**
```
Client -> DynamoDB table -> DynamoDB Streams -> Lambda -> OpenSearch / SNS / S3
```
Bảng phiên đăng nhập có `expires_at` làm TTL: phiên tự dọn, không tốn WCU.

**Tình huống thi**
Ứng dụng toàn cầu cần đọc/ghi độ trễ thấp ở Tokyo và Virginia, và chịu được mất một region. → **DynamoDB Global Tables**. Sai: Aurora Global Database (chỉ một region ghi); RDS cross-region read replica (chỉ đọc).

**So sánh**
| Cần | Chọn |
|---|---|
| Phản ứng với thay đổi bảng | DynamoDB Streams + Lambda |
| Tự xóa dữ liệu hết hạn | TTL |
| Multi-region active-active | Global Tables |

---

### Slide 461 · DynamoDB – Fine-Grained Access Control
![Slide 461](images/slide-0461.png)

**🎙️ Theo bài giảng**
- Dùng federated login (Web Identity Federation hoặc Cognito Identity Pools) để người dùng nhận credential tạm. Gắn cho họ một IAM role có **Condition** giới hạn việc họ được làm.
- Policy mẫu: cho các action GetItem, BatchGetItem, Query, PutItem, UpdateItem, DeleteItem, BatchWriteItem trên một bảng cụ thể, kèm điều kiện.
- Điều kiện dùng `LeadingKeys` đối chiếu với biến của Cognito identity, được thay bằng giá trị của từng user lúc chạy. Kết quả: giới hạn truy cập ở mức **row** theo giá trị primary key, nên user chỉ đọc/sửa dữ liệu của mình.
- `Attributes`: giới hạn các attribute (mức cột) mà user nhìn thấy.
- Tóm lại: federated login + condition `LeadingKeys` cho cấp row, `Attributes` cho cấp cột.

**➕ Bổ sung**
Ví dụ rút gọn:
```json
"Condition": {
  "ForAllValues:StringEquals": {
    "dynamodb:LeadingKeys": ["${cognito-identity.amazonaws.com:sub}"]
  }
}
```

**Hiểu sâu hơn**
Thay vì viết code kiểm tra quyền ở backend, bạn đẩy việc kiểm tra xuống IAM. Mobile app đăng nhập Cognito/Web Identity, nhận credential tạm gắn một role. Policy của role dùng biến identity để chỉ cho phép truy cập item có partition key trùng với user đó. App gọi thẳng DynamoDB mà vẫn an toàn, không cần server trung gian.

**Ví dụ**
```json
{
  "Effect": "Allow",
  "Action": ["dynamodb:GetItem","dynamodb:Query","dynamodb:PutItem"],
  "Resource": "arn:aws:dynamodb:us-east-1:111122223333:table/GameScores",
  "Condition": {
    "ForAllValues:StringEquals": {
      "dynamodb:LeadingKeys": ["${cognito-identity.amazonaws.com:sub}"],
      "dynamodb:Attributes": ["UserId","GameTitle","Score"]
    },
    "StringEqualsIfExists": {"dynamodb:Select": "SPECIFIC_ATTRIBUTES"}
  }
}
```

**Tình huống thi**
Mobile app cho người dùng đọc/ghi điểm của chính họ trong một bảng DynamoDB chung, không có backend. → Cognito Identity Pool + role với `dynamodb:LeadingKeys`. Sai: một role cho tất cả user (lộ dữ liệu); tạo bảng riêng cho mỗi user (không scale).

---

### Slide 462 · DynamoDB – Multi-Tenant Isolation
![Slide 462](images/slide-0462.png)

**🎙️ Theo bài giảng**
- Bài toán SaaS: nhiều tenant dùng chung một bảng, không tenant nào được đọc dữ liệu của tenant khác.
- Dùng một bảng "pooled"; partition key bắt đầu bằng tenant ID (ví dụ `tenantA#order1`, `tenantB#order7`).
- Token của người dùng mang tenant ID. Khi app lấy IAM role, role được gắn tag này (session tag).
- IAM policy của role có điều kiện: `dynamodb:LeadingKeys` phải bắt đầu bằng tenant tag. Ví dụ tenant A đăng nhập Cognito, lấy role, chỉ sửa được các hàng của A. Hàng của tenant B bị role policy từ chối.
- Thêm **resource policy** trên bảng để bảo vệ bảng: chỉ IAM role của app được ghi. Role hoặc account khác, kể cả có quyền `dynamodb:*`, đều không ghi được.
- Hai lớp: role policy cô lập các tenant với nhau, table policy chặn các writer khác.

**➕ Bổ sung**
Cô lập tenant trong một bảng chung → `LeadingKeys` + tag của principal. Cô lập mạnh hơn (compliance) thì tách bảng hoặc tách account cho mỗi tenant, đổi lại quản lý tốn công hơn.

**Hiểu sâu hơn**
Có 3 mô hình SaaS: bảng riêng cho mỗi tenant (silo), một bảng chung (pool), hoặc kết hợp. Pool rẻ và dễ vận hành nhất, nhưng cô lập phụ thuộc hoàn toàn vào policy. Session tag cho phép dùng **một** role cho mọi tenant: tag `TenantID` gắn vào session lúc assume role, policy so khớp tag với tiền tố partition key.

**Ví dụ**
```json
"Condition": {
  "ForAllValues:StringLike": {
    "dynamodb:LeadingKeys": ["${aws:PrincipalTag/TenantID}#*"]
  }
}
```
Tenant A (tag `A`) chỉ thao tác được với key `A#...`. Resource policy trên bảng thêm lớp thứ hai: chỉ role của app được ghi.

**Tình huống thi**
SaaS có hàng nghìn tenant, cần cô lập dữ liệu nhưng chi phí và số bảng phải thấp. → Bảng pooled + `LeadingKeys` + session tag. Sai: một bảng riêng mỗi tenant (khó quản lý, nhiều bảng); phân quyền chỉ trong code ứng dụng (không có lớp thực thi ở IAM).

**Bẫy:** Yêu cầu compliance nghiêm (dữ liệu tách biệt hẳn) → silo bằng account/bảng riêng.

---

### Slide 463 · Amazon Kinesis Data Streams for DynamoDB
![Slide 463](images/slide-0463.png)

**🎙️ Theo bài giảng**
- Có thể dùng Kinesis Data Streams song song với DynamoDB Streams: thay đổi cấp item của bảng được đẩy thẳng vào một Kinesis data stream.
- Lý do: DynamoDB Streams chỉ giữ 24 giờ, còn Kinesis Data Streams cho retention tùy chỉnh dài hơn, tới 365 ngày. Ngoài ra dùng được bộ công cụ Kinesis để phân tích.
- Amazon Data Firehose đọc stream rồi lưu vào các nơi quen thuộc: S3, Redshift, OpenSearch.
- Amazon Managed Service for Apache Flink phân tích thời gian thực (lọc, tổng hợp, biến đổi), rồi gửi kết quả tiếp sang Kinesis Data Streams, Firehose hoặc Lambda.

**➕ Bổ sung**
| | DynamoDB Streams | Kinesis Data Streams |
|---|---|---|
| Lưu giữ | 24 giờ | Tùy chỉnh, tới 365 ngày |
| Nơi tiêu thụ | Lambda, KCL adapter | Firehose, Flink, Lambda… |

**Hiểu sâu hơn**
Khi bật Kinesis Data Streams cho bảng, thay đổi được đẩy trực tiếp sang một Kinesis stream mà bạn sở hữu. Nhờ đó bạn có retention dài (24 giờ tới 365 ngày), nhiều consumer đọc song song, và tích hợp sẵn với Firehose và Flink. DynamoDB Streams thì chỉ 24 giờ, và hợp với trigger Lambda đơn giản.

**Ví dụ**
```
DynamoDB -> Kinesis Data Streams -> Firehose -> S3 (data lake)
                                 -> Managed Flink -> alerts / metrics
```

**Tình huống thi**
Cần lưu toàn bộ lịch sử thay đổi của bảng DynamoDB 90 ngày để phân tích và xuất sang S3. → **Kinesis Data Streams for DynamoDB** + Firehose. Sai: DynamoDB Streams (chỉ 24 giờ); PITR (phục hồi bảng, không phải dòng sự kiện).

**Bẫy:** Xuất toàn bộ bảng một lần sang S3 → dùng DynamoDB **Export to S3** (dựa trên PITR), không phải Streams.

---

### Slide 464 · DynamoDB Solution Architecture
![Slide 464](images/slide-0464.png)

**🎙️ Theo bài giảng**
- S3 không giỏi tìm kiếm object vì không có khả năng lập chỉ mục. Giải pháp: lưu metadata vào DynamoDB.
- Luồng: ghi/cập nhật object vào bucket S3 → S3 event kích hoạt Lambda → Lambda lấy metadata của object và ghi vào bảng DynamoDB.
- Sau đó tạo API tìm metadata nhờ các index phù hợp (LSI, GSI).
- Làm được: liệt kê object theo ngày, tổng dung lượng một khách hàng đang dùng, tất cả object có một attribute nhất định, object upload trong một khoảng ngày. Chỉ có S3 thì không trả lời được các câu này, còn với bảng DynamoDB thì rất đơn giản.

**➕ Bổ sung**
Cần tìm full-text thì thay DynamoDB bằng OpenSearch.

**Hiểu sâu hơn**
S3 là kho object, chỉ tra cứu theo key (đường dẫn). Muốn tìm theo thuộc tính ("ảnh của khách X tải lên tuần trước"), bạn tách riêng phần **metadata** ra bảng DynamoDB, rồi query bảng đó. S3 vẫn giữ nội dung file.

**Ví dụ**
```
Upload -> S3 -> event -> Lambda -> PutItem -> DynamoDB (PK customer_id, SK upload_date)
App -> API Gateway -> Lambda -> Query DynamoDB -> trả key S3 -> presigned URL
```
GSI `content_type` + `size` cho phép "tất cả file PDF lớn hơn 10 MB".

**Tình huống thi**
Hàng triệu object trong S3, cần trả lời nhanh "tổng dung lượng khách hàng X" và "object upload từ ngày A tới B". → S3 event + Lambda + DynamoDB (index phù hợp). Sai: S3 ListObjects (chậm, không lọc theo thuộc tính); S3 Select (chỉ trong một object).

**So sánh:** metadata có cấu trúc, query theo key → DynamoDB. Tìm kiếm văn bản → OpenSearch. Phân tích SQL ad-hoc trên file → Athena.

---

### Slide 465 · DynamoDB - DAX
![Slide 465](images/slide-0465.png)

**🎙️ Theo bài giảng**
- **DAX** (DynamoDB Accelerator): cache trong suốt cho DynamoDB, không cần viết lại ứng dụng. Mọi lần ghi đi qua DAX rồi tới DynamoDB.
- Độ trễ **micro giây** cho đọc và query đã cache.
- Giải quyết **hot key**: nếu một row quá nổi tiếng bị đọc quá nhiều thì DynamoDB sẽ throttle. Đặt cluster DAX phía trước, row được cache và không chạm tới DynamoDB.
- Mặc định cache 5 phút (TTL), sau đó phải lấy lại từ DynamoDB.
- Cluster tối đa 10 node. Có thể Multi-AZ, AWS khuyến nghị tối thiểu 3 node cho production.
- Bảo mật: mã hóa at rest bằng KMS, tích hợp VPC, IAM, CloudTrail.
- Đây là lựa chọn cache mặc định cho DynamoDB. Ứng dụng đọc/ghi qua DAX, hoàn toàn trong suốt.

**➕ Bổ sung**
DAX hợp với đọc eventually consistent. Đọc strongly consistent sẽ đi thẳng xuống DynamoDB.

**Hiểu sâu hơn**
DAX nằm giữa ứng dụng và DynamoDB, nói cùng API với DynamoDB nên chỉ cần đổi endpoint/SDK client. Có hai cache: **item cache** (GetItem/BatchGetItem) và **query cache** (Query/Scan, khóa theo tham số). Ghi là write-through: ghi vào DAX rồi tới DynamoDB. Kết quả: các lần đọc lặp lại trả về trong micro giây và không tốn RCU.

**Ví dụ**
```
App (EC2/Lambda trong VPC) -> DAX cluster (3 node, Multi-AZ) -> DynamoDB
```
Bảng sản phẩm có vài món hot được đọc hàng nghìn lần/giây → DAX hấp thụ, DynamoDB không throttle.

**Tình huống thi**
Bảng DynamoDB bị throttle vì vài item đọc quá nhiều; yêu cầu thay đổi code tối thiểu. → **DAX**. Sai: tăng RCU (hot key vẫn bị giới hạn theo partition); ElastiCache (phải tự viết logic cache); Global Tables (không giải quyết hot key).

**Bẫy:** Ứng dụng cần strongly consistent read hoặc ghi nặng, ít đọc lại → DAX không giúp nhiều.

---

### Slide 466 · DynamoDB – DAX vs ElastiCache
![Slide 466](images/slide-0466.png)

**🎙️ Theo bài giảng**
- Câu hỏi kiến trúc: dùng DAX hay ElastiCache cho DynamoDB?
- Client truy cập thẳng DynamoDB → dùng **DAX**: từng object được cache, kể cả kết quả của query và scan.
- Nếu client sau khi lấy nhiều dữ liệu còn chạy một phép tính nặng (10, 30 giây hoặc hơn) thì cần chỗ cache kết quả tính toán, và chỗ đó có thể là **ElastiCache**. Ví dụ lưu kết quả aggregation để client khác xem ElastiCache trước khi quay lại DynamoDB.
- Cũng có thể dùng chính một bảng DynamoDB làm cache, nhưng ví dụ này để cho thấy hai thứ phục vụ mục đích khác nhau.
- DAX: cache object riêng lẻ và cache query/scan của DynamoDB. ElastiCache: lưu bất cứ thứ gì, ví dụ kết quả tính toán nặng, để khỏi phải tính lại qua DAX/DynamoDB.
- Thầy chốt: nhìn từ góc kiến trúc, bấy nhiêu là đủ cho kỳ thi.

**➕ Bổ sung**
| | DAX | ElastiCache |
|---|---|---|
| Phạm vi | Chỉ DynamoDB | Đa dụng |
| Tích hợp | Trong suốt với SDK DynamoDB | Ứng dụng tự quản lý logic cache |

**Hiểu sâu hơn**
Chọn theo "cache cái gì". DAX cache đúng phản hồi của API DynamoDB, nên không cần viết code cache. ElastiCache (Redis/Memcached) cache bất kỳ giá trị nào, do ứng dụng quyết định key và thời gian sống, hợp cho kết quả đã xử lý.

**Ví dụ**
```
Dashboard -> ElastiCache (kết quả tổng hợp, TTL 5 phút)
   miss  -> App tính từ nhiều lần Query -> DAX -> DynamoDB
```

**Tình huống thi**
Ứng dụng đọc item theo key từ DynamoDB, cần độ trễ micro giây, không muốn sửa logic. → **DAX**. Còn nếu mỗi báo cáo cần gộp hàng nghìn item mất 20 giây tính toán và nhiều user xem cùng báo cáo → lưu kết quả vào **ElastiCache**. Sai: dùng DAX cho kết quả tính toán (DAX không cache kết quả phép tính của app).

**So sánh nhanh:** "chỉ đọc DynamoDB, trong suốt" = DAX. "nguồn dữ liệu khác nhau, cache kết quả tính toán, session store" = ElastiCache.

---

## Bài 100 – Amazon OpenSearch

### Slide 467 · Amazon OpenSearch Service (ex Elasticsearch)
![Slide 467](images/slide-0467.png)

**🎙️ Theo bài giảng**
- Tên mới của Elasticsearch là Amazon OpenSearch Service; Kibana đổi thành OpenSearch Dashboards. OpenSearch vẫn là dự án mã nguồn mở, là bản fork của Elasticsearch, và dịch vụ là bản managed của nó.
- Hai chế độ: managed cluster hoặc serverless cluster.
- Use case: log analytics, giám sát ứng dụng thời gian thực, security analytics, full-text search, clickstream analytics, indexing.
- Các tầng lưu trữ trên cluster:
  - **Hot**: dữ liệu mới, query nhanh, đắt nhất.
  - **UltraWarm**: dữ liệu cũ hơn, chỉ đọc, nền S3 nên rẻ hơn. Nó **không phải cache**, chỉ là tầng lưu trữ rẻ cho dữ liệu cũ.
  - **Cold**: dành cho archive, rẻ nhất và cũng query chậm nhất.
- Có thể chuyển dữ liệu giữa các tầng để tối ưu chi phí.

**➕ Bổ sung**
Cần tìm kiếm / full-text / log analytics → OpenSearch, không phải DynamoDB hay RDS. Dữ liệu ở tầng Cold phải attach mới query được.

**Hiểu sâu hơn**
OpenSearch lưu dữ liệu dạng document JSON trong **index**, dùng inverted index nên tìm văn bản rất nhanh, hỗ trợ fuzzy, ranking, aggregation. Đây là công cụ tìm kiếm/phân tích, không phải DB giao dịch chính: không dùng nó làm nguồn dữ liệu duy nhất.
Managed cluster: bạn chọn instance type, số node, Multi-AZ. Serverless: AWS tự scale theo OCU, không quản node.

**Ví dụ**
Công ty giữ log ứng dụng 1 năm: 7 ngày gần nhất ở **Hot** để debug, 90 ngày ở **UltraWarm** cho điều tra, phần còn lại ở **Cold** (S3, rẻ) và attach lại khi cần. Index State Management (ISM) tự chuyển giữa các tầng.

**Tình huống thi**
Cần tìm kiếm full-text trên hàng triệu bài viết, có gợi ý và xếp hạng. → **OpenSearch**. Sai: DynamoDB (không tìm văn bản); RDS `LIKE '%x%'` (chậm); Athena (phân tích batch, không phải tìm kiếm tương tác).

**So sánh**
| Tầng | Query | Chi phí |
|---|---|---|
| Hot | Nhanh nhất, đọc/ghi | Cao |
| UltraWarm | Chỉ đọc, chậm hơn | Thấp hơn |
| Cold | Phải attach trước | Thấp nhất |

---

### Slide 468 · OpenSearch + OS Dashboards + Logstash
![Slide 468](images/slide-0468.png)

**🎙️ Theo bài giảng**
- **OpenSearch**: cung cấp khả năng tìm kiếm và lập chỉ mục.
- **OpenSearch Dashboards** (trước là Kibana): dashboard thời gian thực trên dữ liệu nằm trong OpenSearch. Là phương án thay cho CloudWatch dashboards, với khả năng nâng cao hơn.
- **Logstash**: cơ chế thu thập log, dùng Logstash agent. Là phương án thay cho CloudWatch Logs, khi muốn tự quyết retention và mức chi tiết.

**➕ Bổ sung**

**Hiểu sâu hơn**
Bộ ba này là một pipeline log: **thu thập** (Logstash/agent, hoặc Firehose, Fluent Bit) → **lưu và đánh index** (OpenSearch) → **hiển thị** (OpenSearch Dashboards). Lý do dùng thay CloudWatch Logs/Dashboards: query linh hoạt hơn, tìm kiếm full-text, bạn tự quyết thời gian giữ và chi phí.

**Ví dụ**
```
EC2 (Logstash agent) -> OpenSearch -> OpenSearch Dashboards
```
Nhóm SecOps gom log từ nhiều account vào một domain, dựng dashboard cảnh báo đăng nhập bất thường.

**Tình huống thi**
Cần phân tích log gần real-time với truy vấn tìm kiếm phức tạp và dashboard tùy biến, vượt khả năng CloudWatch Logs Insights. → OpenSearch + Dashboards. Sai: Athena trên S3 (batch, không near real-time); QuickSight (BI, không phải tìm kiếm log).

---

### Slide 469 · OpenSearch patterns – DynamoDB
![Slide 469](images/slide-0469.png)

**🎙️ Theo bài giảng**
- Mục tiêu: tìm kiếm trên dữ liệu DynamoDB. Mọi create/update/delete của bảng vào DynamoDB Stream, một Lambda đẩy dữ liệu sang Amazon OpenSearch.
- Luồng này có thể thay bằng: bảng DynamoDB → Kinesis Data Streams → Firehose → OpenSearch, vì DynamoDB nay gửi được thẳng sang Kinesis Data Streams.
- Khi dữ liệu đã ở OpenSearch, tự xây API (ví dụ ứng dụng trên EC2 sau load balancer) để search item. Sau khi tìm được thì lấy item trực tiếp từ bảng DynamoDB.
- DynamoDB giỏi thao tác row đơn giản, OpenSearch giỏi tìm kiếm. Kết hợp ra một API search rồi retrieve.

**➕ Bổ sung**
Cần "tìm kiếm linh hoạt trên dữ liệu DynamoDB" → Streams + Lambda + OpenSearch.

**Hiểu sâu hơn**
DynamoDB tra cứu rất nhanh theo key nhưng không tìm văn bản. Pattern này đồng bộ dữ liệu sang OpenSearch bằng Streams, nên mọi thay đổi đều xuất hiện trong index sau vài giây. OpenSearch trả về danh sách ID, rồi ứng dụng lấy item đầy đủ từ DynamoDB bằng `GetItem`.

**Ví dụ**
```
DynamoDB -> Streams -> Lambda -> OpenSearch
User -> API -> OpenSearch (search "áo khoác") -> [id1,id2] -> DynamoDB GetItem
```
Lambda cần quyền ghi vào domain OpenSearch và đọc Stream.

**Tình huống thi**
Catalog sản phẩm lưu ở DynamoDB, cần tìm kiếm theo từ khóa, đồng bộ gần real-time, ít vận hành. → Streams + Lambda → OpenSearch (hoặc Kinesis Data Streams → Firehose → OpenSearch). Sai: Scan DynamoDB với filter (chậm, đắt); cron job export thủ công (không real-time).

**Bẫy:** OpenSearch là bản sao phục vụ tìm kiếm. DynamoDB vẫn là nguồn sự thật.

---

### Slide 470 · OpenSearch patterns – CloudWatch Logs
![Slide 470](images/slide-0470.png)

**🎙️ Theo bài giảng**
- CloudWatch Logs → subscription filter → Lambda (do AWS quản lý) → OpenSearch: **real time**.
- CloudWatch Logs → subscription filter → Amazon Data Firehose → OpenSearch: **near real time**, vì Firehose có batching.

**➕ Bổ sung**

**Hiểu sâu hơn**
Subscription filter đẩy log ra khỏi CloudWatch Logs gần như ngay khi chúng được ghi. Có hai đường tới OpenSearch. Đường Lambda ghi từng nhóm sự kiện ngay (real time). Đường Firehose gom theo buffer (kích thước hoặc thời gian) rồi mới ghi, nên có độ trễ nhưng rẻ và bền hơn, tự retry và có thể backup bản lỗi vào S3.

**Ví dụ**
```bash
aws logs put-subscription-filter --log-group-name /app/prod \
  --filter-name to-firehose --filter-pattern "" \
  --destination-arn arn:aws:firehose:us-east-1:111122223333:deliverystream/logs-to-os \
  --role-arn arn:aws:iam::111122223333:role/CWLtoFirehose
```

**Tình huống thi**
Log cần xuất hiện trong OpenSearch tức thì để cảnh báo → Lambda. Chấp nhận trễ vài chục giây tới vài phút, cần giảm chi phí và quản lý → Firehose. Sai: export log ra S3 bằng CreateExportTask (có thể trễ tới hàng giờ, không phải streaming).

---

## Bài 101 – RDS

### Slide 471 · RDS
![Slide 471](images/slide-0471.png)

**🎙️ Theo bài giảng**
- Thầy nói RDS chiếm ít trong đề, chỉ cần biết các engine: PostgreSQL, MySQL, MariaDB, IBM DB2, Oracle, Microsoft SQL Server.
- DB managed, nhưng vẫn phải chọn instance type. Nhận lại automated backup, patching, monitoring…
- Thường chạy trong VPC, ở private subnet, kiểm soát truy cập bằng security group. Lambda muốn truy cập RDS thì phải đặt trong private subnet của VPC để có đường kết nối.
- Storage trên EBS, tăng dung lượng tự động nhờ auto scaling.
- Backup tự động có point-in-time recovery và sẽ hết hạn. Snapshot thì thủ công, giữ theo thời gian bạn muốn (nhiều năm cũng được), copy được sang region khác, hữu ích cho DR.
- **RDS Events**: gửi thông báo qua SNS topic về vận hành, sự cố, lúc bắt đầu backup…

**➕ Bổ sung**

**Hiểu sâu hơn**
RDS là "database thuê quản lý": AWS lo phần cứng, OS, patch, backup, failover. Bạn vẫn lo schema, query, tuning, và **không có quyền SSH** vào máy chủ. Cần quyền OS hoặc tùy biến sâu → **RDS Custom** (Oracle, SQL Server) hoặc tự cài trên EC2.

**Ví dụ**
```
Internet -> ALB (public subnet) -> EC2 app (private) -> RDS (private subnet, SG chỉ cho SG của app)
```
Security group của RDS chỉ mở cổng 3306 cho security group của tầng app, không mở cho CIDR công khai.

**Tình huống thi**
Công ty cần phục hồi DB về đúng 10:32 hôm qua. → Automated backup + **PITR** (tạo DB mới tại thời điểm đó). Sai: restore snapshot thủ công (chỉ về mốc snapshot); Multi-AZ (HA, không phải backup).

**So sánh backup**
| | Automated | Snapshot thủ công |
|---|---|---|
| Hết hạn | Có (1-35 ngày) | Không |
| PITR | Có | Không |
| Share trực tiếp | Không | Có |

---

### Slide 472 · RDS – Multi AZ & Read Replicas
![Slide 472](images/slide-0472.png)

**🎙️ Theo bài giảng**
- **Multi-AZ**: master ở một AZ, replicate **đồng bộ** sang standby ở AZ khác. Ứng dụng dùng một DNS name, tự đổi khi failover. Standby không bao giờ được ứng dụng truy cập; đọc ghi chỉ đi vào master. Mục đích là phục hồi khi sự cố, standby chỉ để dự phòng.
- **Read replica**: để scale đọc. Replicate **bất đồng bộ**, nên nhất quán cuối cùng. Có thể tạo cross-region, để giảm độ trễ cho các region khác nhau.
- Ứng dụng đọc/ghi vào RDS chính, đồng thời chỉ đọc từ read replica.

**➕ Bổ sung**
| | Multi-AZ | Read Replica |
|---|---|---|
| Mục đích | HA / failover | Scale đọc |
| Replication | Sync | Async |
| Phục vụ đọc | Không | Có |
| Cross-region | Không | Có |

"Tăng khả năng chịu lỗi" → Multi-AZ. "Giảm tải đọc / báo cáo" → Read Replica. Hai thứ kết hợp được.

**Hiểu sâu hơn**
- Multi-AZ: ghi phải được xác nhận ở cả standby mới hoàn tất (sync), nên không mất dữ liệu khi failover (RPO ≈ 0). Failover tự động khi AZ, instance, hoặc storage lỗi; CNAME đổi sang standby.
- Read replica: nhận thay đổi bất đồng bộ nên có thể trễ. Replica có endpoint riêng, và có thể **promote** thành DB độc lập.
- Tạo read replica trong cùng region không tốn phí transfer; cross-region có phí.

**Ví dụ**
```
App(write) -> Primary (AZ-a) ==sync==> Standby (AZ-b)
App(read)  -> Replica 1, Replica 2 (async)
```

**Tình huống thi**
Báo cáo BI chạy nặng làm chậm DB giao dịch. → **Read Replica** cho BI. Sai: Multi-AZ (standby không nhận query); tăng instance size (tốn hơn, không tách tải).
Tình huống 2: cần DR sang region khác với RTO chấp nhận vài phút → cross-region read replica + promote. Sai: Multi-AZ (chỉ trong region).

**Bẫy:** Hai thứ trả lời hai câu hỏi khác nhau (sẵn sàng vs hiệu năng đọc). Câu hỏi nói "high availability" → Multi-AZ, "read-heavy" → replica.

---

### Slide 473 · RDS – Distributing Reads across Replicas
![Slide 473](images/slide-0473.png)

**🎙️ Theo bài giảng**
- Khi có nhiều read replica, dùng **Route 53 weighted record set** để chia đọc, đỡ phải viết logic ở ứng dụng.
- Ví dụ 4 replica mỗi cái 25%. Nếu cấu hình các replica giống nhau thì nên đặt trọng số bằng nhau, còn nếu muốn thì đặt tùy ý.
- Bật health check của Route 53 để loại replica đang lỗi khỏi record.
- Kết quả: nếu có ngàn ứng dụng truy vấn Route 53, request được rải 25% cho mỗi replica.

**➕ Bổ sung**
RDS không có reader endpoint chung như Aurora, vì vậy mới cần Route 53.

**Hiểu sâu hơn**
Mỗi RDS read replica có endpoint DNS riêng. Route 53 weighted routing tạo một tên chung (ví dụ `reads.example.com`) trỏ tới nhiều endpoint với trọng số. DNS trả về một endpoint mỗi lần, nên việc chia tải là theo lần phân giải DNS, không phải theo từng truy vấn. Đặt TTL ngắn để trọng số có hiệu lực nhanh.

**Ví dụ**
| Record | Value | Weight | Health check |
|---|---|---|---|
| reads | replica1.xxx.rds... | 25 | Có |
| reads | replica2.xxx.rds... | 25 | Có |
| reads | replica3.xxx.rds... | 25 | Có |
| reads | replica4.xxx.rds... | 25 | Có |

**Tình huống thi**
Ứng dụng có 4 RDS read replica, cần chia đọc mà không đổi logic ở từng client. → Route 53 weighted records (+ health check). Sai: ALB (không là target của RDS endpoint theo cách này); Aurora reader endpoint (chỉ có ở Aurora).

**So sánh:** Aurora có **reader endpoint** tự cân bằng. RDS thì không, nên dùng Route 53 hoặc RDS Proxy (với replica ở một số engine).

---

### Slide 474 · RDS – Security (reminder)
![Slide 474](images/slide-0474.png)

**🎙️ Theo bài giảng**
- KMS encryption cho EBS volume bên dưới và snapshot.
- **TDE** (Transparent Data Encryption) cho Oracle và SQL Server.
- SSL cho các call in-flight tới RDS, và có thể bắt buộc dùng.
- IAM authentication cho MySQL, PostgreSQL, MariaDB. Dù đã xác thực bằng IAM, **phân quyền vẫn nằm trong RDS**: vẫn phải định nghĩa user được làm gì trong DB, IAM không giúp việc này.
- Từ snapshot chưa mã hóa có thể tạo snapshot đã mã hóa. Tức mã hóa DB chưa mã hóa bằng đường snapshot.
- Nhắc lại: CloudTrail không theo dõi được các query chạy trong RDS.

**➕ Bổ sung**
Cách mã hóa DB hiện có: snapshot → copy có mã hóa → restore. Muốn audit query thì dùng log của DB hoặc Database Activity Streams.

**Hiểu sâu hơn**
Ba lớp cần phân biệt: **at rest** (KMS cho storage, snapshot, backup, replica; TDE là cơ chế riêng của Oracle/SQL Server), **in transit** (SSL/TLS, có thể ép bằng tham số như `rds.force_ssl` ở PostgreSQL), **xác thực/quyền** (IAM chỉ xác thực, quyền SQL do DB quản lý).
Mã hóa phải chọn **lúc tạo DB**. DB đã tạo không bật mã hóa trực tiếp được.

**Ví dụ**
Mã hóa DB đang chạy:
```
Snapshot (chưa mã hóa) -> Copy snapshot + chọn KMS key -> Restore -> DB mã hóa
```
Sau đó đổi endpoint ứng dụng sang DB mới.

**Tình huống thi**
Yêu cầu mới: toàn bộ DB RDS hiện có phải được mã hóa, downtime tối thiểu. → Snapshot → copy mã hóa → restore → chuyển ứng dụng (hoặc dùng DMS/replica để giảm downtime). Sai: "bật encryption trên instance" (không hỗ trợ).

**Bẫy:** Muốn audit từng câu query → CloudTrail không đủ. Dùng DB logs → CloudWatch Logs, hoặc Database Activity Streams.

---

### Slide 475 · RDS Snapshots Sharing
![Slide 475](images/slide-0475.png)

**🎙️ Theo bài giảng**
- Chia sẻ snapshot giống cách chia sẻ EBS snapshot. Backup tự động thì không share; snapshot thì share được. Account khác có thể tạo RDS DB trực tiếp từ snapshot bạn share.
- Snapshot **thủ công** share được cho account AWS khác. Snapshot **tự động** không share được, phải copy trước.
- Share snapshot chưa mã hóa thì được. Snapshot mã hóa bằng customer managed key (do bạn quản lý) cũng share được.
- Muốn share snapshot mã hóa thì phải share cả CMK đã dùng để mã hóa nó.

**➕ Bổ sung**

**Hiểu sâu hơn**
Share snapshot cấp cho account khác quyền **restore** từ snapshot, không phải quyền sửa nó. Người nhận tự restore thành DB của họ. Share công khai cũng có thể, nhưng không bao giờ làm với dữ liệu thật hoặc snapshot đã mã hóa (snapshot mã hóa không public được).

**Ví dụ**
```bash
aws rds modify-db-snapshot-attribute --db-snapshot-identifier mysnap \
  --attribute-name restore --values-to-add 222233334444
```
Với snapshot tự động: copy thành snapshot thủ công trước, rồi share.

**Tình huống thi**
Chuyển dữ liệu RDS từ account Dev sang account Prod. → Tạo snapshot thủ công, share cho account Prod, restore ở đó. Sai: share automated backup trực tiếp (không được); mở DB ra public để migrate (rủi ro bảo mật).

**So sánh**
| Loại snapshot | Share được | Điều kiện |
|---|---|---|
| Thủ công, không mã hóa | Có | Không |
| Thủ công, mã hóa CMK | Có | Share cả CMK |
| Thủ công, mã hóa `aws/rds` | Không | Re-encrypt bằng CMK |
| Tự động | Không | Copy trước |

---

### Slide 476 · RDS Snapshots Sharing with KMS Encryption
![Slide 476](images/slide-0476.png)

**🎙️ Theo bài giảng**
- Ở account nguồn A, snapshot mã hóa bằng CMK, tức key KMS do bạn tự quản lý. Không dùng được key mặc định `aws/rds` vì nó là key nội bộ của account, không share được.
- Nếu đang dùng key mặc định: re-encrypt snapshot bằng CMK-A của account A rồi mới share.
- Share snapshot với account B, và bảo đảm account B có quyền IAM đọc CMK-A (các quyền KMS trên slide: DescribeKey, CreateGrant, Encrypt, Decrypt, GenerateDataKey, ReEncrypt).
- Khi đã đủ, snapshot được copy từ A sang B. Trong lúc copy nó được re-encrypt bằng key của account B (CMK-B). Cuối cùng restore thành DB RDS riêng trong account B.

**➕ Bổ sung**

**Hiểu sâu hơn**
Key mặc định `aws/rds` do AWS quản lý, và key policy của nó không cho account khác dùng. Vì vậy bên nhận không giải mã được. Với CMK, bạn sửa **key policy** để cho account B quyền dùng key; account B sau đó (ở policy IAM riêng) cho phép user/role của mình dùng key đó. Khi copy, account B re-encrypt bằng key của chính mình, nên account B không còn phụ thuộc CMK-A sau khi có bản copy.

**Ví dụ**
Phần key policy của CMK-A:
```json
{
  "Sid": "AllowAccountB",
  "Effect": "Allow",
  "Principal": {"AWS": "arn:aws:iam::222233334444:root"},
  "Action": ["kms:Decrypt","kms:DescribeKey","kms:CreateGrant","kms:ReEncrypt*","kms:GenerateDataKey*"],
  "Resource": "*"
}
```

**Tình huống thi**
Share snapshot mã hóa bằng `aws/rds` sang account khác bị lỗi. → Copy snapshot, chọn CMK tự quản lý để re-encrypt, share snapshot + cấp quyền key cho account đích. Sai: xin AWS share key mặc định (không thể); share snapshot chưa mã hóa (hạ mức bảo mật).

---

### Slide 477 · RDS - IAM Authentication
![Slide 477](images/slide-0477.png)

**🎙️ Theo bài giảng**
- IAM authentication dùng cho MariaDB, MySQL, PostgreSQL.
- Không cần mật khẩu, chỉ cần **auth token** lấy qua các API call của IAM và RDS.
- Token sống **15 phút**. Chỉ dùng để mở kết nối; muốn kết nối lại thì lấy token mới.
- Luồng: EC2 có IAM role phù hợp gọi API của RDS service lấy token, rồi dùng token trên kết nối SSL để vào DB. Security group phải cấu hình đúng.
- Lợi ích: lưu lượng bắt buộc SSL, quản lý user tập trung bằng IAM thay vì trong DB, tận dụng IAM role và EC2 instance profile cho dễ tích hợp.

**➕ Bổ sung**
```bash
aws rds generate-db-auth-token --hostname mydb.xxxx.rds.amazonaws.com --port 3306 --username app_user
```

**Hiểu sâu hơn**
Thay vì lưu mật khẩu DB trong ứng dụng, ứng dụng ký một yêu cầu bằng credential IAM để nhận token tạm thời. DB kiểm tra token với IAM. Lợi ích: không có mật khẩu dài hạn để lộ hay xoay vòng, quyền "được kết nối" nằm ở IAM. Bạn vẫn cần tạo user trong DB và cấp quyền SQL cho họ.

**Ví dụ**
Policy cho role:
```json
{
  "Effect": "Allow",
  "Action": "rds-db:connect",
  "Resource": "arn:aws:rds-db:us-east-1:111122223333:dbuser:db-ABCDEFG/app_user"
}
```
Rồi dùng token làm mật khẩu qua SSL: `mysql --ssl-ca=... --user=app_user --password="$TOKEN"`.

**Tình huống thi**
Muốn bỏ mật khẩu cứng trong code, quản lý quyền DB tập trung bằng IAM. → IAM DB authentication. Sai: Secrets Manager (cũng tốt để xoay mật khẩu, nhưng vẫn là mật khẩu; đề hỏi "không dùng mật khẩu" thì chọn IAM auth). Lưu ý IAM auth có giới hạn số kết nối mới/giây, nên lưu lượng rất cao thường kết hợp RDS Proxy.

---

### Slide 478 · RDS Proxy for AWS Lambda
![Slide 478](images/slide-0478.png)

**🎙️ Theo bài giảng**
- Lambda dùng với RDS sẽ mở và giữ kết nối DB. Quá nhiều Lambda có thể gây exception `TooManyConnections`.
- **RDS Proxy** giúp bạn khỏi cần code dọn kết nối nhàn rỗi và quản lý connection pool: chỉ cần kết nối tới proxy.
- Proxy hỗ trợ IAM authentication hoặc DB authentication, cùng auto scaling.
- Proxy phải đặt trong private subnet vì **không bao giờ truy cập công khai**. Lambda cũng phải triển khai trong VPC để nối tới proxy.
- Mọi kết nối tới DB được pool qua proxy, nên hết lỗi quá nhiều kết nối. Ví dụ trong slide, proxy nối với một Aurora DB cluster.

**➕ Bổ sung**
Failover cũng nhanh hơn vì proxy giữ kết nối với ứng dụng.

**Hiểu sâu hơn**
Mỗi lần Lambda scale ra thêm instance, mỗi instance mở kết nối DB riêng. DB có giới hạn số kết nối nên dễ cạn. RDS Proxy giữ một **pool** kết nối ổn định tới DB và ghép (multiplex) nhiều kết nối ngắn của Lambda vào đó. Credentials có thể lấy từ Secrets Manager hoặc dùng IAM.

**Ví dụ**
```
Lambda (VPC) -> RDS Proxy (private subnets) -> RDS / Aurora
```
Lambda gọi bằng IAM auth tới proxy, proxy dùng secret trong Secrets Manager để nối DB.

**Tình huống thi**
Lambda truy cập RDS, lượng gọi tăng làm lỗi "too many connections", muốn ít thay đổi code. → **RDS Proxy**. Sai: tăng instance size (chỉ trì hoãn); thêm read replica (lỗi nằm ở kết nối ghi/tổng); Lambda tự giữ kết nối global (mỗi execution environment vẫn mở một kết nối).

**Bonus:** Proxy giúp failover nhanh hơn vì ứng dụng không phải kết nối lại từ đầu.

---

### Slide 479 · RDS Solution Architecture – Cross Region Failover
![Slide 479](images/slide-0479.png)

**🎙️ Theo bài giảng**
- Đã học kiến trúc này trước đó: failover cross-region cho RDS. RDS chính ở us-east-1, read replica ở us-west-2 qua replication async.
- Kiểm tra sức khỏe DB bằng route `/health-db` (trên một instance) hoặc bằng CloudWatch alarm. Route 53 health check gắn với CloudWatch alarm, alarm kích hoạt CloudWatch event.
- Event gọi một Lambda có nhiệm vụ cập nhật DNS Route 53 cho DB và **promote** read replica ở region khác.
- Thầy kết luận: RDS ở mức high-level là đủ cho kỳ thi.

**➕ Bổ sung**
Replication async nên RPO > 0. Replica sau khi promote thành DB độc lập, không quay lại làm replica được.

**Hiểu sâu hơn**
RDS (không phải Aurora) không có failover cross-region tự động. Kiến trúc trong slide ghép các dịch vụ để tự động hóa: health check phát hiện DB chết, Lambda **promote** replica, rồi đổi DNS để ứng dụng tới DB mới. Replica đã promote là DB độc lập; muốn quay lại phải dựng replica mới.

**Ví dụ**
Promote bằng CLI (Lambda gọi API tương đương):
```bash
aws rds promote-read-replica --db-instance-identifier mydb-usw2 --region us-west-2
```
```
CW alarm -> Route 53 health check / EventBridge -> Lambda -> promote + update Route 53
```

**Tình huống thi**
RDS MySQL cần DR sang region khác, RPO vài giây-phút, RTO vài phút, chi phí vừa phải. → Cross-region read replica + tự động hóa promote. Sai: Multi-AZ (một region); copy snapshot hàng đêm (RPO tới 24 giờ).
Nếu đề yêu cầu RTO < 1 phút và RPO tính bằng giây → chọn **Aurora Global Database**.

**Bẫy:** Ứng dụng phải trỏ lại endpoint mới, nên dùng CNAME Route 53 thay vì endpoint cứng.

---

## Bài 102 – Aurora – Part 1

### Slide 480 · Aurora
![Slide 480](images/slide-0480.png)

**🎙️ Theo bài giảng**
- Aurora chiếm trọng tâm ở kỳ thi, đứng trên góc độ kiến trúc. Cần hiểu khác biệt giữa Aurora, RDS và DynamoDB.
- Chỉ có engine tương thích **PostgreSQL** và **MySQL**.
- Điểm hay nhất là storage: tự tăng theo bước 10 GB, tới **256 TB**, không phải lo về dung lượng.
- 6 bản sao dữ liệu trên nhiều AZ; Aurora mặc định là Multi-AZ.
- Tới **15 read replica**, có reader endpoint để truy cập tất cả, không cần nhớ vị trí từng replica.
- Cross-region read replica: **toàn bộ DB** được copy, không chọn được từng bảng. Muốn chỉ nhân bản một bảng thì phải tạo DB riêng cho nó.
- Nạp / xuất dữ liệu trực tiếp từ / sang S3: không cần ứng dụng client đọc ra rồi ghi lại, tiết kiệm tài nguyên và chi phí mạng.
- Backup, snapshot, restore giống hệt RDS.

**➕ Bổ sung**
Aurora thường đắt hơn RDS khoảng 20% nhưng hiệu quả hơn.

**Hiểu sâu hơn**
Aurora tách **compute** (instance) khỏi **storage** (cluster volume dùng chung). Tất cả instance trong cluster đọc cùng một volume, nên replica không phải sao chép dữ liệu riêng: replica mới lên rất nhanh và lag thường chỉ vài chục mili giây. RDS thường thì mỗi replica có EBS riêng.

**Ví dụ**
```
Writer ─┐
Reader1 ├─> Cluster volume (6 bản sao, 3 AZ, tự lớn tới 256 TB)
Reader2 ┘
```
Tính năng thêm: **Backtrack** (tua DB về trước, chỉ Aurora MySQL), **Cloning** (tạo bản sao dev/test nhanh, copy-on-write), nạp dữ liệu từ S3.

**Tình huống thi**
Cần quan hệ SQL, tương thích MySQL, scale đọc tới 15 replica, failover nhanh, hạn chế vận hành. → **Aurora MySQL**. Sai: RDS MySQL (failover chậm hơn, replica có storage riêng nên lag cao hơn, storage phải quản lý); DynamoDB (không phải SQL quan hệ).

**So sánh**
| | RDS | Aurora | DynamoDB |
|---|---|---|---|
| Mô hình | Quan hệ | Quan hệ | Key-value/document |
| Scale đọc | Replica | Tới 15 replica | Tự động |
| Storage | EBS, đặt trước | Tự tăng | Không giới hạn |

---

### Slide 481 · Aurora High Availability and Read Scaling
![Slide 481](images/slide-0481.png)

**🎙️ Theo bài giảng**
- 6 bản sao qua 3 AZ: cần **4/6** để ghi, **3/6** để đọc.
- Tự sửa lỗi bằng peer-to-peer replication, do phần kỹ thuật của AWS lo. Storage được striped qua hàng trăm volume, không có single point of failure.
- Một shared storage volume: replicate, tự sửa, tự mở rộng. Dữ liệu chèn vào được nhân ra 6 block ở 3 AZ.
- Failover của master dưới **30 giây**. Master là instance duy nhất ghi được vào storage.
- Master + tới 15 Aurora Read Replica phục vụ đọc (ví dụ thêm 5 replica để tăng lượng đọc).
- Thuộc tính: có sức mạnh của RDS nhưng cloud-native hơn, failover nhanh hơn.
- Hỗ trợ cross-region replication cho read replica, làm chiến lược DR: promote replica ở region khác khi region chính sự cố toàn cục.

**➕ Bổ sung**
RDS Multi-AZ failover thường 60–120 giây và standby không phục vụ đọc. Aurora replica vừa phục vụ đọc vừa là đích failover.

**Hiểu sâu hơn**
Quorum: ghi cần 4/6 bản xác nhận, đọc cần 3/6. Nên mất cả một AZ (2 bản) vẫn ghi được; mất AZ cộng thêm 1 bản thì vẫn đọc được. Phần storage tự sửa: block lỗi được khôi phục từ các bản còn lại, không cần can thiệp. Khi writer hỏng, Aurora promote một replica (ưu tiên theo **failover tier**), nên có replica sẵn sàng thì failover nhanh nhất.

**Ví dụ**
| Sự cố | Kết quả |
|---|---|
| Mất 1 AZ (2 bản) | Vẫn đọc và ghi (còn 4) |
| Mất 1 AZ + 1 bản | Vẫn đọc (còn 3), không ghi |
| Writer hỏng, có replica | Promote < 30 giây |
| Writer hỏng, không replica | Phải tạo instance mới, lâu hơn |

**Tình huống thi**
Cần DB quan hệ chịu được mất 1 AZ mà không mất dữ liệu và không downtime dài. → Aurora (6 bản/3 AZ) với ít nhất một replica ở AZ khác. Sai: RDS single-AZ; chỉ snapshot (RPO lớn).

---

### Slide 482 · Auto Scaling
![Slide 482](images/slide-0482.png)

**🎙️ Theo bài giảng**
- DB cluster có shared storage tự mở rộng, **writer endpoint** trỏ thẳng vào master Aurora; client nói chuyện với endpoint này sẽ được chuyển tới master.
- Các read replica có thể auto scaling, thêm và bớt theo thời gian.
- **Reader endpoint** dùng để cân bằng tải kết nối. Client nên đọc qua reader endpoint để được trả về từ một trong các read replica.

**➕ Bổ sung**
Aurora Auto Scaling thêm/bớt replica theo metric như CPU hay số kết nối; reader endpoint tự cập nhật.

**Hiểu sâu hơn**
Có hai thứ scale khác nhau. **Storage** tự lớn, không cần cấu hình. **Số reader** được điều chỉnh bởi Aurora Auto Scaling (Application Auto Scaling): bạn đặt policy theo metric (ví dụ CPU reader trung bình 60% hoặc số kết nối), Aurora thêm/bớt replica trong khoảng min/max. Writer vẫn chỉ có một, nên ghi không scale ngang theo cách này.

**Ví dụ**
```
App(write) -> Writer endpoint -> Writer
App(read)  -> Reader endpoint -> [Reader1 .. ReaderN] (tự thêm/bớt)
```

**Tình huống thi**
Lượng đọc tăng giảm theo giờ, cần tự động thêm replica và client không đổi cấu hình. → Aurora Auto Scaling + **reader endpoint**. Sai: kết nối thẳng instance endpoint từng replica (không biết replica mới); scale writer lên (không giải quyết đọc).

**Bẫy:** Muốn scale **ghi** ngang thì Aurora thường (một writer) không làm được; xem Serverless v2 (scale lên cùng writer) hoặc DynamoDB.

---

### Slide 483 · Aurora Endpoints
![Slide 483](images/slide-0483.png)

**🎙️ Theo bài giảng**
Endpoint = host address + port. Có 4 loại:
- **Cluster endpoint (writer)**: nối tới primary instance, dùng cho mọi thao tác ghi (insert, update, delete) và có thể cả một số query.
- **Reader endpoint**: cân bằng tải cho các kết nối chỉ đọc tới tất cả Aurora Replica. Chỉ dùng cho đọc (query).
- **Custom endpoint**: tập instance do bạn chọn trong cluster. Dùng khi muốn nối tới các nhóm instance có năng lực, cấu hình khác nhau, ví dụ DB parameter group khác.
- **Instance endpoint**: nối tới một DB instance cụ thể. Dùng để chẩn đoán hoặc tinh chỉnh riêng instance đó.

**➕ Bổ sung**

**Hiểu sâu hơn**
Endpoint là DNS name, nên khi failover hoặc thêm/bớt replica thì ứng dụng không phải đổi cấu hình. Dùng instance endpoint là dễ lỗi nhất vì instance có thể đổi vai trò (writer thành reader) sau failover.

**Ví dụ**
| Endpoint | Dùng khi |
|---|---|
| Cluster (writer) | Ghi, và đọc cần dữ liệu mới nhất |
| Reader | Đọc thường, chia tải qua các replica |
| Custom | Nhóm replica riêng (ví dụ analytics) |
| Instance | Debug một instance cụ thể |

**Tình huống thi**
Ứng dụng đọc/ghi liên tục lỗi sau mỗi lần failover vì cấu hình trỏ tới hostname của instance. → Dùng **cluster endpoint** cho ghi và **reader endpoint** cho đọc. Sai: cập nhật hostname thủ công mỗi lần; thêm Route 53 CNAME tự quản (không cần thiết).

---

### Slide 484 · Aurora – Custom Endpoints
![Slide 484](images/slide-0484.png)

**🎙️ Theo bài giảng**
- Định nghĩa một tập con instance làm custom endpoint. Trong slide, endpoint nối tới hai instance db.r5.2xlarge mạnh hơn, nên dùng chạy analytical query trên các replica đó.
- Sau khi định nghĩa custom endpoint thì thường không dùng reader endpoint nữa, vì bạn sẽ định nghĩa custom endpoint cho tất cả instance.

**➕ Bổ sung**
Replica nhỏ (db.r3.large) cho đọc thường, replica lớn cho truy vấn phân tích nặng.

**Hiểu sâu hơn**
Reader endpoint chia tải đều cho mọi replica. Nếu replica có cấu hình hay kích thước khác nhau thì chia đều là không hợp lý. Custom endpoint cho bạn tạo "nhóm" replica theo mục đích: cho nhóm lớn chạy báo cáo, nhóm nhỏ phục vụ web. Có thể chọn danh sách include hoặc exclude instance.

**Ví dụ**
```bash
aws rds create-db-cluster-endpoint --db-cluster-identifier mycluster \
  --db-cluster-endpoint-identifier analytics --endpoint-type READER \
  --static-members big-replica-1 big-replica-2
```
Ứng dụng web dùng reader endpoint thường, BI tool dùng `analytics`.

**Tình huống thi**
Truy vấn phân tích nặng đang làm chậm các truy vấn đọc thông thường trên cùng cluster Aurora. → Tạo **custom endpoint** trên replica lớn riêng cho analytics. Sai: dựng cluster mới và đồng bộ lại (tốn công); chỉ tăng số replica (vẫn trộn tải).

---

### Slide 485 · Aurora Logs
![Slide 485](images/slide-0485.png)

**🎙️ Theo bài giảng**
- Các log có thể theo dõi (Aurora MySQL): error log, slow query log, general log, audit log.
- Log được tạo trong Aurora, sau đó có thể tải về máy để phân tích offline, hoặc publish lên CloudWatch Logs và xem dưới dạng stream.

**➕ Bổ sung**

**Hiểu sâu hơn**
Log engine-level (error, slow query, general, audit) không nằm ở CloudTrail. Bạn bật qua cluster parameter group (ví dụ `slow_query_log=1`, advanced auditing) và chọn publish lên **CloudWatch Logs** để lưu lâu, tìm kiếm, tạo metric filter và alarm.

**Ví dụ**
```bash
aws rds modify-db-cluster --db-cluster-identifier mycluster \
  --cloudwatch-logs-export-configuration '{"EnableLogTypes":["error","slowquery","audit"]}'
```
Metric filter trên `slowquery` → alarm khi có quá nhiều truy vấn chậm.

**Tình huống thi**
Cần phát hiện truy vấn chậm của Aurora và gửi cảnh báo. → Bật slow query log, publish CloudWatch Logs, metric filter + alarm. Sai: CloudTrail (chỉ ghi API quản lý, không ghi câu SQL); X-Ray (trace ứng dụng).

**So sánh:** log thông thường (có thể bị DBA sửa/tắt) khác với **Database Activity Streams** (DBA không can thiệp được), xem slide tiếp theo.

---

### Slide 486 · Aurora – Database Activity Streams (DAS)
![Slide 486](images/slide-0486.png)

**🎙️ Theo bài giảng**
- Mục tiêu: audit mọi hành động trên DB theo cách chính DBA không can thiệp được.
- Nhận stream gần real-time của mọi hoạt động DB vào một Kinesis data stream, mã hóa bằng KMS key của bạn.
- DBA không đọc, không sửa, không tắt được: tách bạch quyền (separation of duties).
- Tiêu thụ stream bằng công cụ quen thuộc như Amazon Data Firehose rồi đẩy vào S3, có thể kèm Object Lock, để giữ an toàn. Cũng gửi được cho công cụ của đối tác (IBM Guardium, Imperva) để phân tích.
- Dùng cho Aurora MySQL và PostgreSQL, và bật được cho RDS for Oracle / SQL Server.

**➕ Bổ sung**
"Audit hoạt động DB mà chính DBA cũng không can thiệp được" → **Database Activity Streams**. CloudTrail không làm được việc này.

**Hiểu sâu hơn**
Log engine thường do DBA bật/tắt/sửa được nên không đủ cho kiểm toán nghiêm ngặt. DAS đẩy hoạt động ra một Kinesis stream ngoài DB, mã hóa bằng KMS key, nên quản trị DB không chạm tới. Có hai chế độ: **async** (ưu tiên hiệu năng) và **sync** (ưu tiên không mất sự kiện).

**Ví dụ**
```
Aurora -> DAS -> Kinesis Data Stream (KMS) -> Firehose -> S3 (Object Lock)
                                           -> Guardium / Imperva
```

**Tình huống thi**
Kiểm toán yêu cầu ghi lại mọi truy vấn trên DB nhạy cảm, và quản trị viên DB không được tắt hay sửa. → **Database Activity Streams** + S3 Object Lock. Sai: CloudTrail (không ghi SQL); CloudWatch Logs của DB log (DBA vẫn có thể thay đổi tham số); AWS Config (theo dõi cấu hình, không phải truy vấn).

**Bẫy:** DAS tốn thêm hiệu năng nhỏ và chi phí Kinesis; chỉ chọn khi có yêu cầu compliance.

---

## Bài 103 – Aurora – Part 2

### Slide 487 · Aurora Serverless v2
![Slide 487](images/slide-0487.png)

**🎙️ Theo bài giảng**
- Serverless v2: Aurora cho tải spiky hoặc không dự đoán được. Không cần capacity planning, tính tiền theo giây.
- Writer và reader chạy Serverless v2, dùng chung storage volume như Aurora thường, truy cập qua writer endpoint và reader endpoint.
- Năng lực đo bằng **ACU**, 1 ACU khoảng 2 GB RAM. Mỗi instance scale tại chỗ (in place).
- Min là **0 ACU**: pause khi rảnh, chi phí compute về 0.
- Một cluster trộn được: writer/reader là Serverless v2 hoặc provisioned, tuỳ workload.
- Không cần proxy fleet để truy cập reader/writer, chỉ dùng writer/reader endpoint.
- Lợi ích: scale liền mạch, xuống 0 hoặc lên tới ví dụ 64 ACU.

**➕ Bổ sung**
Phù hợp cho môi trường dev/test, ứng dụng dùng theo đợt, tải biến động theo giờ.

**Hiểu sâu hơn**
Serverless v2 điều chỉnh capacity liên tục theo từng bước nhỏ (không cần restart, không ngắt kết nối), trong khoảng min–max ACU bạn đặt. Khác Serverless v1 (đã scale theo "bước" và có độ trễ), v2 hỗ trợ đầy đủ tính năng Aurora (Multi-AZ, replica, Global Database). Tính tiền theo ACU-giờ thực dùng.

**Ví dụ**
```
Min 0.5 ACU (ban đêm)  ..... Max 32 ACU (giờ cao điểm)
```
Công ty có ứng dụng báo cáo dùng nhiều đầu tháng, gần như nghỉ phần còn lại → Serverless v2 tiết kiệm hơn provisioned chạy 24/7.

**Tình huống thi**
Tải DB thay đổi khó đoán, không muốn quản lý capacity, cần SQL quan hệ. → **Aurora Serverless v2**. Sai: DynamoDB on-demand (nếu cần SQL/quan hệ thì không đúng); provisioned lớn (tốn tiền lúc rảnh); Serverless v1 (tính năng hạn chế).

**Bẫy:** Tải ổn định, dự đoán được 24/7 → provisioned (kèm Reserved Instances) thường rẻ hơn.

---

### Slide 488 · RDS Proxy for Aurora
![Slide 488](images/slide-0488.png)

**🎙️ Theo bài giảng**
- Nếu muốn quản lý kết nối thì có RDS Proxy cho Aurora. Đặt RDS Proxy trước primary instance (đọc và ghi), ví dụ kiến trúc: users → Application Load Balancer → Lambda → RDS Proxy.
- Thêm: có thể tạo RDS Proxy riêng dạng **read-only endpoint**, chỉ dành cho các read replica. Lambda sẽ có một endpoint chỉ đọc với các tính năng của RDS Proxy cho replica (primary vẫn đọc ghi, replica 1, 2… đọc).

**➕ Bổ sung**
Nhờ đó ứng dụng đọc nhiều không làm nghẽn primary, vẫn được pool kết nối.

**Hiểu sâu hơn**
Với Aurora, RDS Proxy còn giúp failover: proxy giữ kết nối từ ứng dụng và chuyển sang writer mới, nên ứng dụng ít bị rớt kết nối. Read-only endpoint của proxy tách đường đọc khỏi đường ghi và pool kết nối riêng cho replica.

**Ví dụ**
```
Lambda (ghi)  -> RDS Proxy (read/write endpoint) -> Writer
Lambda (đọc)  -> RDS Proxy (read-only endpoint)  -> Reader1, Reader2
```

**Tình huống thi**
Ứng dụng serverless dùng Aurora, hay lỗi kết nối khi failover và khi tải tăng. → **RDS Proxy** (thêm read-only endpoint cho đọc). Sai: tăng `max_connections` (chỉ trì hoãn); dùng reader endpoint trực tiếp (không pool kết nối).

**So sánh**
| | Reader endpoint của cluster | Proxy read-only endpoint |
|---|---|---|
| Pool kết nối | Không | Có |
| Giảm tải kết nối Lambda | Không | Có |

---

### Slide 489 · Aurora Cross Region Read Replicas / Global Database
![Slide 489](images/slide-0489.png)

**🎙️ Theo bài giảng**
- Cross-region replication: hữu ích cho DR, dễ thiết lập.
- **Aurora Global Database** là cách được khuyến nghị: 1 primary region (đọc/ghi), tới **10 secondary region** chỉ đọc, replicate từ primary.
- Replication lag dưới **1 giây**.
- Tới 16 read replica mỗi secondary region, giúp scale. Lý do dùng: giảm độ trễ.
- Nếu primary region sập, promote region khác có **RTO dưới 1 phút**.
- Thêm: với Aurora for PostgreSQL có thể quản lý **RPO** bằng một setting, đảm bảo lag thấp.
- Sơ đồ: ứng dụng đọc/ghi ở primary region; secondary region có replication tới và ứng dụng chỉ đọc.

**➕ Bổ sung**
"DR đa region, RPO tính bằng giây, RTO dưới 1 phút" → Aurora Global Database.

**Hiểu sâu hơn**
Global Database replicate ở tầng **storage** (hạ tầng chuyên dụng), không qua engine như binlog, nên lag rất thấp và writer không bị ảnh hưởng nhiều. Primary region có writer + replica; mỗi secondary region chỉ có reader. Khi sự cố, bạn **promote** một secondary thành primary mới (failover). Với kế hoạch bảo trì thì dùng **managed switchover** để không mất dữ liệu.

**Ví dụ**
```
us-east-1 (primary, writer) ==storage replication <1s==> eu-west-1 (secondary, readers)
                                                      ==> ap-northeast-1 (secondary, readers)
```
Người dùng châu Âu đọc từ eu-west-1 với độ trễ thấp.

**Tình huống thi**
DB quan hệ cần DR sang region khác, RPO tính bằng giây, RTO dưới 1 phút. → **Aurora Global Database**. Sai: Aurora cross-region read replica thông thường (dùng binlog, lag lớn hơn, RTO dài hơn); RDS cross-region replica; snapshot copy.

**So sánh**
| | Global Database | Cross-region replica |
|---|---|---|
| Cơ chế | Storage-level | Binlog (engine) |
| Lag | < 1 giây | Cao hơn |

---

### Slide 490 · Aurora Global – Write Forwarding
![Slide 490](images/slide-0490.png)

**🎙️ Theo bài giảng**
- **Write forwarding**: cluster secondary chuyển tiếp các câu SQL ghi sang primary cluster. Dù chỉ primary nhận ghi, user vẫn có thể gửi ghi tới secondary region, rồi nó được forward.
- Dữ liệu luôn đổi trước ở primary, rồi qua replication có sẵn mới nhân về secondary. Ghi không bao giờ xảy ra trực tiếp trên secondary, nên primary luôn có bản sao mới nhất.
- Vì sao không ghi thẳng primary: để **giảm số endpoint phải quản lý**. Ứng dụng ở region khác chỉ cần nối tới secondary rồi đọc/ghi như bình thường, ghi sẽ được forward rồi nhân bản ngược lại.

**➕ Bổ sung**
Write forwarding không biến Aurora Global thành multi-writer. Ghi nhiều region thật sự → DynamoDB Global Tables.

**Hiểu sâu hơn**
Nếu không có write forwarding, ứng dụng ở region phụ phải biết hai endpoint (đọc địa phương, ghi sang region chính) và có logic tách đọc/ghi. Write forwarding che việc đó: ứng dụng ghi vào secondary, secondary chuyển tiếp qua mạng AWS tới primary, rồi dữ liệu replicate ngược về. Có độ trễ liên-region cho lệnh ghi, và có thể chọn mức nhất quán đọc (ví dụ đọc sau khi ghi) bằng tham số session.

**Ví dụ**
```
User (Sydney) -> Aurora secondary (ap-southeast-2) --forward--> Primary (us-east-1)
                                  <---- replication ----------
```

**Tình huống thi**
Ứng dụng ở nhiều region dùng Aurora Global Database, muốn mã ứng dụng đơn giản (một endpoint cục bộ) dù thỉnh thoảng ghi. → **Write forwarding**. Sai: Global Tables của DynamoDB (đổi sang NoSQL); mở thêm writer ở secondary (Aurora Global chỉ có một writer region).

**Bẫy:** Ghi qua forwarding chậm hơn ghi cục bộ. Ghi nhiều và cần độ trễ thấp ở mọi region → xem xét DynamoDB Global Tables.

---

### Slide 491 · Convert RDS to Aurora
![Slide 491](images/slide-0491.png)

**🎙️ Theo bài giảng**
Có hai cách chuyển RDS sang Aurora:
1. **Snapshot**: tạo DB snapshot rồi restore thẳng thành Aurora DB instance. Nhanh, nhưng nếu ứng dụng vẫn dùng RDS gốc thì phần dữ liệu phát sinh sau sẽ gặp vấn đề đồng bộ, hoặc phải tắt DB gốc rồi mới snapshot và restore.
2. **Aurora Read Replica**: tạo Aurora read replica trên RDS DB instance, cho nó replicate. Khi replication lag gần 0 thì **promote** thành Aurora DB instance độc lập, rồi chuyển ứng dụng từ RDS sang Aurora.

**➕ Bổ sung**
Áp dụng cho RDS MySQL/PostgreSQL. Cách read replica ít downtime hơn.

**Hiểu sâu hơn**
Cách snapshot đơn giản nhưng có downtime vì phải dừng ghi trong lúc snapshot và restore để không mất dữ liệu. Cách read replica dùng replication liên tục nên downtime chỉ là lúc cut-over (dừng ghi ngắn, chờ lag = 0, promote, đổi endpoint). Với DB không phải MySQL/PostgreSQL, hoặc cần đổi engine, thì dùng **AWS DMS + SCT**.

**Ví dụ**
```
RDS MySQL (primary) --replication--> Aurora Read Replica
  -> chờ lag ~ 0 -> dừng ghi vào RDS -> promote Aurora replica -> đổi connection string
```
```bash
aws rds create-db-cluster --db-cluster-identifier aur --engine aurora-mysql \
  --replication-source-identifier arn:aws:rds:us-east-1:111122223333:db:mydb
```

**Tình huống thi**
Di chuyển RDS PostgreSQL production sang Aurora với downtime ngắn nhất. → Aurora read replica rồi promote. Sai: snapshot + restore (downtime dài); export/import bằng `pg_dump` (rất chậm với dữ liệu lớn); DMS (dùng được, nhưng thừa nếu cùng engine tương thích).

---

### Slide 492 · Multi-Tenant Databases – Row-Level Security
![Slide 492](images/slide-0492.png)

**🎙️ Theo bài giảng**
- Muốn nhiều tenant trong bảng dùng chung mà mỗi tenant chỉ thấy hàng của mình: cùng một bảng, mỗi hàng có tenant ID, và áp **row-level security**: chỉ các hàng có tenant ID bằng tenant của session mới được thao tác.
- Khi user kết nối, đặt app tenant ID = A; chỉ các hàng (màu xanh) của A được trả về, kể cả khi code quên `WHERE`.
- Đây là một policy phải áp dụng (code SQL), có ở Aurora PostgreSQL và RDS for PostgreSQL. Thiết lập đúng kết nối là có row-level security trên bảng chung.

**➕ Bổ sung**
```sql
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON orders
  USING (tenant_id = current_setting('app.tenant_id'));
-- ứng dụng chạy: SET app.tenant_id = 'A';
```
RLS không áp cho owner của bảng nếu không `FORCE ROW LEVEL SECURITY`; ứng dụng nên kết nối bằng user không phải owner.

**Hiểu sâu hơn**
RLS buộc cơ sở dữ liệu tự lọc hàng theo chính sách, thay vì dựa vào ứng dụng thêm `WHERE tenant_id = ...` đúng mọi lúc. Lập trình viên quên điều kiện cũng không lộ dữ liệu. Giá trị tenant thường lấy từ biến session đặt lúc mở kết nối. Với connection pooling cần reset biến này mỗi khi lấy kết nối từ pool, nếu không có thể rò rỉ sang tenant khác.

**Tình huống thi**
SaaS dùng Aurora PostgreSQL, một bảng chung cho nhiều tenant, không được để tenant này thấy dữ liệu tenant khác, kể cả khi truy vấn thiếu `WHERE`. → **Row-level security** (policy theo `tenant_id`). Sai: view có `WHERE` (có thể bị bỏ qua nếu người dùng truy cập bảng gốc); IAM `LeadingKeys` (chỉ cho DynamoDB); database riêng mỗi tenant (an toàn nhưng tốn quản lý khi có hàng nghìn tenant).

**So sánh mô hình multi-tenant**
| Mô hình | Cô lập | Chi phí/vận hành |
|---|---|---|
| Account/DB riêng | Cao nhất | Cao nhất |
| Schema riêng | Trung bình | Trung bình |
| Bảng chung + RLS | Phụ thuộc policy | Thấp nhất |

---

## Ôn nhanh
- DynamoDB: on-demand cho tải khó đoán; LSI chỉ tạo lúc tạo bảng, GSI tạo sau được; Streams giữ 24 giờ, Kinesis Data Streams giữ lâu hơn; Global Tables là active-active; DAX cho đọc micro giây.
- Cô lập tenant trong DynamoDB: `LeadingKeys` + tag của principal + resource policy. Trong PostgreSQL: RLS.
- OpenSearch: tìm kiếm, log analytics; UltraWarm là tầng lưu trữ rẻ, không phải cache.
- RDS: Multi-AZ = HA (sync), Read Replica = scale đọc (async). Lambda quá nhiều kết nối → RDS Proxy.
- Snapshot mã hóa share được khi dùng CMK (không phải `aws/rds`), share cả key.
- Aurora: 6 bản sao / 3 AZ, 15 replica, failover < 30 giây, 4 endpoint (cluster, reader, custom, instance).
- Aurora Global Database: tới 10 region phụ, lag < 1 giây, RTO < 1 phút. Serverless v2 scale theo ACU, có thể về 0.
- Audit mà DBA không can thiệp được: Database Activity Streams.
