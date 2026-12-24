# Phần 11 – Monitoring (Giám sát)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 572–617, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 126 – CloudWatch](#bài-126--cloudwatch) (slide 572–576)
- [Bài 127 – CloudWatch Container Insights](#bài-127--cloudwatch-container-insights) (slide 577–579)
- [Bài 128 – CloudWatch RUM & Synthetics vs RUM](#bài-128--cloudwatch-rum--synthetics-vs-rum) (slide 580–583; Synthetics được giảng ở cuối Bài 126)
- [Bài 129 – CloudWatch Application Signals & SLOs](#bài-129--cloudwatch-application-signals--slos) (slide 584–586)
- [Bài 130 – CloudWatch Logs](#bài-130--cloudwatch-logs) (slide 587–595)
- [Bài 131 – CloudWatch Cross-Account Observability](#bài-131--cloudwatch-cross-account-observability) (slide 596–597)
- [Bài 132 – Amazon EventBridge](#bài-132--amazon-eventbridge) (slide 598–602)
- [Bài 133 – X-Ray](#bài-133--x-ray) (slide 603–609)
- [Bài 134 – Amazon Managed Service for Prometheus](#bài-134--amazon-managed-service-for-prometheus) (slide 610–611)
- [Bài 135 – Amazon Managed Grafana](#bài-135--amazon-managed-grafana) (slide 615–616)
- [Bài 136 – AWS Distro for OpenTelemetry](#bài-136--aws-distro-for-opentelemetry) (slide 612–613)
- [Bài 137 – CloudWatch Agent vs X-Ray vs ADOT](#bài-137--cloudwatch-agent-vs-x-ray-vs-adot) (slide 614)
- [Bài 138 – AWS Health Dashboard](#bài-138--aws-health-dashboard) (slide 617)

---

## Bài 126 – CloudWatch

### Slide 572 · Monitoring
![Slide 572](images/slide-0572.png)

**🎙️ Theo bài giảng**
Slide chia phần, mở đầu chương Monitoring.

---

### Slide 573 · CloudWatch
![Slide 573](images/slide-0573.png)

**🎙️ Theo bài giảng**
- CloudWatch đã xuất hiện khắp khóa học, giờ đi sâu hơn. Phần đầu là **Metrics**: nhiều dịch vụ AWS tự đẩy metrics sang CloudWatch.
- EC2: độ phân giải mặc định (standard monitoring) là 5 phút; bật **detailed monitoring** thì 1 phút.
- Metrics có sẵn của EC2: CPU, network, disk (nếu có instance store). **RAM không có sẵn**, muốn có phải tạo custom metric, ví dụ dùng CloudWatch unified agent gửi về.
- Custom metric: độ phân giải chuẩn là 1 phút; bật **high resolution** thì xuống còn 1 giây.
- **Alarm** kích hoạt được ba loại việc, thầy nói phải nhớ chắc: EC2 action (reboot, stop, terminate, recover), Auto Scaling action, và SNS.
- Ngoài ra sự kiện của alarm có thể bị **EventBridge** chặn lại, mở ra rất nhiều kiểu tích hợp.
- **Dashboard** hiển thị metrics và alarms, và có thể hiện metrics của nhiều region.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Standard / detailed monitoring | Giám sát chuẩn (5 phút) / chi tiết (1 phút) |
| High resolution custom metric | Metric tự tạo độ phân giải 1 giây |

**Mẹo thi:** "Theo dõi memory/RAM của EC2" → CloudWatch agent gửi custom metric. "Metric mỗi giây" → high-resolution custom metric.

**Hiểu sâu hơn**
CloudWatch Metrics là kho số liệu theo thời gian. Mỗi metric thuộc một **namespace** (ví dụ `AWS/EC2`) và có **dimension** (ví dụ `InstanceId`). Hypervisor chỉ nhìn được bên ngoài VM (CPU, network, disk I/O), không nhìn được bên trong OS, nên RAM và dung lượng disk của OS phải do agent trong máy đo rồi gửi lên.

**Ví dụ**
Công ty chạy 200 EC2 và muốn cảnh báo khi memory > 80%. Cài CloudWatch agent bằng SSM, cấu hình đẩy `mem_used_percent` thành custom metric (namespace `CWAgent`), rồi đặt alarm.
```bash
aws cloudwatch put-metric-data --namespace MyApp \
  --metric-name QueueDepth --value 42 --storage-resolution 1
```
`--storage-resolution 1` tạo metric high-resolution (1 giây).

**Tình huống thi**
Ứng dụng cần phát hiện đột biến CPU trong vài giây và thấy memory của EC2. Đáp án: detailed monitoring chưa đủ cho memory; dùng CloudWatch agent gửi custom metric, bật high resolution nếu cần độ phân giải giây. Sai: "bật detailed monitoring" (chỉ đổi 5 phút thành 1 phút và không có RAM); "dùng CloudTrail" (ghi API call, không đo tài nguyên).

**Bẫy thường gặp**
| Thứ | Độ phân giải |
|---|---|
| EC2 standard | 5 phút |
| EC2 detailed | 1 phút |
| Custom metric chuẩn | 1 phút |
| Custom metric high-res | 1 giây |

---

### Slide 574 · CloudWatch Alarms integrations
![Slide 574](images/slide-0574.png)

**🎙️ Theo bài giảng**
- Thầy nhấn mạnh: hiểu các tích hợp của alarm là cực kỳ quan trọng.
- **EC2 action** (stop, terminate, reboot, recover). Use case phổ biến: giám sát một instance quan trọng; nếu *status check* lỗi thì alarm chạy **recover**, instance được phục hồi và giữ nguyên private IP, public IP...
- **Auto Scaling**: một ASG scale dựa trên các alarm khác nhau, đây là use case hoàn hảo.
- **SNS**: khi alarm kích hoạt thì gửi email, cảnh báo. Từ SNS có thể fan-out tới một hoặc nhiều SQS queue, hoặc gọi Lambda để phản ứng.
- Alarm cũng gửi sự kiện sang **EventBridge**, từ đó tích hợp gì cũng được: đẩy vào Kinesis, chạy workflow Step Functions, gọi Lambda.
- Ý chung: AWS không chỉ có một cách làm, EventBridge cho phép chặn mọi alarm trong account.

**➕ Bổ sung**
- Trực tiếp: EC2 action, Auto Scaling, SNS. Gián tiếp qua EventBridge: Lambda, SQS, Step Functions, Kinesis và nhiều đích khác.

**Mẹo thi:** "Tự phục hồi EC2 khi hỏng phần cứng, giữ IP" → alarm + recover action. Muốn gọi Step Functions hay Kinesis từ alarm → đi qua EventBridge.

**Hiểu sâu hơn**
Alarm có 3 trạng thái: `OK`, `ALARM`, `INSUFFICIENT_DATA`. Khi đổi trạng thái, nó chạy các action đã gắn. Điều kiện còn gồm số điểm dữ liệu vi phạm (`M out of N datapoints`) để tránh báo giả vì một điểm gai.

**Ví dụ**
Một server license chạy một instance duy nhất. Tạo alarm trên metric `StatusCheckFailed_System`, action là `recover`. Khi host vật lý hỏng, EC2 được khởi động lại trên host khác, giữ instance ID, private IP, Elastic IP.
```
Alarm StatusCheckFailed_System >= 1 (2 phút)
  -> EC2 action: arn:aws:automate:us-east-1:ec2:recover
  -> SNS: email on-call
```

**Tình huống thi**
Cần khi alarm kích hoạt thì tự chạy Step Functions và ghi vào Kinesis. Đáp án: alarm đổi trạng thái tạo sự kiện vào EventBridge, rule đưa tới Step Functions và Kinesis. Sai: "alarm gọi trực tiếp Step Functions" (alarm không có action này); "viết cron kiểm tra" (thừa).

**Bẫy thường gặp**
- `recover` chỉ dùng được với lỗi **system** status check (phần cứng/host). Lỗi **instance** status check (OS treo) thì dùng `reboot`.
- Instance trong ASG thì để ASG thay thế thay vì recover.

---

### Slide 575 · CloudWatch Alarms – Composite Alarms
![Slide 575](images/slide-0575.png)

**🎙️ Theo bài giảng**
- Alarm thường chỉ gắn với **một metric**. Muốn kết hợp nhiều metric thì dùng **composite alarm**.
- Composite alarm theo dõi **trạng thái của nhiều alarm khác**, mỗi alarm con có thể dựa trên một metric riêng. Điều kiện kết hợp dùng `AND` hoặc `OR`, rất linh hoạt.
- Lợi ích chính: **giảm nhiễu cảnh báo**. Ví dụ: nếu CPU cao và network cũng cao thì không cần báo, chỉ báo khi CPU cao mà network thấp.
- Ví dụ trên slide: EC2 instance có alarm A (theo dõi CPU) và alarm B (theo dõi IOPS). Composite alarm được định nghĩa là A và B cùng ở trạng thái ALARM (điều kiện do mình tự định nghĩa), khi đó nó vào ALARM và có thể gửi SNS.
- Có thể sáng tạo nhiều kiểu kết hợp.

**➕ Bổ sung**
```
ALARM("CPU-High") AND ALARM("DiskIOPS-High")
```

**Mẹo thi:** "Giảm alarm noise", "kết hợp nhiều điều kiện" → composite alarm.

**Hiểu sâu hơn**
Alarm đơn lẻ dễ gây "bão cảnh báo": CPU cao có thể do traffic hợp lệ. Composite alarm đọc **trạng thái** của các alarm con (không đọc metric), kết hợp bằng `AND`, `OR`, `NOT`, rồi chỉ báo khi tổ hợp đúng. Composite alarm chỉ nên gắn action (SNS...), còn alarm con để im lặng.

**Ví dụ**
Trang web chỉ cần báo on-call khi lỗi 5xx cao và latency cao cùng lúc, còn bảo trì theo lịch thì không báo.
```
ALARM("ALB-5xx-High") AND ALARM("Latency-High")
  AND NOT ALARM("MaintenanceWindow")
```

**Tình huống thi**
Đội ops nhận quá nhiều email vì 5 alarm khác nhau cùng kích hoạt khi một sự cố xảy ra. Đáp án: composite alarm gom các alarm, gửi một thông báo. Sai: tăng ngưỡng (bỏ sót sự cố thật); Anomaly Detection (giải bài toán ngưỡng, không giải bài toán gom alarm).

**So sánh**
| | Alarm thường | Composite alarm |
|---|---|---|
| Đầu vào | Một metric (hoặc metric math) | Trạng thái nhiều alarm |
| Mục tiêu | Phát hiện | Giảm nhiễu |

---

### Slide 576 · CloudWatch Anomaly Detection
![Slide 576](images/slide-0576.png)

**🎙️ Theo bài giảng**
- Phân tích metrics để xác định **baseline bình thường**, rồi dùng thuật toán machine learning để lộ ra điểm bất thường.
- Dựa trên giá trị quá khứ, nó tự tạo mô hình về giá trị mong đợi, và chỉ ra điểm nào lệch khỏi khoảng bình thường (quá cao hoặc quá thấp).
- Có thể tạo **alarm dựa trên giá trị kỳ vọng** của metric thay vì static threshold.
- Có thể **loại trừ** những khoảng thời gian hoặc sự kiện khỏi việc huấn luyện, khi dữ liệu ban đầu không chuẩn.

**➕ Bổ sung**
- Ví dụ: lượng request web đổi theo giờ và theo ngày trong tuần. Ngưỡng cố định báo sai lúc cao điểm hoặc bỏ sót lúc thấp điểm; dải động xử lý tốt hơn.

**Mẹo thi:** "Metric có tính chu kỳ, không biết đặt ngưỡng" → Anomaly Detection.

**Hiểu sâu hơn**
Anomaly Detection huấn luyện mô hình trên tối đa khoảng hai tuần dữ liệu, học theo mẫu theo giờ, ngày, tuần, rồi vẽ **band** (dải kỳ vọng). Alarm so sánh giá trị với band (ví dụ `GreaterThanUpperThreshold`), không dùng số cố định. Mô hình tự cập nhật theo thời gian.

**Ví dụ**
Trang thương mại điện tử có traffic cao 20h-22h và thấp ban đêm. Một ngưỡng cố định 1000 req/phút vừa báo giả ban ngày vừa bỏ sót tăng đột biến lúc 3h sáng (traffic 300 là bất thường). Band theo giờ phát hiện cả hai.

**Tình huống thi**
Metric có tính mùa vụ, đội không biết đặt ngưỡng, yêu cầu ít công sức vận hành. Đáp án: alarm dùng anomaly detection model. Sai: tự viết Lambda tính trung bình; static threshold; dùng Contributor Insights (tìm top-N, không dự đoán).

**Bẫy thường gặp**
- Có thể loại các khoảng như đợt khuyến mãi hay sự cố cũ khỏi huấn luyện, nếu không mô hình học luôn dữ liệu xấu.
- Nó hợp với metric có mẫu lặp; metric ngẫu nhiên thì ít hiệu quả.

---

## Bài 127 – CloudWatch Container Insights

### Slide 577 · CloudWatch Container Insights
![Slide 577](images/slide-0577.png)

**🎙️ Theo bài giảng**
- Thu thập, gom và tóm tắt **metrics và logs của container** từ ứng dụng containerized và microservices.
- Hỗ trợ ECS, Fargate, EKS và Red Hat OpenShift on AWS, tức gần như mọi dịch vụ container của AWS.
- Lấy các số liệu như CPU, memory, task, service, network utilization, disk usage về CloudWatch, nên có thêm metrics và logs mới.
- **Không cần sidecar** để giám sát container.
- Bật được ở **cấp account**, hoặc lúc tạo cluster (cấp cluster).

**➕ Bổ sung**
**Mẹo thi:** "Giám sát CPU/memory của container ECS/EKS, ít công sức nhất" → Container Insights.

**Hiểu sâu hơn**
Giám sát container khó vì container sống ngắn, nhiều và đổi IP liên tục. Container Insights tự gom performance metrics (CPU, memory, network, disk, restart...) và performance log event (dạng embedded metric format) vào CloudWatch, nhóm theo cluster, service, pod. Không cần chạy sidecar monitoring riêng cho mỗi task.

**Ví dụ**
```
ECS Fargate task -> Container Insights -> CloudWatch metrics (namespace ECS/ContainerInsights)
                                       -> log group /aws/ecs/containerinsights/<cluster>/performance
```
Bật cho một cluster ECS:
```bash
aws ecs update-cluster-settings --cluster my-cluster \
  --settings name=containerInsights,value=enabled
```

**Tình huống thi**
Đội chạy 50 service trên ECS Fargate, muốn thấy CPU/memory từng service và đặt alarm, ít công sức nhất. Đáp án: bật Container Insights. Sai: chạy sidecar CloudWatch agent trong mỗi task (nhiều việc, và Fargate không cho cài agent lên host); dựng Prometheus tự quản lý.

**Bẫy thường gặp**
Container Insights thu thập metric, log. Muốn trace request giữa các service thì cần X-Ray hay Application Signals.

---

### Slide 578 · CloudWatch Container Insights
![Slide 578](images/slide-0578.png)

**🎙️ Theo bài giảng**
- Mặc định có metrics ở mức **cluster** và **service**.
- Bật **enhanced observability** thì có thêm metrics ở mức **task** và **container**.
- Use case: tài nguyên dùng cao, vấn đề throttling, vấn đề hiệu năng.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai mức chi tiết: bản chuẩn cho cluster và service, bản **enhanced observability** thêm task, container (và với EKS thêm pod, node, và các metric kiểu control plane). Enhanced giúp tìm đúng container gây nghẽn, nhưng lượng metric tăng nên chi phí cao hơn.

**Ví dụ**
Service `checkout` có 20 task, CPU service trung bình 45% nên trông ổn. Với enhanced observability bạn thấy 2 task chạm 100% CPU và bị throttling, vì load balancer chia không đều. Metric ở mức service che mất điều đó.

**Tình huống thi**
Cần biết container nào trong task đang dùng memory vượt giới hạn. Đáp án: bật enhanced observability của Container Insights (mức task/container). Sai: metric mặc định mức service (không đủ chi tiết); CloudTrail (không đo tài nguyên).

**So sánh**
| Mức | Chuẩn | Enhanced |
|---|---|---|
| Cluster, service | Có | Có |
| Task, container | Không | Có |

---

### Slide 579 · Container Insights for Amazon EKS
![Slide 579](images/slide-0579.png)

**🎙️ Theo bài giảng**
- Mục tiêu: giám sát cluster, node, pod của EKS mà **không phải tự chạy stack giám sát**.
- Cài **add-on CloudWatch Observability** cho EKS. Nó chạy trên mọi worker node: **CloudWatch agent** lo metrics, **Fluent Bit** lo logs. Pod gửi dữ liệu tới hai agent này.
- Metrics vào CloudWatch Metrics, namespace `ContainerInsights`. Logs vào CloudWatch Logs.
- Vì là CloudWatch metrics nên đặt được alarm, ví dụ CPU của pod > 80% thì báo SNS.
- **Enhanced observability được bật mặc định.**

**➕ Bổ sung**
```bash
aws eks create-addon --cluster-name my-cluster \
  --addon-name amazon-cloudwatch-observability
```

**Hiểu sâu hơn**
Add-on `amazon-cloudwatch-observability` triển khai hai thành phần dạng DaemonSet: **CloudWatch agent** (metrics) và **Fluent Bit** (logs), mỗi worker node một bản. Đây là cách AWS tránh việc bạn phải tự dựng stack Prometheus + Grafana + EFK cho mục tiêu giám sát cơ bản.

**Ví dụ**
```
Pod -> kubelet/cAdvisor -> CloudWatch agent (DaemonSet) -> CloudWatch Metrics (ContainerInsights)
Pod stdout -> Fluent Bit (DaemonSet)                    -> CloudWatch Logs
```
Node cần quyền IAM (ví dụ managed policy `CloudWatchAgentServerPolicy`) hoặc dùng IRSA / EKS Pod Identity cho add-on.

**Tình huống thi**
Cụm EKS cần metrics pod và logs trong CloudWatch, ít vận hành nhất, không sửa app. Đáp án: cài add-on CloudWatch Observability. Sai: sửa mỗi app để dùng SDK gửi log; tự dựng Elasticsearch.

**Bẫy thường gặp**
- Thiếu quyền IAM cho agent là nguyên nhân phổ biến khiến không thấy dữ liệu.

---

## Bài 128 – CloudWatch RUM & Synthetics vs RUM

### Slide 580 · CloudWatch Synthetics Canary
![Slide 580](images/slide-0580.png)

**🎙️ Theo bài giảng** *(phần này được giảng ở cuối Bài 126)*
- Canary là một **script chạy health check** lên API, URL, website của bạn. Script tái hiện thao tác thật của khách hàng bằng code, để tìm lỗi **trước khi khách bị ảnh hưởng**.
- CloudWatch chạy đều đặn; bạn kiểm tra availability, latency của endpoint, lưu được dữ liệu thời gian tải và ảnh chụp giao diện.
- Ví dụ trên slide: API chạy trên EC2 ở `us-east-1`, user vào qua Route 53. Canary mỗi 1 phút gọi API hoặc chạy một chuỗi thao tác. Nếu instance phản hồi không tốt thì user cũng có thể gặp lỗi tương tự.
- Nó phát hiện không chỉ lúc app **sập** mà cả lúc app **trả kết quả sai**.
- Khi đó kích hoạt CloudWatch alarm, rồi alarm gọi Lambda cập nhật DNS record ở Route 53, chuyển traffic sang EC2 thứ hai không bị lỗi.
- Script viết bằng **Node.js hoặc Python**, truy cập một **Chrome headless** (không có UI, chỉ dùng API của Chrome).
- Chạy **một lần** hoặc **theo lịch**. Đây là một bài test đầy đủ với dashboard và bản tóm tắt ngay trong CloudWatch.
- Tích hợp với CloudWatch Alarms.

**➕ Bổ sung**
**Mẹo thi:** Canary bắt được trường hợp "server còn sống nhưng trả kết quả sai", điều mà health check đơn giản bỏ sót.

**Hiểu sâu hơn**
Giám sát thông thường (alarm CPU) chỉ biết hạ tầng sống hay chết. Canary giả lập người dùng: đăng nhập, thêm giỏ hàng, thanh toán. Nó chạy bằng Lambda (runtime Synthetics) từ trong AWS, định kỳ (tối thiểu mỗi phút). Kết quả thành công/thất bại thành metric `SuccessPercent`, từ đó đặt alarm.

**Ví dụ**
```
EventBridge schedule 1 phút -> Canary (Lambda + headless Chrome)
   -> GET https://api.example.com/health, kiểm tra body có "ok"
   -> SuccessPercent < 100 -> Alarm -> Lambda cập nhật Route 53 / SNS
```

**Tình huống thi**
API trả HTTP 200 nhưng nội dung rỗng do lỗi database, Route 53 health check vẫn báo healthy. Cần phát hiện trước khi khách báo. Đáp án: CloudWatch Synthetics canary kiểm tra nội dung phản hồi. Sai: ALB health check (chỉ kiểm tra mã trả về/đường dẫn đơn giản); RUM (chỉ có dữ liệu khi có người thật vào).

**Bẫy thường gặp**
Canary chạy cả khi không có traffic (đêm khuya), nên phát hiện lỗi sớm; RUM thì không.

---

### Slide 581 · CloudWatch Synthetics Canary Blueprints
![Slide 581](images/slide-0581.png)

**🎙️ Theo bài giảng**
Blueprint giúp bắt đầu nhanh:
- **Heartbeat Monitor**: tải một URL, lưu ảnh chụp và file HTTP archive.
- **API Canary**: test thao tác đọc và ghi cơ bản của REST API.
- **Broken Link Checker**: kiểm tra mọi link trong URL đang test.
- **Visual Monitoring**: so ảnh chụp lúc chạy canary với ảnh baseline.
- **Canary Recorder**: ghi lại thao tác của bạn trên website rồi tự sinh script, dùng cùng CloudWatch Synthetics Recorder.
- **GUI Workflow Builder**: xác nhận các thao tác thực hiện được trên trang, ví dụ test trang có form đăng nhập.

**➕ Bổ sung**
**Hiểu sâu hơn**
Blueprint là script mẫu tạo sẵn, bạn chỉ điền URL hoặc endpoint. Chọn blueprint theo câu hỏi bạn muốn trả lời: "trang còn sống?", "API đọc/ghi đúng?", "có link chết?", "giao diện có đổi bất ngờ?", "luồng đăng nhập chạy được?".

**Ví dụ**
| Cần | Blueprint |
|---|---|
| Kiểm tra trang chủ tải được mỗi 5 phút | Heartbeat Monitor |
| Kiểm tra `POST /orders` rồi `GET /orders/{id}` | API Canary |
| Quét link hỏng trước khi release marketing | Broken Link Checker |
| Phát hiện CSS hỏng sau deploy | Visual Monitoring |
| Đăng nhập, rồi bấm nút | GUI Workflow Builder |

**Tình huống thi**
Sau mỗi lần deploy, giao diện đôi khi vỡ bố cục mà server vẫn trả 200. Đáp án: Synthetics với Visual Monitoring so ảnh chụp với baseline. Sai: alarm 5xx (không có lỗi 5xx); CloudWatch RUM (phản ứng sau khi người dùng đã gặp).

**Mẹo**
Canary chạy trong VPC được nếu cần test endpoint nội bộ.

---

### Slide 582 · CloudWatch RUM (Real User Monitoring)
![Slide 582](images/slide-0582.png)

**🎙️ Theo bài giảng**
- Câu hỏi RUM trả lời: website nhanh và ít lỗi đến mức nào với **người dùng thật**, ở mọi trình duyệt và quốc gia?
- Sau khi app đã deploy, bạn thêm một **đoạn JavaScript** vào web app. Nó thu dữ liệu phiên thật: thời gian tải trang, lỗi JavaScript và HTTP.
- Dữ liệu được chia theo **browser, thiết bị, quốc gia** và gửi về CloudWatch, nên có dữ liệu sử dụng thực tế sau khi deploy.
- Nếu một trang rất chậm, có thể **đối chiếu với trace X-Ray** của backend; mọi thứ được tích hợp.
- Đây là giám sát ngay trên trình duyệt của người dùng thật.

**➕ Bổ sung**
**Hiểu sâu hơn**
Lab test không phản ánh mạng 3G ở Brazil hay Safari cũ. RUM đưa snippet JavaScript vào trang, thu **dữ liệu phiên thật**: Core Web Vitals (thời gian tải, độ ổn định), lỗi JS, lỗi HTTP, theo trình duyệt/thiết bị/quốc gia. Dữ liệu qua app monitor, xác thực bằng Cognito identity pool (thường dùng để cấp quyền gửi dữ liệu).

**Ví dụ**
Sau khi release, tỉ lệ rời trang tăng. RUM cho thấy trang checkout tải 8 giây chỉ trên Android Chrome ở Ấn Độ do một file JS nặng. Đối chiếu trace X-Ray để thấy API backend cũng chậm ở khu vực đó.

**Tình huống thi**
Cần hiểu trải nghiệm thật của người dùng trên từng trình duyệt, quốc gia của web app đã chạy. Đáp án: CloudWatch RUM. Sai: Synthetics (giả lập, không phải người thật); Container Insights (không liên quan trình duyệt); VPC Flow Logs.

**Bẫy thường gặp**
RUM cần thêm snippet vào trang, nên chỉ áp dụng cho web app bạn kiểm soát được mã nguồn.

---

### Slide 583 · CloudWatch Synthetics vs RUM
![Slide 583](images/slide-0583.png)

**🎙️ Theo bài giảng**
- **Cách làm**: Synthetics là canary script chạy theo lịch từ các vị trí chọn trước. RUM là JS snippet trong web app thu phiên của người dùng thật.
- **Khi nào có dữ liệu**: Synthetics chạy trước khi ra mắt, không cần traffic, 24/7, dùng traffic test. RUM chỉ có dữ liệu khi có người thật truy cập.
- **Tìm được gì**: Synthetics thấy downtime, luồng người dùng bị hỏng, latency, chứng chỉ sắp hết hạn. RUM thấy trang chậm, lỗi JavaScript và HTTP theo browser, thiết bị, quốc gia.
- **Từ khóa thi**: muốn phát hiện vấn đề trước khi khách nhận ra, chủ động (proactive) → **Synthetics**. Muốn giám sát trải nghiệm người dùng thật, mang tính phản ứng (reactive) → **RUM**.
- Hai dịch vụ bổ sung nhau, nhiều kiến trúc dùng cả hai: Synthetics cho availability, RUM cho trải nghiệm thật.

**➕ Bổ sung**
**Hiểu sâu hơn**
Nhớ thế này: Synthetics giống nhân viên kiểm tra thử cửa hàng mỗi sáng trước khi mở; RUM giống camera ghi lại khách thật mua hàng. Một bên chủ động, tổng hợp, luôn chạy. Bên kia thụ động, thật, chỉ có khi có khách.

**Ví dụ**
Trang thương mại điện tử: Synthetics canary kiểm tra luồng thanh toán mỗi phút kể cả 3h sáng, để tìm lỗi trước giờ cao điểm. RUM theo dõi trải nghiệm khách thật lúc cao điểm, phát hiện trang chậm trên một số trình duyệt.

**Tình huống thi**
App sắp ra mắt, chưa có người dùng, cần kiểm thử luồng đăng nhập liên tục và cảnh báo sớm. Đáp án: Synthetics. Sai: RUM, vì chưa có người dùng thật nên không có dữ liệu.

**So sánh**
| | Synthetics | RUM |
|---|---|---|
| Nguồn dữ liệu | Script giả lập | Người dùng thật |
| Cần traffic | Không | Có |
| Từ khóa thi | proactive, trước khi khách thấy | real user, theo browser/quốc gia |
| Cài đặt | Tạo canary | JS snippet trong web |

---

## Bài 129 – CloudWatch Application Signals & SLOs

### Slide 584 · CloudWatch Application Signals
![Slide 584](images/slide-0584.png)

**🎙️ Theo bài giảng**
- Câu hỏi cần trả lời: service hoặc API call nào đang chậm hay lỗi, và vì sao. Đây là **APM** (Application Performance Monitoring) tích hợp sẵn trong CloudWatch.
- Dịch vụ của bạn chạy trên EKS, ECS, EC2, Lambda, được auto-instrument bằng **OpenTelemetry**, không đổi code. Dữ liệu gửi vào Application Signals, vẽ ra **service map** với request, latency, lỗi theo từng service và API. Nó xây trên nền X-Ray, tức là "một tầng cao hơn".
- Trên service map có thể đặt **SLO**, ví dụ P99 latency của service Orders dưới 500 ms, và xem có bao nhiêu lỗi.
- Phân biệt: **X-Ray** là phân tích ở mức từng request, drill down vào một trace để hiểu vì sao một service lỗi. **Application Signals** trả lời "service hoặc API của tôi có khỏe không, có đạt mục tiêu về lỗi, uptime không?". Hai thứ bổ sung nhau nhưng khác nhau.
- Giao diện giống X-Ray nhưng xoay quanh service và hiển thị SLO.

**➕ Bổ sung**
| | X-Ray | Application Signals |
|---|---|---|
| Mức | Từng request (trace) | Từng service/API, có SLO |

**Hiểu sâu hơn**
Application Signals tự thu telemetry (metrics, traces, logs) từ app đã được instrument bằng OpenTelemetry, rồi tính sẵn ba chỉ số vàng cho mỗi service và operation: **Latency, Error, Fault/Request volume**. Bạn không phải tự dựng dashboard hay viết metric math. Với EKS, bật qua add-on CloudWatch Observability; với EC2/ECS có agent riêng; Lambda dùng layer.

**Ví dụ**
```
Service map:  web-frontend -> orders-api -> payments -> DynamoDB
                               (P99 = 1.8s, lỗi 4%)  <- điểm nóng
```
Nhìn bản đồ thấy `orders-api` chậm, bấm vào xem operation `POST /orders` và trace liên quan.

**Tình huống thi**
Đội SRE muốn một góc nhìn mức service về độ khỏe và đạt SLO, auto-instrument, không đổi code. Đáp án: CloudWatch Application Signals. Sai: chỉ X-Ray (mức trace, không có SLO); Container Insights (thu hạ tầng, không phải APM).

**So sánh**
| | Container Insights | X-Ray | Application Signals |
|---|---|---|---|
| Trả lời | Container dùng bao nhiêu CPU? | Request này chậm ở đâu? | Service/API có đạt SLO? |

---

### Slide 585 · CloudWatch Application Signals
![Slide 585](images/slide-0585.png)

**🎙️ Theo bài giảng**
Slide chỉ có ảnh minh họa và link blog; thầy không giảng riêng cho slide này.

---

### Slide 586 · Application Signals – SLOs
![Slide 586](images/slide-0586.png)

**🎙️ Theo bài giảng**
- Ý tưởng: thống nhất mức độ tin cậy "đủ tốt" và được cảnh báo trước khi người dùng khổ sở.
- **SLI** (service level indicator): thứ bạn đo, ví dụ % request nhanh hơn 300 ms.
- **SLO** (service level objective): mục tiêu cho SLI, ví dụ 99,9% request trong 30 ngày phải dưới 300 ms.
- **Error budget**: SLO được phép hỏng bao lâu. Ví dụ 0,1% tương đương khoảng 43 phút trong 30 ngày được ở trạng thái lỗi.
- Alarm đặt theo **tốc độ tiêu hao budget**. Nếu xu hướng xấu thì bạn nhận cảnh báo.
- Application Signals cho giám sát theo hướng service, rất hữu ích khi có SLI/SLO, đặc biệt khi bạn công bố chúng với khách hàng.

**➕ Bổ sung**
| Thuật ngữ | Ví dụ |
|---|---|
| SLI | % request nhanh hơn 300 ms |
| SLO | 99,9% trong 30 ngày |
| Error budget | 0,1% ≈ 43 phút / 30 ngày |

**Mẹo thi:** "Đặt mục tiêu độ tin cậy cho service và cảnh báo khi sắp vi phạm" → Application Signals SLO.

**Hiểu sâu hơn**
SLI là số đo thật, SLO là lời hứa, error budget là phần "được phép hỏng". Công thức: budget = 100% - SLO. SLO 99,9% trong 30 ngày = 0,1% × 43.200 phút ≈ 43 phút. Khi budget cạn, đội ngừng ra tính năng mới để ưu tiên ổn định. **Burn rate** cho biết bạn đang tiêu budget nhanh bao nhiêu: burn rate 10 nghĩa là budget sẽ cạn sau 1/10 thời hạn.

**Ví dụ**
SLI: tỉ lệ request `/checkout` thành công dưới 300 ms. SLO: 99,9% trên cửa sổ 30 ngày. Sau 5 ngày đã tiêu 60% budget, alarm burn rate báo ngay dù SLO tổng chưa vi phạm.

**Tình huống thi**
Công ty cam kết với khách 99,9% availability và muốn cảnh báo sớm khi đang tiêu budget quá nhanh. Đáp án: SLO trong Application Signals với alarm burn rate. Sai: alarm CPU > 80% (không liên quan cam kết); canary riêng (đo availability nhưng không có budget, burn rate).

**Bẫy thường gặp**
| SLA | SLO |
|---|---|
| Hợp đồng với khách, có phạt | Mục tiêu nội bộ, thường chặt hơn SLA |

---

## Bài 130 – CloudWatch Logs

### Slide 587 · AWS CloudWatch Logs – Sources
![Slide 587](images/slide-0587.png)

**🎙️ Theo bài giảng**
- Thầy nói CloudWatch Logs rất quan trọng với kỳ thi SA Pro, nên cần biết log vào bằng cách nào.
- Tự gửi: **SDK**, **CloudWatch Logs agent**, **CloudWatch Unified agent**.
- Qua tích hợp dịch vụ AWS:
  - Elastic Beanstalk gom log ứng dụng gửi thẳng vào.
  - ECS có log driver gom log từ container.
  - Lambda tích hợp trực tiếp, cho toàn bộ log của function.
  - VPC Flow Logs gửi được vào CloudWatch.
  - API Gateway (access logs).
  - CloudTrail, theo filter bạn đặt.
  - Route 53: log các DNS query.
- Agent cài được trên EC2, và cả VM on-premises hay bất kỳ server nào có log muốn gửi.

**➕ Bổ sung**
**Mẹo thi:** Cần log on-premises vào CloudWatch → cài agent trên server đó.

**Hiểu sâu hơn**
CloudWatch Logs là điểm đến chung. Nhóm nguồn theo cách vào: (1) **agent/SDK** trên máy bạn, (2) **dịch vụ AWS tự ghi** nếu bật (Lambda, ECS `awslogs` driver, API Gateway, VPC Flow Logs, Route 53 query logging, CloudTrail), (3) **Beanstalk** gửi log khi bật streaming. Lambda cần role có quyền `logs:CreateLogGroup`, `logs:CreateLogStream`, `logs:PutLogEvents`.

**Ví dụ**
```
EC2 / on-prem  -> CloudWatch agent  --\
ECS (awslogs)  ------------------------>  CloudWatch Logs
Lambda, API GW, VPC Flow Logs, Route53 -/
```
Task definition ECS:
```json
"logConfiguration": { "logDriver": "awslogs",
  "options": { "awslogs-group": "/ecs/app", "awslogs-region": "us-east-1",
               "awslogs-stream-prefix": "web" } }
```

**Tình huống thi**
Cần đưa log ứng dụng từ server on-premises vào CloudWatch Logs. Đáp án: cài CloudWatch agent (unified agent) với credentials/role phù hợp (ví dụ qua SSM hybrid activation hoặc IAM user). Sai: "Lambda lấy log từ server" (Lambda không với tới server); Kinesis Data Firehose trực tiếp (vẫn cần thứ gì đó đẩy log lên).

---

### Slide 588 · CloudWatch Logs
![Slide 588](images/slide-0588.png)

**🎙️ Theo bài giảng**
- **Log group**: tên tùy ý, thường đại diện một ứng dụng. **Log stream** nằm trong group, là các thể hiện log của ứng dụng: file log, container...
- **Retention**: đặt từ 1 ngày đến 10 năm, hoặc không bao giờ hết hạn.
- Mã hóa **mặc định**; KMS key riêng là tùy chọn.
- Giá: chủ yếu tính theo **GB nhập vào (ingest)**, cộng GB-tháng lưu trữ.
- Có log class rẻ hơn tên **Infrequent Access**, dùng cho log hiếm khi truy vấn (rẻ hơn ở phần ingest).
- Có thể đưa log đi: **S3** (export), **Kinesis Data Streams**, **Amazon Data Firehose**, **Lambda**, **OpenSearch Service**.

**➕ Bổ sung**
**Mẹo thi:** Giảm chi phí log → đặt retention hợp lý, dùng IA class cho log ít đọc, export sang S3 để lưu lâu.

**Hiểu sâu hơn**
Cấu trúc: **log group** (đơn vị đặt retention, KMS, quyền, subscription) > **log stream** (một nguồn cụ thể) > log event. Retention mặc định là không bao giờ hết hạn, nên log phình ra và tốn tiền nếu bạn không đặt. Cài đặt nằm ở cấp log group.

**Ví dụ**
```bash
aws logs put-retention-policy --log-group-name /app/prod --retention-in-days 30
aws logs associate-kms-key --log-group-name /app/prod --kms-key-id <key-arn>
```
Kiến trúc lưu lâu giá rẻ: giữ 30 ngày ở CloudWatch để query nhanh, đồng thời subscription/export sang S3 rồi chuyển Glacier theo lifecycle.

**Tình huống thi**
Log tuân thủ phải giữ 7 năm, chi phí thấp, hiếm khi truy cập. Đáp án: export hoặc stream sang S3 (lifecycle sang Glacier), giữ retention ngắn trên CloudWatch. Sai: retention 10 năm trên CloudWatch Logs (đắt hơn nhiều); EBS volume lưu log.

**Bẫy thường gặp**
- KMS key riêng cần cho phép service `logs.<region>.amazonaws.com` trong key policy.
- Phí chính là ingest, nên log debug thừa là nguồn tốn tiền số một.

---

### Slide 589 · CloudWatch Logs Data Protection
![Slide 589](images/slide-0589.png)

**🎙️ Theo bài giảng**
- Mục tiêu: phát hiện và **che (mask)** dữ liệu nhạy cảm khi log được nạp vào CloudWatch Logs, cả at rest lẫn in transit. Phía sau dùng machine learning.
- Ví dụ trên slide: Lambda gửi log vào log group có **data protection policy** theo email. Dòng log "user đã đăng nhập bằng email foobar@example.com" sẽ hiện email thành dấu `*`.
- Policy phải chỉ định **data identifier**, ví dụ email. Có hơn 100 identifier cho các mẫu dữ liệu nhạy cảm phổ biến: email, mật khẩu, thẻ tín dụng, số an sinh xã hội... Bạn cũng tạo được **custom data identifier**.
- Có thể gửi **audit report** sang log group khác, S3 hoặc Kinesis Data Firehose.

**➕ Bổ sung**
**Hiểu sâu hơn**
Data protection policy gắn vào log group (hoặc cả account). Nó quét từng log event khi vào, dùng **managed data identifier** (pattern + ML cho email, số thẻ, khóa AWS secret key...) hoặc **custom data identifier** (regex của bạn, ví dụ mã nhân viên). Ba hành động: `Audit` (ghi finding), `Deidentify` (che bằng `*`), và có thể gửi audit sang đích.

**Ví dụ**
```json
{ "Name": "mask-email", "Version": "2021-06-01",
  "Statement": [
   { "Sid": "audit", "DataIdentifier": ["arn:aws:dataprotection::aws:data-identifier/EmailAddress"],
     "Operation": { "Audit": { "FindingsDestination": { "S3": { "Bucket": "audit-bkt" } } } } },
   { "Sid": "redact", "DataIdentifier": ["arn:aws:dataprotection::aws:data-identifier/EmailAddress"],
     "Operation": { "Deidentify": { "MaskConfig": {} } } } ] }
```

**Tình huống thi**
App ghi log chứa email và số thẻ của khách; cần che trước khi nhân viên xem và không sửa code. Đáp án: data protection policy trên log group. Sai: Amazon Macie (quét dữ liệu ở S3, không che log CloudWatch); sửa app để lọc (tốn công, dễ sót).

---

### Slide 590 · CloudWatch Logs Data Protection
![Slide 590](images/slide-0590.png)

**🎙️ Theo bài giảng**
- Được cảnh báo khi phát hiện dữ liệu nhạy cảm nhờ metric `LogEventsWithFindings`: tạo metric filter trên log group có policy, khi có finding (ví dụ email) thì CloudWatch alarm kích hoạt và gửi SNS.
- Dữ liệu nhạy cảm bị che ở **Logs Insights**, **metric filters** và **Logs subscription filters**.
- Chỉ user có quyền **unmask** (`logs:Unmask`) mới xem được bản gốc.

**➕ Bổ sung**
**Mẹo thi:** "Che PII trong log, chỉ vài người xem được bản gốc" → Data Protection Policy + quyền `logs:Unmask`.

**Hiểu sâu hơn**
Che dữ liệu chỉ ngăn xem, còn cần biết lúc nào dữ liệu nhạy cảm bị ghi để sửa nguồn gốc. CloudWatch phát metric `LogEventsWithFindings`; đặt alarm trên nó (qua metric filter hoặc metric của policy) để được báo. Quyền xem bản gốc tách biệt: `logs:Unmask` cấp cho nhóm hẹp như đội bảo mật.

**Ví dụ**
```json
{ "Effect": "Allow", "Action": "logs:Unmask",
  "Resource": "arn:aws:logs:us-east-1:111122223333:log-group:/app/prod:*" }
```
Dev bình thường chạy Logs Insights thấy `***`; analyst bảo mật có `logs:Unmask` thấy giá trị thật.

**Tình huống thi**
Muốn nhận SNS khi có PII lọt vào log, và chỉ nhóm bảo mật xem được bản gốc. Đáp án: data protection policy + alarm trên `LogEventsWithFindings` + cấp `logs:Unmask` có chọn lọc. Sai: bucket policy S3 (log chưa ở S3); SCP chặn xem (quá thô).

**Bẫy thường gặp**
Dữ liệu bị che ở Logs Insights, metric filter và subscription filter, nên đích downstream cũng nhận bản đã che.

---

### Slide 591 · CloudWatch Logs Metric Filter & Insights
![Slide 591](images/slide-0591.png)

**🎙️ Theo bài giảng**
- CloudWatch Logs dùng **filter expression**, kết quả tạo ra một metric (vì vậy gọi là metric filter).
- Ví dụ: tìm một IP cụ thể trong log và đếm số lần xuất hiện; hoặc đếm số lần chữ "ERROR" để biết khi nào app gặp quá nhiều lỗi.
- Metric filter dùng để kích hoạt alarm, từ đó có đủ tự động hóa.
- Muốn phân tích log trong CloudWatch thì dùng **Logs Insights** để query trực tiếp, và thêm query vào dashboard.
- Logs Insights có sẵn **sample queries**: ví dụ số exception mỗi 5 phút, danh sách log event không phải exception, hoặc query riêng cho Lambda, Route 53, VPC Flow Logs...

**➕ Bổ sung**
- Metric filter chỉ áp dụng cho log đến **sau khi** tạo filter, không xử lý ngược log cũ.
```
fields @timestamp, @message
| filter @message like /ERROR/
| stats count() by bin(5m)
```

**Hiểu sâu hơn**
**Metric filter** biến log thành số: khớp pattern thì tăng metric (đếm, hoặc lấy giá trị từ trường log). **Logs Insights** là truy vấn tương tác trên dữ liệu đã có (cả log cũ), tính tiền theo GB quét. Chọn: cần alarm liên tục → metric filter. Cần điều tra tức thời, ad hoc → Logs Insights.

**Ví dụ**
```bash
aws logs put-metric-filter --log-group-name /app/prod \
  --filter-name Errors --filter-pattern "ERROR" \
  --metric-transformations metricName=ErrorCount,metricNamespace=MyApp,metricValue=1
```
Sau đó alarm `ErrorCount >= 10` trong 5 phút → SNS. Query điều tra:
```
filter @message like /timeout/
| stats count() by bin(1m)
```

**Tình huống thi**
Cần alarm khi chữ "OutOfMemoryError" xuất hiện trong log ứng dụng. Đáp án: metric filter + CloudWatch alarm. Sai: Logs Insights (không tạo alarm trực tiếp); Athena trên S3 (không gần real-time).

**Bẫy thường gặp**
Metric filter không áp dụng ngược; Logs Insights không phát alarm (có thể dùng kết quả để dựng dashboard).

---

### Slide 592 · CloudWatch Contributor Insights
![Slide 592](images/slide-0592.png)

**🎙️ Theo bài giảng**
- Phân tích log để tạo chuỗi thời gian về dữ liệu của các **contributor**: top-N contributor, tổng số contributor khác nhau và mức dùng của họ.
- Giúp tìm "top talkers" trên mạng, hiểu ai đang ảnh hưởng hiệu năng hệ thống.
- Chạy trên mọi log do AWS tạo, như VPC Flow Logs, DNS...
- Ví dụ: tìm host xấu, người dùng mạng nặng nhất (VPC Flow Logs → CloudWatch Logs → Contributor Insights → top 10 IP gửi nhiều traffic nhất, rồi xét xem là bên tốt hay xấu), hoặc nhìn DNS để tìm URL sinh nhiều lỗi nhất.
- Thầy dặn: thấy "top 10 contributor" hay "top whatever" thì nghĩ tới Contributor Insights.
- Tự viết rule từ đầu, hoặc dùng rule mẫu của AWS (nền tảng vẫn là CloudWatch Logs). Cũng có rule dựng sẵn để phân tích metrics từ các dịch vụ AWS khác.

**➕ Bổ sung**
**Hiểu sâu hơn**
Contributor Insights đọc log JSON hoặc log theo định dạng cố định, nhóm theo **key** bạn chọn (ví dụ `srcaddr`, `clientIp`) rồi xếp hạng theo số lần xuất hiện hoặc tổng giá trị. Câu hỏi nó trả lời: "ai/cái gì chiếm nhiều nhất?".

**Ví dụ**
```
VPC Flow Logs -> CloudWatch Logs -> Rule: key=srcaddr, aggregate=sum(bytes)
   -> Top 10 IP nguồn gửi nhiều byte nhất
```
Một sự cố băng thông: Contributor Insights cho thấy 1 IP chiếm 70% traffic, có thể là bot hay backup chạy sai giờ.

**Tình huống thi**
Cần tìm 10 người dùng/IP tạo nhiều lỗi nhất từ log truy cập. Đáp án: Contributor Insights. Sai: metric filter (đếm tổng, không xếp hạng theo key); X-Ray (theo dõi request, không xếp hạng IP).

**So sánh**
| Công cụ | Dùng khi |
|---|---|
| Metric filter | Đếm một mẫu, đặt alarm |
| Logs Insights | Truy vấn ad hoc |
| Contributor Insights | Top-N theo key |

---

### Slide 593 · CloudWatch Logs – S3 Export
![Slide 593](images/slide-0593.png)

**🎙️ Theo bài giảng**
- Dùng khi muốn phân tích log bằng công cụ riêng, nên phải export ra ngoài. Có tính năng riêng đưa log sang S3.
- Bucket phải mã hóa: hỗ trợ **SSE-S3 (AES-256)** và **SSE-KMS**.
- Log có thể mất tới **12 giờ** mới sẵn sàng để export.
- Không tự động, phải gọi API **`CreateExportTask`**.
- **Không near-real-time, không real-time.** Muốn gần thời gian thực thì dùng **Logs Subscriptions**.

**➕ Bổ sung**
```bash
aws logs create-export-task --log-group-name my-app \
  --from 1700000000000 --to 1700086400000 \
  --destination my-bucket --destination-prefix logs
```
**Mẹo thi:** Bẫy hay gặp là chọn "export to S3" cho yêu cầu near-real-time. Đáp án đúng là subscription filter + Firehose.

**Hiểu sâu hơn**
Export task là thao tác batch, một lần, sao chép log của một khoảng thời gian ra S3. Bucket phải cho phép `logs.<region>.amazonaws.com` ghi (bucket policy). Mỗi lúc chỉ một export task đang chạy trên một account. Nó phù hợp lưu trữ, không phải streaming.

**Ví dụ**
Cuối tháng, đội kiểm toán cần log tháng trước ở S3 để Athena phân tích:
```
CloudWatch Logs --(CreateExportTask, batch)--> S3 --> Athena
```
Cần liên tục? Dùng subscription filter → Firehose → S3 (gần real-time), tự động.

**Tình huống thi**
Log phải có trong S3 với độ trễ vài phút để phân tích. Đáp án: subscription filter + Firehose. Sai: `CreateExportTask` (có thể trễ tới 12 giờ và phải gọi thủ công); Lambda cron gọi export mỗi 5 phút (vẫn chậm, dễ trùng).

**Bẫy thường gặp**
Export không phải real-time hay near-real-time, và không tự chạy lại; SSE-KMS bucket cần quyền KMS phù hợp. Bucket mã hóa theo bài giảng: SSE-S3 hoặc SSE-KMS.

---

### Slide 594 · CloudWatch Logs Subscriptions
![Slide 594](images/slide-0594.png)

**🎙️ Theo bài giảng**
- Gắn **subscription filter** vào log group để lọc loại log cần, rồi gửi tới nhiều đích:
  - **Lambda do AWS quản lý** đẩy log vào OpenSearch theo thời gian thực. Bạn cũng có thể viết **Lambda riêng** và làm gì tùy ý trong thời gian thực.
  - **Amazon Data Firehose**: gửi near real time vào S3 hoặc OpenSearch.
  - **Kinesis Data Streams**: từ đó dùng Firehose, Managed Service for Apache Flink, EC2 chạy KCL, hoặc Lambda.
- Chọn Firehose hay Lambda cho OpenSearch/S3: nếu yêu cầu **real-time** thì phải Lambda. Nếu chấp nhận trễ khoảng một phút (near real time) thì Firehose thường tốt hơn: rẻ hơn một chút và scale tốt hơn.

**➕ Bổ sung**
**Mẹo thi:** "Log vào OpenSearch gần thời gian thực" → subscription filter. "Real-time nhiều consumer" → Kinesis Data Streams. "Lưu S3 gần thời gian thực" → Firehose.

**Hiểu sâu hơn**
Subscription filter là bộ lọc gắn vào log group, đẩy log event khớp tới đích gần real-time. Mỗi log group có số lượng subscription filter bị giới hạn nhỏ (thường chỉ 2), nên cần thiết kế trước. Đích gồm Kinesis Data Streams, Firehose, Lambda (và OpenSearch qua Lambda/Firehose).

**Ví dụ**
```bash
aws logs put-subscription-filter --log-group-name /app/prod \
  --filter-name toFirehose --filter-pattern "" \
  --destination-arn arn:aws:firehose:us-east-1:111122223333:deliverystream/logs-to-s3 \
  --role-arn arn:aws:iam::111122223333:role/CWLtoFirehose
```
```
Logs -> Subscription filter -> Kinesis Data Streams -> (Flink | Lambda | Firehose -> S3)
```

**Tình huống thi**
Cần log trong OpenSearch gần real-time, rẻ và dễ scale, chấp nhận trễ ~1 phút. Đáp án: subscription filter → Firehose → OpenSearch. Sai: export S3 (chậm, thủ công); Lambda tự viết (thừa nếu Firehose đủ). Nếu cần real-time thật sự thì Lambda hoặc Kinesis Data Streams.

**So sánh**
| Đích | Đặc điểm |
|---|---|
| Firehose | Near real time (đệm), S3/OpenSearch, ít vận hành |
| Kinesis Data Streams | Real-time, nhiều consumer |
| Lambda | Xử lý riêng tùy ý, real-time |

---

### Slide 595 · CloudWatch Logs Aggregation – Multi-Account & Multi Region
![Slide 595](images/slide-0595.png)

**🎙️ Theo bài giảng**
- Kiến trúc rất phổ biến để gom log đa account, đa region.
- Mỗi account/region có CloudWatch Logs kèm subscription filter, gửi vào một **Kinesis Data Stream** ở account logging trung tâm. Slide có account A region 1, account B region 2 và account B region 3.
- Từ stream đó, bạn định nghĩa **Firehose** để đổ near real time vào **S3** trong account bảo mật/logging trung tâm.

**➕ Bổ sung**
- Cross-account cần một *destination* ở account nhận kèm resource policy cho phép account gửi.
- Đây là cách gom log dạng "đẩy dữ liệu" (có sao chép). So với Cross-Account Observability ở bài sau: nó chỉ xem tập trung, không sao chép.

**Hiểu sâu hơn**
Quy trình cross-account: account nhận tạo **Kinesis Data Stream** và một **log destination** kèm access policy cho phép account nguồn; account nguồn tạo subscription filter trỏ tới destination ARN. Cách này dùng khi bạn **thật sự cần sao chép** log về một chỗ để lưu và phân tích.

**Ví dụ**
```
Acct A (us-east-1) logs -\
Acct B (eu-west-1) logs --+-> Subscription -> Destination -> Kinesis DS (acct log-archive)
Acct B (ap-south-1) logs -/                                   -> Firehose -> S3 (Object Lock)
```
Destination policy ví dụ:
```json
{ "Effect": "Allow", "Principal": { "AWS": ["111122223333", "444455556666"] },
  "Action": "logs:PutSubscriptionFilter", "Resource": "arn:aws:logs:us-east-1:999999999999:destination:central" }
```

**Tình huống thi**
Công ty cần giữ bản sao log của mọi account ở account bảo mật, không sửa được. Đáp án: subscription → Kinesis → Firehose → S3 (có thể bật Object Lock). Sai: Cross-Account Observability (không sao chép dữ liệu, không thay thế lưu trữ lâu dài).

---

## Bài 131 – CloudWatch Cross-Account Observability

### Slide 596 · CloudWatch Cross-Account Observability
![Slide 596](images/slide-0596.png)

**🎙️ Theo bài giảng**
- Thầy nói phần này **được hỏi nhiều trong đề thi**.
- Cho phép xem metrics, logs, traces của **mọi account tại một nơi**.
- Có một **monitoring account** chứa **sink**; dashboard, alarm, Logs Insights gom hết ở đây. Các source account được **link** vào.
- Dùng **AWS Organizations** thì account mới được link tự động.
- Dữ liệu **không được sao chép**, vẫn nằm ở source account; monitoring account chỉ để xem tất cả cùng lúc.
- Thiết lập **theo từng Region**: muốn có ở region nào phải bật ở region đó. Cách bật cho mọi region: dùng **CloudFormation StackSets**.

**➕ Bổ sung**
| | Cross-Account Observability | Subscription filter + Firehose/S3 |
|---|---|---|
| Dữ liệu | Không sao chép | Sao chép về nơi tập trung |
| Dùng để | Xem, tìm kiếm, alarm tập trung | Lưu lâu, phân tích, đưa vào hệ thống khác |

**Hiểu sâu hơn**
Bạn tạo **sink** ở monitoring account, rồi mỗi source account tạo **link** tới sink đó và chọn loại dữ liệu chia sẻ (metrics, logs, traces). Sau khi link, người ở monitoring account mở dashboard, query Logs Insights, xem trace của mọi account như thể cùng một account. Dữ liệu vẫn ở source, nên không tốn công đồng bộ hay trả phí lưu trữ hai lần.

**Ví dụ**
```
Org: 40 account dev/stage/prod
Monitoring account (sink) <== link ==  mỗi source account
   -> 1 dashboard, 1 alarm xem CPU của tất cả account
```
Trải ra mọi region: dùng CloudFormation StackSets để tạo link.

**Tình huống thi**
Cần xem metrics, logs, traces của 40 account trên một dashboard, ít vận hành, account mới tự thêm. Đáp án: CloudWatch Cross-Account Observability + Organizations. Sai: Kinesis + Firehose gom log (chỉ có log, tốn công); chia sẻ role cross-account và đổi qua lại (không có góc nhìn gộp).

**Bẫy thường gặp**
Theo từng Region, không phải toàn cầu. Muốn bản sao lưu lâu dài thì vẫn cần subscription/export.

---

### Slide 597 · CloudWatch Agent – Integration with SSM
![Slide 597](images/slide-0597.png)

**🎙️ Theo bài giảng**
Không tìm thấy nội dung tương ứng trong transcript: thầy không giảng slide này. Slide nêu ba ý: cài CloudWatch agent bằng SSM Run Command, cài bằng SSM State Manager, và lưu cấu hình agent trong SSM Parameter Store.

**➕ Bổ sung**
- **Run Command** với document `AWS-ConfigureAWSPackage` (package `AmazonCloudWatchAgent`) để cài một lần.
- **State Manager** dùng cùng document để đảm bảo agent luôn được cài (instance mới cũng có).
- Cấu hình agent lưu trong **SSM Parameter Store**, agent tải về khi khởi động. Một cấu hình dùng chung cho cả fleet.

**Mẹo thi:** Triển khai CloudWatch agent cho hàng trăm instance, cấu hình tập trung → SSM + Parameter Store. Instance cần SSM agent và IAM role phù hợp.

**Hiểu sâu hơn**
Quản lý agent thủ công trên từng máy không scale. Bộ ba SSM giải quyết: **Run Command** (cài một lần), **State Manager** (duy trì trạng thái mong muốn: instance mới tự được cài, agent hỏng được cài lại), **Parameter Store** (chứa file cấu hình JSON, ví dụ `AmazonCloudWatch-linux`). Lệnh khởi động agent đọc cấu hình từ parameter qua `-c ssm:<tên-parameter>`.

**Ví dụ**
```bash
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl \
  -a fetch-config -m ec2 -s -c ssm:AmazonCloudWatch-linux
```
Instance cần SSM Agent và instance profile có `AmazonSSMManagedInstanceCore` và `CloudWatchAgentServerPolicy`.

**Tình huống thi**
500 EC2 trong nhiều ASG cần cùng một cấu hình agent, instance mới tự có, chỉnh sửa một chỗ áp dụng cho tất cả. Đáp án: State Manager association cài agent + cấu hình ở Parameter Store. Sai: SSH vào từng máy; bake AMI mỗi khi đổi cấu hình (chậm, phải build lại).

---

## Bài 132 – Amazon EventBridge

### Slide 598 · Amazon EventBridge (formerly CloudWatch Events)
![Slide 598](images/slide-0598.png)

**🎙️ Theo bài giảng**
- EventBridge trước đây tên **CloudWatch Events**. Đề thi dùng tên EventBridge, nhưng nếu từng quen tên cũ thì cần biết chúng là một.
- Dùng để **lên lịch cron job** trên cloud: ví dụ mỗi giờ kích hoạt một Lambda chạy script. Sự kiện sinh ra theo lịch nên mới gọi là "bridge".
- Ngoài lịch, còn có **event pattern**: rule phản ứng khi một dịch vụ làm gì đó. Ví dụ phản ứng khi **IAM root user đăng nhập console**, gửi vào SNS topic để nhận email, một tính năng bảo mật hay.
- Đích có thể là Lambda, SNS, SQS...

**➕ Bổ sung**
```json
{
  "source": ["aws.signin"],
  "detail-type": ["AWS Console Sign In via CloudTrail"],
  "detail": { "userIdentity": { "type": ["Root"] } }
}
```

**Hiểu sâu hơn**
EventBridge gồm ba ý: **event bus** (nơi nhận sự kiện), **rule** (điều kiện khớp: event pattern hoặc lịch), **target** (nơi gửi, tối đa 5 target mỗi rule). Hai loại rule: pattern (phản ứng khi có việc xảy ra) và schedule (cron/rate). Event pattern chỉ cần khớp các trường bạn nêu, trường khác bỏ qua.

**Ví dụ**
Lịch chạy mỗi ngày lúc 2h sáng UTC dọn dẹp:
```bash
aws events put-rule --name nightly-cleanup \
  --schedule-expression "cron(0 2 * * ? *)"
aws events put-targets --rule nightly-cleanup \
  --targets Id=1,Arn=arn:aws:lambda:us-east-1:111122223333:function:cleanup
```
Pattern root login (slide) phát hiện đăng nhập root; target SNS gửi email bảo mật.

**Tình huống thi**
Cần cảnh báo ngay khi ai đó đăng nhập bằng root user, không tự viết polling. Đáp án: rule EventBridge khớp sự kiện console sign-in của Root, target SNS. Sai: CloudWatch alarm trên metric CPU; AWS Config (đánh giá cấu hình, không phản ứng sự kiện đăng nhập).

**Bẫy thường gặp**
EventBridge và CloudWatch Events là cùng một dịch vụ API; rule cũ hiện ra ở cả hai nơi.

---

### Slide 599 · Amazon EventBridge Rules
![Slide 599](images/slide-0599.png)

**🎙️ Theo bài giảng**
- EventBridge nằm ở giữa; nhiều nguồn gửi sự kiện vào:
  - EC2 khi start, stop, terminate.
  - CodeBuild, ví dụ build lỗi.
  - S3, ví dụ có object được upload.
  - Trusted Advisor, khi có finding bảo mật mới.
  - **CloudTrail**: kết hợp EventBridge + CloudTrail để chặn **bất kỳ API call nào** trong account, thầy gọi là rất mạnh.
  - Lịch/cron: mỗi 4 giờ, 8 giờ sáng thứ Hai, thứ Hai đầu tháng...
- Có thể đặt **filter**, ví dụ chỉ lấy event của một bucket S3 cụ thể.
- EventBridge sinh ra **tài liệu JSON** mô tả chi tiết sự kiện: instance nào, ID, thời gian, IP...
- JSON này gửi tới rất nhiều đích: Lambda, AWS Batch, ECS task, SQS, SNS, Kinesis Data Streams, Step Functions, CodePipeline, CodeBuild, SSM automation, EC2 action (start/stop/reboot). Khả năng là vô hạn, tùy use case; không cần nhớ hết.

**➕ Bổ sung**
**Mẹo thi:** "Phản ứng khi có API call cụ thể" → CloudTrail + EventBridge. "Chạy việc định kỳ không cần server" → EventBridge schedule + Lambda.

**Hiểu sâu hơn**
Hầu hết dịch vụ AWS phát sự kiện vào default bus. Với những hành động **chưa có sự kiện riêng**, bạn dùng tín hiệu từ **CloudTrail**: mỗi API call được ghi thành sự kiện `AWS API Call via CloudTrail`, rule khớp được theo `eventName`. Điều kiện: có trail ghi management events (event history mặc định đủ cho nhiều dịch vụ).

**Ví dụ**
Phản ứng khi có người tắt CloudTrail hoặc mở security group:
```json
{ "source": ["aws.ec2"],
  "detail-type": ["AWS API Call via CloudTrail"],
  "detail": { "eventName": ["AuthorizeSecurityGroupIngress"] } }
```
```
API call -> CloudTrail -> EventBridge rule -> Lambda (đảo ngược thay đổi) + SNS
```

**Tình huống thi**
Tự động xóa rule 0.0.0.0/0 ngay khi có người thêm vào security group. Đáp án: EventBridge (CloudTrail API call) → Lambda sửa. Sai: AWS Config (đánh giá cấu hình định kỳ, phản ứng chậm hơn); polling bằng cron Lambda (thừa).

**Mẹo**
Cần real-time theo API call → EventBridge + CloudTrail. Cần đánh giá tuân thủ cấu hình liên tục → AWS Config.

---

### Slide 600 · Amazon EventBridge
![Slide 600](images/slide-0600.png)

**🎙️ Theo bài giảng**
- **Default event bus**: dịch vụ AWS gửi sự kiện vào.
- **Partner event bus**: đối tác SaaS (như Zendesk, Datadog, Auth0; cần xem danh sách đối tác) gửi sự kiện thẳng vào bus của bạn, nên phản ứng được với thay đổi ngoài AWS.
- **Custom event bus**: tự tạo, app của bạn gửi sự kiện vào, vẫn dùng rule để chuyển tới các đích.
- Account khác truy cập bus bằng **resource-based policy**.
- **Archive** sự kiện: tất cả hoặc một phần nhờ filter; giữ vô hạn hoặc theo thời hạn đặt.
- **Replay** sự kiện đã archive: ví dụ Lambda có bug, sửa xong thì replay để test lại. Rất tiện cho debug, xử lý sự cố, sửa lỗi production.

**➕ Bổ sung**
- Replay cũng dùng để xử lý lại sự kiện sau khi consumer bị lỗi.

**Hiểu sâu hơn**
Ba loại bus: **default** (sự kiện AWS), **partner** (SaaS), **custom** (app của bạn). Archive lưu sự kiện vào kho của EventBridge (có thể lọc bằng pattern), **replay** phát lại sự kiện trong khoảng thời gian chọn sang bus, theo rule hiện có. Nhờ đó bạn tái hiện lỗi mà không cần đợi sự kiện thật xảy ra.

**Ví dụ**
```
App đặt hàng -> PutEvents -> custom bus "orders"
   -> rule "OrderCreated" -> SQS -> Lambda xử lý (có bug, 2h bị lỗi)
   Archive (30 ngày) -> Replay đúng khoảng 2h sau khi sửa bug
```
```bash
aws events put-events --entries \
 '[{"Source":"myapp.orders","DetailType":"OrderCreated","Detail":"{\"id\":\"42\"}","EventBusName":"orders"}]'
```

**Tình huống thi**
Consumer lỗi 3 giờ, cần xử lý lại các sự kiện đó mà không mất. Đáp án: bật archive từ trước và replay. Sai: tự lưu vào DynamoDB (thừa); SQS DLQ (chỉ giữ những event thất bại gửi đi, không phải mọi sự kiện).

**Bẫy thường gặp**
Phải tạo archive **trước** khi sự cố; không replay được những gì chưa lưu.

---

### Slide 601 · Amazon EventBridge – Schema Registry
![Slide 601](images/slide-0601.png)

**🎙️ Theo bài giảng**
- Sự kiện có định dạng JSON, nên cần biết hình dạng của chúng. EventBridge **phân tích event trên bus và suy ra schema**.
- Schema Registry cho phép **sinh code** cho ứng dụng, để app biết trước dữ liệu trên bus có cấu trúc thế nào. Ví dụ schema của một action CodePipeline, tải code bằng nút màu cam.
- Schema có **phiên bản**, nên qua thời gian có thể cập nhật.

**➕ Bổ sung**
**Hiểu sâu hơn**
Schema registry lưu định nghĩa (OpenAPI hoặc JSONSchema draft) của sự kiện. **Schema discovery** bật trên bus thì tự suy ra schema từ sự kiện chạy qua, tạo phiên bản mới khi hình dạng thay đổi. Từ schema, bạn tải **code binding** (Java, Python, TypeScript...) để dùng object có kiểu thay vì parse JSON thủ công.

**Ví dụ**
Team A phát sự kiện `OrderCreated`; team B muốn nhận. Thay vì hỏi tài liệu, team B mở schema registry, tải binding Python, và dùng class `OrderCreated` có `detail.customerId` đúng kiểu. Khi team A thêm trường, phiên bản mới xuất hiện trong registry.

**Tình huống thi**
Nhiều team cần biết cấu trúc sự kiện trên bus và sinh code tự động. Đáp án: EventBridge Schema Registry với schema discovery. Sai: AWS Glue Schema Registry (dành cho stream dữ liệu Kafka/Kinesis, khác dịch vụ); lưu tài liệu trong wiki.

**So sánh**
| | EventBridge Schema Registry | Glue Schema Registry |
|---|---|---|
| Dùng cho | Sự kiện EventBridge | Dữ liệu streaming (Kafka, Kinesis) |

---

### Slide 602 · Amazon EventBridge – Resource-based Policy
![Slide 602](images/slide-0602.png)

**🎙️ Theo bài giảng**
- Quản lý quyền cho một event bus cụ thể: cho phép hoặc từ chối sự kiện từ account hoặc region khác.
- Use case: một **central event bus** trong AWS Organization, gom sự kiện từ nhiều account. Bus trung tâm có resource-based policy cho phép account khác gửi vào; account đó gọi **`PutEvents`** vào bus trung tâm.
- Tóm lại: default bus cho sự kiện AWS, partner bus, custom bus, schema registry, và resource policy cho cross-account.

**➕ Bổ sung**
```json
{
  "Effect": "Allow",
  "Principal": { "AWS": "111122223333" },
  "Action": "events:PutEvents",
  "Resource": "arn:aws:events:us-east-1:123456789012:event-bus/central-event-bus"
}
```
**Mẹo thi:** Gom event nhiều account → bus trung tâm + resource policy.

**Hiểu sâu hơn**
Mặc định chỉ account sở hữu bus gửi được. Resource-based policy mở cửa cho account khác (hoặc cả organization qua điều kiện `aws:PrincipalOrgID`). Account nguồn có hai cách: gọi `PutEvents` trực tiếp vào bus đích, hoặc dùng rule trong bus của mình với **target là bus của account kia** (cần role). Tập trung sự kiện giúp một đội bảo mật xử lý cho mọi account.

**Ví dụ**
```json
{ "Effect": "Allow", "Principal": "*", "Action": "events:PutEvents",
  "Resource": "arn:aws:events:us-east-1:123456789012:event-bus/central",
  "Condition": { "StringEquals": { "aws:PrincipalOrgID": "o-abc123xyz" } } }
```
```
Account A/B/C (rule -> target bus trung tâm) -> central bus -> Lambda/SIEM
```

**Tình huống thi**
Gom sự kiện bảo mật của toàn organization về account trung tâm, account mới tự được phép. Đáp án: bus trung tâm với resource policy dùng `aws:PrincipalOrgID`. Sai: liệt kê từng account ID (mỗi account mới phải sửa); IAM user cross-account (khó quản lý).

---

## Bài 133 – X-Ray

### Slide 603 · AWS X-Ray
![Slide 603](images/slide-0603.png)

**🎙️ Theo bài giảng**
- Đây là dịch vụ cuối cần biết. Thầy nói nó thiên về kỳ thi Developer hơn, ở đây chỉ cần mức tổng quan.
- X-Ray cho phân tích trực quan ứng dụng và khả năng **tracing**: thấy client gửi dữ liệu vào các microservice, các service làm gì, latency và tỉ lệ lỗi, và theo dõi đường đi của các network call. Có sự cố ở đâu thì X-Ray giúp tìm nguồn gốc.

**➕ Bổ sung**
**Hiểu sâu hơn**
Trong microservices, một request đi qua nhiều service; log rời rạc khó xâu lại. X-Ray gán **trace ID** cho request, mỗi service ghi **segment** (và **subsegment** cho lời gọi con). Kết quả là **service map** đồ thị và **timeline** thời gian từng bước, giúp thấy nút thắt cổ chai hoặc nơi phát sinh lỗi.

**Ví dụ**
```
Client -> API Gateway -> Lambda -> DynamoDB
                           \-> SQS -> Lambda worker
```
Người dùng báo `POST /order` mất 6 giây. Trace cho thấy Lambda chỉ 200 ms, nhưng lời gọi DynamoDB 5,6 giây (bị throttle). Không cần mò log từng service.

**Tình huống thi**
Hệ thống microservices có lỗi 504 không rõ service nào gây ra, cần theo dõi đường đi request. Đáp án: AWS X-Ray (tracing). Sai: CloudWatch Metrics (số liệu tổng hợp, không đi theo từng request); CloudTrail (ghi API call quản trị).

**So sánh**
| Cần | Dùng |
|---|---|
| Ai gọi API AWS nào | CloudTrail |
| Số liệu tài nguyên | CloudWatch Metrics |
| Đường đi một request | X-Ray |

---

### Slide 604 · X-Ray
![Slide 604](images/slide-0604.png)

**🎙️ Theo bài giảng**
- Theo dõi request xuyên qua các microservice trong hệ phân tán.
- Đưa dữ liệu vào X-Ray bằng **instrumentation theo OpenTelemetry (ADOT)**:
  - EC2 / on-premises: CloudWatch agent hoặc ADOT Collector.
  - ECS: CloudWatch agent hoặc ADOT Collector chạy sidecar.
  - EKS: CloudWatch Observability add-on, không sửa code.
  - Lambda: **active tracing** có sẵn, hoặc ADOT Lambda layer (sự khác nhau sẽ giải thích sau).
- Một số dịch vụ có tích hợp sẵn: API Gateway (dùng để debug lỗi 504), SNS, SQS, Step Functions.
- Collector/dịch vụ cần có **quyền IAM** phù hợp để gửi vào X-Ray.
- **X-Ray SDK và daemon** từng tồn tại, nay vào **maintenance mode từ tháng 2/2026**. Cách khuyến nghị hiện nay là OpenTelemetry.

**➕ Bổ sung**
**Hiểu sâu hơn**
Bước nào cũng cần hai thứ: cái **thu** (collector/agent) và **quyền ghi** vào X-Ray (ví dụ `xray:PutTraceSegments`, `xray:PutTelemetryRecords`). Chọn collector theo nơi chạy: EC2/on-prem chạy ADOT Collector hoặc CloudWatch agent; ECS thêm sidecar; EKS dùng add-on; Lambda bật active tracing. API Gateway giúp xác định lỗi 504 do backend chậm.

**Ví dụ**
Bật active tracing cho Lambda và quyền cần thiết:
```bash
aws lambda update-function-configuration --function-name orders \
  --tracing-config Mode=Active
```
Execution role Lambda cần quyền ghi trace (managed policy `AWSXRayDaemonWriteAccess`).

**Tình huống thi**
Tracing cho app trên ECS, ít thay đổi code, theo hướng chuẩn mở. Đáp án: ADOT Collector sidecar với auto-instrumentation, gửi trace vào X-Ray. Sai: mở rộng X-Ray SDK/daemon mới (đang vào maintenance mode); tự dựng Jaeger (tốn vận hành).

**Bẫy thường gặp**
Thiếu quyền IAM là lý do hay gặp nhất khiến trace không xuất hiện.

---

### Slide 605 · X-Ray – Where Traces Come From
![Slide 605](images/slide-0605.png)

**🎙️ Theo bài giảng**
- Xét một trace trên timeline của X-Ray. Có hai nguồn:
  - **Active tracing**: do dịch vụ ghi (API Gateway, Lambda ở mức service...), gửi trace về X-Ray khi bật active tracing; cho biết khi nào request đi vào các dịch vụ đó.
  - **Code instrumentation**: ví dụ dùng AWS SDK trong app, nó ghi các lời gọi app thực hiện, như DynamoDB `PutItem` hoặc SQS `SendMessage` hiện ra trong trace. Cho thấy các lời gọi trong code mất bao lâu.
- Hai nguồn cùng nằm trong **một trace, một trace ID**. Thường cần cả hai để thấy bức tranh đầy đủ.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai nguồn trace bổ sung nhau. **Active tracing** ghi ranh giới ở mức dịch vụ ("request vào API Gateway lúc nào, Lambda chạy bao lâu"). **Code instrumentation** ghi chi tiết bên trong ("PutItem DynamoDB mất 40 ms"). Chúng ghép được vì cùng một **trace ID** được truyền qua header.

**Ví dụ**
```
Trace #1-abc
 ├─ API Gateway (active tracing)        120 ms
 │   └─ Lambda orders (active tracing)  110 ms
 │        ├─ DynamoDB PutItem (SDK instrumentation)  40 ms
 │        └─ SQS SendMessage  (SDK instrumentation)  15 ms
```
Chỉ bật active tracing: thấy hai khối đầu. Thêm instrumentation: thấy hai lời gọi con.

**Tình huống thi**
Trace chỉ thấy Lambda chậm nhưng không biết lời gọi nào bên trong. Đáp án: thêm code instrumentation (ADOT layer/SDK) để ghi lời gọi downstream. Sai: tăng bộ nhớ Lambda mà chưa biết nút thắt; chỉ bật thêm active tracing (đã bật rồi).

---

### Slide 606 · X-Ray – Active Tracing
![Slide 606](images/slide-0606.png)

**🎙️ Theo bài giảng**
- Active tracing là **một công tắc** trên dịch vụ AWS: chỉ cần bật thiết lập.
- Bật được cho Lambda, API Gateway, Step Functions, SNS, AppSync. Nó áp dụng **sampling rule** đã đặt trong X-Ray và **chuyển tiếp trace ID**.
- Có dịch vụ chỉ **chuyển trace ID** mà không ghi gì: SQS, EventBridge, S3 event notifications, ALB. Vì ID được chuyển tiếp nên dịch vụ phía sau vẫn đưa dữ liệu vào X-Ray.
- Ví dụ: API Gateway ghi một segment, SQS chuyển trace ID sang Lambda, Lambda ghi segment. Chỉ cần bật active tracing ở API Gateway và Lambda là đủ.
- Nhớ cấp **quyền IAM** để gửi trace, ví dụ loại quyền kiểu AWS X-Ray daemon write access (`AWSXRayDaemonWriteAccess`).

**➕ Bổ sung**
- Header chuyển trace ID là `X-Amzn-Trace-Id`; ở SQS là thuộc tính `AWSTraceHeader`.
- Active tracing chỉ thấy request đi qua dịch vụ, không thấy bên trong code.

**Hiểu sâu hơn**
Active tracing là cấu hình bật/tắt, không cần code. Dịch vụ khi nhận request thì quyết định có trace hay không dựa trên **sampling rule** (mặc định: 1 request mỗi giây đầu tiên và 5% các request sau đó). Nó ghi segment rồi truyền header `X-Amzn-Trace-Id` xuống dịch vụ sau.

**Ví dụ**
Bật cho API Gateway stage:
```bash
aws apigateway update-stage --rest-api-id abc123 --stage-name prod \
  --patch-operations op=replace,path=/tracingEnabled,value=true
```
```
API GW (ghi segment) -> SQS (chỉ chuyển ID) -> Lambda (ghi segment)
```

**Tình huống thi**
Muốn trace đi liền mạch từ API Gateway qua SQS tới Lambda, ít cấu hình nhất. Đáp án: bật active tracing ở API Gateway và Lambda; SQS tự chuyển trace header. Sai: viết code chuyển trace ID vào message body (thừa nếu dùng SDK/`AWSTraceHeader`); bật cho SQS (SQS không ghi segment).

**So sánh**
| Ghi segment | Chỉ chuyển trace ID |
|---|---|
| Lambda, API Gateway, Step Functions, SNS, AppSync | SQS, EventBridge, S3 notification, ALB |

---

### Slide 607 · X-Ray – Code Instrumentation
![Slide 607](images/slide-0607.png)

**🎙️ Theo bài giảng**
- Đo bằng code cho thấy **chuyện gì xảy ra bên trong app**: lời gọi nào chậm hoặc lỗi.
- Dùng OpenTelemetry với **auto-instrumentation**, bật lên là không phải sửa code. Nó ghi:
  - Mọi lời gọi từ AWS SDK client: DynamoDB `PutItem`, SQS `SendMessage`, S3 `GetObject`...
  - Lời gọi HTTP của các thư viện phổ biến.
  - Web framework (Flask, Django...).
  - **Trace propagation**: tự đọc và gửi trace ID.
- Cũng có thể đo thủ công: viết code ghi **span** và **annotation** riêng.
- Lambda dùng **ADOT Lambda layer**; EC2, ECS, EKS dùng **ADOT agent** thêm vào lúc khởi động.

**➕ Bổ sung**
**Hiểu sâu hơn**
Auto-instrumentation gắn "móc" vào thư viện đã biết (AWS SDK, HTTP client, web framework) nên mọi lời gọi tự thành **span** mà không phải viết. Khi cần ngữ cảnh nghiệp vụ, thêm **annotation** (có thể tìm kiếm/lọc) hoặc **metadata** (không index) bằng code.

**Ví dụ**
Annotation để lọc trace theo khách hàng (OpenTelemetry Python):
```python
from opentelemetry import trace
span = trace.get_current_span()
span.set_attribute("customer.tier", "gold")
span.set_attribute("order.id", order_id)
```
Rồi tìm trace "chỉ khách gold bị chậm" trong console.

**Tình huống thi**
Cần thấy thời gian từng lời gọi DynamoDB và HTTP bên trong app Python mà không sửa nhiều code. Đáp án: ADOT auto-instrumentation. Sai: CloudWatch Metrics (không có chi tiết lời gọi); chỉ active tracing (không nhìn vào trong code).

**Bẫy thường gặp**
Annotation dùng để tìm kiếm; metadata chỉ để lưu thêm, không tìm được.

---

### Slide 608 · Lambda – Active Tracing vs ADOT Layer
![Slide 608](images/slide-0608.png)

**🎙️ Theo bài giảng**
- **Active tracing** (của Lambda): thấy từng lần invoke như cold start (init), duration, lỗi; và nối tiếp trace từ API Gateway, SNS, SQS.
- **ADOT layer**: thấy các lời gọi bên trong function (DynamoDB, SQS, S3, HTTP); thêm span và annotation riêng bằng code; gửi trace sang công cụ OpenTelemetry khác.
- Thường dùng **cả hai**: active tracing cho cái nhìn tổng thể về Lambda, ADOT layer cho những gì xảy ra trong code.

**➕ Bổ sung**
| Bạn muốn… | Active tracing | ADOT layer |
|---|---|---|
| Từng lần invoke: cold start, duration, lỗi | Có | Không |
| Nối tiếp trace từ API Gateway, SNS, SQS | Có | Không |
| Lời gọi bên trong hàm | Không | Có |
| Span/annotation riêng (ví dụ `orderId`) | Không | Có (trong code) |
| Gửi sang công cụ OpenTelemetry khác | Không | Có |

**Hiểu sâu hơn**
Active tracing là tính năng của **nền tảng Lambda**: nó biết vòng đời function (init, invoke) nên ghi được cold start, duration. ADOT layer là **thư viện trong tiến trình**, nên nhìn được lời gọi mà code thực hiện. Hai lớp chồng nhau, không thay thế nhau.

**Ví dụ**
Function thanh toán thỉnh thoảng chậm 4 giây:
- Active tracing: phần `Initialization` 3,2 giây → cold start.
- ADOT layer: phần `Invocation` thì lời gọi HTTP ra cổng thanh toán 3 giây → lỗi ở bên thứ ba.
Chỉ một công cụ sẽ cho kết luận thiếu.

**Tình huống thi**
Cần thấy cold start và đồng thời lời gọi DynamoDB bên trong Lambda. Đáp án: bật cả active tracing và ADOT layer. Sai: chỉ ADOT layer (không thấy phần init của nền tảng); chỉ active tracing (không thấy lời gọi con).

---

### Slide 609 · X-Ray – Tracing Through SQS
![Slide 609](images/slide-0609.png)

**🎙️ Theo bài giảng**
Cách giữ **một cái nhìn đầu-cuối** khi request đi qua hàng đợi:
1. Bật active tracing ở API Gateway, và ở Lambda xử lý order.
2. Lambda order thêm ADOT layer để lời gọi `SendMessage` tới SQS được trace.
3. SQS giữ trace ID trong **`AWSTraceHeader`**.
4. Lambda worker đọc từ SQS cũng bật active tracing, nên trace được nối lại. Khi nó gọi DynamoDB `PutItem` thì cũng có ADOT layer, trace được ghi đầy đủ.
5. Mọi consumer của SQS (Lambda, EC2, ECS) phải đọc `AWSTraceHeader` để nối tiếp trace; việc này gần như tự động nếu dùng SDK của AWS.

**➕ Bổ sung**
**Hiểu sâu hơn**
Queue làm "đứt" luồng đồng bộ: producer xong việc rồi consumer xử lý sau. Để X-Ray nối lại, trace ID được gắn vào message (system attribute `AWSTraceHeader`), consumer đọc ra và tiếp tục trace đó. Với Lambda làm consumer từ SQS event source mapping, việc này được xử lý khi bật active tracing; với consumer tự viết cần dùng SDK đã instrument.

**Ví dụ**
```
Client -> API GW -> Lambda order --SendMessage--> SQS --(AWSTraceHeader)--> Lambda worker -> DynamoDB
          \_____________________  cùng một trace ID  _____________________/
```
Kiểm tra message có header:
```bash
aws sqs receive-message --queue-url $Q --message-system-attribute-names AWSTraceHeader
```

**Tình huống thi**
Trace đứt đoạn tại hàng đợi SQS: Lambda worker xuất hiện như một trace riêng. Đáp án: bật active tracing/ADOT ở producer và consumer để trace header được truyền và đọc. Sai: tạo trace ID thủ công trong message body; đổi sang SNS (không giải quyết vấn đề).

---

## Bài 134 – Amazon Managed Service for Prometheus

### Slide 610 · Amazon Managed Service for Prometheus
![Slide 610](images/slide-0610.png)

**🎙️ Theo bài giảng**
- Dịch vụ **serverless, tương thích Prometheus** (không phải đúng là Prometheus) để giám sát metrics của container.
- Tự scale ingestion, storage và query. Dữ liệu nhân bản qua **3 AZ**, nên highly available.
- Cùng data model mã nguồn mở và ngôn ngữ **PromQL** (ngôn ngữ truy vấn dùng để lọc và tổng hợp metrics), nên dùng như Prometheus.
- Chạy với **EKS** và cả cluster Kubernetes tự quản lý.
- Lưu metrics tối đa **3 năm**; mặc định retention **150 ngày**.

**➕ Bổ sung**
**Mẹo thi:** "Đã dùng Prometheus/PromQL, không muốn tự vận hành" → Amazon Managed Service for Prometheus.

**Hiểu sâu hơn**
Prometheus là hệ giám sát metrics phổ biến của Kubernetes: **kéo (scrape)** metrics từ các pod, lưu, và query bằng PromQL. Tự vận hành thì phải lo storage, HA, scale. AMP làm giúp phần đó: bạn chỉ **ghi metrics vào workspace** (remote write) và query.

**Ví dụ**
```
EKS pods -> Prometheus agent / ADOT collector --remote_write--> AMP workspace
                                                      |
                                      Amazon Managed Grafana (PromQL)
```
Query PromQL ví dụ: `sum(rate(http_requests_total{service="orders"}[5m])) by (status)`.

**Tình huống thi**
Đội đã dùng Prometheus và PromQL cho cụm EKS, muốn bỏ gánh vận hành storage và scale. Đáp án: Amazon Managed Service for Prometheus. Sai: CloudWatch Container Insights (khác công cụ, không dùng PromQL); tự chạy Prometheus trên EC2 (còn vận hành).

**So sánh**
| | Container Insights | AMP |
|---|---|---|
| Ngôn ngữ truy vấn | Logs Insights/Metrics | PromQL |
| Hợp khi | Muốn tích hợp sẵn CloudWatch | Đã có hệ sinh thái Prometheus |

---

### Slide 611 · Amazon Managed Service for Prometheus
![Slide 611](images/slide-0611.png)

**🎙️ Theo bài giảng**
- Nguồn ingest metrics: Amazon EKS, AWS Distro for OpenTelemetry, cluster Kubernetes thường, Prometheus server, OpenTelemetry.
- Khi đã vào đó, thường kết hợp với **Amazon Managed Grafana** để truy vấn metrics và dựng dashboard trên Prometheus.

**➕ Bổ sung**
**Hiểu sâu hơn**
AMP không tự đi lấy metrics: cần một thứ **đẩy** (remote write) từ phía bạn, thường là Prometheus server, ADOT collector hoặc agent managed scraper của EKS. Metrics đã nằm trong AMP thì Managed Grafana là lớp hiển thị chính. Có thể đặt alerting rule và gửi cảnh báo qua SNS.

**Ví dụ**
```
Prometheus server (EKS) --SigV4 remote_write--> AMP workspace
ADOT collector (EC2/ECS) --------------------->
```
Role gửi dữ liệu cần quyền `aps:RemoteWrite`.

**Tình huống thi**
Chạy cụm Kubernetes tự quản lý ngoài AWS (on-premises) nhưng muốn lưu metrics Prometheus trên AWS không phải vận hành. Đáp án: Prometheus/ADOT remote write vào AMP. Sai: chuyển cụm sang EKS chỉ để dùng AMP (không bắt buộc, AMP hỗ trợ cụm Kubernetes thường).

---

## Bài 135 – Amazon Managed Grafana

### Slide 615 · Amazon Managed Grafana
![Slide 615](images/slide-0615.png)

**🎙️ Theo bài giảng**
Slide tiêu đề. Thầy chỉ nói tên dịch vụ rất rõ nghĩa: bản managed của công cụ Grafana.

---

### Slide 616 · Amazon Managed Grafana
![Slide 616](images/slide-0616.png)

**🎙️ Theo bài giảng**
- Grafana là công cụ dựng dashboard **mã nguồn mở**, nên AWS có bản managed.
- Dịch vụ Grafana được quản lý hoàn toàn: tạo dashboard, trực quan hóa metrics, logs, traces. Bạn tạo **workspace** rồi dựng dashboard trong đó.
- AWS lo **provisioning, scaling, bảo trì**; thầy lý giải vì tự cấp phát và duy trì Grafana khá khó.
- Tích hợp CloudWatch, Amazon Managed Service for Prometheus, X-Ray, OpenSearch; hỗ trợ nhiều nguồn bên thứ ba và mã nguồn mở như Prometheus, Datadog.

**➕ Bổ sung**
**Mẹo thi:** Dashboard kết hợp nhiều nguồn (kể cả ngoài AWS) → Managed Grafana. Chỉ cần dashboard cho metric AWS → CloudWatch dashboard là đủ.

**Hiểu sâu hơn**
Managed Grafana tạo **workspace**; đăng nhập qua **IAM Identity Center** hoặc SAML, phân quyền theo vai trò (admin/editor/viewer). Bạn thêm **data source** (CloudWatch, AMP, X-Ray, OpenSearch, Athena...), rồi dựng panel. AWS lo vá lỗi, nâng cấp và HA.

**Ví dụ**
Một dashboard duy nhất cho đội SRE: panel CPU từ CloudWatch, panel latency PromQL từ AMP, panel log lỗi từ OpenSearch, panel trace từ X-Ray.
```
CloudWatch  --\
AMP         ---+-> Managed Grafana workspace -> dashboard + alert
OpenSearch  --/
```

**Tình huống thi**
Cần dashboard gộp metrics Prometheus, CloudWatch và nguồn bên thứ ba, đăng nhập bằng SSO công ty, không tự vận hành máy chủ Grafana. Đáp án: Amazon Managed Grafana. Sai: CloudWatch dashboards (không hỗ trợ nhiều nguồn ngoài AWS tốt); tự cài Grafana trên EC2 (tốn vận hành).

---

## Bài 136 – AWS Distro for OpenTelemetry

### Slide 612 · AWS Distro for OpenTelemetry
![Slide 612](images/slide-0612.png)

**🎙️ Theo bài giảng**
- OpenTelemetry là dự án mã nguồn mở; AWS tạo ra bản phân phối **do AWS hỗ trợ**, gọi là secure và production-ready.
- Cho **một bộ API, thư viện, agent, collector** để thu distributed traces và metrics, cùng metadata của tài nguyên và dịch vụ AWS.
- Khá giống X-Ray nhưng mã nguồn mở. Agent có **auto-instrumentation**, thu trace mà không sửa code.
- Dữ liệu gửi tới nhiều dịch vụ AWS và đối tác: trace tới X-Ray, metrics tới CloudWatch, trace và metrics tới Prometheus, hoặc đối tác như Datadog.
- Dùng cho app trên EC2, ECS, EKS, Fargate, Lambda và cả on-premises.
- Chuyển từ X-Ray sang ADOT khi muốn **chuẩn hóa theo API mã nguồn mở**, hoặc muốn **gửi trace tới nhiều đích cùng lúc**.
- Thầy nói trong đề thi thường chỉ có một câu rất tổng quan về chủ đề này.

**➕ Bổ sung**
**Hiểu sâu hơn**
OpenTelemetry (OTel) là chuẩn mở để tạo và gửi telemetry (traces, metrics, logs). ADOT là bản AWS đóng gói, thử nghiệm và hỗ trợ. Điểm mạnh là **tách code khỏi backend**: instrument một lần theo chuẩn, đổi nơi nhận bằng cấu hình **collector** (receiver → processor → exporter), không phải sửa code.

**Ví dụ**
```yaml
receivers: { otlp: { protocols: { grpc: {} } } }
exporters:
  awsxray: {}
  awsemf: {}                 # metrics -> CloudWatch
  prometheusremotewrite: { endpoint: https://aps-workspaces.../api/v1/remote_write }
service:
  pipelines:
    traces:  { receivers: [otlp], exporters: [awsxray] }
    metrics: { receivers: [otlp], exporters: [awsemf, prometheusremotewrite] }
```

**Tình huống thi**
Công ty muốn instrument một lần, tránh phụ thuộc nhà cung cấp, gửi trace tới X-Ray và Datadog cùng lúc. Đáp án: ADOT/OpenTelemetry collector với nhiều exporter. Sai: X-Ray SDK (chỉ gửi vào X-Ray); CloudWatch agent (tập trung host metrics và logs).

---

### Slide 613 · AWS Distro for OpenTelemetry
![Slide 613](images/slide-0613.png)

**🎙️ Theo bài giảng**
- ADOT thu **traces**: dữ liệu về request đi qua từng app.
- Thu **metrics** từ từng app.
- Thu **dữ liệu ngữ cảnh** về tài nguyên AWS và metadata của nơi app chạy.
- Đích: X-Ray, CloudWatch, Amazon Managed Service for Prometheus, và giải pháp giám sát của đối tác mà OpenTelemetry hỗ trợ.

**➕ Bổ sung**
**Hiểu sâu hơn**
Ba loại dữ liệu mà ADOT thu: **traces** (đường đi request), **metrics** (số liệu), và **resource/context** (thuộc tính như instance ID, cluster, region, tên service). Context giúp lọc: "chỉ trace từ cụm `prod-eks`". Nhờ chuẩn chung, cùng một dữ liệu đi tới nhiều đích.

**Ví dụ**
| Dữ liệu | Đích phổ biến |
|---|---|
| Traces | X-Ray, đối tác (Datadog, Honeycomb...) |
| Metrics | CloudWatch, AMP |
| Context | Gắn kèm cả hai loại trên |

**Tình huống thi**
App chạy trên EKS và Lambda, cần trace vào X-Ray và metrics vào Prometheus bằng một công cụ chung. Đáp án: ADOT (collector EKS add-on, Lambda layer). Sai: cài X-Ray daemon cho EKS và CloudWatch agent riêng cho Lambda (nhiều thành phần, không đồng nhất).

---

## Bài 137 – CloudWatch Agent vs X-Ray vs ADOT

### Slide 614 · CloudWatch Agent vs X-Ray SDK vs ADOT
![Slide 614](images/slide-0614.png)

**🎙️ Theo bài giảng**
Câu hỏi: cài cái nào để đưa telemetry vào AWS?
- **CloudWatch agent**: metrics của host (RAM, disk, CPU) và file log. Chạy trên EC2, on-premises, và EKS/ECS qua add-on. Gửi tới CloudWatch. Hiện hành, được Container Insights dùng. Chọn khi cần memory, disk, CPU và log.
- **X-Ray SDK + daemon**: **maintenance mode từ 2026**. Từng dùng để gửi trace từ EC2, ECS, Lambda, Beanstalk vào X-Ray, chỉ cho app X-Ray; nay được ADOT thay thế.
- **ADOT (OpenTelemetry)**: thu trace, metrics, logs. Chạy trên EC2, EKS add-on, ECS sidecar, Lambda layer... Gửi tới X-Ray, CloudWatch, Prometheus và đối tác. Chọn khi cần giải pháp **trung lập nhà cung cấp**, có thể gửi dữ liệu sang nơi khác sau này; hễ cần chuẩn hóa thu thập hoặc dùng nhiều backend thì nghĩ tới OpenTelemetry.

**➕ Bổ sung**
| | CloudWatch agent | X-Ray SDK + daemon | ADOT |
|---|---|---|---|
| Chọn khi | "Metrics RAM / disk của EC2" | Chỉ app X-Ray cũ | "Chuẩn hóa", "nhiều backend" |

**Hiểu sâu hơn**
Hỏi hai câu để chọn: (1) cần **host metrics và file log** hay **trace request**? (2) có cần **trung lập nhà cung cấp** không? Host metrics/log → CloudWatch agent. Trace → ADOT (thay cho X-Ray SDK/daemon). ADOT có thể thu cả metrics, nên chồng lấn một phần với CloudWatch agent, nhưng agent vẫn là lựa chọn mặc định cho RAM/disk.

**Ví dụ**
EC2 chạy web app: cài **CloudWatch agent** cho RAM, disk và log nginx; thêm **ADOT collector** nhận trace OTLP từ app, gửi X-Ray. Hai agent chạy song song, không xung đột.

**Tình huống thi**
(1) "Cần metrics bộ nhớ và đường dẫn log của EC2" → CloudWatch agent. (2) "Trace app, chuẩn mở, gửi vào nhiều backend" → ADOT. (3) Một đáp án nêu "X-Ray SDK + daemon cho dự án mới" là lựa chọn lỗi thời vì đang maintenance mode.

**So sánh**
| | CloudWatch agent | X-Ray SDK/daemon | ADOT |
|---|---|---|---|
| Dữ liệu chính | Host metrics, log | Trace | Trace, metrics, log |
| Backend | CloudWatch | X-Ray | Nhiều (X-Ray, CW, AMP, đối tác) |
| Trạng thái | Hiện hành | Maintenance | Khuyến nghị |

---

## Bài 138 – AWS Health Dashboard

### Slide 617 · AWS Health → EventBridge
![Slide 617](images/slide-0617.png)

**🎙️ Theo bài giảng**
- Health Dashboard (tên cũ Personal Health Dashboard) cho thấy mọi sự kiện của account; với Organizations có thêm góc nhìn toàn organization.
- Mọi thứ xảy ra trong dịch vụ Health đi vào **EventBridge**, nên có thể phản ứng. Ví dụ EC2 instance được lên lịch bảo trì: sự kiện xuất phát từ AWS Health rồi vào EventBridge.
- Hai loại sự kiện: **account events** (về tài nguyên của bạn, như EC2 instance bị suy giảm) và **public events** (trạng thái dịch vụ theo Region, như region hoặc một dịch vụ trong region đang trục trặc).
- Use case: gửi thông báo, ghi lại thông tin sự kiện, thực hiện hành động khắc phục.
- Từ EventBridge gửi tiếp tới Lambda, SNS, SQS hoặc data stream; qua Lambda tích hợp được bao nhiêu thứ tùy ý.

**➕ Bổ sung**
- Ví dụ: EC2 sắp bảo trì theo lịch → rule EventBridge bắt sự kiện Health → SNS gửi email cho team.

**Mẹo thi:** "Biết trước bảo trì/sự cố AWS ảnh hưởng tài nguyên và tự động phản ứng" → AWS Health + EventBridge.

**Hiểu sâu hơn**
AWS Health Dashboard có hai góc nhìn: **account** (sự kiện ảnh hưởng tài nguyên của bạn, kèm danh sách tài nguyên bị ảnh hưởng) và **service health** (tình trạng chung toàn region). Sự kiện được đẩy sang EventBridge (nguồn `aws.health`), nên tự động hóa được, thay vì ngồi xem trang web. Với Organizations có thể bật **organizational view** để xem sự kiện cả organization từ account quản lý.

**Ví dụ**
```json
{ "source": ["aws.health"],
  "detail-type": ["AWS Health Event"],
  "detail": { "service": ["EC2"], "eventTypeCategory": ["scheduledChange"] } }
```
```
AWS Health -> EventBridge -> Lambda (stop/start instance trước đợt bảo trì) + SNS
```

**Tình huống thi**
EC2 trong ASG sắp bị AWS retire phần cứng; cần tự động thay thế trước thời điểm đó và báo đội ops. Đáp án: rule EventBridge trên sự kiện AWS Health → Lambda/SSM Automation + SNS. Sai: CloudWatch alarm metric (không có metric cho lịch bảo trì); kiểm tra thủ công Trusted Advisor.

---

## Ôn nhanh toàn chương

- Metrics: EC2 5 phút (detailed 1 phút), RAM cần custom metric qua CloudWatch agent, high-res 1 giây.
- Alarm → EC2 action / Auto Scaling / SNS; muốn nhiều đích hơn thì qua EventBridge. Composite alarm giảm nhiễu. Anomaly Detection thay ngưỡng cố định.
- Container Insights cho ECS/EKS/Fargate; EKS dùng add-on CloudWatch Observability.
- Synthetics = chủ động, trước khi khách gặp lỗi. RUM = người dùng thật.
- Application Signals = APM + SLO. X-Ray = theo dấu từng request.
- Logs: subscription filter cho near-real-time, S3 export chậm tới 12 giờ. Data Protection che PII, `logs:Unmask` để xem.
- Cross-Account Observability: sink + link, không sao chép dữ liệu, theo từng Region.
- EventBridge: schedule + event pattern, bus trung tâm qua resource policy, archive và replay.
- X-Ray: active tracing (cấp dịch vụ) + ADOT (trong code). SDK/daemon đã maintenance.
- Prometheus + Grafana managed cho container và dashboard đa nguồn. AWS Health + EventBridge để tự động hóa theo sự kiện AWS.
