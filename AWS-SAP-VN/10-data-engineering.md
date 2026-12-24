# Phần 10 – Data Engineering (Kỹ thuật dữ liệu)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 521–571, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 110 – Amazon Kinesis Data Streams](#bài-110--amazon-kinesis-data-streams) (slide 521–524)
- [Bài 111 – Amazon Data Firehose](#bài-111--amazon-data-firehose) (slide 525–528)
- [Bài 112 – Streaming Architectures](#bài-112--streaming-architectures) (slide 529–531)
- [Bài 113 – Amazon MSK](#bài-113--amazon-msk) (slide 532–537)
- [Bài 114 – Amazon EMR](#bài-114--amazon-emr) (slide 538–541)
- [Bài 115 – AWS Glue](#bài-115--aws-glue) (slide 542–543)
- [Bài 116 – Lake Formation](#bài-116--lake-formation) (slide 544–546)
- [Bài 117 – Lake Formation: Fine-grained & Cross-account Permissions](#bài-117--lake-formation-fine-grained--cross-account-permissions) (slide 547–548)
- [Bài 118 – Redshift](#bài-118--redshift) (slide 549–556)
- [Bài 119 – Amazon DocumentDB](#bài-119--amazon-documentdb) (slide 557–558)
- [Bài 120 – Neptune](#bài-120--neptune) (slide 559)
- [Bài 121 – Amazon Timestream](#bài-121--amazon-timestream) (slide 560–561)
- [Bài 122 – Amazon Athena](#bài-122--amazon-athena) (slide 562–564)
- [Bài 123 – Lakehouse (S3 Tables, Iceberg, Athena)](#bài-123--lakehouse-s3-tables-iceberg-athena) (slide 565)
- [Bài 124 – Amazon QuickSight](#bài-124--amazon-quicksight) (slide 566–568)
- [Bài 125 – Big Data Architecture](#bài-125--big-data-architecture) (slide 569–571)

---

## Bài 110 – Amazon Kinesis Data Streams

### Slide 521 · Data Engineering
![Slide 521](images/slide-0521.png)

**🎙️ Theo bài giảng**
Slide chương, không có lời giảng riêng. Nội dung chương xoay quanh các dịch vụ xử lý dữ liệu trên AWS, được trình bày từ bài Kinesis Data Streams trở đi.

**➕ Bổ sung**
Phần này đi theo đường đi của dữ liệu: thu thập (Kinesis, MSK), xử lý (EMR, Glue), lưu trữ và phân tích (Redshift, Athena, Lake Formation), rồi trực quan hóa (QuickSight).

---

### Slide 522 · Amazon Kinesis Data Streams
![Slide 522](images/slide-0522.png)

**🎙️ Theo bài giảng**
- Kinesis Data Streams (KDS) dùng để thu thập và lưu dữ liệu streaming theo thời gian thực. Từ khóa cần để ý trong đề thi là **real-time**.
- Dữ liệu real-time là dữ liệu vừa phát sinh đã được dùng ngay. Ví dụ: click của người dùng trên website (click stream), thiết bị nối mạng như xe đạp kết nối, metric và log của server.
- Phía **producer** đẩy dữ liệu vào stream:
  - Ứng dụng: bạn tự viết code lấy dữ liệu từ website/thiết bị rồi gửi vào KDS.
  - Với metric/log: cài **Kinesis Agent** lên server, nó đóng vai producer.
- Dữ liệu vào stream ngay khi phát sinh, để các **consumer** dùng lại theo thời gian thực:
  - Ứng dụng tự viết (phải code phần đọc từ KDS).
  - Lambda.
  - Amazon Data Firehose (bài sau).
  - Dịch vụ phân tích như Managed Service for Apache Flink.

**➕ Bổ sung**
Ví dụ: website gửi mọi cú click vào KDS. Một Lambda đếm lượt xem theo giây, một Firehose lưu bản gốc vào S3.

**Hiểu sâu hơn:** KDS là một "băng chuyền" ghi nhật ký (log) có thứ tự. Producer ghi vào cuối, consumer đọc từ vị trí bất kỳ và mỗi consumer tự nhớ vị trí của mình. Dữ liệu không bị xoá khi đọc, nên nhiều consumer đọc cùng một stream mà không ảnh hưởng nhau. Khác với SQS: message trong SQS bị xoá sau khi xử lý xong.

**Ví dụ:** Sàn thương mại điện tử gửi mọi sự kiện click vào KDS. Lambda đếm lượt xem theo giây, Firehose lưu bản gốc vào S3, một app Flink phát hiện bot.
```
Web/App -> KPL / SDK -> Kinesis Data Streams -> Lambda (đếm)
                                             -> Firehose -> S3
                                             -> Flink (phát hiện bot)
```
```bash
aws kinesis put-record --stream-name clicks --partition-key user-42 \
  --data "eyJwYWdlIjoiL2hvbWUifQ==" --cli-binary-format raw-in-base64-out
```

**Tình huống thi:** Cần ingest log từ hàng nghìn server theo thời gian thực, ba hệ thống khác nhau cùng đọc, và phải đọc lại được khi có lỗi. Đáp án: KDS. SQS sai vì message bị xoá và không replay. Firehose sai vì không có replay và không cho nhiều consumer tự đọc.

**So sánh nhanh:** KDS (log có thứ tự, replay) / SQS (hàng đợi, xoá sau khi xử lý) / SNS (đẩy tới nhiều subscriber, không lưu).

---

### Slide 523 · Kinesis Data Streams
![Slide 523](images/slide-0523.png)

**🎙️ Theo bài giảng**
- Dữ liệu được giữ trên stream tối đa **365 ngày**. Do dữ liệu được lưu bền, consumer có thể **reprocess/replay**.
- Đã gửi vào thì **không xoá được**; phải chờ hết hạn retention.
- Mỗi lần gửi tối đa 10 MB, nhưng ca dùng điển hình là rất nhiều dữ liệu nhỏ, real-time.
- Hai điểm dữ liệu gửi với cùng partition ID thì giữ đúng thứ tự (đây là cách báo rằng chúng liên quan nhau về thời gian).
- Bảo mật: mã hoá at-rest bằng KMS, mã hoá in-flight bằng HTTPS.
- Muốn viết producer tối ưu cho throughput cao → **KPL** (Kinesis Producer Library).
- Muốn viết consumer tối ưu → **KCL** (Kinesis Client Library).

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Replay | Đọc lại dữ liệu cũ |
| Partition key | Khoá chia phân vùng, quyết định record vào shard nào |
| KPL / KCL | Thư viện cho producer / consumer |

**Mẹo thi:** "Cần xử lý lại dữ liệu cũ" hoặc "giữ thứ tự theo từng user/thiết bị" → Kinesis Data Streams (đặt user ID làm partition key).

**Hiểu sâu hơn:** Partition key được băm (hash) để chọn **shard**. Cùng key thì cùng shard, nên có thứ tự theo key. Nếu một key quá "nóng" (ví dụ một user chiếm 80% traffic) thì shard đó quá tải còn các shard khác rảnh: đây là **hot shard**. Triệu chứng là lỗi `ProvisionedThroughputExceededException`. Cách xử lý: chọn key phân bố đều hơn, hoặc thêm hậu tố ngẫu nhiên vào key, hoặc split shard.

**Ví dụ:** Dùng `device_id` làm partition key cho 100.000 thiết bị IoT thì tải chia đều. Nếu dùng `region` (chỉ 3 giá trị) thì chỉ 3 shard hoạt động.

**Tình huống thi:** Consumer đọc chậm, nhiều shard rảnh nhưng một shard liên tục bị throttle. Đáp án: đổi partition key để phân bố đều (hoặc split shard nóng). Thêm shard mà giữ key cũ không giúp được vì key nóng vẫn vào cùng một shard.

**Bẫy thường gặp:**
| Cần | Chọn |
|---|---|
| Producer throughput cao, gom batch | KPL |
| Consumer có checkpoint, chia shard giữa nhiều worker | KCL (lưu trạng thái trong DynamoDB) |
| Mỗi consumer cần 2 MB/s riêng trên mỗi shard | Enhanced fan-out |

Retention mặc định 24 giờ, tăng được tới 365 ngày (trả thêm tiền).

---

### Slide 524 · Kinesis Data Streams – Capacity Modes
![Slide 524](images/slide-0524.png)

**🎙️ Theo bài giảng**
KDS có hai capacity mode.

**Provisioned**
- Bạn chọn số **shard**. Shard là thước đo độ lớn của stream: có thể 1 shard hoặc 1000 shard, càng nhiều shard thì throughput vào càng cao.
- Mỗi shard: ghi vào 1 MB/s hoặc 1000 record/s; đọc ra 2 MB/s.
- Ví dụ: cần 10.000 record/s hoặc 10 MB/s → scale lên 10 shard.
- Muốn đổi số shard theo thời gian thì tăng/giảm thủ công, nên phải giám sát throughput để biết cần bao nhiêu shard.
- Trả tiền theo mỗi shard mỗi giờ.

**On-demand**
- Không cần provision hay quản lý capacity.
- Capacity mặc định khoảng 4 MB/s vào hoặc 4000 record/s.
- Tự scale dựa trên throughput đỉnh quan sát được trong 30 ngày gần nhất.
- Trả tiền theo stream mỗi giờ, cộng theo lượng dữ liệu vào/ra (GB).

**➕ Bổ sung**
| | Provisioned | On-demand |
|---|---|---|
| Co giãn | Thủ công | Tự động |
| Tính tiền | Theo shard-giờ | Theo stream-giờ + GB vào/ra |

**Mẹo thi:** Tải khó đoán, không muốn quản lý shard → On-demand. Tải ổn định, muốn rẻ → Provisioned.

**Hiểu sâu hơn:** Với Provisioned, bạn tính số shard theo công thức: lấy giá trị lớn hơn giữa (MB/s ghi cần / 1) và (record/s / 1000). Phía đọc, 2 MB/s của shard chia chung cho mọi consumer (shared throughput). Muốn mỗi consumer có 2 MB/s riêng thì bật **enhanced fan-out**. Đổi số shard dùng **split** (tăng) và **merge** (giảm).

**Ví dụ:** Cần ghi 5 MB/s với record 1 KB: theo MB/s cần 5 shard, theo record là 5000 record/s cần 5 shard. Chọn 5 shard, dự phòng thêm 20% thì 6 shard. Nếu tải thay đổi 10 lần trong ngày thì On-demand đỡ phải theo dõi thủ công.
```bash
aws kinesis update-shard-count --stream-name clicks \
  --target-shard-count 10 --scaling-type UNIFORM_SCALING
```

**Tình huống thi:** Startup chưa biết lượng traffic, muốn ít vận hành nhất. Đáp án: On-demand. Provisioned sai vì phải tự scale và có thể bị throttle khi tăng đột biến.

**Bẫy:** On-demand không phải lúc nào cũng rẻ hơn. Tải ổn định và dự đoán được thì Provisioned rẻ hơn. Có thể chuyển qua lại giữa hai mode.

---

## Bài 111 – Amazon Data Firehose

### Slide 525 · Amazon Data Firehose
![Slide 525](images/slide-0525.png)

**🎙️ Theo bài giảng**
- Firehose là dịch vụ chuyển dữ liệu từ nguồn tới đích.
- **Nguồn**: producer là ứng dụng/client của bạn gửi bằng SDK, hoặc Kinesis Agent. Firehose cũng có thể tự lấy từ một số dịch vụ: Kinesis Data Streams, CloudWatch Logs và Events, AWS IoT. Tức là có nguồn đẩy vào Firehose và có nguồn Firehose kéo về.
- Record nhận vào có thể được biến đổi bằng **Lambda** (ví dụ đổi định dạng), sau đó gom vào **buffer**. Buffer được flush định kỳ để ghi theo lô (batch) ra nhiều đích.
- **Đích**:
  - Của AWS: S3, Redshift (để phân tích), OpenSearch.
  - Đối tác bên thứ ba: Datadog, Splunk, New Relic, MongoDB.
  - Đích không được hỗ trợ: dùng tích hợp **HTTP endpoint** để gửi tới bất kỳ đâu.
- Có thể ghi toàn bộ dữ liệu, hoặc chỉ phần bị lỗi, vào một S3 bucket để backup.

**➕ Bổ sung**
Record qua Lambda transform tối đa khoảng 1 MB (theo slide).

**Hiểu sâu hơn:** Firehose là "ống dẫn" có bộ đệm. Nó nhận record, tuỳ chọn gọi Lambda để biến đổi, gom vào buffer (theo MB hoặc theo giây, cái nào đến trước), rồi ghi một lô ra đích. Vì ghi theo lô nên số request tới S3 ít hơn và rẻ hơn, đổi lại có độ trễ. Nếu ghi vào đích lỗi, Firehose thử lại, rồi đẩy record lỗi vào S3 backup bucket.

**Ví dụ:** Ghi CloudWatch Logs của 50 account vào một S3 bucket tập trung, nén GZIP.
```
CloudWatch Logs -> (subscription filter) -> Firehose -> Lambda (làm sạch) -> S3
                                                              \-> S3 (record lỗi)
```

**Tình huống thi:** Công ty cần nạp log ứng dụng vào OpenSearch gần real-time, không muốn viết và vận hành consumer. Đáp án: Firehose (nguồn là KDS hoặc gửi thẳng). Lambda consumer tự viết đúng chức năng nhưng tốn công vận hành. EMR là quá mức cần thiết.

**Bẫy:** Firehose không giữ dữ liệu để đọc lại, và đích cố định (S3, Redshift, OpenSearch, đối tác, HTTP endpoint). Với Redshift, Firehose ghi vào S3 trước rồi chạy `COPY` thay bạn.

---

### Slide 526 · Amazon Data Firehose
![Slide 526](images/slide-0526.png)

**🎙️ Theo bài giảng**
- Trước đây tên là Kinesis Data Firehose; đổi tên vì dịch vụ giờ làm nhiều hơn chỉ Kinesis.
- Fully managed, hỗ trợ Redshift, S3, OpenSearch Service, đối tác như Splunk, và custom HTTP endpoint nếu muốn tự viết tích hợp.
- Tự scale, serverless, chỉ trả theo lượng dùng.
- Là dịch vụ **near real-time**, đây là từ khóa đề thi: near real-time thường chỉ tới Firehose. Lý do là Firehose có buffer (có thể tắt, nhưng thường dùng) hoạt động theo kích thước hoặc thời gian: gom dữ liệu một lúc rồi mới flush ra đích nên có độ trễ.
- Dữ liệu vào hỗ trợ CSV, JSON, Parquet, Avro, text, binary.
- Có thể chuyển sang Parquet hoặc ORC, nén bằng GZIP hoặc snappy.
- Muốn chuyển đổi tuỳ ý (ví dụ CSV sang JSON trước khi vào S3) thì dùng Lambda.

**➕ Bổ sung**
**Mẹo thi:** "Nạp stream vào S3/Redshift/OpenSearch mà không viết code consumer" → Firehose.

**Hiểu sâu hơn:** Ba việc Firehose làm hộ bạn: (1) gom và nén, (2) đổi định dạng, (3) đặt tên thư mục theo thời gian. Đổi sang Parquet/ORC cần schema lấy từ **Glue Data Catalog**. Parquet là định dạng cột, giúp Athena và Redshift Spectrum quét ít dữ liệu hơn nên rẻ hơn.

**Ví dụ:** JSON từ app đi vào Firehose, bật "record format conversion" sang Parquet với schema trong Glue, ghi vào `s3://logs/year=2026/month=12/...`. Athena truy vấn ngay.
```
App -> Firehose --(JSON -> Parquet, snappy)--> S3 -> Athena
```

**Tình huống thi:** Cần chuyển CSV sang JSON trước khi lưu S3, gần real-time. Đáp án: Firehose + Lambda transformation. Firehose tự chuyển JSON sang Parquet/ORC được, nhưng CSV sang JSON thì phải dùng Lambda.

**So sánh:**
| | Real-time | Near real-time |
|---|---|---|
| Dịch vụ | KDS (~200 ms) | Firehose (có buffer) |
| Tự viết consumer | Có | Không |

---

### Slide 527 · Kinesis Data Streams vs Amazon Data Firehose
![Slide 527](images/slide-0527.png)

**🎙️ Theo bài giảng**
- **Kinesis Data Streams**: thu thập dữ liệu streaming; thường phải tự viết code producer và consumer; real-time; hai mode provisioned và on-demand; lưu dữ liệu tới 1 năm; có khả năng replay.
- **Amazon Data Firehose**: nạp dữ liệu streaming vào đích như S3, Redshift, OpenSearch...; fully managed; near real-time; tự scale; không lưu dữ liệu; không hỗ trợ replay.

**➕ Bổ sung**
**Mẹo thi:** Cần replay hoặc nhiều consumer đọc độc lập → KDS. Chỉ cần đổ vào S3 → Firehose.

**Hiểu sâu hơn:** Đây là cặp dễ nhầm nhất chương. Hỏi hai câu để chọn: (1) Có cần đọc lại hoặc nhiều consumer độc lập không? Có thì KDS. (2) Chỉ cần "đổ" dữ liệu vào một nơi lưu trữ và không muốn viết code? Có thì Firehose. Hai dịch vụ hay đi cùng nhau: KDS làm lớp thu thập, Firehose làm đường ra S3.

**Ví dụ:** Pipeline IoT: thiết bị -> KDS -> (a) Flink cảnh báo ngay, (b) Firehose lưu S3 để phân tích sau.

**Tình huống thi:** Yêu cầu "xử lý dưới 1 giây, có thể xử lý lại dữ liệu hôm qua khi sửa bug". Đáp án: KDS. Firehose sai vì có buffer (độ trễ cao hơn) và không replay.

**Bẫy:**
| Tiêu chí | KDS | Firehose |
|---|---|---|
| Lưu dữ liệu | 24 giờ - 365 ngày | Không |
| Scale | Shard (hoặc on-demand) | Tự động |
| Consumer | Tự viết hoặc Lambda/Flink | Đích có sẵn |
| Ghi thẳng vào S3 | Không | Có |

---

### Slide 528 · Amazon Managed Service for Apache Flink
![Slide 528](images/slide-0528.png)

**🎙️ Theo bài giảng**
- Tên cũ: Kinesis Data Analytics for Apache Flink.
- Flink (viết bằng Java, Scala hoặc SQL) là framework xử lý data stream. Dịch vụ cho phép chạy ứng dụng Flink bất kỳ trên cluster do AWS quản lý.
- Có compute được cấp sẵn, tính toán song song, tự động scale.
- Backup ứng dụng thực hiện qua checkpoint và snapshot.
- Dùng được mọi tính năng lập trình của Flink để biến đổi dữ liệu.
- Quan trọng: Flink **không đọc từ Amazon Data Firehose**. Nguồn đọc được là Kinesis Data Streams và Amazon MSK (Kafka).

**➕ Bổ sung**
Đề hay dùng điểm "Flink không đọc Firehose" làm bẫy.

Ví dụ: tính trung bình trượt 5 phút của dữ liệu cảm biến từ KDS rồi ghi kết quả ra S3 hoặc OpenSearch.

**Hiểu sâu hơn:** SQL thông thường xử lý dữ liệu đã nằm yên trong bảng. Flink xử lý dữ liệu **đang chảy**, theo **cửa sổ thời gian** (window): ví dụ mỗi 1 phút một kết quả. Flink giữ trạng thái (state) và dùng checkpoint để khôi phục khi lỗi mà không mất hay đếm trùng. Dịch vụ managed lo cluster, bạn chỉ nộp ứng dụng.

**Ví dụ:** Cảm biến nhà máy gửi nhiệt độ vào KDS. Flink tính trung bình theo cửa sổ 1 phút cho từng máy, nếu vượt ngưỡng thì ghi vào SNS và ghi kết quả vào S3.
```
Sensors -> KDS -> Managed Flink (window 1 phút) -> SNS / S3 / OpenSearch
```

**Tình huống thi:** Cần phân tích streaming có cửa sổ thời gian và join giữa hai stream. Đáp án: Managed Service for Apache Flink. Lambda sai vì không giữ state/cửa sổ tốt. Firehose sai vì chỉ chuyển dữ liệu, và Flink không đọc trực tiếp Firehose.

**Nguồn đọc được:** KDS, MSK. Không phải Firehose, SQS hay SNS.

---

## Bài 112 – Streaming Architectures

### Slide 529 · Full Data Engineering Pipeline
![Slide 529](images/slide-0529.png)

**🎙️ Theo bài giảng**
Lớp real-time của pipeline đầy đủ:
- Producer đẩy dữ liệu vào Kinesis Data Streams. Từ đó có ba hướng:
  - Ứng dụng chạy trên EC2 đọc stream, bạn toàn quyền xử lý.
  - Ứng dụng Apache Flink bản managed, dùng cho streaming analytics và nhiều phép biến đổi; framework rất mạnh và bản managed của AWS tiện.
  - Đổ dữ liệu ra đích bằng Amazon Data Firehose: tới S3 (từ S3 thường nạp tiếp vào Redshift), hoặc tới OpenSearch Service.
- Cũng có thể producer ghi thẳng vào Firehose.

**➕ Bổ sung**

**Hiểu sâu hơn:** Hãy đọc pipeline theo ba tầng. (1) **Thu thập**: KDS hoặc Firehose. (2) **Xử lý**: EC2/Lambda/Flink. (3) **Lưu và phân tích**: S3 làm kho trung tâm, Redshift/Athena để truy vấn. S3 là điểm hội tụ vì rẻ, bền và mọi dịch vụ phân tích đều đọc được.

**Ví dụ:**
```
Web logs -> KDS -> Flink (tổng hợp) -> Firehose -> S3 -> Redshift COPY -> QuickSight
                \-> Lambda (cảnh báo)
```

**Tình huống thi:** Cần giữ dữ liệu thô, đồng thời có kết quả gần real-time cho dashboard. Đáp án: song song hai nhánh, một nhánh Firehose ghi S3 (dữ liệu thô), một nhánh Flink/Lambda cho kết quả nhanh. Chỉ dùng một nhánh sẽ mất hoặc dữ liệu thô, hoặc độ trễ thấp.

---

### Slide 530 · Streaming Architectures
![Slide 530](images/slide-0530.png)

**🎙️ Theo bài giảng**
Bài toán so sánh chi phí: nhận 3000 message, mỗi message 1 KB, mỗi giây. Hai phương án đều chạy được:
1. Kinesis Data Streams + Lambda.
2. DynamoDB table + DynamoDB Streams + Lambda.

**Kinesis**
- Cần 3 shard (3 MB/s). Giá 3 × 0,015 USD/giờ (theo số liệu thầy lấy từ trang AWS), tức khoảng 32 USD/tháng.
- Gửi dữ liệu sang Lambda dễ qua event source mapping.
- Muốn lưu lâu dài thì dùng Firehose ghi ra S3. Lý do: KDS giữ dữ liệu từ 24 giờ tới tối đa 1 năm, sau đó mất; Firehose + S3 là cách rẻ để lưu lâu dài.

**DynamoDB + Streams**
- 3000 lần ghi 1 KB/s = 3000 WCU = 3 MB/s, chi phí khoảng 1.450 USD/tháng cho riêng bảng.
- Ưu điểm là dữ liệu nằm sẵn trong DynamoDB nên lưu dài hạn được, nhưng phần streaming rất đắt.

Chênh lệch chi phí khoảng 50 lần. Bài học cho solution architect: một giải pháp chạy được chưa chắc là giải pháp tốt; ở đây Kinesis rẻ hơn nhiều và hợp hơn.

**➕ Bổ sung**
| | Kinesis Data Streams + Lambda | DynamoDB + DynamoDB Streams + Lambda |
|---|---|---|
| Dung lượng | 3 shard (3 MB/s vào) | 3000 WCU (3 MB/s) |
| Chi phí theo slide | khoảng 32 USD/tháng | khoảng 1.450 USD/tháng |

Con số chỉ là minh hoạ; đề thi chú trọng hướng so sánh.

**Hiểu sâu hơn:** Slide dạy cách **ước lượng capacity** rồi tính chi phí, một kỹ năng hay gặp ở đề SAP. Quy đổi: 3000 msg/s × 1 KB = 3 MB/s. KDS: 1 MB/s mỗi shard nên cần 3 shard. DynamoDB: 1 WCU ghi tối đa 1 KB mỗi giây nên cần 3000 WCU. Một WCU đắt hơn một shard rất nhiều, vì DynamoDB cấp khả năng ghi ngẫu nhiên có chỉ mục, còn KDS chỉ nối thêm vào log.

**Ví dụ tính nhanh:** Nếu record là 2 KB thì DynamoDB cần 2 WCU cho mỗi ghi (làm tròn lên mỗi KB), tức 6000 WCU. KDS vẫn 6 MB/s = 6 shard.

**Tình huống thi:** Yêu cầu "xử lý 3000 sự kiện/giây, chi phí thấp nhất, không cần query theo key". Đáp án: KDS + Lambda. DynamoDB + Streams đắt hơn khoảng 50 lần ở số liệu này.

**Khi nào DynamoDB hợp:** cần query/cập nhật theo key và lưu lâu dài. Streaming chỉ là phụ.

---

### Slide 531 · Comparison Charts
![Slide 531](images/slide-0531.png)

**🎙️ Theo bài giảng**
Thầy đi qua từng dịch vụ theo các tiêu chí: tính sửa được của dữ liệu, retention, thứ tự, khả năng scale, ai đọc được, độ trễ.

- **Kinesis Data Streams**: dữ liệu bất biến (immutable), retention tới 1 năm, có thể export ra S3 qua Firehose. Thứ tự theo từng shard; phải provision shard trước. Reader: EC2, Lambda, Firehose, Kinesis Data Analytics, KCL (có checkpoint). Độ trễ khoảng 200 ms với KDS; Firehose không gọi là latency mà là near real-time, tối thiểu khoảng 1 phút để flush buffer ra S3.
- **SQS**: bất biến, retention 1 đến 14 ngày, không đảm bảo thứ tự (standard), scale gần như không giới hạn (soft limit, xin tăng được). Reader: EC2, Lambda. Độ trễ thấp 10 đến 100 ms.
- **SQS FIFO**: giống SQS nhưng có thứ tự theo group ID. Vì ràng buộc thứ tự nên throughput khoảng 300 msg/s, hoặc 3000 nếu batch 10 message. Reader EC2, Lambda; độ trễ 10 đến 100 ms.
- **SNS**: bất biến, không giữ dữ liệu, không thứ tự, scale tốt (soft limit tăng được). Phía nhận gọi là subscriber: HTTP, Lambda, email, SQS (kiểu fan-out). Độ trễ 10 đến 100 ms.
- **DynamoDB**: dữ liệu **sửa được** (ghi đè), retention vô hạn hoặc đặt TTL cho row, không thứ tự. Scale bằng WCU/RCU (có thể kèm auto scaling), hoặc on-demand nếu tải thất thường, đột biến hoặc rất thấp. Muốn đọc dạng stream phải tạo DynamoDB Stream rồi để Lambda hoặc EC2 đọc (SDK không đọc stream trực tiếp). Độ trễ 10 đến 100 ms.
- **S3**: dùng làm kênh streaming cũng được nếu "hơi lạ": ghi và thay thế object nên có tính sửa được, dù có Object Lock hoặc versioning để bảo vệ. Retention vô hạn, có lifecycle chuyển tier hoặc xoá. Không thứ tự. Khoảng 3500 PUT và 5500 GET mỗi giây trên mỗi prefix, dung lượng vô hạn. Đọc bằng SDK lấy object cụ thể, hoặc dùng S3 Events để được báo khi có object mới. Độ trễ 10 đến 100 ms.

**➕ Bổ sung**
**Mẹo thi:** Cần thứ tự + replay + nhiều consumer → Kinesis. Chỉ tách rời (decouple) đơn giản → SQS. Fan-out nhiều đích → SNS.

**Hiểu sâu hơn:** Bảng này giúp chọn "dịch vụ truyền thông điệp". Ba câu hỏi phân loại: dữ liệu bị xoá sau khi đọc không (SQS: có; KDS: không), có cần thứ tự không (KDS theo shard, SQS FIFO theo group), và ai nhận (SNS đẩy tới nhiều subscriber; SQS/KDS để consumer kéo).

**Ví dụ:** Đơn hàng cần xử lý đúng thứ tự cho từng khách: SQS FIFO với `MessageGroupId = customerId`, hoặc KDS với partition key `customerId`. Cần gửi một sự kiện "đơn mới" tới email, kho, kế toán: SNS fan-out vào ba SQS.

**Tình huống thi:** "Hàng triệu message/giây, không giới hạn throughput, không cần thứ tự." Đáp án: SQS standard. FIFO sai vì giới hạn throughput. "Giữ message 1 năm và replay" thì chỉ KDS.

**Bảng nhớ:**
| | Replay | Thứ tự | Retention |
|---|---|---|---|
| KDS | Có | Theo shard | Tới 365 ngày |
| SQS | Không | FIFO mới có | 1-14 ngày |
| SNS | Không | Không | Không lưu |
| DynamoDB Streams | Có trong 24 giờ | Theo item | 24 giờ |

---

## Bài 113 – Amazon MSK

### Slide 532 · Amazon Managed Streaming for Apache Kafka (Amazon MSK)
![Slide 532](images/slide-0532.png)

**🎙️ Theo bài giảng**
- Kafka là lựa chọn thay thế cho Kinesis: cả hai đều để stream dữ liệu. MSK là Kafka cluster được AWS quản lý hoàn toàn.
- Cho phép tạo, cập nhật, xoá cluster nhanh chóng. MSK tạo và quản lý các Kafka broker node thay bạn.
- Cluster đặt trong **VPC** của bạn, multi-AZ, tối đa 3 AZ để HA.
- Tự phục hồi sau các lỗi Kafka thường gặp.
- Dữ liệu nằm trên **EBS**, giữ bao lâu tuỳ ý.
- Thầy nhận xét từ kinh nghiệm: tự dựng Kafka rất khó, MSK cho phép dựng bằng vài cú click.
- **MSK Serverless**: chạy Kafka mà không provision server hay quản lý capacity; MSK tự cấp tài nguyên và scale compute lẫn storage.

**➕ Bổ sung**
**Mẹo thi:** Công ty đang chạy Kafka on-prem và muốn chuyển lên AWS ít sửa code → MSK.

**Hiểu sâu hơn:** Kafka là hệ thống log phân tán mã nguồn mở, rất phổ biến với doanh nghiệp. Tự chạy Kafka nghĩa là phải quản lý broker, ZooKeeper (hoặc KRaft), vá lỗi, thay node hỏng. MSK làm các việc đó, còn API của Kafka giữ nguyên, nên ứng dụng Kafka cũ chạy lại mà gần như không đổi code.

**Ví dụ:** Công ty chạy Kafka on-prem cho 200 microservice, muốn lên AWS trong 2 tháng. Dùng MSK, nối Direct Connect/VPN, đổi `bootstrap.servers` sang endpoint MSK.
```
On-prem Kafka clients -> Direct Connect -> MSK (3 AZ, trong VPC) -> consumers
```

**Tình huống thi:** Ứng dụng đã dùng Kafka API, yêu cầu không viết lại. Đáp án: MSK. Kinesis sai vì API khác nên phải viết lại. Kafka tự cài trên EC2 đúng chức năng nhưng tăng gánh nặng vận hành.

**So sánh:**
| | MSK provisioned | MSK Serverless |
|---|---|---|
| Quản lý broker | Chọn loại và số broker | Không |
| Phù hợp | Tải ổn định, cần tinh chỉnh | Tải khó đoán, muốn ít vận hành |

---

### Slide 533 · Apache Kafka at a high level
![Slide 533](images/slide-0533.png)

**🎙️ Theo bài giảng**
- Kafka cluster gồm nhiều **broker**.
- Producer lấy dữ liệu từ các nơi như Kinesis, IoT, RDS... rồi ghi vào một **topic**. Topic được nhân bản (replicate) sang các broker khác.
- Topic chứa dữ liệu streaming real-time; consumer **poll** từ topic rồi xử lý hoặc chuyển tới đích: EMR, S3, SageMaker, Kinesis, RDS.

**➕ Bổ sung**

**Hiểu sâu hơn:** Luồng cơ bản: producer ghi vào **topic** (một "kênh" có tên); topic được chia thành partition và mỗi partition được nhân bản sang broker khác (replication factor, thường 3). Consumer **kéo** (poll) dữ liệu theo offset, nên consumer chậm không làm chậm producer. Đây là điểm khác SNS (đẩy).

**Ví dụ:** Topic `orders` có 6 partition, replication factor 3 trên 3 AZ. Một broker hỏng thì replica ở broker khác lên làm leader, dịch vụ vẫn chạy.

**Tình huống thi:** Yêu cầu HA cho Kafka, chịu được mất một AZ. Đáp án: MSK cluster trải 3 AZ với replication factor 3. Một AZ với nhiều broker không chịu được mất AZ.

**Bẫy:** Replication trong Kafka diễn ra giữa các broker của cùng cluster. Không nhầm với sao chép cross-region, vốn phải dùng công cụ riêng (ví dụ MirrorMaker, MSK Replicator).

---

### Slide 534 · Kafka Topics, Partitions & Ordering
![Slide 534](images/slide-0534.png)

**🎙️ Theo bài giảng**
- Mục tiêu: trong một partition giữ đúng thứ tự sự kiện nhưng vẫn scale ngang.
- Topic chia thành nhiều partition, rải trên các broker. Thứ tự chỉ được đảm bảo **bên trong một partition**.
- Quy tắc: cùng key thì vào cùng partition, nên có thứ tự theo key; giống partition key của Kinesis.
- Ví dụ trên sơ đồ: `truck_id_123` có offset 0 và 2 trong partition 0 và luôn vào partition 0; `truck_id_234` cũng vậy. Các truck ID khác vào partition 1. Miễn producer gửi kèm truck ID thì thứ tự theo từng xe được giữ.
- Nhiều partition hơn thì chạy được nhiều consumer song song hơn, vì trong một consumer group, mỗi partition có một consumer.
- Cần nhớ: muốn có thứ tự trong Kafka, hãy gắn key vào dữ liệu.

**➕ Bổ sung**

**Hiểu sâu hơn:** Kafka chỉ đảm bảo thứ tự trong **một partition**, không đảm bảo giữa các partition. Muốn các sự kiện của một xe được xử lý đúng thứ tự thì phải cùng partition, tức cùng key. Số partition cũng là trần song song hoá: trong một consumer group, mỗi partition chỉ một consumer, nên 6 partition tối đa 6 consumer hoạt động.

**Ví dụ:** Topic `gps` 4 partition, key = `truck_id`. Xe 123 luôn vào partition 0, sự kiện "bắt đầu" luôn đến trước "dừng". Nếu producer không gửi key thì Kafka phân phối vòng tròn và mất thứ tự theo xe.

**Tình huống thi:** Cần xử lý đúng thứ tự cho từng tài khoản ngân hàng nhưng vẫn song song nhiều tài khoản. Đáp án: key = account ID. Một partition duy nhất giữ thứ tự nhưng không scale.

**Tương đương:**
| Kafka | Kinesis |
|---|---|
| Topic | Stream |
| Partition | Shard |
| Key | Partition key |
| Consumer group | KCL application |

---

### Slide 535 · Kinesis Data Streams vs. Amazon MSK
![Slide 535](images/slide-0535.png)

**🎙️ Theo bài giảng**
- Kích thước record: KDS mặc định 1 MB, tối đa 10 MB. MSK mặc định 1 MB, cấu hình tăng được (ví dụ 10 MB).
- KDS có stream với shard; MSK có topic với partition. Khái niệm tương tự nhau.
- Scale KDS: split shard để tăng, merge để giảm. Scale topic MSK: chỉ **thêm** partition, không bớt được.
- Mã hoá in-flight: KDS dùng TLS; MSK chọn PLAINTEXT hoặc TLS.
- Mã hoá at-rest: cả hai dùng KMS. Ở mức đề thi chừng này là đủ.
- MSK còn giữ dữ liệu bao lâu tuỳ ý, thậm chí quá 1 năm, miễn là trả tiền EBS bên dưới.

**➕ Bổ sung**

**Hiểu sâu hơn:** Hai dịch vụ giống nhau về ý tưởng, khác ở cách vận hành. Kinesis gắn chặt với AWS (IAM, KMS, Lambda) và scale bằng split/merge. MSK dùng chuẩn Kafka mở, cấu hình sâu hơn, giữ dữ liệu tuỳ ý, hợp khi cần di chuyển Kafka hoặc dùng hệ sinh thái Kafka (Kafka Connect, Streams).

**Ví dụ:** Đội đã dùng Kafka Streams và connector có sẵn: chọn MSK. Đội mới, chỉ cần stream và Lambda, muốn ít cấu hình: chọn KDS.

**Tình huống thi:** Cần record 8 MB và giữ dữ liệu 2 năm trên stream. Đáp án: MSK (tăng message size, retention tuỳ ý, trả EBS). KDS giữ tối đa 365 ngày.

**Bẫy:**
| | KDS | MSK |
|---|---|---|
| Giảm số shard/partition | Có (merge) | Không |
| Mã hoá in-flight | TLS | PLAINTEXT hoặc TLS |
| Tích hợp IAM | Gốc | Có khi chọn IAM auth |
| Lưu trữ | Do AWS lo | EBS (bạn trả tiền) |

---

### Slide 536 · Amazon MSK Consumers
![Slide 536](images/slide-0536.png)

**🎙️ Theo bài giảng**
- Producer phải là Kafka producer do bạn tạo.
- Consumer có nhiều lựa chọn:
  - **Managed Service for Apache Flink**: ứng dụng Flink đọc thẳng từ MSK cluster.
  - **AWS Glue**: streaming ETL job chạy trên Apache Spark Streaming.
  - **Lambda**: dùng MSK làm event source.
  - Kafka consumer tự viết, chạy trên EC2, ECS hoặc EKS.

**➕ Bổ sung**

**Hiểu sâu hơn:** Bốn kiểu consumer ứng với bốn nhu cầu: phân tích streaming (Flink), ETL streaming (Glue), xử lý sự kiện nhỏ không cần server (Lambda), và logic tuỳ biến (container/EC2). Lambda đọc MSK qua event source mapping: Lambda tự poll topic, gom batch rồi gọi hàm.

**Ví dụ:**
```
MSK topic orders -> Lambda (event source mapping) -> DynamoDB
MSK topic clicks -> Glue streaming job -> S3 (Parquet)
MSK topic metrics -> Managed Flink -> Timestream
```

**Tình huống thi:** Cần ghi dữ liệu từ MSK xuống S3 dạng Parquet, không quản lý server. Đáp án: Glue streaming ETL (hoặc MSK Connect với S3 sink). EC2 consumer tự viết đúng nhưng phải vận hành.

**Bẫy:** Producer phải là Kafka client. Ứng dụng đang dùng Kinesis Producer Library không ghi thẳng vào MSK được.

---

### Slide 537 · Amazon MSK – Security
![Slide 537](images/slide-0537.png)

**🎙️ Theo bài giảng**
Bài toán: chỉ cho client tin cậy đọc/ghi Kafka topic.
- **Mã hoá**: dữ liệu và broker mã hoá at-rest bằng KMS; in-transit dùng TLS, gồm client tới broker và giữa các broker với nhau.
- **Xác thực client** (có nhiều cơ chế, chọn một):
  - Mutual TLS: chứng chỉ private từ **AWS Private CA** (tính năng của ACM).
  - **SASL/SCRAM**: kiểu username/password, phía sau dùng **Secrets Manager**.
  - **IAM access control**.
- **Phân quyền**: Kafka **ACL** gốc, hoặc IAM policy nếu dùng IAM authentication.
- **Mạng**: broker nằm trong VPC, sau security group; chỉnh security group để kiểm soát truy cập mạng.

**➕ Bổ sung**
**Mẹo thi:** Muốn dùng IAM role cho client Kafka → chọn IAM access control. Muốn lưu mật khẩu an toàn → SASL/SCRAM + Secrets Manager.

**Hiểu sâu hơn:** Bảo mật MSK có ba lớp: mạng (VPC + security group), xác thực (ai là client), phân quyền (client được làm gì). Chọn cơ chế xác thực theo nơi lưu danh tính: IAM (danh tính AWS), SASL/SCRAM (username/password trong Secrets Manager), mutual TLS (chứng chỉ do Private CA cấp).

**Ví dụ:** Policy IAM cho producer chỉ ghi vào một topic:
```json
{
  "Effect": "Allow",
  "Action": ["kafka-cluster:Connect",
             "kafka-cluster:WriteData",
             "kafka-cluster:DescribeTopic"],
  "Resource": ["arn:aws:kafka:us-east-1:111122223333:cluster/prod/*",
               "arn:aws:kafka:us-east-1:111122223333:topic/prod/*/orders"]
}
```

**Tình huống thi:** Ứng dụng chạy trên ECS cần ghi vào MSK, không muốn quản lý mật khẩu hay chứng chỉ. Đáp án: IAM access control với task role. SASL/SCRAM phải quản lý mật khẩu (dù có Secrets Manager). mTLS phải phát hành và xoay chứng chỉ.

**So sánh:**
| Cơ chế | Lưu thông tin ở | Khi chọn |
|---|---|---|
| IAM | IAM role/policy | Client trên AWS |
| SASL/SCRAM | Secrets Manager | Client ngoài AWS dùng mật khẩu |
| mTLS | AWS Private CA | Yêu cầu chứng chỉ client |

---

## Bài 114 – Amazon EMR

### Slide 538 · Amazon EMR
![Slide 538](images/slide-0538.png)

**🎙️ Theo bài giảng**
- EMR = Elastic MapReduce, giúp tạo cluster **Hadoop** để làm big data trên cloud.
- Hay dùng khi migrate: nhiều công ty có Hadoop cluster on-prem và muốn chuyển job lên AWS để tận dụng tính đàn hồi. EMR là lựa chọn tự nhiên cho việc này.
- Cluster có thể gồm hàng trăm EC2; xong việc thì tắt cluster để tiết kiệm chi phí.
- Hệ sinh thái big data: Apache Spark, HBase, Presto, Flink, Hive...
- Hadoop cluster thường khó tạo và cấu hình; EMR lo toàn bộ provisioning và cấu hình EC2, bạn chỉ khai báo nhu cầu.
- Có auto scaling qua CloudWatch.
- Use case kinh điển: xử lý dữ liệu, machine learning, web indexing, big data, tức mọi thứ cần xử lý ở quy mô lớn.

**➕ Bổ sung**
**Mẹo thi:** Thấy Hadoop, Spark, Hive, HBase, Presto → nghĩ tới EMR.

**Hiểu sâu hơn:** Hadoop chia dữ liệu lớn ra nhiều máy, mỗi máy xử lý một phần rồi gộp kết quả. EMR dựng cluster đó từ EC2 trong vài phút và tắt khi xong, nên bạn chỉ trả tiền cho thời gian chạy. Trên cluster có thể cài Spark (nhanh vì xử lý trong memory), Hive (SQL trên Hadoop), Presto/Trino, HBase, Flink.

**Ví dụ:** Công ty có job Spark chạy hằng đêm 4 tiếng trên cluster on-prem 100 máy chạy 24/7. Chuyển sang EMR: tạo cluster 100 node lúc 0h, chạy xong thì terminate, đọc/ghi S3.
```bash
aws emr create-cluster --name nightly --release-label emr-7.0.0 \
  --applications Name=Spark --instance-type m5.xlarge --instance-count 10 \
  --use-default-roles --auto-terminate
```

**Tình huống thi:** Đang chạy Hadoop/Spark on-prem, muốn lên AWS với ít thay đổi nhất. Đáp án: EMR. Glue là serverless Spark nhưng khác cách quản lý job. Athena không chạy Spark/Hadoop job tuỳ ý.

**Bẫy:** Cần dịch vụ serverless hoàn toàn thì ưu tiên Glue/Athena. EMR có cluster để quản lý (hoặc dùng EMR Serverless nếu cần).

---

### Slide 539 · EMR – Integrations
![Slide 539](images/slide-0539.png)

**🎙️ Theo bài giảng**
- EMR chạy trong một VPC và trong **một AZ**.
- Các EC2 có EBS volume chạy **HDFS** (Hadoop Distributed File System): đây là lưu trữ **tạm thời**, hiệu năng cao, hợp cho tính toán.
- Muốn giữ dữ liệu lâu dài thì dùng **EMRFS**, tích hợp native với S3. S3 bền hơn vì multi-AZ; có thể bật server-side encryption.
- Chạy một AZ cho mạng tốt hơn và chi phí thấp hơn, nhưng mất AZ là mất dữ liệu trên cluster.
- Có module cho Hive đọc trực tiếp từ bảng DynamoDB, nên muốn phân tích cả bảng DynamoDB thì dùng Hive trên EMR.

**➕ Bổ sung**
**Mẹo thi:** Cluster dùng xong là tắt (transient) thì dữ liệu phải để trên S3, không để trên HDFS.

**Hiểu sâu hơn:** EMR có hai loại lưu trữ. **HDFS** nằm trên đĩa của chính các node: nhanh nhưng mất khi cluster tắt. **EMRFS** cho Spark/Hive đọc ghi S3 như thể là hệ tệp: bền, rẻ, tách tính toán khỏi lưu trữ. Mẫu kiến trúc hiện đại: dữ liệu ở S3, cluster chỉ tính toán và tắt khi xong.

**Ví dụ:**
```
S3 (dữ liệu thô) -> EMR (Spark, HDFS làm scratch) -> S3 (kết quả) -> Athena
```
Đọc `s3://bucket/data/` trong Spark: `spark.read.parquet("s3://bucket/data/")`.

**Tình huống thi:** Cluster EMR transient chạy 2 giờ mỗi đêm, yêu cầu dữ liệu không mất khi cluster bị huỷ. Đáp án: lưu input/output trên S3 qua EMRFS. HDFS sai vì mất khi terminate.

**So sánh:**
| | HDFS | EMRFS (S3) |
|---|---|---|
| Bền | Không (tạm) | Có, multi-AZ |
| Tốc độ | Cao (cục bộ) | Thấp hơn |
| Dùng cho | Dữ liệu trung gian | Dữ liệu vào/ra, lưu lâu |

---

### Slide 540 · Amazon EMR – Node types & purchasing
![Slide 540](images/slide-0540.png)

**🎙️ Theo bài giảng**
Phần tối ưu chi phí EMR, cần hiểu kỹ.
- **Master node**: quản lý cluster, điều phối, theo dõi sức khoẻ các node khác; phải chạy liên tục.
- **Core node**: chạy task và lưu dữ liệu; chạy liên tục.
- **Task node** (tuỳ chọn): chỉ chạy task, thường dùng **Spot**.

Cách mua:
- **On-demand**: ổn định, dự đoán được, không bị thu hồi.
- **Reserved** (tối thiểu 1 năm): tiết kiệm nhiều; EMR tự dùng reserved instance nếu có. Ứng viên tốt là master và core vì chạy lâu.
- **Spot**: rẻ nhưng có thể bị thu hồi, kém tin cậy; hợp với task node.

Triển khai: cluster chạy dài hạn (hợp với reserved) hoặc cluster **transient** làm xong việc rồi huỷ.

**➕ Bổ sung**
**Mẹo thi:** Tiết kiệm chi phí: master/core on-demand hoặc reserved, task node dùng Spot (vì không giữ dữ liệu).

**Hiểu sâu hơn:** Ba loại node khác nhau về việc có giữ dữ liệu không. Master điều phối. Core vừa chạy task vừa lưu HDFS: mất core là mất dữ liệu HDFS nên không dùng Spot cho core nếu không có phương án dự phòng. Task node chỉ tính toán, mất thì job chạy lại phần đó, nên hợp với Spot.

**Ví dụ:** Cluster nightly: 1 master On-demand, 4 core Reserved (vì chạy lâu), 20 task Spot. Tiết kiệm đáng kể mà rủi ro mất dữ liệu thấp vì kết quả ghi vào S3.

**Tình huống thi:** Job EMR chạy 6 giờ/ngày, cần giảm chi phí, chấp nhận job chạy chậm hơn khi mất instance. Đáp án: thêm task node dùng Spot. Dùng Spot cho master sai vì mất master là mất cluster. Reserved cho cluster transient chỉ chạy ít giờ thì không hiệu quả.

**Bảng nhớ:**
| Node | Giữ dữ liệu | Cách mua đề xuất |
|---|---|---|
| Master | Không | On-demand/Reserved |
| Core | Có (HDFS) | On-demand/Reserved |
| Task | Không | Spot |

---

### Slide 541 · Amazon EMR – Instance Configuration
![Slide 541](images/slide-0541.png)

**🎙️ Theo bài giảng**
- **Uniform instance groups**: mỗi node group chọn một loại instance và một cách mua. Ví dụ: master on-demand hoặc spot, 2 core on-demand hoặc spot, task chọn loại như c4.xlarge, d2.2xlarge.
- **Instance fleet**: chọn target capacity và trộn nhiều loại instance cùng cách mua. Ví dụ: master on-demand; core gồm nhiều loại instance, 6 on-demand và 10 spot; task tương tự. Có thể coi là spot fleet cho EMR.
- Theo thầy, uniform instance groups có auto scaling, instance fleet thì chưa (tại thời điểm quay). Chọn trước loại instance (trái) so với chỉ khai báo hỗn hợp on-demand/spot với nhiều loại instance để EMR tự dựng cluster (phải).
- Thầy cho rằng đề thi không đi sâu mức này, nhưng solution architect nên biết có hai lựa chọn.

**➕ Bổ sung**
| | Uniform instance groups | Instance fleet |
|---|---|---|
| Khi dùng | Đơn giản, dễ đoán | Cần linh hoạt, dễ kiếm Spot |

**Hiểu sâu hơn:** Uniform instance group: mỗi nhóm một loại máy, đơn giản. Instance fleet: bạn khai nhiều loại máy và target capacity; EMR chọn loại nào còn Spot sẵn. Giá trị lớn nhất là tăng xác suất lấy được Spot vì nhiều "pool" capacity hơn và có thể chọn nhiều AZ/subnet.

**Ví dụ:** Fleet task: `m5.xlarge`, `m5a.xlarge`, `m4.xlarge`, `c5.xlarge`, target 40 vCPU, Spot. Khi `m5.xlarge` hết Spot, EMR dùng loại khác.

**Tình huống thi:** Cluster dùng Spot hay bị thiếu capacity ở một loại instance. Đáp án: instance fleet với nhiều loại instance. Uniform group một loại máy sẽ bị gián đoạn cùng lúc.

**Lưu ý:** Số liệu chi tiết (giới hạn số loại, hỗ trợ auto scaling) thay đổi theo thời gian. Đề thi thường chỉ cần ý "đa dạng hoá loại instance cho Spot".

---

## Bài 115 – AWS Glue

### Slide 542 · AWS Glue
![Slide 542](images/slide-0542.png)

**🎙️ Theo bài giảng**
- Glue là dịch vụ **ETL** (extract, transform, load) managed, fully serverless, dùng để chuẩn bị và biến đổi dữ liệu trước khi phân tích.
- Cách chạy: Glue ETL lấy (extract) dữ liệu từ S3 bucket hoặc RDS, biến đổi (transform) trong Glue ETL, rồi nạp (load) vào đích, ví dụ Redshift data warehouse.

**➕ Bổ sung**
**Mẹo thi:** Chuyển CSV/JSON trong S3 sang **Parquet** cho Athena → Glue ETL job.

**Hiểu sâu hơn:** ETL là ba bước: lấy dữ liệu (Extract), biến đổi (Transform: làm sạch, đổi định dạng, join), ghi vào đích (Load). Glue ETL chạy Apache Spark phía sau nhưng không có server để quản lý, bạn trả theo DPU-giờ. Đây là "Spark không cần cluster".

**Ví dụ:** Mỗi đêm file CSV của 50 chi nhánh rơi vào S3. Job Glue đọc CSV, bỏ dòng lỗi, chuyển sang Parquet có partition theo ngày, ghi vào bucket `curated`. Athena truy vấn bucket đó rất nhanh và rẻ.
```
S3 raw (CSV) -> Glue ETL (Spark) -> S3 curated (Parquet, partition) -> Athena
```

**Tình huống thi:** Cần ETL định kỳ, không muốn quản lý cluster. Đáp án: Glue. EMR đúng chức năng nhưng phải quản lý cluster. Lambda bị giới hạn thời gian 15 phút và bộ nhớ nên không hợp dữ liệu lớn.

**Bẫy:** Glue ETL là batch/micro-batch. Streaming thật sự có độ trễ thấp hơn thì dùng Flink. Glue còn có job streaming đọc KDS/MSK.

---

### Slide 543 · Glue Data Catalog
![Slide 543](images/slide-0543.png)

**🎙️ Theo bài giảng**
- **Glue Data Catalog** là catalog metadata của dữ liệu, từ nhiều nguồn.
- **Glue Crawler** khám phá nguồn như S3, RDS, DynamoDB hoặc kết nối JDBC bất kỳ; khi phát hiện thông tin nó ghi metadata vào Data Catalog, tạo ra database gồm các bảng. Bảng Apache Iceberg trên S3 cũng được đăng ký vào Catalog.
- Sau đó Glue Jobs dùng để transform và load dữ liệu (ETL).
- Catalog tích hợp với Athena, Redshift Spectrum, EMR để các công cụ này truy vấn dữ liệu tại chỗ.
- Chỉ cần biết ở mức tổng quan.

**➕ Bổ sung**
**Mẹo thi:** Cần một nơi lưu schema chung cho Athena, EMR, Redshift Spectrum → Glue Data Catalog.

**Hiểu sâu hơn:** Data Catalog chỉ lưu **metadata** (tên bảng, cột, kiểu, vị trí S3, partition), không lưu dữ liệu. Nó giống mục lục thư viện. Nhờ đó Athena, EMR, Redshift Spectrum cùng đọc một định nghĩa bảng, không phải khai báo lại. Crawler quét dữ liệu, đoán schema và cập nhật catalog (bao gồm partition mới).

**Ví dụ:** Crawler chạy mỗi đêm trên `s3://lake/sales/`, tạo bảng `sales` với partition `year/month`. Sáng hôm sau analyst chạy `SELECT ... FROM sales` trong Athena ngay.
```
S3 -> Glue Crawler -> Data Catalog <- Athena / EMR / Redshift Spectrum
```

**Tình huống thi:** Có Hive metastore on-prem, muốn dùng cùng metadata cho EMR và Athena trên AWS. Đáp án: Glue Data Catalog (tương thích Hive metastore). Tạo metastore riêng cho từng dịch vụ gây lệch schema.

**Bẫy:** Catalog không cung cấp quyền ở mức hàng/cột. Cần phân quyền thì thêm Lake Formation.

---

## Bài 116 – Lake Formation

### Slide 544 · AWS Lake Formation
![Slide 544](images/slide-0544.png)

**🎙️ Theo bài giảng**
- **Data lake** là nơi tập trung toàn bộ dữ liệu để phân tích.
- Lake Formation là dịch vụ managed giúp dựng data lake rất dễ: việc thường mất vài tháng thì nay chỉ vài ngày.
- Giúp khám phá, làm sạch, biến đổi và nạp dữ liệu vào data lake; tự động hoá các bước thủ công phức tạp (thu thập, làm sạch, di chuyển, lập catalog) và khử trùng lặp bằng **ML Transforms**.
- Gộp được dữ liệu có cấu trúc và phi cấu trúc.
- Có **blueprint** dựng sẵn để di chuyển dữ liệu vào data lake: cho S3, RDS, DB quan hệ on-prem, NoSQL...
- Lợi ích thêm: kiểm soát truy cập chi tiết ở mức **hàng và cột** cho các ứng dụng kết nối vào.
- Nó là một lớp nằm trên **AWS Glue**; bạn không làm việc trực tiếp với Glue.

**➕ Bổ sung**

**Hiểu sâu hơn:** Tự dựng data lake trên S3 nghĩa là tự ghép Glue, S3, IAM, bucket policy. Lake Formation gom lại thành một chỗ: bạn đăng ký vị trí S3, định nghĩa bảng trong catalog, rồi cấp quyền bằng lệnh kiểu `GRANT` như SQL. Dịch vụ truy vấn (Athena, Redshift Spectrum, EMR) hỏi Lake Formation xem user được xem gì rồi mới đọc S3.

**Ví dụ:** Cấp cho analyst quyền xem bảng `orders` trừ cột `credit_card`:
```bash
aws lakeformation grant-permissions \
  --principal DataLakePrincipalIdentifier=arn:aws:iam::111122223333:role/Analyst \
  --permissions SELECT \
  --resource '{"TableWithColumns":{"DatabaseName":"sales","Name":"orders","ColumnWildcard":{"ExcludedColumnNames":["credit_card"]}}}'
```

**Tình huống thi:** Cần ingest từ RDS và S3 vào data lake và khử trùng lặp, ít công sức. Đáp án: Lake Formation (blueprint + ML Transforms/FindMatches). Dựng thủ công bằng Glue + IAM tốn công và khó quản lý quyền.

**Bẫy:** Lake Formation không thay S3 hay Glue: nó là lớp quản lý nằm trên chúng.

---

### Slide 545 · AWS Lake Formation
![Slide 545](images/slide-0545.png)

**🎙️ Theo bài giảng**
- Data lake lưu trong S3. Nguồn dữ liệu: S3, RDS, Aurora, DB on-prem (SQL hoặc NoSQL); dùng blueprint để ingest.
- Lake Formation có sẵn source crawler, công cụ ETL và chuẩn bị dữ liệu, công cụ catalog (tất cả đến từ Glue bên dưới), cùng thiết lập bảo mật và kiểm soát truy cập.
- Các dịch vụ dùng được Lake Formation: Athena, Redshift, EMR, và công cụ khác như Apache Spark. Người dùng kết nối vào các dịch vụ đó, các dịch vụ này lại kết nối vào Lake Formation và data lake.

**➕ Bổ sung**

**Hiểu sâu hơn:** Sơ đồ có hai chiều. Chiều "vào": blueprint kéo dữ liệu từ nguồn vào S3, đăng ký catalog. Chiều "ra": Athena, Redshift, EMR hỏi Lake Formation trước khi đọc, nên quyền được kiểm tập trung. Người dùng không cần quyền S3 trực tiếp; Lake Formation cấp thông tin xác thực tạm cho dịch vụ truy vấn.

**Ví dụ:** Bucket `s3://corp-lake` được đăng ký với Lake Formation. Analyst chỉ có quyền Athena và quyền LF `SELECT` trên bảng. Nếu analyst thử đọc thẳng S3 bằng CLI thì bị từ chối.

**Tình huống thi:** Nhiều dịch vụ (Athena, EMR, Redshift Spectrum) truy cập cùng dữ liệu, yêu cầu kiểm soát truy cập thống nhất. Đáp án: Lake Formation. Cấu hình IAM và bucket policy riêng cho từng dịch vụ dễ sai và khó kiểm toán.

**Bẫy:** Nếu bucket vẫn cho phép user đọc bằng IAM/bucket policy thì họ vòng qua Lake Formation. Cần gỡ quyền S3 trực tiếp.

---

### Slide 546 · Lake Formation – Centralized Permissions Example
![Slide 546](images/slide-0546.png)

**🎙️ Theo bài giảng**
- Điểm trọng tâm hay ra thi: **phân quyền tập trung**.
- Tình huống: công ty dùng Athena và QuickSight, người dùng chỉ được xem dữ liệu họ cần; nguồn gồm S3, RDS, Aurora...
- Nếu tự cài bảo mật rải rác (trong Athena, QuickSight, bucket policy S3, user trong RDS/Aurora) thì có nhiều nơi quản lý và rất rối.
- Lake Formation giải quyết bằng một chỗ: dữ liệu ingest vào S3 trung tâm, bạn quản lý toàn bộ access control mức hàng và cột trong Lake Formation; dịch vụ nào (Athena, QuickSight...) kết nối qua Lake Formation cũng chỉ thấy phần được phép.

**➕ Bổ sung**
**Mẹo thi:** "Phân quyền theo cột/hàng trên data lake S3" → Lake Formation, không phải IAM hay bucket policy.

**Hiểu sâu hơn:** Vấn đề kinh điển: quyền bị phân mảnh. Mỗi dịch vụ (Athena, QuickSight, RDS, bucket) một mô hình quyền riêng. Lake Formation đặt **một điểm quyết định** duy nhất. Khi bảng thay đổi cấu trúc (thêm cột), quyền vẫn nhất quán vì định nghĩa nằm ở catalog.

**Ví dụ:**
| User | Quyền trong Lake Formation |
|---|---|
| Sales | Thấy cột `revenue`, chỉ hàng `region = 'APAC'` |
| HR | Thấy cột `salary`, không thấy `revenue` |
| Marketing | Thấy bảng `leads`, ẩn cột `email` |

**Tình huống thi:** Công ty muốn quản lý quyền hàng/cột trên dữ liệu S3 cho nhiều công cụ phân tích với ít công quản trị nhất. Đáp án: Lake Formation. Viết IAM policy riêng cho từng user không làm được mức hàng/cột và khó scale. S3 Access Points chỉ chia theo prefix, không theo cột.

---

## Bài 117 – Lake Formation: Fine-grained & Cross-account Permissions

### Slide 547 · Lake Formation – Data Filters
![Slide 547](images/slide-0547.png)

**🎙️ Theo bài giảng**
- Bài toán: chia sẻ một bảng nhưng mỗi consumer chỉ thấy hàng và cột nó được phép.
- **Column permission**: ẩn hẳn cột, ví dụ tên hoặc số an sinh xã hội (SSN).
- **Row filter**: lọc hàng bằng biểu thức, ví dụ chỉ hiện hàng có cột consent bằng yes.
- **Data filter** = row filter + column filter, cho bảo mật mức **cell**: có ô hiện, có ô ẩn.
- Tài khoản chủ dữ liệu (data owner) định nghĩa các filter này; user, role và account khác sẽ nhận quyền đó.

**➕ Bổ sung**
Ví dụ: bảng bệnh nhân chia sẻ cho đối tác nghiên cứu, ẩn tên và SSN, chỉ cho xem những hàng bệnh nhân đã đồng ý.

**Hiểu sâu hơn:** Ba lớp lọc. Column permission: ẩn cột. Row filter: lọc hàng bằng điều kiện. Data filter (cell-level) là sự kết hợp, nên mỗi consumer thấy một "khung nhìn" khác nhau của cùng một bảng mà không phải copy dữ liệu.

**Ví dụ:** Tạo data filter cho đối tác nghiên cứu:
```
Bảng: patients
Cột cho phép: age, diagnosis, consent
Row filter: consent = 'yes'
```
Đối tác chạy `SELECT * FROM patients` trong Athena và chỉ thấy ba cột, chỉ những hàng đã đồng ý.

**Tình huống thi:** Chia sẻ một bảng cho hai bộ phận, mỗi bên thấy tập hàng khác nhau, không muốn duy trì hai bản copy. Đáp án: Lake Formation data filter. Tạo hai bảng copy gây trùng lặp và lệch dữ liệu. Dùng view trong Athena không thay thế được kiểm soát tập trung.

---

### Slide 548 · Lake Formation – Tag-Based Access Control & Cross-Account Sharing
![Slide 548](images/slide-0548.png)

**🎙️ Theo bài giảng**
- Khi có hàng trăm bảng, nhiều team và account, cấp quyền từng cái không scale. Giải pháp: **LF-tags** (Lake Formation tags) gắn lên dữ liệu trong Data Catalog dù bên dưới là S3 data lake, ví dụ `domain=sales`.
- Cấp quyền cho consumer theo tag: bảng mới mang cùng tag sẽ được chia sẻ tự động.
- Cross-account: chia sẻ qua **AWS RAM**; bên consumer tạo **resource link**, cho phép công cụ truy vấn như Athena vào data catalog, thấy những gì được thấy, rồi tìm dữ liệu ở producer account.
- Athena truy vấn thẳng dữ liệu tại chỗ ở producer account, **không copy**.
- Kiến trúc này gọi là **data mesh**: mỗi team giữ dữ liệu trong account riêng và tự quyết ai được truy vấn.

**➕ Bổ sung**
Các bước trên sơ đồ: (1) gắn LF-tag, (2) grant trên tag, (3) share qua AWS RAM, (4) consumer query qua resource link, (5) đọc dữ liệu tại chỗ.

**Mẹo thi:** Chia sẻ data lake giữa nhiều account mà không copy dữ liệu → Lake Formation + RAM + resource link.

**Hiểu sâu hơn:** **LF-tag** là cặp key/value gắn lên database, bảng, cột. Bạn cấp quyền cho principal theo biểu thức tag (ví dụ `domain=sales`), nên bảng mới gắn tag đúng sẽ tự áp quyền, không phải grant lại từng bảng. Chia sẻ cross-account: producer share qua **AWS RAM**, consumer account tạo **resource link** trỏ tới bảng gốc trong catalog của họ, rồi query bằng Athena.

**Ví dụ:**
```
Producer account (sales)          Consumer account (marketing)
  Catalog: orders [domain=sales]    resource link -> orders
  Grant tag domain=sales --RAM-->   Athena query (đọc S3 tại chỗ, không copy)
```

**Tình huống thi:** 50 account cần truy cập các bảng khác nhau trong data lake, bảng mới xuất hiện liên tục. Đáp án: LF-tag based access control + RAM. Cấp quyền từng bảng (named resource) không scale. Copy dữ liệu sang từng account tốn chi phí và lệch dữ liệu.

**So sánh:**
| | Named resource | Tag-based (LF-TBAC) |
|---|---|---|
| Cấp quyền | Từng bảng/cột | Theo tag |
| Khi có bảng mới | Phải grant lại | Tự áp dụng |
| Phù hợp | Ít bảng | Hàng trăm bảng, nhiều account |

---

## Bài 118 – Redshift

### Slide 549 · Redshift Overview
![Slide 549](images/slide-0549.png)

**🎙️ Theo bài giảng**
- Redshift dựa trên PostgreSQL nhưng **không dùng cho OLTP** (giao dịch trực tuyến; RDS hợp hơn). Nó là **OLAP**: phân tích và data warehouse.
- Điểm bán hàng: hiệu năng tốt hơn các data warehouse khác, scale tới hàng petabyte.
- Dữ liệu lưu theo **cột** (columnar) thay vì theo hàng. Nhờ đó tính tổng hay trung bình một cột chỉ cần đọc các giá trị của cột đó cùng lúc, rất hiệu quả. Đây là lý do hợp OLAP, không hợp OLTP.
- Có engine **MPP** (Massively Parallel Query Execution): chia truy vấn ra nhiều node của cluster để đạt hiệu năng tốt nhất.
- Hai chế độ: **provisioned cluster** (server on-demand bạn cấp trước) hoặc **serverless** (không quản lý hạ tầng).
- Giao diện SQL chuẩn; nối với QuickSight hoặc Tableau để làm dashboard, truy vấn chạy rất nhanh nên dashboard phản hồi tốt.

**➕ Bổ sung**
**Mẹo thi:** Giao dịch nhỏ, nhiều ghi (OLTP) → RDS/Aurora. Phân tích dữ liệu lớn → Redshift.

**Hiểu sâu hơn:** OLTP xử lý nhiều giao dịch nhỏ (đặt hàng, thanh toán), mỗi lần đọc/ghi vài hàng. OLAP xử lý ít truy vấn nhưng quét hàng triệu hàng (doanh thu theo quý). Lưu theo cột giúp truy vấn như `SUM(revenue)` chỉ đọc cột `revenue` và nén tốt. MPP chia truy vấn cho nhiều node chạy song song. Hai kỹ thuật tinh chỉnh hay gặp: **distribution key** (cách rải hàng lên node, ví dụ KEY/ALL/EVEN) và **sort key** (thứ tự lưu để bỏ qua block không cần).

**Ví dụ:** Công ty bán lẻ nạp 5 TB doanh thu 3 năm vào Redshift. Báo cáo "doanh thu theo vùng và tháng" chạy vài giây, trong khi trên RDS PostgreSQL mất hàng chục phút.
```sql
CREATE TABLE sales (
  sale_id BIGINT, store_id INT, sale_date DATE, amount DECIMAL(10,2)
) DISTKEY(store_id) SORTKEY(sale_date);
```

**Tình huống thi:** Ứng dụng đặt hàng với hàng nghìn giao dịch ghi/giây. Đáp án: Aurora/RDS. Redshift sai vì không tối ưu cho ghi từng hàng.

**So sánh:**
| | RDS/Aurora (OLTP) | Redshift (OLAP) |
|---|---|---|
| Lưu | Theo hàng | Theo cột |
| Truy vấn | Nhỏ, nhiều | Lớn, ít |
| Dùng cho | Ứng dụng | Báo cáo, BI |

---

### Slide 550 · Redshift Continued…
![Slide 550](images/slide-0550.png)

**🎙️ Theo bài giảng**
- **Nạp dữ liệu**: từ S3 bằng lệnh `COPY`; Kinesis Data Firehose nạp gần real-time; tích hợp DynamoDB; dùng DMS.
- Cluster có thể rất lớn, hơn 100 node (con số có thể thay đổi), nên scale rất lớn.
- Đa số cluster chỉ **single-AZ**, nhưng một số loại có tuỳ chọn **Multi-AZ** để failover khi một AZ gặp sự cố.
- **Leader node**: lập kế hoạch truy vấn, tổng hợp kết quả. **Compute node**: chạy truy vấn rồi gửi kết quả về leader.
- Là dịch vụ managed nên có backup/restore; chạy trong VPC; truy cập qua IAM; mã hoá bằng KMS; giám sát qua CloudWatch.
- **Enhanced VPC Routing**: `COPY` và `UNLOAD` đi thẳng qua VPC, hiệu năng tốt hơn và chi phí thấp hơn.
- **Provisioned**: hợp với tải ổn định. Node loại **RA3** dùng managed storage, scale storage tách khỏi compute.
- **Serverless**: hợp với tải rời rạc hoặc khó đoán.
- Khác với **Athena**: Athena chỉ chạy truy vấn ad-hoc trên S3, không đủ khả năng truy vấn của Redshift.

**➕ Bổ sung**
| Nhu cầu | Chọn |
|---|---|
| Dùng đều đặn | Redshift provisioned |
| Thất thường, khó đoán | Redshift Serverless |
| Truy vấn ad-hoc trên S3 | Athena |

**Hiểu sâu hơn:** Nạp dữ liệu bằng `COPY` từ S3 nhanh nhất vì mọi compute node nạp song song, nên nên chia dữ liệu thành nhiều file (số file bội số của số slice). `INSERT` từng dòng thì chậm. **Enhanced VPC Routing** buộc traffic `COPY`/`UNLOAD` đi qua VPC của bạn (dùng VPC endpoint, security group), thay vì đi qua internet, nên cần cho yêu cầu bảo mật.

**Ví dụ:**
```sql
COPY sales FROM 's3://lake/curated/sales/'
IAM_ROLE 'arn:aws:iam::111122223333:role/RedshiftCopy'
FORMAT AS PARQUET;
```
Ghi kết quả ra S3: `UNLOAD ('SELECT ...') TO 's3://bucket/out/' IAM_ROLE '...'`.

**Tình huống thi:** Cluster Redshift trong private subnet không có đường ra internet, cần `COPY` từ S3. Đáp án: bật Enhanced VPC Routing + S3 gateway endpoint. NAT gateway cũng chạy được nhưng tốn tiền và đi ra internet. Cho IAM role đúng không đủ nếu thiếu đường mạng.

**Bẫy:** Redshift mặc định single-AZ. Muốn chịu mất AZ: dùng Multi-AZ (RA3) hoặc snapshot sang Region khác để khôi phục.

---

### Slide 551 · Amazon Redshift Serverless
![Slide 551](images/slide-0551.png)

**🎙️ Theo bài giảng**
- Mục tiêu: chạy Redshift mà không phải trả tiền cho cluster bật liên tục.
- **Namespace** (dữ liệu và user) và **workgroup** dùng compute tính bằng **RPU** (Redshift Processing Unit).
- Tự scale từ capacity nền (mặc định **128 RPU**) xuống **0 RPU** khi rảnh.
- Trả tiền theo giây khi truy vấn đang chạy; giới hạn chi phí bằng cách đặt max RPU-hours.
- Tải gián đoạn, khó đoán → Serverless. Tải ổn định 24/7 → provisioned RA3 + reserved nodes.

**➕ Bổ sung**

**Hiểu sâu hơn:** Serverless tách "compute" ra khỏi việc bạn phải đặt cluster. Khi không có truy vấn, compute về 0 RPU và bạn chỉ trả tiền storage. Khi có truy vấn, Redshift tự cấp RPU. Hợp tải theo đợt: báo cáo cuối tháng, môi trường dev/test, ứng dụng mới chưa biết lượng dùng.

**Ví dụ:** Team phân tích chạy báo cáo 3 giờ mỗi ngày làm việc. Provisioned 24/7 trả 24 giờ, Serverless chỉ trả ~3 giờ compute mỗi ngày. Đặt giới hạn để tránh hoá đơn bất ngờ:
```bash
aws redshift-serverless create-usage-limit --resource-arn <workgroup-arn> \
  --usage-type serverless-compute --amount 500 --breach-action log
```
(đơn vị là RPU-giờ, theo chu kỳ bạn chọn).

**Tình huống thi:** Truy vấn thưa thớt, khó đoán, muốn không quản lý cluster. Đáp án: Redshift Serverless. Provisioned + reserved nodes chỉ tiết kiệm khi chạy ổn định 24/7.

**So sánh:**
| | Provisioned RA3 | Serverless |
|---|---|---|
| Tải | Ổn định, liên tục | Gián đoạn, đột biến |
| Tính tiền | Theo node-giờ | Theo RPU-giây |
| Giảm giá | Reserved nodes | Theo mức dùng thực tế |

---

### Slide 552 · Redshift – Snapshots & DR
![Slide 552](images/slide-0552.png)

**🎙️ Theo bài giảng**
Phần kiến trúc, cần biết khi đi thi.
- Snapshot là bản backup theo thời điểm của cluster, lưu nội bộ trong S3. Mỗi lần snapshot đều **incremental** (chỉ lưu phần thay đổi).
- Không khôi phục đè lên cluster cũ: phải **tạo cluster mới** từ snapshot. Cũng có thể khôi phục thành loại cluster mới như Redshift Serverless hoặc RA3. Chụp snapshot rồi restore được xem là một cách migrate.
- **Automated snapshot**: mỗi 8 giờ, hoặc mỗi 5 GB dữ liệu thay đổi, hoặc theo lịch bạn đặt; đặt retention (ví dụ 30 ngày thì hết hạn tự xoá).
- **Manual snapshot**: giữ đến khi bạn xoá; dùng khi cần lưu rất lâu. Cách hoạt động rất giống RDS.
- Điểm riêng của Redshift: có thể cấu hình **tự động copy snapshot** (automated hoặc manual) sang **Region khác**. Dùng cho DR: khi Region đầu gặp thảm hoạ thì restore nhanh ở Region kia.

**➕ Bổ sung**

**Hiểu sâu hơn:** Snapshot incremental nghĩa là lần đầu lưu đầy đủ, các lần sau chỉ lưu khối thay đổi. Khôi phục luôn tạo **cluster mới** (không ghi đè). Tên endpoint của cluster mới sẽ khác, nên ứng dụng phải đổi chuỗi kết nối hoặc dùng CNAME. Sao chép snapshot sang Region khác cho DR: RPO bằng tuổi snapshot gần nhất (vài giờ), RTO bằng thời gian restore.

**Ví dụ:** Bật sao chép snapshot sang Region khác, giữ 7 ngày:
```bash
aws redshift enable-snapshot-copy --cluster-identifier prod-dw \
  --destination-region ap-northeast-1 --retention-period 7
```
Khi us-east-1 sự cố: `aws redshift restore-from-cluster-snapshot` ở Region đích.

**Tình huống thi:** Cần DR cho Redshift sang Region khác với chi phí thấp, chấp nhận RPO vài giờ. Đáp án: cross-region snapshot copy. Chạy cluster thứ hai luôn bật đắt hơn nhiều và Redshift không có cross-region replica như Aurora Global.

**Bẫy:** Manual snapshot không hết hạn tự động, nhớ xoá để khỏi tốn tiền. Automated snapshot bị xoá khi xoá cluster (trừ khi giữ lại bằng manual snapshot).

---

### Slide 553 · Cross-Region Snapshot Copy for a KMS-Encrypted Redshift
![Slide 553](images/slide-0553.png)

**🎙️ Theo bài giảng**
- Tình huống: snapshot ở Region nguồn mã hoá bằng KMS key A, muốn copy sang Region đích dùng KMS key B.
- Cần tạo **snapshot copy grant** (Redshift snapshot copy grant). Grant này cho phép dịch vụ Redshift thực hiện thao tác mã hoá ở Region đích.
- Sau đó copy snapshot từ Region 1 sang Region 2, Redshift sẽ mã hoá bằng key đúng. Điểm mấu chốt: phải tạo snapshot copy grant.

**➕ Bổ sung**
Ví dụ trong slide: us-east-1 (key A) sang eu-west-2 (key B).

**Mẹo thi:** "Copy snapshot Redshift đã mã hoá sang Region khác" → bật cross-region copy + **snapshot copy grant**.

**Hiểu sâu hơn:** Snapshot đã mã hoá chỉ giải mã được bằng đúng KMS key. KMS key là tài nguyên theo Region, nên ở Region đích Redshift cần một key khác và cần được phép dùng key đó. **Snapshot copy grant** chính là giấy phép đó: nó cho Redshift quyền `GenerateDataKey` và `CreateGrant` trên key ở Region đích. Grant được tạo **ở Region đích**.

**Ví dụ:**
```bash
# 1. Ở Region đích (eu-west-2): tạo grant với key B
aws redshift create-snapshot-copy-grant --region eu-west-2 \
  --snapshot-copy-grant-name my-grant --kms-key-id <key-B-arn>

# 2. Ở Region nguồn (us-east-1): bật copy dùng grant
aws redshift enable-snapshot-copy --region us-east-1 \
  --cluster-identifier prod-dw --destination-region eu-west-2 \
  --snapshot-copy-grant-name my-grant
```

**Tình huống thi:** Bật cross-region snapshot copy cho cluster mã hoá bằng KMS nhưng lỗi. Đáp án: tạo snapshot copy grant ở Region đích. Chia sẻ key giữa hai Region không làm được vì KMS key không "xuyên Region" (multi-Region key có nhưng Redshift dùng grant).

---

### Slide 554 · Redshift Spectrum
![Slide 554](images/slide-0554.png)

**🎙️ Theo bài giảng**
- Spectrum truy vấn dữ liệu trong S3 mà không cần nạp vào Redshift trước.
- Bắt buộc phải có một Redshift cluster sẵn để khởi chạy truy vấn; truy vấn sau đó được gửi tới hàng nghìn Spectrum node.
- Cách chạy: cluster có leader node và các compute node; khi truy vấn dữ liệu trên S3, Redshift khởi tạo rất nhiều Spectrum node tính toán trên dataset S3, kết quả gửi về compute node để tổng hợp rồi về leader node.

**➕ Bổ sung**
```sql
SELECT COUNT(*) FROM s3.ext_table GROUP BY ...;
```

So với Athena: Spectrum cần cluster Redshift và join được với bảng trong Redshift. Athena không cần cluster nào.

**Hiểu sâu hơn:** Spectrum thêm sức mạnh tính toán dành riêng để quét S3, nên dữ liệu ít dùng ("lạnh") có thể để ở S3 rẻ, dữ liệu nóng ở Redshift. Bạn tạo **external schema** trỏ tới Glue Data Catalog, rồi truy vấn bảng ngoài và join với bảng Redshift trong cùng một câu SQL.

**Ví dụ:**
```sql
CREATE EXTERNAL SCHEMA spectrum FROM DATA CATALOG
DATABASE 'lake' IAM_ROLE 'arn:aws:iam::111122223333:role/Spectrum';

SELECT c.name, SUM(s.amount)
FROM spectrum.sales_history s            -- trên S3, 5 năm
JOIN customers c ON c.id = s.customer_id -- trong Redshift
GROUP BY c.name;
```

**Tình huống thi:** Có 10 PB dữ liệu cũ trên S3 và 100 TB trong warehouse, cần join mà không nạp 10 PB. Đáp án: Redshift Spectrum. Athena không join trực tiếp với bảng nằm trong Redshift. Nạp hết vào Redshift rất tốn.

**So sánh:**
| | Athena | Spectrum |
|---|---|---|
| Cần cluster Redshift | Không | Có |
| Join bảng Redshift | Không | Có |
| Tính tiền | Theo TB quét | Theo TB quét (cộng cluster) |

---

### Slide 555 · Redshift Workload Management (WLM)
![Slide 555](images/slide-0555.png)

**🎙️ Theo bài giảng**
- WLM giúp quản lý độ ưu tiên truy vấn trong các workload; ví dụ chính: để truy vấn ngắn, chạy nhanh khỏi bị kẹt sau truy vấn dài.
- Định nghĩa nhiều query queue (superuser queue, user-defined queue...) và định tuyến truy vấn vào queue phù hợp lúc chạy.
- Ví dụ trên sơ đồ: ba queue là superuser, short-running, long-running. Admin chạy truy vấn hệ thống vào superuser queue để được ưu tiên. User có truy vấn ngắn thì vào short-running queue. Truy vấn dài thì gửi vào long-running queue để không chặn truy vấn ngắn.
- Hai kiểu: **Automatic WLM** (Redshift quản lý queue và tài nguyên) và **Manual WLM** (bạn quản lý).

**➕ Bổ sung**

**Hiểu sâu hơn:** Không có WLM thì mọi truy vấn xếp chung một hàng: truy vấn báo cáo 20 phút chặn truy vấn dashboard 2 giây. WLM chia tài nguyên (memory, concurrency) thành các queue và định tuyến theo **user group** hoặc **query group**. **Short query acceleration (SQA)** còn cho truy vấn ngắn vượt hàng. **Query monitoring rules** có thể huỷ hoặc chuyển truy vấn vượt ngưỡng (thời gian, số hàng).

**Ví dụ:** Queue `dashboard` (concurrency cao, ít memory) cho BI. Queue `etl` (memory lớn, concurrency thấp) cho job nạp dữ liệu. Rule: truy vấn chạy quá 5 phút trong `dashboard` thì chuyển sang `etl`.

**Tình huống thi:** Dashboard của management chậm vì ETL ban đêm kéo dài sang giờ làm. Đáp án: cấu hình WLM tách queue và ưu tiên. Thêm node cũng giúp nhưng tốn tiền và không giải quyết xung đột ưu tiên.

**Bẫy:** WLM chia tài nguyên **bên trong một cluster**. Muốn thêm capacity khi nhiều user cùng lúc thì dùng Concurrency Scaling.

---

### Slide 556 · Redshift Concurrency Scaling
![Slide 556](images/slide-0556.png)

**🎙️ Theo bài giảng**
- Cho hiệu năng nhanh ổn định với số user và truy vấn gần như không giới hạn, bằng cách thêm capacity khi cần.
- Capacity thêm đó là **Concurrency-Scaling cluster**. Ví dụ: cluster thường phục vụ lượng user bình thường; hôm sau nhiều user hơn thì concurrency scaling cluster tự thêm node.
- Dùng WLM để quyết định truy vấn nào được đẩy sang concurrency scaling cluster.
- Tính tiền theo giây.

**➕ Bổ sung**
**Mẹo thi:** Nhiều người dùng đồng thời làm chậm → Concurrency Scaling. Truy vấn ngắn bị truy vấn dài chặn → WLM.

**Hiểu sâu hơn:** Concurrency Scaling dựng thêm cụm tính toán tạm thời khi hàng đợi dài (nhiều truy vấn đồng thời). Dữ liệu vẫn đọc từ cùng storage nên không phải copy. Nó xử lý truy vấn đọc; bạn dùng WLM để xác định queue nào được phép "tràn" sang cụm phụ. Cluster mỗi ngày có một lượng credit miễn phí; vượt thì tính theo giây.

**Ví dụ:** 9h sáng thứ Hai, 300 analyst mở dashboard cùng lúc. Cluster chính xử lý 50 truy vấn, phần còn lại sang cụm scaling. Sau giờ cao điểm cụm phụ tự tắt, không phải mua node thường trực.

**Tình huống thi:** Số user đồng thời tăng đột biến vào giờ cao điểm, muốn giữ hiệu năng ổn định, không trả tiền node 24/7. Đáp án: Concurrency Scaling. Resize cluster lớn hơn sẽ tốn tiền cả khi rảnh. Chuyển sang Athena làm mất tính năng warehouse.

**Phân biệt:**
| Vấn đề | Giải pháp |
|---|---|
| Truy vấn ngắn bị truy vấn dài chặn | WLM / SQA |
| Quá nhiều truy vấn đồng thời | Concurrency Scaling |
| Dữ liệu cũ nằm ở S3 | Spectrum |

---

## Bài 119 – Amazon DocumentDB

### Slide 557 · DocumentDB
![Slide 557](images/slide-0557.png)

**🎙️ Theo bài giảng**
- Aurora là bản "AWS implementation" của PostgreSQL/MySQL (cùng API, xây trên AWS nên có lợi thế cloud native). **DocumentDB** tương tự nhưng cho **MongoDB**.
- MongoDB là NoSQL, dùng để lưu, truy vấn và đánh chỉ mục dữ liệu JSON.
- Khái niệm triển khai giống Aurora: fully managed, HA, nhân bản qua **3 AZ**.
- Storage tự tăng theo từng bước **10 GB**, như Aurora.
- Scale tới workload hàng triệu request mỗi giây. Là lựa chọn cloud native tốt hơn nếu bạn đang chạy MongoDB trên AWS.

**➕ Bổ sung**
**Mẹo thi:** "Di chuyển MongoDB lên AWS" → DocumentDB.

**Hiểu sâu hơn:** DocumentDB tương thích API MongoDB, nên driver và công cụ MongoDB hiện có chạy được (kiểm tra phiên bản tương thích). Kiến trúc kiểu Aurora: tách compute (instance) và storage (cluster volume 6 bản sao qua 3 AZ). Read replica dùng chung volume nên lag thấp. Dữ liệu là document JSON linh hoạt, không cần schema cố định.

**Ví dụ:** Ứng dụng danh mục sản phẩm lưu mỗi sản phẩm là một JSON với thuộc tính khác nhau (áo có size, laptop có CPU). Đang chạy MongoDB tự cài trên EC2, tốn công backup và failover. Chuyển sang DocumentDB: đổi connection string, bật backup tự động.

**Tình huống thi:** Di chuyển MongoDB lên AWS, ít đổi code, muốn managed. Đáp án: DocumentDB (dùng DMS để chuyển dữ liệu). DynamoDB cần viết lại truy cập dữ liệu. RDS không lưu document tự nhiên.

**So sánh:**
| | DocumentDB | DynamoDB |
|---|---|---|
| API | MongoDB | DynamoDB API |
| Mô hình | Document, query phong phú, index | Key-value/document, truy cập theo key |
| Scale | Instance + read replica | Gần như không giới hạn, serverless |

---

### Slide 558 · DocumentDB – Pricing
![Slide 558](images/slide-0558.png)

**🎙️ Theo bài giảng**
- Trả theo mức dùng, không trả trước. Để hiểu giá cần nắm kiến trúc, giống Aurora: một primary instance và các replica instance, cùng database storage.
- Bốn khoản chi phí:
  1. Instance on-demand: tính theo giây, tối thiểu 10 phút.
  2. Database I/O: các thao tác đọc/ghi lên storage, tính theo mỗi triệu I/O.
  3. Database storage: theo GB/tháng.
  4. Backup storage: backup lưu nội bộ trong S3, tính theo GB/tháng.
- Lưu ý thầy nhấn: DocumentDB đều là provisioned, **không có tier on-demand/serverless** (nhiều người hiểu nhầm); bạn trả cho instance, I/O, storage và backup.

**➕ Bổ sung**

**Hiểu sâu hơn:** Nguyên tắc chi phí giống Aurora: instance (compute), I/O, storage, backup. Bạn có thể giảm chi phí bằng cách dùng instance nhỏ cho dev, tạm dừng (stop) cluster khi không dùng (có giới hạn thời gian), và chọn I/O-optimized nếu chi phí I/O chiếm tỉ trọng lớn. Lưu ý bài giảng là bản cũ: bản mới của AWS đã có **DocumentDB Serverless** và **Elastic Clusters** (sharding), nên đề thi mới có thể nhắc tới.

**Ví dụ:** Cluster 1 primary + 2 replica `db.r6g.large`, 200 GB, I/O vừa phải: chi phí chính là instance (3 máy chạy 24/7) cộng storage. Thêm replica để tăng khả năng đọc cũng làm tăng chi phí instance.

**Tình huống thi:** Hoá đơn DocumentDB tăng vì I/O nhiều. Hướng xử lý: cân nhắc cấu hình I/O-optimized, tối ưu index và truy vấn để giảm I/O. Chỉ thêm replica không giảm I/O ghi.

**Bẫy:** Nhầm "giống Aurora" với "Aurora Serverless". DocumentDB là sản phẩm riêng, không phải Aurora.

---

## Bài 120 – Neptune

### Slide 559 · Amazon Neptune
![Slide 559](images/slide-0559.png)

**🎙️ Theo bài giảng**
- Neptune là **graph database** managed. Ví dụ: mạng xã hội với user, bạn bè, bài đăng, like và các liên kết giữa chúng.
- Kiểu Aurora: hưởng tính năng scale và quản lý của Aurora.
- Truy vấn bằng **Gremlin**, **openCypher** hoặc **SPARQL**.
- Kiểu Aurora nên có 3 AZ, tối đa 15 read replica, storage dùng chung.
- **Neptune Streams**: luồng ghi lại mọi thay đổi trên graph, cho phép replicate tuỳ biến hoặc CDC, ví dụ đẩy dữ liệu sang OpenSearch hoặc S3.
- **Global Database**: một primary và tối đa 5 Region secondary chỉ đọc, độ trễ replicate thường dưới 1 giây; khi có sự cố thì failover sang một trong các Region đó như quy trình DR.
- Muốn đưa dữ liệu vào Neptune thì dùng **DMS** (hỗ trợ Neptune làm **target**, không làm source). Do đó muốn lấy dữ liệu ra khỏi Neptune thì dùng Neptune Streams.

**➕ Bổ sung**
**Mẹo thi:** Từ khoá "graph", "mối quan hệ", "đề xuất bạn bè", "phát hiện gian lận qua liên kết" → Neptune.

**Hiểu sâu hơn:** Graph database lưu dữ liệu dưới dạng **node** (thực thể) và **edge** (quan hệ). Truy vấn "bạn của bạn của tôi thích gì" trong SQL cần nhiều lệnh JOIN rất chậm, trong graph chỉ cần đi theo cạnh. Neptune tối ưu cho truy vấn quan hệ với độ trễ mili giây trên hàng tỷ quan hệ.

**Ví dụ:** Mạng xã hội gợi ý kết bạn. Phát hiện gian lận: nhiều tài khoản dùng chung thẻ và địa chỉ là cụm đáng ngờ.
```
(User A) -[FRIEND]-> (User B) -[LIKES]-> (Page X)
Gremlin: g.V('A').out('FRIEND').out('LIKES').dedup()
```

**Tình huống thi:** Đề xuất sản phẩm dựa trên mối quan hệ nhiều tầng giữa người dùng và sản phẩm. Đáp án: Neptune. DynamoDB không truy vấn quan hệ nhiều tầng hiệu quả. RDS cần JOIN phức tạp chậm khi quan hệ nhiều.

**Bẫy:**
| Ngôn ngữ | Mô hình |
|---|---|
| Gremlin, openCypher | Property graph |
| SPARQL | RDF (knowledge graph) |

DMS chỉ nạp **vào** Neptune. Muốn lấy thay đổi ra thì dùng Neptune Streams.

---

## Bài 121 – Amazon Timestream

### Slide 560 · Amazon Timestream
![Slide 560](images/slide-0560.png)

**🎙️ Theo bài giảng**
- Timestream là database **time series** (chuỗi điểm dữ liệu gắn mốc thời gian) managed, nhanh, scale được, serverless.
- Tự điều chỉnh capacity lên xuống; lưu và phân tích hàng nghìn tỷ sự kiện mỗi ngày.
- Với dữ liệu time series, nó nhanh hơn và rẻ hơn nhiều so với database quan hệ, nên mới có loại database riêng này.
- Tính năng: scheduled query, record nhiều measure, tương thích SQL đầy đủ.
- Tiering: dữ liệu gần đây trong memory, dữ liệu lịch sử trong tầng lưu trữ tối ưu chi phí.
- Có hàm phân tích time series tích hợp, giúp tìm pattern gần real-time.
- Mã hoá khi truyền và khi lưu.
- Use case: ứng dụng IoT, ứng dụng vận hành, phân tích real-time, mọi thứ liên quan time series.

**➕ Bổ sung**
**Mẹo thi:** Dữ liệu có dấu thời gian liên tục (cảm biến, metric) → Timestream.

**Hiểu sâu hơn:** Dữ liệu time series luôn được ghi nối thêm theo thời gian và hiếm khi sửa; truy vấn thường là "trong 1 giờ qua" hoặc "trung bình mỗi 5 phút". Timestream có hai tầng: **memory store** cho dữ liệu mới (ghi và truy vấn nhanh) và **magnetic store** cho dữ liệu cũ (rẻ). Bạn đặt retention cho từng tầng và dữ liệu tự chuyển tầng.

**Ví dụ:** 10.000 xe tải gửi vị trí và nhiệt độ mỗi 5 giây. Giữ 24 giờ trong memory cho giám sát, 1 năm trong magnetic cho phân tích.
```sql
SELECT bin(time, 5m) AS t, truck_id, avg(measure_value::double) AS temp
FROM fleet.telemetry
WHERE time > ago(1h) AND measure_name = 'temperature'
GROUP BY bin(time, 5m), truck_id ORDER BY t;
```

**Tình huống thi:** Lưu hàng tỷ metric cảm biến, truy vấn theo khoảng thời gian, không muốn quản lý server. Đáp án: Timestream. DynamoDB lưu được nhưng thiếu hàm time series và tốn kém khi quét. RDS không scale tốt cho khối lượng này.

**Lưu ý:** Với các ca cần tương thích InfluxDB, AWS có Timestream for InfluxDB.

---

### Slide 561 · Amazon Timestream – Architecture
![Slide 561](images/slide-0561.png)

**🎙️ Theo bài giảng**
- **Nguồn nạp**: AWS IoT; Kinesis Data Streams qua Lambda; Prometheus, Telegraf; Kinesis Data Streams hoặc Amazon MSK qua Managed Service for Apache Flink.
- **Nơi dùng dữ liệu**: dashboard bằng QuickSight; machine learning bằng SageMaker; Grafana; vì có kết nối **JDBC** chuẩn nên ứng dụng nào hỗ trợ JDBC/SQL cũng dùng được.
- Đề thi chỉ cần nhớ Timestream ở mức tổng quan.

**➕ Bổ sung**

**Hiểu sâu hơn:** Timestream không tự thu thập. Bạn cần "đường vào": IoT Core rule ghi trực tiếp, Lambda từ KDS, hoặc Flink. Ở phía ra, vì có SQL và JDBC nên tích hợp BI dễ: Grafana cho giám sát, QuickSight cho báo cáo, SageMaker cho dự đoán.

**Ví dụ:**
```
Sensors -> IoT Core (rule) -> Timestream -> Grafana (dashboard vận hành)
                                         -> QuickSight (báo cáo)
KDS -> Lambda -> Timestream
```

**Tình huống thi:** Thiết bị IoT cần lưu số đo và hiển thị trên Grafana gần real-time. Đáp án: IoT Core -> Timestream -> Grafana. Lưu vào S3 + Athena có độ trễ cao hơn cho dashboard vận hành.

---

## Bài 122 – Amazon Athena

### Slide 562 · Amazon Athena
![Slide 562](images/slide-0562.png)

**🎙️ Theo bài giảng**
- Athena là dịch vụ truy vấn **serverless** để phân tích dữ liệu trong S3 bằng SQL chuẩn. Phía sau là engine **Presto**.
- Dữ liệu được nạp vào S3, rồi Athena truy vấn tại chỗ mà không di chuyển dữ liệu.
- Hỗ trợ CSV, JSON, ORC, Avro, Parquet, và có thể nhiều định dạng khác.
- Giá đơn giản: một mức cố định cho mỗi TB dữ liệu được quét. Không cần provision database.
- Hay đi kèm **QuickSight** để làm báo cáo và dashboard.
- Use case: truy vấn ad-hoc, BI, phân tích, báo cáo; phân tích log của dịch vụ AWS như VPC Flow Logs, log load balancer, CloudTrail trails.
- Exam tip: phân tích dữ liệu S3 bằng SQL serverless → Athena.

**➕ Bổ sung**

**Hiểu sâu hơn:** Athena không có dữ liệu riêng. Nó đọc file ở S3 dựa trên định nghĩa bảng trong Glue Data Catalog. Bạn trả tiền theo lượng dữ liệu **quét**, nên cách lưu file quyết định chi phí. Kết quả mỗi truy vấn ghi vào một S3 bucket kết quả. **Workgroup** để tách người dùng, đặt giới hạn lượng quét và theo dõi chi phí.

**Ví dụ:** Truy vấn log ALB lưu ở S3 để tìm lỗi 5xx:
```sql
SELECT elb_status_code, count(*) c
FROM alb_logs
WHERE day = '2026/12/24' AND elb_status_code >= 500
GROUP BY elb_status_code;
```

**Tình huống thi:** Điều tra sự cố bằng cách truy vấn CloudTrail và VPC Flow Logs trong S3, thỉnh thoảng mới dùng, không muốn dựng hạ tầng. Đáp án: Athena. Redshift/EMR cần cluster và chỉ đáng khi dùng thường xuyên.

**Bẫy:** Athena không hợp truy vấn giao dịch độ trễ thấp (không phải database OLTP). Nó cũng bị giới hạn bởi thời gian chạy của mỗi truy vấn.

---

### Slide 563 · Amazon Athena – Performance Improvement
![Slide 563](images/slide-0563.png)

**🎙️ Theo bài giảng**
Đề thi hay hỏi cách cải thiện hiệu năng Athena. Vì trả tiền theo lượng quét, cần quét ít dữ liệu hơn:
- **Dùng định dạng cột** (chỉ quét cột cần): khuyến nghị Parquet hoặc ORC, cải thiện hiệu năng rất lớn. Dùng dịch vụ như **Glue** (ETL job) để chuyển, ví dụ CSV sang Parquet.
- **Nén dữ liệu** để lấy ít hơn: bzip2, gzip, lz4, snappy, zlib, zstd...
- **Partition** dataset: trong S3 tổ chức đường dẫn bằng dấu `/`, mỗi cấp là một cột và giá trị. Khi truy vấn lọc theo cột đó thì biết chính xác thư mục cần quét.
  - Ví dụ dữ liệu chuyến bay Parquet: `s3://athena-examples/flight/parquet/year=1991/month=1/day=1/`. Lọc theo năm, tháng, ngày thì chỉ lấy một phần nhỏ dữ liệu.
- **Dùng file lớn** (từ 128 MB trở lên) để giảm overhead. Nhiều file nhỏ làm Athena kém hiệu quả vì file lớn dễ quét và lấy hơn.

**➕ Bổ sung**
**Mẹo thi:** "Giảm chi phí Athena" → Parquet/ORC + partition + nén.

**Hiểu sâu hơn:** Bốn đòn bẩy đều giảm lượng dữ liệu bị quét. Parquet/ORC lưu theo cột nên chỉ đọc cột cần. Nén làm file nhỏ đi. Partition cho phép bỏ cả thư mục. File lớn tránh overhead mở nhiều file nhỏ. Khi partition nhiều và tăng liên tục, dùng **partition projection** hoặc `MSCK REPAIR TABLE` để Athena biết partition mới.

**Ví dụ:** Dùng CTAS để chuyển CSV sang Parquet có partition:
```sql
CREATE TABLE logs_parquet
WITH (format='PARQUET', parquet_compression='SNAPPY',
      partitioned_by=ARRAY['year','month'],
      external_location='s3://lake/logs_parquet/')
AS SELECT * FROM logs_csv;
```
Bảng CSV 1 TB quét cả TB mỗi lần. Bản Parquet partition theo tháng chỉ quét vài chục GB.

**Tình huống thi:** Hoá đơn Athena cao, truy vấn thường lọc theo ngày. Đáp án: chuyển sang Parquet và partition theo ngày. Thêm Redshift hay tăng RAM không áp dụng được vì Athena serverless và trả theo lượng quét.

**Bẫy:** Partition quá mịn tạo quá nhiều file nhỏ, làm chậm truy vấn.

---

### Slide 564 · Amazon Athena – Federated Query
![Slide 564](images/slide-0564.png)

**🎙️ Theo bài giảng**
- Ngoài S3, Athena truy vấn được dữ liệu ở nơi khác: database quan hệ và phi quan hệ, object, nguồn tuỳ biến, trên AWS hoặc on-premises.
- Cơ chế: **data source connector** là một **Lambda function** chạy truy vấn federated vào dịch vụ khác (CloudWatch Logs, DynamoDB, RDS...). Mỗi data source có một Lambda connector.
- Qua Athena có thể truy vấn ElastiCache, DocumentDB, DynamoDB, Redshift, Aurora, SQL Server, MySQL, HBase trên EMR, hay DB on-prem, cùng S3; join và tính toán thoải mái, nên gọi là federated query.
- Kết quả có thể lưu lại vào S3 để phân tích sau.

**➕ Bổ sung**
**Mẹo thi:** Cần join dữ liệu S3 với RDS/DynamoDB mà không ETL → Athena Federated Query.

**Hiểu sâu hơn:** Connector chạy trong Lambda, nhận phần truy vấn từ Athena, đọc nguồn ngoài, trả kết quả. Có connector dựng sẵn (DynamoDB, RDS/JDBC, CloudWatch Logs, Redshift...) hoặc tự viết bằng Athena Query Federation SDK. Lambda cần mạng tới nguồn (đặt trong VPC nếu nguồn là RDS private).

**Ví dụ:** Join đơn hàng ở S3 với khách hàng ở RDS mà không phải ETL:
```sql
SELECT o.order_id, c.name
FROM s3_lake.orders o
JOIN "lambda:rds_connector".public.customers c ON o.customer_id = c.id;
```

**Tình huống thi:** Cần báo cáo ad-hoc một lần, join dữ liệu ở DynamoDB và S3, không muốn xây pipeline ETL. Đáp án: Athena Federated Query. Glue ETL vào S3 trước rồi mới query tốn công hơn, chỉ đáng khi truy vấn lặp đi lặp lại.

**Bẫy:** Truy vấn federated chậm hơn dữ liệu đã nằm trong S3 (Parquet), và có thể gây tải lên nguồn như RDS production. Dùng thường xuyên thì nên ETL.

---

## Bài 123 – Lakehouse (S3 Tables, Iceberg, Athena)

### Slide 565 · S3 Tables & Apache Iceberg (Lakehouse)
![Slide 565](images/slide-0565.png)

**🎙️ Theo bài giảng**
- **Lakehouse** = data lake + data warehouse: xây data lake trên S3 nhưng cập nhật được từng hàng một cách an toàn như database.
- **Apache Iceberg**: định dạng bảng mở trên S3. Có giao dịch **ACID** (ghi tất cả hoặc không gì, độ bền như database truyền thống), **upsert**, thay đổi schema và **time travel** (truy vấn phiên bản dữ liệu trong quá khứ).
- **S3 Tables**: các table bucket được thiết kế riêng cho bảng Iceberg; AWS tự lo compaction, snapshot và dọn dẹp.
- **Athena** chạy `INSERT`, `UPDATE`, `DELETE`, `MERGE` trên bảng Iceberg. Định nghĩa bảng được đăng ký trong **Glue Data Catalog**.
- Quyền truy cập dùng **Lake Formation** cho phân quyền chi tiết.
- Có Athena nên đặt **QuickSight** lên trên để làm dashboard.
- Chỉ một bản dữ liệu (nằm trong S3 Tables), nhưng nhiều engine truy vấn được nhờ đăng ký trong Glue Data Catalog: Redshift, EMR, Glue ETL.

**➕ Bổ sung**
**Mẹo thi:** Cần sửa/xoá hàng và time travel trên S3 mà không copy sang warehouse → Iceberg / S3 Tables.

**Hiểu sâu hơn:** File Parquet trên S3 là bất biến: muốn sửa một hàng phải viết lại cả file. Iceberg thêm một lớp metadata ghi lại file nào thuộc phiên bản bảng nào, nên cập nhật/xoá từng hàng và đọc lại phiên bản cũ (time travel) đều được, với giao dịch ACID. S3 Tables là table bucket quản lý Iceberg cho bạn, tự bảo trì (compaction).

**Ví dụ:** Đáp ứng yêu cầu xoá dữ liệu cá nhân (GDPR) khỏi data lake:
```sql
DELETE FROM customers WHERE customer_id = 'C-1001';
SELECT * FROM customers FOR TIMESTAMP AS OF (current_timestamp - interval '1' day);
```
```
S3 Tables (Iceberg) -> Glue Data Catalog -> Athena / Redshift / EMR
```

**Tình huống thi:** Data lake cần cập nhật và xoá từng bản ghi, đọc lại dữ liệu cách đây một tuần. Đáp án: Iceberg trên S3 (hoặc S3 Tables) với Athena. Parquet thường không sửa hàng được. Nạp vào Redshift thêm bước và tạo bản copy thứ hai.

**So sánh:**
| | Parquet thường | Iceberg |
|---|---|---|
| UPDATE/DELETE | Viết lại cả file | Có, ACID |
| Time travel | Không | Có |
| Schema evolution | Hạn chế | Có |

---

## Bài 124 – Amazon QuickSight

### Slide 566 · Amazon QuickSight
![Slide 566](images/slide-0566.png)

**🎙️ Theo bài giảng**
- QuickSight là dịch vụ **business intelligence** serverless có ML, dùng để tạo dashboard tương tác nối với nguồn dữ liệu của bạn.
- Nhanh, tự scale, **embed** được vào website, tính tiền theo **session**.
- Use case: phân tích kinh doanh, tạo trực quan hoá, phân tích ad-hoc bằng hình ảnh, lấy insight từ dữ liệu.
- Nối với RDS, Aurora, Athena, Redshift, S3...
- **SPICE**: engine tính toán trong memory (cần nhớ). Chỉ hoạt động khi dữ liệu được **import trực tiếp** vào QuickSight; không dùng khi QuickSight chỉ kết nối tới database khác.
- Bản **Enterprise** có thể đặt **Column-Level Security (CLS)** để ẩn một số cột với user không đủ quyền.

**➕ Bổ sung**
**Mẹo thi:** "Dashboard / BI" → QuickSight.

**Hiểu sâu hơn:** QuickSight là lớp hiển thị nằm trên dữ liệu. SPICE nạp một bản dữ liệu vào bộ nhớ, nên dashboard phản hồi nhanh và không gây tải lên database nguồn. Có hai kiểu: SPICE (import, làm mới theo lịch) hoặc **direct query** (truy vấn trực tiếp nguồn mỗi lần mở, luôn mới nhưng chậm hơn và tải nguồn). Muốn kết nối tới RDS/Redshift trong private subnet thì tạo **VPC connection** cho QuickSight.

**Ví dụ:** Dashboard doanh số cho 500 nhân viên xem: nạp vào SPICE làm mới mỗi giờ, thay vì 500 người cùng đánh vào Redshift.

**Tình huống thi:** Dashboard chậm và gây tải lên database nguồn. Đáp án: dùng SPICE. Thêm read replica giúp một phần nhưng không nhanh bằng bộ nhớ. Hạn chế truy cập user làm mất mục đích BI.

**Bảo mật dữ liệu:**
| Tính năng | Mức | Ghi chú |
|---|---|---|
| Row-level security (RLS) | Hàng | Lọc hàng theo user/group |
| Column-level security (CLS) | Cột | Bản Enterprise |

---

### Slide 567 · QuickSight Integrations
![Slide 567](images/slide-0567.png)

**🎙️ Theo bài giảng**
- Nguồn từ AWS: RDS, Aurora, Redshift, Athena (ad-hoc trên S3), S3 (để import dữ liệu), OpenSearch, Timestream (hiển thị dữ liệu time series).
- Nguồn SaaS bên thứ ba được hỗ trợ (danh sách đầy đủ trên website), ví dụ Salesforce, Jira.
- Database của bên thứ ba như Teradata, hoặc database on-prem dùng giao thức JDBC.
- Import trực tiếp vào QuickSight: file Excel, CSV, JSON, TSV, định dạng log ELF/CLF. Dữ liệu import thì dùng được SPICE, tính toán in-memory rất nhanh.
- Trong đề thi thường gặp QuickSight đi cùng Athena hoặc Redshift, nhưng nguồn nào cũng có thể xuất hiện.

**➕ Bổ sung**

**Hiểu sâu hơn:** Nhớ hai nhóm: nguồn "kết nối" (Athena, Redshift, RDS...) và nguồn "import" (file, S3). SPICE chỉ dùng cho dữ liệu import (hoặc chọn nạp từ nguồn vào SPICE). Nguồn trong private network cần VPC connection hoặc kết nối riêng; QuickSight nằm ngoài VPC của bạn.

**Ví dụ:** Báo cáo tài chính: QuickSight -> Athena -> S3 (Parquet, đã qua Glue). Báo cáo bán hàng: QuickSight -> Redshift. Phân tích nhanh: upload file CSV từ máy.

**Tình huống thi:** Cần dashboard cho dữ liệu log trong S3, không dựng hạ tầng. Đáp án: QuickSight + Athena. QuickSight không đọc object S3 tuỳ ý nếu không có manifest/Athena. Dựng EMR cho việc này là quá mức.

**Bẫy:** QuickSight là dịch vụ theo Region. Kiểm tra quyền truy cập các dịch vụ nguồn (S3, Athena) đã được bật cho QuickSight, nếu không sẽ lỗi "không có quyền".

---

### Slide 568 · QuickSight – Dashboard & Analysis
![Slide 568](images/slide-0568.png)

**🎙️ Theo bài giảng**
- **User** (có ở bản standard) và **group** (chỉ bản enterprise) chỉ tồn tại **trong QuickSight**, không tương đương IAM user. IAM user chỉ dùng cho quản trị. Bạn định nghĩa user/group ngay trong QuickSight.
- **Dashboard** là bản chụp **chỉ đọc** của một analysis để chia sẻ; giữ nguyên cấu hình của analysis (filter, parameter, control, sắp xếp). Analysis đầy đủ hơn.
- Chia sẻ analysis hoặc dashboard với user/group cụ thể; muốn chia sẻ dashboard phải **publish** trước.
- User xem được dashboard thì cũng **thấy dữ liệu bên dưới**.

**➕ Bổ sung**
**Mẹo thi:** Không muốn người xem thấy cột nhạy cảm → dùng CLS, đừng chỉ dựa vào dashboard.

**Hiểu sâu hơn:** Analysis là nơi tác giả thiết kế biểu đồ, có thể sửa. Dashboard là bản đã **publish** để người xem dùng, chỉ đọc. Người dùng QuickSight (user/group) quản lý trong QuickSight, tách khỏi IAM. Một điểm bảo mật quan trọng: ai xem được dashboard thì xem được dữ liệu bên dưới (các biểu đồ), nên phải kiểm soát ai được chia sẻ.

**Ví dụ:** Analyst thiết kế analysis, publish thành dashboard "Sales Q4" và chia sẻ cho group `Sales-Managers`. Group `Sales-Reps` chỉ thấy dashboard của vùng mình nhờ RLS.

**Tình huống thi:** Muốn người xem chỉ đọc, không sửa biểu đồ. Đáp án: publish dashboard và chia sẻ dashboard (không chia sẻ analysis). Chia sẻ analysis cho phép họ chỉnh sửa.

**Bẫy:** Nhầm group của QuickSight với IAM group. Group QuickSight chỉ có hiệu lực trong QuickSight và chỉ có ở bản Enterprise.

---

## Bài 125 – Big Data Architecture

### Slide 569 · Full Data Engineering Pipeline
![Slide 569](images/slide-0569.png)

**🎙️ Theo bài giảng**
Lớp phân tích: dữ liệu trong S3 được đọc theo nhiều hướng.
- **EMR** chạy Hadoop, Spark, Hive: công cụ big data mã nguồn mở, hợp khi migrate từ on-prem.
- **Redshift** và **Redshift Spectrum** cho data warehousing: truy vấn thẳng trên S3 qua Spectrum, hoặc nạp vào warehouse rồi chạy SQL.
- **Athena** (serverless) cho truy vấn thưa, đọc thẳng S3.
- **QuickSight** để trực quan hoá, nối với Redshift hoặc Athena làm lớp truy vấn bên trong.

**➕ Bổ sung**

**Hiểu sâu hơn:** Chọn công cụ phân tích theo ba tiêu chí: (1) kiểu truy vấn (thỉnh thoảng hay liên tục), (2) có cần quản lý hạ tầng không, (3) kỹ năng/ứng dụng sẵn có. S3 là điểm chung nên có thể kết hợp: ví dụ EMR xử lý nặng, ghi kết quả Parquet vào S3, Athena truy vấn, QuickSight hiển thị.

**Ví dụ:**
```
S3 (Parquet) -> Athena (ad-hoc) -> QuickSight
S3 -> Spectrum + Redshift (join warehouse) -> QuickSight
S3 -> EMR (Spark ML job) -> S3
```

**Tình huống thi:** Analyst thỉnh thoảng chạy truy vấn SQL trên dữ liệu S3 và muốn chi phí thấp nhất. Đáp án: Athena. Redshift/EMR tốn tiền cho cluster khi không dùng.

**Bảng chọn nhanh:**
| Nhu cầu | Chọn |
|---|---|
| SQL ad-hoc, thỉnh thoảng | Athena |
| Warehouse, nhiều user, join phức tạp | Redshift |
| Hive/Spark/Hadoop sẵn có | EMR |
| Dashboard | QuickSight |

---

### Slide 570 · Big Data Ingestion Pipeline
![Slide 570](images/slide-0570.png)

**🎙️ Theo bài giảng**
- Thiết bị IoT đẩy dữ liệu real-time vào Kinesis Data Stream.
- **Firehose** nhận và gửi near real-time, khoảng mỗi **1 phút**, vào ingestion bucket S3. Có thể dùng Lambda để biến đổi dữ liệu trước khi vào S3 nếu cần.
- S3 event đi qua SQS queue (tuỳ chọn) hoặc thẳng vào Lambda, thông báo có file mới.
- Lambda có thể kích hoạt Athena truy vấn dữ liệu trong S3 rồi ghi kết quả vào **reporting bucket**.
- Từ reporting bucket có thể tạo dashboard **QuickSight**, hoặc nạp vào Redshift để truy vấn.
- Thầy nhấn mạnh có thể trộn và ghép các công cụ tuỳ loại job và kiến trúc; đi từ lớp real-time tới lớp báo cáo rất dễ trên AWS.

**➕ Bổ sung**
Redshift không phải serverless (theo slide, phiên bản provisioned).

**Mẹo thi:** Đề yêu cầu "serverless toàn bộ" → chọn Athena + QuickSight, loại Redshift provisioned và EMR.

**Hiểu sâu hơn:** Đây là mẫu "event-driven": file mới rơi vào S3 sẽ kích hoạt bước kế tiếp qua S3 Event, và SQS ở giữa giúp đệm và thử lại khi Lambda lỗi. Tách "ingestion bucket" (dữ liệu thô) với "reporting bucket" (kết quả) giúp phân quyền và vòng đời khác nhau. Firehose gom batch nên dữ liệu đến S3 trễ khoảng 1 phút, chứ không tức thời.

**Ví dụ:**
```
IoT -> KDS -> Firehose -> S3 ingest -> S3 Event -> SQS -> Lambda
Lambda -> Athena (query) -> S3 reporting -> QuickSight / Redshift COPY
```
```json
{"source":["aws.s3"],"detail-type":["Object Created"],
 "detail":{"bucket":{"name":["ingest-bucket"]}}}
```
(EventBridge pattern tương đương nếu muốn dùng EventBridge thay S3 Event).

**Tình huống thi:** Kiến trúc yêu cầu "serverless, chi phí thấp, độ trễ vài phút chấp nhận được". Đáp án: Firehose + S3 + Lambda + Athena + QuickSight. Redshift provisioned và EMR không phải serverless nên bị loại.

**Bẫy:** Muốn độ trễ dưới giây thì bỏ Firehose, dùng KDS với Lambda/Flink.

---

### Slide 571 · Comparison of warehousing technologies
![Slide 571](images/slide-0571.png)

**🎙️ Theo bài giảng**
**EMR**
- Dùng khi cần công cụ big data như Hive, Spark và muốn migrate chúng lên AWS.
- Cân nhắc kiến trúc: một cluster chạy lâu nhận nhiều job (có thể bật auto scaling theo số job đang chờ), hay mỗi job một cluster với kích thước riêng.
- Có nhiều cách mua để tiết kiệm: Spot, On-demand, Reserved, tuỳ node; tuỳ bạn chấp nhận mất node hay chạy cluster một năm.
- Truy cập DynamoDB (qua Hive) và S3 (qua EMRFS). Dữ liệu tạm (scratch) trên EBS (HDFS), lưu dài hạn trên S3 qua EMRFS.

**Athena**
- Cho truy vấn và tổng hợp đơn giản; dữ liệu phải nằm trong S3.
- Serverless, SQL đơn giản, có sẵn truy vấn mẫu cho nhiều dịch vụ (ví dụ cost & billing).
- Tích hợp tốt với AWS nên audit được mọi truy vấn qua CloudTrail.

**Redshift**
- Dành cho truy vấn SQL nâng cao, phải provision server.
- Có thể dùng Redshift Spectrum cho truy vấn serverless trên S3.
- Là data warehouse đầy đủ; cần dùng ổn định, liên tục thì mới có lợi tức đầu tư.

**➕ Bổ sung**
| | EMR | Athena | Redshift |
|---|---|---|---|
| Khi dùng | Cần công cụ big data (Hive, Spark) | Truy vấn và tổng hợp đơn giản | SQL phức tạp |
| Hạ tầng | Cluster | Serverless | Phải provision |
| Chi phí | Spot / On-demand / Reserved | Theo lượng quét | Theo node |

**Hiểu sâu hơn:** Hãy hỏi bốn câu: Dữ liệu đã ở S3 chưa? Có cần cluster luôn bật không? Truy vấn đơn giản hay phức tạp (nhiều join, nhiều user đồng thời)? Có sẵn code Hadoop/Spark không? Từ đó: Athena cho truy vấn nhẹ trên S3; Redshift cho warehouse dùng liên tục; EMR khi cần hệ sinh thái Hadoop/Spark hoặc xử lý tuỳ biến.

**Ví dụ chọn:**
| Tình huống | Chọn | Lý do |
|---|---|---|
| Audit CloudTrail một lần/tuần | Athena | Không cần hạ tầng |
| 200 analyst dùng warehouse cả ngày | Redshift | Hiệu năng ổn định, join nhiều |
| Job Spark ML 6 giờ mỗi đêm | EMR (transient, Spot) | Chạy xong tắt |
| Lịch sử 5 năm + warehouse hiện tại | Redshift + Spectrum | Join mà không nạp |

**Tình huống thi:** Cần kiểm toán ai chạy truy vấn nào và chi phí thấp nhất cho truy vấn thỉnh thoảng. Đáp án: Athena (ghi vào CloudTrail). Không cần cluster Redshift cho tải thấp.

**Bẫy:** Mặc định "big data" không có nghĩa là EMR. Nếu không cần Hadoop/Spark tuỳ biến thì Athena/Glue/Redshift thường đơn giản và rẻ hơn.

---

## Ôn nhanh

- Real-time + replay + thứ tự theo key → **Kinesis Data Streams**. Đổ dữ liệu vào S3/Redshift/OpenSearch → **Firehose** (near real-time, không replay).
- Flink đọc từ KDS và MSK, **không đọc Firehose**.
- Kafka có sẵn → **MSK**. Chỉ thêm được partition, không giảm.
- Hadoop/Spark → **EMR**. Task node dùng Spot. Dữ liệu lâu dài để trên S3.
- ETL serverless + catalog → **Glue**. Phân quyền hàng/cột + chia sẻ cross-account → **Lake Formation** (LF-tags, RAM).
- Data warehouse OLAP → **Redshift**. Ad-hoc trên S3 → **Athena**. Spectrum cần cluster.
- Graph → **Neptune**. MongoDB → **DocumentDB**. Time series → **Timestream**.
- Giảm chi phí Athena: Parquet/ORC, partition, nén, file lớn.
- Dashboard → **QuickSight** (SPICE; user/group không thuộc IAM).
