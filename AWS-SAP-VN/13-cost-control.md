# Phần 13 – Cost Control (Kiểm soát chi phí)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 664–686, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 149 – Cost Allocation Tags](#bài-149--cost-allocation-tags) (slide 664–666)
- [Bài 150 – Cost and Usage Report and Cost Categories](#bài-150--cost-and-usage-report-and-cost-categories) (slide 667–668)
- [Bài 151 – AWS Tag Editor](#bài-151--aws-tag-editor) (slide 669)
- [Bài 152 – Trusted Advisor](#bài-152--trusted-advisor) (slide 670)
- [Bài 153 – AWS Service Quotas](#bài-153--aws-service-quotas) (slide 671–672)
- [Bài 154 – EC2 Launch Types & Savings Plan](#bài-154--ec2-launch-types--savings-plan) (slide 673–675)
- [Bài 155 – AWS Budgets & Cost Explorer](#bài-155--aws-budgets--cost-explorer) (slide 676–681)
- [Bài 156 – AWS Cost Anomaly Detection](#bài-156--aws-cost-anomaly-detection) (slide 682–683)
- [Bài 157 – AWS Compute Optimizer](#bài-157--aws-compute-optimizer) (slide 684–685)
- [Bài 158 – EC2 Reserved Instance](#bài-158--ec2-reserved-instance) (slide 686)
- [Ôn nhanh toàn phần](#ôn-nhanh-toàn-phần)

---

## Bài 149 – Cost Allocation Tags

### Slide 664 · Cost Control
![Slide 664](images/slide-0664.png)

**🎙️ Theo bài giảng**
Slide chia phần (divider), không có lời giảng riêng.

---

### Slide 665 · AWS Cost Allocation Tags
![Slide 665](images/slide-0665.png)

**🎙️ Theo bài giảng**
- Tag dùng để biết các tài nguyên nào liên quan với nhau. Cost allocation tag mở rộng ý đó sang phía chi phí: bật lên thì có báo cáo chi phí chi tiết hơn.
- Về bản chất giống tag thường, nhưng khi xem báo cáo billing thì chúng hiện thành **cột bổ sung**, giúp chia nhỏ dữ liệu theo ý muốn.
- Có 2 loại:
  - **AWS-generated tag**: AWS tự gắn vào tài nguyên bạn tạo, tiền tố `aws:` (ví dụ `aws:createdBy`). Không áp cho tài nguyên tạo trước thời điểm kích hoạt.
  - **User tag**: do bạn tự định nghĩa, tiền tố `user:`.
- Cost allocation tag chỉ xuất hiện trong **Billing console**, không hiện ở chỗ khác.
- Dùng Organizations: chỉ **management account** được kích hoạt.
- Tag cần tối đa khoảng **24 giờ** mới xuất hiện trong báo cáo.
- Với vai trò solutions architect, cần có **chiến lược tag** thống nhất giữa các account để nhóm được dữ liệu billing theo tag cần thiết. Thầy nói phần này đơn giản và đủ cho kỳ thi.

**➕ Bổ sung**
- Ví dụ: 3 dự án chung một account, gắn `project=alpha|beta|gamma`, kích hoạt trong Billing, hôm sau nhóm theo tag `project` trong Cost Explorer.
- Mẹo thi: tag chưa **activate** thì không có tác dụng trong báo cáo chi phí và không áp ngược về quá khứ. Việc ép tag thống nhất thường dùng Tag Policy của Organizations hoặc AWS Config.


**Hiểu sâu hơn**
- Hóa đơn AWS mặc định chỉ chia theo service và account. Tag cho bạn thêm một chiều thứ ba: "tiền này thuộc dự án/team/môi trường nào".
- Các bước: (1) gắn tag lên tài nguyên, (2) vào Billing → Cost allocation tags và **Activate**, (3) chờ tối đa ~24 giờ, (4) nhóm theo tag trong Cost Explorer, Budgets hoặc CUR.
- Tag không activate thì vẫn có trên tài nguyên, nhưng không thành cột trong báo cáo chi phí.

**Ví dụ**
```
aws ec2 create-tags --resources i-0abc123 --tags Key=project,Value=alpha Key=env,Value=prod
```
Sau đó activate `project` và `env`, rồi trong Cost Explorer chọn Group by → Tag → `project`.

**Tình huống thi**
Công ty có 1 account, 5 team, CFO muốn biết chi phí mỗi team theo tháng mà không tách account. Đáp án: gắn tag `team`, activate làm cost allocation tag, xem trong Cost Explorer/CUR. Sai: tạo account riêng cho từng team (tốn công, đổi kiến trúc), hoặc chỉ gắn tag mà không activate (báo cáo không có cột).

**Bẫy thường gặp**
| Dễ nhầm | Thực tế |
|---|---|
| Tag có hiệu lực ngay | Cần activate + ~24 giờ, không áp ngược quá khứ |
| Member account tự activate | Với Organizations chỉ management account làm được |
| `aws:` và `user:` giống nhau | `aws:` do AWS tạo, `user:` do bạn tạo; cả hai đều phải activate |
---

### Slide 666 · Split Cost Allocation Data (EKS / ECS)
![Slide 666](images/slide-0666.png)

**🎙️ Theo bài giảng**
- Tình huống: một cluster dùng chung, một hóa đơn EC2, làm sao biết mỗi team dùng bao nhiêu.
- Tính năng chia chi phí xuống từng **pod EKS** hoặc **task ECS** theo **CPU và memory** sử dụng.
- Bật trong **Billing and Cost Management preferences**.
- Bạn khai báo pod nào thuộc team nào. Kết quả hiện trong **CUR** dưới dạng các dòng chi phí cấp container.
- Sau đó nhóm theo tag hoặc cost category để chargeback theo team.
- Đây là tính năng của EKS/ECS đi cùng Cost and Usage Report.

**➕ Bổ sung**
- Ví dụ theo hình: node EC2 100 USD/ngày, team A 50%, B 30%, C 20% → A 50 USD, B 30 USD, C 20 USD.
- Mẹo thi: "cluster dùng chung, cần chi phí từng team" → split cost allocation data + CUR + tag/cost category. Tạo cluster riêng cho mỗi team là đáp án tốn kém hơn.
**Hiểu sâu hơn**
- Vấn đề: EKS/ECS chạy nhiều pod/task của nhiều team trên cùng node EC2. Hóa đơn chỉ thấy "EC2 instance", tag không gắn được xuống từng pod.
- Giải pháp: AWS tính tỷ lệ **CPU và memory** mỗi pod/task dùng so với node, rồi chia chi phí node theo tỷ lệ đó, ghi thành dòng riêng trong CUR.
- Sau đó pod/task mang label hoặc tag của team, nhờ vậy nhóm được trong báo cáo.

**Ví dụ**
```
Node m5.xlarge (100 USD/ngày)
 ├─ pod team-A  (50% tài nguyên) -> 50 USD
 ├─ pod team-B  (30%)            -> 30 USD
 └─ pod team-C  (20%)            -> 20 USD
CUR (split cost allocation) -> Athena -> chargeback
```

**Tình huống thi**
Một cluster EKS dùng chung cho 4 team; tài chính cần chi phí theo team. Đáp án: bật split cost allocation data, đọc từ CUR. Sai: tạo 4 cluster riêng (tăng chi phí control plane và node nhàn rỗi); dùng tag EC2 trên node (một node chứa pod của nhiều team nên không chia được).

**So sánh**
- Cost allocation tag thường: chia theo **tài nguyên AWS**.
- Split cost allocation data: chia theo **container/pod/task** bên trong tài nguyên dùng chung.

---

## Bài 150 – Cost and Usage Report and Cost Categories

### Slide 667 · AWS Cost and Usage Report (CUR 2.0)
![Slide 667](images/slide-0667.png)

**🎙️ Theo bài giảng**
- CUR cho biết **ai chi gì, tới từng resource, từng giờ, từng tag**. Đây là dữ liệu billing chi tiết nhất của AWS: dòng theo giờ hoặc ngày cho từng resource.
- Được tạo trong **AWS Data Exports**: một data export gửi vào **S3** hằng ngày, ví dụ định dạng **Parquet**.
- Vì nằm trong S3 nên đọc bằng **Athena** (SQL), hoặc gắn **QuickSight** để dựng dashboard.
- Báo cáo có cột cho mọi tag đã kích hoạt, cost category, và cả split cost allocation data nếu bạn đã cấu hình.
- Tạo ở **management account** thì có dữ liệu của cả organization.

**➕ Bổ sung**
- Ví dụ: hỏi "instance của team data chạy ngoài giờ làm việc tuần trước tốn bao nhiêu" thì CUR + Athena trả lời bằng một câu SQL.
- Cost Explorer: giao diện biểu đồ, dữ liệu tổng hợp có lọc. CUR: file thô từng dòng trong S3, phân tích sâu bằng SQL/BI.
- Mẹo thi: "billing chi tiết nhất, phân tích bằng SQL" → CUR + S3 + Athena.


**Hiểu sâu hơn**
- Cost Explorer trả lời nhanh bằng biểu đồ nhưng dữ liệu đã tổng hợp. CUR giữ **từng dòng line item** (theo resource ID, theo giờ), nên trả lời được câu hỏi rất cụ thể.
- Luồng: Data Exports → ghi file Parquet vào S3 hằng ngày → Athena (SQL) hoặc QuickSight (dashboard). Tạo ở management account để thấy cả organization.

**Ví dụ**
```sql
SELECT line_item_usage_account_id, resource_tags_user_team,
       SUM(line_item_unblended_cost) AS cost
FROM cur_table
WHERE month = '11'
GROUP BY 1, 2
ORDER BY cost DESC;
```
Câu SQL này cho biết chi phí tháng 11 theo account và tag `team`.

**Tình huống thi**
Cần phân tích chi phí theo từng resource ID, từng giờ, kết hợp với dữ liệu khác bằng SQL, cho cả organization. Đáp án: CUR → S3 → Athena (có thể thêm QuickSight). Sai: Cost Explorer (không xuống tới dòng thô để join), Budgets (chỉ cảnh báo), tự quét API từng account (phức tạp).

**So sánh**
| | Cost Explorer | CUR |
|---|---|---|
| Dạng | Biểu đồ trên console | File thô trong S3 |
| Độ chi tiết | Tổng hợp | Từng resource, từng giờ |
| Công cụ | Console/API | Athena, QuickSight, Redshift |
---

### Slide 668 · AWS Cost Categories
![Slide 668](images/slide-0668.png)

**🎙️ Theo bài giảng**
- Hóa đơn gốc hiện theo account và service, nhưng bộ phận tài chính muốn xem theo **team**, nên cần định nghĩa cách gom chi phí: **cost category**.
- Ví dụ trong slide, category `Team` với các rule tùy ý:
  - Mọi chi phí của account `web-prod` → giá trị Web.
  - Theo tag: tag `team=data` → giá trị Data.
  - Account `network` là chi phí dùng chung 9K → dùng **split charge** chia theo tỷ lệ chi tiêu cho Web và Data.
- Kết quả là báo cáo dễ hiểu hơn cho bộ phận tài chính.
- Sau khi định nghĩa rule, cost category hiện trong **Cost Explorer, AWS Budgets** và **Cost and Usage Report**.

**➕ Bổ sung**
- Số liệu theo hình: Web 60K + 6K = 66K, Data 30K + 3K = 33K.
- Mẹo thi: tag gắn lên tài nguyên; cost category là quy tắc gom nhóm ở tầng billing, gom được cả theo account nên không cần sửa tài nguyên.
**Hiểu sâu hơn**
- Tag nằm trên tài nguyên; còn cost category nằm ở **tầng billing**. Bạn viết rule (theo account, tag, service, charge type...) để gán mỗi dòng chi phí vào một nhóm có tên, mà không đụng tới tài nguyên.
- **Split charge** chia chi phí dùng chung (network, security, support) cho các nhóm khác theo tỷ lệ cố định, tỷ lệ chi tiêu, hoặc phần trăm tự chọn.
- Các rule được xét theo thứ tự; dòng khớp rule trước thì nhận giá trị trước.

**Ví dụ**
```
Category "Team"
 Rule 1: account = web-prod          -> Web
 Rule 2: tag team = data             -> Data
 Rule 3: account = network (9K)      -> split charge: Web 2/3, Data 1/3
```
Kết quả xem được ở Cost Explorer, Budgets và CUR theo `Team`.

**Tình huống thi**
Tài chính muốn báo cáo theo phòng ban, một số account chung phải chia cho phòng ban; không muốn sửa tag hàng nghìn tài nguyên. Đáp án: Cost Categories với split charge. Sai: Tag Editor gắn lại tag (không chia được chi phí account chung); tạo OU mới (không đổi cách tính phí).

**So sánh**
| Tag | Cost category |
|---|---|
| Gắn lên tài nguyên | Rule ở billing |
| Cần activate, không áp ngược | Áp được cho dữ liệu cũ |
| Không chia chi phí chung | Có split charge |

---

## Bài 151 – AWS Tag Editor

### Slide 669 · AWS Tag Editor
![Slide 669](images/slide-0669.png)

**🎙️ Theo bài giảng**
- Tìm tài nguyên cần gắn tag rồi gắn tag cho chúng, làm **hàng loạt** trên nhiều tài nguyên.
- Thêm, sửa, xóa tag.
- Tìm tài nguyên đã có tag hoặc chưa có tag ở **mọi region**.
- Bài rất ngắn, nhưng có thể ra một câu trong đề thi.

**➕ Bổ sung**
- Ví dụ: tìm mọi tài nguyên thiếu tag `owner` ở tất cả region, chọn hết, gắn `owner=team-data` một lần.
**Hiểu sâu hơn**
- Tag Editor (trong Resource Groups & Tag Editor) giải quyết việc tag thiếu hoặc sai trên rất nhiều tài nguyên. Bạn chọn region (hoặc tất cả), loại tài nguyên, điều kiện tag, rồi sửa tag hàng loạt.
- Nó giúp thực thi chiến lược tag, nhưng **không ép buộc** tag. Muốn ép dùng Tag Policy hoặc AWS Config rule `required-tags`.

**Tình huống thi**
Cần tìm mọi tài nguyên thiếu tag `cost-center` ở tất cả region và gắn tag đồng loạt. Đáp án: Tag Editor. Sai: viết script lặp từng region (làm được nhưng không phải cách đơn giản nhất); Tag Policy (kiểm tra/chuẩn hóa giá trị tag, không gắn hộ).

**So sánh**
| Công cụ | Việc |
|---|---|
| Tag Editor | Tìm và sửa tag hàng loạt |
| Tag Policy | Quy định tên/giá trị tag hợp lệ |
| AWS Config `required-tags` | Phát hiện tài nguyên thiếu tag |

---

## Bài 152 – Trusted Advisor

### Slide 670 · Trusted Advisor
![Slide 670](images/slide-0670.png)

**🎙️ Theo bài giảng**
- Không cần cài gì, cho đánh giá tổng quan ở mức cao về account.
- Phân tích các account và khuyến nghị theo 6 nhóm: cost optimization, performance, security, fault tolerance, service limits, operational excellence.
- **Core checks** và khuyến nghị: miễn phí cho mọi khách hàng; bật được email thông báo hằng tuần từ console.
- **Full Trusted Advisor**: có ở mọi gói support trả phí.
- Chỉ bản full mới có 2 tính năng: đặt **CloudWatch alarm** khi chạm limit (kiểm tra limit trong Trusted Advisor), và truy cập bằng code qua **AWS Support API**.

**➕ Bổ sung**
- Ví dụ khuyến nghị cắt chi phí: EBS volume không gắn, Elastic IP không dùng, EC2 CPU rất thấp.
- Mẹo thi: cần API hoặc alarm cho Trusted Advisor → phải là bản full (Support trả phí).
**Hiểu sâu hơn**
- Trusted Advisor quét account và so với best practice của AWS, đưa ra khuyến nghị kèm mức cảnh báo (xanh/vàng/đỏ).
- Với Basic/Developer chỉ có một nhóm core check (chủ yếu security và service limits). Từ Business trở lên mới có bộ check đầy đủ.
- Khuyến nghị chi phí điển hình: EBS chưa gắn, Elastic IP không dùng, load balancer ít traffic, instance idle.

**Ví dụ**
```
aws support describe-trusted-advisor-checks --language en
```
Lệnh này dùng AWS Support API nên cần gói Support phù hợp (Business/Enterprise).

**Tình huống thi**
Muốn tự động lấy kết quả check bằng code và đặt CloudWatch alarm khi chạm limit. Đáp án: nâng lên gói Support có full Trusted Advisor, dùng Support API và EventBridge/CloudWatch. Sai: dùng gói Basic (không có API), hoặc cho rằng Trusted Advisor tự sửa lỗi (chỉ khuyến nghị).

**So sánh**
| | Trusted Advisor | Compute Optimizer |
|---|---|---|
| Phạm vi | Rộng, 6 nhóm | Right-sizing EC2/ASG/EBS/Lambda |
| Cách làm | Rule check | ML từ metric |

---

## Bài 153 – AWS Service Quotas

### Slide 671 · AWS Service Quotas
![Slide 671](images/slide-0671.png)

**🎙️ Theo bài giảng**
- Dịch vụ báo cho bạn khi sắp chạm ngưỡng của một service quota.
- Lý do: AWS đặt quota an toàn để không bị lạm dụng; báo trước để bạn không bị throttle.
- Tạo **CloudWatch alarm** ngay trong console Service Quotas.
- Ví dụ: theo dõi **Lambda concurrent executions**, cảnh báo khi gần ngưỡng tự đặt (thầy nói miệng ví dụ 100, còn hình minh họa dùng 9,000; con số chỉ là ví dụ).
- Giúp quyết định cần **xin tăng quota** hay **tắt bớt tài nguyên** trước khi chạm giới hạn.
- Luồng: Service Quotas theo dõi quota Lambda → đến ngưỡng → kích hoạt CloudWatch alarm → nhận thông báo.


**➕ Bổ sung**

**Hiểu sâu hơn**
- Mỗi service có quota mặc định (ví dụ số vCPU On-Demand, số Lambda đồng thời). Chạm quota thì API bị từ chối hoặc request bị throttle, gây downtime.
- Service Quotas cho bạn: xem quota hiện tại, **xin tăng** ngay trong console, và đặt alarm theo mức dùng.
- Quota có loại điều chỉnh được và loại cứng (hard limit) không tăng được.

**Ví dụ**
```
aws service-quotas request-service-quota-increase \
  --service-code lambda --quota-code L-B99A9384 --desired-value 3000
```
(`L-B99A9384` là mã quota concurrent executions của Lambda; kiểm tra lại mã bằng `list-service-quotas`.)

**Tình huống thi**
Đợt sale sắp tới sẽ làm Lambda concurrency tăng mạnh, team muốn được báo trước khi gần chạm limit. Đáp án: Service Quotas + CloudWatch alarm, xin tăng quota trước. Sai: đợi lỗi throttle rồi mở case; hoặc nghĩ Auto Scaling tự nâng quota (không, quota là giới hạn tài khoản).

**Lưu ý**
Quota theo **Region** (đa số) và theo account. Mở multi-region thì phải xin tăng ở từng Region.
---

### Slide 672 · Service Quotas – Usage Alarms
![Slide 672](images/slide-0672.png)

**🎙️ Theo bài giảng**
- Mục tiêu: có usage alarm trước khi chạm giới hạn dịch vụ.
- Dịch vụ publish **usage metric** lên CloudWatch (namespace `AWS/Usage`).
- Dùng **metric math**: usage chia cho service quota của metric đó, nhân 100 → phần trăm quota đã dùng.
- Đạt **80%** thì alarm, gửi **SNS**, rồi xin tăng quota.
- Làm bằng một cú nhấp: nút **Create CloudWatch alarm** trong console Service Quotas.

```
m1 / SERVICE_QUOTA(m1) * 100
```

**➕ Bổ sung**
- Mẹo thi: cảnh báo trước khi chạm giới hạn → Service Quotas + CloudWatch alarm (hoặc Trusted Advisor full cho service limits). Tránh phương án tự viết Lambda kiểm tra định kỳ khi đã có sẵn dịch vụ.
**Hiểu sâu hơn**
- Service publish metric dùng lên `AWS/Usage` (ví dụ `ResourceCount`). Quota là con số riêng, nên cần metric math `SERVICE_QUOTA(m1)` để so sánh.
- Công thức `m1 / SERVICE_QUOTA(m1) * 100` ra %. Alarm ở 80% cho thời gian kịp xin tăng quota (có thể mất vài giờ đến vài ngày).

**Ví dụ**
```
Alarm: LambdaConcurrencyUsage >= 80 (percent)
  -> SNS topic -> email/ChatOps
  -> (tùy chọn) Lambda gọi RequestServiceQuotaIncrease
```

**Tình huống thi**
Nhiều account, cần phát hiện sớm khi bất kỳ quota nào gần đầy và tự động xử lý. Đáp án: CloudWatch alarm trên usage metric (metric math) + SNS, có thể kèm Lambda xin tăng quota. Sai: Trusted Advisor Basic (không có alarm); billing alarm (đo tiền, không đo quota).

**Bẫy**
- Không phải quota nào cũng có usage metric.
- Alarm chỉ cảnh báo; xin tăng quota vẫn là bước riêng.

---

## Bài 154 – EC2 Launch Types & Savings Plan

### Slide 673 · EC2 Instance Launch Types
![Slide 673](images/slide-0673.png)

**🎙️ Theo bài giảng**
- **On-Demand**: workload ngắn, giá dễ đoán, rất ổn định; là loại bạn chạy khi mới bắt đầu dùng console.
- **Spot**: workload rất ngắn, rẻ, nhưng AWS có thể thu hồi nên **không đáng tin cậy**. Hợp khi cần tiết kiệm lớn và workload chịu được lỗi.
- **Reserved**: workload dài, cam kết **tối thiểu 1 năm**.
  - Reserved Instances: workload dài.
  - Convertible Reserved Instances: workload dài nhưng cần đổi loại instance.
  - Savings Plan là lựa chọn tốt hơn (slide sau).
- **Dedicated Instances**: bảo đảm không khách hàng nào khác chung phần cứng với bạn.
- **Dedicated Hosts**: thuê nguyên một server vật lý và kiểm soát việc đặt instance trên đó.
  - Hợp với software license tính theo **core hoặc socket**, vì bạn truy cập được core/socket.
  - Có **host affinity**: instance khởi động lại vẫn ở cùng host.

**➕ Bổ sung**
- Mẹo thi: license theo socket/core (BYOL) → Dedicated Host. Chỉ cần không chung phần cứng → Dedicated Instance. Batch chịu lỗi, cần rẻ nhất → Spot.


**Hiểu sâu hơn**
- Chọn loại mua theo 2 câu hỏi: workload chạy bao lâu, và có chịu bị gián đoạn không.
- Spot có thể bị thu hồi với cảnh báo khoảng 2 phút, nên cần thiết kế chịu lỗi (checkpoint, hàng đợi, ASG nhiều pool).
- Dedicated Instance và Dedicated Host đều là phần cứng riêng, nhưng chỉ **Host** cho thấy socket/core và host ID để gắn license.

**Ví dụ**
```
Web 24/7 ổn định          -> Savings Plan / RI
Batch render, chịu lỗi    -> Spot Fleet / ASG mixed instances
Thử nghiệm vài ngày       -> On-Demand
Oracle license theo core  -> Dedicated Host (BYOL)
```

**Tình huống thi**
Công ty có license Windows Server/SQL tính theo socket vật lý và cần chứng minh tuân thủ. Đáp án: Dedicated Host (có host affinity). Sai: Dedicated Instance (không lộ socket/core), Spot (không ổn định), Reserved (chỉ là mức giá, không đổi tenancy).

**So sánh**
| | Dedicated Instance | Dedicated Host |
|---|---|---|
| Phần cứng riêng | Có | Có |
| Thấy socket/core | Không | Có |
| BYOL theo core/socket | Không phù hợp | Phù hợp |
| Kiểm soát vị trí đặt | Không | Có |
---

### Slide 674 · AWS Savings Plan
![Slide 674](images/slide-0674.png)

**🎙️ Theo bài giảng**
- Cam kết **số USD mỗi giờ** (ví dụ 10 USD/giờ) trong **1 hoặc 3 năm**, thay vì cam kết một loại tài nguyên cụ thể.
- Thanh toán: **All Upfront** (giảm nhiều nhất), Partial Upfront, No Upfront.
- Phần dùng vượt cam kết (ví dụ chi 11 USD/giờ) tính giá **On-Demand**.
- **EC2 Instance Savings Plan**: giảm tới **72%**, bằng mức của Standard RI. Khóa theo **instance family** (ví dụ M5) và **Region**, nhưng tự do chọn size, OS, tenancy.
- **Compute Savings Plan**: giảm tới **66%**, bằng mức của Convertible RI. Mọi instance family, Region, OS, tenancy, và cả loại compute (**EC2, Fargate, Lambda**), nên rất linh hoạt.
- **SageMaker AI Savings Plan**: giảm tới **64%**, cho training, inference, notebook; mọi instance family, size, Region. Áp cả batch và asynchronous inference. **Managed Spot Training** là lựa chọn khác, giảm tới **90%** nhờ Spot.
- Database Savings Plans: slide kế tiếp.

**➕ Bổ sung**
- Ví dụ: công ty chuyển dần từ EC2 sang Fargate/Lambda thì Compute Savings Plan vẫn giữ mức giảm, RI thì không.
- Mẹo thi: cần đổi Region/family/loại compute → Compute Savings Plan. Ổn định, cố định family và Region, muốn giảm sâu nhất → EC2 Instance Savings Plan.


**Hiểu sâu hơn**
- Savings Plan là hợp đồng "tôi chi X USD/giờ". AWS tự áp mức giá thấp vào usage phù hợp. Phần vượt X tính On-Demand; phần không dùng hết vẫn phải trả.
- Chọn EC2 Instance SP khi workload rất ổn định (cùng family, Region). Chọn Compute SP khi sẽ đổi family, Region, hoặc chuyển sang Fargate/Lambda.

**Ví dụ**
Cam kết 10 USD/giờ, giờ nào dùng 11 USD (giá sau giảm): 10 USD theo plan + 1 USD On-Demand. Giờ nào chỉ dùng 6 USD: vẫn trả 10 USD.

**Tình huống thi**
Công ty đang chạy m5 ở us-east-1, 6 tháng nữa chuyển một phần sang Graviton (m7g) và Fargate, muốn giảm chi phí 3 năm. Đáp án: Compute Savings Plan 3 năm. Sai: EC2 Instance SP (khóa m5), Standard RI (khóa cấu hình), Spot (không đảm bảo ổn định).

**So sánh**
| | EC2 Instance SP | Compute SP | Convertible RI |
|---|---|---|---|
| Giảm tối đa | ~72% | ~66% | ~66% |
| Đổi family | Không | Có | Có (đổi RI) |
| Đổi Region | Không | Có | Không |
| Fargate/Lambda | Không | Có | Không |
---

### Slide 675 · Database Savings Plans
![Slide 675](images/slide-0675.png)

**🎙️ Theo bài giảng**
- Một mức giảm cho toàn bộ database, kể cả khi đổi engine hoặc Region.
- Cam kết USD/giờ, chỉ **1 năm, No Upfront**, giảm tới **35%**.
- Phủ gần như mọi database của AWS: Aurora, RDS, DynamoDB, ElastiCache, Neptune...
- Áp cho mọi engine, instance family, size, Region. Chuyển từ RDS sang DynamoDB vẫn giữ mức giảm.
- Linh hoạt hơn nhiều so với RDS Reserved Instances hoặc DynamoDB reserved capacity. Slide ghi thêm: không cộng dồn với chúng trên cùng một phần usage.

**➕ Bổ sung**
- Danh sách trong hình: Aurora, RDS, DynamoDB, ElastiCache, Neptune, DocumentDB, Keyspaces, Timestream, DMS, OpenSearch.
- Mẹo thi: hệ thống đang đổi engine/Region (như RDS sang DynamoDB) mà vẫn muốn giảm chi phí database → Database Savings Plans thay cho RI.
**Hiểu sâu hơn**
- Trước đây giảm giá DB gắn với từng engine (RDS RI, ElastiCache reserved nodes, DynamoDB reserved capacity). Đổi engine là mất lợi ích.
- Database Savings Plans gom lại thành một cam kết USD/giờ, áp cho nhiều dịch vụ. Điều kiện: 1 năm, No Upfront.

**Ví dụ**
Công ty đang chạy RDS MySQL tốn 5 USD/giờ, dự định 6 tháng sau chuyển phần lớn sang Aurora và DynamoDB. Cam kết Database Savings Plan khoảng mức tối thiểu chắc chắn sẽ dùng (ví dụ 4 USD/giờ), mức giảm vẫn áp khi đổi engine.

**Tình huống thi**
Đang di chuyển DB giữa engine và Region, cần giảm chi phí mà không bị khóa. Đáp án: Database Savings Plans. Sai: RDS Reserved Instances (khóa engine/family/Region), Compute Savings Plan (không phủ database).

**Bẫy**
- Compute Savings Plan chỉ phủ compute (EC2, Fargate, Lambda), không phủ DB.
- Mức giảm tối đa của Database SP (~35%) thấp hơn Compute/EC2 SP, đổi lại là sự linh hoạt.

---

## Bài 155 – AWS Budgets & Cost Explorer

### Slide 676 · AWS Budgets
![Slide 676](images/slide-0676.png)

**🎙️ Theo bài giảng**
- Tạo ngân sách và gửi cảnh báo khi chi phí vượt mức.
- **4 loại budget**: usage, cost, reservation, savings plan. Bạn định nghĩa nội dung cho từng loại rồi nhận alarm.
- Budget cho Reserved Instances: theo dõi **utilization** của RI; hỗ trợ EC2, ElastiCache, RDS, Redshift.
- Tối đa **5 SNS notification** mỗi budget.
- Lọc rất chi tiết: service, linked account, tag, purchase option, instance type, Region, AZ, API operation... Cùng bộ lọc với **Cost Explorer**.
- **2 budget đầu miễn phí**, sau đó 0,02 USD/ngày/budget.

**➕ Bổ sung**
- Mẹo thi: Budgets cảnh báo theo ngưỡng bạn đặt; Cost Explorer chủ yếu để xem và dự báo.


**Hiểu sâu hơn**
- Budget là ngưỡng bạn đặt, kèm alert theo **thực tế** (actual) hoặc **dự báo** (forecasted), ví dụ cảnh báo khi dự báo cả tháng sẽ vượt 80%.
- 4 loại: **Cost** (tiền), **Usage** (ví dụ giờ EC2, GB S3), **Reservation** (utilization/coverage của RI), **Savings Plans** (utilization/coverage).
- Utilization thấp nghĩa là mua RI/SP nhưng dùng không hết (lãng phí). Coverage thấp nghĩa là còn nhiều usage trả On-Demand.

**Ví dụ**
```
Budget: 1000 USD/tháng, filter tag project=alpha
 Alert 1: actual   >= 80%  -> SNS + email
 Alert 2: forecast >= 100% -> SNS
```

**Tình huống thi**
Muốn biết ngay khi RI dùng dưới 80% công suất mua. Đáp án: Reservation budget (utilization) với alert. Sai: Cost Explorer (không gửi cảnh báo), Trusted Advisor (khuyến nghị chung), CloudWatch billing alarm (chỉ tổng tiền).

**So sánh**
| Công cụ | Dùng khi |
|---|---|
| Budgets | Có ngưỡng rõ, cần alert/action |
| Cost Explorer | Xem và dự báo |
| Anomaly Detection | Không biết ngưỡng |
---

### Slide 677 · Budget Actions
![Slide 677](images/slide-0677.png)

**🎙️ Theo bài giảng**
- Budgets chạy hành động thay bạn khi vượt ngưỡng chi phí hoặc usage.
- 3 loại hành động:
  - Gắn **IAM policy** cho user, group hoặc role (ví dụ hạn chế không cho làm gì).
  - Gắn **SCP** cho một OU để hạn chế account.
  - **Stop EC2 hoặc RDS instance** tự động.
- Chạy tự động, hoặc yêu cầu **workflow phê duyệt** để con người đồng ý trước.
- Mục đích: giảm chi tiêu ngoài ý muốn.
- Ví dụ trong hình: management account + Dev OU gồm các member account. Budget dành riêng cho Dev OU; chạm ngưỡng thì tự gắn SCP hạn chế lên Dev OU.

**➕ Bổ sung**
- Lưu ý: SCP chỉ tác động member account, không áp lên management account.


**Hiểu sâu hơn**
- Alert chỉ báo; action mới **làm gì đó**. Budgets cần quyền (một IAM role cho Budgets) để gắn policy, SCP hoặc stop instance thay bạn.
- Chọn chế độ **tự động** khi muốn chặn ngay, hoặc **cần phê duyệt** khi sợ ảnh hưởng production.
- Với IAM policy và SCP, thường dùng policy kiểu "deny tạo tài nguyên mới" thay vì xóa tài nguyên đang chạy.

**Ví dụ** (policy gắn khi vượt ngân sách)
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Deny",
    "Action": ["ec2:RunInstances", "rds:CreateDBInstance"],
    "Resource": "*"
  }]
}
```

**Tình huống thi**
Sandbox OU không được vượt 500 USD/tháng; khi vượt phải chặn tạo tài nguyên mới mà không cần ai can thiệp. Đáp án: Budget cho các account Sandbox + Budget Action gắn SCP deny lên OU. Sai: chỉ gửi SNS email (không chặn); CloudWatch alarm (không biết chi phí); SCP gắn tay (không tự động).

**Bẫy**
SCP không ảnh hưởng management account, nên action gắn SCP không bảo vệ được account đó.
---

### Slide 678 · Centralized Budget Management
![Slide 678](images/slide-0678.png)

**🎙️ Theo bài giảng**
- Có 2 kiến trúc quản lý budget: tập trung và phân tán. Đây là kiểu **tập trung**: mọi budget nằm trong **management account**.
- Với mỗi member account cần theo dõi, tạo một budget trong management account kèm **account filter** (10 member account thì 10 budget). Nhờ vậy về hiệu quả là có budget cho từng member account dù thực tế tạo ở management.
- Khi vượt ngưỡng: gửi thông báo vào **SNS**, kích hoạt **Lambda**.
- Lambda gọi API **chuyển account vi phạm sang restrictive OU**, nơi đã có SCP hạn chế (không cho tạo tài nguyên mới...).
- Lambda cũng gửi email qua một SNS topic để admin biết account bị chuyển.


**➕ Bổ sung**

**Hiểu sâu hơn**
- Ưu điểm kiểu tập trung: mọi budget và quy tắc nằm một chỗ, team trung tâm kiểm soát, member account không tự sửa hoặc xóa được.
- Nhược điểm: phải tạo nhiều budget (mỗi account một cái), và logic xử lý phụ thuộc vào management account.

**Ví dụ**
```
Budget (mgmt account, filter account=111122223333)
  -> SNS -> Lambda
        |-> organizations:MoveAccount -> Restricted OU (SCP deny)
        |-> SNS -> email admin
```
Lệnh Lambda gọi: `aws organizations move-account --account-id 111122223333 --source-parent-id ou-src --destination-parent-id ou-restricted`.

**Tình huống thi**
Cần tự động hạn chế mọi member account khi chạm ngân sách riêng, member không được tắt cơ chế này. Đáp án: budget tập trung ở management account + Lambda chuyển account sang restrictive OU. Sai: cấu hình budget ở từng account (member có thể sửa/xóa), CloudWatch alarm đơn lẻ (không chuyển OU).

**Bẫy**
Lambda chạy trong management account cần quyền `organizations:MoveAccount`.
---

### Slide 679 · Decentralized Budget Management
![Slide 679](images/slide-0679.png)

**🎙️ Theo bài giảng**
- Budget nằm **trực tiếp trong từng member account**.
- Để phân phối dễ, dùng **CloudFormation StackSet** triển khai cấu hình budget vào các account.
- Mỗi account có thể gửi cảnh báo qua SNS topic rồi gửi email khi sắp chạm ngưỡng.
- Mức nghiêm trọng (ví dụ đã vượt budget): gửi SNS và kích hoạt Lambda, chẳng hạn **dừng toàn bộ EC2 instance**. Đây chỉ là một ví dụ.

**➕ Bổ sung**
| | Tập trung | Phân tán |
|---|---|---|
| Nơi đặt budget | Management account | Từng member account |
| Triển khai | Tạo ở management, lọc theo account | StackSets |
| Hành động mẫu | Lambda đổi OU | Lambda dừng EC2 trong account |


**Hiểu sâu hơn**
- Mỗi member account tự giữ budget và xử lý riêng, nên action có thể tác động sâu trong account đó (dừng EC2, tắt instance, đổi cấu hình) mà không cần cross-account.
- StackSets đảm bảo cấu hình giống nhau ở mọi account và tự áp cho account mới trong OU (với automatic deployment).

**Ví dụ** (rút gọn)
```yaml
Resources:
  TeamBudget:
    Type: AWS::Budgets::Budget
    Properties:
      Budget:
        BudgetType: COST
        TimeUnit: MONTHLY
        BudgetLimit: { Amount: 500, Unit: USD }
      NotificationsWithSubscribers:
        - Notification:
            NotificationType: ACTUAL
            ComparisonOperator: GREATER_THAN
            Threshold: 80
          Subscribers:
            - { SubscriptionType: EMAIL, Address: team@example.com }
```

**Tình huống thi**
Mỗi team muốn tự quản ngân sách và khi vượt thì dừng toàn bộ EC2 trong account của họ; cần triển khai nhất quán cho 50 account. Đáp án: CloudFormation StackSets triển khai Budget + SNS + Lambda. Sai: tạo tay từng account (dễ lệch), hoặc một budget duy nhất ở management (không dừng được EC2 trong account khác nếu không có thêm quyền cross-account).
---

### Slide 680 · Cost Explorer
![Slide 680](images/slide-0680.png)

**🎙️ Theo bài giảng**
- Xem, hiểu và quản lý chi phí và usage theo thời gian; tạo báo cáo tùy chỉnh.
- Phân tích ở mức tổng quan (tổng chi phí và usage mọi account) hoặc sâu hơn: theo tháng, theo giờ, tới mức resource.
- Giúp **chọn Savings Plan tối ưu** để giảm hóa đơn.
- **Dự báo** chi phí/usage tới **12 tháng** dựa trên lịch sử.

**➕ Bổ sung**
- Cost Explorer dự báo nhưng không tự cảnh báo; muốn cảnh báo dùng Budgets hoặc Anomaly Detection.


**Hiểu sâu hơn**
- Cost Explorer có sẵn nhiều báo cáo, lọc theo service, account, tag, Region, purchase option, nhóm theo ngày/tháng. Bật hourly và resource-level data nếu cần (có thể tốn thêm phí).
- Có 3 tính năng hay thi: **Forecast** (tới 12 tháng), **Savings Plans / RI recommendations** (dựa trên usage lịch sử), và báo cáo **utilization/coverage**.

**Ví dụ**
```
aws ce get-cost-and-usage \
  --time-period Start=2026-11-01,End=2026-12-01 \
  --granularity MONTHLY --metrics UnblendedCost \
  --group-by Type=TAG,Key=project
```

**Tình huống thi**
Muốn biết nên mua Savings Plan cỡ bao nhiêu USD/giờ dựa trên usage 60 ngày qua. Đáp án: Cost Explorer → Savings Plans recommendations. Sai: Budgets (không gợi ý mức mua), Trusted Advisor (không tính cam kết cụ thể), Compute Optimizer (gợi ý kích cỡ instance, không phải mức cam kết).

**So sánh**
- Cost Explorer: xem và dự báo, không alert.
- Budgets: ngưỡng + alert/action.
- CUR: dữ liệu thô chi tiết nhất.
---

### Slide 681 · Cost Explorer – Example
![Slide 681](images/slide-0681.png)

**🎙️ Theo bài giảng**
- Slide là ảnh giao diện Cost Explorer: nhiều bộ lọc (cùng bộ lọc với Budgets) và các biểu đồ chi tiết về chi phí phân bổ theo thời gian.

**➕ Bổ sung**

**Mẹo đọc**
- Dùng **Group by** (Service, Linked Account, Tag, Usage Type) và **Filter** để khoanh vùng nguồn tăng chi phí; lọc theo Region nếu nghi có người tạo tài nguyên sai Region.
- Chuyển giữa Unblended, Amortized (rải đều phí trả trước của RI/SP) và Net amortized tùy mục đích báo cáo.
- Cùng bộ lọc này dùng để tạo Budget, nên thử lọc trong Cost Explorer trước khi đặt ngân sách.

---

## Bài 156 – AWS Cost Anomaly Detection

### Slide 682 · AWS Cost Anomaly Detection
![Slide 682](images/slide-0682.png)

**🎙️ Theo bài giảng**
- Liên tục theo dõi chi phí và usage, dùng **machine learning** để phát hiện chi tiêu bất thường.
- Học mẫu chi tiêu lịch sử riêng của bạn, phát hiện **tăng vọt một lần** và/hoặc **tăng liên tục**.
- **Không phải đặt ngưỡng**: dịch vụ tự biết điều gì bất thường.
- Theo dõi: AWS services, member account, cost allocation tag, cost category.
- Gửi báo cáo anomaly kèm **phân tích root cause**.
- Thông báo: từng alert riêng, hoặc tổng hợp hằng ngày/hằng tuần, qua **SNS**.
- Tóm lại: tạo cost monitor, nhận alert, phân tích root cause nhanh.


**➕ Bổ sung**

**Hiểu sâu hơn**
- Vấn đề: budget cố định không hợp với chi phí biến động (ví dụ cuối tuần thấp, cuối tháng cao). Đặt thấp thì báo nhầm, đặt cao thì bỏ sót.
- Dịch vụ học mẫu chi tiêu bình thường của từng monitor, rồi đánh dấu khi lệch bất thường. Mỗi anomaly có **root cause** (service, account, Region, usage type góp nhiều nhất).
- Có 4 loại monitor: AWS services, linked account, cost category, cost allocation tag.

**Ví dụ**
```
Monitor: tag tier=data
Subscription: SNS topic, ngưỡng tác động >= 100 USD, tổng hợp hằng ngày
Alert: "Chi phí tăng bất thường 400 USD, nguyên nhân: EC2 us-west-2 r6g.8xlarge"
```

**Tình huống thi**
Một dev vô tình chạy 50 instance GPU cuối tuần; công ty muốn phát hiện sớm mà không có ngưỡng USD cố định. Đáp án: Cost Anomaly Detection với monitor và alert SNS. Sai: Budget cố định (khó đặt đúng), Cost Explorer forecast (không alert), Trusted Advisor (không theo dõi chi tiêu theo thời gian).
---

### Slide 683 · Cost Anomaly Detection vs Budgets
![Slide 683](images/slide-0683.png)

**🎙️ Theo bài giảng**
- Anomaly Detection bắt chi tiêu bất ngờ khi bạn **không thể đặt ngưỡng USD từ trước**.
- Budgets và billing alarm cần số USD đặt sẵn; Cost Explorer forecast thì không gửi cảnh báo.
- Anomaly Detection dựa trên ML, không phải đoán ngưỡng.
- Ví dụ: tag tài nguyên theo tier (web, app, data), nhóm bằng cost category, **một monitor cho mỗi tier**. Chi phí tăng chậm hoặc ASG khởi chạy instance lớn sẽ bị phát hiện ngay, trong khi Budget có thể khó đặt đúng ngân sách cho các bất thường kiểu này.
- Cảnh báo kèm root cause gửi qua SNS.

**➕ Bổ sung**
| Công cụ | Cần ngưỡng? | Có cảnh báo? |
|---|---|---|
| Budgets / billing alarm | Có | Có |
| Cost Explorer forecast | Không | Không |
| Cost Anomaly Detection | Không (ML) | Có, kèm root cause |
**Hiểu sâu hơn**
- Chọn công cụ theo câu hỏi: "vượt X USD thì báo" → Budgets. "Có gì bất thường so với thường lệ" → Anomaly Detection. "Tháng sau dự kiến bao nhiêu" → Cost Explorer forecast.
- Có thể dùng cả hai: Budgets làm hàng rào cứng và Anomaly Detection bắt các đợt tăng vọt dưới ngưỡng.
- Monitor theo tier/tag/cost category giúp bắt anomaly nhỏ mà tổng toàn account che mất.

**Ví dụ**
```
Tag tier = web | app | data  ->  Cost Category "Tier"
Anomaly monitor trên category Tier
  -> ASG khởi chạy nhầm instance lớn ở tier app
  -> alert SNS kèm root cause trong vài giờ
```

**Tình huống thi**
Chi phí của ứng dụng tăng chậm 3% mỗi tuần, không bao giờ vượt ngưỡng budget nhưng cuối quý tăng gấp đôi. Đáp án: Cost Anomaly Detection (bắt xu hướng tăng liên tục). Sai: Budget (chưa chạm ngưỡng nên im lặng), billing alarm (cũng cần ngưỡng).

**Bẫy**
Anomaly Detection không chặn chi phí; muốn hành động tự động cần nối SNS với Lambda/EventBridge.

---

## Bài 157 – AWS Compute Optimizer

### Slide 684 · AWS Compute Optimizer
![Slide 684](images/slide-0684.png)

**🎙️ Theo bài giảng**
- Giảm chi phí và cải thiện hiệu năng bằng cách khuyến nghị tài nguyên tối ưu cho workload.
- Phân tích EC2 instance, Auto Scaling group; chỉ ra cái nào **over-provisioned** hoặc **under-provisioned** để **right-size**.
- Bên dưới dùng **ML** để phân tích cấu hình tài nguyên và CloudWatch metric về mức sử dụng.
- Hỗ trợ: **EC2 instances, EC2 Auto Scaling groups, EBS volumes, Lambda functions**.
- Giảm chi phí tới **25%** mà ít công sức.
- Khuyến nghị **xuất ra S3** được.

**➕ Bổ sung**
- Mẹo thi: instance quá lớn, cần gợi ý kích cỡ → Compute Optimizer. Trusted Advisor là kiểm tra chung nhiều lĩnh vực.


**Hiểu sâu hơn**
- Compute Optimizer đọc metric CloudWatch (thường 14 ngày gần nhất, có thể bật lưu lâu hơn) và cấu hình tài nguyên, rồi xếp loại: **Optimized**, **Over-provisioned**, **Under-provisioned**.
- Mỗi khuyến nghị kèm vài lựa chọn instance type, mức tiết kiệm ước tính và "performance risk".
- Tính năng cần bật (opt-in), có thể bật cho cả organization từ management account.

**Ví dụ**
```
aws compute-optimizer get-ec2-instance-recommendations \
  --instance-arns arn:aws:ec2:us-east-1:111122223333:instance/i-0abc123
```
Kết quả ví dụ: m5.2xlarge dùng CPU max 12% → đề xuất m5.large.

**Tình huống thi**
Hàng trăm instance chạy CPU dưới 15%, cần danh sách cỡ instance nhỏ hơn phù hợp. Đáp án: Compute Optimizer. Sai: Trusted Advisor (chỉ báo "low utilization", không gợi ý cụ thể), Cost Explorer (hiện chi phí, không right-size), Auto Scaling (đổi số lượng, không đổi cỡ).

**So sánh**
| | Compute Optimizer | Trusted Advisor |
|---|---|---|
| Mục tiêu | Right-size bằng ML | Check best practice chung |
| Đầu ra | Gợi ý loại instance cụ thể | Cảnh báo/khuyến nghị |
---

### Slide 685 · Compute Optimizer – CloudWatch Agent
![Slide 685](images/slide-0685.png)

**🎙️ Theo bài giảng**
- Muốn phân tích **memory utilization** (khuyến nghị theo RAM) thì phải cài **CloudWatch Agent**.
- Luồng: EC2 chạy CloudWatch Agent → gửi metric (gồm RAM) lên CloudWatch → Compute Optimizer đọc từ CloudWatch và khuyến nghị.
- **Không cần** agent cho CPU, NetworkIn/Out, DiskReadOps, DiskWriteOps.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mặc định EC2 chỉ gửi CPU, network, disk I/O về CloudWatch. **Memory không có** vì nó nằm trong OS mà hypervisor không thấy.
- Cài CloudWatch Agent để đẩy `mem_used_percent` lên CloudWatch. Compute Optimizer dùng thêm metric này để đánh giá chính xác hơn (ví dụ tránh hạ cỡ instance khi RAM đang gần đầy).
- Cần IAM role cho instance có quyền `CloudWatchAgentServerPolicy`.

**Ví dụ** (cấu hình agent, rút gọn)
```json
{
  "metrics": {
    "metrics_collected": {
      "mem": { "measurement": ["mem_used_percent"] }
    }
  }
}
```

**Tình huống thi**
Compute Optimizer đề xuất hạ cỡ, nhưng ứng dụng Java dùng nhiều RAM; team muốn khuyến nghị tính cả memory. Đáp án: cài CloudWatch Agent để gửi memory metric. Sai: bật detailed monitoring (chỉ tăng tần suất CPU/network, không thêm RAM), hoặc dùng Trusted Advisor.

---

## Bài 158 – EC2 Reserved Instance

### Slide 686 · Reserved Instances
![Slide 686](images/slide-0686.png)

**🎙️ Theo bài giảng**
- **Chia sẻ trong Organization**: RI chia sẻ giữa các account, giống Savings Plan.
- Muốn tắt chia sẻ RI (và Savings Plan discount) cho account cụ thể, kể cả chính payer account, phải làm ở **management (payer) account**: vào Billing console, chọn account nào được hoặc không được chia sẻ.
- **Gia hạn RI**: có thể **queue** (đặt lịch, đặt trước) việc mua RI. Để gia hạn RI sắp hết hạn, queue một lượt mua đúng ngày RI cũ hết hạn.

**➕ Bổ sung**
- Ví dụ: team A mua RI nhưng dùng ít, team B thiếu RI; nhờ chia sẻ, RI dư của A được áp cho B.

**Hiểu sâu hơn**
- RI và Savings Plan discount được chia sẻ mặc định trong toàn organization (consolidated billing). Phần RI dư ở account này được áp cho usage phù hợp ở account khác, giúp tăng utilization.
- Tắt chia sẻ: ở management account vào Billing → Preferences → bỏ chia sẻ RI/SP discount. Dùng khi muốn tính chi phí riêng từng account hoặc phòng ban.
- Standard RI không "gia hạn tự động". Cách tránh khoảng trống: queue mua RI với ngày bắt đầu đúng lúc RI cũ hết hạn.

**Ví dụ**
```
Team A mua 10 RI m5.large, chỉ dùng 6
Team B chạy 8 m5.large cùng Region (Linked account cùng organization)
=> 4 RI dư của A giảm giá cho B
```

**Tình huống thi**
Tài chính muốn RI mua ở account Prod chỉ giảm giá cho Prod, không chia cho Dev. Đáp án: ở management account tắt RI sharing cho account Dev (hoặc Prod). Sai: SCP (không điều khiển billing discount), IAM policy ở member account (member không có quyền đó).

**Bẫy**
- Zonal RI giữ capacity trong một AZ; Regional RI linh hoạt AZ nhưng không đảm bảo capacity.
- Mua RI phải chắc workload ổn định tối thiểu 1 năm; chưa chắc thì Savings Plan hoặc Spot/On-Demand.

---

## Ôn nhanh toàn phần

