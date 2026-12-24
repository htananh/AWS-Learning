# Chương 9 – Other Services (Các dịch vụ khác)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek. Slide 546–552.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: AWS Tag Editor](#bài-aws-tag-editor) (slide 546–547)
- [Bài: Amazon QuickSight](#bài-amazon-quicksight) (slide 548)
- [Bài: [SAA] AWS Glue](#bài-saa-aws-glue) (slide 549–552)

---

## Bài: AWS Tag Editor

### Slide 546 · Other Services
![Slide 546](images/slide-0546.png)

Slide mở đầu chương (không có lời giảng riêng). Chương gồm Tag Editor, QuickSight và Glue.

### Slide 547 · AWS Tag Editor
![Slide 547](images/slide-0547.png)

**🎙️ Theo bài giảng**
- Công cụ để tìm resource rồi gắn tag, thao tác trên nhiều resource cùng lúc.
- Làm được: thêm, sửa, xóa tag.
- Tìm được resource đã có tag hoặc chưa có tag, trên tất cả AWS Region.
- Bài rất ngắn, nhưng có thể ra 1 câu trong đề thi.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Tag là cặp key-value gắn vào resource (`Environment=prod`, `CostCenter=1234`). Tag dùng để phân loại, tính chi phí (cost allocation tag), điều khiển truy cập (ABAC) và tự động hóa (ví dụ: chỉ backup resource có tag `Backup=true`).
- Vấn đề: công ty có hàng nghìn resource ở nhiều Region, tag thiếu hoặc sai chính tả. Sửa từng resource trong console rất mất công.
- Tag Editor (trong Resource Groups & Tag Editor): chọn Region (có thể chọn tất cả), chọn resource type, lọc theo tag (hoặc "không có tag") → tick nhiều resource → thêm/sửa/xóa tag một lần.
- Tag Editor chỉ **sửa tag đã có**, không **ép** tag phải có.

**Ví dụ**
- Cuối tháng, team FinOps thấy chi phí không phân bổ được vì nhiều EC2/EBS không có tag `CostCenter`. Họ vào Tag Editor, tìm resource không có tag đó ở mọi Region, chọn hàng loạt rồi gắn `CostCenter=marketing`. Sau đó bật tag này làm cost allocation tag trong Billing.

**Tình huống thi**
- Công ty cần tìm tất cả resource thiếu tag `Project` ở mọi Region và gắn tag hàng loạt, ít công sức nhất.
- Đáp án: **Tag Editor**. Sai: viết script Lambda/CLI cho từng Region (tốn công), AWS Config (đánh giá compliance, không gắn tag hàng loạt), Cost Explorer (chỉ phân tích chi phí).

**So sánh**

| Nhu cầu | Dịch vụ |
|---|---|
| Tìm và sửa tag hàng loạt | Tag Editor |
| Chuẩn hóa key/value tag trong cả Organization | Tag Policies (AWS Organizations) |
| Phát hiện resource thiếu tag | AWS Config rule `required-tags` |
| Chặn tạo resource nếu không có tag | SCP/IAM policy với condition `aws:RequestTag` hoặc `aws:TagKeys` |

---

## Bài: Amazon QuickSight

### Slide 548 · Amazon QuickSight
![Slide 548](images/slide-0548.png)

**🎙️ Theo bài giảng**
- Dịch vụ BI (business intelligence) serverless, có ML hỗ trợ, dùng để tạo dashboard tương tác. Cần nhớ: tạo dashboard trên dữ liệu của bạn, vẽ biểu đồ để người dùng nghiệp vụ xem insight.
- Nhanh, tự động scale, có thể embed, tính tiền theo session nên không phải provision server.
- Use case: phân tích kinh doanh, tạo visualization, phân tích ad-hoc, rút insight từ dữ liệu.
- Tích hợp: chạy trên RDS, Aurora, Athena, Redshift, S3 và nhiều nguồn khác.
- Ghi nhớ: QuickSight là công cụ BI mặc định trên AWS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- QuickSight giải quyết bài toán: người làm kinh doanh muốn xem biểu đồ mà không viết SQL hay dựng server BI. Bạn kết nối data source, tạo dataset, rồi kéo thả thành biểu đồ (analysis) và publish thành dashboard để chia sẻ.
- Dữ liệu có thể truy vấn trực tiếp (direct query) hoặc nạp vào **SPICE**, engine tính toán in-memory của QuickSight. SPICE cho truy vấn nhanh và đỡ tải lên nguồn, nhưng có dung lượng và cần refresh theo lịch.
- Có Enterprise edition với tính năng như row-level security (mỗi người chỉ thấy dòng dữ liệu của mình) và embed dashboard vào ứng dụng.

**Ví dụ**
- Dữ liệu log bán hàng nằm trong S3. Dùng Glue Crawler tạo bảng, Athena truy vấn, QuickSight đọc từ Athena và hiển thị dashboard doanh thu theo vùng. Quản lý chỉ mở URL dashboard, không cần quyền vào S3.

**Tình huống thi**
- Công ty cần dashboard tương tác cho dữ liệu trong Athena/Redshift, người dùng không biết SQL, không muốn quản lý server.
- Đáp án: **QuickSight**. Sai: CloudWatch Dashboards (cho metric vận hành, không phải BI trên dữ liệu kinh doanh), Grafana tự dựng trên EC2 (phải quản lý server), Athena một mình (chỉ truy vấn, không dashboard).

**So sánh**

| Cần | Chọn |
|---|---|
| BI dashboard trên dữ liệu kinh doanh | QuickSight |
| Dashboard metric/log vận hành | CloudWatch Dashboards |
| Truy vấn SQL ad-hoc trên S3 | Athena |

---

## Bài: [SAA] AWS Glue

### Slide 549 · AWS Glue
![Slide 549](images/slide-0549.png)

**🎙️ Theo bài giảng**
- Glue là dịch vụ ETL (extract, transform, load) được quản lý, serverless, dùng để chuẩn bị và biến đổi dữ liệu cho phân tích.
- Chỉ cần viết code và chạy ETL job.
- Ví dụ trên slide: lấy dữ liệu từ S3 hoặc RDS (extract), transform nếu cần (lọc, thêm cột...), rồi load vào Redshift data warehouse. Tất cả diễn ra trong Glue ETL.

**➕ Bổ sung**

**Hiểu sâu hơn**
- ETL = Extract (lấy dữ liệu từ nguồn), Transform (làm sạch, lọc, đổi định dạng, join), Load (ghi vào đích). Nếu tự làm, bạn phải dựng cluster Spark và vá lỗi. Glue chạy job Spark (hoặc Python shell) serverless: AWS cấp tài nguyên khi job chạy, bạn trả tiền theo thời gian chạy (tính theo DPU).
- Bạn chỉ cần cung cấp script (PySpark/Scala, hoặc tạo bằng Glue Studio) và quyền IAM cho job.

**Ví dụ**
- Mỗi đêm, job Glue đọc bảng đơn hàng từ RDS qua JDBC, bỏ dòng lỗi, tính cột `total`, rồi ghi vào Redshift để làm báo cáo. Lịch chạy đặt bằng Glue trigger hoặc EventBridge.

**Tình huống thi**
- Cần chuyển đổi dữ liệu từ S3 và RDS vào Redshift, không muốn quản lý hạ tầng.
- Đáp án: **Glue ETL**. Sai: EMR (phải quản lý cluster, dùng khi cần kiểm soát Hadoop/Spark), Lambda (giới hạn 15 phút và bộ nhớ, không hợp dữ liệu lớn), Kinesis Data Firehose (chuyển dữ liệu streaming, chỉ transform nhẹ).

### Slide 550 · AWS Glue – Convert data into Parquet format
![Slide 550](images/slide-0550.png)

**🎙️ Theo bài giảng**
- Ví dụ hay ra thi: chuyển CSV sang Parquet. Parquet là định dạng columnar nên Athena phân tích hiệu quả hơn nhiều.
- Luồng: file CSV vào S3 bucket đầu vào → Glue ETL import và chuyển sang Parquet → ghi ra S3 bucket đầu ra → Athena phân tích.
- Tự động hóa: mỗi lần có file mới (S3 PUT), event notification gửi tới Lambda, Lambda kích hoạt Glue ETL job. Có thể thay Lambda bằng EventBridge.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CSV là định dạng hàng (row-based): Athena muốn đọc 1 cột vẫn phải quét cả file. Parquet là columnar và nén tốt, nên Athena chỉ đọc đúng cột cần, quét ít dữ liệu hơn. Athena tính tiền theo lượng dữ liệu quét, nên rẻ hơn và nhanh hơn.
- Luồng tự động: S3 PUT → event → Lambda (hoặc EventBridge rule) → `StartJobRun` của Glue → Parquet ghi ra bucket đầu ra.

**Ví dụ**
- Lambda gọi Glue khi có file mới (boto3):
```python
import boto3
glue = boto3.client("glue")
def handler(event, ctx):
    key = event["Records"][0]["s3"]["object"]["key"]
    glue.start_job_run(JobName="csv-to-parquet",
                       Arguments={"--input_key": key})
```
- Cách EventBridge: rule bắt sự kiện `Object Created` của S3 (cần bật EventBridge notification trên bucket) và target là Glue workflow hoặc Lambda.

**Tình huống thi**
- Athena chạy chậm và tốn tiền trên CSV rất lớn. Cách giảm chi phí và thời gian?
- Đáp án: dùng Glue ETL chuyển sang **Parquet** (có thể kèm partition). Sai: tăng kích thước Athena (Athena serverless, không có tùy chọn này), copy dữ liệu sang RDS (không phù hợp quy mô).

### Slide 551 · Glue Data Catalog: catalog of datasets
![Slide 551](images/slide-0551.png)

**🎙️ Theo bài giảng**
- Data Catalog dùng để lập catalog cho các dataset.
- Glue Data Crawler kết nối tới nguồn dữ liệu (S3, RDS, DynamoDB, hoặc DB tương thích JDBC, ví dụ on-premises), quét rồi ghi metadata (database, table, column, data type) vào Data Catalog.
- Glue Job (ETL) dùng catalog này để chạy ETL.
- Athena dùng Glue Data Catalog để khám phá dữ liệu và schema; Redshift Spectrum và EMR cũng vậy. Catalog là thành phần trung tâm của nhiều dịch vụ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Data Catalog chỉ lưu **metadata** (nơi dữ liệu nằm, schema, partition), không chứa dữ liệu. Nó giống mục lục của thư viện: sách vẫn nằm trên kệ (S3), mục lục cho biết tìm ở đâu và cột nào kiểu gì.
- Crawler chạy theo lịch hoặc theo yêu cầu, tự đoán schema, và cập nhật khi dữ liệu đổi (ví dụ thêm partition mới).
- Nhờ catalog dùng chung (Hive metastore tương thích), Athena, Redshift Spectrum, EMR và Glue ETL cùng nhìn một bảng, không phải khai báo lại.

**Ví dụ**
- Log nằm ở `s3://logs/year=2026/month=12/`. Crawler quét và tạo bảng `logs` có partition `year`, `month`. Sau đó chạy ngay trong Athena: `SELECT count(*) FROM logs WHERE year='2026'`.

**Tình huống thi**
- Nhiều dịch vụ phân tích (Athena, EMR, Redshift Spectrum) cần cùng một schema cho dữ liệu trong S3, tự động phát hiện schema.
- Đáp án: **Glue Crawler + Glue Data Catalog**. Sai: tự tạo bảng trong từng dịch vụ (trùng lặp, dễ lệch), lưu schema trong DynamoDB (không phải metastore chuẩn).

### Slide 552 · Glue – things to know at a high-level
![Slide 552](images/slide-0552.png)

**🎙️ Theo bài giảng**
- **Glue Job Bookmarks**: tránh xử lý lại toàn bộ dữ liệu cũ khi chạy ETL job mới. Quan trọng, có thể ra thi.
- **Glue DataBrew**: làm sạch và chuẩn hóa dữ liệu bằng các phép biến đổi dựng sẵn.
- **Glue Studio**: giao diện GUI để tạo, chạy, theo dõi ETL job.
- **Glue Streaming ETL**: xây trên Apache Spark Structured Streaming; chạy job dạng streaming thay vì batch. Đọc từ Kinesis Data Streams, Kafka hoặc MSK (Kafka được quản lý trên AWS).

**➕ Bổ sung**
- Bẫy thường gặp: "ETL/chuyển đổi định dạng serverless" → Glue; "cần cluster Hadoop/Spark tự quản lý" → EMR.
- Glue job có thể chạy theo lịch, theo event (EventBridge) hoặc theo trigger/workflow của Glue.

**Hiểu sâu hơn**
- **Job Bookmarks**: Glue nhớ trạng thái lần chạy trước (file/dòng đã xử lý). Lần sau chỉ xử lý dữ liệu mới. Nếu tắt bookmark, job xử lý lại toàn bộ và có thể tạo dữ liệu trùng ở đích. Bật bằng tham số job `--job-bookmark-option job-bookmark-enable`.
- **DataBrew**: công cụ visual, không cần code, có sẵn hàng trăm phép biến đổi để làm sạch dữ liệu (xóa null, chuẩn hóa định dạng). Hợp với data analyst.
- **Glue Studio**: giao diện kéo thả để dựng và theo dõi job ETL.
- **Streaming ETL**: job chạy liên tục, đọc từ Kinesis Data Streams, Kafka/MSK, ghi ra S3 hoặc nơi khác.

**Ví dụ**
- Mỗi giờ có thêm file mới trong `s3://raw/`. Job chạy hằng giờ với bookmark bật nên chỉ xử lý file mới của giờ đó, tiết kiệm thời gian và tiền.

**Tình huống thi**
- Job Glue chạy hằng ngày xử lý lại toàn bộ dữ liệu cũ, tốn kém. Cách tối ưu?
- Đáp án: bật **Job Bookmarks**. Sai: tăng số DPU (chỉ chạy nhanh hơn, vẫn xử lý lại hết), xóa dữ liệu cũ khỏi S3 (mất dữ liệu).

**So sánh**

| Cần | Chọn |
|---|---|
| Làm sạch dữ liệu không code | Glue DataBrew |
| Dựng job ETL bằng GUI | Glue Studio |
| Chỉ xử lý dữ liệu mới | Job Bookmarks |
| Xử lý luồng Kinesis/Kafka liên tục | Glue Streaming ETL |
