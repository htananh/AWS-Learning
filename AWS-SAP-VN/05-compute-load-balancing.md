# Phần 05 – Compute & Load Balancing (Tính toán & Cân bằng tải)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 214–379, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 53 – Solution Architecture on AWS](#bài-53--solution-architecture-on-aws) (slide 214–215)
- [Bài 54 – EC2](#bài-54--ec2) (slide 216–224)
- [Bài 55 – High Performance Computing (HPC)](#bài-55--high-performance-computing-hpc) (slide 225–230)
- [Bài 56 – Auto Scaling](#bài-56--auto-scaling) (slide 231–237)
- [Bài 57 – Auto Scaling Update Strategies](#bài-57--auto-scaling-update-strategies) (slide 238–240)
- [Bài 58 – Spot Instances & Spot Fleet](#bài-58--spot-instances--spot-fleet) (slide 241–243)
- [Bài 59 – Amazon ECS - Elastic Container Service](#bài-59--amazon-ecs---elastic-container-service) (slide 244–254)
- [Bài 60 – ECS Service Connect](#bài-60--ecs-service-connect) (slide 255–255)
- [Bài 61 – Application Auto Scaling](#bài-61--application-auto-scaling) (slide 256–257)
- [Bài 62 – Amazon ECR - Elastic Container Registry](#bài-62--amazon-ecr---elastic-container-registry) (slide 258–262)
- [Bài 63 – Amazon EKS - Elastic Kubernetes Service](#bài-63--amazon-eks---elastic-kubernetes-service) (slide 263–266)
- [Bài 64 – EKS - Advanced](#bài-64--eks---advanced) (slide 267–270)
- [Bài 65 – ECS Anywhere & EKS Anywhere](#bài-65--ecs-anywhere--eks-anywhere) (slide 271–272)
- [Bài 66 – AWS Lambda - Part 1](#bài-66--aws-lambda---part-1) (slide 273–281)
- [Bài 67 – AWS Lambda - Part 2](#bài-67--aws-lambda---part-2) (slide 282–286)
- [Bài 68 – Lambda Part III](#bài-68--lambda-part-iii) (slide 287–289)
- [Bài 69 – Elastic Load Balancers - Part 1](#bài-69--elastic-load-balancers---part-1) (slide 290–301)
- [Bài 70 – Elastic Load Balancers - Part 2](#bài-70--elastic-load-balancers---part-2) (slide 302–307)
- [Bài 71 – API Gateway: HTTP API vs REST API](#bài-71--api-gateway-http-api-vs-rest-api) (slide 308–309)
- [Bài 72 – API Gateway](#bài-72--api-gateway) (slide 310–318)
- [Bài 73 – API Gateway - Part 2](#bài-73--api-gateway---part-2) (slide 319–322)
- [Bài 74 – AWS AppSync](#bài-74--aws-appsync) (slide 323–325)
- [Bài 75 – Route 53 - Part 1](#bài-75--route-53---part-1) (slide 326–341)
- [Bài 76 – Route 53 - Part 2](#bài-76--route-53---part-2) (slide 342–347)
- [Bài 77 – Route 53 - Health Checks](#bài-77--route-53---health-checks) (slide 348–350)
- [Bài 78 – ARC Routing Controls & Failover Options](#bài-78--arc-routing-controls--failover-options) (slide 351–352)
- [Bài 79 – Route 53 - Resolvers & Hybrid DNS](#bài-79--route-53---resolvers--hybrid-dns) (slide 353–359)
- [Bài 80 – AWS Global Accelerator](#bài-80--aws-global-accelerator) (slide 360–363)
- [Bài 81 – Comparison of Solutions Architecture](#bài-81--comparison-of-solutions-architecture) (slide 364–375)
- [Bài 82 – AWS Outposts](#bài-82--aws-outposts) (slide 376–378)
- [Bài 83 – AWS Local Zones](#bài-83--aws-local-zones) (slide 379–379)

---

---

## Bài 53 – Solution Architecture on AWS

### Slide 214 · Compute & Load Balancing
![Slide 214](images/slide-0214.png)

**🎙️ Theo bài giảng**
Slide mở đầu chương (không có lời giảng riêng). Chương đi qua tầng tính toán và tầng đưa traffic vào ứng dụng.

---

### Slide 215 · Solution Architecture on AWS
![Slide 215](images/slide-0215.png)

**🎙️ Theo bài giảng**
- Nhìn ở mức cao, kiến trúc trên AWS khá giống nhau dù có vô số cách kết hợp. Mục đích bài: chia thành các tầng để dễ hiểu các bài sâu hơn sau này.
- Luồng người dùng: vào **DNS** trước (thường là Route 53), rồi tách hai hướng: nội dung tĩnh và nội dung động.
- **Nội dung tĩnh:** phân tán toàn cầu, cache bằng tầng **CDN** (thường là CloudFront). Nguồn thường là S3 hoặc Glacier ở tầng static assets (S3 hợp với CloudFront; Glacier dùng để lưu trữ lâu dài, không nối trực tiếp với CloudFront). CloudFront cũng lấy được dữ liệu từ custom origin.
- **Nội dung động, tầng web:** cần load balancer hoặc gateway: Classic LB, ALB, NLB, API Gateway, hoặc chỉ Elastic IP nếu backend rất đơn giản. CloudFront cũng có thể đặt trước tầng web.
- **Tầng compute** phía sau: EC2, Auto Scaling group, Lambda, ECS, Fargate, Batch, EMR. EMR không nối với tầng web được, nhưng nếu không có tầng web thì compute vẫn chạy batch.
- **Database:** RDS, Aurora, DynamoDB, OpenSearch; S3 cũng coi là một dạng database; Redshift cho phân tích.
- **Caching / session:** ElastiCache, DAX (đặt trước DynamoDB), DynamoDB làm session store, hoặc RDS (nhưng ElastiCache nhanh và scale tốt hơn).
- **Lưu trữ cho instance:** EBS, EFS hoặc instance store, tuỳ yêu cầu.
- **Decoupling / microservices:** SQS, SNS, Kinesis (stream), Amazon MQ, Step Functions (orchestration).
- Compute cũng có thể truy cập static assets trên S3/Glacier.
- Mỗi lựa chọn (database, compute, cache, orchestration, storage, web, CDN) ảnh hưởng đến chi phí, availability, durability, scalability. Kỳ thi kiểm tra việc bạn biết công nghệ nào hợp lúc nào. Các bài sau đào sâu từng thành phần.

**➕ Bổ sung**
| Tầng | Dịch vụ thường gặp |
|---|---|
| DNS | Route 53 |
| CDN | CloudFront |
| Web | CLB/ALB/NLB, API Gateway, Elastic IP |
| Compute | EC2, ASG, Lambda, ECS, Fargate, EMR |
| Caching / Session | ElastiCache, DAX, DynamoDB, RDS |
| Database | RDS, Aurora, DynamoDB, OpenSearch, Redshift |
| Storage | EBS, EFS, Instance Store |
| Static assets | S3, Glacier |
| Decoupling | SQS, SNS, Kinesis, Amazon MQ, Step Functions |

**Hiểu sâu hơn:** Hãy xem kiến trúc như một chuỗi các tầng, mỗi tầng giải quyết một việc: (1) đưa người dùng đến đúng nơi (DNS), (2) giảm tải và giảm độ trễ (CDN), (3) phân phối request (load balancer), (4) xử lý (compute), (5) lưu và tăng tốc dữ liệu (database, cache), (6) tách rời các thành phần (queue, topic, stream). Tách tầng giúp mỗi tầng scale độc lập. Ví dụ web tầng stateless thì thêm instance thoải mái, còn state đẩy xuống ElastiCache hoặc DynamoDB.

**Ví dụ:** Trang bán hàng có ảnh sản phẩm và giỏ hàng.
```
User -> Route 53 -> CloudFront -> S3 (ảnh, JS, CSS)
                        |
                        +-> ALB -> ASG (EC2) -> ElastiCache (session) -> Aurora
                                        |
                                        +-> SQS -> Lambda (gửi email, xử lý đơn)
```

**Tình huống thi:** Web chạy chậm khi tải tăng, 90% request là ảnh tĩnh phục vụ từ EC2. Cách sửa phù hợp nhất: đưa ảnh lên S3 và phân phối bằng CloudFront. Thêm EC2 hoặc đổi instance lớn hơn chỉ tốn tiền mà không giải quyết gốc vấn đề; thêm Read Replica không liên quan vì nút cổ chai không nằm ở database.

**Bẫy thường gặp:**
| Cần | Chọn | Không chọn |
|---|---|---|
| Lưu session nhanh, scale tốt | ElastiCache / DynamoDB | RDS (chậm hơn, khó scale) |
| Cache cho DynamoDB | DAX | ElastiCache (phải tự code) |
| Tách producer/consumer | SQS / SNS / Kinesis | Gọi trực tiếp đồng bộ |

**Mẹo thi:** Đề SA Pro thường mô tả hệ thống có vấn đề ở *một* tầng. Chỉ sửa tầng đó, đừng chọn đáp án thay cả kiến trúc nếu không cần.

---

## Bài 54 – EC2

### Slide 216 · EC2 Instance Types – Main ones
![Slide 216](images/slide-0216.png)

**🎙️ Theo bài giảng**
- Bài này tóm tắt phần EC2 cần cho kỳ thi (giả định học viên đã biết cơ bản).
- Chọn instance type theo họ, ví dụ `r5.xlarge`:
  - **R**: cần nhiều RAM, ví dụ in-memory cache.
  - **C**: cần nhiều CPU cho tính toán, cũng hợp database.
  - **M**: cân bằng ("medium"), web app thông dụng.
  - **I**: cần I/O cục bộ rất tốt, tức instance store; hợp database hiệu năng cao.
  - **G**: cần GPU, cho machine learning hoặc render video.
  - **T2/T3**: burstable, hiệu năng nền trung bình nhưng bứt lên khi có spike. **T2/T3 unlimited** cho bứt tốc không giới hạn.
- Trang **ec2instances.info** giúp chọn đúng instance.
- Instance tối ưu đúng loại workload thì chạy xong nhanh hơn và rẻ hơn.

**➕ Bổ sung**
Tên `m5.large`: chữ cái là họ, số là thế hệ, phần sau là kích cỡ. T-series unlimited hết credit thì tính thêm tiền thay vì bị bóp CPU.
**Hiểu sâu hơn:** T-series dùng cơ chế **CPU credit**: lúc nhàn rỗi instance tích credit, lúc cần thì tiêu credit để chạy trên mức baseline. Hết credit ở chế độ standard thì CPU bị bóp về baseline. Ở chế độ unlimited thì vẫn chạy full nhưng bị tính thêm phí surplus credit. Vì vậy workload chạy CPU cao liên tục thì T-series không rẻ; nên chuyển sang M hoặc C.

**Ví dụ:** Web nội bộ công ty, CPU thường 5% nhưng sáng thứ Hai tăng lên 80% trong 20 phút → `t3.medium` là hợp. Cache Redis tự quản lý 200 GB dữ liệu → `r6i`. Batch encode video bằng CPU → `c6i`.

**Tình huống thi:** Ứng dụng chạy `t3.large`, CloudWatch cho thấy `CPUCreditBalance` về 0 và độ trễ tăng đều. Cách sửa: chuyển sang instance không burstable (M hoặc C) hoặc bật unlimited nếu tải chỉ cao tạm thời. Tăng kích thước EBS hay thêm ELB không giúp vì nút cổ chai là CPU.

| Họ | Dùng khi | Nhầm với |
|---|---|---|
| C | CPU-bound | M (cân bằng) |
| R | RAM lớn | X (RAM cực lớn) |
| I | Local NVMe IOPS cao | EBS io2 (bền hơn, nhưng không phải local) |
| G/P | GPU | |

**Mẹo thi:** Tải thấp, thỉnh thoảng tăng đột biến, cần rẻ → T-series. In-memory database/cache → R. GPU → G (hoặc P cho ML nặng).

---

### Slide 217 · EC2 - Placement Groups
![Slide 217](images/slide-0217.png)

**🎙️ Theo bài giảng**
- Mặc định EC2 được đặt ngẫu nhiên trong data center của AWS. Placement group cho phép gợi ý vị trí đặt.
- **Cluster:** tất cả instance cùng một AZ, nhóm độ trễ thấp; hợp HPC.
- **Spread:** trải trên phần cứng khác nhau, không cùng rack. Tối đa **7 instance/group/AZ**. Dành cho ứng dụng cần tránh lỗi phần cứng lan sang nhiều instance (critical).
- **Partition:** số lượng instance lớn, chia vào nhiều partition (mỗi partition dựa trên rack khác nhau) trong một AZ. Scale tới hàng trăm EC2. Hợp Hadoop, Cassandra, Kafka.
- Có thể chuyển instance vào/ra placement group (cần nhớ cho thi): **stop** instance, dùng CLI `modify-instance-placement` chỉ định group, rồi **start** lại.

**➕ Bổ sung**
**Hiểu sâu hơn:** Placement group không tốn thêm tiền, chỉ là "yêu cầu" về vị trí. Có thể không đáp ứng được nếu AWS thiếu năng lực ở vị trí đó (lỗi `InsufficientInstanceCapacity`). Với Cluster, nên launch toàn bộ instance cùng một lần và cùng instance type để tăng cơ hội thành công; nếu thêm sau mà lỗi thì stop/start cả nhóm.

**Ví dụ (CLI):**
```
aws ec2 create-placement-group --group-name hpc-grp --strategy cluster
aws ec2 run-instances --image-id ami-xxxx --instance-type c5n.18xlarge \
  --count 8 --placement GroupName=hpc-grp
```

**Tình huống thi:** Một cụm Kafka 30 broker cần chịu được lỗi rack mà không mất replica. Chọn **Partition** (mỗi partition một rack khác nhau, scale được hàng trăm instance). Spread không đủ vì chỉ 7 instance/AZ; Cluster thì cùng rack nên rủi ro cao.

| Kiểu | Giới hạn | Mục tiêu |
|---|---|---|
| Cluster | 1 AZ | Hiệu năng mạng |
| Spread | 7 instance/AZ | Cô lập lỗi từng instance |
| Partition | 7 partition/AZ | Cô lập lỗi theo nhóm, quy mô lớn |

**Mẹo thi:** Ít instance nhưng cực kỳ quan trọng → Spread. Cần băng thông và độ trễ tốt nhất → Cluster.

---

### Slide 218 · Placement Groups – Cluster
![Slide 218](images/slide-0218.png)

**🎙️ Theo bài giảng**
- Mọi instance nằm cùng rack, cùng AZ.
- **Ưu:** mạng rất tốt, băng thông 10 Gbps giữa các instance, độ trễ thấp (khuyên dùng instance type có Enhanced Networking).
- **Nhược:** rack/phần cứng lỗi thì cả nhóm hỏng cùng lúc.
- **Use case:** big data job cần xong nhanh; HPC; ứng dụng cần độ trễ cực thấp và throughput mạng cao, chấp nhận rủi ro hỏng cùng lúc.

**➕ Bổ sung**
**Hiểu sâu hơn:** Cluster gom instance gần nhau về mặt vật lý nên gói tin đi qua ít hop mạng. Đổi lại, một sự cố rack hay AZ làm mất cả nhóm. Vì thế nó phù hợp job tính toán có thể chạy lại, không hợp dịch vụ phục vụ người dùng 24/7.

**Ví dụ:** Job mô phỏng thời tiết 64 node dùng MPI, chạy 6 giờ. Dùng `c5n` + EFA + Cluster placement group. Nếu lỗi giữa chừng, chạy lại từ checkpoint (lưu trên FSx for Lustre hoặc S3).

**Tình huống thi:** Yêu cầu "độ trễ giữa node thấp nhất, throughput 10 Gbps+, chấp nhận chạy lại nếu lỗi" → Cluster. Nếu đề nói "không được mất cả nhóm khi một rack hỏng" thì Cluster sai, chọn Spread hoặc Partition.

**Mẹo thi:** Cluster không chịu lỗi. Đề đòi cả hiệu năng mạng lẫn HA thì cần thiết kế phục hồi (khởi động lại nhóm ở nơi khác).

---

### Slide 219 · Placement Groups – Spread
![Slide 219](images/slide-0219.png)

**🎙️ Theo bài giảng**
- Mỗi EC2 nằm trên phần cứng riêng, qua nhiều AZ, tối đa 7 EC2/AZ/group.
- **Ưu:** có thể span nhiều AZ; nguy cơ lỗi đồng thời rất thấp; instance trên phần cứng vật lý khác nhau.
- **Nhược:** giới hạn 7 instance/AZ/group nên scale hạn chế.
- **Use case:** ứng dụng cần tối đa HA, hoặc ứng dụng quan trọng mà lỗi từng instance phải được cô lập. Đây là kiểu triển khai an toàn nhất.

**➕ Bổ sung**
**Hiểu sâu hơn:** Spread đặt mỗi instance trên phần cứng (rack có nguồn và mạng riêng) khác nhau, nên một rack hỏng chỉ mất đúng một instance. Giới hạn 7 instance/AZ là lý do nó chỉ dành cho nhóm nhỏ nhưng quan trọng.

**Ví dụ:** 3 node của một cụm etcd/ZooKeeper, mỗi AZ đặt 1 node trong Spread group. Với 3 AZ bạn có tối đa 21 instance trong một group.

**Tình huống thi:** "Vài EC2 chạy dịch vụ critical, lỗi phần cứng không được làm hỏng nhiều instance cùng lúc" → Spread. Cluster sai vì cùng rack; Partition cũng chạy được nhưng dành cho quy mô hàng trăm instance.

**Bẫy:** Spread group khác Multi-AZ ASG. Spread cô lập phần cứng *trong và giữa* AZ; ASG đảm bảo số lượng instance và rải theo AZ. Hai thứ có thể dùng cùng nhau.

---

### Slide 220 · Placement Groups – Partition
![Slide 220](images/slide-0220.png)

**🎙️ Theo bài giảng**
- AZ chia thành tối đa **7 partition**, mỗi partition chứa nhiều EC2, tổng tới hàng trăm instance.
- Instance trong một partition không dùng chung rack với partition khác.
- Một partition lỗi có thể ảnh hưởng nhiều EC2 trong nó nhưng không ảnh hưởng partition khác.
- Instance đọc được thông tin partition của mình qua **EC2 metadata**.
- **Use case:** HDFS, HBase, Cassandra, Kafka.

**➕ Bổ sung**
Ứng dụng phân tán dùng thông tin partition để đặt các bản sao dữ liệu ở partition khác nhau.

**Hiểu sâu hơn:** Partition cho phép ứng dụng "biết" topology phần cứng. Cassandra hay HDFS đặt 3 replica của một khối dữ liệu ở 3 partition khác nhau, nên mất một rack vẫn còn 2 bản. Instance đọc partition của mình từ metadata (`placement/partition-number`).

**Ví dụ:**
```
curl http://169.254.169.254/latest/meta-data/placement/partition-number
```
(Với IMDSv2 cần thêm token.)

**Tình huống thi:** Cụm Hadoop vài trăm node cần rack-awareness và chịu lỗi rack → Partition. Spread vượt giới hạn 7/AZ; Cluster không có cô lập lỗi.

---

### Slide 221 · EC2 Instance Launch Types
![Slide 221](images/slide-0221.png)

**🎙️ Theo bài giảng**
- **On-Demand:** workload ngắn, giá dễ đoán, ổn định.
- **Spot:** workload ngắn, rất rẻ, nhưng có thể mất instance nên không dùng cho workload dài cần tin cậy; hợp nếu chịu được lỗi.
- **Reserved:** tối thiểu **1 năm**, cho workload dài (ví dụ chạy 3 năm), giảm giá lớn. **Convertible RI:** workload dài nhưng muốn đổi instance type theo thời gian, linh hoạt hơn nên giảm giá ít hơn.
- Mức giảm theo cách trả: All Upfront nhiều nhất, Partial Upfront ít hơn, No Upfront ít nhất.
- **Dedicated Instance:** đảm bảo không khách hàng nào khác dùng chung phần cứng.
- **Dedicated Host:** thuê nguyên máy vật lý, kiểm soát vị trí đặt instance. Dùng cho software license tính theo core hoặc CPU socket. Có **host affinity** để instance reboot vẫn ở cùng host.

**➕ Bổ sung**
Dedicated Instance chỉ đảm bảo phần cứng không chung với account khác. Host lộ socket/core và cho kiểm soát placement.

**Hiểu sâu hơn:** Hãy chọn theo mẫu sử dụng. Workload không đoán được → On-Demand. Chạy ổn định lâu dài → Reserved Instance hoặc Savings Plans. Chịu được bị ngắt → Spot. Ràng buộc license hoặc compliance → Dedicated. Có thể trộn: nền Reserved, đỉnh On-Demand, batch Spot.

**Ví dụ:** Công ty có license Oracle tính theo socket vật lý và muốn giữ license khi VM khởi động lại → Dedicated Host với host affinity. Bệnh viện cần cách ly phần cứng theo quy định nhưng không có license ràng buộc → Dedicated Instance.

**Tình huống thi:** Batch xử lý ảnh chạy được, có thể ngắt, cần chi phí thấp nhất → Spot. Database chạy 3 năm liên tục, có thể đổi họ instance sau này → Convertible RI (hoặc Compute Savings Plan). On-Demand đắt nhất; Standard RI không đổi được họ.

| | Dedicated Instance | Dedicated Host |
|---|---|---|
| Cách ly phần cứng | Có | Có |
| Thấy socket/core | Không | Có |
| BYOL theo core | Không | Có |
| Kiểm soát vị trí | Không | Có (host affinity) |
**Mẹo thi:** BYOL tính theo socket/core → Dedicated Host. Chỉ cần cách ly vì compliance → Dedicated Instance.

---

### Slide 222 · EC2 Graviton
![Slide 222](images/slide-0222.png)

**🎙️ Theo bài giảng**
- Graviton cho tỷ lệ price/performance tốt nhất, trên các thế hệ instance mới.
- Hỗ trợ Linux: Amazon Linux 2, Red Hat, SUSE, Ubuntu… **Không có cho Windows** (nhớ điều này).
- **Graviton2:** price/performance tốt hơn khoảng 40% so với x86 thế hệ 5 tương đương. **Graviton3:** hiệu năng gấp tới 3 lần Graviton2.
- Use case: app server, microservices, HPC, ML trên CPU, encode video, gaming, in-memory cache.

**➕ Bổ sung**
Graviton là CPU ARM (arm64): ứng dụng và image container phải build cho arm64.

**Hiểu sâu hơn:** Graviton do AWS tự thiết kế, nên rẻ hơn và tiết kiệm điện hơn x86 cùng cỡ. Tên instance có chữ `g` (ví dụ `m6g`, `c7g`, `r6g`) là Graviton. Mã Java, Python, Node.js thường chạy được ngay; mã biên dịch native hoặc binary x86 thì phải build lại.

**Ví dụ:** Chuyển ASG web từ `m5.large` sang `m6g.large`: build AMI arm64, tạo launch template mới, rồi dùng instance refresh. Với container dùng `docker buildx build --platform linux/arm64`.

**Tình huống thi:** "Giảm chi phí compute cho ứng dụng Linux, Java, chấp nhận kiểm thử lại" → Graviton. Nếu ứng dụng là Windows hoặc dựa vào binary x86 không có bản ARM thì không dùng được.

**Bẫy:** Graviton không hỗ trợ Windows. Đáp án "đổi sang Graviton" cho ứng dụng Windows .NET Framework luôn sai.

---

### Slide 223 · EC2 included metrics
![Slide 223](images/slide-0223.png)

**🎙️ Theo bài giảng**
- **CPU:** utilization, cùng CPU credit usage/balance (với T-series).
- **Network:** in/out.
- **Status check** (quan trọng): *instance status* kiểm tra VM EC2; *system status* kiểm tra phần cứng bên dưới. AWS cung cấp sẵn.
- **Disk:** read/write ops và bytes, chỉ khi EC2 dùng instance store; với EBS thì lấy metric từ chính volume.
- **RAM không nằm trong metric EC2** (thầy nhấn mạnh); muốn có phải đẩy từ instance lên CloudWatch dưới dạng custom metric.

**➕ Bổ sung**
**Hiểu sâu hơn:** Hypervisor chỉ thấy phía ngoài của VM (CPU, mạng, status), không nhìn vào bên trong hệ điều hành. Vì thế RAM, disk usage, process là thứ chỉ agent trong OS mới đo được. EC2 mặc định gửi metric mỗi 5 phút; bật detailed monitoring để có 1 phút.

**Ví dụ:** Cài CloudWatch agent rồi cấu hình thu `mem_used_percent` và `disk_used_percent`; sau đó tạo alarm trên metric này (namespace `CWAgent`) để ASG scale theo RAM.

**Tình huống thi:** "Scale ASG theo mức dùng bộ nhớ" → cài CloudWatch agent đẩy custom metric, rồi scaling policy dựa trên metric đó. Dùng metric EC2 mặc định thì không có RAM nên sai.

| Muốn đo | Có sẵn? |
|---|---|
| CPU, Network, Status check | Có |
| RAM, disk usage | Không (cần agent) |
| Disk I/O của EBS | Ở metric của EBS volume |

**Mẹo thi:** Theo dõi RAM, dung lượng đĩa, số process → CloudWatch agent.

---

### Slide 224 · EC2 Instance Recovery
![Slide 224](images/slide-0224.png)

**🎙️ Theo bài giảng**
- Có hai status check (instance và system). Có thể phục hồi instance khi chúng lỗi.
- Mô hình: CloudWatch alarm theo dõi system status check (`StatusCheckFailed_System`); khi lỗi, alarm kích hoạt action **EC2 instance recovery**.
- Sau recovery: giữ nguyên private IP, public IP, Elastic IP, metadata và placement group (một số thứ khác thì mất).
- Hữu ích cho instance quan trọng khi có sự cố ở mức instance hoặc system.
- Alarm có thể gửi tới **SNS topic** và nối tiếp các hành động khác, ví dụ báo vào Slack.
- Thầy nhấn mạnh toàn bộ chi tiết EC2 này quan trọng cho kỳ thi.

**➕ Bổ sung**
**Hiểu sâu hơn:** Recovery di chuyển instance sang phần cứng khác (cùng AZ) nhưng giữ định danh (ID, IP, EBS volume). Instance store thì mất dữ liệu. Chỉ áp dụng cho một số loại instance (EBS-backed, không phải instance store). Ngoài ra có thể bật *simplified automatic recovery* mặc định cho nhiều loại.

**Ví dụ:**
```
aws cloudwatch put-metric-alarm --alarm-name recover-i-0abc \
  --namespace AWS/EC2 --metric-name StatusCheckFailed_System \
  --dimensions Name=InstanceId,Value=i-0abc \
  --statistic Maximum --period 60 --evaluation-periods 2 \
  --threshold 1 --comparison-operator GreaterThanOrEqualToThreshold \
  --alarm-actions arn:aws:automate:ap-northeast-1:ec2:recover
```

**Tình huống thi:** Một EC2 đơn lẻ (không ASG) chạy ứng dụng legacy cần giữ nguyên Elastic IP khi phần cứng hỏng → CloudWatch alarm + action recover. Tạo instance mới bằng Lambda sẽ đổi ID và IP nên không phải lựa chọn tốt nhất.

| Lỗi | Hành động |
|---|---|
| System status | Recover |
| Instance status | Reboot / thay thế |

**Mẹo thi:** System status lỗi (phần cứng) → recover. Instance status lỗi (OS/phần mềm) → reboot hoặc thay instance. Instance trong ASG thì ASG tự thay.

---

## Bài 55 – High Performance Computing (HPC)

### Slide 225 · High Performance Computing (HPC)
![Slide 225](images/slide-0225.png)

**🎙️ Theo bài giảng**
- HPC ngày càng hay xuất hiện trong kỳ thi. Cloud là nơi lý tưởng: tạo rất nhiều tài nguyên trong thời gian ngắn, thêm tài nguyên để có kết quả nhanh hơn, chỉ trả cho phần đã dùng; xong thì huỷ cả hạ tầng, không mất thêm đồng nào.
- Ứng dụng: genomics, computational chemistry, financial risk modeling, weather prediction, machine learning, deep learning, autonomous driving.
- Câu hỏi dẫn: dịch vụ nào hỗ trợ HPC? Chia thành các nhóm ở các slide sau.

**➕ Bổ sung**
**Hiểu sâu hơn:** HPC có hai kiểu. *Loosely coupled* (embarrassingly parallel): mỗi task độc lập, ví dụ render từng khung hình, chạy Monte Carlo. *Tightly coupled*: các node trao đổi dữ liệu liên tục (mô phỏng thời tiết, CFD), cần mạng độ trễ thấp (EFA, Cluster placement group). Biết loại nào để chọn mạng và storage đúng.

**Ví dụ:** Ngân hàng chạy mô phỏng rủi ro mỗi đêm trên 5.000 vCPU Spot trong 2 giờ rồi tắt hết, thay vì mua server cho dùng cả năm.

**Tình huống thi:** Job tính toán chạy được trên nhiều node độc lập, cần rẻ nhất → AWS Batch + Spot, không cần EFA. Nếu node phải trao đổi message MPI → EFA + Cluster placement group.
---

### Slide 226 · Data Management & Transfer
![Slide 226](images/slide-0226.png)

**🎙️ Theo bài giảng**
- **Direct Connect:** chuyển dữ liệu cỡ GB/s lên cloud qua mạng riêng, an toàn.
- **DataSync:** cài agent, di chuyển lượng lớn dữ liệu từ on-premises (NFS/SMB) sang S3, EFS, FSx for Windows.

**➕ Bổ sung**
Dữ liệu cực lớn mà đường truyền không đủ → Snow family (offline).

**Hiểu sâu hơn:** HPC cần dữ liệu đầu vào đến trước khi tính. DataSync dùng agent đọc NFS/SMB tại chỗ, nén, mã hoá, kiểm tra tính toàn vẹn và chạy theo lịch, nhanh hơn tự viết `rsync`/`aws s3 cp`. Direct Connect cho đường truyền riêng, băng thông ổn định, độ trễ thấp hơn Internet.

**Ví dụ:** Phòng lab có 200 TB dữ liệu giải trình tự gen trên NAS. Có Direct Connect 10 Gbps → DataSync đẩy vào S3 hằng đêm. Không có đường truyền tốt và cần xong trong vài ngày → Snowball Edge.

**Tình huống thi:** "Đồng bộ định kỳ dữ liệu NFS tại chỗ lên S3/EFS, tự động, có xác minh" → DataSync. Storage Gateway hợp khi ứng dụng tại chỗ cần *truy cập liên tục* kiểu file/volume tới AWS, không phải di chuyển một lần.

---

### Slide 227 · Compute and Networking
![Slide 227](images/slide-0227.png)

**🎙️ Theo bài giảng**
- **EC2:** instance tối ưu CPU hoặc GPU tuỳ loại phép tính.
- **Spot Instances / Spot Fleet** để tiết kiệm lớn, kết hợp **Auto Scaling** để scale theo khối lượng tính toán.
- Khi các instance cần nói chuyện để tính phân tán: **Cluster placement group** cho mạng tốt nhất (cùng rack, cùng AZ, độ trễ thấp, 10 Gbps).

**➕ Bổ sung**
**Hiểu sâu hơn:** Spot giảm chi phí đáng kể nhưng AWS có thể thu hồi với cảnh báo 2 phút, nên job phải chịu được gián đoạn (checkpoint, chạy lại). Auto Scaling giúp số node bám theo khối lượng công việc (ví dụ theo độ dài hàng đợi SQS).

**Ví dụ:** Hàng đợi SQS chứa 10.000 task. ASG Spot dùng nhiều instance type, scale theo `ApproximateNumberOfMessagesVisible / số instance`; xong thì scale về 0.

**Tình huống thi:** Batch phân tích chịu được ngắt, cần tối thiểu chi phí → Spot Fleet đa instance type. On-Demand hoặc Reserved đều đắt hơn cho tải chạy theo đợt.

**Bẫy:** Cluster placement group giới hạn 1 AZ nên không tương thích với yêu cầu "trải nhiều AZ để HA".
---

### Slide 228 · Compute and Networking (Enhanced Networking, EFA)
![Slide 228](images/slide-0228.png)

**🎙️ Theo bài giảng**
- **EC2 Enhanced Networking (SR-IOV):** băng thông cao hơn, nhiều packet/giây (PPS) hơn, độ trễ thấp hơn.
  - Lựa chọn 1 (mới và phổ biến): **ENA**, tới **100 Gbps**. Cần nhớ cho thi.
  - Lựa chọn 2: **Intel 82599 VF**, tới 10 Gbps, là bản cũ (legacy); nhắc để nhận ra nếu gặp.
- **EFA** (Elastic Fabric Adapter): ENA cải tiến chuyên cho HPC, **chỉ Linux**. Hợp giao tiếp giữa các node, workload tightly coupled (tính toán phân tán). Dùng chuẩn **MPI** và **bypass OS Linux** để có truyền tải độ trễ thấp và tin cậy hơn.
- Đề thi hay bắt phân biệt ENA, EFA, ENI, nên cần hiểu rõ.

**➕ Bổ sung**
**Hiểu sâu hơn:** ENI là card mạng ảo cơ bản của VPC (IP, security group, MAC). ENA là *driver* cho Enhanced Networking trên ENI, tăng băng thông và PPS. EFA là một ENA có thêm khả năng OS-bypass: ứng dụng (thư viện MPI/NCCL) nói chuyện thẳng với phần cứng mạng, bỏ qua kernel TCP/IP, nên độ trễ thấp và ổn định hơn.

**Ví dụ:** Mô phỏng khí động học 128 node dùng Open MPI trên `hpc6a` hoặc `c5n.18xlarge`: bật EFA khi launch, gắn Cluster placement group, cài EFA driver.

**Tình huống thi:** "Tăng throughput và giảm độ trễ cho web server" → ENA (Enhanced Networking). "Giao tiếp MPI giữa các node HPC độ trễ thấp" → EFA. Đáp án ENI thêm card mạng chỉ cho thêm IP hay security group, không tăng tốc.

| | Là gì | Dùng khi |
|---|---|---|
| ENI | Card mạng ảo | IP, SG, failover |
| ENA | Driver tốc độ cao (tới 100 Gbps) | Cần mạng nhanh |
| EFA | ENA + OS-bypass (Linux) | HPC/MPI/ML phân tán |

**Mẹo thi:** HPC + MPI + node-to-node độ trễ thấp → EFA (kèm Cluster placement group). Chỉ cần mạng nhanh hơn thông thường → ENA.

---

### Slide 229 · Storage
![Slide 229](images/slide-0229.png)

**🎙️ Theo bài giảng**
- **Gắn với instance:**
  - **EBS:** tới 256,000 IOPS với io2 Block Express.
  - **Instance Store:** hàng triệu IOPS, độ trễ thấp vì ở trên phần cứng của instance, nhưng mất dữ liệu nếu mất instance.
- **Network storage:**
  - **S3:** object lớn, không phải file system.
  - **EFS:** IOPS tăng theo tổng dung lượng, hoặc dùng provisioned mode để IOPS cao hơn.
  - **FSx for Lustre** (Linux + cluster): file system tối ưu HPC, hàng triệu IOPS, backend là S3.

**➕ Bổ sung**
**Hiểu sâu hơn:** Chọn storage theo vị trí và độ bền. Instance store nhanh nhất nhưng tạm thời. EBS bền hơn nhưng gắn với một AZ (và thường một instance). EFS chia sẻ qua nhiều instance, nhiều AZ. FSx for Lustre là file system song song, có thể liên kết với bucket S3: đọc lazy-load dữ liệu từ S3 và ghi kết quả ngược về S3.

**Ví dụ:** Dữ liệu gốc 100 TB nằm trên S3. Tạo FSx for Lustre liên kết bucket đó, mount trên 200 node, chạy job, rồi export kết quả về S3 và xoá file system để khỏi trả tiền.

**Tình huống thi:** "Hàng trăm node cần cùng đọc dataset từ S3 với throughput hàng trăm GB/s, độ trễ dưới ms" → FSx for Lustre. EFS không đạt hiệu năng tương đương cho HPC; S3 trực tiếp không phải file system POSIX.

| | Chia sẻ nhiều node | Hiệu năng HPC | Bền |
|---|---|---|---|
| Instance store | Không | Rất cao | Không |
| EBS | Hạn chế (io2 Multi-Attach) | Cao | Có |
| EFS | Có | Vừa | Có |
| FSx Lustre | Có | Rất cao | Scratch: không; Persistent: có |

**Mẹo thi:** HPC cần file system chia sẻ hiệu năng cao, đọc dữ liệu từ S3 → FSx for Lustre.

---

### Slide 230 · Automation and Orchestration
![Slide 230](images/slide-0230.png)

**🎙️ Theo bài giảng**
- **AWS Batch:** hỗ trợ **multi-node parallel jobs**, một job trải trên nhiều EC2. Dễ lên lịch job và tự khởi tạo EC2 tương ứng; Batch quản lý. Rất phổ biến cho HPC.
- **AWS ParallelCluster:** công cụ mã nguồn mở để triển khai HPC, cấu hình bằng file text, tự tạo VPC, subnet, loại cluster và loại instance. Cũng có thể gặp trong đề.
- Tổng kết: HPC không phải một dịch vụ mà là tổ hợp nhiều dịch vụ và tuỳ chọn; cần hiểu hết để tối đa hoá tính toán trên AWS.

**➕ Bổ sung**
Batch = chạy job theo hàng đợi. ParallelCluster = dựng cụm HPC kiểu truyền thống (có scheduler như Slurm).

**Hiểu sâu hơn:** AWS Batch gồm job definition (container, vCPU, RAM), job queue và compute environment (EC2, Spot hoặc Fargate). Bạn chỉ submit job, Batch tự scale instance lên/xuống. ParallelCluster phù hợp khi nhóm nghiên cứu đã quen Slurm và muốn môi trường giống cụm on-premises, có thể kèm FSx for Lustre.

**Ví dụ:**
```
aws batch submit-job --job-name sim-001 \
  --job-queue spot-queue --job-definition mpi-sim:3
```

**Tình huống thi:** "Chạy hàng nghìn job dạng container, không muốn quản lý server, dùng Spot" → AWS Batch. "Nhóm nghiên cứu muốn dựng nhanh cụm HPC dùng Slurm bằng file cấu hình" → ParallelCluster. Step Functions điều phối workflow nhưng không phải scheduler HPC.

---

## Bài 56 – Auto Scaling

### Slide 231 · Auto Scaling Groups – Dynamic Scaling Policies
![Slide 231](images/slide-0231.png)

**🎙️ Theo bài giảng**
- Ba kiểu chính sách:
  - **Target Tracking:** đơn giản và dễ cài nhất. Chọn một metric (ví dụ CPU trung bình của ASG) và một mục tiêu (ví dụ ~40%). CPU cao thì ASG thêm instance, thấp thì terminate bớt.
  - **Simple / Step Scaling:** tự tạo CloudWatch alarm. Ví dụ CPU > 70% thì thêm 2 unit; CPU < 30% thì bớt 1 unit. Phải tự viết luật nên phức tạp hơn nhưng kiểm soát tốt hơn.
  - **Scheduled Actions:** khi biết trước sự kiện, ví dụ 17h thứ Sáu hàng tuần có khuyến mãi nên tăng min capacity lên 10.

**➕ Bổ sung**
**Mẹo thi:** "Đơn giản nhất, ít cấu hình nhất" → Target Tracking. "Biết trước giờ cao điểm" → Scheduled.

**Hiểu sâu hơn**
- Target Tracking hoạt động như bộ điều nhiệt: bạn đặt 40% CPU, ASG tự tạo hai CloudWatch alarm (scale-out và scale-in) và tự tính cần thêm/bớt bao nhiêu instance. Bạn không phải viết alarm.
- Step Scaling cho phép bậc thang: CPU 60-80% thêm 1, CPU > 80% thêm 3. Phản ứng mạnh hơn khi tải vọt.
- Scheduled Actions đặt `min/max/desired` tại một thời điểm (cron hoặc một lần). Nó chạy độc lập với alarm.
- Target Tracking chỉ scale-in khi mọi alarm scale-in đều thoả, nên nó thận trọng khi giảm.

**Ví dụ**
```bash
aws autoscaling put-scaling-policy --auto-scaling-group-name web-asg \
  --policy-name cpu40 --policy-type TargetTrackingScaling \
  --target-tracking-configuration '{"PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},"TargetValue":40.0}'
```

**Tình huống thi:** Web app có khuyến mãi lúc 12:00 mỗi ngày, traffic tăng gấp 5 trong 1 phút. Cần có sẵn capacity từ 11:50. Đáp án: Scheduled Action nâng min capacity, kết hợp Target Tracking cho phần phát sinh. Chỉ dùng Target Tracking thì chậm vì phải chờ metric tăng và instance boot.

**So sánh**
| Loại | Khi dùng | Công sức |
|---|---|---|
| Target Tracking | Giữ một metric quanh giá trị mục tiêu | Thấp nhất |
| Step/Simple | Cần bậc thang, tự kiểm soát | Cao hơn (tự tạo alarm) |
| Scheduled | Biết trước thời điểm | Thấp, nhưng không phản ứng với tải thật |
| Predictive | Chu kỳ lặp lại, lấy từ lịch sử | Thấp |

---

### Slide 232 · Auto Scaling Groups – Predictive Scaling
![Slide 232](images/slide-0232.png)

**🎙️ Theo bài giảng**
- Predictive scaling liên tục dự báo tải và lên lịch scale trước.
- Học chu kỳ ngày/tuần từ lịch sử: tối thiểu 24 giờ dữ liệu, tối đa 14 ngày.
- Bắt đầu ở chế độ **forecast only**: xem dự báo trước khi cho nó scale thật.
- **Pre-launch:** tính xem cần bật bao nhiêu instance và bật trước N phút theo thời gian boot.
- Kết hợp với Target Tracking để đón các đợt tăng đột biến bất ngờ. Hai thứ cùng nhau cho scale chính xác.
- Hữu ích khi tải có quy luật lặp lại.

**➕ Bổ sung**
**Mẹo thi:** Tải có chu kỳ và instance khởi động chậm → Predictive Scaling. Nó không thay thế phản ứng thời gian thực.

**Hiểu sâu hơn**
- Reactive scaling (Target Tracking, Step) chỉ hành động sau khi metric đã tăng, cộng thêm thời gian instance boot. Với app khởi động chậm (nạp cache, JVM warm-up), người dùng đã chịu chậm trước khi capacity kịp tới.
- Predictive Scaling dùng machine learning trên metric lịch sử (CPU, network, request count) để dự báo 48 giờ tới và đặt capacity trước. Nó chỉ thêm capacity theo dự báo, không tự scale-in thấp hơn mức reactive policy yêu cầu.
- Chế độ **forecast only** giúp kiểm tra dự báo có khớp thực tế không trước khi bật **forecast and scale**.

**Ví dụ:** Hệ thống chấm công có cao điểm 8:30 mỗi sáng thứ Hai-thứ Sáu, app boot mất 6 phút. Predictive Scaling bật instance từ 8:15 nhờ pre-launch. Sự cố bất ngờ (một sự kiện lạ) vẫn do Target Tracking xử lý.

**Tình huống thi:** Ứng dụng có tải lặp lại theo ngày, người dùng phàn nàn chậm mỗi sáng khi ASG đang scale. Đáp án: Predictive Scaling (kết hợp Target Tracking). Scheduled Action cũng chạy được nhưng phải tự duy trì lịch; đề nói "tự động học theo mẫu" thì chọn Predictive. Predictive không hợp tải ngẫu nhiên, không có quy luật.

**Bẫy:** Cần ít nhất 24 giờ dữ liệu; tải không có chu kỳ thì dự báo vô ích.

---

### Slide 233 · Good metrics to scale on
![Slide 233](images/slide-0233.png)

**🎙️ Theo bài giảng**
- **CPUUtilization:** CPU trung bình.
- **RequestCountPerTarget:** giữ số request mỗi EC2 ổn định, tránh quá tải. Ví dụ target value 3 nghĩa là mỗi instance chỉ xử lý khoảng 3 request (đời thực sẽ đặt cỡ 1,000).
- **Average Network In/Out:** khi ứng dụng tốn nhiều băng thông (ví dụ upload/download video), vì instance có giới hạn mạng.
- **Custom metric** đẩy lên CloudWatch rồi scale theo.

**➕ Bổ sung**
**Mẹo thi:** Worker xử lý SQS → scale theo backlog per instance (custom metric), không phải CPU. Web app sau ALB → `RequestCountPerTarget`.

**Hiểu sâu hơn:** Metric tốt phải tỉ lệ nghịch với số instance: thêm instance thì giá trị metric trên mỗi instance giảm. CPU trung bình và `RequestCountPerTarget` thoả điều kiện này. Tổng số request toàn ALB thì không (thêm instance không làm nó giảm), nên không dùng trực tiếp để Target Tracking.

**Ví dụ:** Pipeline xử lý ảnh đọc từ SQS. Tính "backlog per instance" = `ApproximateNumberOfMessagesVisible` / số instance đang chạy, đẩy lên CloudWatch làm custom metric. Đặt target = 100 message/instance. Hàng đợi dài thì thêm instance, ngắn thì bớt.

**Tình huống thi:** Ứng dụng web sau ALB, mỗi instance chịu tối đa khoảng 1.000 request đồng thời nhưng CPU luôn thấp vì phần lớn là I/O. Đáp án: `ALBRequestCountPerTarget`. CPU không phản ánh tải thật nên scale sai.

| Ứng dụng | Metric nên dùng |
|---|---|
| Web/API sau ALB | `ALBRequestCountPerTarget` |
| Tính toán nặng | CPUUtilization |
| Streaming/upload | NetworkIn/NetworkOut |
| Worker SQS | Custom: backlog per instance |
| Dùng RAM nhiều | Custom (RAM không có sẵn, cần CloudWatch agent) |

---

### Slide 234 · Auto Scaling – Good to know
![Slide 234](images/slide-0234.png)

**🎙️ Theo bài giảng**
- Hỗ trợ Spot Fleet: trộn Spot và On-Demand trong ASG.
- **Lifecycle hooks:** làm việc trước khi instance vào dịch vụ hoặc trước khi bị terminate (dọn dẹp, lấy log, health check đặc biệt).
- **Instance scale-in protection:** bật cho cả ASG hoặc từng instance; instance đó không bao giờ bị chọn terminate khi scale-in. Ví dụ worker SQS lấy message ra thì tự bật bảo vệ, xử lý xong thì gỡ để có thể bị terminate nếu ít message.
- **EC2 termination protection** (trong console EC2) **không** chặn ASG scale-in. Nó chỉ chặn user/IAM terminate nhầm.
- Nâng cấp AMI: trước hết cập nhật launch template (hoặc launch configuration), sau đó có hai cách: terminate instance thủ công (CloudFormation có thể tự động hoá rolling upgrade), hoặc dùng **EC2 Instance Refresh**. Instance mới sinh ra mặc định dùng template mới.

**➕ Bổ sung**
**Mẹo thi:** Cần chạy việc trước khi instance bị terminate (xả log lên S3) → lifecycle hook (`Terminating:Wait`). Launch configuration đã lỗi thời, dùng launch template.

**Hiểu sâu hơn**
- **Lifecycle hook** làm instance dừng ở trạng thái chờ (`Pending:Wait` khi launch, `Terminating:Wait` khi terminate) cho tới khi bạn gọi `complete-lifecycle-action` hoặc hết timeout (mặc định 1 giờ). Thông báo thường đi qua EventBridge, SNS hoặc SQS để Lambda/script xử lý.
- **Scale-in protection** chỉ chặn ASG chọn instance đó khi scale-in. Nó không chặn health check thay thế instance lỗi, và không chặn bạn terminate tay.

**Ví dụ**
```bash
aws autoscaling put-lifecycle-hook --auto-scaling-group-name web-asg \
  --lifecycle-hook-name drain-logs \
  --lifecycle-transition autoscaling:EC2_INSTANCE_TERMINATING \
  --heartbeat-timeout 300 --default-result CONTINUE
```
Flow: `Scale-in -> Terminating:Wait -> EventBridge -> Lambda/SSM đẩy log lên S3 -> complete-lifecycle-action -> Terminated`

**Tình huống thi:** Cần cài agent bảo mật và đăng ký instance vào hệ thống quản lý trước khi nhận traffic. Đáp án: lifecycle hook `Pending:Wait`. User data đơn thuần không đảm bảo instance chưa nhận traffic khi cấu hình chưa xong.

| Cơ chế | Chặn cái gì |
|---|---|
| ASG scale-in protection | ASG terminate khi scale-in |
| EC2 termination protection | API `TerminateInstances` của người dùng, không chặn ASG |
| Lifecycle hook | Không chặn, chỉ tạm dừng để chạy việc |

---

### Slide 235 · Auto Scaling – Instance Refresh
![Slide 235](images/slide-0235.png)

**🎙️ Theo bài giảng**
- Mục tiêu: tạo lại toàn bộ EC2 theo launch template mới nhất.
- Quy trình: upload launch template mới (ví dụ AMI cập nhật) lên ASG, gọi API `StartInstanceRefresh`.
- Chỉ định **minimum healthy percentage** (ví dụ 60%) để không terminate hết cùng lúc.
- ASG tự terminate từng instance và tạo cái mới bằng template mới cho tới khi thay hết.
- Có thể chỉ định **warm-up time**: thời gian để instance sẵn sàng rồi mới tiếp tục thay instance cũ.

**➕ Bổ sung**
```bash
aws autoscaling start-instance-refresh \
  --auto-scaling-group-name web-asg \
  --preferences '{"MinHealthyPercentage":60,"InstanceWarmup":300}'
```
**Mẹo thi:** "Thay AMI cho toàn ASG, không gián đoạn, không tự viết script" → Instance Refresh.

**Hiểu sâu hơn:** Đổi launch template chỉ áp dụng cho instance mới. Instance đang chạy vẫn giữ AMI cũ. Instance Refresh thay chúng theo từng đợt: terminate một phần, launch bản mới, chờ khỏe và hết warm-up, rồi mới sang đợt tiếp. `MinHealthyPercentage=60` nghĩa là luôn còn ít nhất 60% capacity khoẻ trong lúc thay (đợt đầu tối đa 40%).

**Ví dụ:** Có bản vá bảo mật OS, bạn build AMI mới `ami-0new`, tạo version mới của launch template, đặt `--launch-template` default sang version đó rồi chạy lệnh trên. Có thể theo dõi bằng `aws autoscaling describe-instance-refreshes`.

**Tình huống thi:** Cần thay 200 instance sang AMI mới, giữ ≥ 90% capacity, không viết script. Đáp án: Instance Refresh với `MinHealthyPercentage=90`. Phương án "terminate tay từng instance" hay Lambda tự viết là đúng về chức năng nhưng không phải ít công sức nhất. Tạo ASG mới là blue/green, tốn nhiều bước hơn.

**Bẫy:** Instance Refresh là rolling, không có rollback tức thời như blue/green. Nếu có `Checkpoints` thì có thể dừng ở 20% để kiểm tra. Hãy đảm bảo `InstanceWarmup` đủ dài, nếu không ASG thay quá nhanh khi app chưa sẵn sàng.

---

### Slide 236 · Auto Scaling – Scaling Processes
![Slide 236](images/slide-0236.png)

**🎙️ Theo bài giảng**
- **Launch:** thêm EC2, tăng capacity. **Terminate:** bớt EC2, giảm capacity.
- **HealthCheck:** kiểm tra sức khoẻ instance. **ReplaceUnhealthy:** terminate instance lỗi và tạo lại.
- **AZRebalance:** giữ số instance cân bằng giữa các AZ.
- **AlarmNotification:** nhận thông báo từ CloudWatch cho việc scale.
- **ScheduledActions:** chạy các scheduled action đã tạo.
- **AddToLoadBalancer:** gắn instance vào load balancer hoặc target group.
- **InstanceRefresh:** thực hiện instance refresh.
- Tất cả process này có thể **suspend**. Ví dụ muốn debug instance lỗi thì suspend `ReplaceUnhealthy`.

**➕ Bổ sung**

**Hiểu sâu hơn:** Mỗi hoạt động của ASG là một process riêng, nên bạn tắt từng cái mà không làm hỏng cả nhóm. Suspend cho phép "đóng băng" hành vi tự động khi cần điều tra hoặc bảo trì.

**Ví dụ**
```bash
aws autoscaling suspend-processes --auto-scaling-group-name web-asg \
  --scaling-processes ReplaceUnhealthy AZRebalance
aws autoscaling resume-processes --auto-scaling-group-name web-asg \
  --scaling-processes ReplaceUnhealthy AZRebalance
```
- Instance báo lỗi nhưng cần SSH vào đọc log: suspend `ReplaceUnhealthy` để ASG không terminate nó.
- Đang migrate dữ liệu, không muốn scale: suspend `Launch` và `Terminate`.
- Cần instance không bị chuyển AZ khi rebalance: suspend `AZRebalance`.

**Tình huống thi:** Một instance trong ASG liên tục bị terminate trước khi kỹ sư kịp lấy log. Đáp án: suspend `ReplaceUnhealthy` (hoặc đưa instance sang `Standby`). Tắt hẳn health check hay xoá ASG đều quá mạnh tay.

**Bẫy:** Suspend `Launch` thì ASG không tạo instance mới kể cả khi đang thiếu capacity. Nhớ resume sau khi xong. `Standby` là cách khác: tách tạm instance khỏi dịch vụ để bảo trì mà không bị thay thế.

---

### Slide 237 · Auto Scaling – Health Checks
![Slide 237](images/slide-0237.png)

**🎙️ Theo bài giảng**
- ASG phụ thuộc health check. Các loại: **EC2 status checks**; **ELB health checks** (HTTP, khi có ELB phía trước); **custom health check** (gửi trạng thái bằng CLI/SDK qua API `SetInstanceHealth`).
- Instance bị coi là lỗi thì ASG terminate và launch cái mới.
- Health check tệ sẽ làm ASG terminate hàng loạt instance, nên health check phải đơn giản và kiểm tra đúng thứ cần kiểm tra: sức khoẻ của instance.
- **Grace period:** thời gian trước khi instance mới có thể bị đánh dấu lỗi, mặc định **300 giây**. Tăng nếu bootstrap lâu, giảm nếu muốn phát hiện lỗi nhanh hơn.
- Ví dụ tốt: ASG gọi route `/health-server`, server chỉ trả "tôi còn sống". Ví dụ xấu: route `/number-customers` phải gọi RDS để đếm khách hàng; DB lỗi hay chậm thì ASG cho rằng EC2 lỗi và terminate nó.

**➕ Bổ sung**
DB chậm làm mọi instance cùng bị đánh dấu lỗi, ASG terminate hết, hệ thống sập dây chuyền. **Mẹo thi:** instance liên tục bị terminate ngay sau launch → grace period quá ngắn so với thời gian bootstrap.

**Hiểu sâu hơn:** Mặc định ASG chỉ dùng EC2 status check. Nếu ASG gắn target group của ALB mà bạn không bật ELB health check type, ASG vẫn coi instance "khoẻ" dù app đã chết (EC2 vẫn chạy). Phải bật health check type `ELB` thì ASG mới terminate instance mà ALB đánh dấu unhealthy.

**Ví dụ**
```bash
aws autoscaling update-auto-scaling-group --auto-scaling-group-name web-asg \
  --health-check-type ELB --health-check-grace-period 300
aws autoscaling set-instance-health --instance-id i-0abc --health-status Unhealthy
```

**Tình huống thi:** App Tomcat trên EC2 bị treo, EC2 vẫn "running" nên ASG không thay. Đáp án: đổi health check type sang ELB (ALB kiểm tra HTTP). Chỉ dựa EC2 status check là sai vì nó chỉ kiểm tra phần cứng/hệ điều hành. Dùng custom health check chỉ khi cần logic riêng (ví dụ phần mềm bên thứ ba báo lỗi).

| Loại | Phát hiện |
|---|---|
| EC2 status | Lỗi phần cứng, OS, mạng cơ bản |
| ELB | App không trả lời HTTP đúng |
| Custom | Điều kiện bạn tự định nghĩa qua `SetInstanceHealth` |

**Bẫy:** ALB health check và ASG health check là hai thứ khác nhau; ALB chỉ ngừng gửi traffic, ASG mới là bên thay instance.

---

## Bài 57 – Auto Scaling Update Strategies

### Slide 238 · Auto Scaling – Updating an application
![Slide 238](images/slide-0238.png)

**🎙️ Theo bài giảng**
- Bài này cho thấy quyết định của solutions architect và hệ quả của chúng, qua việc đơn giản là cập nhật ứng dụng trong ASG.
- Bối cảnh: client → ALB → ASG, mọi EC2 dùng chung một launch template; muốn chuyển sang template mới.
- Thầy gợi ý dừng video, tự vẽ ra các cách cập nhật và kiến trúc tương ứng.

**➕ Bổ sung**
- Khi tự vẽ, hãy trả lời ba câu: (1) có chấp nhận gián đoạn không, (2) rollback nhanh cỡ nào, (3) có cần thử với một phần nhỏ traffic không. Câu trả lời quyết định chọn rolling (Instance Refresh), chia target group, hay hai ALB + Route 53.
- Liên hệ thi: cùng một đề có thể có 3 đáp án chạy được; chọn cái khớp từ khoá như "ít công sức nhất", "rollback tức thì", "kiểm thử bằng một phần traffic".

---

### Slide 239 · Auto Scaling – Solution Architecture
![Slide 239](images/slide-0239.png)

**🎙️ Theo bài giảng**
- **Cách 1: giữ ASG, tạo launch template mới.** Có thể phải tăng gấp đôi capacity để tạo instance mới. Vì cùng ASG nên cùng target group; ALB gửi request tới cả hai phiên bản cùng lúc. Khi tin tưởng bản v2 thì terminate instance của template v1. Hoạt động tốt nhưng traffic bị chia đều qua mọi phiên bản (cùng target group).
- **Cách 2: tạo ASG mới kèm target group thứ hai** (template v2). ALB chia traffic giữa hai target group: cho một lượng nhỏ sang ASG 2 để thử, nếu ổn thì dịch dần, cuối cùng bỏ target group cũ. Client chỉ biết một ALB nên không có vấn đề cache phía client; ALB là nơi chuyển traffic.

**➕ Bổ sung**
Cách 2 hợp blue/green và canary, dễ rollback bằng cách kéo weight về 0.

**Hiểu sâu hơn:** ALB listener rule có thể có nhiều target group với **weight** (ví dụ 90/10). Mỗi target group gắn với một ASG riêng, nên bản v1 và v2 hoàn toàn tách nhau. Chuyển traffic diễn ra ở ALB nên có hiệu lực ngay, không phụ thuộc cache DNS của client.

**Ví dụ**
```bash
aws elbv2 modify-listener --listener-arn $LISTENER --default-actions '[{
 "Type":"forward","ForwardConfig":{"TargetGroups":[
  {"TargetGroupArn":"'$TG_V1'","Weight":90},
  {"TargetGroupArn":"'$TG_V2'","Weight":10}]}}]'
```
Flow: `Client -> ALB -> (90%) TG-v1 -> ASG-v1 | (10%) TG-v2 -> ASG-v2`

**Tình huống thi:** Cần thử bản mới với 10% người dùng và rollback trong vài giây nếu lỗi. Đáp án: ASG mới + target group mới, chỉnh weight ở ALB. Cách 1 (cùng ASG, cùng target group) không kiểm soát được tỉ lệ traffic. Route 53 weighted rollback chậm vì TTL.

| Cách | Kiểm soát traffic | Rollback | Độ phức tạp |
|---|---|---|---|
| 1. Cùng ASG, template mới | Không (theo số instance) | Chậm | Thấp |
| 2. ASG + TG mới | Theo weight ALB | Nhanh | Trung bình |

---

### Slide 240 · Auto Scaling – Solution Architecture (two ALBs + Route 53)
![Slide 240](images/slide-0240.png)

**🎙️ Theo bài giảng**
- **Cách 3 (phức tạp hơn):** ALB 1 + ASG v1 giữ nguyên; tạo hẳn ALB 2 + ASG mới với template v2, hai kiến trúc độc lập.
- Dùng **Route 53** với CNAME và **weighted records** để client được chia giữa hai ALB theo weight; một phần nhỏ client sang ALB 2 trước.
- Rủi ro: phụ thuộc client tuân thủ DNS query và TTL, nên phải migrate chậm; client cư xử không chuẩn vẫn có thể gọi ALB 1.
- Ưu điểm: test độc lập ALB 2 trước khi đưa vào Route 53, ví dụ test client thủ công và load test, rồi mới chuyển dần.
- Kết luận: AWS không có một cách duy nhất. Lựa chọn phụ thuộc độ phức tạp chấp nhận được, yêu cầu và số thành phần muốn dùng. Trong kỳ thi có thể nhiều đáp án đúng, nhưng chỉ một đáp án phù hợp nhất với mục tiêu; đó là chỗ làm bài thi Professional khó.

**➕ Bổ sung**
**Mẹo thi:** Cần chuyển traffic tức thời, không chờ DNS → chia weight ở ALB (hai target group). Cần cách ly hoàn toàn hai môi trường → hai ALB + Route 53 weighted.

**Hiểu sâu hơn:** Với hai ALB, Route 53 trả về DNS của ALB nào theo weight (ví dụ 95/5). Mỗi môi trường có ALB, target group, ASG, thậm chí security group riêng. Vì trộn ở tầng DNS, resolver và client lưu cache theo TTL nên việc chuyển (và rollback) không tức thì. Đặt TTL thấp (ví dụ 60 giây) trước khi bắt đầu.

**Ví dụ:** Nâng cấp lớn (đổi runtime, đổi cấu hình ALB, đổi cả listener/WAF). Bạn dựng sẵn ALB 2 + ASG v2, load test trực tiếp qua DNS name của ALB 2, rồi mới thêm record weighted 5% rồi 25% rồi 100%.

**Tình huống thi:** Cần test toàn bộ stack mới, kể cả cấu hình ALB, độc lập với production trước khi nhận traffic thật. Đáp án: ALB + ASG mới, dùng Route 53 weighted. Chia weight giữa hai target group không cho phép thử thay đổi của chính ALB.

| Tiêu chí | 2 target group trên 1 ALB | 2 ALB + Route 53 |
|---|---|---|
| Tốc độ chuyển traffic | Tức thì | Theo TTL |
| Cách ly | Chỉ tầng instance | Toàn bộ stack |
| Chi phí | Thấp | Cao hơn (thêm ALB) |

**Bẫy:** Route 53 weighted không health-aware nếu thiếu health check; client không tôn trọng TTL vẫn có thể gọi ALB cũ.

---

## Bài 58 – Spot Instances & Spot Fleet

### Slide 241 · EC2 Spot Instances
![Slide 241](images/slide-0241.png)

**🎙️ Theo bài giảng**
- Rẻ tới **90%** so với On-Demand.
- Đặt **max spot price**; có instance khi giá spot hiện tại thấp hơn mức đó. Giá do AWS quyết định theo cung và cầu, nên có thể tăng theo thời gian.
- Nếu giá spot vượt max, bạn chọn **stop** hoặc **terminate**, có **2 phút** grace period để tắt gọn, lưu file.
- Hợp cho batch job, phân tích dữ liệu, workload chịu được lỗi. Không dùng cho job quan trọng hoặc database vì AWS có thể thu hồi rất nhanh.

**➕ Bổ sung**
Nếu cần tiếp tục công việc sau khi bị thu hồi, lưu trạng thái ra S3/EBS/SQS.

**Hiểu sâu hơn:** Spot là capacity EC2 dư của AWS. Khi AWS cần lại capacity (hoặc giá vượt max), instance bị thu hồi (interruption). Bạn nhận cảnh báo 2 phút qua instance metadata (`/latest/meta-data/spot/instance-action`) và qua EventBridge ("EC2 Spot Instance Interruption Warning"). Trong 2 phút đó hãy checkpoint, xả log, hoặc deregister khỏi ALB.

**Ví dụ:** Job render video chia thành nhiều frame, mỗi worker lấy frame từ SQS. Spot bị thu hồi giữa chừng thì message chưa xoá sẽ hiện lại sau visibility timeout và worker khác xử lý tiếp. Thiết kế chịu lỗi này khiến Spot an toàn.
```bash
aws ec2 request-spot-instances --instance-count 1 --type one-time \
  --launch-specification file://spec.json
```

**Tình huống thi:** Xử lý batch ban đêm, chịu được gián đoạn, cần chi phí thấp nhất. Đáp án: Spot Instances (kèm SQS/checkpoint). Reserved/Savings Plans phù hợp tải ổn định liên tục; Dedicated Host dành cho license/compliance. Spot **không** phù hợp cho database chính hay tác vụ phải hoàn tất đúng hạn không chịu gián đoạn.

| Loại | Giá | Có bị thu hồi | Hợp với |
|---|---|---|---|
| On-Demand | Cao nhất | Không | Ngắn hạn, không đoán trước |
| Reserved/Savings Plans | Giảm 1-3 năm | Không | Tải ổn định |
| Spot | Rẻ nhất (đến 90%) | Có | Batch, big data, CI |

**Bẫy:** *Spot Block* (thời hạn cố định 1-6 giờ) đã bị AWS ngừng; đừng chọn nếu đề chỉ ra lựa chọn mới.

---

### Slide 242 · EC2 Spot Instances (console)
![Slide 242](images/slide-0242.png)

**🎙️ Theo bài giảng**
- Ví dụ biểu đồ giá spot của `m4.large` trong 3 tháng ở us-east-1: giá khác nhau giữa các AZ (1a, 1b, 1c…) và biến động theo thời gian.
- Đường nét đứt ngang là max price do bạn đặt: giá dưới đường đó thì có instance, trên đường đó thì bị stop/terminate.
- Giá spot thấp hơn nhiều so với On-Demand. Đặt max rất cao thì gần như không bao giờ mất instance; đặt thấp thì có lúc giá vượt mức.
- Nên đặt max price mức bạn chấp nhận về kinh tế, và đảm bảo nếu mất instance thì không mất dữ liệu.

**➕ Bổ sung**
Thực tế nên để max price mặc định (bằng On-Demand) và dùng chiến lược phân bổ tốt thay vì đoán giá.

**Hiểu sâu hơn:** Giá spot khác nhau theo từng instance type và từng AZ, vì mỗi cặp (type, AZ) là một "capacity pool" riêng. Biểu đồ trong slide cho thấy: cùng `m4.large` nhưng AZ này đắt hơn AZ kia. Hệ quả: nếu chỉ dùng một type ở một AZ, bạn dễ bị thu hồi khi pool đó cạn. Rải ra nhiều type/AZ sẽ giảm rủi ro.

**Ví dụ:** Thay vì ghim `m4.large` ở `us-east-1a`, khai báo `m4.large, m5.large, c5.large` ở 3 AZ (9 pool). Một pool biến mất thì 8 pool còn lại vẫn cấp capacity.

**Tình huống thi:** Spot Instance hay bị thu hồi, dù giá spot luôn thấp hơn max price. Đáp án: nguyên nhân là hết capacity ở pool (không phải do giá). Cách xử lý: đa dạng hoá instance type và AZ, dùng `capacityOptimized`/`priceCapacityOptimized`. Chỉ nâng max price không giải quyết được.

**Bẫy:** Mô hình giá spot hiện nay mượt hơn trước và ít phụ thuộc vào đấu giá. Trong đề, "max price" chủ yếu là mức trần chi phí bạn chấp nhận.

---

### Slide 243 · Spot Fleets
![Slide 243](images/slide-0243.png)

**🎙️ Theo bài giảng**
- Spot Fleet là cách tiết kiệm tối đa: một tập Spot Instance và tuỳ chọn On-Demand (nên gọi là fleet).
- Fleet cố đạt **target capacity** trong ràng buộc về giá.
- Khai báo nhiều **launch pool** (instance type, OS, AZ khác nhau); fleet chọn pool phù hợp nhất. Dừng launch khi chạm ngân sách hoặc đủ capacity.
- Chiến lược phân bổ cần nhớ:
  - **lowestPrice:** lấy từ pool giá thấp nhất; tối ưu chi phí, hợp workload ngắn. Thầy nói đây là chiến lược hay gặp nhất trong đề.
  - **diversified:** rải đều qua mọi pool; tốt cho availability và workload dài vì một pool biến mất thì pool khác vẫn chạy.
  - **capacityOptimized:** pool có capacity tối ưu cho số instance cần.
  - **priceCapacityOptimized:** chọn pool có capacity cao nhất trước, rồi trong đó chọn pool giá thấp nhất; lựa chọn tốt nhất cho đa số workload (khuyến nghị).
- Khác biệt: Spot request đơn giản chỉ rõ loại instance và AZ; Spot Fleet cho phép nhiều instance type/AZ và để AWS chọn theo giá thấp nhất, nên tiết kiệm thêm.

**➕ Bổ sung**

**Hiểu sâu hơn:** Spot Fleet = tập launch pool + target capacity + chiến lược phân bổ. Fleet có thể trộn On-Demand làm "nền" ổn định và Spot làm phần co giãn. Khi một pool bị thu hồi, fleet tự launch thay ở pool khác để giữ target capacity (với `Type: maintain`).

**Ví dụ**
```json
{
  "TargetCapacity": 20,
  "AllocationStrategy": "priceCapacityOptimized",
  "Type": "maintain",
  "LaunchTemplateConfigs": [{
    "LaunchTemplateSpecification": {"LaunchTemplateId": "lt-0abc", "Version": "$Latest"},
    "Overrides": [
      {"InstanceType": "c5.large", "SubnetId": "subnet-a"},
      {"InstanceType": "c5a.large", "SubnetId": "subnet-b"}
    ]
  }]
}
```

**Tình huống thi:** Xử lý dữ liệu chạy nhiều giờ, cần giảm khả năng bị thu hồi hàng loạt cùng lúc. Đáp án: `diversified` hoặc `capacityOptimized`/`priceCapacityOptimized`. `lowestPrice` dồn vào một pool rẻ nhất nên dễ mất cả nhóm cùng lúc; nó chỉ hợp job ngắn, ưu tiên giá.

| Chiến lược | Ưu tiên | Hợp với |
|---|---|---|
| lowestPrice | Giá thấp nhất | Job ngắn |
| diversified | Rải đều | Job dài, cần availability |
| capacityOptimized | Ít bị thu hồi nhất | Job dài, chịu giá cao hơn chút |
| priceCapacityOptimized | Cân bằng giá và capacity | Mặc định khuyến nghị |

**Gợi ý:** Trong ASG hiện đại, dùng *mixed instances policy* với Spot thay vì Spot Fleet riêng lẻ.

---

## Bài 59 – Amazon ECS - Elastic Container Service

### Slide 244 · What is Docker?
![Slide 244](images/slide-0244.png)

**🎙️ Theo bài giảng**
- Docker là nền tảng phát triển phần mềm để triển khai ứng dụng, đóng gói thành **container** chạy trên bất kỳ OS nào.
- Ứng dụng chạy giống nhau ở mọi nơi: không lỗi tương thích, hành vi dự đoán được, ít việc hơn, dễ bảo trì và triển khai; dùng được với mọi ngôn ngữ, OS, công nghệ.
- Kiểm soát được RAM/CPU cấp cho mỗi container; scale lên xuống trong vài giây; hiệu quả hơn máy ảo (VM).

**➕ Bổ sung**

**Hiểu sâu hơn:** Container đóng gói code và thư viện phụ thuộc thành một **image**; mọi container dùng chung kernel của host. VM thì mỗi máy có một OS đầy đủ riêng, nên nặng và khởi động chậm hơn (phút so với giây). Image được lưu trong registry (Docker Hub, **Amazon ECR**) và được tạo từ `Dockerfile`.

**Ví dụ**
```dockerfile
FROM public.ecr.aws/docker/library/node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci --omit=dev
CMD ["node","server.js"]
```
`docker build -t shop-api . && docker push <acct>.dkr.ecr.<region>.amazonaws.com/shop-api`

**Tình huống thi:** Công ty có app on-prem phụ thuộc phiên bản thư viện cụ thể và muốn chạy y hệt trên AWS với thời gian khởi động vài giây. Đáp án: đóng gói thành container. VM/AMI cũng chạy được nhưng nặng, khởi động chậm hơn.

| | Container | VM |
|---|---|---|
| Cô lập | Cấp tiến trình, chung kernel | Cấp phần cứng ảo, OS riêng |
| Khởi động | Giây | Phút |
| Dung lượng | MB | GB |

---

### Slide 245 · Docker Containers Management on AWS
![Slide 245](images/slide-0245.png)

**🎙️ Theo bài giảng**
- Cần một nền tảng quản lý container. Có ba lựa chọn:
  - **ECS:** nền tảng container riêng của Amazon.
  - **EKS:** Kubernetes do AWS quản lý (Kubernetes là phần mềm mã nguồn được dùng rộng rãi để quản lý container).
  - **Fargate:** nền tảng container serverless của Amazon, chạy được với cả ECS và EKS.

**➕ Bổ sung**

**Hiểu sâu hơn:** Cần phân biệt hai tầng. **Orchestrator** (ECS hoặc EKS) quyết định chạy container nào, ở đâu, bao nhiêu. **Compute** (EC2 hoặc Fargate) là nơi container thực sự chạy. Vì vậy câu hỏi "ECS hay EKS" độc lập với "EC2 hay Fargate".

**Ví dụ:** Đội đã dùng Kubernetes on-prem và muốn giữ công cụ `kubectl`, Helm: chọn EKS (có thể kèm Fargate). Đội mới, muốn tích hợp sâu với IAM/ALB và ít việc vận hành: ECS + Fargate.

**Tình huống thi:** Cần chạy container, không muốn quản lý máy chủ, và công ty không dùng Kubernetes. Đáp án: ECS với Fargate. EKS thêm độ phức tạp của Kubernetes; ECS trên EC2 vẫn phải quản lý instance.

| | ECS | EKS |
|---|---|---|
| Công nghệ | Của AWS | Kubernetes chuẩn mở |
| Chuyển sang cloud khác | Khó | Dễ hơn |
| Độ phức tạp | Thấp | Cao hơn |
| Compute | EC2, Fargate | EC2, Fargate |

---

### Slide 246 · Amazon ECS – Use cases
![Slide 246](images/slide-0246.png)

**🎙️ Theo bài giảng**
- **Microservices:** chạy nhiều container trên cùng một máy; có service discovery giúp các service gọi nhau; tích hợp trực tiếp với ALB và NLB; có Auto Scaling.
- **Batch / scheduled task:** lên lịch ECS task chạy On-Demand, Reserved hoặc Spot.
- **Migrate lên cloud:** Dockerize ứng dụng đang chạy on-premises rồi chuyển container sang ECS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- *Microservices:* mỗi service là một ECS service với ASG task riêng, đăng ký vào target group của ALB/NLB. Service discovery qua **AWS Cloud Map** (ECS Service Discovery) cấp DNS nội bộ như `orders.local` để service gọi nhau mà không cần hard-code IP. 
- *Batch:* **EventBridge** lên lịch chạy ECS task (ví dụ 2h sáng), task chạy xong thì dừng; trả tiền theo thời gian chạy. 
- *Migrate:* "lift and shift" gọn hơn việc viết lại, nhờ container cô lập phụ thuộc.

**Ví dụ**
`Client -> ALB -> ECS service "orders" (3 tasks) -> Cloud Map: payments.local -> ECS service "payments"`

**Tình huống thi:** Hàng chục microservice cần gọi nhau bằng tên, tự scale, tích hợp ALB và ít việc vận hành. Đáp án: ECS service + Cloud Map (hoặc Service Connect) + ALB. Tự chạy Docker trên EC2 thủ công thiếu scheduler và service discovery.

---

### Slide 247 · Amazon ECS – Concepts
![Slide 247](images/slide-0247.png)

**🎙️ Theo bài giảng**
- **ECS Cluster:** nhóm logic các EC2 instance.
- **ECS Service:** quy định cần chạy bao nhiêu task và chạy thế nào.
- **Task Definition:** metadata dạng JSON cho ECS biết cách chạy Docker container (tên image, CPU, RAM…).
- **ECS Task:** một instance của task definition chạy trong service; thực chất chạy các Docker container.
- **IAM role:** hai loại. *EC2 Instance Profile* dùng cho EC2 do cluster quản lý (gọi API tới ECS, gửi log…). *ECS Task IAM Role* gán cho từng task, cho phép task gọi API tới S3, DynamoDB…

**➕ Bổ sung**

**Hiểu sâu hơn:** Ba khái niệm lồng nhau. **Task Definition** là bản thiết kế (như `docker-compose` cho một nhóm container): image, CPU, memory, port, biến môi trường, log driver. **Task** là một lần chạy bản thiết kế đó. **Service** giữ cho đủ N task luôn chạy; task chết thì service tạo lại, và nối với ALB. Task chạy một lần (batch) thì dùng `run-task`, không cần service.

**Ví dụ**
```json
{"family":"web","networkMode":"awsvpc","requiresCompatibilities":["FARGATE"],
 "cpu":"256","memory":"512",
 "containerDefinitions":[{"name":"app","image":"123456789012.dkr.ecr.us-east-1.amazonaws.com/web:1.2",
  "portMappings":[{"containerPort":8080}]}]}
```

**Tình huống thi:** Cần luôn có đúng 4 bản sao của một API, tự thay thế bản chết. Đáp án: ECS Service với desired count = 4. `run-task` chỉ chạy một lần và không tự thay thế.

| Khái niệm | Vai trò |
|---|---|
| Cluster | Nhóm tài nguyên tính toán |
| Task Definition | Bản thiết kế (JSON) |
| Task | Bản chạy của task definition |
| Service | Giữ N task luôn chạy, gắn ALB |

---

### Slide 248 · Amazon ECS – Concepts (diagram)
![Slide 248](images/slide-0248.png)

**🎙️ Theo bài giảng**
- Trong cluster có EC2 instance chạy service A; để chạy service phải cung cấp task definition, khi được instantiate thì container chạy trên EC2.
- Có thể thêm EC2; service đặt task lên các EC2 đó. Các EC2 được quản lý bởi một **Auto Scaling group**.
- Để EC2 thuộc cluster ECS cần **EC2 instance profile** cho phép đăng ký với ECS và gửi log tới CloudWatch Logs.
- Task cần truy cập S3 thì gán **task IAM role** cho task trong service.
- Có thể có service thứ hai, thứ ba…; mỗi service có task riêng, được đặt lên các EC2 còn chỗ.

**➕ Bổ sung**

**Hiểu sâu hơn:** Với EC2 launch type, bạn phải quản lý hai tầng scale: số **task** (service auto scaling) và số **EC2** (ASG). Mỗi EC2 chạy **ECS agent** để báo cáo tài nguyên còn trống cho ECS; scheduler dùng thông tin đó để đặt task (placement strategy: `binpack`, `spread`, `random`). Cluster capacity provider giúp ASG tự scale theo nhu cầu task.

**Ví dụ**
```
Cluster
 ├─ ASG (EC2 + ECS agent + instance profile)
 │    ├─ Task A1, A2 (service A, task role -> S3)
 │    └─ Task B1 (service B)
```
User data đăng ký instance vào cluster: `echo ECS_CLUSTER=prod >> /etc/ecs/ecs.config`.

**Tình huống thi:** Task ở trạng thái PENDING, không đặt được dù service muốn 10 task. Nguyên nhân thường gặp: cluster hết CPU/RAM trên EC2 (cần scale ASG hoặc dùng capacity provider), hoặc không có port trống. Fargate loại bỏ hẳn vấn đề này.

**Bẫy:** EC2 instance profile ≠ task role (xem slide sau).

---

### Slide 249 · Amazon ECS – IAM Roles for ECS
![Slide 249](images/slide-0249.png)

**🎙️ Theo bài giảng**
- **EC2 Instance Profile** (chỉ với EC2 launch type): ECS agent (chạy bằng Docker trên EC2) dùng để đăng ký instance và nói chuyện với ECS.
- **Task Execution Role:** ECS/Fargate dùng để khởi động task: pull image từ ECR, gửi log, lấy secret.
- **Task Role:** code ứng dụng dùng khi gọi dịch vụ AWS khác (S3, DynamoDB…); **mỗi task definition một task role**.
- Phải phân biệt được các role này. Nguyên tắc: **không đặt access key trong container**.

**➕ Bổ sung**
**Mẹo thi:** Pull image ECR/ghi log/đọc secret lúc khởi động lỗi → kiểm tra *task execution role*. Ứng dụng không gọi được S3 → kiểm tra *task role*.

**Hiểu sâu hơn:** Hãy nghĩ theo "ai đang làm việc". Lúc *khởi động task*, người làm là ECS/Fargate agent (kéo image, ghi log, lấy secret) → dùng **task execution role** (managed policy `AmazonECSTaskExecutionRolePolicy`). Lúc *code chạy*, người làm là ứng dụng của bạn → dùng **task role**. Trên EC2 launch type còn có **instance profile** cho ECS agent trên host.

**Ví dụ:** Task role chỉ cho phép đọc một bucket:
```json
{"Version":"2012-10-17","Statement":[{"Effect":"Allow",
 "Action":"s3:GetObject","Resource":"arn:aws:s3:::reports-bucket/*"}]}
```
Trust policy của task role phải cho `ecs-tasks.amazonaws.com` assume role.

**Tình huống thi:** Hai service trong cùng cluster EC2, service A chỉ được ghi DynamoDB, service B chỉ được đọc S3. Đáp án: mỗi task definition một task role riêng (least privilege). Gắn quyền vào instance profile là sai vì mọi task trên host đều thừa hưởng.

| Role | Ai dùng | Dùng để |
|---|---|---|
| Instance profile | ECS agent trên EC2 | Đăng ký cluster, log |
| Task execution role | ECS/Fargate agent | Pull ECR, log, secrets |
| Task role | Code trong container | Gọi S3, DynamoDB... |

---

### Slide 250 · ECS Integration with SSM Parameter Store & Secrets Manager
![Slide 250](images/slide-0250.png)

**🎙️ Theo bài giảng**
- Dữ liệu nhạy cảm được inject vào container dưới dạng **biến môi trường**. Lưu trong **SSM Parameter Store** hoặc **Secrets Manager**, rồi tham chiếu trong container definition.
- Ví dụ: secret (DB password) ở Secrets Manager, API key ở Parameter Store. **Task execution role** lo phần lúc boot: lấy secret, giải mã bằng `kms:Decrypt` với KMS key mà secret đã dùng, lấy parameter, rồi inject thành biến môi trường lúc runtime.
- Sau đó code trong container, nhờ **task role**, kết nối RDS hoặc gọi API.
- Secret không bao giờ ghi thẳng vào task definition, chỉ là tham chiếu; việc lấy về lúc boot là tự động.

**➕ Bổ sung**

**Hiểu sâu hơn:** Trong container definition, phần `secrets` chứa `name` (tên biến môi trường) và `valueFrom` (ARN của secret hoặc parameter). ECS lấy giá trị khi task **bắt đầu** và gán vào biến. Nếu secret đổi sau đó, task đang chạy không tự cập nhật; cần chạy lại task. Vì ECS lấy giá trị bằng execution role nên role đó cần `secretsmanager:GetSecretValue` hoặc `ssm:GetParameters` (và `kms:Decrypt` nếu dùng CMK).

**Ví dụ**
```json
"secrets": [
  {"name":"DB_PASSWORD","valueFrom":"arn:aws:secretsmanager:us-east-1:123456789012:secret:prod/db-AbCd"},
  {"name":"API_KEY","valueFrom":"arn:aws:ssm:us-east-1:123456789012:parameter/prod/api-key"}
]
```

**Tình huống thi:** Cần đưa mật khẩu DB vào container mà không nằm trong image, task definition dạng text hay biến môi trường lộ trong console. Đáp án: `secrets` trỏ tới Secrets Manager/SSM SecureString. Đặt giá trị vào `environment` là lộ plain text; đưa vào image là rủi ro khi image bị chia sẻ.

| | Secrets Manager | SSM Parameter Store |
|---|---|---|
| Xoay vòng tự động | Có (tích hợp RDS) | Không sẵn |
| Chi phí | Có phí theo secret | Standard miễn phí |
| Hợp với | Mật khẩu DB cần rotate | Cấu hình, key tĩnh |

**Bẫy:** Task fail lúc khởi động với lỗi lấy secret → kiểm tra *execution role*, không phải task role.

---

### Slide 251 · Amazon ECS – ALB Integration
![Slide 251](images/slide-0251.png)

**🎙️ Theo bài giảng**
- **Dynamic Port Mapping:** chạy nhiều instance của cùng một ứng dụng (cùng container) trên cùng một EC2. Mỗi task nhận một port khác nhau; ALB tự tìm đúng port trên EC2 dù port không ổn định.
- Ví dụ: một service có 4 task trên 2 EC2 (mỗi EC2 2 task cùng loại), người dùng vào qua ALB, các task có port khác nhau nhưng ALB map đúng nhờ service ECS được gắn với ALB.
- Lợi ích: tăng resiliency dù chỉ có một EC2; tận dụng tối đa CPU/core; rolling upgrade được vì có nhiều task trên một instance, hạ từng cái mà không ảnh hưởng uptime.

**➕ Bổ sung**

**Hiểu sâu hơn:** Ở bridge mode, nếu bạn đặt `hostPort = 0` trong port mapping thì ECS chọn một port ngẫu nhiên (dải ephemeral, mặc định 32768-65535 trên Linux) cho mỗi task. ECS tự đăng ký cặp `EC2:port` vào target group. Security group của EC2 phải cho ALB truy cập dải port này.

**Ví dụ**
```json
"portMappings":[{"containerPort":8080,"hostPort":0,"protocol":"tcp"}]
```
Flow: `Client -> ALB -> TG [10.0.1.5:32801, 10.0.1.5:32802, 10.0.1.6:32770]`

**Tình huống thi:** Muốn chạy 4 bản sao của cùng một container trên 2 EC2, không xung đột port. Đáp án: dynamic port mapping với ALB (hoặc `awsvpc`, mỗi task có ENI/IP riêng). Với Classic Load Balancer thì không dùng được dynamic port, nên ALB/NLB là lựa chọn đúng.

| | Dynamic port (bridge) | awsvpc |
|---|---|---|
| IP | Chung IP của EC2 | Mỗi task một IP |
| Security group | Của EC2 | Riêng từng task |
| Số task mỗi host | Không giới hạn bởi ENI | Giới hạn bởi số ENI của instance |

---

### Slide 252 · AWS Fargate
![Slide 252](images/slide-0252.png)

**🎙️ Theo bài giảng**
- Với EC2 launch type phải chuẩn bị EC2 trước. Với **Fargate** không provision hạ tầng, không có EC2 để quản lý, hoàn toàn serverless (thậm chí không thấy phần cứng).
- Fargate chạy trên ECS; ECS task trên Fargate được tạo tự động.
- Chỉ cần tạo task definition và nêu CPU/RAM mỗi task. Muốn scale thì tăng số task.

**➕ Bổ sung**

**Hiểu sâu hơn:** Fargate chạy mỗi task trong một môi trường cô lập riêng (không chia sẻ kernel với task khác). Bạn trả tiền theo vCPU và memory được cấp cho task trong thời gian chạy. Không SSH vào host được; dùng ECS Exec để vào container. Mode mạng bắt buộc là `awsvpc`, nên mỗi task có ENI và IP riêng trong subnet của bạn.

**Ví dụ:** Dịch vụ API lưu lượng thất thường, đội nhỏ không muốn vá OS hay quản lý ASG. Task definition `cpu: 512, memory: 1024`, service `launchType: FARGATE`, subnets private. Muốn chạy thêm: tăng desired count.

**Tình huống thi:** "Giảm tối đa việc vận hành, không quản lý máy chủ" cho container → Fargate. Cần GPU, host đặc biệt, hoặc daemon chạy trên mỗi host → EC2 launch type. Tải ổn định 24/7 rất lớn thì EC2 + Reserved/Savings Plans thường rẻ hơn.

| | EC2 launch type | Fargate |
|---|---|---|
| Quản lý host | Bạn | AWS |
| Tính tiền | Theo EC2 | Theo vCPU/RAM của task |
| Network mode | bridge/awsvpc/host | Chỉ awsvpc |
| Kiểm soát | Cao | Thấp hơn |

---

### Slide 253 · Amazon ECS – Task Networking
![Slide 253](images/slide-0253.png)

**🎙️ Theo bài giảng**
- **bridge** (dùng với EC2): các task dùng chung ENI và security group của EC2. Truy cập task qua **port mapping**; ALB dùng dynamic host port để route tới từng task.
- **awsvpc:** mỗi task có **ENI riêng, private IP và security group riêng**. Mọi thứ hiện trong VPC Flow Logs. Dùng được với EC2 hoặc Fargate; với Fargate đây là mode duy nhất.
- **host:** dùng mạng của instance. **none:** không có mạng.
- **Thi:** cần security group riêng cho từng task ECS → mode `awsvpc`.

**➕ Bổ sung**

**Hiểu sâu hơn:** `awsvpc` đối xử với task như một "EC2 nhỏ": nó nhận ENI trong subnet, có private IP, gắn security group riêng, nên bạn kiểm soát traffic vào/ra từng task và thấy chúng trong VPC Flow Logs. Target group của ALB phải dùng target type `ip` (không phải `instance`). Trên EC2, số ENI của instance giới hạn số task awsvpc; ENI trunking có thể nâng giới hạn.

**Ví dụ:** Task `payments` chỉ được nói chuyện với RDS. Gắn security group `sg-payments` cho task, RDS cho phép inbound 5432 chỉ từ `sg-payments`. Task `frontend` dùng SG khác nên không vào được DB.
```json
"networkConfiguration":{"awsvpcConfiguration":{"subnets":["subnet-a"],
 "securityGroups":["sg-payments"],"assignPublicIp":"DISABLED"}}
```

**Tình huống thi:** Mỗi microservice cần security group khác nhau, để audit bằng Flow Logs theo từng task. Đáp án: `awsvpc`. `bridge` dùng chung SG của host nên không tách được.

| Mode | SG riêng cho task | Ghi chú |
|---|---|---|
| bridge | Không | Port mapping, hợp dynamic port |
| awsvpc | Có | Bắt buộc với Fargate; ALB target type `ip` |
| host | Không | Dùng port của host trực tiếp |
| none | Không | Không có mạng ngoài |

---

### Slide 254 · Amazon ECS – Service Auto Scaling
![Slide 254](images/slide-0254.png)

**🎙️ Theo bài giảng**
- Tự động tăng/giảm **desired number of tasks** của service. ECS dùng dịch vụ **AWS Application Auto Scaling** ở phía sau.
- CPU và RAM được theo dõi trong CloudWatch ở mức ECS service. Có thể dùng **Target Tracking** (theo giá trị mục tiêu của metric), **Step Scaling** (theo CloudWatch alarm), **Scheduled Scaling** (theo thời điểm, thay đổi dự đoán được) giống ASG nhưng áp dụng cho ECS service.
- Nếu chạy trên EC2 (không phải Fargate) thì cần scale cả EC2 instance để thêm capacity cho cluster. Scale ECS service (task) ≠ scale EC2 (instance).
- Fargate auto scaling dễ cài hơn nhiều vì serverless, không phải nghĩ tới tài nguyên nền.

**➕ Bổ sung**

**Hiểu sâu hơn:** Service Auto Scaling chỉ đổi `desired count` của service. Với EC2 launch type, nếu task cần thêm chỗ mà cluster hết tài nguyên thì task chờ PENDING. Giải pháp: **ECS Capacity Provider** gắn với ASG, bật managed scaling để ASG tự nở theo nhu cầu task. Với Fargate không cần bước này.

**Ví dụ**
```bash
aws application-autoscaling register-scalable-target --service-namespace ecs \
  --resource-id service/prod/web --scalable-dimension ecs:service:DesiredCount \
  --min-capacity 2 --max-capacity 20
aws application-autoscaling put-scaling-policy --service-namespace ecs \
  --resource-id service/prod/web --scalable-dimension ecs:service:DesiredCount \
  --policy-name cpu50 --policy-type TargetTrackingScaling \
  --target-tracking-scaling-policy-configuration '{"TargetValue":50.0,"PredefinedMetricSpecification":{"PredefinedMetricType":"ECSServiceAverageCPUUtilization"}}'
```
Với service sau ALB, có thể dùng `ALBRequestCountPerTarget`.

**Tình huống thi:** Service ECS trên EC2 scale số task lên nhưng task kẹt PENDING vì hết CPU trên cluster. Đáp án: dùng capacity provider với ASG managed scaling để thêm EC2. Chỉ tăng max task không giúp được. Scheduled Scaling hợp khi tải dự đoán được theo giờ.

| Cái được scale | Công cụ |
|---|---|
| Số task của service | Application Auto Scaling |
| Số EC2 của cluster | ASG / Capacity Provider |
| Fargate | Chỉ cần scale task |

---

## Bài 60 – ECS Service Connect

### Slide 255 · Amazon ECS Service Connect
![Slide 255](images/slide-0255.png)

**🎙️ Theo bài giảng**
- Cho phép các ECS service tìm và gọi nhau đáng tin cậy mà không phải viết code mạng.
- Service chạy trong một **Cloud Map namespace**; mỗi service có tên ngắn (ví dụ `web`, `app`) nên gọi nhau bằng `http://web`, `http://app`, không cần IP hay DNS name. Client bên ngoài cũng truy cập được.
- ECS thêm một **Envoy proxy** cạnh mỗi task, lo retry, timeout và outlier detection.
- Traffic metric (request, lỗi, latency) đổ vào CloudWatch, không phải sửa code.
- **Chỉ dành cho ECS.** Nếu cần tính năng tương tự cho compute hỗn hợp (EKS, Lambda, EC2) thì dùng **VPC Lattice**.

**➕ Bổ sung**
**Hiểu sâu hơn:** Trước đây service A muốn gọi service B phải biết địa chỉ B (IP đổi mỗi lần task restart), nên người ta phải dựng load balancer nội bộ hoặc tự viết logic service discovery. Service Connect gói việc này vào ECS: bạn khai báo `port name` và `discovery name` trong task/service definition, ECS đăng ký vào **Cloud Map**, và sidecar **Envoy** chặn traffic đi ra để định tuyến, retry, đo metric. Code ứng dụng chỉ gọi `http://app`.

**Ví dụ:** Cluster có service `web` (frontend) và `app` (backend), cùng namespace `shop`. Web gọi `http://app:8080/orders`. Khi `app` scale từ 2 lên 10 task, Envoy tự phân phối đều, task lỗi bị loại (outlier detection), không cần ALB nội bộ giữa hai service.

**Tình huống thi:** Microservice trên ECS Fargate cần gọi nhau bằng tên ngắn, có retry và metric request/latency, ít thay đổi code và không muốn trả tiền ALB nội bộ cho từng service. Đáp án: **ECS Service Connect**. Sai: ALB cho mỗi service (tốn kém, thêm hop), App Mesh (phức tạp hơn, cần tự quản lý proxy), VPC Lattice (dành cho compute hỗn hợp, không cần khi chỉ có ECS).

**So sánh:**

| Nhu cầu | Chọn |
|---|---|
| Chỉ ECS, gọi nhau bằng tên, có metric | Service Connect |
| ECS + EKS + Lambda + EC2, auth/policy chung | VPC Lattice |
| Service discovery DNS thuần (không proxy) | Cloud Map / ECS Service Discovery |

---

## Bài 61 – Application Auto Scaling

### Slide 256 · AWS Application Auto Scaling – Integrated AWS Services
![Slide 256](images/slide-0256.png)

**🎙️ Theo bài giảng**
- Không cần nhớ cả danh sách, chỉ cần nhớ những cái quan trọng: **Aurora replicas**; **DynamoDB** table capacity và global secondary index; **ECS service**; **Lambda provisioned concurrency**; **Auto Scaling group**; **Spot Fleet**; và **custom resources**.

**➕ Bổ sung**
Trên slide còn có AppStream 2.0 fleets, Comprehend endpoints, ElastiCache (Valkey/Redis OSS) replication groups, EMR clusters, Keyspaces, MSK broker storage, Neptune clusters, SageMaker endpoint variants.

**Hiểu sâu hơn:** Application Auto Scaling là một API chung để scale tài nguyên **không phải EC2 thuần** (EC2 dùng Auto Scaling group/EC2 Auto Scaling). Bạn đăng ký "scalable target" (min/max capacity) rồi gắn scaling policy: **target tracking** (giữ metric ở mức mục tiêu, ví dụ CPU 50%), **step scaling**, hoặc **scheduled scaling** (theo giờ).

**Ví dụ:** Bảng DynamoDB ở chế độ provisioned có traffic cao vào 9h sáng. Dùng scheduled action tăng min capacity lúc 8:55, và target tracking giữ mức dùng WCU ở 70%.

```bash
aws application-autoscaling register-scalable-target \
  --service-namespace dynamodb --resource-id table/Orders \
  --scalable-dimension dynamodb:table:WriteCapacityUnits \
  --min-capacity 5 --max-capacity 500
```

**Tình huống thi:** Lambda cần giảm cold start vào giờ cao điểm hằng ngày mà không trả tiền cả ngày. Đáp án: Application Auto Scaling **scheduled scaling** cho **provisioned concurrency**. Sai: tăng reserved concurrency (chỉ là giới hạn, không làm ấm function).

**Bẫy:** Reserved concurrency ≠ provisioned concurrency. Reserved = giới hạn/đảm bảo chỗ; provisioned = giữ sẵn môi trường đã khởi tạo (có phí).

---

### Slide 257 · Amazon ECS – Spot Instances
![Slide 257](images/slide-0257.png)

**🎙️ Theo bài giảng**
Không có nội dung bài giảng khớp slide này (bài 61 chỉ nói về slide 256). Ghi theo nội dung slide:
- **EC2 launch type:** EC2 nền có thể là Spot (quản lý bởi ASG); instance có thể vào **draining mode** để gỡ task đang chạy. Tiết kiệm chi phí nhưng ảnh hưởng độ tin cậy.
- **Fargate:** đặt số task tối thiểu làm baseline On-Demand, thêm task chạy trên `FARGATE_SPOT` để tiết kiệm (AWS có thể thu hồi). Dù On-Demand hay Spot, Fargate scale tốt theo tải.

**➕ Bổ sung**
**Hiểu sâu hơn:** Spot rẻ tới ~70-90% so với On-Demand nhưng AWS có thể thu hồi với cảnh báo khoảng 2 phút. Container phù hợp Spot khi **stateless** và chịu được bị dừng. Với EC2 launch type, khi Spot bị thu hồi, ECS agent nhận tín hiệu và đặt instance vào **DRAINING** để task được đặt lại chỗ khác (cần bật `ECS_ENABLE_SPOT_INSTANCE_DRAINING`). Với Fargate dùng **capacity provider strategy** trộn `FARGATE` và `FARGATE_SPOT`.

**Ví dụ:** Service xử lý hàng đợi ảnh, cần chạy 10 task:

```json
"capacityProviderStrategy": [
  {"capacityProvider":"FARGATE","base":2,"weight":1},
  {"capacityProvider":"FARGATE_SPOT","weight":4}
]
```
2 task đầu luôn On-Demand (baseline), phần còn lại chia 1:4 giữa On-Demand và Spot.

**Tình huống thi:** Batch job container chịu được gián đoạn, cần giảm chi phí nhất. Đáp án: ECS với Spot (EC2 Spot hoặc `FARGATE_SPOT`), có SQS để retry. Sai: Reserved Instances/Savings Plan (rẻ ít hơn và cam kết), Dedicated Hosts.

**Bẫy:** Spot không hợp với database, task cần chạy liên tục không được ngắt. Fargate Spot có thể bị thu hồi với cảnh báo SIGTERM, hãy xử lý graceful shutdown.

---

## Bài 62 – Amazon ECR - Elastic Container Registry

### Slide 258 · Amazon ECR - Elastic Container Registry
![Slide 258](images/slide-0258.png)

**🎙️ Theo bài giảng**
- ECR lưu và quản lý Docker image trên AWS. Có repository **private** và **public** (có thư viện image công khai tại `gallery.ecr.aws`).
- Tích hợp chặt với ECS: EC2 trong cluster có role cho phép pull image từ ECR để chạy container.
- Quyền truy cập kiểm soát bằng **IAM**; lỗi quyền thì kiểm tra policy.
- Có quét lỗ hổng (vulnerability scanning), versioning, image tag, image lifecycle…

**➕ Bổ sung**
**Hiểu sâu hơn:** ECR là registry được quản lý hoàn toàn: dữ liệu image lưu trên S3 (mã hoá), truy cập qua HTTPS. Để `docker push/pull` phải xác thực bằng token tạm từ `aws ecr get-login-password`. Quyền có hai tầng: **IAM identity policy** (ai trong account làm gì) và **repository policy** (resource-based, dùng cho cross-account). Task execution role của ECS cần `ecr:GetAuthorizationToken`, `ecr:BatchGetImage`, `ecr:GetDownloadUrlForLayer`.

**Ví dụ:**

```bash
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin 111122223333.dkr.ecr.us-east-1.amazonaws.com
docker push 111122223333.dkr.ecr.us-east-1.amazonaws.com/web:1.0
```

**Lifecycle policy:** tự xoá image cũ (ví dụ chỉ giữ 10 image mới nhất, hoặc xoá image untagged sau 14 ngày) để giảm chi phí lưu trữ.

**Tình huống thi:** ECS task trên Fargate không pull được image từ ECR trong private subnet không có NAT. Đáp án: tạo **VPC endpoint** cho `ecr.api`, `ecr.dkr` và **S3 gateway endpoint** (layer nằm ở S3), kèm quyền trên task execution role. Sai: chỉ thêm endpoint `ecr.dkr` mà quên S3.

**So sánh:** Private repo (cần xác thực) vs Public repo (ECR Public, ai cũng pull được, phù hợp image open source).

---

### Slide 259 · Amazon ECR – Cross Region Replication
![Slide 259](images/slide-0259.png)

**🎙️ Theo bài giảng**
- Áp dụng cho **ECR private registry**; hỗ trợ replication **cross-Region và cross-account**.
- Chỉ image **push sau khi tạo rule** mới được replicate; image cũ phải push lại.
- Policy của registry không được copy; muốn chuyển thì dùng **repository creation templates**.
- Ví dụ: CodeBuild build image rồi push lên ECR (us-east-1), ECR replicate sang các Region khác (us-west-1, eu-west-1). Không cần build lại ở từng Region và có thể chạy task ECS ở Region khác, phục vụ ứng dụng toàn cầu.

**➕ Bổ sung**
**Hiểu sâu hơn:** Replication cấu hình ở mức **registry** bằng rule (đích: Region/account, có thể lọc theo prefix repository). Image tự copy sau mỗi lần push. Lợi ích: pull từ Region gần task → nhanh hơn, giảm độ trễ và data transfer, và có bản dự phòng nếu một Region lỗi (DR).

**Ví dụ:** Build ở `us-east-1`, rule replicate `prod/*` sang `eu-west-1` và `ap-northeast-1`. ECS ở Tokyo pull `…ecr.ap-northeast-1…/prod/web:1.4` mà không đi qua Internet xuyên lục địa.

```json
{"rules":[{"destinations":[
  {"region":"eu-west-1","registryId":"111122223333"}],
  "repositoryFilters":[{"filter":"prod","filterType":"PREFIX_MATCH"}]}]}
```

**Tình huống thi:** Ứng dụng toàn cầu cần image có sẵn ở nhiều Region với nỗ lực vận hành thấp nhất. Đáp án: **ECR cross-Region replication**. Sai: pipeline build lại ở từng Region (tốn công), script `docker pull/push` thủ công, S3 CRR (ECR không phải bucket bạn quản lý).

**Bẫy:** Chỉ image push **sau khi** tạo rule mới được replicate; replication là **một chiều** từ nguồn sang đích.

---

### Slide 260 · Amazon ECR – Image Scanning
![Slide 260](images/slide-0260.png)

**🎙️ Theo bài giảng**
- Quét thủ công (manual) hoặc tự động khi push (**scan on push**).
- **Basic scanning:** tìm CVE phổ biến, do chính ECR quét; kết quả có thể kích hoạt event gửi sang **EventBridge**.
- **Enhanced scanning:** dùng **Amazon Inspector**, quét sâu hơn: lỗ hổng của hệ điều hành và ngôn ngữ lập trình. Quét khi push hoặc **liên tục**: quét lại khi có CVE mới. Event ở EventBridge lúc này do Inspector kích hoạt, không phải ECR.
- Có thể lọc repository nào được quét (ví dụ chỉ repo `prod` quét liên tục). Nó cho thấy image nào đang chạy trên ECS/EKS để sửa và deploy lại những cái đó trước.
- Xem kết quả quét trên AWS console cho cả hai loại.

**➕ Bổ sung**
**Hiểu sâu hơn:** Basic scanning dùng cơ sở dữ liệu CVE mã nguồn mở (Clair trước đây, nay là công nghệ riêng của AWS) và chỉ nhìn **gói OS**. Enhanced scanning tích hợp **Amazon Inspector**, quét cả **gói OS và thư viện ngôn ngữ** (pip, npm, Maven…), và quét liên tục: khi CVE mới được công bố, image đã push vẫn bị đánh giá lại và sinh finding.

**Ví dụ:** Image `web:2.1` push hôm nay sạch. Một tuần sau có CVE mới của thư viện `log4j`. Với Basic không có gì thay đổi; với Enhanced, Inspector tạo finding và phát event → EventBridge → SNS/Lambda báo team.

**Tình huống thi:** Yêu cầu: "phát hiện lỗ hổng của thư viện ứng dụng và tự quét lại khi có CVE mới, không cần push lại". Đáp án: **ECR enhanced scanning (Inspector) với continuous scan**. Sai: basic scan on push (chỉ quét lúc push và chỉ OS), tự viết Lambda chạy `docker scan`.

| | Basic | Enhanced |
|---|---|---|
| Engine | ECR | Amazon Inspector |
| Phạm vi | Gói OS | OS + thư viện ngôn ngữ |
| Thời điểm | Manual / on push | On push + continuous |
| Event | Từ ECR | Từ Inspector |

---

### Slide 261 · ECR – Vulnerability Gate in the Pipeline
![Slide 261](images/slide-0261.png)

**🎙️ Theo bài giảng**
- Mục tiêu: không bao giờ deploy image có lỗ hổng nghiêm trọng.
- CodePipeline: CodeBuild build và push image lên ECR; ECR **scan on push**.
- Thêm bước CodeBuild trong pipeline **chờ scan xong rồi đọc findings** qua API của ECR (phải tự viết code).
- Nếu có finding **CRITICAL/HIGH** thì build fail, pipeline dừng. Image sạch thì tiếp tục deploy lên ECS/EKS.

**➕ Bổ sung**
Scan on push chạy bất đồng bộ (mất vài giây tới vài phút), nên bước chờ là bắt buộc. Có thể thêm cảnh báo SNS khi pipeline dừng (như trên slide).

**Hiểu sâu hơn:** "Gate" là chốt kiểm soát chất lượng/bảo mật: image không qua cổng thì không tới môi trường chạy. Vì scan on push là bất đồng bộ nên stage kiểm tra phải đợi (ví dụ `aws ecr wait image-scan-complete`) rồi đọc kết quả.

**Ví dụ (buildspec của bước gate):**

```bash
aws ecr wait image-scan-complete --repository-name web --image-id imageTag=$TAG
C=$(aws ecr describe-image-scan-findings --repository-name web --image-id imageTag=$TAG \
  --query 'imageScanFindings.findingSeverityCounts.CRITICAL' --output text)
if [ "$C" != "None" ]; then echo "CRITICAL found"; exit 1; fi
```

**Tình huống thi:** Làm sao ngăn pipeline deploy image có lỗ hổng CRITICAL? Đáp án: bật scan on push + thêm stage CodeBuild đọc findings và fail build, rồi pipeline dừng trước bước deploy. Sai: chỉ bật scan mà không có bước kiểm tra (scan không tự chặn deploy); chỉ gửi email SNS (thông báo, không chặn).

**Cách khác:** Dùng EventBridge bắt event scan-complete rồi Lambda/Step Functions quyết định phê duyệt hoặc từ chối.

---

### Slide 262 · ECR – Central Registry for All Accounts
![Slide 262](images/slide-0262.png)

**🎙️ Theo bài giảng**
- Bài toán: nhiều account cần cùng một image đã được duyệt mà không copy đi khắp nơi.
- Tạo **shared services account** trong Organization có một ECR registry: build và scan một lần (CodeBuild push image vào đó).
- **Repository policy** (resource-based) cho phép cả Organization pull, dùng condition `aws:PrincipalOrgID`.
- Account workload (ECS task, EKS node) pull cross-account.
- **Registry policy** cần để cho phép cross-account/cross-Region và cũng cần khi muốn replicate ECR sang các account khác.

**➕ Bổ sung**
**Hiểu sâu hơn:** Mô hình hub-and-spoke: một account trung tâm giữ "golden image", các account workload chỉ pull. Lợi ích: quét, ký, lifecycle ở một nơi; tránh nhân bản image và chi phí lưu trữ.

**Ví dụ (repository policy cho cả Organization pull):**

```json
{"Version":"2012-10-17","Statement":[{
  "Sid":"OrgPull","Effect":"Allow","Principal":"*",
  "Action":["ecr:GetDownloadUrlForLayer","ecr:BatchGetImage","ecr:BatchCheckLayerAvailability"],
  "Condition":{"StringEquals":{"aws:PrincipalOrgID":"o-abc123xyz"}}}]}
```
Account workload vẫn cần identity policy (ở task execution role) có `ecr:GetAuthorizationToken`.

**Tình huống thi:** 50 account trong Organization cần pull cùng image, account mới phải tự có quyền. Đáp án: repository policy với `aws:PrincipalOrgID` ở shared account. Sai: liệt kê từng account ID (phải sửa mỗi lần thêm account), replicate image sang từng account (tốn kém, phức tạp).

**Bẫy:** Cross-account cần quyền ở **cả hai phía** (resource policy ở ECR + identity policy ở principal).

---

## Bài 63 – Amazon EKS - Elastic Kubernetes Service

### Slide 263 · Amazon EKS Overview
![Slide 263](images/slide-0263.png)

**🎙️ Theo bài giảng**
- EKS = Elastic Kubernetes Service: cách chạy và quản lý cluster **Kubernetes** trên AWS.
- Kubernetes: hệ thống mã nguồn mở để tự động deploy, scale, quản lý ứng dụng container (thường là Docker).
- Là lựa chọn thay thế ECS: cùng mục tiêu nhưng API khác. ECS không phải mã nguồn mở; Kubernetes là mã nguồn mở và nhiều cloud dùng, nên có tính chuẩn hoá.
- Hai launch mode: **EC2** (worker node là EC2) hoặc **Fargate** (container serverless).
- Use case: công ty đang dùng Kubernetes on-premises hoặc ở cloud khác, hoặc muốn dùng Kubernetes API và để AWS quản lý cluster. Kubernetes cloud-agnostic (Azure, GCP…), nên di chuyển giữa cloud đơn giản hơn.

**➕ Bổ sung**
Theo slide: nhiều Region thì triển khai một EKS cluster mỗi Region; thu log/metric bằng CloudWatch Container Insights (bài giảng không nói hai ý này).

**Hiểu sâu hơn:** EKS quản lý **control plane** (API server, etcd) trên nhiều AZ và tự vá/nâng cấp; bạn lo **data plane** (node hoặc Fargate) và workload. Dùng được công cụ chuẩn của Kubernetes (`kubectl`, Helm), nên manifest chạy được cả trên cloud khác.

**Ví dụ:** Công ty đang chạy Kubernetes on-prem và muốn chuyển lên AWS mà giữ nguyên manifest Helm: chọn EKS, không viết lại task definition kiểu ECS.

**Tình huống thi:** "Công ty muốn di chuyển workload Kubernetes hiện có sang AWS, tránh vendor lock-in." Đáp án: **EKS**. Sai: ECS (API riêng của AWS, phải viết lại), Lambda.

| | ECS | EKS |
|---|---|---|
| API | Riêng của AWS | Kubernetes chuẩn |
| Độ phức tạp | Thấp hơn | Cao hơn |
| Cloud-agnostic | Không | Có |
| Đơn vị chạy | Task | Pod |

---

### Slide 264 · Amazon EKS – Diagram
![Slide 264](images/slide-0264.png)

**🎙️ Theo bài giảng**
- VPC chia 3 AZ, mỗi AZ có public subnet và private subnet. Tạo **EKS worker node** (ví dụ EC2), mỗi node chạy các **EKS Pod** (tương tự ECS task; thấy từ "pod" là Kubernetes).
- Các node có thể được quản lý bởi **Auto Scaling group**.
- Giống ECS, muốn expose service Kubernetes thì dùng load balancer private hoặc public.

**➕ Bổ sung**
**Hiểu sâu hơn:** Pod là đơn vị nhỏ nhất của Kubernetes, chứa một hay vài container dùng chung mạng. Node (EC2) là máy chạy pod. Pod nhận IP từ VPC (qua VPC CNI), nên security group và route của VPC áp dụng trực tiếp.

**Ví dụ:** Luồng điển hình:

```
Internet -> ALB (public subnet) -> Pods trên node (private subnet, 3 AZ) -> RDS (private)
```
Đặt node ở private subnet; chỉ load balancer ở public subnet để giảm bề mặt tấn công.

**Tình huống thi:** Cần EKS chịu được lỗi một AZ. Đáp án: node group trải 3 AZ và pod replica phân bố trên nhiều AZ (có topology spread). Sai: một AZ nhiều node (vẫn là single point of failure).

**Bẫy:** Số IP của VPC bị pod tiêu thụ; subnet quá nhỏ có thể hết IP khi scale.

---

### Slide 265 · Amazon EKS – Node Types
![Slide 265](images/slide-0265.png)

**🎙️ Theo bài giảng**
- **Managed node groups:** AWS tạo và quản lý node (EC2); node thuộc ASG do EKS quản lý; hỗ trợ On-Demand và Spot.
- **Self-managed nodes:** tự tạo node rồi đăng ký vào EKS cluster, tự quản lý bằng ASG. Dùng được **Amazon EKS Optimized AMI** dựng sẵn (tiết kiệm thời gian) hoặc tự build AMI (phức tạp hơn). Để tùy biến và kiểm soát nhiều hơn. Hỗ trợ On-Demand và Spot.
- **Fargate:** không bảo trì, không thấy node nào, chỉ chạy container trên EKS.

**➕ Bổ sung**
**Hiểu sâu hơn:** Ba cách cấp compute cho EKS, khác nhau ở mức bạn phải quản lý. Managed node group tự động hoá tạo, nâng cấp và drain node. Self-managed cho phép tuỳ biến sâu (AMI riêng, kernel) nhưng bạn tự nâng cấp. Fargate bỏ hẳn khái niệm node; mỗi pod chạy trong môi trường cô lập riêng.

**Ví dụ:** Team nhỏ muốn ít vận hành: managed node group + Spot cho workload batch. Team cần driver GPU hay AMI hardened tuỳ biến: self-managed node.

**Tình huống thi:** Yêu cầu ít vận hành nhất và không muốn quản lý EC2: **EKS on Fargate**. Yêu cầu dùng AMI tuỳ biến đã hardened: **self-managed nodes**. Cần cân bằng, node EC2 do AWS cập nhật: **managed node groups**.

| | Managed | Self-managed | Fargate |
|---|---|---|---|
| Quản lý node | AWS | Bạn | Không có node |
| Tuỳ biến AMI | Hạn chế | Toàn quyền | Không |
| Spot | Có | Có | Không |
| Vận hành | Thấp | Cao | Thấp nhất |

---

### Slide 266 · Amazon EKS – Data Volumes
![Slide 266](images/slide-0266.png)

**🎙️ Theo bài giảng**
- Gắn volume dữ liệu cho EKS: khai báo **StorageClass manifest** trên cluster, dùng driver tương thích **Container Storage Interface (CSI)** (từ khóa hay gặp trong đề).
- Hỗ trợ: **EBS**; **EFS** (loại storage duy nhất chạy được với Fargate); **FSx for Lustre**; **FSx for NetApp ONTAP**.

**➕ Bổ sung**
**Hiểu sâu hơn:** Kubernetes dùng **PersistentVolume (PV)** và **PersistentVolumeClaim (PVC)**; **StorageClass** mô tả loại storage. CSI driver (ví dụ EBS CSI driver, EFS CSI driver) là phần mở rộng cho Kubernetes gọi API AWS để tạo/gắn volume.

**Ví dụ (StorageClass cho EBS gp3):**

```yaml
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata: {name: ebs-gp3}
provisioner: ebs.csi.aws.com
parameters: {type: gp3}
volumeBindingMode: WaitForFirstConsumer
```

**Tình huống thi:** Nhiều pod ở nhiều AZ cần dùng chung một file system cùng lúc. Đáp án: **EFS** (shared, multi-AZ). Sai: EBS (một volume chỉ gắn trong một AZ, chủ yếu một node tại một thời điểm). Với Fargate chỉ EFS dùng được. Workload HPC cần hiệu năng cao: FSx for Lustre.

**Bẫy:** EBS volume gắn cố định theo AZ; pod bị schedule sang AZ khác sẽ không gắn được volume.

---

## Bài 64 – EKS - Advanced

### Slide 267 · Amazon EKS Pod Identity
![Slide 267](images/slide-0267.png)

**🎙️ Theo bài giảng**
- Mục tiêu: cho pod quyền truy cập dịch vụ AWS khác (DynamoDB, S3…).
- **Service account** là danh tính Kubernetes mà pod chạy dưới, mỗi ứng dụng một service account.
- Gắn service account với một **IAM role** (Pod Identity association): một IAM role ngứng một service account. Mọi pod trong service account đó nhận thông tin xác thực tạm thời của role đó và gọi được API.
- Để hoạt động cần cài **pod identity agent** trên mọi node; agent làm cầu nối, cấp credential AWS cho service account của pod.

**➕ Bổ sung**
Không cần lưu access key trong pod.

**Hiểu sâu hơn:** Pod mặc định không có quyền AWS. Cách cũ là gắn quyền vào IAM role của cả node (mọi pod trên node dùng chung, vi phạm least privilege). Pod Identity cho phép cấp quyền **theo từng service account**, nên pod chỉ nhận đúng role của nó. Agent trên node cấp credential tạm thời, tự xoay vòng.

**Ví dụ:** Pod `orders-api` dùng service account `orders-sa`, liên kết với role `OrdersDynamoRole` chỉ có quyền `dynamodb:PutItem` trên bảng `Orders`.

```bash
aws eks create-pod-identity-association --cluster-name prod \
  --namespace shop --service-account orders-sa \
  --role-arn arn:aws:iam::111122223333:role/OrdersDynamoRole
```

**Tình huống thi:** Mỗi ứng dụng trên cùng một EKS cluster cần quyền AWS khác nhau theo least privilege. Đáp án: **EKS Pod Identity** (hoặc IRSA). Sai: gắn policy vào node IAM role (mọi pod có chung quyền), nhét access key vào Secret/biến môi trường (rủi ro lộ).

**So sánh:** IRSA (IAM Roles for Service Accounts) dựa trên OIDC provider của cluster và annotation trên service account. Pod Identity đơn giản hơn: không cần OIDC provider, cấu hình bằng association, dễ dùng lại role giữa các cluster.

---

### Slide 268 · EKS – Horizontal Pod Autoscaler (HPA)
![Slide 268](images/slide-0268.png)

**🎙️ Theo bài giảng**
- Khi traffic tăng thì cần thêm bản sao ứng dụng. HPA là autoscaler cho việc này, ví dụ từ 2 replica lên 5.
- Scale theo CPU, memory hoặc custom metric, lấy qua **Metrics Server**, CloudWatch hoặc Prometheus. Ví dụ target CPU 60% → HPA tính ra cần 5 replica và tạo pod mới.
- HPA **scale pod, không scale node**. Không còn chỗ thì pod mới ở trạng thái **Pending**; cần **node autoscaler** thêm node trước rồi pod mới được tạo.
- Với Fargate thì không quản lý node, chỉ cần HPA là đủ để deploy và scale.

**➕ Bổ sung**
**Hiểu sâu hơn:** HPA chạy vòng lặp (mặc định khoảng 15 giây): lấy metric hiện tại, tính `replica mới = ceil(replica hiện tại × metric hiện tại / metric mục tiêu)`. Cần **Metrics Server** cài trong cluster để có metric CPU/memory. Khác **VPA** (đổi kích thước request của pod) và khác Cluster Autoscaler (đổi số node).

**Ví dụ:** 2 pod, CPU trung bình 150%, mục tiêu 60% → `ceil(2 × 150/60) = 5` pod.

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: {name: web}
spec:
  scaleTargetRef: {apiVersion: apps/v1, kind: Deployment, name: web}
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource: {name: cpu, target: {type: Utilization, averageUtilization: 60}}
```

**Tình huống thi:** Pod ở trạng thái **Pending** sau khi HPA tăng replica vì node hết tài nguyên. Giải pháp: thêm Cluster Autoscaler/Karpenter/Auto Mode để thêm node. Sai: tăng `maxReplicas` của HPA (không giải quyết thiếu node).

---

### Slide 269 · Amazon EKS – AutoScaling Modes
![Slide 269](images/slide-0269.png)

**🎙️ Theo bài giảng**
- **Cluster Autoscaler** (cách cũ): tự điều chỉnh số node; node nằm trong ASG và cùng kích cỡ (ví dụ `m4.xlarge` thì scale thêm `m4.xlarge`) khi cần chạy pod mà thiếu chỗ.
- **Karpenter:** khởi tạo compute đúng kích cỡ (EC2, Spot, Fargate) khi tải đổi, trong vòng dưới 1 phút. Linh hoạt hơn, cluster có nhiều loại instance khác nhau.
- **EKS Auto Mode:** bản Karpenter do AWS quản lý (không phải tự deploy Karpenter), tự scale compute theo nhu cầu, có thể gộp workload và xóa node (consolidate). Được khuyến nghị cho các EKS deployment mới.
- Tóm tắt: **HPA** scale pod ở tầng pod (sinh pod Pending); **Cluster Autoscaler** (ASG), **Karpenter** hoặc **Auto Mode** scale tầng node.

**➕ Bổ sung**
**Hiểu sâu hơn:** Cluster Autoscaler phụ thuộc **Auto Scaling group**: phát hiện pod Pending rồi tăng `desired` của ASG, nên mỗi node group một loại instance. Karpenter không cần ASG: nhìn trực tiếp pod Pending, chọn loại instance vừa khít (kể cả Spot) và gọi EC2 API, đồng thời **consolidation** dọn node thừa để giảm chi phí.

**Ví dụ:** 20 pod Pending, mỗi pod cần 1 vCPU và 2 GB. Cluster Autoscaler thêm nhiều node `m5.xlarge` bằng nhau; Karpenter có thể chọn vài node `c6i.4xlarge` Spot cho vừa tải và rẻ hơn.

**Tình huống thi:** Cluster có tải biến động, cần chọn loại instance linh hoạt, tối ưu chi phí và scale nhanh. Đáp án: **Karpenter** (hoặc **EKS Auto Mode** nếu muốn AWS quản lý). Sai: Cluster Autoscaler (chậm hơn, mỗi node group một kích cỡ), HPA (chỉ scale pod).

| | Cluster Autoscaler | Karpenter | Auto Mode |
|---|---|---|---|
| Dựa trên | ASG | EC2 API trực tiếp | Karpenter do AWS quản lý |
| Kích cỡ node | Cố định theo group | Linh hoạt | Linh hoạt |
| Bạn phải cài | Có | Có | Không |

---

### Slide 270 · AWS Load Balancer Controller (EKS)
![Slide 270](images/slide-0270.png)

**🎙️ Theo bài giảng**
- Mục tiêu: expose app ra ngoài bằng load balancer mà không phải tạo thủ công.
- Tạo **Kubernetes Ingress** thì controller dùng AWS Load Balancer Controller để tạo và quản lý **ALB** (hoặc **NLB**; chọn service type). Controller đăng ký trực tiếp các pod làm target.
- Nhớ: muốn load balancer cho ứng dụng trên Kubernetes thì cài và dùng **AWS Load Balancer Controller**.

**➕ Bổ sung**
Theo slide: Ingress → ALB; Service loại `LoadBalancer` → NLB; controller theo dõi object Kubernetes và giữ danh sách target luôn cập nhật.

**Hiểu sâu hơn:** Controller chạy trong cluster, theo dõi object `Ingress` và `Service`; nó gọi API ELB để tạo ALB/NLB, listener, target group và đăng ký target. Chế độ target `ip` đăng ký **IP của pod** trực tiếp (bỏ qua hop NodePort), còn `instance` đăng ký node. Controller cần quyền IAM (qua IRSA hoặc Pod Identity).

**Ví dụ:**

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web
  annotations:
    alb.ingress.kubernetes.io/scheme: internet-facing
    alb.ingress.kubernetes.io/target-type: ip
spec:
  ingressClassName: alb
  rules:
  - http: {paths: [{path: /, pathType: Prefix, backend: {service: {name: web, port: {number: 80}}}}]}
```

**Tình huống thi:** Expose ứng dụng HTTP trên EKS theo path-based routing, tạo ALB tự động từ manifest. Đáp án: **AWS Load Balancer Controller + Ingress**. Sai: tạo ALB thủ công rồi tự đăng ký IP pod (IP thay đổi liên tục).

**So sánh:** Ingress → ALB (Layer 7); Service `type: LoadBalancer` → NLB (Layer 4).

---

## Bài 65 – ECS Anywhere & EKS Anywhere

### Slide 271 · Amazon ECS Anywhere
![Slide 271](images/slide-0271.png)

**🎙️ Theo bài giảng**
- Chạy container trên hạ tầng do khách hàng quản lý (server on-premises, VM…), triển khai bất kỳ ECS task ở mọi môi trường. Dùng ECS control plane trên cloud để quản lý container ở data center.
- Cần cài **ECS container agent** và **SSM agent** trên server; ECS agent đăng ký vào ECS cluster, SSM agent đăng ký vào SSM. Chỉ định launch type **EXTERNAL** cho service/task. Sau đó dùng ECS console trên AWS để chạy container.
- Phải có kết nối ổn định tới AWS Region đã chỉ định.
- Use case: đáp ứng yêu cầu compliance, quy định, độ trễ; chạy app ngoài AWS Region, gần các dịch vụ khác; ML, xử lý video, xử lý dữ liệu on-premises.

**➕ Bổ sung**
**Hiểu sâu hơn:** Control plane vẫn ở AWS, còn container chạy trên máy của bạn. Server on-prem được đăng ký làm **external instance** qua SSM (hybrid activation). Khác ECS thường, launch type là `EXTERNAL`. Không có Fargate cho task EXTERNAL; bạn tự chịu trách nhiệm máy chủ.

**Ví dụ:** Nhà máy có server cạnh sản xuất xử lý video cần độ trễ thấp và dữ liệu không rời nhà máy, nhưng team muốn dùng cùng công cụ ECS/CI-CD như cloud.

```
Dev -> ECR/ECS API (Region) --quản lý--> ECS agent + SSM agent (server on-prem) -> task chạy local
```

**Tình huống thi:** Chạy container trên server on-prem nhưng dùng ECS API và console để quản lý, giữ nhất quán. Đáp án: **ECS Anywhere**. Sai: Fargate (chỉ trong AWS), Outposts (cần mua phần cứng AWS, nặng hơn nhu cầu).

**Bẫy:** Mất kết nối dài tới Region thì khó quản lý task mới; đề thường nhấn mạnh "cần kết nối ổn định".

---

### Slide 272 · Amazon EKS Anywhere
![Slide 272](images/slide-0272.png)

**🎙️ Theo bài giảng**
- Khác ECS Anywhere: tạo và vận hành cluster Kubernetes bên ngoài AWS (data center của bạn).
- Dùng **Amazon EKS Distro**, bản Kubernetes do AWS đóng gói (cùng bản AWS dùng để chạy dịch vụ EKS). Lợi ích: giảm chi phí hỗ trợ, tránh duy trì công cụ bên thứ ba trùng lặp.
- Cài đặt bằng **EKS Anywhere Installer**; không cần kết nối tới AWS.
- Tùy chọn: dùng **EKS Connector** để nối cluster vào AWS, khi đó quản lý được bằng EKS console.
- Hai chế độ: **fully connected / partially disconnected** (có kết nối, dùng EKS console); **fully disconnected** (không kết nối AWS, chỉ cài EKS Distro và dùng công cụ mã nguồn mở on-premises để quản lý).

**➕ Bổ sung**
**Hiểu sâu hơn:** EKS Anywhere cho cluster Kubernetes chạy trên hạ tầng của bạn (VMware vSphere, bare metal, v.v.) dùng **EKS Distro**, cùng bản Kubernetes như EKS. Khác ECS Anywhere: ở đây **control plane cũng chạy on-prem**, bạn tự vận hành, nên dùng được cả khi hoàn toàn offline.

**Ví dụ:** Ngân hàng có chính sách dữ liệu không ra khỏi data center, vẫn muốn Kubernetes chuẩn AWS. Cài EKS Anywhere, tuỳ chọn gắn **EKS Connector** để xem cluster trên console.

**Tình huống thi:** Cần cluster Kubernetes trên data center, có thể hoàn toàn **disconnected** khỏi AWS. Đáp án: **EKS Anywhere (EKS Distro)**. Sai: EKS thường (control plane trên AWS), ECS Anywhere (không phải Kubernetes).

| | ECS Anywhere | EKS Anywhere |
|---|---|---|
| Control plane | Trên AWS | Trên hạ tầng của bạn |
| Cần kết nối AWS | Có, ổn định | Không bắt buộc |
| Công nghệ | ECS | Kubernetes (EKS Distro) |

---

## Bài 66 – AWS Lambda - Part 1

### Slide 273 · AWS Lambda Integrations – Main ones
![Slide 273](images/slide-0273.png)

**🎙️ Theo bài giảng**
Các tích hợp chính cần biết:
- **API Gateway:** gọi Lambda từ REST API.
- **Kinesis:** đọc dữ liệu từ stream.
- **DynamoDB:** đọc từ change log stream (DynamoDB Streams).
- **S3:** phản ứng khi có object mới.
- **IoT**, **EventBridge** (làm đích cho rule từ mọi loại event), **CloudWatch Logs**.
- **SNS:** phản ứng với notification. **Cognito:** hook trước/sau xác thực. **SQS:** đọc dữ liệu từ hàng đợi.

**➕ Bổ sung**
**Hiểu sâu hơn:** Lambda được kích hoạt theo 3 kiểu: **synchronous** (API Gateway, ALB: người gọi chờ kết quả), **asynchronous** (S3, SNS, EventBridge: Lambda tự retry 2 lần mặc định), và **event source mapping/poll** (SQS, Kinesis, DynamoDB Streams: Lambda tự đọc từ nguồn theo batch). Biết kiểu nào giúp chọn đúng cơ chế retry/DLQ.

**Ví dụ:** SQS → Lambda: Lambda poll hàng đợi, xử lý batch 10 message. Message lỗi quay lại queue (sau visibility timeout) và sang DLQ khi quá `maxReceiveCount`.

**Tình huống thi:** Xử lý dữ liệu stream theo thứ tự trong mỗi shard. Đáp án: Kinesis/DynamoDB Streams với event source mapping (Lambda đọc theo shard). Sai: SNS (không giữ thứ tự, push).

| Nguồn | Kiểu | Retry/lỗi |
|---|---|---|
| API Gateway, ALB | Sync | Client tự retry |
| S3, SNS, EventBridge | Async | Lambda retry, có DLQ/destination |
| SQS, Kinesis, DynamoDB Streams | Poll | Theo cấu hình mapping |

---

### Slide 274 · Example: Serverless Thumbnail creation
![Slide 274](images/slide-0274.png)

**🎙️ Theo bài giảng**
- Ví dụ rất nổi tiếng: ảnh mới được upload lên S3 → trigger Lambda tạo thumbnail → push thumbnail mới lên S3 và có thể ghi metadata (tên ảnh, kích thước, ngày tạo…) vào DynamoDB.

**➕ Bổ sung**
Nên ghi thumbnail vào bucket (hoặc prefix) khác với bucket kích hoạt để tránh vòng lặp vô hạn.

**Hiểu sâu hơn:** S3 gửi event `s3:ObjectCreated:*` tới Lambda (async). Lambda cần quyền `s3:GetObject` đọc ảnh gốc và `s3:PutObject` ghi thumbnail, thông qua **execution role**, còn S3 cần quyền gọi Lambda qua **resource-based policy** của function.

**Ví dụ:**

```
User upload -> S3 (images/) -> Lambda resize -> S3 (thumbnails/) + DynamoDB (metadata)
```

**Tình huống thi:** Xử lý ảnh bất đồng bộ, tự co giãn, trả tiền theo lượt chạy. Đáp án: S3 event + Lambda. Sai: EC2 chạy liên tục poll bucket (tốn, phải quản lý); ảnh lớn cần xử lý dài hơn giới hạn Lambda thì chuyển sang Batch/Fargate.

**Bẫy:** Ghi output vào cùng bucket/prefix trigger gây vòng lặp vô hạn và hoá đơn lớn; dùng prefix filter hoặc bucket riêng.

---

### Slide 275 · Example: Serverless CRON Job
![Slide 275](images/slide-0275.png)

**🎙️ Theo bài giảng**
- Kiến trúc rất phổ biến: **EventBridge** tạo trigger theo thời gian (ví dụ mỗi 1 giờ) gọi Lambda làm một việc; chính là serverless CRON job.

**➕ Bổ sung**
**Hiểu sâu hơn:** EventBridge Scheduler hoặc rule dạng `rate(1 hour)` / `cron(0 2 * * ? *)` (giờ UTC với rule) gọi Lambda. Không cần EC2 chạy crontab 24/7, không phải lo máy chết.

**Ví dụ:** Mỗi đêm 2h dọn snapshot cũ:

```bash
aws events put-rule --name nightly-cleanup --schedule-expression "cron(0 2 * * ? *)"
aws events put-targets --rule nightly-cleanup --targets "Id=1,Arn=<lambda-arn>"
```

**Tình huống thi:** Chạy script định kỳ, chi phí thấp nhất, không quản lý server. Đáp án: EventBridge schedule + Lambda. Sai: EC2 với crontab (trả tiền cả ngày, single point of failure). Nếu job chạy lâu hơn giới hạn Lambda: EventBridge + ECS/Fargate task hoặc Batch.

---

### Slide 276 · AWS Lambda Language Support (runtimes)
![Slide 276](images/slide-0276.png)

**🎙️ Theo bài giảng**
- Ngôn ngữ hỗ trợ: Node.js, Python, Java, C# (.NET Core) hoặc PowerShell, Ruby. Ngôn ngữ khác (ví dụ Rust, Go) qua **Custom Runtime API**.
- Có thể dùng **container image** trên Lambda, nhưng image phải implement **Lambda Runtime API**. Phần này có thể quá sâu cho kỳ thi.
- Điểm cần nhớ: chạy container image (nhất là Docker) thì trong kỳ thi luôn ưu tiên **ECS/Fargate** hơn Lambda, dù Lambda hỗ trợ ở mức nhất định image tùy biến.
- Không cần nhớ hết danh sách ngôn ngữ; quan trọng nhất là Node.js và Python.
- Lambda sẽ xuất hiện trong đề, đặc biệt khi so sánh với Batch, ECS…; biết giới hạn của Lambda giúp quyết định có nên chọn nó hay không.

**➕ Bổ sung**
**Hiểu sâu hơn:** Có 3 cách đóng gói: zip theo runtime AWS cung cấp, **custom runtime** (`provided.al2023`, tự mang runtime, ví dụ Rust/Go), hoặc **container image** (tới 10 GB). Image trên Lambda vẫn bị giới hạn timeout/memory của Lambda, và scale theo cơ chế Lambda chứ không như ECS.

**Ví dụ:** Mô hình ML cần thư viện nặng 3 GB không vừa zip 250 MB: dùng container image trên Lambda (suy luận ngắn). Nhưng service Docker chạy liên tục, nhiều giờ: chọn Fargate.

**Tình huống thi:** Ứng dụng đã đóng Docker, chạy dài hạn, cần tối thiểu thay đổi. Đáp án: **ECS/Fargate**. Sai: Lambda container image (giới hạn thời gian chạy).

**Bẫy:** Container image trên Lambda phải implement Runtime API, không phải mọi image Docker tuỳ ý chạy được.

---

### Slide 277 · Lambda – Limits to know
![Slide 277](images/slide-0277.png)

**🎙️ Theo bài giảng**
- **RAM:** tối đa 10 GB (10,240 MB; tối thiểu 128 MB theo slide). **CPU** phụ thuộc cài đặt memory (không đặt tay): tại **1,769 MB** được tương đương **1 vCPU**; tại 10 GB được **6 vCPU**.
- **Timeout:** tối đa **30 phút** (theo thầy) → job chạy cả giờ thì Lambda không phù hợp.
- **/tmp storage:** 10 GB (10,240 MB).
- **Deployment package:** 50 MB (zipped), 250 MB (unzipped) bao gồm cả layer.
- **Concurrent executions:** 1,000 (soft limit, có thể xin tăng).
- **Container image:** tối đa 10 GB.
- **Invocation payload:** 6 MB (sync), 1 MB (async).

**➕ Bổ sung**
Theo tài liệu AWS hiện tại, timeout tối đa của Lambda là 15 phút (900 giây); con số "30 phút" trên slide/video không khớp, nên đối chiếu khi ôn thi. Bất kể con số nào, job chạy dài hơn nữa thì chọn Batch/ECS/Fargate.

**Hiểu sâu hơn:** Các giới hạn này quyết định "Lambda có hợp không". Tăng memory cũng tăng CPU và băng thông mạng; đôi khi tăng memory làm function **chạy nhanh hơn và rẻ hơn** (trả theo GB-giây).

**Ví dụ:** Function dùng 512 MB chạy 6 giây. Tăng lên 1,769 MB chạy 2 giây: chi phí GB-giây có thể tương đương hoặc thấp hơn và độ trễ giảm. Công cụ AWS Lambda Power Tuning giúp tìm điểm tối ưu.

**Tình huống thi:** Job xử lý 2 giờ, cần 20 GB RAM. Vượt giới hạn timeout và memory của Lambda. Đáp án: **AWS Batch** hoặc ECS/Fargate. Sai: tăng timeout/memory Lambda (đã chạm trần).

**Bẫy / nhớ nhanh:**

| Thứ | Giá trị |
|---|---|
| Memory | 128 MB – 10,240 MB |
| Timeout | 15 phút (900 giây) theo tài liệu AWS |
| /tmp | tới 10,240 MB |
| Payload sync | 6 MB (async theo slide: 1 MB) |
| Concurrency mặc định | 1,000 mỗi Region (xin tăng được) |

---

### Slide 278 · Lambda Concurrency and Throttling
![Slide 278](images/slide-0278.png)

**🎙️ Theo bài giảng**
- Lambda có thể chạy tới **1,000 concurrent executions** (từ vài execution lên hàng nghìn).
- Có thể đặt **reserved concurrency** ở mức function: vừa là giới hạn trên vừa đảm bảo capacity dành riêng cho function đó.
- Mỗi invocation vượt giới hạn concurrency bị **throttle**; có thể retry request. Throttle quá nhiều thì xin tăng quota qua **AWS Service Quotas**.

**➕ Bổ sung**
**Hiểu sâu hơn:** Concurrency = số invocation chạy cùng lúc ≈ `requests/giây × thời gian chạy (giây)`. Mọi function trong một Region **chia sẻ chung** quota account. **Reserved concurrency** lấy phần quota dành riêng cho một function (và cũng chặn không cho nó vượt). Reserved = 0 nghĩa là tắt function.

**Ví dụ:** 200 request/giây, mỗi lần chạy 0.5 giây → khoảng 100 concurrent. Nếu cần 1,500 concurrent mà quota 1,000 → bị throttle (HTTP 429 cho sync).

```bash
aws lambda put-function-concurrency --function-name orders --reserved-concurrent-executions 200
```

**Tình huống thi:** Một function quan trọng không được bị function khác "ăn" hết concurrency. Đáp án: **reserved concurrency** cho function đó. Sai: provisioned concurrency (giảm cold start, không phải để chia quota).

**Xử lý throttle:** sync → client retry với exponential backoff; async → Lambda tự retry tới 6 giờ; nguồn SQS → message quay lại queue.

---

### Slide 279 · Lambda Concurrency Issue
![Slide 279](images/slide-0279.png)

**🎙️ Theo bài giảng**
- Nếu không reserve concurrency: Lambda được gọi từ ALB, API Gateway và SDK/CLI. Một ngày ứng dụng sau ALB rất đông người dùng, dùng hết 1,000 concurrent execution, thì người dùng ít ở API Gateway và người gọi qua SDK/CLI bị **throttle**.
- Giải pháp: **reserve concurrency** riêng cho API Gateway và cho SDK, để luôn có số execution tối thiểu cho từng nguồn.

**➕ Bổ sung**
Reserved concurrency là theo function, vì vậy thực tế tách các nguồn gọi thành các function/alias khác nhau để cách ly.

**Hiểu sâu hơn:** Vấn đề là "noisy neighbor": mọi nguồn gọi chung một pool 1,000. Reserved concurrency chia pool thành phần riêng cho từng function. Lưu ý phần reserved bị trừ khỏi pool chung, nên các function không reserve chỉ dùng phần còn lại.

**Ví dụ:** Quota 1,000. Function `api-handler` reserve 300, `admin-tools` reserve 100. Phần còn lại cho function khác là 600. Dù `api-handler` bị đông cũng không vượt 300, và `admin-tools` luôn có 100.

```
ALB ----------> Lambda A (reserved 600)
API Gateway --> Lambda B (reserved 300)
SDK/CLI -----> Lambda C (reserved 100)
```

**Tình huống thi:** Spike từ web làm API nội bộ bị lỗi 429. Đáp án: tách function theo nguồn gọi và đặt **reserved concurrency** cho từng cái. Sai: chỉ xin tăng quota (không cách ly, chỉ nới trần chung).

---

### Slide 280 · Lambda & CodeDeploy
![Slide 280](images/slide-0280.png)

**🎙️ Theo bài giảng**
- **CodeDeploy** tự động chuyển traffic giữa hai version/alias của Lambda; tính năng tích hợp sẵn trong **SAM**.
- Ví dụ: alias PROD trỏ về V1 và V2; ban đầu 100% V1/0% V2, rồi dần dần 80/20… CodeDeploy thay đổi tỷ lệ theo thời gian.
- Chiến lược:
  - **Linear:** tăng traffic mỗi N phút tới 100% (`Linear10PercentEvery3Minutes`, `Linear10PercentEvery10Minutes`).
  - **Canary:** thử một phần nhỏ rồi chuyển hết nếu ổn định và không rollback (`Canary10Percent5Minutes`, `Canary10Percent30Minutes`). Nhanh hơn vì chỉ test một tập nhỏ.
  - **AllAtOnce:** chuyển ngay lập tức.
- Có thể tạo **Pre-traffic và Post-traffic hooks** để kiểm tra sức khoẻ function, tránh chuyển hết traffic khi chưa pass health check.

**➕ Bổ sung**
**Hiểu sâu hơn:** Lambda **alias** (ví dụ `PROD`) trỏ tới một version; CodeDeploy dịch chuyển trọng số giữa hai version theo chiến lược. Nếu **CloudWatch alarm** báo lỗi trong lúc chuyển, CodeDeploy **rollback tự động** về version cũ. Hook `BeforeAllowTraffic`/`AfterAllowTraffic` là các Lambda chạy test.

**Ví dụ (SAM):**

```yaml
MyFunction:
  Type: AWS::Serverless::Function
  Properties:
    AutoPublishAlias: PROD
    DeploymentPreference:
      Type: Canary10Percent5Minutes
      Alarms: [!Ref ErrorAlarm]
      Hooks: {PreTraffic: !Ref PreTestFn}
```

**Tình huống thi:** Release Lambda mới cho 10% người dùng trước, rollback tự động nếu lỗi tăng. Đáp án: **CodeDeploy canary + alarm** qua SAM/alias. Sai: deploy thẳng đè `$LATEST` (không có chia traffic).

| Chiến lược | Đặc điểm |
|---|---|
| Canary | Một lô nhỏ, đợi, rồi chuyển hết |
| Linear | Tăng đều theo bước |
| AllAtOnce | Nhanh nhất, rủi ro cao nhất |

---

### Slide 281 · AWS Lambda Logging, Monitoring and Tracing
![Slide 281](images/slide-0281.png)

**🎙️ Theo bài giảng**
- **CloudWatch:** execution log lưu ở CloudWatch Logs; metric (invocation thành công, error rate, latency, timeout…) ở CloudWatch Metrics. Lambda cần **execution role** có IAM policy cho phép ghi CloudWatch Logs.
- **X-Ray:** trace được Lambda. Bật trong cấu hình Lambda (chạy X-Ray daemon giúp bạn), thêm tracing trong code qua AWS SDK, và đảm bảo function có quyền X-Ray qua execution role.

**➕ Bổ sung**
**Hiểu sâu hơn:** Log group mặc định là `/aws/lambda/<tên function>`. Lambda tự gửi các metric như `Invocations`, `Errors`, `Duration`, `Throttles`, `ConcurrentExecutions`. X-Ray cho thấy từng đoạn trong một request (Lambda → DynamoDB → API ngoài), hữu ích để tìm chỗ chậm. Bật **Active tracing** và cấp quyền `xray:PutTraceSegments`.

**Ví dụ:** Tạo metric filter trên log để đếm `ERROR`, rồi alarm gửi SNS khi vượt ngưỡng.

```bash
aws lambda update-function-configuration --function-name orders --tracing-config Mode=Active
```

**Tình huống thi:** Tìm xem function chậm vì gọi DynamoDB hay API bên thứ ba. Đáp án: bật **X-Ray**. Sai: chỉ xem CloudWatch Logs (không có timeline phân tách theo dịch vụ). Function không ghi được log: thiếu quyền `logs:*` trong execution role.

**Bẫy:** Lambda không xuất hiện log vì execution role thiếu quyền ghi CloudWatch Logs; hoặc function trong VPC không ra được Internet/endpoint thì X-Ray/Logs có thể không gửi được.

---

## Bài 67 – AWS Lambda - Part 2

### Slide 282 · Lambda in a VPC
![Slide 282](images/slide-0282.png)

**🎙️ Theo bài giảng**
- Mặc định Lambda chạy trong "cloud của AWS" (không thuộc VPC của bạn): có Internet công khai, gọi được public API của DynamoDB, nhưng **không** với tới RDS private nằm trong private subnet của VPC bạn.
- Deploy Lambda **vào VPC**: hàm được gắn security group, nằm trong VPC nên truy cập RDS private được.
- Nhưng khi đó ra Internet có thể gặp vấn đề. Lambda ở private subnet muốn ra Internet: đặt **NAT Gateway** (hoặc NAT instance) ở public subnet, NAT đẩy traffic qua Internet Gateway.
- Gọi DynamoDB (public API): hoặc đi qua NAT → IGW, hoặc tạo **VPC endpoint cho DynamoDB** để giữ traffic nội bộ.
- Lambda đặt ở **public subnet thì không có Internet**. Cách duy nhất để có Internet là private subnet + NAT device.
- Dù ở private subnet không NAT/IGW, tính năng ghi log **CloudWatch Logs** của Lambda vẫn chạy (nằm sẵn trong dịch vụ).

**➕ Bổ sung**
- Lambda trong VPC tạo ENI trong subnet của bạn; cần quyền EC2 ENI trong execution role (managed policy `AWSLambdaVPCAccessExecutionRole`).
- **Mẹo thi:** "Lambda cần RDS private và gọi API Internet" → private subnet + NAT Gateway. Chỉ cần gọi DynamoDB/S3 riêng tư → VPC endpoint (gateway endpoint), rẻ hơn NAT.

**Hiểu sâu hơn:** Khi bật VPC config, Lambda tạo (và dùng chung) các **Hyperplane ENI** trong subnet bạn chọn. Hàm khi đó "nhìn" mạng như một EC2 trong subnet đó: chịu route table, security group và NACL của subnet. Vì ENI của Lambda chỉ có IP private, public IP không bao giờ được gán, nên đặt ở public subnet cũng **không** ra Internet được (IGW chỉ NAT 1-1 cho ENI có public IP/EIP). Cần ra Internet thì route `0.0.0.0/0` của private subnet trỏ vào NAT Gateway.

**Ví dụ:** Hàm xử lý đơn hàng đọc RDS MySQL trong private subnet và gọi API thanh toán bên ngoài.
```text
Lambda (private subnet, SG-lambda)
  -> RDS (SG-rds cho phép 3306 từ SG-lambda)
  -> NAT GW (public subnet) -> IGW -> API thanh toán
  -> Gateway endpoint -> DynamoDB / S3 (không qua NAT)
```
```bash
aws lambda update-function-configuration --function-name orders \
  --vpc-config SubnetIds=subnet-aaa,subnet-bbb,SecurityGroupIds=sg-0123
```

**Tình huống thi:** Hàm Lambda trong VPC gọi RDS tốt nhưng timeout khi gọi API Internet. Đáp án: đưa hàm vào **private subnet có route tới NAT Gateway**. Sai: chuyển hàm sang public subnet (không có public IP nên vẫn không ra được), gắn Elastic IP cho Lambda (không hỗ trợ), hay thêm IGW vào route của private subnet.

**Bẫy / So sánh:**
| Mục tiêu | Giải pháp |
|---|---|
| Truy cập RDS private | Gắn Lambda vào VPC |
| Ra Internet từ VPC | Private subnet + NAT GW |
| S3/DynamoDB riêng tư, rẻ | Gateway VPC endpoint |
| Dịch vụ khác riêng tư | Interface endpoint (PrivateLink) |
| Ghi log CloudWatch | Không cần gì thêm |

---

### Slide 283 · Lambda – Fixed Public IP for external comms
![Slide 283](images/slide-0283.png)

**🎙️ Theo bài giảng**
- Lambda không gắn VPC: khi ra Internet nó dùng một **IP công khai ngẫu nhiên** của AWS, API đích chỉ thấy IP ngẫu nhiên đó. Thường là ổn.
- Nếu bạn kiểm soát API đích và muốn lọc chặt theo IP (cần một hoặc vài **IP cố định**): đặt Lambda ở private subnet → **NAT Gateway** → Internet Gateway → API.
- Khác biệt nằm ở NAT Gateway có gắn **Elastic IP cố định**, nên mọi traffic ra từ Lambda đều mang cùng Elastic IP đó.
- Nhờ vậy phía API (public side) có thể áp network security dựa trên IP.

**➕ Bổ sung**
- Muốn nhiều IP cố định: gán nhiều Elastic IP, hoặc dùng NAT Gateway ở nhiều AZ (mỗi cái một EIP).

**Hiểu sâu hơn:** IP nguồn của Lambda ngoài VPC thuộc dải IP chung của AWS và thay đổi, nên đối tác không thể whitelist. NAT Gateway "gom" mọi traffic ra ngoài về một Elastic IP, nhờ đó phía nhận chỉ cần cho phép đúng IP đó.

**Ví dụ:** Ngân hàng đối tác chỉ cho phép 2 IP gọi API của họ. Bạn dựng 2 NAT Gateway (2 AZ), mỗi cái một EIP, rồi gửi 2 EIP đó cho ngân hàng.
```text
Lambda (private subnet AZ-a) -> NAT-a (EIP 1) -> IGW -> Bank API
Lambda (private subnet AZ-b) -> NAT-b (EIP 2) -> IGW -> Bank API
```

**Tình huống thi:** Đối tác yêu cầu whitelist IP của Lambda. Đáp án: Lambda trong VPC private subnet + NAT Gateway với EIP. Sai: "gán EIP trực tiếp cho Lambda" (không có), hay đặt Lambda ở public subnet (không ra Internet).

**Bẫy:** NAT Gateway phải nằm ở **public subnet** (có route tới IGW); private subnet mới trỏ default route vào NAT. Nhầm hai chỗ này là lỗi cấu hình phổ biến.

---

### Slide 284 · Lambda – Synchronous Invocations
![Slide 284](images/slide-0284.png)

**🎙️ Theo bài giảng**
- Gọi từ **CLI, SDK hoặc API Gateway** là **synchronous**: kết quả trả về ngay, client chờ kết quả.
- **Xử lý lỗi nằm ở phía client**: retry, exponential backoff, v.v.
- Ví dụ 1: SDK gọi Lambda, hàm xử lý rồi trả response.
- Ví dụ 2: client gọi API Gateway, API Gateway proxy request tới Lambda, Lambda trả response, rồi quay ngược về client.

**➕ Bổ sung**
- ALB gọi Lambda cũng là đồng bộ.

**Hiểu sâu hơn:** Với đồng bộ (`InvocationType=RequestResponse`), kết nối giữ mở tới khi hàm trả kết quả hoặc lỗi. Lambda **không tự retry** cho bạn; nếu hàm ném lỗi, client nhận lỗi và tự quyết định thử lại. Giới hạn payload đồng bộ là 6 MB (request và response).

**Ví dụ:**
```bash
aws lambda invoke --function-name orders \
  --invocation-type RequestResponse --payload '{"id":1}' out.json
```
Nếu API Gateway gọi Lambda mất quá thời gian timeout của API Gateway (29 giây theo mặc định), client nhận lỗi 504 dù hàm có thể vẫn đang chạy.

**Tình huống thi:** Web app cần kết quả hàm ngay để hiển thị. Đáp án: gọi đồng bộ qua API Gateway/SDK, client xử lý retry với exponential backoff. Sai: SNS hay S3 event (bất đồng bộ, không trả kết quả cho người gọi).

**Bẫy:** Đồng bộ thì **client** retry; bất đồng bộ thì **Lambda** retry. Hay bị hỏi ngược.

---

### Slide 285 · Lambda – Asynchronous Invocation
![Slide 285](images/slide-0285.png)

**🎙️ Theo bài giảng**
- Nguồn **SNS, S3, EventBridge** gọi Lambda theo kiểu **asynchronous**.
- Khi hàm lỗi, Lambda **retry**, tối đa **3 lần tổng cộng**. Vì vậy hàm có thể chạy nhiều lần, phải đảm bảo xử lý cho kết quả như nhau, tức **idempotency**.
- Ví dụ S3: sự kiện file mới là lời gọi async tới Lambda và có thể bị retry.
- Khi retry vẫn thất bại, định nghĩa **DLQ** (SNS hoặc SQS) để chứa các event xử lý lỗi.

**➕ Bổ sung**
| | Sync | Async |
|---|---|---|
| Ai retry | Client | Lambda |
| Nguồn ví dụ | API Gateway, SDK, ALB | S3, SNS, EventBridge |
| Khi lỗi hết lượt | Trả lỗi cho client | DLQ hoặc destination |

- Ngoài DLQ còn có **on-failure destination** (SQS, SNS, Lambda, EventBridge) kèm thông tin lỗi.

**Hiểu sâu hơn:** Với async, Lambda đưa event vào hàng đợi nội bộ rồi trả `202` ngay cho bên gọi. Nếu hàm lỗi, Lambda retry (mặc định 2 lần thêm, cách nhau tăng dần; có thể chỉnh số lần và thời gian giữ event tối đa 6 giờ). Hết lượt thì event đi vào DLQ hoặc destination. **Destination** có cả on-success và on-failure, và mang theo thông tin request/response; DLQ chỉ chứa event gốc.

**Ví dụ:** S3 báo file mới, Lambda tạo thumbnail rồi ghi vào DynamoDB. Retry có thể chạy hàm hai lần, nên dùng `PutItem` với key là tên file (idempotent) thay vì cộng dồn bộ đếm.
```bash
aws lambda put-function-event-invoke-config --function-name thumb \
  --maximum-retry-attempts 1 \
  --destination-config '{"OnFailure":{"Destination":"arn:aws:sqs:us-east-1:111122223333:thumb-failed"}}'
```

**Tình huống thi:** Cần giữ lại mọi event S3 mà Lambda xử lý thất bại để điều tra. Đáp án: cấu hình DLQ (SQS/SNS) hoặc on-failure destination. Sai: tăng timeout (không giữ event), CloudWatch alarm đơn thuần (chỉ báo, không lưu event).

**Bẫy:** Nguồn dạng **poll** (SQS, Kinesis, DynamoDB Streams) dùng event source mapping, cấu hình lỗi khác (DLQ đặt trên SQS queue, không phải trên Lambda).

---

### Slide 286 · Lambda – Architecture Discussion
![Slide 286](images/slide-0286.png)

**🎙️ Theo bài giảng**
- Hai kiến trúc nhìn giống nhau nhưng đánh đổi khác: (1) S3 → SNS → Lambda; (2) S3 → SNS → **SQS** → Lambda đọc từ queue.
- Câu hỏi: upload ~1000 file/giây thì cái nào chạy ngay?
- **Kiến trúc 1 (S3 + SNS):** chạy **ngay lập tức**. Mỗi file kích một lần gọi Lambda ngay, concurrency có thể rất cao, nhiều bản chạy song song. Nhược: lần nào lỗi có thể **mất dữ liệu**, cần **DLQ** để lần thất bại có nơi lưu.
- **Kiến trúc 2 (qua SQS):** message vào queue rất nhanh, queue **dày dần**. Lambda cũng scale nhưng **nhận theo batch** (ví dụ mỗi hàm 10 message) rồi xử lý, nên queue không cạn tức thì.
- Kết quả: xử lý theo batch hiệu quả hơn, nhưng có **độ trễ** từ lúc upload tới lúc xử lý.
- Nếu Lambda lỗi, message **vẫn nằm trong SQS**.

**➕ Bổ sung**
| Nhu cầu | Chọn |
|---|---|
| Phản ứng tức thì, song song tối đa | S3/SNS gọi Lambda trực tiếp |
| Làm mượt tải, batch, không mất message | Qua SQS |

**Hiểu sâu hơn:** SQS là bộ đệm giữa nguồn sự kiện và Lambda (**buffering**). Lambda poll queue theo batch (tối đa 10 với standard queue mặc định, có thể tăng bằng batch window), nên đỉnh tải được dàn đều. Nếu xử lý lỗi, message hiện lại sau **visibility timeout** và được thử lại; sau số lần `maxReceiveCount` thì chuyển sang DLQ của queue.

**Ví dụ:**
```text
S3 -> SNS -> Lambda            (nhanh, song song, dễ chạm giới hạn concurrency/downstream)
S3 -> SNS -> SQS -> Lambda     (trễ hơn, bảo vệ DB phía sau, có retry + DLQ)
```
Nếu Lambda ghi vào RDS có giới hạn kết nối, thêm SQS và đặt **maximum concurrency** của event source mapping để không làm quá tải DB.

**Tình huống thi:** Lượng upload tăng đột biến làm Lambda chạm giới hạn concurrency và mất event. Đáp án: chèn SQS làm bộ đệm. Sai: chỉ tăng memory của hàm (không giải quyết throttle), hay đổi sang đồng bộ.

**Bẫy:** Không có "tốt hơn" tuyệt đối. Cần độ trễ thấp nhất → trực tiếp; cần độ bền và kiểm soát tốc độ → SQS. Visibility timeout của queue nên lớn hơn timeout của hàm (khuyến nghị gấp ~6 lần).

---

## Bài 68 – Lambda Part III

### Slide 287 · Lambda Durable Functions
![Slide 287](images/slide-0287.png)

**🎙️ Theo bài giảng**
- Mục tiêu: chạy **workflow nhiều bước, từ vài phút đến nhiều tháng**, viết bằng **code Lambda thông thường**. Khác hẳn Lambda truyền thống, giống Step Functions hơn.
- Workflow viết ngay trong code bằng **Durable Execution SDK**, **không có state machine**.
- Mỗi bước được **checkpoint**. Khi có wait hoặc lỗi, hàm **replay** và **bỏ qua các bước đã xong** (ví dụ bước trừ thẻ tín dụng đã lưu kết quả thì không chạy lại).
- Khi gặp **wait hoặc callback**, việc chạy hàm bị **tạm dừng** và **không tính phí** thời gian chờ. Một lần chạy kéo dài tới **1 năm**.
- Ví dụ: trừ thẻ → chờ 3 ngày → chờ quản lý duyệt → giao hàng → xong. Cả quy trình tối đa 1 năm, chỉ trả tiền phần compute thực sự dùng.
- Lợi ích: workflow và business logic nằm **cùng một codebase**, rất dễ viết unit test.
- Thầy nhận xét đây là một cấu trúc lập trình của Lambda, không phải Lambda function theo nghĩa quen thuộc; AWS làm ra vì nhiều người thích cách lập trình bằng Lambda.

**➕ Bổ sung**
- Vì có replay, code ngoài các bước checkpoint nên **deterministic**, và thao tác có tác dụng phụ (gửi mail, trừ tiền) nên đặt trong bước được checkpoint.

**Hiểu sâu hơn:** Lambda thường giới hạn 15 phút/lần chạy, nên workflow dài phải chia nhỏ và tự lưu trạng thái (DynamoDB, SQS...). Durable functions làm việc đó hộ: SDK ghi kết quả từng bước vào checkpoint. Khi hàm bị tạm dừng rồi chạy lại, code chạy từ đầu nhưng các bước đã checkpoint trả về kết quả đã lưu, không thực thi lại. Vì vậy phần code nằm ngoài bước không được dùng giá trị ngẫu nhiên hay giờ hiện tại mà không bọc lại.

**Ví dụ (giả mã minh họa, không phải API chính xác):**
```text
charge  = step("charge-card", ...)     # lưu checkpoint
wait(days=3)                           # tạm dừng, không tính phí
approve = wait_for_callback("manager") # chờ người duyệt
step("ship", ...)
```

**Tình huống thi:** Quy trình duyệt kéo dài vài ngày, team muốn viết bằng code Python, không muốn quản lý state machine, không trả tiền khi chờ. Đáp án: Lambda durable functions. Sai: Lambda thường + vòng lặp sleep (bị giới hạn 15 phút và tính tiền), EC2 (phải vận hành).

**Bẫy:** Đây vẫn là Lambda nhưng chạy dài hạn; đừng nhầm với việc tăng timeout Lambda lên hơn 15 phút (không thể).

---

### Slide 288 · Step Functions vs Lambda Durable Functions
![Slide 288](images/slide-0288.png)

**🎙️ Theo bài giảng**
- Hai thứ giống nhau, khác ở:
  - **Phong cách:** Step Functions là state machine **trực quan, khai báo**; durable functions là **code-first** ngay trong hàm (thầy nói nhiều người thích code hơn).
  - **Tích hợp:** Step Functions có **200+ tích hợp** sẵn với dịch vụ AWS; durable functions phải tự thêm tích hợp bằng **lời gọi SDK** trong code.
  - **Khả năng quan sát:** Step Functions có **execution history**, audit dễ; durable functions có **checkpoint và log**, nên có thể Step Functions rõ hơn.
- Step Functions hợp để **điều phối nhiều dịch vụ và nhiều team**; durable functions hợp khi logic **thiên về developer, một codebase**.
- Nhắc: xử lý sự kiện **khối lượng lớn, ngắn (tới 5 phút)** thì dùng **Step Functions Express** thay vì Standard.

**➕ Bổ sung**
- **Mẹo thi:** cần sơ đồ trực quan, audit, nối nhiều dịch vụ không cần code → Step Functions. Dev muốn viết hết bằng code → durable functions.

**So sánh:**
| Tiêu chí | Step Functions | Lambda Durable Functions |
|---|---|---|
| Định nghĩa | JSON ASL / Workflow Studio | Code (SDK) |
| Tích hợp dịch vụ | 200+ sẵn có | Gọi SDK trong code |
| Quan sát | Execution history trực quan | Checkpoint + log |
| Phù hợp | Nhiều dịch vụ, nhiều team, audit | Logic dev-centric, một codebase |
| Thời gian chạy tối đa | Standard tới 1 năm | Tới 1 năm |

**Ví dụ:** Pipeline xử lý ảnh gọi Rekognition, DynamoDB, SNS và cần dev non-code xem luồng → Step Functions (tích hợp trực tiếp, không cần viết code gọi). Một logic thanh toán nhiều bước đã sống trong repo Python → durable functions.

**Tình huống thi:** Hàng triệu event ngắn/giờ, mỗi cái dưới 5 phút, cần chi phí thấp. Đáp án: Step Functions **Express** workflow. Sai: Standard (tính phí theo state transition, đắt ở khối lượng lớn).

**Bẫy:** Express chỉ chạy tối đa 5 phút và ngữ nghĩa at-least-once (async); Standard là exactly-once.

---

### Slide 289 · Cold Starts & Provisioned Concurrency
![Slide 289](images/slide-0289.png)

**🎙️ Theo bài giảng**
- **Cold start:** có instance mới, code được tải, phần code **ngoài handler** chạy (giai đoạn **init**). Nếu init lớn (nhiều code, dependency, SDK) thì mất thời gian, nên request đầu tiên trên instance mới có latency cao hơn các request sau.
- **Provisioned concurrency:** cấp phát concurrency **trước** khi function được gọi, môi trường đã khởi động sẵn nên **không còn cold start**, mọi lời gọi đều latency thấp.
- Cấu hình trên **function version hoặc alias**.
- Quản lý bằng **Application Auto Scaling**, theo **target tracking** hoặc **schedule**.
- **Không phải là trần (cap):** traffic vượt mức provisioned thì dùng **on-demand concurrency**, những lần đó vẫn có cold start.

**➕ Bổ sung**
- Không dùng được cho `$LATEST`. Giảm cold start khác: package nhỏ, khởi tạo SDK client ngoài handler, tránh gắn VPC không cần, Java dùng **SnapStart**.
- **Reserved concurrency** khác: đảm bảo chỗ và đặt trần, không làm nóng sẵn, không tính thêm phí. Provisioned có phí thêm.

**Hiểu sâu hơn:** Cold start gồm: tải code, khởi động runtime, chạy init (code ngoài handler). Chỉ lần chạy đầu trên môi trường mới bị. Provisioned concurrency giữ sẵn N môi trường đã init xong, nên request tới là chạy handler ngay.

**Ví dụ:** API bán vé cần p99 thấp vào giờ mở bán 9:00.
```bash
aws lambda put-provisioned-concurrency-config --function-name tickets \
  --qualifier live --provisioned-concurrent-executions 100
```
Rồi dùng Application Auto Scaling theo lịch: tăng lên 500 lúc 8:50, giảm về 20 lúc 10:00 để tiết kiệm.

**Tình huống thi:** Lambda Java sau API Gateway có request đầu chậm vài giây. Đáp án: **Provisioned Concurrency** (hoặc SnapStart cho Java nếu muốn rẻ hơn). Sai: tăng reserved concurrency (chỉ đặt trần/dành chỗ, vẫn cold start), tăng timeout.

**So sánh:**
| | Reserved | Provisioned |
|---|---|---|
| Mục đích | Dành chỗ + giới hạn trần | Làm nóng sẵn |
| Chi phí thêm | Không | Có |
| Hết cold start | Không | Có (trong mức cấp) |
| Gắn vào | Function | Version/alias |

---

## Bài 69 – Elastic Load Balancers - Part 1

### Slide 290 · Types of load balancer on AWS
![Slide 290](images/slide-0290.png)

**🎙️ Theo bài giảng**
- Có **4 loại** managed load balancer:
  - **Classic Load Balancer (CLB):** thế hệ cũ, hỗ trợ HTTP, HTTPS, TCP, SSL (secure TCP).
  - **Application Load Balancer (ALB):** v2, thế hệ mới, hỗ trợ HTTP, HTTPS, **WebSocket**.
  - **Network Load Balancer (NLB):** thế hệ mới, hỗ trợ TCP, TLS (secure TCP), **UDP**.
  - **Gateway Load Balancer (GWLB):** ra năm **2020**, hoạt động ở **layer 3** (network level, giao thức IP).
- Khuyến nghị dùng LB thế hệ mới thay cho CLB vì nhiều tính năng hơn và AWS sẽ hỗ trợ lâu dài.
- Có thể cấu hình LB **internal (private)** hoặc **external (public)**.

**➕ Bổ sung**
| Loại | Tầng |
|---|---|
| CLB | 4 và 7 |
| ALB | 7 |
| NLB | 4 |
| GWLB | 3 |

- **Mẹo thi:** HTTP + routing theo path/host → ALB. Hiệu năng cực cao, UDP, IP tĩnh → NLB. Cắm appliance bảo mật → GWLB.

**Hiểu sâu hơn:** Tầng OSI quyết định LB "hiểu" được gì. ALB (L7) đọc được URL, header, cookie nên route thông minh. NLB (L4) chỉ thấy IP + port, nên nhanh và giữ nguyên IP nguồn. GWLB (L3) chỉ chuyển packet IP cho appliance.

**Ví dụ:** Web + API microservices → ALB. Game UDP, MQTT, hệ thống tài chính cần độ trễ thấp → NLB. Công ty bắt buộc mọi traffic đi qua firewall Palo Alto/Fortinet → GWLB.

**Tình huống thi:** Ứng dụng cần static IP để đối tác whitelist và chạy TCP. Đáp án: NLB (Elastic IP mỗi AZ). Sai: ALB (không có IP cố định), CLB (cũ, thiếu tính năng).

**So sánh:**
| | ALB | NLB | GWLB |
|---|---|---|---|
| Giao thức | HTTP/HTTPS/gRPC/WebSocket | TCP/UDP/TLS | IP (GENEVE) |
| IP tĩnh/EIP | Không | Có | Không |
| Routing theo path/host | Có | Không | Không |
| Dùng cho | Web, microservice | Hiệu năng, UDP | Firewall/IDS |

---

### Slide 291 · Classic Load Balancers (v1)
![Slide 291](images/slide-0291.png)

**🎙️ Theo bài giảng**
- Health check ở **layer 7 (HTTP)** hoặc **layer 4 (TCP)**, kể cả dựa trên SSL.
- Chỉ hỗ trợ **một chứng chỉ SSL**. Chứng chỉ có thể có nhiều **SAN** (subject alternative names), nhưng thêm/bớt SAN thì phải cập nhật lại chứng chỉ với toàn bộ SAN. Không lý tưởng.
- Vì vậy nên dùng **ALB với SNI** (Server Name Indication) để dùng nhiều chứng chỉ SSL trên một LB.
- Nếu cần các chứng chỉ riêng biệt mà vẫn dùng CLB, về kiến trúc phải dùng **nhiều CLB**.
- Với traffic **TCP-to-TCP**, toàn bộ traffic đi thẳng xuống EC2 (CLB chỉ chuyển tiếp). Đây là **cách duy nhất để làm two-way SSL authentication** trên CLB: việc xác thực SSL xảy ra ở EC2.
- Tóm tắt: client nói chuyện với CLB, CLB nói chuyện nội bộ với EC2.

**➕ Bổ sung**
- **Mẹo thi:** nhiều domain, mỗi domain một chứng chỉ trên một LB → ALB (hoặc NLB) với SNI.

**Hiểu sâu hơn:** **SNI** cho client báo tên host ngay lúc bắt tay TLS, nhờ vậy một listener giữ nhiều chứng chỉ và chọn đúng chứng chỉ theo tên. CLB không có SNI nên một listener HTTPS chỉ một chứng chỉ.

**Ví dụ:** Công ty chạy `shop.a.com` và `blog.b.com` trên cùng hệ thống. Với CLB phải tạo 2 CLB (2 chi phí). Với ALB: 1 ALB, 1 listener 443, đính kèm 2 chứng chỉ ACM, thêm rule theo host.

**Tình huống thi:** Cần hai-chiều SSL (mutual TLS) trên CLB. Đáp án theo bài: listener TCP (không terminate), để EC2 tự xác thực. Lưu ý ALB hiện cũng hỗ trợ mutual TLS, nhưng đề cũ thường hỏi theo CLB.

**Bẫy:** CLB đã bị đánh dấu là thế hệ cũ; đáp án "migrate sang ALB/NLB" thường đúng nếu đề hỏi cải thiện tính năng hay chi phí.

---

### Slide 292 · Application Load Balancer (v2)
![Slide 292](images/slide-0292.png)

**🎙️ Theo bài giảng**
- ALB là **layer 7, HTTP**. Chia tải tới nhiều máy trong một **target group**.
- Còn chia tải tới **nhiều container trên cùng một máy**, rất hợp với **ECS** nhờ tính năng **dynamic port mapping** của ALB.
- Hỗ trợ **HTTP/2** và **WebSocket**.
- Có **rule và redirect**: ví dụ redirect HTTP sang HTTPS ngay tại ALB; tự viết routing rule theo **path, header, query string**, v.v.

**➕ Bổ sung**
```text
/user/*    -> target group "users"
/search/*  -> target group "search"
Host: api.example.com -> target group "api"
```

- Ngoài ra còn rule theo host, HTTP method, source IP.

**Hiểu sâu hơn:** Listener (ví dụ HTTPS:443) chứa các rule có **priority**; rule khớp đầu tiên thắng, không khớp thì dùng default action. Action có thể là `forward`, `redirect`, `fixed-response`, `authenticate-*`. **Dynamic port mapping**: ECS task chạy trên cổng ngẫu nhiên, ALB tự đăng ký đúng cổng vào target group, nên nhiều container cùng service chạy trên một EC2.

**Ví dụ:** Redirect HTTP sang HTTPS tại ALB.
```bash
aws elbv2 create-listener --load-balancer-arn $ALB --protocol HTTP --port 80 \
  --default-actions 'Type=redirect,RedirectConfig={Protocol=HTTPS,Port=443,StatusCode=HTTP_301}'
```

**Tình huống thi:** Nhiều microservice ECS cùng chạy trên một cụm EC2, mỗi service một đường dẫn, tiết kiệm số LB. Đáp án: một ALB + rule theo path + dynamic port mapping. Sai: một CLB mỗi service (đắt, CLB không hỗ trợ nhiều port/service tốt), NLB (không route theo path).

**Bẫy:** ALB không giữ IP nguồn ở packet, client IP nằm trong header `X-Forwarded-For`. NLB mới giữ IP nguồn.

---

### Slide 293 · Application Load Balancer (v2) – HTTP Based Traffic
![Slide 293](images/slide-0293.png)

**🎙️ Theo bài giảng**
- Ví dụ: một ALB v2 external và **hai target group**: một cho users tại đường dẫn `/user`, một cho search tại `/search`.
- Mỗi target group có **health check riêng**.

**➕ Bổ sung**
- ALB chỉ gửi traffic tới target đang khỏe.

**Hiểu sâu hơn:** Mỗi target group có `HealthCheckPath`, interval, ngưỡng healthy/unhealthy, mã HTTP thành công (ví dụ 200-299). Service `users` có thể kiểm tra `/user/health`, service `search` kiểm tra `/search/health`; một service hỏng không làm service kia bị loại.

**Ví dụ:**
```text
Client -> ALB :443
   /user/*   -> TG-users  (health: /user/health)
   /search/* -> TG-search (health: /search/health)
```

**Tình huống thi:** Một phiên bản mới của service search lỗi 500 ở một số instance. ALB tự ngừng gửi traffic tới các instance unhealthy; ASG có thể thay thế nếu bật health check kiểu ELB. Lưu ý: mặc định ASG chỉ dùng EC2 status check, phải bật **ELB health check** cho ASG thì instance unhealthy theo ALB mới bị thay.

**Bẫy:** Health check quá nông (chỉ trả 200 luôn) che mất lỗi DB; quá sâu (gọi nhiều dependency) làm cả fleet bị loại khi một dependency chết.

---

### Slide 294 · Application Load Balancer (v2) Target Groups
![Slide 294](images/slide-0294.png)

**🎙️ Theo bài giảng**
- Target của ALB nằm trong target group, gồm:
  - **EC2 instance**, có thể do **Auto Scaling group** quản lý (mẫu rất phổ biến).
  - **ECS task**, do chính ECS quản lý (qua HTTP).
  - **Lambda function**: request HTTP được dịch thành **JSON event** cho hàm.
  - **IP address**: phải đăng ký **IP private**.
- ALB route được tới **nhiều target group** cùng lúc.
- **Health check cấu hình ở mức target group.**

**➕ Bổ sung**
- **Mẹo thi:** ALB trỏ tới server on-premises → target type **IP** (qua Direct Connect/VPN). Không dùng được IP công khai.

**Hiểu sâu hơn:** Target type quyết định cách đăng ký: `instance` (theo instance ID), `ip` (IP private trong VPC hoặc dải RFC 1918/CGNAT qua kết nối private), `lambda`. Với Lambda, ALB đóng gói request thành JSON event và nhận JSON trả lại để tạo response HTTP.

**Ví dụ:** Di chuyển dần từ on-premises lên AWS: tạo target group kiểu `ip` chứa IP private server cũ (qua Direct Connect) cùng target group EC2 mới, dùng weighted forwarding để chuyển tải 10% → 50% → 100%.
```bash
aws elbv2 create-target-group --name onprem --protocol HTTP --port 80 \
  --vpc-id vpc-0abc --target-type ip
```

**Tình huống thi:** Chia tải giữa EC2 và server on-prem qua Direct Connect. Đáp án: ALB + target group type IP. Sai: target type instance (không đăng ký được máy ngoài AWS), Route 53 failover (không chia tải theo tỉ lệ kiểu L7).

**Bẫy:** Mỗi target group chỉ có một target type; không trộn instance và IP trong cùng một group.

---

### Slide 295 · Application Load Balancer – Authenticate Users
![Slide 295](images/slide-0295.png)

**🎙️ Theo bài giảng**
- Giống việc tích hợp Cognito với API Gateway, **ALB cũng xác thực được người dùng**: đẩy trách nhiệm này khỏi ứng dụng sang load balancer, để app chỉ lo business logic.
- Hai cách xác thực:
  1. Dùng **identity provider tuân thủ OpenID Connect (OIDC)**, tích hợp thẳng, không cần Cognito.
  2. Dùng **Cognito User Pools**: cho social IdP (Amazon, Facebook, Google) hoặc danh tính doanh nghiệp tương thích **SAML, LDAP, Microsoft AD**.
- Để chạy cần có **HTTPS listener**, rồi đặt rule **`authenticate-oidc`** hoặc **`authenticate-cognito`**. Trong cấu hình listener HTTPS, action mặc định đầu tiên là authenticate, sau đó forward tới backend.
- Khi người dùng chưa xác thực có **3 lựa chọn**: **authenticate** (mặc định, yêu cầu đăng nhập), **deny** (từ chối), **allow** (cho qua, hữu ích cho trang login vì người dùng vào đó khi chưa đăng nhập).

**➕ Bổ sung**
- Thuộc tính tương ứng là `OnUnauthenticatedRequest`.
- **Mẹo thi:** bắt đăng nhập trước khi vào app trên EC2/ECS mà không sửa code → ALB authentication.

**Hiểu sâu hơn:** ALB làm toàn bộ luồng OIDC/OAuth (chuyển hướng tới IdP, nhận code, đổi token) và lưu phiên bằng cookie. Sau đó nó chuyển tới backend các header `x-amzn-oidc-identity`, `x-amzn-oidc-data` (JWT do ALB ký) để app biết người dùng. Backend nên kiểm tra chữ ký JWT này nếu cần.

**Ví dụ:** Rule cho ứng dụng nội bộ:
```text
Listener HTTPS:443
  Action 1: authenticate-cognito (UserPool, OnUnauthenticatedRequest=authenticate)
  Action 2: forward -> TG-app
```

**Tình huống thi:** Công ty muốn đăng nhập Google/Facebook cho app trên EC2, không muốn sửa code. Đáp án: ALB + Cognito User Pool (social IdP). Sai: tự cài OAuth trong app (tốn công), CloudFront signed URL (là cho phân phối nội dung, không phải đăng nhập).

**Bẫy:** Cần **HTTPS listener**, listener HTTP không dùng được authentication. `allow` dành cho trang công khai, `deny` chặn hẳn.

---

### Slide 296 · ALB – Cognito Auth. + Corporate SAML IdP
![Slide 296](images/slide-0296.png)

**🎙️ Theo bài giảng**
- Luồng: người dùng vào ALB, HTTPS listener có action **authenticate Cognito** → xác thực với **Amazon Cognito**.
- Cognito liên kết với **IAM Identity Center** qua **SAML 2.0 federation**; tạo một **custom SAML 2.0 application**; các **group** được truyền dưới dạng attribute.
- Ý nghĩa: xác định được **ai được phép truy cập** ALB. Sau khi được xác thực và cấp quyền, họ vào backend API chạy trên **Amazon ECS**.
- Vì người dùng đã được xác thực nên ECS biết họ là ai và trả dữ liệu tương ứng.

**➕ Bổ sung**
- Thông tin người dùng được ALB chuyển tới target qua HTTP header.

**Hiểu sâu hơn:** Cognito User Pool làm "cầu nối": nó coi IAM Identity Center (hoặc IdP doanh nghiệp) là SAML IdP bên ngoài, còn ALB chỉ nói chuyện với Cognito. Nhân viên đăng nhập bằng tài khoản công ty (SSO), không phải tạo tài khoản riêng.

**Ví dụ:**
```text
Nhân viên -> ALB (authenticate-cognito) -> Cognito User Pool
          -> SAML 2.0 -> IAM Identity Center / IdP công ty
          -> (đăng nhập OK) -> ALB -> ECS API (đọc header danh tính + group)
```

**Tình huống thi:** Ứng dụng nội bộ cần SSO bằng IdP SAML của công ty, không sửa code. Đáp án: ALB + Cognito User Pool liên kết SAML IdP. Sai: IAM user cho từng nhân viên, hay Cognito Identity Pool (cấp credential AWS, không phải đăng nhập web cho ALB).

**Bẫy:** User Pool = xác thực (authentication, cấp JWT). Identity Pool = cấp credential AWS tạm. ALB dùng User Pool.

---

### Slide 297 · Network Load Balancer (v2)
![Slide 297](images/slide-0297.png)

**🎙️ Theo bài giảng**
- NLB là **layer 4**, chuyển tiếp traffic **TCP và UDP** tới instance.
- Xử lý **hàng triệu request mỗi giây**, hiệu năng rất cao.
- Latency thấp hơn ALB: khoảng **100 ms** so với **400 ms** của ALB.
- Có **một static IP cho mỗi AZ** và hỗ trợ gán **Elastic IP** làm IP công khai nếu NLB là public.
- Use case: cần hiệu năng cực cao cho traffic TCP hoặc UDP.
- NLB **không nằm trong AWS free tier**.

**➕ Bổ sung**
- **Mẹo thi:** "Cần IP cố định cho load balancer" → NLB (hoặc Global Accelerator). ALB chỉ có DNS name.

**Hiểu sâu hơn:** NLB chuyển tiếp ở mức kết nối nên không phải phân tích HTTP, do đó nhanh và chịu được đột biến tải lớn mà không cần "pre-warm". Nó thường **giữ nguyên IP nguồn của client** tới target (với target type instance). NLB hỗ trợ TLS termination, nên có thể giải mã TLS tại NLB.

**Ví dụ:** Dịch vụ game UDP hoặc bộ nhận MQTT/IoT.
```text
Thiết bị -> NLB (EIP mỗi AZ, UDP 5000) -> ASG game server
```

**Tình huống thi:** Hàng triệu kết nối TCP/giây, độ trễ cực thấp, đối tác cần whitelist IP. Đáp án: NLB với Elastic IP. Sai: ALB (không IP tĩnh, độ trễ cao hơn), CLB.

**So sánh nhanh:**
| | ALB | NLB |
|---|---|---|
| Layer | 7 | 4 |
| IP cố định | Không | Có (1/AZ, EIP) |
| Security group | Có | Có (hỗ trợ nay) |
| UDP | Không | Có |

**Bẫy:** Muốn IP tĩnh và vẫn route theo path → NLB phía trước, ALB làm target (slide kế).

---

### Slide 298 · Network Load Balancer – Target Groups
![Slide 298](images/slide-0298.png)

**🎙️ Theo bài giảng**
- Target group của NLB gồm:
  - **EC2 instance**: đăng ký thẳng vào NLB.
  - **IP address**: ví dụ server on-premises, hoặc EC2 đăng ký bằng IP private.
  - **Application Load Balancer**: dùng để vừa có tính năng **layer 7 routing** của ALB vừa giữ **static IP** của NLB. Hai LB được nối chuỗi, mẫu rất phổ biến.

**➕ Bổ sung**
- Cũng là cách để đưa ALB ra qua PrivateLink.

**Hiểu sâu hơn:** Hai LB có thế mạnh bù nhau: NLB cho IP tĩnh/PrivateLink, ALB cho routing L7. Chuỗi `NLB -> ALB` cho cả hai. Target type `alb` của NLB cần ALB là **internal hoặc internet-facing** nằm cùng VPC.

**Ví dụ:**
```text
Đối tác -> NLB (EIP cố định) -> ALB -> /orders -> TG-orders
                                    -> /pay    -> TG-pay
```
Hoặc nhà cung cấp SaaS: ALB sau NLB, NLB là endpoint service của PrivateLink để khách hàng kết nối riêng tư từ VPC của họ.

**Tình huống thi:** Cần IP tĩnh VÀ routing theo path. Đáp án: NLB trỏ tới ALB. Sai: chỉ ALB (không IP tĩnh), chỉ NLB (không route theo path), Route 53 alias (không tạo IP tĩnh).

**Bẫy:** PrivateLink (VPC endpoint service) yêu cầu **NLB hoặc GWLB** làm điểm vào, không phải ALB trực tiếp.

---

### Slide 299 · Network Load Balancer – Zonal DNS Name
![Slide 299](images/slide-0299.png)

**🎙️ Theo bài giảng**
- Phân giải **regional NLB DNS name** (tên mặc định) trả về **IP của mọi node NLB ở mọi AZ được bật**. Ví dụ NLB bật ở 3 AZ → truy vấn DNS trả 3 IP.
- Mỗi node còn có **zonal DNS name** theo AZ. Phân giải tên này chỉ trả **một IP** của node đó. Ví dụ thêm `us-east-1a` vào tên DNS để lấy IP node ở us-east-1a.
- Mục đích: **giảm latency và chi phí truyền dữ liệu**. Ví dụ ứng dụng trải 3 AZ gọi NLB: instance ở us-east-1a nên gọi node NLB ở us-east-1a, không tốn phí truyền dữ liệu và trễ thấp hơn.
- Dùng regional name thì traffic có thể sang AZ khác và phát sinh phí.
- Ứng dụng phải **tự có logic**: biết mình chạy ở AZ nào rồi truy vấn đúng zonal DNS name.

**➕ Bổ sung**
- Dạng tên: `us-east-1a.my-nlb-....elb.us-east-1.amazonaws.com`.

**Hiểu sâu hơn:** Truyền dữ liệu giữa các AZ trong cùng Region bị tính phí và thêm vài ms. Với dịch vụ nội bộ có lưu lượng lớn, giữ traffic "cùng AZ" giúp giảm cả hai. Ngoài ra có tính năng **cross-zone load balancing** của NLB (mặc định tắt, bật có phí truyền dữ liệu giữa AZ): khi tắt, node ở AZ nào chỉ gửi tới target cùng AZ.

**Ví dụ:** Client trên EC2 tự đọc AZ của mình rồi chọn tên:
```bash
AZ=$(curl -s http://169.254.169.254/latest/meta-data/placement/availability-zone)
curl http://$AZ.my-nlb-123.elb.us-east-1.amazonaws.com/
```

**Tình huống thi:** Hệ thống nội bộ gọi NLB hàng tỉ request/tháng, hóa đơn data transfer giữa AZ cao. Đáp án: dùng zonal DNS name để client gọi node cùng AZ (và cân nhắc tắt cross-zone). Sai: đưa tất cả vào 1 AZ (mất tính sẵn sàng cao).

**Bẫy:** Zonal DNS đánh đổi tính sẵn sàng: nếu target trong AZ đó hết khỏe và cross-zone tắt, request tới node đó lỗi. Cần logic failover trong ứng dụng.

---

### Slide 300 · Gateway Load Balancer
![Slide 300](images/slide-0300.png)

**🎙️ Theo bài giảng**
- Dùng để **triển khai, scale và quản lý một đội virtual appliance của bên thứ ba** trên AWS.
- Use case: **firewall**, **IDS/IPS** (phát hiện và ngăn chặn xâm nhập), **deep packet inspection**, **chỉnh sửa payload**.
- Hoạt động ở **layer 3** (network layer), xử lý trực tiếp **IP packet**.
- Gộp hai chức năng: **transparent network gateway** (một điểm vào/ra duy nhất cho mọi traffic) và **load balancer** (chia traffic cho các appliance phía sau).
- Giao thức **GENEVE**, cổng **6081**.
- Sơ đồ: người dùng muốn tới ứng dụng đích nhưng bạn muốn quét mọi traffic bằng appliance bảo mật bên thứ ba. Bạn triển khai GWLB và **sửa route table** để mọi traffic đi qua GWLB. Target group của GWLB là các appliance; chúng phân tích, nếu traffic tốt thì gửi lại GWLB để chuyển tiếp tới ứng dụng.

**➕ Bổ sung**
- Truy cập qua **GWLB endpoint**.
- **Mẹo thi:** kiểm tra mọi traffic bằng firewall hãng thứ ba, scale được → GWLB (không phải NLB/ALB).

**Hiểu sâu hơn:** GWLB bọc packet gốc trong GENEVE (cổng 6081) gửi tới appliance, appliance kiểm tra rồi trả lại, GWLB đưa packet đi tiếp. Giữ nguyên IP nguồn/đích, nên appliance "trong suốt" với ứng dụng. Phía ứng dụng, VPC route table trỏ tới **GWLB endpoint** (kiểu `GatewayLoadBalancer`) để chèn appliance vào đường đi. Appliance có thể ở VPC riêng (inspection VPC) dùng chung cho nhiều VPC.

**Ví dụ:**
```text
Internet -> IGW -> [route: 0.0.0.0/0 -> GWLB endpoint] -> GWLB -> Firewall fleet
                                                          <- (packet đã duyệt)
         -> App subnet / EC2
```

**Tình huống thi:** Bắt buộc quét mọi traffic vào/ra bằng IDS/IPS của hãng thứ ba, tự scale, sẵn sàng cao. Đáp án: GWLB + fleet appliance trong ASG. Sai: NLB (không hiểu GENEVE/không trong suốt), Security group/NACL (không có deep packet inspection), WAF (chỉ HTTP trên ALB/CloudFront...).

**Bẫy:** GWLB là L3 + GENEVE; ALB/NLB không làm việc này. GWLB phục vụ bảo mật; không chọn nó cho web routing.

---

### Slide 301 · Gateway Load Balancer – Target Groups
![Slide 301](images/slide-0301.png)

**🎙️ Theo bài giảng**
- Target group của GWLB: **EC2 instance** hoặc **IP address** (phải là **IP private**).

**➕ Bổ sung**
- Appliance nhận packet qua GENEVE.

**Hiểu sâu hơn:** Target group của GWLB dùng giao thức `GENEVE` (cổng 6081). Health check thường là TCP/HTTP tới một cổng của appliance. GWLB dùng flow hash 5-tuple để các packet của cùng một luồng luôn tới cùng appliance (stateful inspection hoạt động đúng).

**Ví dụ:**
```bash
aws elbv2 create-target-group --name fw-fleet --protocol GENEVE --port 6081 \
  --vpc-id vpc-0insp --target-type instance \
  --health-check-protocol TCP --health-check-port 80
```

**Tình huống thi:** Đăng ký firewall bằng IP private trong VPC khác/ on-prem vào GWLB. Đáp án: target type IP (phải IP private). Sai: dùng IP public.

**Bẫy:** Target type chỉ `instance` hoặc `ip` (private), không có Lambda hay ALB như ALB/NLB.

---

## Bài 70 – Elastic Load Balancers - Part 2

### Slide 302 · Cross-Zone Load Balancing
![Slide 302](images/slide-0302.png)

**🎙️ Theo bài giảng**
- Ví dụ cố tình mất cân bằng: 2 AZ; AZ 1 có LB node và **2 EC2**, AZ 2 có LB node và **8 EC2**. Các LB node thuộc cùng một LB chung; client gửi 50% traffic cho node thứ nhất, 50% cho node thứ hai.
- **Có cross-zone:** mỗi LB node chia **đều cho tất cả instance đã đăng ký ở mọi AZ**. Với 10 instance, mỗi instance nhận **10%** traffic, bất kể AZ.
- **Không cross-zone:** request chỉ chia cho instance trong AZ của node đó. Mỗi EC2 ở AZ 1 nhận **25%** tổng traffic (50% chia cho 2); AZ 2 chia 50% cho 8 instance.
- Không bật thì traffic bị giữ trong từng AZ, nhưng nếu số instance mỗi AZ lệch nhau thì có instance nhận nhiều hơn hẳn.
- Không có đúng sai tuyệt đối, tuỳ use case.

**➕ Bổ sung**
- Tính cụ thể: AZ 2 mỗi instance nhận 50% / 8 = 6,25%.

**Hiểu sâu hơn**
- DNS của LB trả về IP của các LB node, mỗi AZ một node. Client (hoặc resolver) chọn node nên traffic vào các node gần như đều nhau, **không phụ thuộc số instance** phía sau.
- Không cross-zone: mỗi node chỉ nhìn thấy target cùng AZ. AZ ít instance bị quá tải, AZ nhiều instance thì rảnh.
- Cross-zone bật: mỗi node nhìn thấy mọi target, nên tải chia theo số instance. Đổi lại có thêm traffic đi giữa các AZ.

**Ví dụ**
- 2 AZ: AZ-a có 2 instance, AZ-c có 8 instance, mỗi node nhận 50%.

| | AZ-a (mỗi instance) | AZ-c (mỗi instance) |
|---|---|---|
| Tắt cross-zone | 25% | 6,25% |
| Bật cross-zone | 10% | 10% |

- Instance ở AZ-a nhận gấp 4 lần tải so với AZ-c khi tắt. CPU AZ-a cao, Auto Scaling có thể scale thừa.

**Tình huống thi**
- NLB phía trước một ASG; một AZ thường xuyên có CPU 90% còn AZ khác chỉ 20%, số instance mỗi AZ lệch nhau. Cách xử lý đơn giản nhất?
- Đáp án: **bật cross-zone load balancing** trên NLB (hoặc cân lại số instance mỗi AZ). Đổi sang ALB cũng được vì ALB luôn bật. Thêm instance vào AZ nóng chỉ che lỗi chứ không sửa nguyên nhân, và sticky session làm tình hình xấu hơn.

**Bẫy thường gặp**
- Cross-zone chỉ cân tải giữa các target, **không** thay thế việc phân bổ instance đều giữa các AZ để chịu lỗi AZ.

---

### Slide 303 · Cross-Zone Load Balancing (theo loại LB)
![Slide 303](images/slide-0303.png)

**🎙️ Theo bài giảng**
- **CLB:** tắt mặc định, nếu bật **không tính phí** inter-AZ.
- **ALB:** **luôn bật**, không tắt được, không tính phí inter-AZ.
- **NLB:** tắt mặc định, bật thì **phải trả phí** inter-AZ.
- **GWLB:** tắt mặc định, bật thì **phải trả phí** inter-AZ.

**➕ Bổ sung**
- Chính xác hơn: ALB bật luôn ở mức LB, nhưng có thể tắt ở mức target group.
- **Mẹo thi:** NLB/GWLB có số instance lệch giữa AZ → bật cross-zone (chấp nhận phí liên AZ). Muốn giảm phí → tắt và dùng zonal DNS.

**Hiểu sâu hơn**
- Phí inter-AZ của EC2 là khoản tiền truyền dữ liệu giữa các AZ (cùng Region). Với ALB, AWS không tính khoản này cho traffic cross-zone của LB, nên bật mặc định cũng không tốn thêm.
- NLB và GWLB thường xử lý lượng traffic rất lớn (TCP/UDP, appliance), nên bật cross-zone có thể tạo hóa đơn data transfer đáng kể. Đó là lý do mặc định là tắt.

**Ví dụ**
- NLB nhận 10 TB/tháng, nếu bật cross-zone thì khoảng một nửa traffic có thể băng qua AZ khác và bị tính phí. Nếu số instance mỗi AZ đã bằng nhau, tắt cross-zone cho cùng kết quả cân bằng mà không tốn phí.
- Bật bằng CLI cho NLB:
```bash
aws elbv2 modify-load-balancer-attributes \
  --load-balancer-arn <nlb-arn> \
  --attributes Key=load_balancing.cross_zone.enabled,Value=true
```

**Tình huống thi**
- Công ty dùng NLB, yêu cầu tải đều giữa các instance dù lệch số lượng giữa AZ, và vẫn muốn hạn chế chi phí tối đa. Chọn gì?
- Đáp án: giữ **số instance bằng nhau mỗi AZ** và tắt cross-zone. Nếu không thể cân số lượng thì bật cross-zone, chấp nhận phí. Đừng chọn "ALB vì miễn phí" khi workload là TCP/UDP cần NLB.

**So sánh**

| LB | Mặc định | Tắt được | Phí inter-AZ khi cross-zone |
|---|---|---|---|
| ALB | Bật | Ở mức target group | Không |
| CLB | Tắt | Có | Không |
| NLB | Tắt | Có | Có |
| GWLB | Tắt | Có | Có |

---

### Slide 304 · Sticky Sessions (Session Affinity)
![Slide 304](images/slide-0304.png)

**🎙️ Theo bài giảng**
- **Stickiness**: một client gửi hai request liên tiếp tới load balancer sẽ được **cùng một instance backend** phục vụ. Khác với hành vi thường là rải request ra mọi instance.
- Ví dụ: ALB, 2 EC2, 3 client. Client 1 vào EC2 thứ nhất thì mọi request sau cũng vào đó; client 2 vào EC2 thứ hai thì ở lại đó; client 3 tương tự.
- Bật được trên **CLB** và **ALB**.
- Cơ chế: **cookie** gửi kèm request từ client tới LB, có **thời hạn hết hạn**. Hết hạn thì client có thể bị chuyển sang EC2 khác.
- Mục đích: người dùng luôn ở cùng một backend để **không mất session data** (ví dụ thông tin đăng nhập).
- Nhược điểm: có thể làm **mất cân bằng tải** giữa các backend nếu có user rất "dính".

**➕ Bổ sung**
- Tốt hơn là làm instance **stateless**: lưu session ở ElastiCache hoặc DynamoDB.
- NLB dùng flow hash nên một kết nối TCP luôn tới cùng một target.

**Hiểu sâu hơn**
- Với ALB, stickiness dùng cookie do LB tạo (`AWSALB`, duration-based) hoặc cookie do ứng dụng tạo (application-based). LB đọc cookie và gửi request tới đúng target cũ.
- Nếu target đó unhealthy hoặc bị gỡ khỏi target group, LB chọn target khác và cấp cookie mới. Session cũ vẫn mất.
- Stickiness bật ở mức **target group**.

**Ví dụ**
- Web bán hàng lưu giỏ hàng trong RAM của EC2. Bật sticky 1 giờ thì user thấy giỏ hàng ổn định. Khi EC2 đó bị terminate vì scale-in, giỏ hàng biến mất.
- Cách tốt hơn:
```
Client -> ALB -> EC2 (stateless) -> ElastiCache / DynamoDB (session)
```
- Bật bằng CLI:
```bash
aws elbv2 modify-target-group-attributes --target-group-arn <arn> \
  --attributes Key=stickiness.enabled,Value=true \
               Key=stickiness.type,Value=lb_cookie \
               Key=stickiness.lb_cookie.duration_seconds,Value=3600
```

**Tình huống thi**
- Ứng dụng cũ lưu session trong bộ nhớ instance, khi scale-in người dùng bị đăng xuất. Cần sửa với thay đổi ít nhất và vẫn chịu được mất instance. Đáp án: lưu session vào **ElastiCache/DynamoDB** (stateless). Chỉ bật sticky thì không giải quyết việc instance bị xoá.

**So sánh**

| | Sticky session | Session ngoài (ElastiCache) |
|---|---|---|
| Chịu mất instance | Không | Có |
| Cân tải | Dễ lệch | Đều |
| Công sức | Thấp | Cần sửa code |

---

### Slide 305 · Request Routing Algorithms – Least Outstanding Requests
![Slide 305](images/slide-0305.png)

**🎙️ Theo bài giảng**
- Thầy không giảng riêng slide này; nội dung theo slide: request kế tiếp đi tới instance có **ít request đang chờ/chưa xong nhất**.
- Dùng với **ALB** và **CLB** (listener HTTP/HTTPS).

**➕ Bổ sung**
- Hợp khi thời gian xử lý mỗi request chênh lệch nhiều.

**Hiểu sâu hơn**
- LB theo dõi số request đã gửi mà chưa nhận response cho từng target, rồi gửi request mới tới target có số này nhỏ nhất. Target nhanh xong sớm sẽ nhận thêm nhiều request, target đang bận bị bỏ qua.
- Giống quầy thu ngân: bạn chọn hàng có ít người đang chờ, không phải xếp lần lượt.

**Ví dụ**
- Một API có endpoint `/report` mất 8 giây và `/ping` mất 20 ms. Round robin có thể dồn vài `/report` vào cùng một instance. Least outstanding requests tự tránh instance đang kẹt.
- Bật ở target group:
```bash
aws elbv2 modify-target-group-attributes --target-group-arn <arn> \
  --attributes Key=load_balancing.algorithm.type,Value=least_outstanding_requests
```

**Tình huống thi**
- Các request có thời gian xử lý rất khác nhau, một số instance quá tải trong khi số khác rảnh dù dùng ALB. Đáp án: đổi thuật toán sang **least outstanding requests**. Bật cross-zone không giúp vì ALB đã bật sẵn, và sticky session làm lệch thêm.

---

### Slide 306 · Request Routing Algorithms – Round Robin
![Slide 306](images/slide-0306.png)

**🎙️ Theo bài giảng**
- Thầy không giảng riêng slide này; nội dung theo slide: chọn target **lần lượt đều nhau** trong target group.
- Dùng với **ALB** và **CLB** (TCP).

**➕ Bổ sung**
- Ở ALB, round robin là thuật toán mặc định; có thể chuyển sang least outstanding requests trong target group.

**Hiểu sâu hơn**
- Round robin không quan tâm target đang bận hay rảnh, chỉ xoay vòng: request 1 → A, 2 → B, 3 → C, 4 → A...
- Công bằng về số request, nhưng không công bằng về tải thật nếu request nặng nhẹ khác nhau.

**Ví dụ**
```
Req1 -> EC2-A
Req2 -> EC2-B
Req3 -> EC2-C
Req4 -> EC2-A
```
- Hợp khi mọi request tốn tài nguyên tương đương (trang web tĩnh, API đơn giản) và các instance cùng cỡ.

**Tình huống thi**
- Câu hỏi thường cho dấu hiệu "request xử lý lâu/không đều" để dẫn tới least outstanding requests. Nếu đề không nói gì thêm về độ lệch, round robin mặc định là đủ. Với các target có cấu hình khác nhau, LB không tự đánh trọng số theo cỡ instance (ALB hỗ trợ weighted target groups ở mức target group, không phải từng instance), nên đó là điểm cần chú ý.

---

### Slide 307 · Request Routing Algorithms – Flow Hash
![Slide 307](images/slide-0307.png)

**🎙️ Theo bài giảng**
- Thầy không giảng riêng slide này; nội dung theo slide: chọn target theo hash của **protocol, IP nguồn/đích, port nguồn/đích và TCP sequence number**.
- Mỗi kết nối TCP/UDP đi tới **một target duy nhất** trong suốt vòng đời kết nối.
- Dùng với **NLB**.

**➕ Bổ sung**
| Thuật toán | LB |
|---|---|
| Round robin | ALB, CLB (TCP) |
| Least outstanding requests | ALB, CLB (HTTP/HTTPS) |
| Flow hash | NLB |

**Hiểu sâu hơn**
- NLB làm việc ở tầng 4 nên không nhìn nội dung HTTP. Nó băm thông tin của kết nối (5-tuple: protocol, IP và port nguồn/đích) để chọn target.
- Cùng một kết nối luôn cho cùng hash, nên đi tới cùng một target. Kết nối mới (port nguồn khác) có thể sang target khác.
- Đây là lý do NLB có "sticky" tự nhiên trong một kết nối, nhưng không đảm bảo cùng client luôn cùng target giữa các kết nối (trừ khi bật stickiness theo source IP trên target group).

**Ví dụ**
- Game server dùng UDP: mỗi phiên (client IP + port) bị gắn vào một server trong suốt phiên, nên trạng thái trận đấu giữ trên server đó.

**Tình huống thi**
- Cần cân tải TCP/UDP với độ trễ cực thấp, IP tĩnh mỗi AZ. Đáp án: **NLB**. ALB chỉ HTTP/HTTPS/gRPC và không có Elastic IP tĩnh.

**Bẫy thường gặp**
- Đừng nhầm "sticky session bằng cookie" (ALB/CLB, tầng 7) với flow hash (NLB, tầng 4, không có cookie).

---

## Bài 71 – API Gateway: HTTP API vs REST API

### Slide 308 · API Gateway – Overview
![Slide 308](images/slide-0308.png)

**🎙️ Theo bài giảng**
- (Lời giảng cho slide này nằm ở đầu bài "API Gateway" kế tiếp.) API Gateway đưa **REST API** ra cho client, thường proxy tới **Lambda**, nhưng không chỉ Lambda; Lambda có thể làm CRUD trên bảng DynamoDB (kiến trúc serverless kinh điển).
- Giúp đưa **Lambda, HTTP endpoint và dịch vụ AWS** ra thành API.
- Tính năng cho API quy mô lớn: **API versioning** (phát hành nhiều phiên bản để client chuyển dần), **authorization**, **traffic management** (API key, usage plan, throttle), scale rất lớn, serverless (không quản lý server), **biến đổi request/response** (xử lý vấn đề tương thích), xuất/nhập **OpenAPI spec** (client tự sinh thư viện từ spec), **CORS**.
- **Giới hạn quan trọng:**
  - **Timeout 29 giây**: nếu proxy tới Lambda (timeout tối đa 15 phút) mà hàm chạy 3 phút thì API Gateway đã timeout trước.
  - **Payload tối đa 10 MB** mỗi request: upload file lớn qua API Gateway có thể không phù hợp.
- Hai giới hạn này cần cân nhắc khi thiết kế kiến trúc.

**➕ Bổ sung**
- **Mẹo thi:** job quá 29 giây thì không để client chờ đồng bộ: trả về ngay rồi xử lý bất đồng bộ (SQS/Step Functions), client hỏi lại kết quả sau, hoặc dùng WebSocket.

**Hiểu sâu hơn**
- API Gateway là "cửa trước" được quản lý hoàn toàn: nhận request, kiểm tra xác thực, throttle, biến đổi rồi chuyển tới backend. Bạn không phải chạy server hay tự scale.
- Vì nó là lớp trung gian, mọi giới hạn của nó (29 giây, 10 MB) áp lên cả backend, dù backend (Lambda 15 phút) có thể làm nhiều hơn.

**Ví dụ**
```
Mobile app -> API Gateway -> Lambda -> DynamoDB
```
- Một app tạo báo cáo mất 5 phút. Thiết kế đúng:
```
POST /reports -> API Gateway -> Lambda -> SQS (trả 202 + jobId ngay)
GET /reports/{jobId} -> kiểm tra trạng thái trong DynamoDB
```

**Tình huống thi**
- Lambda xử lý ảnh mất 2 phút, client gọi qua API Gateway luôn nhận 504. Đáp án: chuyển sang mô hình bất đồng bộ (API Gateway trả 202, Lambda/SQS/Step Functions xử lý nền, client poll hoặc nhận thông báo). Tăng timeout Lambda lên 15 phút không giúp vì API Gateway vẫn cắt ở 29 giây.

**Bẫy thường gặp**
| Giới hạn | Giá trị | Hệ quả |
|---|---|---|
| Timeout tích hợp | 29 giây | Backend chậm trả 504 |
| Payload | 10 MB | Upload lớn dùng pre-signed URL |

---

### Slide 309 · API Gateway – HTTP API vs REST API
![Slide 309](images/slide-0309.png)

**🎙️ Theo bài giảng**
- Từ đầu khoá chỉ dùng **REST API**; còn hai loại khác là **HTTP API** và **WebSocket**. Thầy chỉ mô tả sơ lược, cho rằng HTTP API chưa chắc ra thi, WebSocket thì có thể.
- **HTTP API:** độ trễ thấp, chi phí thấp; có **Lambda proxy, HTTP proxy, private integration**. Toàn là proxy nên **không có data mapping**.
- Chỉ hỗ trợ ít kiểu authorization: **OIDC và OAuth 2.0**; có sẵn **CORS**; **không có usage plan và API key**.
- Thầy nhận xét: rất rẻ, ra đời sau, đặt tên "dở", đơn giản hơn.
- **REST API:** có đầy đủ tính năng đã học, trừ OpenID Connect / OAuth 2.0 gốc.
- Cần nhớ cho kỳ thi: **HTTP API rẻ hơn nhiều so với REST API**, và có khác biệt về hỗ trợ, ví dụ **REST API hỗ trợ resource policy, HTTP API thì không**.
- Có đường link tới bảng so sánh chi tiết của AWS.

**➕ Bổ sung**
| Authorizer (theo slide) | HTTP API | REST API |
|---|---|---|
| AWS Lambda | Có | Có |
| IAM | Có | Có |
| Resource Policies | Không | Có |
| Amazon Cognito | Có (qua JWT) | Có |
| OIDC / OAuth 2.0 / JWT gốc | Có | Không |

- **Mẹo thi:** cần usage plan/API key, cache, WAF, resource policy → **REST API**. Chỉ cần proxy đơn giản, rẻ, JWT → **HTTP API**.

**Hiểu sâu hơn**
- HTTP API là bản "nhẹ": bỏ bớt tính năng để giảm độ trễ và giá. REST API là bản đầy đủ: API key, usage plan, request/response mapping (VTL), cache, tích hợp WAF, resource policy, endpoint private.
- WebSocket API dành cho giao tiếp hai chiều (chat, dashboard realtime): server có thể chủ động đẩy dữ liệu tới client qua kết nối giữ mở.

**Ví dụ**
- Startup làm backend cho app mobile: Lambda + xác thực JWT từ Cognito/Auth0, không cần usage plan → **HTTP API** rẻ hơn.
- Công ty bán API cho đối tác, tính phí theo gói, giới hạn 1000 request/ngày mỗi khách → **REST API** (API key + usage plan).

**Tình huống thi**
- Cần giảm chi phí API Gateway cho API chỉ proxy tới Lambda và dùng JWT. Đáp án: **HTTP API**. Nếu đề thêm "cần giới hạn quota theo khách hàng" hoặc "cần WAF/cache" thì phải giữ **REST API**.

**So sánh**

| Tính năng | HTTP API | REST API |
|---|---|---|
| Giá | Thấp hơn | Cao hơn |
| API key / usage plan | Không | Có |
| Data mapping | Không | Có |
| Cache | Không | Có |
| Resource policy | Không | Có |
| Private endpoint | Qua private integration tới VPC | Có |

---

## Bài 72 – API Gateway

### Slide 310 · API Gateway – Deployment Stages
![Slide 310](images/slide-0310.png)

**🎙️ Theo bài giảng**
- Thay đổi API được **deploy vào các stage**, số lượng tuỳ ý, đặt tên tuỳ ý (dev, test, prod...).
- Stage có thể **rollback** vì lịch sử deployment được lưu: deploy sai thì quay về bản trước.
- Một stage có thể trỏ tới **alias** của Lambda (PROD alias, TEST alias), alias lại trỏ tới V1, V2 (nhắc lại bài trước).
- Slide có **canary**: gửi một phần nhỏ traffic (ví dụ 5%) tới phiên bản mới, 95% còn lại ở bản cũ.

**➕ Bổ sung**
- Thường gắn mỗi stage với một alias Lambda qua **stage variable**.

**Hiểu sâu hơn**
- Sửa API trong console chưa ảnh hưởng người dùng. Chỉ khi bạn **deploy** vào một stage thì thay đổi mới có hiệu lực. Mỗi stage có URL riêng: `https://{id}.execute-api.{region}.amazonaws.com/{stage}`.
- **Stage variable** giống biến môi trường: một API definition, nhiều stage, mỗi stage trỏ backend khác nhau.
- **Canary release**: stage prod nhận bản mới cho một phần nhỏ traffic, theo dõi lỗi rồi promote hoặc huỷ.

**Ví dụ**
- Tích hợp Lambda dùng biến: `arn:aws:lambda:us-east-1:123456789012:function:orders:${stageVariables.lambdaAlias}`. Stage `dev` đặt `lambdaAlias=DEV`, stage `prod` đặt `lambdaAlias=PROD`.
- Deploy canary 5%:
```bash
aws apigateway create-deployment --rest-api-id abc123 --stage-name prod \
  --canary-settings percentTraffic=5
```

**Tình huống thi**
- Muốn phát hành phiên bản API mới cho 10% người dùng trước rồi tăng dần, rollback nhanh. Đáp án: **canary deployment** trên stage (hoặc Lambda alias weighted). Tạo API mới và đổi DNS thủ công thì chậm và dễ lỗi.

---

### Slide 311 · API Gateway – Integrations
![Slide 311](images/slide-0311.png)

**🎙️ Theo bài giảng**
- **HTTP:** backend có HTTP endpoint (API nội bộ on-premises, ALB). Đặt API Gateway phía trước để thêm **rate limiting, caching, xác thực người dùng, API key**.
- **Lambda function:** cách rất quen thuộc, API Gateway gọi Lambda, tạo REST API chạy serverless dễ dàng.
- **AWS service:** có thể đưa **bất kỳ API của dịch vụ AWS** ra qua API Gateway. Ví dụ bắt đầu một workflow **Step Functions**, đẩy message vào **SQS**. Thầy nhấn mạnh phần này hay gặp ở thi DevOps và vẫn xuất hiện ở Solutions Architect Professional.
- Lợi ích: xác thực, công khai ra ngoài, kiểm soát tốc độ.

**➕ Bổ sung**
| Kiểu | Dùng để |
|---|---|
| HTTP | API on-premises, ALB |
| Lambda | REST API serverless |
| AWS Service | Step Functions, SQS... |

**Hiểu sâu hơn**
- Với **AWS Service integration**, API Gateway tự gọi API của dịch vụ khác, không cần Lambda ở giữa. Bạn dùng **mapping template** để chuyển request của client thành request đúng định dạng của dịch vụ đó, và một IAM role cho API Gateway để có quyền gọi.
- Bỏ Lambda nghĩa là ít thành phần phải vận hành, rẻ hơn, độ trễ thấp hơn.

**Ví dụ**
- Cho client gửi order vào hàng đợi mà không cần code:
```
Client -> API Gateway (POST /orders) -> SQS SendMessage -> Worker (Lambda/EC2)
```
- Role của API Gateway cần quyền `sqs:SendMessage` tới queue đó.

**Tình huống thi**
- Cần đưa một API công khai có xác thực, ghi message vào SQS, ít vận hành nhất. Đáp án: API Gateway với **AWS service integration** tới SQS. Thêm Lambda chỉ để chuyển tiếp là thừa.

**Bẫy thường gặp**
- Quên IAM role cho API Gateway thì gọi dịch vụ AWS sẽ lỗi 5xx/403. Role này khác với quyền của người gọi API.

---

### Slide 312 · Solution Architecture Discussion: API Gateway in front of S3
![Slide 312](images/slide-0312.png)

**🎙️ Theo bài giảng**
- Bài toán: client upload file vào **S3 bucket private** thông qua API Gateway.
- **Cách 1:** API Gateway làm **proxy** tới dịch vụ S3 (API `PutObject`). Chạy được, nhưng bị giới hạn **payload 10 MB**; file lớn sẽ gặp vấn đề. Không hoàn hảo nhưng khả thi.
- **Cách 2 (tốt hơn):** client gọi API Gateway ("tôi muốn upload") → API Gateway gọi **Lambda** → Lambda tạo **pre-signed URL** của S3 → URL (rất nhẹ) được trả về qua API Gateway cho client → client **upload thẳng lên S3** bằng pre-signed URL.
- Ưu điểm: thêm một Lambda nhưng scale tốt hơn, mỗi thành phần làm đúng việc của nó, upload được file cỡ MB, GB, TB.
- Cả hai kiến trúc đều chạy được, tuỳ giới hạn bạn chấp nhận; đây là kiểu câu hỏi hay gặp trong kỳ thi.

**➕ Bổ sung**
```python
url = s3.generate_presigned_url(
    "put_object",
    Params={"Bucket": "my-bucket", "Key": key},
    ExpiresIn=300,
)
```

- **Mẹo thi:** upload file lớn từ client → pre-signed URL (hoặc S3 Transfer Acceleration/multipart). Đừng để file đi qua API Gateway/Lambda.

**Hiểu sâu hơn**
- Pre-signed URL là URL S3 có chữ ký của người tạo và thời hạn. Ai cầm URL đều làm được đúng thao tác đã ký (ví dụ `PUT` một key) cho tới khi hết hạn, mà bucket vẫn private.
- Quyền của URL bằng quyền của IAM role tạo ra nó. Role của Lambda phải có `s3:PutObject` trên bucket.

**Ví dụ**
```
1. Client -> API Gateway -> Lambda: "tôi muốn upload ảnh.jpg"
2. Lambda -> trả pre-signed URL (hết hạn sau 5 phút)
3. Client -> PUT thẳng tới S3 bằng URL đó
```

**Tình huống thi**
- Người dùng upload video 2 GB qua API Gateway bị lỗi. Cách sửa tốt nhất? Đáp án: Lambda tạo **pre-signed URL**, client upload trực tiếp S3 (multipart cho file lớn). Tăng limit API Gateway không làm được vì 10 MB là giới hạn cứng. Chuyển sang Lambda function URL cũng không giúp vì Lambda payload cũng bị giới hạn (6 MB đồng bộ).

**So sánh**

| | Proxy S3 qua API GW | Pre-signed URL |
|---|---|---|
| Giới hạn file | 10 MB | Rất lớn (5 TB/object) |
| Số thành phần | Ít | Thêm Lambda |
| Tải qua API GW | Có | Chỉ URL nhỏ |

---

### Slide 313 · API Gateway - Endpoint Types
![Slide 313](images/slide-0313.png)

**🎙️ Theo bài giảng**
- **Edge-Optimized** (mặc định): request đi qua các **CloudFront edge location**, giảm latency, hợp client toàn cầu. API Gateway vẫn chỉ nằm ở **một Region**.
- **Regional:** client đều ở cùng Region (nếu không thì không hợp lý). Có thể **tự kết hợp CloudFront** nếu muốn kiểm soát nhiều hơn về chiến lược cache và distribution.
- **Private:** chỉ triển khai trong **VPC**, truy cập qua **ENI** (interface VPC endpoint), dùng **resource policy** để định nghĩa quyền truy cập.
- Nhớ: ba cách triển khai.

**➕ Bổ sung**
- **Mẹo thi:** API nội bộ, không ra Internet → Private + interface endpoint + resource policy.

**Hiểu sâu hơn**
- **Edge-optimized**: API Gateway tự đặt một CloudFront distribution (do AWS quản lý, bạn không thấy trong account) ở phía trước. Request vào edge gần nhất rồi đi trên mạng AWS tới Region. Tốt cho người dùng phân tán toàn cầu.
- **Regional**: không có CloudFront đi kèm. Client cùng Region (ví dụ service khác trong Region) có độ trễ thấp nhất. Muốn tự cấu hình CloudFront (WAF, cache policy riêng) thì đặt CloudFront trước endpoint Regional.
- **Private**: chỉ gọi được từ VPC qua interface VPC endpoint (`execute-api`), resource policy phải cho phép endpoint đó.

**Ví dụ**
```
Client trên Internet -> API Gateway (Edge) -> Lambda
Microservice trong VPC -> VPC endpoint -> API Gateway (Private) -> Lambda
```
- Resource policy cho API private:
```json
{"Effect":"Allow","Principal":"*","Action":"execute-api:Invoke",
 "Resource":"execute-api:/*",
 "Condition":{"StringEquals":{"aws:SourceVpce":"vpce-0abc123"}}}
```

**Tình huống thi**
- Người dùng ở nhiều châu lục, muốn giảm độ trễ với ít công sức nhất. Đáp án: **Edge-optimized**. Nếu đề cần dùng ACM cert ở us-east-1 hay kiểm soát CloudFront, chọn Regional + CloudFront. Nếu chỉ truy cập trong VPC, chọn Private.

---

### Slide 314 · Caching API responses
![Slide 314](images/slide-0314.png)

**🎙️ Theo bài giảng**
- Mục đích: **giảm số lần gọi backend**.
- Luồng: client gọi API Gateway → kiểm tra **gateway cache**; có thì trả luôn; **cache miss** thì gọi backend rồi lưu kết quả vào cache.
- **TTL mặc định 300 giây** (5 phút); đặt **0** để không cache, tối đa **1 giờ** (3600 giây).
- Cache định nghĩa **theo stage**; có thể **ghi đè cài đặt cache theo từng method** (ví dụ GET URL này cache, PUT URL kia thì không).
- Client có thể **invalidate cache** bằng header `Cache-Control: max-age=0` (cần quyền IAM phù hợp), tức là bỏ qua cache.
- Có thể **flush toàn bộ cache** ngay để nạp lại.
- Cache có thể **mã hoá**; dung lượng từ **0.5 GB đến 237 GB**.

**➕ Bổ sung**
- Cache được tính phí theo dung lượng cấp phát, tính theo giờ.

**Hiểu sâu hơn**
- Cache nằm trong API Gateway, trước backend. Cache hit thì backend (Lambda, DB) không bị gọi, giảm độ trễ và chi phí backend.
- Key cache mặc định dựa trên đường dẫn; bạn có thể thêm query string, header làm phần của cache key để mỗi biến thể được cache riêng.
- Cache chỉ có ở **REST API**, không có ở HTTP API.

**Ví dụ**
- `GET /products` trả danh mục sản phẩm đổi vài lần mỗi ngày. Bật cache TTL 300 giây cho method này, còn `POST /orders` tắt cache. Lượng gọi Lambda và DynamoDB giảm mạnh khi traffic đọc cao.
- Tạo cache cho stage:
```bash
aws apigateway update-stage --rest-api-id abc123 --stage-name prod \
  --patch-operations op=replace,path=/cacheClusterEnabled,value=true \
                     op=replace,path=/cacheClusterSize,value=0.5
```

**Tình huống thi**
- API đọc dữ liệu ít thay đổi gây tải lớn lên DynamoDB. Giải pháp ít sửa code nhất? Đáp án: bật **API Gateway cache** (hoặc DAX nếu gọi DynamoDB trực tiếp từ code, CloudFront nếu muốn cache ở edge). Chọn dựa vào chỗ nào đang chịu tải.

**Bẫy thường gặp**
- Dữ liệu riêng từng người dùng (có header Authorization) mà không đưa vào cache key sẽ trả nhầm dữ liệu giữa người dùng.

---

### Slide 315 · API Gateway - Errors
![Slide 315](images/slide-0315.png)

**🎙️ Theo bài giảng**
- **4xx = lỗi client:**
  - **400:** Bad Request.
  - **403:** Access Denied, hoặc **WAF** lọc request.
  - **429:** vượt quota hoặc bị **throttle** từ API Gateway.
- **5xx = lỗi phía server:**
  - **502:** Bad Gateway Exception, thường do **Lambda trả về output sai**, thi thoảng do gọi sai thứ tự khi tải nặng.
  - **503:** Service Unavailable Exception, backend không phản hồi được.
  - **504:** Integration Failure, ví dụ **endpoint request timeout** vì API Gateway timeout tối đa **29 giây**.

**➕ Bổ sung**
- **Mẹo thi:** 502 với Lambda proxy → kiểm tra định dạng response (`statusCode`, `body`). 504 → backend chậm hơn 29 giây.

**Hiểu sâu hơn**
- Đọc mã lỗi để biết lỗi nằm ở đâu: 4xx do client hoặc cấu hình truy cập; 5xx do API Gateway hoặc backend.
- Với Lambda proxy integration, Lambda phải trả đúng cấu trúc JSON, nếu không API Gateway báo 502 dù hàm chạy thành công.

**Ví dụ**
- Lambda trả về chuỗi thường `"hello"` → 502. Phải trả:
```python
return {"statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": "{\"msg\":\"hello\"}"}
```
- Một đợt flash sale làm nhiều client nhận 429: vượt throttle của API Gateway (mặc định theo account/Region). Cách xử lý: tăng limit qua Support, dùng usage plan, hoặc đệm bằng SQS.

**Tình huống thi**
- Client báo 504 từ API Gateway còn Lambda log chạy xong sau 40 giây. Nguyên nhân: vượt 29 giây timeout tích hợp. Đáp án: làm bất đồng bộ, không phải tăng timeout Lambda.

**So sánh**

| Mã | Nguyên nhân hay gặp |
|---|---|
| 403 | Authorizer từ chối, resource policy, WAF chặn |
| 429 | Throttle / vượt quota usage plan |
| 502 | Response Lambda sai định dạng |
| 503 | Backend không khả dụng |
| 504 | Timeout tích hợp (29 giây) |

---

### Slide 316 · API Gateway – Security
![Slide 316](images/slide-0316.png)

**🎙️ Theo bài giảng**
- Nạp **chứng chỉ SSL** lên API Gateway, dùng **Route 53** để tạo CNAME.
- **Resource policy** (giống S3 bucket policy): kiểm soát ai được truy cập API: account nào, IP nào, CIDR block nào, VPC hoặc VPC endpoint nào.
- **IAM execution role** của API Gateway ở mức API, ví dụ khi cần gọi Lambda thì phải định nghĩa role.
- **CORS** (cross-origin resource sharing): bảo mật dựa trên trình duyệt, kiểm soát domain nào được gọi API (với client cư xử đúng chuẩn).

**➕ Bổ sung**
- Lỗi CORS chỉ xuất hiện trong trình duyệt; gọi bằng curl vẫn được. Cần bật header `Access-Control-Allow-Origin`.

**Hiểu sâu hơn**
- Có hai lớp "ai được vào": **resource policy** (ai được gọi API, theo account/IP/VPC endpoint) và **xác thực** (bạn là ai, slide sau). Hai lớp này kết hợp.
- Trình duyệt chặn JS từ `app.example.com` gọi `api.example.com` nếu API không trả header CORS cho phép. Trước khi gọi thật, trình duyệt gửi request `OPTIONS` (preflight), nên API cần xử lý method này.
- Execution role (IAM role của API Gateway) khác với quyền của người gọi: nó là danh tính API Gateway dùng khi gọi backend.

**Ví dụ**
- Chỉ cho dải IP văn phòng gọi API:
```json
{"Effect":"Deny","Principal":"*","Action":"execute-api:Invoke",
 "Resource":"execute-api:/*",
 "Condition":{"NotIpAddress":{"aws:SourceIp":"203.0.113.0/24"}}}
```
- Custom domain `api.example.com`: cert ACM + Route 53 alias tới domain name của API Gateway.

**Tình huống thi**
- Web app gọi API báo lỗi CORS, nhưng Postman gọi thành công. Đáp án: bật CORS trên API Gateway (trả `Access-Control-Allow-Origin` và xử lý preflight `OPTIONS`). Mở security group hoặc đổi sang IAM auth không giải quyết được.

**So sánh**

| Cơ chế | Kiểm soát |
|---|---|
| Resource policy | Ai (account, IP, VPCe) được gọi API |
| IAM execution role | API Gateway được gọi backend nào |
| CORS | Origin nào của trình duyệt được gọi |

---

### Slide 317 · API Gateway – Authentication
![Slide 317](images/slide-0317.png)

**🎙️ Theo bài giảng**
- Có 3 cách:
  1. **IAM-based access (AWS_IAM):** hợp để cấp quyền trong hạ tầng của bạn; credential IAM truyền trong header qua **SigV4**.
  2. **Lambda authorizer** (trước gọi là custom authorizer): dùng Lambda xác minh token tuỳ chỉnh như **OAuth, SAML** hoặc xác thực bên thứ ba; bạn phải tự lập trình logic xác minh.
  3. **Cognito user pool:** tích hợp sâu; client xác thực với Cognito, nhận token, gửi token cho API Gateway; API Gateway **biết sẵn cách xác minh** token với user pool.
- Luồng Cognito: client đăng nhập user pool → nhận token → gửi token cho API Gateway → API Gateway xác minh với user pool → gọi Lambda và **truyền danh tính người gọi** để Lambda xử lý thêm logic.
- Lưu ý client phải xác thực với Cognito trước, và cần lập trình code phía client cho việc đó.

**➕ Bổ sung**
- **Mẹo thi:** IdP bên thứ ba hoặc logic riêng → Lambda authorizer. Người dùng app mobile/web đăng nhập, ít code nhất → Cognito. Dịch vụ AWS khác gọi API → IAM.

**Hiểu sâu hơn**
- **IAM (SigV4)**: người gọi ký request bằng access key/role. Hợp cho server-to-server trong AWS. Quyền kiểm soát bằng IAM policy `execute-api:Invoke`.
- **Lambda authorizer**: API Gateway gọi hàm của bạn với token (hoặc header/query), hàm trả về IAM policy cho phép/từ chối. Kết quả có thể được **cache** theo TTL để giảm số lần gọi.
- **Cognito user pool authorizer**: không cần viết code xác minh. Token (JWT) do Cognito cấp, API Gateway tự kiểm tra chữ ký và thời hạn.

**Ví dụ**
- App di động có đăng ký/đăng nhập, đăng nhập mạng xã hội → Cognito user pool.
- Hệ thống cũ cấp token riêng (header `X-Auth`) → Lambda authorizer đọc token, gọi dịch vụ nội bộ để xác minh, trả policy.
- Lambda authorizer trả về:
```json
{"principalId":"user1","policyDocument":{"Version":"2012-10-17",
 "Statement":[{"Action":"execute-api:Invoke","Effect":"Allow",
 "Resource":"arn:aws:execute-api:us-east-1:123456789012:abc123/prod/GET/*"}]}}
```

**Tình huống thi**
- Công ty có IdP SAML/OAuth riêng và muốn dùng token đó để bảo vệ API, không muốn chuyển user sang Cognito. Đáp án: **Lambda authorizer**. Cognito user pool không xác minh token của IdP tuỳ ý (trừ khi federate). IAM auth không hợp với user cuối.

**So sánh**

| Cách | Công sức | Dùng khi |
|---|---|---|
| IAM | Thấp | Client là AWS identity/service |
| Cognito | Thấp | User cuối, dùng Cognito |
| Lambda authorizer | Cao nhất | Token/logic tuỳ biến |

---

### Slide 318 · API Gateway – Logging, Monitoring, Tracing
![Slide 318](images/slide-0318.png)

**🎙️ Theo bài giảng**
- **CloudWatch Logs:** bật logging ở mức **stage**, log level **ERROR hoặc INFO**; có thể log đầy đủ request/response, tiện khi troubleshoot. Có thể gửi **access logs** tuỳ chỉnh, và gửi thẳng vào **Amazon Data Firehose** thay cho CloudWatch Logs.
- **CloudWatch Metrics:** theo stage, có thể bật **detailed metrics**: **IntegrationLatency, Latency, CacheHitCount, CacheMissCount**. Dùng để biết đã tối ưu API Gateway đúng chưa.
- **X-Ray:** bật tracing để có thêm thông tin về request đi qua API Gateway (latency, lỗi...). X-Ray ở API Gateway cộng X-Ray ở Lambda cho bức tranh đầy đủ.

**➕ Bổ sung**
- `Latency` là tổng thời gian từ lúc nhận request tới lúc trả response; `IntegrationLatency` chỉ là thời gian backend xử lý.

**Hiểu sâu hơn**
- Latency - IntegrationLatency ≈ phần overhead của chính API Gateway (xác thực, mapping...). Nếu IntegrationLatency cao thì tối ưu backend; nếu chênh lệch lớn thì xem lại authorizer/mapping.
- `CacheHitCount` và `CacheMissCount` cho biết cache hiệu quả không. Hit thấp → xem lại TTL và cache key.
- Execution logs (INFO/ERROR) ghi chi tiết từng bước; **access logs** ghi theo định dạng bạn chọn (ai gọi, status, latency). Log request/body đầy đủ có thể lộ dữ liệu nhạy cảm, nên cẩn thận ở prod.

**Ví dụ**
- Sự cố "API chậm": `Latency` p99 tăng, `IntegrationLatency` cũng tăng tương ứng → vấn đề ở Lambda/DB. Bật X-Ray trên stage và Lambda để thấy đoạn nào tốn thời gian.
- Bật X-Ray:
```bash
aws apigateway update-stage --rest-api-id abc123 --stage-name prod \
  --patch-operations op=replace,path=/tracingEnabled,value=true
```

**Tình huống thi**
- Cần biết API lỗi 5xx ở đâu trong chuỗi API Gateway → Lambda → DynamoDB. Đáp án: bật **X-Ray** (trace end-to-end) cùng CloudWatch Logs. Chỉ dùng CloudTrail không đủ vì nó ghi lời gọi quản trị API, không phải từng request.

**So sánh**

| Công cụ | Trả lời câu hỏi |
|---|---|
| CloudWatch Metrics | Có vấn đề không, bao nhiêu |
| CloudWatch Logs | Request nào lỗi, vì sao |
| X-Ray | Thời gian tốn ở thành phần nào |
| CloudTrail | Ai thay đổi cấu hình API |

---

## Bài 73 – API Gateway - Part 2

### Slide 319 · API Gateway – Usage Plans & API Keys
![Slide 319](images/slide-0319.png)

**🎙️ Theo bài giảng**
- Dùng khi muốn cung cấp API như một **sản phẩm cho khách hàng**.
- **Usage plan:** xác định ai được truy cập một hay nhiều stage/method đã deploy, và **truy cập bao nhiêu, nhanh thế nào**. Dùng **API key** để nhận diện client và đo lường truy cập. Cấu hình được **throttling limit** và **quota limit** áp cho từng client.
- **API key:** chuỗi chữ-số bí mật, phát cho khách hàng để họ được nhận diện. Dùng cùng usage plan để kiểm soát truy cập. **Throttling** áp theo API key; **quota** là tổng số request tối đa.
- Lỗi **429 Too Many Requests** áp ở mức account, stage, method hoặc client (qua usage plan). Phía client phải tự cài **retry và exponential backoff**.

**➕ Bổ sung**
- API key **không** phải cơ chế xác thực an toàn, chỉ để đo lường và giới hạn. Usage plan chỉ có ở REST API.

**Hiểu sâu hơn**
- Luồng: tạo API key → tạo usage plan (gắn stage + throttle + quota) → gắn key vào plan → client gửi key trong header `x-api-key`. Method phải bật "API key required".
- **Throttle** = tốc độ (rate request/giây và burst). **Quota** = tổng request theo ngày/tuần/tháng. Vượt throttle hoặc quota đều nhận **429**.
- Authentication/authorization thật vẫn cần IAM, Cognito hoặc Lambda authorizer. API key chỉ để *nhận diện và tính hạn mức*.

**Ví dụ**
Công ty bán API thời tiết có gói Free (10 req/s, 5.000 req/tháng) và gói Pro (100 req/s, 1 triệu req/tháng). Mỗi khách nhận một API key, gắn vào usage plan tương ứng.
```bash
aws apigateway create-usage-plan --name Free \
  --throttle burstLimit=20,rateLimit=10 \
  --quota limit=5000,period=MONTH \
  --api-stages apiId=a1b2c3,stage=prod
```

**Tình huống thi**
Một SaaS muốn giới hạn từng khách hàng ở số request/tháng khác nhau và tính tiền theo mức dùng. Đáp án: **API Gateway usage plan + API key**. Sai: WAF rate-based rule (giới hạn theo IP, không theo khách hàng/hạn mức tháng); Lambda reserved concurrency (giới hạn cả hàm, không theo khách).

**Bẫy thường gặp**
| Cơ chế | Dùng cho |
|---|---|
| API key + usage plan | Đo lường, hạn mức theo khách |
| IAM / Cognito / Lambda authorizer | Xác thực, phân quyền |
| WAF rate-based rule | Chặn flood theo IP |

---

### Slide 320 · API Gateway – WebSocket API – Overview
![Slide 320](images/slide-0320.png)

**🎙️ Theo bài giảng**
- **WebSocket:** giao tiếp **hai chiều tương tác** giữa trình duyệt và server; server có thể **đẩy thông tin** xuống client, cho phép các use case **stateful**.
- Rất hợp ứng dụng thời gian thực: **chat, nền tảng cộng tác, game nhiều người, giao dịch tài chính**.
- Làm việc với Lambda, DynamoDB hoặc HTTP endpoint.
- Ví dụ app chat: client kết nối API Gateway qua **kết nối bền (persistent)** bằng WebSocket API; API Gateway gọi Lambda **onConnect** (có thể lưu connection vào DynamoDB), Lambda **sendMessage** (gửi và lưu tin vào DynamoDB), Lambda **onDisconnect** (gọi khi ngắt kết nối).

**➕ Bổ sung**
- Tên route trong API Gateway thật: `$connect`, `$disconnect`, và route tuỳ chỉnh như `sendMessage`.

**Hiểu sâu hơn**
- REST/HTTP là *request-response*: client hỏi thì server mới trả lời. WebSocket giữ một kết nối mở nên server chủ động đẩy tin khi có sự kiện, không cần client polling.
- API Gateway dùng **route selection expression** (ví dụ `$request.body.action`) để chọn route theo nội dung JSON của tin nhắn. Không khớp thì vào route `$default`.
- Mỗi route gắn một integration (Lambda, HTTP, AWS service).

**Ví dụ**
```text
Browser <== WebSocket ==> API Gateway
   $connect    -> Lambda onConnect    -> PutItem(connectionId) vào DynamoDB
   sendMessage -> Lambda sendMessage  -> Scan/Query connectionId, POST @connections
   $disconnect -> Lambda onDisconnect -> DeleteItem(connectionId)
```

**Tình huống thi**
Ứng dụng chat/giao dịch cần server đẩy dữ liệu tới hàng nghìn client, serverless, ít vận hành. Đáp án: **API Gateway WebSocket API + Lambda + DynamoDB**. Sai: REST API + polling (tốn request, trễ); SQS (không đẩy tới browser).

**So sánh**
| | REST API | WebSocket API |
|---|---|---|
| Mô hình | Request-response | Hai chiều, kết nối bền |
| Server đẩy tin | Không | Có |
| Trạng thái | Stateless | Stateful (connectionId) |

---

### Slide 321 · Server to Client Messaging
![Slide 321](images/slide-0321.png)

**🎙️ Theo bài giảng**
- Gửi trả tin về client dùng **@connections**.
- Có **WebSocket URL**; từ đó mỗi client có một **connection ID** được lưu vào bảng DynamoDB.
- Mỗi kết nối có một **connection URL callback** dạng `.../@connections/connectionId`.
- Nếu Lambda **POST** tin nhắn vào URL callback này (trên API Gateway), API Gateway hiểu cần gửi tin ngược về client tương ứng.
- Tóm lại: chiều đi là client → API Gateway → Lambda; chiều về là bất kỳ ai POST dữ liệu vào URL `@connections` đều đẩy được dữ liệu tới client mong muốn.

**➕ Bổ sung**
```text
POST https://abcdef.execute-api.us-west-1.amazonaws.com/dev/@connections/{connectionId}
```

- Lời gọi POST ký bằng **IAM SigV4** (theo slide). Bạn phải **tự quản lý connectionId**.

**Hiểu sâu hơn**
- Lambda không giữ kết nối với client; chỉ API Gateway giữ. Muốn gửi tin, Lambda phải gọi *management API* của API Gateway với connectionId của người nhận.
- Vì vậy phải lưu connectionId (thường ở DynamoDB) ở `$connect` và xoá ở `$disconnect`. Gửi tới connectionId đã ngắt sẽ báo lỗi `410 Gone`, lúc đó xoá khỏi bảng.
- Role của Lambda cần quyền `execute-api:ManageConnections`.

**Ví dụ**
```python
import boto3
api = boto3.client("apigatewaymanagementapi",
    endpoint_url="https://abcdef.execute-api.us-west-1.amazonaws.com/dev")
api.post_to_connection(ConnectionId=conn_id, Data=b'{"msg":"hello"}')
```

**Tình huống thi**
Broadcast tin tới mọi người trong một phòng chat bằng WebSocket API. Đáp án: Lambda query DynamoDB lấy danh sách connectionId rồi `post_to_connection` cho từng ID. Sai: gọi trực tiếp IP của client (không có); dùng SNS gửi tới browser (không hỗ trợ WebSocket).

---

### Slide 322 · API Gateway – Private APIs
![Slide 322](images/slide-0322.png)

**🎙️ Theo bài giảng**
- Private API chỉ truy cập được **từ VPC** của bạn, qua **VPC interface endpoint**. Mỗi endpoint dùng được cho **nhiều private API**.
- Ví dụ: private API Gateway, EC2 trong private subnet; tạo **interface endpoint** trong subnet đó và EC2 truy cập private API qua endpoint.
- **Hai lớp bảo mật:**
  - Kiểm soát truy cập vào interface endpoint bằng **VPC endpoint policy**.
  - **API Gateway resource policy** gắn vào API, cho phép hoặc từ chối truy cập từ các VPC và VPC endpoint chọn trước, kể cả **cross-account**.
- Trong resource policy dùng điều kiện **`aws:SourceVpc`** hoặc **`aws:SourceVpce`**.

**➕ Bổ sung**
```json
{
  "Effect": "Deny",
  "Principal": "*",
  "Action": "execute-api:Invoke",
  "Resource": "execute-api:/*",
  "Condition": { "StringNotEquals": { "aws:SourceVpce": "vpce-0abc123" } }
}
```
(Policy trên phải đi kèm một statement `Allow` chung; `Deny` này chặn mọi request không đi qua endpoint đó.)

**Hiểu sâu hơn**
- Endpoint type của API là **PRIVATE**: không có địa chỉ công khai, DNS chỉ phân giải trong VPC có interface endpoint (service `execute-api`).
- Hai lớp độc lập: *endpoint policy* (endpoint cho phép gọi API nào) và *resource policy* (API cho phép nguồn nào). Cả hai phải cho phép thì request mới qua.
- Máy on-premises vào private API được qua **Direct Connect / VPN** tới VPC có endpoint.

**Ví dụ**
```text
EC2 (private subnet) -> interface endpoint (execute-api) -> Private API -> Lambda
On-prem -> Direct Connect/VPN -> VPC -> interface endpoint -> Private API
```

**Tình huống thi**
API nội bộ chỉ cho ứng dụng trong VPC công ty gọi, không đi qua Internet. Đáp án: **Private API + interface endpoint + resource policy với `aws:SourceVpce`**. Sai: Regional API + security group (API Gateway không dùng SG); Edge-optimized + WAF (vẫn công khai).

---

## Bài 74 – AWS AppSync

### Slide 323 · AWS AppSync - Overview
![Slide 323](images/slide-0323.png)

**🎙️ Theo bài giảng**
- AppSync là dịch vụ managed dùng **GraphQL**: ngôn ngữ truy vấn giúp ứng dụng lấy **đúng dữ liệu cần** bằng cách khai báo trong request (thầy gọi là một cuộc cách mạng).
- Gộp dữ liệu từ **một hay nhiều nguồn**: NoSQL, cơ sở dữ liệu quan hệ, HTTP API.
- Tích hợp sâu với **DynamoDB, Aurora, OpenSearch** và nguồn khác; **nguồn tuỳ biến** qua **Lambda**.
- **Real-time:** đẩy **GraphQL subscription** tới client qua **WebSocket** do AWS quản lý.
- Xác thực: **API key, IAM, OIDC, Lambda, Cognito user pools**.

**➕ Bổ sung**
- **Mẹo thi:** thấy "GraphQL", "gộp dữ liệu từ nhiều nguồn", "đồng bộ offline" → AppSync.

**Hiểu sâu hơn**
- REST thường gây *over-fetching* (trả dư field) hoặc *under-fetching* (phải gọi nhiều endpoint). GraphQL cho client khai báo đúng field cần trong **một** request tới một endpoint.
- AppSync gồm: schema (kiểu dữ liệu, Query/Mutation/Subscription), data source, resolver (nối field với nguồn). Nó cũng hỗ trợ cache và đồng bộ offline cho app mobile.

**Ví dụ**
```graphql
query {
  getOrder(id: "42") {
    id
    total
    customer { name }
  }
}
```
Một request lấy `getOrder` từ DynamoDB và `customer` từ Aurora, client không phải gọi hai API.

**Tình huống thi**
Ứng dụng mobile cần lấy dữ liệu từ DynamoDB và một REST API khác trong một lần gọi, giảm băng thông, có real-time. Đáp án: **AppSync**. Sai: API Gateway REST (mỗi endpoint một nguồn, không có GraphQL, subscription); Lambda tự ghép (tốn công vận hành).

---

### Slide 324 · AppSync – Real-time Subscriptions
![Slide 324](images/slide-0324.png)

**🎙️ Theo bài giảng**
- Mục đích: **đẩy cập nhật trực tiếp** (chat, tỷ số, dashboard) tới nhiều client.
- Cách chạy: client mở **GraphQL subscription**, ví dụ `onNewMessage`. Mỗi **mutation** (có thay đổi ở backend, resolver ghi vào DynamoDB) thì AppSync **đẩy** cập nhật cho tất cả subscriber qua **WebSocket**.
- **AppSync quản lý kết nối** giúp bạn, **không cần lưu connection ID**; mọi thứ qua SDK.
- Khác với **WebSocket API của API Gateway**: đó là kênh thô, bạn phải tự quản lý connection ID.

**➕ Bổ sung**
| | AppSync subscription | API Gateway WebSocket |
|---|---|---|
| Mức độ | Cao (GraphQL) | Kênh thô |
| Quản lý kết nối | AppSync lo | Bạn lưu connectionId |

**Hiểu sâu hơn**
- Subscription trong GraphQL gắn với một **mutation**: khi mutation `sendMessage` chạy, mọi client đang subscribe `onNewMessage` nhận kết quả. Bạn khai báo bằng directive `@aws_subscribe` trong schema, không phải viết code broadcast.
- Có thể lọc subscription để mỗi client chỉ nhận dữ liệu liên quan (ví dụ theo `roomId`).

**Ví dụ**
```graphql
type Subscription {
  onNewMessage(roomId: ID!): Message
    @aws_subscribe(mutations: ["sendMessage"])
}
```

**Tình huống thi**
Dashboard cần cập nhật live cho nhiều người dùng, đội không muốn tự lưu và quản lý connection. Đáp án: **AppSync subscription**. API Gateway WebSocket cũng làm được nhưng bạn phải tự quản lý connectionId và code broadcast, nên không phải lựa chọn ít vận hành nhất.

---

### Slide 325 · AppSync Diagram
![Slide 325](images/slide-0325.png)

**🎙️ Theo bài giảng**
- Client truy cập AppSync: **mobile app, web app, dashboard real-time, đồng bộ offline**.
- Trong AppSync có **GraphQL schema** và **resolver**; resolver biết cách lấy dữ liệu từ nhiều nguồn: **DynamoDB, Aurora, Elasticsearch/OpenSearch, Lambda** (thành nguồn bất kỳ), **HTTP** (API công khai).
- Giám sát bằng **CloudWatch metrics và logs**.
- Cho kỳ thi: dùng AppSync khi thấy **GraphQL** hoặc khi API cần **dữ liệu real-time**.

**➕ Bổ sung**
- Resolver là nơi nối một field trong schema với nguồn dữ liệu.

**Hiểu sâu hơn**
- Mỗi field có thể có resolver riêng, nên một query có thể chạm DynamoDB cho field này, Aurora (qua Data API) cho field kia, HTTP cho field khác. AppSync gộp thành một JSON trả về.
- Resolver dùng mapping template (VTL) hoặc JavaScript resolver để biến request/response. Pipeline resolver chạy nhiều bước nối tiếp.

**Ví dụ**
```text
Mobile/Web -> AppSync (schema)
   field Order.*    -> resolver -> DynamoDB
   field Customer.* -> resolver -> Aurora
   field Rating     -> resolver -> Lambda / HTTP
```

**Tình huống thi**
Cần một API duy nhất cho mobile, gộp nhiều nguồn dữ liệu và cho phép dùng offline rồi đồng bộ lại. Đáp án: AppSync. Cognito Sync/Lambda tự làm thì phải tự lo xung đột và gộp dữ liệu.

**Bẫy:** "GraphQL" xuất hiện trong đề gần như luôn là AppSync; "WebSocket thô, tự quản connection" mới là API Gateway.

---

## Bài 75 – Route 53 - Part 1

### Slide 326 · Route 53 – Record Types
![Slide 326](images/slide-0326.png)

**🎙️ Theo bài giảng**
- **A:** hostname → **IPv4**. **AAAA:** hostname → **IPv6**.
- **CNAME:** hostname → hostname khác; hostname đích phải có bản ghi A hoặc AAAA.
- **Không tạo được CNAME cho đỉnh của namespace DNS (zone apex)**: không làm được cho `example.com`, nhưng làm được cho `www.example.com`. Vấn đề này giải quyết bằng **alias record**.
- **NS:** name server của hosted zone, điều khiển cách traffic được định tuyến tới domain.
- Bấy nhiêu loại record là đủ cho kỳ thi Solutions Architect Professional, đừng lo các loại còn lại.

**➕ Bổ sung**
| Record | Làm gì |
|---|---|
| A | Hostname → IPv4 |
| AAAA | Hostname → IPv6 |
| CNAME | Hostname → hostname |
| NS | Name server của zone |

**Hiểu sâu hơn**
- DNS dịch tên sang địa chỉ. Route 53 là DNS có thẩm quyền (authoritative) của AWS; hosted zone chứa các record của một domain.
- **Zone apex** (hay root) là `example.com`; theo chuẩn DNS, apex đã có sẵn NS và SOA nên không thể thêm CNAME ở đó. Alias của Route 53 là cách vượt giới hạn này.
- Khi mua domain ở nơi khác, bạn phải đặt NS record ở registrar trỏ về 4 name server của hosted zone Route 53.

**Ví dụ**
```text
example.com      A      203.0.113.10
www.example.com  CNAME  example.com
api.example.com  AAAA   2001:db8::1
```

**Tình huống thi**
Cần `example.com` trỏ tới một ALB. Đáp án: **Alias A record**. Sai: CNAME (không được ở apex). Cần IPv6 thì thêm Alias AAAA.

---

### Slide 327 · Route 53 – Diagram for A record
![Slide 327](images/slide-0327.png)

**🎙️ Theo bài giảng**
- Client muốn vào một EC2 có IP công khai: hỏi Route 53 về `example.com`, nhận IP (`54.22.33.44`), rồi dùng IP đó kết nối tới EC2. Đây là A record đơn giản.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Chuỗi truy vấn: client → DNS resolver (ISP hoặc OS) → Route 53 → trả IP + TTL. Sau đó client mới mở kết nối TCP/HTTPS tới IP. Route 53 không nhìn thấy traffic ứng dụng, chỉ trả lời DNS.
- EC2 chỉ nên dùng IP công khai tĩnh (Elastic IP) với cách này; IP công khai thường đổi khi stop/start.

**Ví dụ**
```bash
dig example.com +short   # 54.22.33.44
```

**Bẫy:** Muốn đổi EC2 mà client không bị lỗi thời, hãy dùng Elastic IP hoặc đặt EC2 sau ALB rồi dùng Alias.

---

### Slide 328 · Route 53 – CNAME vs. Alias
![Slide 328](images/slide-0328.png)

**🎙️ Theo bài giảng**
- Tài nguyên AWS (load balancer, CloudFront...) cung cấp một hostname AWS, ví dụ `lb1-1234.us-east-2.elb.amazonaws.com`; bạn muốn dùng `myapp.mydomain.com`.
- **CNAME:** trỏ hostname tới **bất kỳ hostname nào khác** (ví dụ `app.mydomain.com` → `anything.com`). **Chỉ cho non-root domain** (dạng `something.mydomain.com`).
- **Alias:** trỏ hostname **chỉ tới một tài nguyên AWS** (ví dụ `app.mydomain.com` → `something.amazonaws.com`). Dùng được cho **cả root domain và non-root domain** (`mydomain.com`).
- Alias **miễn phí** và có **health check gốc (native)**.
- Hệ quả: với load balancer của AWS, bạn không thể làm CNAME cho `mydomain.com`, nhưng làm được **alias record** cho `mydomain.com`.

**➕ Bổ sung**
| | CNAME | Alias |
|---|---|---|
| Trỏ tới | Hostname bất kỳ | Tài nguyên AWS |
| Domain gốc | Không | Có |
| Phí truy vấn | Có | Miễn phí |
| Health check gốc | Không | Có |

- **Mẹo thi:** "Trỏ `example.com` (không có www) tới ALB/CloudFront" → **Alias**.

**Hiểu sâu hơn**
- Alias thực chất là một record "ảo" của Route 53: nó tự phân giải ra IP hiện tại của tài nguyên AWS, nên IP đổi (ALB scale) bạn không phải sửa gì.
- Alias tới tài nguyên AWS không tính phí truy vấn, và loại record là A hoặc AAAA (không phải "CNAME").
- Alias có tuỳ chọn **Evaluate Target Health**: Route 53 theo dõi sức khoẻ của đích (ví dụ ALB) mà không cần tạo health check riêng.

**Ví dụ**
```json
{
  "Name": "example.com",
  "Type": "A",
  "AliasTarget": {
    "HostedZoneId": "Z35SXDOTRQ7X7K",
    "DNSName": "lb1-1234.us-east-1.elb.amazonaws.com",
    "EvaluateTargetHealth": true
  }
}
```

**Tình huống thi**
Công ty muốn `example.com` và `www.example.com` đều trỏ tới CloudFront, chi phí DNS thấp nhất. Đáp án: **Alias A** cho cả hai. Sai: CNAME cho apex (không hợp lệ), và CNAME tốn phí truy vấn.

---

### Slide 329 · Route 53 – Alias Records Targets
![Slide 329](images/slide-0329.png)

**🎙️ Theo bài giảng**
- Đích của alias: **Elastic Load Balancer, CloudFront distribution, API Gateway, Elastic Beanstalk environment, S3 website, VPC interface endpoint, Global Accelerator accelerator**, và **bất kỳ record Route 53 nào khác trong cùng hosted zone**.
- **Không đặt được alias cho tên DNS của EC2.**

**➕ Bổ sung**
- Muốn trỏ tới EC2 thì dùng A record với IP, hoặc đặt EC2 sau ELB.

**Hiểu sâu hơn**
- Alias chỉ trỏ được tới tài nguyên AWS trong danh sách trên và loại record phải tương thích (A/AAAA). Với tài nguyên không hỗ trợ alias (như tên DNS công khai của EC2), dùng A record với Elastic IP hoặc CNAME (non-apex).
- Alias tới record khác trong cùng hosted zone rất tiện cho việc đặt tên gọn: `www` → alias tới `example.com`.

**Ví dụ**
```text
example.com      A  ALIAS -> d111111abcdef8.cloudfront.net
api.example.com  A  ALIAS -> my-alb-123.us-east-1.elb.amazonaws.com
shop.example.com A  ALIAS -> my-env.elasticbeanstalk.com
```

**Tình huống thi**
Hỏi "alias tới đâu được?": ELB, CloudFront, API Gateway, Beanstalk, S3 website, interface endpoint, Global Accelerator, record cùng zone. **Không** có EC2 DNS name, RDS endpoint (dùng CNAME cho RDS).

---

### Slide 330 · Route 53 – Records TTL (Time To Live)
![Slide 330](images/slide-0330.png)

**🎙️ Theo bài giảng**
- Mỗi record trong Route 53 có **TTL**. Client hỏi `myapp.example.com`, nhận A record kèm TTL, và **cache** kết quả trong khoảng TTL. Hết TTL thì record được làm mới. Trong thời gian cache, request đi tới IP đã lấy trước đó.
- **TTL cao** (ví dụ 24 giờ): ít traffic tới Route 53, nhưng có thể có record **lỗi thời** (đổi record phía DNS có thể mất tới 24 giờ client mới nhận).
- **TTL thấp** (ví dụ 60 giây): nhiều traffic DNS hơn, tốn tiền hơn, nhưng record lỗi thời ngắn hơn và đổi record dễ hơn. Luôn là đánh đổi.
- **Trừ alias record, TTL bắt buộc cho mọi DNS record.**

**➕ Bổ sung**
- **Mẹo thi:** sắp cutover/migration: hạ TTL trước vài ngày, đổi record, rồi nâng TTL lên lại.

**Hiểu sâu hơn**
- TTL do resolver và client cache tôn trọng, nên bạn không thể "xoá cache" của họ. Muốn đổi nhanh phải hạ TTL **trước** khi đổi, tối thiểu bằng TTL cũ.
- Alias record không có TTL riêng (Route 53 dùng TTL của đích), vì vậy câu "mọi record cần TTL trừ alias" hay xuất hiện.

**Ví dụ**
Hôm nay record `app.example.com` TTL 86400s (24h). Thứ Hai bạn sẽ chuyển sang ALB mới.
1. Thứ Bảy: hạ TTL còn 60s. Chờ ít nhất 24h cho cache cũ hết hạn.
2. Thứ Hai: đổi sang ALB mới. Sau ~60s hầu hết client đã dùng ALB mới.
3. Khi ổn định: nâng TTL lại 3600s để giảm chi phí.

**Tình huống thi**
Đổi record mà vẫn thấy nhiều người dùng truy cập hệ thống cũ nhiều giờ sau đó. Nguyên nhân: TTL cao trước đó. Cách làm đúng: hạ TTL trước. Sai: xoá và tạo lại record (không xoá được cache đã có).

---

### Slide 331 · Routing Policies – Simple
![Slide 331](images/slide-0331.png)

**🎙️ Theo bài giảng**
- **Simple:** định tuyến tới **một tài nguyên**. **Không gắn được health check**, và là loại routing policy duy nhất không gắn health check.
- Ví dụ: client hỏi `foo.example.com` và nhận một giá trị.
- Có thể đặt **nhiều giá trị trong cùng một record**; khi đó client nhận nhiều giá trị và **chọn ngẫu nhiên** một giá trị.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Simple là policy mặc định, giống một DNS record bình thường. Route 53 trả tất cả giá trị, client chọn. Nó không biết giá trị nào đang chết.
- Dùng alias thì Simple chỉ trỏ được một tài nguyên AWS.

**Ví dụ**
```text
foo.example.com A 1.1.1.1, 2.2.2.2, 3.3.3.3   # client chọn ngẫu nhiên
```

**Tình huống thi**
Cần trả IP nhưng loại bỏ IP đang lỗi. Simple **không** làm được vì không có health check. Dùng **Multi-Value** hoặc Weighted/Failover có health check.

---

### Slide 332 · Routing Policies – Weighted
![Slide 332](images/slide-0332.png)

**🎙️ Theo bài giảng**
- **Weighted:** điều khiển **phần trăm request** đi tới từng tài nguyên. Ví dụ 70% tới EC2 thứ nhất, 20% tới EC2 thứ hai, 10% tới EC2 cuối.
- **Gắn được health check** để không gửi traffic tới tài nguyên không khoẻ.
- Use case: **cân bằng tải giữa các Region**, **thử nghiệm phiên bản ứng dụng**, v.v.

**➕ Bổ sung**
- Tỷ lệ = weight của record / tổng weight. Weight 0 thì ngừng gửi traffic tới record đó.

**Hiểu sâu hơn**
- Weight là số 0-255, không cần cộng đủ 100. Các record có cùng tên và loại nhưng khác `SetIdentifier`.
- Nếu **tất cả** record weight 0 thì Route 53 trả về tất cả như bình thường (chia đều).
- Tỷ lệ chính xác chỉ thấy khi lượng truy vấn đủ lớn, vì resolver cache theo TTL.

**Ví dụ**
Canary deploy: bản cũ weight 90, bản mới weight 10 → 10% người dùng thử bản mới. Ổn thì tăng dần.
```text
app.example.com A  ALB-v1  weight=90  SetId=v1
app.example.com A  ALB-v2  weight=10  SetId=v2
```

**Tình huống thi**
Muốn chuyển 5% traffic sang phiên bản mới ở DNS để thử nghiệm. Đáp án: **Weighted**. Sai: Latency (dựa vào độ trễ, không chia tỷ lệ), Geolocation (theo vị trí).

---

### Slide 333 · Routing Policies – Latency-based
![Slide 333](images/slide-0333.png)

**🎙️ Theo bài giảng**
- **Latency-based:** chuyển tới tài nguyên có **độ trễ thấp nhất** so với người dùng; hữu ích khi độ trễ là ưu tiên.
- Độ trễ tính trên traffic giữa **người dùng và AWS Region** được chỉ định. Người dùng ở **Đức** có thể bị chuyển sang **Mỹ** nếu đó là nơi độ trễ thấp nhất (ví dụ app của bạn ở Châu Á).
- Gắn được **health check**, nên có khả năng **failover**.
- Ví dụ: 2 ALB, một ở `us-east-1` và một ở `ap-southeast-1`, người dùng khắp thế giới: nhóm này vào us-east-1, nhóm khác vào ap-southeast-1.

**➕ Bổ sung**
- **Mẹo thi:** ưu tiên tốc độ → Latency. Ưu tiên luật theo quốc gia/pháp lý → Geolocation.

**Hiểu sâu hơn**
- AWS duy trì dữ liệu độ trễ giữa các mạng người dùng và các Region. Route 53 chọn record gắn với Region có độ trễ thấp nhất cho resolver của người dùng. Đó là độ trễ *đã đo trước*, không đo từng request.
- Mỗi record khai báo Region của nó.

**Ví dụ**
```text
app.example.com A ALB-us   region=us-east-1       SetId=us
app.example.com A ALB-sg   region=ap-southeast-1  SetId=sg
```
Người dùng Việt Nam thường được chuyển tới ap-southeast-1 nếu đó là độ trễ thấp nhất.

**Tình huống thi**
App đa Region, mục tiêu là hiệu năng tốt nhất cho người dùng toàn cầu, và tự chuyển sang Region khác khi một Region hỏng. Đáp án: **Latency + health check**. Sai: Geolocation (cố định theo địa lý, có thể tới Region xa hơn).

---

### Slide 334 · Routing Policies – Failover (Active-Passive)
![Slide 334](images/slide-0334.png)

**🎙️ Theo bài giảng**
- **Failover (active-passive):** có record **primary** và record **secondary** (disaster recovery).
- Có **health check** chạy trên primary. Primary hỏng thì Route 53 **failover** sang secondary.
- Biểu hiện là các DNS request lúc thì trả về EC2 thứ nhất, lúc (khi lỗi) trả về EC2 thứ hai.

**➕ Bổ sung**
- Health check cho primary là bắt buộc. Use case: trang "đang bảo trì" trên S3 làm secondary; DR active-passive giữa hai Region.

**Hiểu sâu hơn**
- Health check của Route 53 có ba loại: kiểm tra endpoint (HTTP/HTTPS/TCP), calculated (kết hợp nhiều check), và theo CloudWatch alarm. Dùng CloudWatch alarm khi endpoint **private** (health checker công khai không vào được).
- Failover chỉ đổi câu trả lời DNS. Client vẫn cần chờ TTL hết hạn mới sang secondary, nên TTL nên thấp.

**Ví dụ**
```text
app.example.com A ALB-primary   Failover=PRIMARY    HealthCheck=hc-1
app.example.com A ALB-dr        Failover=SECONDARY
```

**Tình huống thi**
DR active-passive, chi phí thấp, Region chính hỏng thì chuyển sang site tĩnh S3. Đáp án: **Failover routing + health check**, secondary là alias tới S3 website. Sai: Weighted 100/0 (không tự đổi trừ khi bạn tự sửa weight).

**Bẫy:** Failover cho **active-passive**; muốn active-active thì dùng Latency/Weighted có health check.

---

### Slide 335 · Routing Policies – Geolocation
![Slide 335](images/slide-0335.png)

**🎙️ Theo bài giảng**
- **Khác với latency-based**: định tuyến theo **vị trí người dùng**.
- Chỉ định theo **châu lục, quốc gia hoặc bang của Mỹ**. Nếu vị trí chồng lấn thì chọn vị trí **chính xác nhất**.
- Nên tạo record **Default** cho trường hợp không khớp vị trí nào.
- Use case: **bản địa hoá website, hạn chế phân phối nội dung, cân bằng tải**.
- Gắn được health check.
- Ví dụ trên bản đồ châu Âu: người dùng Đức tới record này, người dùng Pháp tới record kia, còn lại tới IP Default.

**➕ Bổ sung**
- Geolocation dựa vào *người dùng ở đâu*, không phải *nơi nào nhanh nhất*.

**Hiểu sâu hơn**
- Route 53 suy ra vị trí từ IP của người dùng (thực tế thường là IP resolver, trừ khi hỗ trợ EDNS client subnet). Một số IP không xác định được vị trí, nên **Default** record rất quan trọng: không có thì người dùng nhận "no answer".
- Vị trí cụ thể thắng vị trí rộng: bang > quốc gia > châu lục.

**Ví dụ**
```text
www.example.com A 1.1.1.1  Location=Germany
www.example.com A 2.2.2.2  Location=France
www.example.com A 9.9.9.9  Location=Default
```

**Tình huống thi**
Phim chỉ được phát ở EU, chặn nước khác; trang web hiển thị ngôn ngữ theo quốc gia. Đáp án: **Geolocation**. Sai: Latency (người dùng nước ngoài vẫn có thể vào Region EU nếu nhanh nhất, không chặn được); Geoproximity (dựa khoảng cách, không theo biên giới).

---

### Slide 336 · Routing Policies – Geoproximity
![Slide 336](images/slide-0336.png)

**🎙️ Theo bài giảng**
- **Geoproximity:** định tuyến dựa trên **vị trí địa lý của người dùng và của tài nguyên**.
- Dùng **bias** để dồn nhiều hay ít traffic về một tài nguyên:
  - Tăng bias **từ 1 đến 99** để **mở rộng** vùng, nhiều traffic hơn tới tài nguyên đó.
  - Giảm bias **từ -1 đến -99** để **thu hẹp**, ít traffic hơn.
- Tài nguyên có thể là **tài nguyên AWS** (chỉ định Region) hoặc **tài nguyên ngoài AWS** (phải chỉ định **latitude và longitude**).
- Muốn dùng phải dùng tính năng **Traffic Flow** của Route 53.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Geoproximity chọn tài nguyên *gần nhất theo khoảng cách địa lý* (không phải độ trễ mạng), rồi bias dịch "vùng ảnh hưởng" của mỗi tài nguyên. Bias dương mở rộng, bias âm thu hẹp.
- Khác Geolocation: không có ranh giới quốc gia cứng, mà là vùng liên tục dựa trên toạ độ.

**Ví dụ**
App ở `us-east-1` và `eu-west-1`, trung tâm dữ liệu on-premises ở Tokyo (khai báo lat/long). Muốn Tokyo nhận thêm traffic vùng châu Á: tăng bias của Tokyo.

**Tình huống thi**
Cần dịch chuyển dần traffic giữa các Region theo địa lý, kể cả tài nguyên ngoài AWS. Đáp án: **Geoproximity + Traffic Flow**. Sai: Geolocation (không có bias, và theo quốc gia cố định); Latency (không có bias và chỉ Region AWS).

---

### Slide 337 · Routing Policies – Geoproximity (bias 0)
![Slide 337](images/slide-0337.png)

**🎙️ Theo bài giảng**
- Hai Region đều bias 0: ranh giới là một đường **chia đôi nước Mỹ** theo địa lý. Nửa số người dùng đi về West, nửa đi về East.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Với bias bằng nhau, mỗi người dùng đi tới tài nguyên **gần nhất theo đường thẳng**. Ranh giới là đường trung trực giữa hai tài nguyên.
- Đây là "mặc định" để so sánh với các ví dụ thay đổi bias ở slide sau.

---

### Slide 338 · Routing Policies – Geoproximity (bias 50)
![Slide 338](images/slide-0338.png)

**🎙️ Theo bài giảng**
- Tăng bias của **us-east-1** lên (ví dụ 50), để us-west-1 ở 0: đường ranh giới **dịch về phía us-west-1**, nên nhiều người dùng hơn ở phía bên phải đường đó sẽ đi vào us-east-1, số còn lại vẫn đi us-west-1.
- Biến bias dùng để điều chỉnh mức độ "gần" mà bạn muốn người dùng ưu tiên một vị trí.

**➕ Bổ sung**
- **Mẹo thi:** dồn thêm traffic về một Region mà không đổi điều kiện khác → Geoproximity với bias.

**Hiểu sâu hơn**
- Bias càng lớn thì "vùng phủ" của Region đó càng rộng, đường ranh giới bị đẩy về phía Region có bias thấp hơn. Các tài nguyên khác bị co lại tương ứng.
- Dùng bias để cân tải khi một Region quá tải hoặc có nhiều dung lượng hơn.

**Ví dụ**
```text
us-east-1  bias=+50
us-west-1  bias=0
```
us-east-1 hút thêm người dùng ở miền Trung nước Mỹ, trước đó có thể đi us-west-1.

**Tình huống thi**
Region us-west-1 đang quá tải, muốn đẩy bớt người dùng biên giới sang us-east-1 mà không bỏ hẳn us-west-1. Đáp án: tăng bias us-east-1 (hoặc giảm bias us-west-1). Sai: đổi sang Weighted (không phụ thuộc vị trí, người dùng xa vẫn bị chuyển bất kỳ).

---

### Slide 339 · Route 53 – Traffic flow
![Slide 339](images/slide-0339.png)

**🎙️ Theo bài giảng**
- **Traffic flow** giúp tạo và bảo trì dễ dàng các record **phức tạp, quy mô lớn**, và cả record Geoproximity.
- Là **trình soạn thảo trực quan** với **cây quyết định định tuyến** phức tạp.
- Cấu hình được lưu thành **traffic flow policy**, có thể **áp cho nhiều hosted zone** khác nhau, và hỗ trợ **versioning**.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Thay vì tạo từng record tay, bạn kéo thả cây quyết định: ví dụ trước hết theo Geolocation, trong mỗi nhánh dùng Weighted hoặc Failover. Có thể lồng nhiều policy.
- Khi xong, tạo **policy record** gắn policy vào một tên miền trong hosted zone. Có chi phí riêng theo mỗi policy record.

**Ví dụ**
```text
Geolocation
 ├─ Europe  -> Latency -> (eu-west-1, eu-central-1)
 └─ Default -> Failover -> primary us-east-1 / secondary S3
```

**Tình huống thi**
Cần định tuyến phức tạp kết hợp nhiều policy và quản lý phiên bản. Đáp án: **Traffic Flow**. Cũng là điều kiện bắt buộc cho Geoproximity.

---

### Slide 340 · Routing Policies – Multi-Value
![Slide 340](images/slide-0340.png)

**🎙️ Theo bài giảng**
- **Multi-Value:** dùng khi định tuyến tới **nhiều tài nguyên**; Route 53 trả về **nhiều giá trị**.
- Gắn được **health check**, nên chỉ trả về các giá trị thuộc tài nguyên **khoẻ**.
- Mỗi truy vấn trả về **tối đa 8 record khoẻ**.
- Là một kiểu load balancing tốt, nhưng **không thay thế** việc có load balancer.
- Ví dụ: tạo nhiều A record trỏ nhiều IP; nếu tất cả khoẻ thì tất cả được trả về cho client.

**➕ Bổ sung**
| | Simple (nhiều giá trị) | Multi-Value |
|---|---|---|
| Health check | Không | Có |
| Lọc giá trị lỗi | Không | Có |

**Hiểu sâu hơn**
- Multi-Value mỗi giá trị là một record riêng có health check riêng; Route 53 chỉ đưa các record khoẻ vào câu trả lời (tối đa 8).
- Nếu client có kết nối lỗi tới một IP, nó có thể thử IP khác trong danh sách, nên tăng độ sẵn sàng ở phía client.

**Ví dụ**
```text
api.example.com A 10.0.1.5  HealthCheck=hc1  SetId=a
api.example.com A 10.0.2.5  HealthCheck=hc2  SetId=b
api.example.com A 10.0.3.5  HealthCheck=hc3  SetId=c
```

**Tình huống thi**
Nhiều web server công khai, muốn DNS tự loại server hỏng, không dùng load balancer. Đáp án: **Multi-Value + health check**. Sai: Simple (không check). Nếu cần cân bằng thật sự (sticky, L7) thì dùng ELB.

---

### Slide 341 · Routing Policies – IP-based Routing
![Slide 341](images/slide-0341.png)

**🎙️ Theo bài giảng**
- **IP-based routing:** định tuyến theo **IP của client**. Bạn khai báo **danh sách CIDR** (dải IP của client) và chỉ rõ từng CIDR được gửi tới location nào.
- Use case: **tối ưu hiệu năng** (biết trước IP), **giảm chi phí mạng** (biết traffic đến từ đâu). Ví dụ biết một nhà mạng dùng một CIDR cụ thể thì gửi họ tới một endpoint cụ thể.
- Ví dụ: hai location với CIDR khác nhau (một dải bắt đầu `203`, một dải bắt đầu `200`). Record `example.com` có location-1 → giá trị `1.2.3.4`, location-2 → `5.6.7.8` (IP công khai của hai EC2).
- User A có IP thuộc CIDR của location-1 thì nhận `1.2.3.4`; user B thuộc location-2 thì nhận `5.6.7.8`.

**➕ Bổ sung**
| Policy | Dựa vào | Health check |
|---|---|---|
| Simple | Không | Không |
| Weighted | Trọng số | Có |
| Latency | Độ trễ tới Region | Có |
| Failover | Primary/secondary | Bắt buộc |
| Geolocation | Vị trí người dùng | Có (cần record Default) |
| Geoproximity | Vị trí + bias | Có (cần Traffic Flow) |
| Multi-Value | Nhiều giá trị khoẻ (tối đa 8) | Có |
| IP-based | CIDR của client | Có |

**Hiểu sâu hơn**
- Bạn tạo **CIDR collection** (gồm các CIDR block đặt tên là location), rồi mỗi record gắn một location. Có thêm record mặc định cho IP không khớp.
- Khác Geolocation: bạn *tự biết* dải IP của khách (ví dụ ISP, văn phòng) và quyết định đường đi chính xác, không nhờ AWS suy ra vị trí.

**Ví dụ**
```text
Location-1: 203.0.113.0/24  -> example.com A 1.2.3.4
Location-2: 198.51.100.0/24 -> example.com A 5.6.7.8
Default                     -> example.com A 9.9.9.9
```

**Tình huống thi**
Một ISP lớn với dải IP đã biết cần được chuyển tới endpoint cụ thể để giảm chi phí truyền dữ liệu. Đáp án: **IP-based routing**. Sai: Geolocation (không đảm bảo ISP cụ thể), Latency (không biết ISP).

**Mẹo chọn nhanh:** weight → Weighted; tốc độ → Latency; DR → Failover; quốc gia/luật → Geolocation; dịch traffic theo bias → Geoproximity; nhiều IP khoẻ → Multi-Value; theo CIDR → IP-based.

---

## Bài 76 – Route 53 - Part 2

### Slide 342 · Route 53 – Hosted Zones
![Slide 342](images/slide-0342.png)

**🎙️ Theo bài giảng**
- **Hosted zone** là container chứa các record định nghĩa cách định tuyến traffic tới domain và subdomain của nó. Có hai loại:
  - **Public hosted zone:** để Internet phân giải tên miền công khai.
  - **Private hosted zone:** chỉ phân giải được **từ bên trong VPC**; dùng để đặt URL private. Chỉ các **VPC được liên kết** với zone mới phân giải được record, và các VPC này có thể ở **account khác**.
- Có thể dùng **tên công khai** (ví dụ `example.com`) cho private hosted zone. Điều này dễ gây nhầm nhưng là tính năng thật, gọi là **split-view DNS**.

**➕ Bổ sung**
- **Hiểu sâu hơn:** hosted zone giống một "cuốn danh bạ" của một domain. Khi tạo zone, Route 53 cấp 4 name server (NS) riêng cho zone đó; bạn khai báo các record (A, AAAA, CNAME, Alias, MX...) vào đây. Public zone trả lời cho cả Internet. Private zone chỉ trả lời cho các VPC đã được **associate**, nên tên như `db.corp.internal` không lộ ra ngoài.
- **Ví dụ:** công ty có VPC production ở account A và VPC data ở account B. Tạo một private hosted zone `corp.internal` ở account A, rồi associate thêm VPC của account B. Với khác account, phải tạo authorization trước:
```
aws route53 create-vpc-association-authorization --hosted-zone-id Z123 --vpc VPCRegion=us-east-1,VPCId=vpc-bbb
aws route53 associate-vpc-with-hosted-zone --hosted-zone-id Z123 --vpc VPCRegion=us-east-1,VPCId=vpc-bbb   # chạy ở account B
```
- **Tình huống thi:** nhiều VPC ở nhiều account cần cùng phân giải `*.corp.internal`. Đáp án: một private hosted zone, associate các VPC (cả khác account). Sai: tạo public zone (lộ tên nội bộ), hoặc nhân bản zone ở mỗi account (khó đồng bộ).
- **Bẫy:** private hosted zone chỉ dùng được khi VPC bật `enableDnsSupport` và `enableDnsHostnames`; hosted zone là dịch vụ **global** nhưng việc associate VPC khai báo theo Region của VPC.

---

### Slide 343 · Route 53 – Public vs. Private Hosted Zones
![Slide 343](images/slide-0343.png)

**🎙️ Theo bài giảng**
- **Public hosted zone:** truy cập công khai; đích có thể là IP công khai của EC2, của application load balancer, một CloudFront distribution hay S3 bucket website.
- **Private hosted zone:** dùng trong VPC, trỏ tới **IP private** của EC2, của database instance, v.v. (ví dụ `api.example.internal` → `10.0.0.10`, `db.example.internal` → `10.0.0.35`).

**➕ Bổ sung**
- **Hiểu sâu hơn:** khác biệt cốt lõi là **ai hỏi được** và **giá trị trả về là gì**. Public zone đưa ra địa chỉ để người dùng Internet vào. Private zone đưa ra địa chỉ nội bộ để các tầng ứng dụng nói chuyện với nhau mà không đi qua Internet, và nếu IP đổi thì chỉ sửa một record.
- **Ví dụ:** web tier dùng `db.example.internal` thay vì hard-code `10.0.0.35`. Khi failover sang DB mới, chỉ cần đổi record.
```
Internet user -> www.example.com   (public zone)  -> ALB public
EC2 app       -> db.example.internal (private zone) -> 10.0.0.35
```
- **Tình huống thi:** ứng dụng cần tên ổn định cho DB nằm trong private subnet, không được truy cập từ Internet. Đáp án: record trong private hosted zone. Sai: public zone chứa IP private (vẫn lộ tên, và không resolve đúng trong VPC nếu có zone trùng tên).

| | Public | Private |
|---|---|---|
| Ai truy vấn được | Mọi nơi trên Internet | Chỉ VPC đã associate |
| Giá trị thường dùng | IP public, ALB, CloudFront, S3 website | IP private, endpoint nội bộ |
| Health check HTTP trực tiếp | Có | Không (dùng CloudWatch alarm) |

---

### Slide 344 · Route 53 Solution Architecture – Split-View DNS (Split-Horizon)
![Slide 344](images/slide-0344.png)

**🎙️ Theo bài giảng**
- Dùng khi muốn **cùng một tên miền cho cả mục đích nội bộ và bên ngoài**: public và private hosted zone có **cùng tên** (ví dụ `example.com`).
- Ví dụ một VPC có public hosted zone `example.com` và private hosted zone `example.com` liên kết với VPC, mỗi bên chứa record với giá trị khác nhau.
- Client **bên ngoài VPC** truy vấn `app.example.com`: tự động đi tới **public hosted zone** (không có quyền với private zone), nhận **IP công khai**, ví dụ của EC2 trong public subnet.
- Client bên ngoài truy vấn `db.example.com`: record này không có ở public zone và cũng không được chuyển sang private zone, nên nhận **phản hồi rỗng**. Record ở private zone không truy cập được từ Internet.
- Hệ thống **trong VPC** (ví dụ **WorkSpaces**) hỏi `app.example.com`: VPC liên kết private hosted zone nên nhận **IP private**, tới EC2 khác trong private subnet.
- Cùng truy vấn DNS từ hai nơi khác nhau trả về hai IP khác nhau, tới hai EC2 khác nhau.
- Lý do dùng: phục vụ **nội dung khác nhau** hoặc yêu cầu **xác thực khác nhau** cho người dùng nội bộ và bên ngoài, v.v.
- Có cả public và private hosted zone cho cùng domain hoàn toàn hợp lệ; có thể ra thi.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Resolver của VPC (địa chỉ VPC+2, ví dụ `10.0.0.2`) kiểm tra private hosted zone trước. Nếu VPC có private zone khớp tên miền, Resolver **chỉ** dùng zone đó và không hỏi tiếp public zone. Vì vậy record nào chỉ có ở public zone sẽ **không resolve được từ trong VPC**, trừ khi bạn tạo lại nó trong private zone.
- **Ví dụ:** `www.example.com` có ở cả hai zone: public trỏ ALB public, private trỏ ALB internal. Nhân viên nội bộ vào bằng IP private, khách vào bằng IP public. Nếu quên tạo `mail.example.com` trong private zone, nhân viên sẽ không phân giải được tên này dù Internet vẫn phân giải bình thường.
- **Tình huống thi:** công ty muốn người dùng nội bộ và bên ngoài cùng gõ `app.example.com` nhưng tới hai môi trường khác nhau. Đáp án: split-view DNS với hai hosted zone cùng tên. Sai: dùng routing policy geolocation (dựa vị trí địa lý, không phân biệt trong/ngoài VPC) hoặc đặt hai domain khác nhau.
- **Bẫy:** mất record "lọt" xuống public zone khi đã có private zone cùng tên: kết quả là NXDOMAIN/rỗng ở trong VPC.

---

### Slide 345 · Route 53 – Good to Know
![Slide 345](images/slide-0345.png)

**🎙️ Theo bài giảng**
- Private hosted zone với private DNS: trong VPC phải bật hai thiết lập **`enableDnsHostnames`** và **`enableDnsSupport`**.
- **DNSSEC** (DNS Security Extensions): giao thức bảo vệ traffic DNS, kiểm tra **tính toàn vẹn và nguồn gốc** dữ liệu DNS, chống tấn công **man-in-the-middle** ở tầng DNS.
- Route 53 hỗ trợ DNSSEC cho **đăng ký domain** và cho **DNSSEC signing**. **Chỉ dùng với public hosted zone.**
- **Registrar bên thứ ba:** mua domain ngoài AWS nhưng vẫn dùng Route 53 làm DNS; chỉ cần **cập nhật NS record ở registrar** trỏ về AWS.

**➕ Bổ sung**
- **Mẹo thi:** private zone không phân giải được → kiểm tra hai thiết lập DNS của VPC và zone đã liên kết đúng VPC chưa.
- **Hiểu sâu hơn:** `enableDnsSupport` cho phép VPC dùng Resolver tại địa chỉ VPC+2. `enableDnsHostnames` cấp DNS hostname cho instance. Thiếu một trong hai thì private zone không hoạt động. DNSSEC làm việc bằng chữ ký số: zone được ký bằng key (lưu trong **AWS KMS**, key asymmetric ở `us-east-1`), resolver có validate sẽ từ chối câu trả lời bị giả mạo. Với domain ngoài AWS, bước cuối là đặt **DS record** ở registrar.
- **Ví dụ (CLI kiểm tra):**
```
aws ec2 describe-vpc-attribute --vpc-id vpc-123 --attribute enableDnsSupport
aws ec2 modify-vpc-attribute   --vpc-id vpc-123 --enable-dns-hostnames
```
Mua `mysite.com` ở GoDaddy: tạo public hosted zone trong Route 53, chép 4 NS record sang GoDaddy. Từ đó Route 53 là DNS cho domain.
- **Tình huống thi:** yêu cầu chống giả mạo DNS cho `example.com` đang public. Đáp án: bật DNSSEC signing trên public hosted zone. Sai: DNSSEC trên private zone (không hỗ trợ), hoặc dùng Shield/WAF (không bảo vệ tính toàn vẹn DNS).
- **Bẫy:** đổi registrar ≠ đổi DNS service. Registrar giữ domain, còn NS record quyết định ai là DNS.

---

### Slide 346 · Route 53 – Health Checks
![Slide 346](images/slide-0346.png)

**🎙️ Theo bài giảng**
- Route 53 có **public health check**. Ví dụ hai ALB ở hai Region khác nhau: tạo hai health check, gắn vào các DNS record để có **DNS failover tự động**.
- Có 3 loại health check:
  1. Giám sát **sức khoẻ endpoint**: ứng dụng, server hoặc tài nguyên AWS khác.
  2. Giám sát **các health check khác**: **calculated health check**.
  3. Giám sát trực tiếp **CloudWatch alarm**: kiểm soát toàn diện vì làm gì với alarm cũng được, ví dụ ngưỡng alarm của DynamoDB, RDS hoặc custom metric; rất hữu ích cho **tài nguyên private**.
- Mọi health check đều xuất **CloudWatch metrics**.

**➕ Bổ sung**
- HTTP health check chỉ kiểm tra được tài nguyên công khai; với tài nguyên private dùng loại 3.
- **Hiểu sâu hơn:** health check không tự làm gì cả. Nó chỉ cho ra trạng thái Healthy/Unhealthy. Tác dụng chỉ xuất hiện khi bạn **gắn nó vào record** dùng routing policy failover, weighted, latency, geolocation... Record có health check unhealthy sẽ bị loại khỏi câu trả lời DNS.
- **Ví dụ:** ALB ở `us-east-1` (primary) và `eu-west-1` (secondary). Mỗi record gắn một health check. Primary lỗi → Route 53 chỉ trả IP của secondary.
```
User -> Route 53 -> (health check OK?) -> ALB us-east-1
                 \-> (fail)            -> ALB eu-west-1
```
- **Tình huống thi:** DB Aurora trong private subnet cần failover DNS theo health. Đáp án: CloudWatch alarm → health check. Sai: HTTP health check trực tiếp (health checker không vào được VPC), hoặc mở security group cho Internet (kém an toàn).

| Loại | Dùng khi |
|---|---|
| Endpoint | Tài nguyên có IP/domain public |
| Calculated | Gộp nhiều health check |
| CloudWatch alarm | Tài nguyên private, metric tùy chỉnh |

---

### Slide 347 · Route 53 – Calculated Health Checks
![Slide 347](images/slide-0347.png)

**🎙️ Theo bài giảng**
- Thầy chỉ nhắc tên loại health check này ở bài trước; nội dung theo slide: gộp kết quả nhiều health check con thành **một health check cha**.
- Dùng được **OR, AND, NOT**; theo dõi tối đa **255 child health check**; đặt bao nhiêu con cần đạt thì cha đạt.
- Use case: **bảo trì website** mà không làm mọi health check thất bại.

**➕ Bổ sung**
- Ví dụ tắt một số instance để bảo trì: cha vẫn "khoẻ" miễn còn đủ số con đạt.
- **Hiểu sâu hơn:** calculated health check giải quyết bài toán "một endpoint chết không có nghĩa cả dịch vụ chết". Bạn đặt ngưỡng, ví dụ cha đạt khi ít nhất 2/3 con đạt. Có thể dùng toán tử AND (tất cả phải tốt), OR (chỉ cần một), hoặc đếm số con tối thiểu.
- **Ví dụ:** website có 3 web server, mỗi server một child health check. Cha đặt "ít nhất 2 đạt". Khi bảo trì 1 server, cha vẫn healthy nên DNS không failover sang Region khác một cách không cần thiết.
- **Tình huống thi:** cần failover sang Region DR chỉ khi cả web tier lẫn API tier đều hỏng. Đáp án: calculated health check kết hợp các child bằng logic phù hợp. Sai: gắn riêng từng health check vào record (một thành phần hỏng đã kích hoạt failover).
- **Bẫy:** calculated health check chỉ gộp các health check, không tự kiểm tra endpoint. Tối đa 255 child.

---

## Bài 77 – Route 53 - Health Checks

### Slide 348 · Health Checks – Monitor an Endpoint
![Slide 348](images/slide-0348.png)

**🎙️ Theo bài giảng**
- Health check chủ yếu kiểm tra **tài nguyên công khai**, nhưng cũng có cách cho tài nguyên private (xem slide sau).
- Kịch bản: hai load balancer public ở hai Region, ứng dụng chạy sau cả hai (multi-region để high availability). Dùng Route 53 tạo DNS record (ví dụ kiểu latency) để người dùng vào MyDomain.com được chuyển tới LB gần nhất. Nếu một Region chết thì không được gửi người dùng tới đó: tạo health check cho từng LB (một ở `us-east-1`, một ở `eu-west-1`) và gắn vào các record để có **DNS failover tự động**.
- Ba loại health check: giám sát **endpoint** (ứng dụng, server, tài nguyên AWS khác); giám sát **health check khác** (calculated); giám sát **CloudWatch alarm** (kiểm soát nhiều hơn, hợp tài nguyên private). Health check có metric riêng xem được trong CloudWatch.
- **Cách health check endpoint chạy:**
  - Khoảng **15 health checker** từ khắp thế giới gửi request tới endpoint công khai theo đường dẫn bạn đặt (ví dụ `/health`).
  - Nhận **200 OK** (hoặc mã bạn định nghĩa) là khoẻ.
  - Đặt được **ngưỡng healthy/unhealthy** (mặc định **3**).
  - **Interval:** **30 giây** (thường) hoặc **10 giây** (fast health check, tốn phí hơn).
  - Giao thức: **HTTP, HTTPS, TCP**.
  - Nếu **hơn 18%** health checker báo khoẻ thì Route 53 coi là khoẻ, ngược lại là unhealthy.
  - Chọn được **các location** dùng cho health check.
  - Chỉ pass khi nhận mã **2xx hoặc 3xx**.
  - Với phản hồi dạng text, có thể kiểm tra **5.120 byte đầu** của response để tìm chuỗi cụ thể.
- Về mạng: health checker phải vào được ALB/endpoint của bạn, nên phải **cho phép request đến từ dải IP của Route 53 health checkers** (xem dải IP ở URL `https://ip-ranges.amazonaws.com/ip-ranges.json`).

**➕ Bổ sung**
- Kiểm tra security group/NACL/WAF không chặn dải IP của health checker, nếu không endpoint sẽ bị coi là unhealthy dù vẫn chạy tốt.
- **Hiểu sâu hơn:** mỗi health checker gửi request độc lập. Route 53 gom kết quả và chỉ cần trên 18% checker báo khoẻ là coi endpoint khoẻ. Nhờ vậy một vùng mạng của checker bị lỗi cục bộ không làm endpoint bị đánh dấu sai. Dùng đường dẫn nhẹ như `/health`, và nên để endpoint này kiểm tra cả phụ thuộc quan trọng nếu bạn muốn failover khi DB hỏng.
- **Ví dụ:** health check HTTPS, path `/health`, interval 30s, ngưỡng failure 3. Endpoint hỏng thì sau khoảng 3 lần × 30s ≈ 90s mới chuyển Unhealthy. Fast check 10s rút còn khoảng 30s nhưng tốn phí hơn. Sau đó DNS còn phải chờ **TTL** hết hạn ở phía client, nên đặt TTL thấp cho record failover.
```
aws route53 create-health-check --caller-reference r1 --health-check-config \
 Type=HTTPS,FullyQualifiedDomainName=app.example.com,ResourcePath=/health,RequestInterval=30,FailureThreshold=3
```
- **Tình huống thi:** health check luôn báo Unhealthy dù ALB chạy bình thường, ALB chỉ cho phép IP công ty. Đáp án: cho phép dải IP của Route 53 health checkers trong security group. Sai: tăng ngưỡng failure hoặc đổi Region.
- **Bẫy:** HTTP/HTTPS health check cần mã 2xx/3xx; 4xx/5xx là thất bại. Muốn kiểm tra nội dung, dùng "string matching" trong 5.120 byte đầu.

---

### Slide 349 · Health Checks – Private Hosted Zones
![Slide 349](images/slide-0349.png)

**🎙️ Theo bài giảng**
- **Calculated health check** (nhắc trong bài này): gộp kết quả nhiều health check thành một. Ví dụ ba EC2: tạo ba child health check, mỗi cái theo dõi một EC2; rồi parent health check định nghĩa trên các child, điều kiện kết hợp là **OR, AND hoặc NOT**. Theo dõi tối đa **255 child**, chỉ định bao nhiêu child phải đạt để parent đạt. Use case: **bảo trì website** mà không làm mọi health check thất bại.
- **Tài nguyên private:** các Route 53 health checker nằm trên mạng công khai, **ngoài VPC**, nên **không truy cập được endpoint private** (VPC private hay tài nguyên on-premises).
- Cách làm: tạo **CloudWatch metric** cho tài nguyên (ví dụ EC2 trong private subnet), tạo **CloudWatch alarm** trên metric, rồi gắn alarm vào health check. Khi alarm chuyển sang trạng thái ALARM thì health check tự động **unhealthy**.
- Đây là cách phổ biến nhất để có health check cho tài nguyên private.

**➕ Bổ sung**
- Health check theo dõi trạng thái alarm, không gọi tới tài nguyên, nên không cần mở đường vào VPC.
- **Hiểu sâu hơn:** chuỗi là `tài nguyên private → metric CloudWatch → alarm → Route 53 health check → DNS record`. Metric có thể là metric sẵn có (CPU, `StatusCheckFailed`, `DatabaseConnections`) hoặc custom metric do một script/Lambda trong VPC đẩy lên sau khi tự kiểm tra ứng dụng.
- **Ví dụ:** RDS trong private subnet. Alarm trên `DatabaseConnections < 1` hoặc custom metric `AppHealth = 0` trong 2 chu kỳ. Khi alarm vào ALARM, health check Unhealthy, record primary bị bỏ, DNS trả về record secondary.
- **Tình huống thi:** on-premises server qua Direct Connect cần failover DNS. Đáp án: monitor on-premises bằng custom metric/agent, tạo alarm, gắn vào health check. Sai: HTTP health check tới IP private, hoặc Lambda trong VPC gọi Route 53 để đổi record bằng tay (phức tạp, không cần thiết).
- **Bẫy:** khi alarm ở trạng thái `INSUFFICIENT_DATA`, bạn tự chọn health check coi là Healthy, Unhealthy hay giữ trạng thái cuối cùng; hãy chọn rõ khi metric có thể bị thiếu.

---

### Slide 350 · Health Checks Solution Architecture (RDS multi-region failover)
![Slide 350](images/slide-0350.png)

**🎙️ Theo bài giảng**
- Thầy không giảng riêng slide này; nội dung theo slide: **RDS chính ở `us-east-1`**, **read replica ở `us-west-2`** (sao chép **bất đồng bộ**).
- **Option 1:** một route `/health-db` kiểm tra DB, health check của Route 53 gọi **HTTP** vào route đó.
- **Option 2:** **CloudWatch alarm** gắn với health check.
- Khi có sự cố: alarm kích hoạt **CloudWatch event** (hoặc **SNS topic**) → **promote read replica** → **cập nhật DNS**.

**➕ Bổ sung**
- Promote read replica là thao tác **một chiều**; sao chép bất đồng bộ nên có thể mất ít dữ liệu gần nhất (RPO > 0).
- **Hiểu sâu hơn:** DNS chỉ chuyển người dùng. Việc làm cho DB ở Region mới **ghi được** là bước riêng: read replica mặc định chỉ đọc, phải promote. Vì vậy kiến trúc cần phần tự động hoá: alarm → SNS/EventBridge → Lambda gọi `promote-read-replica` → Lambda (hoặc cấu hình sẵn) cập nhật record DNS/endpoint ứng dụng.
- **Ví dụ:**
```
Health check Unhealthy -> CloudWatch alarm -> SNS -> Lambda
Lambda: aws rds promote-read-replica --db-instance-identifier db-usw2
        -> cập nhật Route 53 record db.example.com -> endpoint db-usw2
```
- **Tình huống thi:** RDS MySQL cần DR sang Region khác, RPO vài phút, chi phí thấp. Đáp án: cross-Region read replica + promote khi sự cố. Sai: Multi-AZ (chỉ bảo vệ trong một Region), snapshot copy thủ công (RTO dài).

| Lựa chọn | Phạm vi | Ghi chú |
|---|---|---|
| RDS Multi-AZ | 1 Region | Failover tự động, đồng bộ |
| Cross-Region read replica | Nhiều Region | Bất đồng bộ, promote thủ công/tự động hoá |
| Aurora Global Database | Nhiều Region | Độ trễ replication thường dưới 1 giây, failover nhanh hơn |

---

## Bài 78 – ARC Routing Controls & Failover Options

### Slide 351 · Amazon Application Recovery Controller (ARC)
![Slide 351](images/slide-0351.png)

**🎙️ Theo bài giảng**
- Mục tiêu: **phục hồi nhanh khi một AZ hoặc một Region lỗi**.
- **Zonal shift:** chuyển traffic **ra khỏi AZ hỏng**. **Autoshift:** AWS tự làm giúp. Dùng trong **cùng Region** (hệ thống đã multi-AZ từ trước).
- **Routing control:** các **công tắc bật/tắt** để chuyển DNS sang **Region khác** hoàn toàn. Ví dụ Region A tắt thì làm region switch, chuyển từ Region active sang **standby** (Region A sang Region B).
- Phần này do AWS thực hiện cho bạn.

**➕ Bổ sung**
| Thành phần | Phạm vi |
|---|---|
| Zonal Shift | Trong một Region |
| Routing Controls | Giữa các Region |
| Region Switch (theo slide) | Kế hoạch phục hồi chuyển cả ứng dụng sang Region khác |

- **Mẹo thi:** một AZ bị suy giảm, cần dời traffic nhanh → zonal shift. Chuyển Region có kiểm soát → routing control.
- **Hiểu sâu hơn:** ARC giải quyết việc "bấm nút failover" an toàn. Zonal shift báo cho load balancer được hỗ trợ (như ALB/NLB) ngừng gửi traffic tới một AZ trong thời gian giới hạn, nên không phải sửa kiến trúc. Với routing control, mỗi công tắc ON/OFF gắn với một health check của Route 53; các công tắc nằm trong **cluster ARC** gồm 5 endpoint ở nhiều Region, nên đổi trạng thái vẫn được ngay cả khi một Region sập. **Safety rules** ngăn bạn tắt cả hai Region cùng lúc.
- **Ví dụ:**
```
Route 53 record primary  -> health check <- routing control "us-east-1" = ON
Route 53 record secondary-> health check <- routing control "eu-west-1" = OFF
Sự cố: bật eu-west-1, tắt us-east-1 (qua API data plane của cluster)
```
- **Tình huống thi:** một AZ bị lỗi mạng từng phần, ứng dụng đã chạy ở 3 AZ sau ALB, cần dời traffic ngay không sửa code. Đáp án: ARC zonal shift. Sai: Route 53 failover (không đổi theo AZ), tắt instance thủ công (chậm, dễ sai).
- **Bẫy:** zonal shift chỉ dùng trong một Region; chuyển sang Region khác phải dùng routing control hoặc Region switch.

---

### Slide 352 · Route 53 vs Global Accelerator vs ARC
![Slide 352](images/slide-0352.png)

**🎙️ Theo bài giảng**
- Câu hỏi: Route 53, Global Accelerator và ARC khác nhau thế nào, dịch vụ nào chuyển người dùng sang Region khoẻ?
- **Kích hoạt:** Route 53 failover **tự động** nhờ health check; Global Accelerator **tự động** nhờ health của endpoint; ARC thì **bạn quyết định khi nào** làm.
- **Cách làm:**
  - Route 53: **đổi câu trả lời DNS**, có TTL nên phải chờ TTL hết hạn mới định tuyến lại.
  - Global Accelerator: không cần làm gì; dùng **anycast IP**, định tuyến lại ngay ở **edge**, **không đổi DNS**.
  - ARC: bạn **bật một công tắc**, rồi Route 53 gửi người dùng tới Region mới đang ON (vẫn là thay đổi DNS).
- **Chọn khi nào:** Route 53 failover cho failover DNS đơn giản. Global Accelerator khi cần failover **nhanh**, **IP tĩnh**, dùng **mạng AWS**. ARC cho **region switch có kiểm soát, đáng tin cậy** và **recovery plan**: thiên về DR, đầy đủ tính năng hơn.

**➕ Bổ sung**
| | Route 53 failover | Global Accelerator | ARC |
|---|---|---|---|
| Kích hoạt | Tự động | Tự động | Bạn quyết định |
| Cách làm | Đổi DNS (TTL) | Đổi hướng tại edge | Bật/tắt công tắc |

- **Mẹo thi:** "Không chờ DNS TTL, IP không đổi" → Global Accelerator. "Cần con người bấm nút, tránh failover tự động sai" → ARC.
- **Hiểu sâu hơn:** DNS bị cache. Dù Route 53 đổi câu trả lời ngay, client và resolver trung gian giữ bản cũ đến khi hết TTL, và một số client còn bỏ qua TTL. Global Accelerator tránh vấn đề này vì client luôn nói chuyện với 2 IP anycast cố định; AWS đổi đường đi ở edge trong mạng của mình.
- **Ví dụ:** ứng dụng game cần IP cố định để đưa vào whitelist firewall của khách hàng và failover dưới 1 phút. Chọn Global Accelerator, endpoint là ALB ở hai Region. Còn công ty tài chính cần diễn tập DR và chỉ chuyển Region khi ban điều hành duyệt: chọn ARC.
- **Tình huống thi:** khách hàng không thể đổi IP whitelist, muốn failover multi-Region nhanh. Đáp án: Global Accelerator. Sai: Route 53 failover (IP đổi, chờ TTL), CloudFront (cache nội dung, không giữ IP tĩnh cho TCP/UDP tuỳ ý).
- **Bẫy:** ARC không thay thế Route 53, nó điều khiển các health check mà Route 53 dùng. Hai dịch vụ đi cùng nhau.

---

## Bài 79 – Route 53 - Resolvers & Hybrid DNS

### Slide 353 · Route 53 – Hybrid DNS
![Slide 353](images/slide-0353.png)

**🎙️ Theo bài giảng**
- Đây là use case nâng cao rất hay ra thi: **hybrid DNS**.
- Trong Region có **Route 53 Resolver**. Mặc định nó tự trả lời các truy vấn DNS cho: **tên miền local của EC2 instance** (ví dụ `ec2-192-0-2-44.compute-1.amazonaws.com`), **record trong private hosted zone**, và **record trên public name server** (public hosted zone hay bất kỳ name server công khai nào).
- Muốn phân giải DNS giữa VPC và **mạng riêng khác có DNS resolver riêng** thì cần **hybrid DNS**. Mạng khác đó có thể là **VPC được peer**, hoặc **mạng on-premises** nối vào VPC qua **Direct Connect hoặc AWS VPN**.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Route 53 Resolver (VPC+2) chỉ biết zone của AWS và DNS công khai. Nó không biết `server1.corp.local` ở data center. Ngược lại, DNS on-premises không biết private hosted zone của AWS. Hybrid DNS "bắc cầu" hai bên bằng endpoint và rule, để mỗi bên hỏi được bên kia mà không phải tự chạy DNS server trên EC2.
- **Ví dụ:** doanh nghiệp đang chuyển dần lên AWS. App trên EC2 cần gọi `erp.corp.local` (on-premises). Server on-premises cần gọi `api.aws.private` (private zone). Cần cả hai chiều.
```
On-prem DNS <--(inbound endpoint)-- hỏi tên AWS
On-prem DNS <--(outbound endpoint + rule)-- EC2 hỏi tên on-prem
        nối bằng Direct Connect / Site-to-Site VPN
```
- **Tình huống thi:** hai chiều phân giải tên giữa on-premises và VPC, không muốn quản lý DNS server tự dựng. Đáp án: Route 53 Resolver inbound + outbound endpoint với forwarding rule. Sai: chạy BIND trên EC2 (tăng vận hành), sửa file hosts (không scale).
- **Bẫy:** cần có kết nối mạng (VPN/DX) trước; endpoint không tự tạo đường kết nối.

---

### Slide 354 · Route 53 – Resolver Endpoints
![Slide 354](images/slide-0354.png)

**🎙️ Theo bài giảng**
- **Inbound endpoint:** cho phép **DNS resolver trên mạng ngoài** (on-premises) **forward truy vấn tới Route 53 Resolver** và nhận câu trả lời. Nhờ đó resolve được tên miền của tài nguyên AWS (EC2) và record trong **private hosted zone** của Route 53.
- **Outbound endpoint:** Route 53 Resolver **forward có điều kiện** truy vấn DNS tới **resolver on-premises**. Dùng **resolver rules** để chỉ định forward.
- Endpoint gắn với **một hay nhiều VPC trong cùng Region**, tạo ở **hai AZ** để high availability.
- Mỗi endpoint chịu khoảng **10.000 truy vấn/giây trên mỗi địa chỉ IP**; cần thêm thì tạo thêm IP.
- Trước đây người ta phải tự chạy DNS resolver trên AWS rồi nối với resolver on-premises; giờ endpoint được AWS quản lý, không cần nữa.

**➕ Bổ sung**
- **Hiểu sâu hơn:** mỗi endpoint thực chất là một nhóm **ENI** trong subnet của bạn, mỗi ENI có IP private và security group. Inbound endpoint là "cửa vào" cho truy vấn từ ngoài. Outbound endpoint là "cửa ra" mà Resolver dùng để gửi truy vấn đi, nguồn của truy vấn là IP của ENI đó. Security group cần mở **UDP/TCP 53**.
- **Ví dụ:** tạo inbound endpoint ở 2 subnet (2 AZ). Firewall on-premises phải cho phép UDP/TCP 53 tới hai IP của endpoint. Với outbound, firewall on-premises phải cho phép nguồn là IP các ENI của outbound endpoint.
- **Tình huống thi:** cần phân giải tên giữa on-premises và AWS, ưu tiên HA, ít vận hành. Đáp án: endpoint với ít nhất 2 IP ở 2 AZ khác nhau. Sai: một IP duy nhất (single point of failure), DNS server EC2 tự quản.

| | Inbound | Outbound |
|---|---|---|
| Hướng truy vấn | On-prem → AWS | AWS → On-prem |
| Cần rule? | Không (cấu hình ở DNS on-prem) | Có (forwarding rule) |
| Phân giải được | Private hosted zone, tên EC2 | Tên miền on-prem |

---

### Slide 355 · Route 53 – Resolver Inbound Endpoints
![Slide 355](images/slide-0355.png)

**🎙️ Theo bài giảng**
- Ví dụ: EC2 trong VPC (`us-east-1`), private hosted zone `aws.private`, EC2 có tên `app.aws.private` (CNAME hay A record tới IP private, không quan trọng). On-premises có server `web.onpremise.private` muốn truy cập EC2 này. Hai bên nối bằng **VPN hoặc Direct Connect**; on-premises có DNS resolver cho zone `onpremise.private`.
- Thiết lập: tạo **Resolver inbound endpoint** (phía sau có **2 ENI** cho HA, mỗi ENI một IP private, ví dụ `10.0.0.10` và `10.0.1.10`).
- Trên DNS resolver on-premises, cấu hình: với domain **`aws.private` thì forward tới hai IP này**.
- Luồng: server hỏi `app.aws.private?` → resolver on-premises thấy khớp domain đã cấu hình, forward tới IP của inbound endpoint → endpoint nối tới Route 53 Resolver → tra cứu private hosted zone → trả kết quả.
- Gọi là **inbound** vì truy vấn đi từ ngoài vào AWS (on-premises → AWS).

**➕ Bổ sung**
- **Hiểu sâu hơn:** DNS on-premises không có dữ liệu về `aws.private`, nên admin cấu hình **conditional forwarder**: "mọi truy vấn của `aws.private` gửi tới IP inbound endpoint". Không cần đổi gì ở phía AWS ngoài việc tạo endpoint và mở security group.
- **Ví dụ (cấu hình forwarder kiểu BIND):**
```
zone "aws.private" {
  type forward;
  forwarders { 10.0.0.10; 10.0.1.10; };
};
```
Luồng: `web.onpremise.private -> DNS on-prem -> 10.0.0.10 (ENI) -> Route 53 Resolver -> private zone aws.private -> IP private của app`.
- **Tình huống thi:** server on-premises cần phân giải `app.aws.private` qua Direct Connect. Đáp án: Resolver **inbound** endpoint + forwarder trên DNS on-prem. Sai: outbound endpoint (sai chiều), public hosted zone (không phải tên private).
- **Bẫy:** nhớ chiều theo **hướng truy vấn**: ai hỏi → ai trả lời. Chữ "inbound" là vào AWS.

---

### Slide 356 · Route 53 – Resolver Outbound Endpoints
![Slide 356](images/slide-0356.png)

**🎙️ Theo bài giảng**
- Cùng thiết lập nhưng **chiều ngược lại**: EC2 muốn phân giải tên on-premises, ví dụ `web.onprem.private`.
- EC2 hỏi Route 53 Resolver; ta tạo **Resolver outbound endpoint** (2 ENI, ví dụ `10.0.0.20` và `10.0.1.20`) và một **forwarding rule**: với domain `onprem.private` thì target IP là IP của DNS resolver on-premises (ví dụ `172.16.0.10`).
- Route 53 Resolver gửi truy vấn qua endpoint tới DNS on-premises (qua VPN/DX hoặc NAT Gateway theo slide), nhận câu trả lời từ record của DNS on-premises.

**➕ Bổ sung**
- Bài toán hai chiều cần cả **inbound và outbound endpoint**.
- **Hiểu sâu hơn:** outbound endpoint luôn đi cùng **forwarding rule**. Rule nói "domain nào → gửi tới IP DNS nào". Rule phải được **associate với VPC** thì EC2 trong VPC đó mới được áp dụng. Truy vấn không khớp rule vẫn đi theo đường mặc định của Resolver.
- **Ví dụ:**
```
aws route53resolver create-resolver-rule --creator-request-id r1 \
  --rule-type FORWARD --domain-name onprem.private \
  --resolver-endpoint-id rslvr-out-123 --target-ips Ip=172.16.0.10,Port=53
aws route53resolver associate-resolver-rule --resolver-rule-id rslvr-rr-123 --vpc-id vpc-123
```
- **Tình huống thi:** EC2 phải phân giải `db.onprem.private` ở data center nối bằng VPN. Đáp án: outbound endpoint + forwarding rule tới DNS on-prem, associate với VPC. Sai: inbound endpoint, hoặc sửa `/etc/resolv.conf` trên từng instance (khó quản lý, mất khi đổi AMI).
- **Bẫy:** traffic DNS tới target vẫn cần đường mạng (VPN/DX) và firewall mở cổng 53 từ IP của ENI outbound.

---

### Slide 357 · Route 53 – Resolver Rules
![Slide 357](images/slide-0357.png)

**🎙️ Theo bài giảng**
- Resolver rules quy định cách **forward truy vấn DNS trên mạng của bạn**; outbound endpoint dùng một bộ rule.
- **Conditional forwarding rule (forwarding rule):** truy vấn thuộc một domain cụ thể (và subdomain) thì chuyển tới các target IP. Ví dụ `example.com` hoặc `acme.example.com` có target IP riêng.
- **System rule:** ghi đè hành vi, ví dụ **với một subdomain thì không dùng forwarding rule** (như không forward `acme.example.com`).
- **Auto-defined system rules:** dành cho domain được phân giải nội bộ, như tên nội bộ của AWS hoặc private hosted zone (ví dụ `compute.amazonaws.com`, `ec2.internal`).
- Nhiều rule khớp thì Route 53 Resolver chọn **rule khớp cụ thể nhất**.
- Resolver rules **chia sẻ giữa các account bằng AWS RAM**, quản lý tập trung ở một account riêng; nhiều VPC gửi truy vấn tới target IP định nghĩa trong rule.
- Nhớ: **inbound và outbound endpoint thường dùng cùng nhau** cho traffic vào/ra giữa DNS AWS và on-premises; kỳ thi chắc chắn hỏi.

**➕ Bổ sung**
- **Hiểu sâu hơn:** có một account trung tâm (network/shared services) sở hữu outbound endpoint và rule, rồi **chia sẻ rule bằng AWS RAM** tới các account khác. Account nhận chỉ cần associate rule với VPC của mình, không phải tạo endpoint riêng. Nhờ đó giảm số endpoint (mỗi endpoint tốn phí theo ENI) và chuẩn hoá cấu hình DNS.
- **Ví dụ:** 20 account workload cùng cần `corp.example.com` → DNS on-prem `172.16.0.10`. Account network tạo 1 outbound endpoint và 1 rule FORWARD, share qua RAM cho Organization. Mỗi account associate rule vào VPC của họ.
- **Tình huống thi:** tập trung hoá phân giải DNS hybrid cho nhiều account, giảm vận hành. Đáp án: endpoint ở account trung tâm + chia sẻ resolver rule bằng RAM. Sai: tạo endpoint ở từng account (tốn phí, khó quản), VPC peering để chuyển tiếp DNS (peering không chuyển truy vấn Resolver theo cách đó).

| Loại rule | Ý nghĩa |
|---|---|
| Forward | Gửi domain tới target IP |
| System | Không forward một domain/subdomain cụ thể (dùng resolver mặc định) |
| Auto-defined | AWS tạo sẵn cho tên nội bộ |
- **Bẫy:** rule khớp cụ thể nhất thắng: `acme.example.com` thắng `example.com`.

---

### Slide 358 · Route 53 – DNS Query Logging & Resolver Query Logging
![Slide 358](images/slide-0358.png)

**🎙️ Theo bài giảng**
- Mục đích: xem tên miền nào được truy vấn và từ đâu.
- **Public DNS query logging:** truy vấn Internet tới **public hosted zone**; ghi vào **CloudWatch Logs**, và **chỉ ở `us-east-1`**.
- **Resolver query logging:** truy vấn từ **VPC và resolver endpoint** của bạn (ví dụ EC2 trong private subnet gọi dịch vụ nội bộ); ghi được vào **CloudWatch Logs, Amazon S3 hoặc Amazon Data Firehose**.
- Chia sẻ cấu hình sang account khác bằng **AWS RAM**.

**➕ Bổ sung**
- **Hiểu sâu hơn:** hai loại log trả lời hai câu hỏi khác nhau. Public DNS query logging cho biết **ai trên Internet** hỏi domain của bạn (số liệu về traffic công khai). Resolver query logging cho biết **tài nguyên nào trong VPC** hỏi tên gì, kể cả truy vấn tới on-premises qua endpoint. Cái sau hữu ích cho điều tra bảo mật (instance nào hỏi domain lạ).
- **Ví dụ:** bật Resolver query logging cho VPC, đích S3 bucket rồi phân tích bằng Athena để tìm các domain độc hại bị truy vấn. Mỗi bản ghi có các trường như tên truy vấn, loại record, IP nguồn, mã phản hồi.
- **Tình huống thi:** cần biết instance trong VPC nào truy vấn domain đáng ngờ. Đáp án: Resolver query logging. Sai: public DNS query logging (chỉ cho public zone), VPC Flow Logs (không thấy tên miền, chỉ thấy IP/cổng).

| | Public DNS query logging | Resolver query logging |
|---|---|---|
| Phạm vi | Public hosted zone | VPC, resolver endpoint |
| Đích | CloudWatch Logs (`us-east-1`) | CloudWatch Logs, S3, Firehose |

---

### Slide 359 · Route 53 – Resolver DNS Firewall
![Slide 359](images/slide-0359.png)

**🎙️ Theo bài giảng**
- Firewall managed để **lọc các truy vấn DNS đi ra** qua Route 53 Resolver.
- Ví dụ: EC2 truy vấn `example.com`, Resolver đi qua DNS Firewall; nếu bạn cấu hình chặn, request bị **block** và trả về **không có dữ liệu (NODATA)**.
- Dùng được **block list** tên miền độc hại hoặc **allow list** tên miền tin cậy.
- Use case: ngăn ứng dụng bị xâm nhập trong VPC gửi dữ liệu ra ngoài qua DNS tới domain độc hại, tức tấn công **DNS exfiltration**.
- Quản lý và cấu hình được từ **AWS Firewall Manager**.
- Log gửi tới **CloudWatch Logs** và **Route 53 Resolver Query Logs**.
- Thầy đánh giá: là tính năng bảo mật cần biết, khá quan trọng ở kỳ thi.

**➕ Bổ sung**
- **Hiểu sâu hơn:** kẻ tấn công trong một instance bị xâm nhập có thể mã hoá dữ liệu vào tên miền (ví dụ `c2VjcmV0.evil.com`) rồi gửi truy vấn DNS để đưa dữ liệu ra, vì DNS thường không bị chặn bởi security group. DNS Firewall kiểm tra truy vấn **trước khi** Resolver xử lý, theo **rule group** gồm các rule: ALLOW, ALERT (chỉ ghi log) hoặc BLOCK. Rule group gắn vào VPC. Có thể dùng danh sách domain do AWS quản lý (managed domain lists) hoặc danh sách của bạn.
- **Ví dụ:** rule group gồm: 1) ALLOW `*.example.com`; 2) BLOCK danh sách managed malware; 3) BLOCK tất cả còn lại (chế độ allow-list chặt). Hành động BLOCK có thể trả NODATA, NXDOMAIN hoặc một CNAME tới trang cảnh báo.
- **Tình huống thi:** chặn DNS exfiltration từ VPC và quản lý tập trung cho cả Organization. Đáp án: Route 53 Resolver DNS Firewall + AWS Firewall Manager. Sai: Security group/NACL (không lọc theo tên miền), Network Firewall chỉ khi cần lọc sâu traffic, còn WAF chỉ bảo vệ HTTP vào ứng dụng.
- **Bẫy:** DNS Firewall chỉ lọc truy vấn qua Route 53 Resolver. Instance dùng DNS server bên ngoài (hard-code `8.8.8.8` qua Internet) không đi qua nó.

---

## Bài 80 – AWS Global Accelerator

### Slide 360 · AWS Global Accelerator
![Slide 360](images/slide-0360.png)

**🎙️ Theo bài giảng**
- Global Accelerator dùng **mạng nội bộ của AWS** để định tuyến tới ứng dụng, thông qua **2 IP Anycast** được tạo cho ứng dụng.
- Anycast IP đưa traffic thẳng tới **edge location** trên khắp thế giới; từ edge, traffic đi tới ứng dụng bằng mạng nội bộ của AWS.
- Ví dụ: ứng dụng có **ALB công khai ở Ấn Độ**, client ở Úc, Mỹ, Châu Âu. Client dùng Anycast IP, được chuyển tới edge location gần nhất, rồi từ edge đi riêng trên mạng AWS tới endpoint.

**➕ Bổ sung**
- Tránh phần lớn đường Internet công cộng nên độ trễ và độ ổn định tốt hơn.
- **Hiểu sâu hơn:** Internet công cộng đi qua nhiều ISP, mỗi chặng (hop) có thể nghẽn hoặc đổi đường. Global Accelerator cho client vào mạng backbone của AWS ở edge location gần nhất, sau đó traffic đi trên đường riêng của AWS tới Region. Hai IP là **anycast tĩnh**: cùng một IP được quảng bá từ nhiều edge, mạng tự đưa client tới edge gần nhất. IP này không đổi dù bạn thêm, bớt hay thay endpoint phía sau.
- **Ví dụ:** Công ty game có server ở `ap-south-1`, người chơi ở Sydney. Trước đây ping dao động vì đi Internet công cộng. Sau khi dùng Global Accelerator: Sydney -> edge Sydney -> backbone AWS -> NLB ở Mumbai. Ping thấp và ổn định hơn.
```
Client -> Anycast IP -> Edge gần nhất -> Mạng AWS -> ALB/NLB/EC2 (Region)
```
- **Tình huống thi:** Ứng dụng ở một Region, người dùng toàn cầu than độ trễ cao và không ổn định, yêu cầu **không đổi kiến trúc ứng dụng** và không cache được. **Đáp án: Global Accelerator.** Route 53 latency routing chỉ trả về IP khác nhau, không cải thiện đường đi. Chỉ tăng kích cỡ EC2 không giải quyết độ trễ mạng.
- **Bẫy:** Global Accelerator **không cache** nội dung. Nó là dịch vụ tầng mạng (layer 4), tính tiền theo giờ cộng phí truyền dữ liệu.

---

### Slide 361 · AWS Global Accelerator (features)
![Slide 361](images/slide-0361.png)

**🎙️ Theo bài giảng**
- Endpoint: **Elastic IP, EC2 instance, ALB, NLB**, công khai hoặc private.
- Hỗ trợ **client IP address preservation**, **trừ endpoint là Elastic IP**.
- **Hiệu năng ổn định:** định tuyến độ trễ thấp nhất qua mạng AWS; IP tĩnh nên **không có vấn đề cache phía client**.
- **Health check:** endpoint unhealthy thì **failover dưới 1 phút**, rất tốt cho DR. Failover cũng chạy khi **cả Region suy giảm**, không phải chờ DNS TTL vì định tuyến dựa trên hai IP cố định đã cấp.
- **Bảo mật:** chỉ cần **allow-list 2 IP** ở firewall. Có **bảo vệ DDoS bằng AWS Shield**.

**➕ Bổ sung**
- **Mẹo thi:** IP tĩnh toàn cầu, khách allow-list IP, failover nhanh → Global Accelerator.
- **Hiểu sâu hơn:** DNS failover phụ thuộc TTL và resolver cache của client, nên có thể mất vài phút. Global Accelerator giữ nguyên 2 IP, chỉ đổi đường đi bên trong mạng AWS khi health check fail, nên client không cần resolve lại. Client IP preservation nghĩa là backend thấy IP thật của client (hữu ích cho log, geo-block), nhưng với Elastic IP endpoint thì không có.
- **Ví dụ:** Ngân hàng đối tác chỉ cho phép kết nối tới 2 IP đã đăng ký. Dùng ALB thì IP đổi theo thời gian. Dùng Global Accelerator: đưa 2 IP tĩnh cho đối tác, phía sau thêm ALB ở nhiều Region mà không phải báo lại.
- **Tình huống thi:** Khách yêu cầu allow-list IP cố định, ứng dụng chạy ALB ở 2 Region, cần failover dưới 1 phút. **Đáp án: Global Accelerator** với 2 endpoint group. Route 53 failover bị TTL. Gắn Elastic IP vào ALB là không được (ALB không hỗ trợ Elastic IP trực tiếp).
- **So sánh:**

| | Route 53 failover | Global Accelerator |
|---|---|---|
| IP | Thay đổi theo record | 2 IP tĩnh |
| Failover | Phụ thuộc TTL/cache | Dưới 1 phút, không cần DNS |
| Giao thức | DNS (tầng DNS) | TCP/UDP |

---

### Slide 362 · Global Accelerator – Traffic Dials & Endpoint Weights
![Slide 362](images/slide-0362.png)

**🎙️ Theo bài giảng**
- Dịch chuyển traffic bằng **traffic dial** và **endpoint weight**, **không bị trễ do DNS cache**, vì dựa vào hai IP anycast tĩnh và mạng nội bộ AWS để route tới các Region.
- **Traffic dial** (theo Region): đặt phần trăm traffic mỗi Region nhận. Ví dụ `us-east-1` dial 100%, `eu-west-1` dial 0%; đặt tuỳ ý, số Region tuỳ ý.
- Trong mỗi Region có các **endpoint**, mỗi endpoint có **weight**. Ví dụ ALB Blue weight 90, ALB Green weight 10.
- Cho phép: **blue/green test**, **canary deployment**, **di chuyển Region** bằng cách đổi dial. Muốn rút hết traffic khỏi một Region thì đặt dial **0%**.

**➕ Bổ sung**
- Theo slide: mỗi Region là một **endpoint group**, dial 0–100%, weight 0–255.
- **Hiểu sâu hơn:** Có hai tầng điều khiển. Tầng 1 là **traffic dial** ở endpoint group (Region): quyết định Region nhận bao nhiêu % traffic. Tầng 2 là **weight** của từng endpoint trong một Region: chia traffic giữa các endpoint. Vì đổi cấu hình trong Global Accelerator có hiệu lực qua mạng AWS, không có DNS cache nên chuyển rất nhanh.
- **Ví dụ:** Di chuyển ứng dụng từ `us-east-1` sang `eu-west-1`:
  1. Dial `us-east-1` = 90, `eu-west-1` = 10, quan sát lỗi.
  2. Tăng dần 50/50, rồi 0/100.
  3. Xong thì để `us-east-1` = 0 và gỡ bỏ.
- Blue/green trong một Region: ALB-Blue weight 90, ALB-Green weight 10, nếu Green lỗi thì chỉnh lại weight.
- **Tình huống thi:** Cần canary release cho ứng dụng đa Region mà **không bị trễ do DNS TTL**. **Đáp án: Global Accelerator traffic dial/weight.** Route 53 weighted routing bị cache DNS nên chuyển không tức thời.
- **Bẫy:** Dial = 0 không xóa endpoint, chỉ ngừng gửi traffic. Health check vẫn chạy.

---

### Slide 363 · AWS Global Accelerator vs CloudFront
![Slide 363](images/slide-0363.png)

**🎙️ Theo bài giảng**
- Giống nhau: đều dùng **mạng toàn cầu của AWS** và **edge location**, đều tích hợp **AWS Shield** chống DDoS.
- **CloudFront:** cache nội dung tại edge (ảnh, video) hoặc nội dung động (**API acceleration, dynamic site delivery**); toàn bộ nội dung được phục vụ tại edge.
- **Global Accelerator:** cải thiện hiệu năng chung cho nhiều loại ứng dụng, không chỉ HTTP mà cả **TCP và UDP**; **proxy packet** từ edge tới ứng dụng chạy ở bất kỳ đâu trong mạng AWS.
- Hợp cho use case **không phải HTTP**: game (UDP), IoT (MQTT), VoIP. Cũng hợp cho use case HTTP cần **IP tĩnh**, hoặc cần **failover Region nhanh và xác định**.

**➕ Bổ sung**
- **Mẹo thi:** cache được → CloudFront. Không phải HTTP, hoặc cần IP tĩnh/failover nhanh → Global Accelerator.
- **Hiểu sâu hơn:** CloudFront là CDN: nếu nội dung có trong cache tại edge thì trả luôn, không cần về origin. Global Accelerator không lưu gì, chỉ chuyển tiếp (proxy) gói tin từ edge tới endpoint qua mạng AWS. Vì vậy GA hợp với traffic không cache được hoặc không phải HTTP.
- **Ví dụ:** Trang tin tức có ảnh/video → CloudFront. Game FPS dùng UDP, ứng dụng VoIP, broker MQTT cho IoT → Global Accelerator. API HTTP động của khách yêu cầu IP cố định → GA (CloudFront không cho IP tĩnh).
- **Tình huống thi:** Ứng dụng realtime dùng UDP cho người dùng toàn cầu, cần giảm độ trễ. **Đáp án: Global Accelerator.** CloudFront chỉ hỗ trợ HTTP/HTTPS (và WebSocket), nên sai. Route 53 không đổi đường đi của gói tin.
- **So sánh:**

| | CloudFront | Global Accelerator |
|---|---|---|
| Giao thức | HTTP/HTTPS, WebSocket | TCP, UDP |
| Cache | Có | Không |
| IP | Nhiều IP, đổi theo thời gian | 2 IP anycast tĩnh |
| Failover | Origin group | Health check endpoint, dưới 1 phút |
| Shield | Có | Có |

---

## Bài 81 – Comparison of Solutions Architecture

### Slide 364 · Solution Architecture Comparisons
![Slide 364](images/slide-0364.png)

**🎙️ Theo bài giảng**
- Lùi lại để so sánh các lựa chọn kiến trúc, chỉ xét tầng web và tầng ứng dụng.
- Danh sách so sánh: EC2 với Elastic IP riêng; EC2 với Route 53; ALB + ASG; ALB + ECS trên EC2; ALB + ECS trên Fargate; ALB + Lambda; API Gateway + Lambda; API Gateway + dịch vụ AWS; API Gateway + HTTP backend (ví dụ ALB).

**➕ Bổ sung**
- **Hiểu sâu hơn:** Đề SAP hiếm khi hỏi "dịch vụ này là gì", mà hỏi "chọn kiến trúc nào cho ràng buộc này". Hãy đọc ràng buộc theo các trục: cần scale không, ai quản lý server, có cần Docker/runtime riêng không, tốc độ scale, chi phí, tính năng API (auth, throttle).
- **Cách nhớ nhanh:** từ trái sang phải là từ "tự quản lý nhiều" tới "serverless":
```
EC2+EIP -> EC2+Route53 -> ALB+ASG -> ALB+ECS(EC2) -> ALB+Fargate -> ALB+Lambda -> API GW+Lambda
```
- **Bẫy:** Đáp án "serverless nhất" không phải lúc nào cũng đúng. Nếu đề nói ứng dụng cần Docker có sẵn, hoặc chạy lâu hơn 15 phút, Lambda bị loại.

---

### Slide 365 · EC2 with Elastic IP
![Slide 365](images/slide-0365.png)

**🎙️ Theo bài giảng**
- Người dùng truy cập EC2 công khai có **Elastic IP** gắn vào. Cần failover: có **instance standby**; khi DR thì **chuyển Elastic IP** sang EC2 thứ hai, người dùng tự được chuyển hướng vì vẫn dùng cùng Elastic IP.
- Ưu: **failover nhanh**, client không thấy sự thay đổi, hữu ích khi client chỉ resolve bằng **IP công khai tĩnh**; **rẻ**.
- Nhược: **không scale**, vì tại một thời điểm chỉ một EC2 phục vụ traffic.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Elastic IP là IP công khai tĩnh gắn vào tài khoản, có thể **remap** từ instance này sang instance khác. Failover chỉ là đổi gắn EIP, client không cần biết. Đây là mô hình active/passive: một instance chạy, một instance chờ.
- **Ví dụ:** Lệnh remap trong script failover (Lambda hoặc EC2 monitor):
```
aws ec2 associate-address --allocation-id eipalloc-0abc123 \
  --instance-id i-0standby123 --allow-reassociation
```
- **Tình huống thi:** Đối tác chỉ gọi tới một IP cố định duy nhất, ứng dụng nhỏ, cần failover nhanh và chi phí thấp. **Đáp án: standby EC2 + remap Elastic IP.** ASG/ALB phức tạp và tốn hơn không cần thiết.
- **Bẫy:** EIP không giúp scale ngang. Mặc định EIP thuộc một Region, không dùng xuyên Region. EIP không gắn vào instance đang chạy (idle) bị tính phí.

---

### Slide 366 · Stateless web app - scaling horizontally
![Slide 366](images/slide-0366.png)

**🎙️ Theo bài giảng**
- Ví dụ 3 EC2 public, **không có Elastic IP**. Người dùng truy vấn DNS ở Route 53, nhận **A record** (TTL 1 giờ trong slide) rồi kết nối tới các EC2.
- Vấn đề: nếu một EC2 bị terminate, một phần người dùng không vào được ứng dụng.

**➕ Bổ sung**
- **Hiểu sâu hơn:** "Stateless" nghĩa là instance không giữ session hay dữ liệu cục bộ, nên request nào đến instance nào cũng được. Điều kiện này cho phép nhân bản ngang. Route 53 trả về nhiều IP; client chọn một IP và nhớ nó trong thời gian TTL.
- **Ví dụ:** Record `app.example.com` A có TTL 3600 trỏ tới 3 IP. EC2 số 2 chết. Client đã cache IP số 2 vẫn gọi vào đó và lỗi, đến khi cache hết hạn (tối đa 1 giờ). Ngay cả khi Route 53 health check đã gỡ IP đó khỏi câu trả lời.
- **Tình huống thi:** Hệ thống dùng nhiều EC2 public và Route 53, người dùng báo thỉnh thoảng lỗi sau khi instance bị thay. Nguyên nhân là **DNS TTL/cache phía client**, giải pháp là đặt ALB phía trước (health check ở LB, không cần chờ DNS). Chỉ hạ TTL thấp hơn chỉ giảm bớt chứ không loại bỏ vấn đề.

---

### Slide 367 · Stateless web app - scaling horizontally (DNS-based LB)
![Slide 367](images/slide-0367.png)

**🎙️ Theo bài giảng**
- Đây gọi là **DNS-based load balancing**: kết quả DNS khác nhau chia tải.
- Dùng được nhiều instance.
- **TTL của Route 53** khiến client có thể nhận thông tin **cũ**: dù có health check, cũng mất thời gian (ở đây có thể 1 giờ do TTL) mới chuyển người dùng sang instance đúng.
- Client có thể cần **logic xử lý lỗi phân giải hostname**, ví dụ truy vấn DNS lại để lấy kết quả mới thử URL khác.
- Thêm instance mới **chưa nhận đủ traffic ngay** do DNS TTL; phải chờ client mới resolve lại.
- Kiến trúc này được nhiều người chọn, chạy được nhưng không hoàn hảo.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Ở đây việc cân bằng tải nằm ở **client + DNS**, không phải ở một thiết bị LB. Vì vậy AWS không kiểm soát được client nào đang gọi instance nào. Mọi thay đổi (thêm/bớt instance) chỉ có tác dụng khi cache hết hạn.
- **Ví dụ:** Auto Scaling thêm 5 instance mới lúc 10:00. Nếu TTL là 300 giây, nhiều client cũ vẫn gọi 3 instance cũ tới 10:05 hoặc lâu hơn vì resolver trung gian cache lâu hơn TTL.
- **Tình huống thi:** "Giải pháp rẻ nhất cho ứng dụng nhỏ, chấp nhận không hoàn hảo, client có logic retry" thì DNS-based LB có thể chấp nhận. Nhưng khi đề nhấn mạnh **availability cao và failover nhanh**, chọn ALB.
- **So sánh:**

| | DNS-based (Route 53 nhiều IP) | ALB |
|---|---|---|
| Health check | Gián tiếp, chịu TTL | Trực tiếp, tức thời |
| Instance mới | Chậm nhận traffic | Nhận ngay |
| Chi phí | Không có phí LB | Có phí LB |

---

### Slide 368 · ALB + ASG
![Slide 368](images/slide-0368.png)

**🎙️ Theo bài giảng**
- Kiến trúc quen thuộc: Route 53 **alias record** trỏ tới **ALB**; ALB có **health check, multi-AZ**, chuyển traffic tới các instance (ví dụ 5 instance) trong **Auto Scaling group** trải 3 AZ.
- Ưu điểm:
  - Scale rất tốt, kiến trúc kinh điển.
  - Instance mới vào ASG **phục vụ ngay** vì LB route thẳng tới.
  - Người dùng **không bị gửi tới instance out-of-service** nhờ health check.
- Nhược điểm:
  - **Scale chậm**: cần chờ EC2 khởi động và chạy **user data bootstrap**; dùng **AMI dựng sẵn** giúp nhanh hơn. Cỡ vài phút, vẫn ổn với nhiều kiểu kiến trúc.
  - ALB co giãn nhưng **không xử lý được spike lớn đột ngột**, cần **pre-warm** nếu biết sắp có tải lớn.
  - Instance quá tải có thể **mất vài request**, client phải retry.
- **CloudWatch** dùng để scale ASG; có **cross-zone load balancing** để chia đều qua các AZ.
- Mẹo: **target utilization** (ví dụ CPU) nên trong khoảng **40% đến 70%** tuỳ ứng dụng.

**➕ Bổ sung**
- **Hiểu sâu hơn:** ALB nhận request, chọn một target healthy trong target group (round robin hoặc least outstanding requests), ASG thêm/bớt instance dựa trên metric CloudWatch. Hai thành phần độc lập: ASG đăng ký instance mới vào target group, ALB tự bắt đầu gửi traffic khi qua health check. Để giảm thời gian scale: dùng **golden AMI** có sẵn phần mềm, thay vì cài bằng user data lâu.
- **Ví dụ:** Target tracking policy giữ CPU trung bình 50%:
```
aws autoscaling put-scaling-policy --auto-scaling-group-name web-asg \
  --policy-name cpu50 --policy-type TargetTrackingScaling \
  --target-tracking-configuration '{"PredefinedMetricSpecification":{"PredefinedMetricType":"ASGAverageCPUUtilization"},"TargetValue":50.0}'
```
- **Tình huống thi:** Sự kiện bán hàng bắt đầu đúng giờ, lượng request tăng gấp 10 trong vài giây, ALB trả 503. **Đáp án:** nhờ AWS **pre-warm ALB** (liên hệ support) hoặc dùng scheduled scaling cho ASG trước sự kiện. Chỉ "bật thêm CPU alarm" quá chậm với spike đột ngột.
- **Bẫy:** Scale-out chậm vì khởi động EC2 + bootstrap. Muốn nhanh hơn thì dùng warm pool hoặc AMI dựng sẵn, không phải đổi sang ALB loại khác.

---

### Slide 369 · ALB + ECS on EC2 (backed by ASG)
![Slide 369](images/slide-0369.png)

**🎙️ Theo bài giảng**
- Rất giống ALB + ASG, **cùng các tính chất** ở trên, nhưng thay vì instance chạy ứng dụng trực tiếp thì chạy **ECS task** trên instance. Ứng dụng phải chạy trên **Docker**.
- Dùng ECS nên có **dynamic port mapping** để chạy nhiều task của cùng ứng dụng trên một EC2, giúp tận dụng EC2 tối đa.
- Khó khăn: **rất khó điều phối ECS service auto scaling cùng với ASG auto scaling**; có thể cần hai bộ rule scaling, một cho EC2 chạy task, một cho service chạy task.

**➕ Bổ sung**
- **Capacity provider** giúp giảm độ phức tạp phối hợp này.
- **Hiểu sâu hơn:** Có hai tầng scale: (1) số **task** của ECS service, (2) số **EC2** trong ASG để chứa task. Nếu task cần nhiều hơn chỗ trống, task sẽ pending vì không đủ EC2. Capacity provider gắn ASG với cluster và dùng **managed scaling** để tự tăng/giảm EC2 theo nhu cầu của task. **Dynamic port mapping**: container nhận cổng host ngẫu nhiên, ALB biết cổng đó qua target group, nên một EC2 chạy được nhiều task cùng ứng dụng.
- **Ví dụ:** Service `orders` cần 20 task, mỗi task 0.5 vCPU. ASG 3 EC2 (2 vCPU mỗi máy) chỉ chứa 12 task. Có capacity provider, ASG tự lên thêm EC2.
- **Tình huống thi:** Container cần chạy trên EC2 (ví dụ cần GPU hoặc daemon đặc biệt) và gặp lỗi task pending vì thiếu EC2. **Đáp án: ECS capacity provider với managed scaling.** Chuyển sang Fargate sai nếu đề yêu cầu EC2/GPU.
- **Bẫy:** Dynamic port mapping chỉ dùng với ALB/NLB (không dùng với Classic LB).

---

### Slide 370 · ALB + ECS on Fargate
![Slide 370](images/slide-0370.png)

**🎙️ Theo bài giảng**
- Giải pháp cho khó khăn trên: **ECS trên Fargate**. Không có ASG, không phải quản lý EC2; chỉ có Fargate với **service auto scaling**. Task được chạy tự động trên mạng AWS.
- Ứng dụng vẫn chạy trên **Docker**.
- Service auto scaling **dễ**.
- **Vào trạng thái phục vụ rất nhanh**, vì không cần khởi động EC2 trước, chỉ cần khởi động container.
- Vẫn **bị giới hạn bởi ALB** khi có spike đột ngột.
- Tầng ứng dụng là "serverless"; thầy thích gọi ALB là **"managed"** hơn là serverless vì nó scale không mượt bằng.
- Kiến trúc rất phổ biến, scale tốt, không cần quản lý, an toàn.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Fargate là compute engine không cần server: bạn khai báo CPU/RAM trong task definition, AWS chạy container và bạn không vá OS hay quản lý cluster. Mỗi task có ENI riêng (mode `awsvpc`) nên có security group riêng. Scale chỉ cần một chính sách trên service (Application Auto Scaling).
- **Ví dụ:** Công ty có 4 microservice Docker, đội nhỏ không muốn quản lý EC2: mỗi service là một ECS service Fargate, ALB định tuyến theo path (`/orders`, `/users`).
```
Client -> Route 53 -> ALB (path rules) -> ECS service (Fargate tasks, nhiều AZ)
```
- **Tình huống thi:** Ứng dụng container, đội muốn **giảm tối đa việc vận hành** và không muốn patch EC2. **Đáp án: ECS/EKS trên Fargate.** ECS trên EC2 vẫn phải quản lý instance; Lambda không phù hợp nếu ứng dụng đã đóng gói Docker chạy lâu.
- **So sánh:**

| | ECS on EC2 | ECS on Fargate |
|---|---|---|
| Quản lý máy | Bạn | AWS |
| Scale | Hai tầng (task + EC2) | Một tầng (task) |
| GPU/tuỳ biến OS | Có | Hạn chế |
| Giá | Trả EC2 (có thể rẻ hơn khi tải ổn định) | Trả theo vCPU/RAM mỗi giây |

---

### Slide 371 · ALB + Lambda
![Slide 371](images/slide-0371.png)

**🎙️ Theo bài giảng**
- Sang thế giới serverless: ALB có target group là **Lambda**.
- Bị giới hạn bởi **runtime của Lambda** (có runtime sẵn và custom runtime). Nếu cần Docker thì nên dùng ECS.
- **Scale liền mạch** nhờ Lambda. Nhớ giới hạn khoảng **1000 Lambda chạy đồng thời**.
- Cách đơn giản để mở Lambda ra **HTTP/HTTPS** mà không cần mọi tính năng API Gateway; **tiết kiệm chi phí** (thầy ước chừng 10 đến 20 lần), đổi lại mất tính năng của API Gateway.
- Kết hợp được với **WAF** để bảo mật ở ALB.
- Tốt cho **microservice lai**: ví dụ request này đi ECS (workload Docker), request khác đi Lambda (hàm đơn giản).
- Kiến trúc ít người biết nhưng rất hữu ích.

**➕ Bổ sung**
- **Hiểu sâu hơn:** ALB có thể đăng ký Lambda làm target. ALB chuyển request HTTP thành JSON sự kiện, Lambda trả JSON để ALB đổi lại thành HTTP response. Không cần tạo API Gateway. Với **path/host rule**, một ALB có thể gửi `/api` tới Lambda, `/app` tới ECS.
- **Ví dụ:** Rule trong ALB listener:
```
/report/*  -> target group Lambda (hàm nhỏ tạo báo cáo)
/*         -> target group ECS Fargate (ứng dụng chính)
```
- **Tình huống thi:** Cần mở Lambda qua HTTP, lưu lượng cao đều, **không cần** auth/throttle/API key của API Gateway, muốn chi phí thấp, đồng thời đã có ALB và WAF. **Đáp án: ALB + Lambda.** API Gateway tính tiền theo request nên đắt hơn khi traffic lớn.
- **Bẫy:** ALB không có throttling theo API key, không có caching như API Gateway. Body request/response của Lambda qua ALB có giới hạn (khoảng 1 MB), nên không dùng cho payload lớn.

---

### Slide 372 · API Gateway + Lambda
![Slide 372](images/slide-0372.png)

**🎙️ Theo bài giảng**
- Kiến trúc được biết nhiều hơn: **trả tiền theo request**, scale liền mạch, **hoàn toàn serverless**.
- **Soft limit:** **10.000 request/giây** cho API Gateway và **1000 Lambda chạy đồng thời**; cả hai có thể xin tăng.
- Vì có API Gateway nên có thêm tính năng: **xác thực, rate limiting, caching, API key** như đã học.
- **Cold start** của Lambda có thể làm tăng độ trễ một số request, nhất là khi nối chuỗi nhiều kiến trúc.
- Tích hợp đầy đủ với **X-Ray** nên có tracing toàn bộ request.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Đây là kiến trúc serverless chuẩn: API Gateway nhận request, kiểm tra auth (Cognito, Lambda authorizer, IAM), áp throttle, rồi gọi Lambda. Không có server nào để quản lý, và không trả tiền khi không có request. Cold start xuất hiện khi Lambda tạo môi trường mới; giảm bằng **provisioned concurrency**.
- **Ví dụ:** Ứng dụng mobile gọi `POST /orders` → API Gateway (Cognito authorizer, throttle 100 rps/key) → Lambda → DynamoDB.
```
Mobile -> API Gateway -> Lambda -> DynamoDB
```
- **Tình huống thi:** API có lưu lượng không đoán trước (0 tới hàng nghìn rps), muốn zero quản trị và chỉ trả tiền khi dùng, cần xác thực người dùng. **Đáp án: API Gateway + Cognito + Lambda.** EC2 + ASG cần quản lý và scale chậm.
- **Bẫy:** Hai giới hạn mềm (10.000 rps API Gateway, 1000 Lambda đồng thời) có thể xin tăng, nhưng nếu đề nói "burst cực lớn kéo dài" cần nhắc tới việc tăng quota hoặc đệm bằng SQS.

---

### Slide 373 · API Gateway + AWS Service (as a proxy)
![Slide 373](images/slide-0373.png)

**🎙️ Theo bài giảng**
- Kiến trúc "tạm ổn": client → API Gateway → Lambda → ví dụ đẩy message vào SQS.
- Kiến trúc **tốt hơn**: client → API Gateway **tích hợp thẳng với SQS** (PUT).
- Lý do: **độ trễ thấp hơn và rẻ hơn**; không gọi Lambda, không dùng **concurrent capacity** của Lambda, **không có custom code** phải bảo trì; mở API AWS một cách an toàn qua API Gateway đúng như mục đích thiết kế.
- Không chỉ SQS, còn **SNS, Step Functions**, v.v.
- Nhớ giới hạn **payload 10 MB**: có thể là vấn đề nếu dùng API Gateway làm proxy cho S3.

**➕ Bổ sung**
- **Hiểu sâu hơn:** API Gateway có **AWS service integration**: bạn gán một IAM role cho nó, rồi dùng mapping template (VTL) để biến request của client thành lệnh gọi API AWS (ví dụ `SendMessage` của SQS). Không có Lambda ở giữa, nên không tốn tiền Lambda, không có cold start và không có code để bảo trì.
- **Ví dụ:** Client `POST /messages` → API Gateway gọi trực tiếp SQS:
```
Client -> API Gateway (role: sqs:SendMessage) -> SQS queue -> worker xử lý sau
```
- **Tình huống thi:** Cần nhận request từ web, đưa vào hàng đợi, giảm tối đa chi phí và độ trễ, không muốn quản lý code. **Đáp án: API Gateway tích hợp trực tiếp SQS.** "API Gateway + Lambda + SQS" hoạt động nhưng thêm chi phí và thành phần.
- **Bẫy:** Muốn upload file lớn lên S3 qua API Gateway sẽ vướng 10 MB. Với file lớn, dùng **S3 pre-signed URL** để client upload thẳng.

---

### Slide 374 · API Gateway + HTTP backend (ex: ALB)
![Slide 374](images/slide-0374.png)

**🎙️ Theo bài giảng**
- Dùng khi muốn **tính năng của API Gateway** trên một **HTTP backend tuỳ ý**: xác thực, rate control, API key, caching...
- Có thể kết nối tới **server on-premises**, **ALB**, hoặc **dịch vụ HTTP của bên thứ ba**.
- Chốt bài: đã đi qua các cách dựng tầng web và tầng compute.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Với **HTTP integration**, API Gateway chỉ đóng vai "cổng" phía trước, backend giữ nguyên. Với **private integration**, dùng **VPC Link** để API Gateway gọi ALB/NLB nội bộ trong VPC mà không mở ra Internet. Bạn nhận auth, throttling, usage plan, caching mà không sửa backend.
- **Ví dụ:** Dịch vụ cũ trên server on-premises chưa có xác thực. Đặt API Gateway phía trước với API key + usage plan, backend gọi qua Direct Connect/VPN hoặc VPC Link tới ALB nội bộ.
- **Tình huống thi:** Cần thêm throttling và API key cho API chạy sau ALB nội bộ mà không đổi code. **Đáp án: API Gateway + VPC Link.** Chỉ đặt WAF trên ALB không cung cấp usage plan theo khách.

| Tình huống | Chọn |
|---|---|
| Cần IP công khai cố định, không cần scale | EC2 + Elastic IP |
| Web truyền thống scale ngang | ALB + ASG |
| Container, ít vận hành | ALB + ECS trên Fargate |
| Mở Lambda đơn giản qua HTTP | ALB + Lambda |
| API cần auth, throttle, cache, API key | API Gateway + Lambda/AWS service/HTTP |

---

### Slide 375 · API Gateway in Front of a Legacy Backend (Strangler Fig)
![Slide 375](images/slide-0375.png)

**🎙️ Theo bài giảng**
- (Phần này được giảng ở cuối bài "API Gateway - Part 2".) Đây là **strangler fig pattern**: hiện đại hoá backend cũ mà **không làm hỏng client**.
- Đặt **API Gateway trước backend cũ**: được xác thực, **throttling, caching, WAF** mà **không đổi backend**.
- Đôi khi cần **chuyển đổi payload**, ví dụ JSON từ API Gateway sang **XML** cho backend legacy dùng SOAP/XML; dùng **Lambda** để convert.
- Muốn đi từng route một: ví dụ hiện đại hoá route **`/payments`**, chuyển nó sang dịch vụ mới (**Lambda hoặc ECS**) rồi dùng API Gateway trỏ route đó sang đó. Route `/users` vẫn giữ nguyên, đi vào backend cũ.
- Lặp lại dần theo thời gian cho tới khi backend cũ **thu nhỏ dần và bị khai tử** hoàn toàn: đã chuyển từ backend cũ sang backend hiện đại, tất cả đứng sau API Gateway.

**➕ Bổ sung**
- **Mẹo thi:** di chuyển dần từng phần, không big-bang, client không đổi → strangler fig với API Gateway (hoặc ALB rule) làm facade.
- **Hiểu sâu hơn:** Tên pattern lấy từ cây sung (strangler fig) mọc quanh cây chủ rồi dần thay thế. Facade (API Gateway) giữ URL ổn định cho client; phía sau, bạn đổi từng route sang service mới. Rủi ro thấp vì có thể quay lại backend cũ bằng cách đổi routing.
- **Ví dụ:** Giai đoạn 1: `/users`, `/payments` → monolith. Giai đoạn 2: `/payments` → Lambda/ECS mới, `/users` vẫn monolith. Giai đoạn cuối: mọi route đã chuyển, tắt monolith.
```
Client -> API Gateway -+-> /payments -> ECS/Lambda (mới)
                       +-> /users    -> Monolith (cũ)
```
- **Tình huống thi:** Công ty muốn hiện đại hoá ứng dụng monolith dần dần, không downtime và không đổi client. **Đáp án: strangler fig, đặt API Gateway/ALB trước.** "Viết lại toàn bộ rồi cutover" (big bang) rủi ro cao.
- **Bẫy:** Chuyển đổi payload (JSON → XML) cần mapping template hoặc Lambda, API Gateway không tự làm với backend SOAP.

---

## Bài 82 – AWS Outposts

### Slide 376 · AWS Outposts
![Slide 376](images/slide-0376.png)

**🎙️ Theo bài giảng**
- **Hybrid cloud:** doanh nghiệp giữ hạ tầng on-premises song song với cloud. Hậu quả là có **hai cách quản lý hệ thống IT**: một cho AWS (console, CLI, API của AWS) và một cho on-premises; nghĩa là hai bộ kỹ năng, hai loại API, phức tạp.
- **AWS Outposts:** các **server rack** cung cấp **cùng hạ tầng, dịch vụ, API và công cụ AWS** để xây ứng dụng ngay on-premises như trên cloud.
- AWS **đến lắp đặt và quản lý Outposts rack** trong data center của bạn; rack được nạp sẵn các dịch vụ AWS. Nhờ vậy **mở rộng dịch vụ AWS ra data center của bạn** (thầy gọi là mang tính cách mạng).
- Khác với EC2 trên cloud: bạn phải chịu trách nhiệm **an ninh vật lý** của rack, vì rack nằm trong data center của bạn.

**➕ Bổ sung**
- **Hiểu sâu hơn:** Outposts là một phần mở rộng của một Region cụ thể (**home Region**). Rack kết nối về Region qua **service link** (Direct Connect hoặc Internet); nếu mất kết nối, workload local vẫn chạy nhưng bạn không quản lý/khởi tạo tài nguyên mới qua control plane Region. Bạn tạo **subnet trên Outpost** trong cùng VPC của Region, rồi launch EC2 vào subnet đó như bình thường.
- **Ví dụ:** Nhà máy sản xuất cần điều khiển máy móc với độ trễ vài mili giây và dữ liệu cảm biến không được rời nhà máy. Đặt Outposts rack tại nhà máy, chạy EC2 + RDS local, đồng bộ dữ liệu tổng hợp lên Region.
```
Máy móc -> Outposts (EC2, RDS) -- service link --> Region (S3, IAM, CloudWatch)
```
- **Tình huống thi:** Ngân hàng phải giữ dữ liệu trong data center vì quy định, nhưng muốn dùng cùng API/công cụ AWS và độ trễ thấp tới hệ thống cũ. **Đáp án: AWS Outposts.** Direct Connect chỉ là đường truyền, không chạy được dịch vụ AWS tại chỗ. Local Zones là cơ sở của AWS, không nằm trong data center của bạn.
- **Bẫy:** Outposts cần kết nối ổn định về Region; không phải giải pháp "AWS offline hoàn toàn" (đó là Snowball Edge/Snowcone cho môi trường rời rạc).

---

### Slide 377 · AWS Outposts (benefits)
![Slide 377](images/slide-0377.png)

**🎙️ Theo bài giảng**
- Lợi ích:
  - **Truy cập độ trễ thấp** tới hệ thống on-premises.
  - **Xử lý dữ liệu cục bộ**, dữ liệu có thể không bao giờ rời on-premises để lên cloud.
  - **Data residency**: dữ liệu ở trong data center của bạn.
  - Dễ bắt đầu **migration** từ on-premises sang Outposts, rồi khi sẵn sàng từ Outposts lên cloud.
  - **Fully managed**: AWS quản lý dịch vụ.
- Hiện có thể chạy trên Outposts: **Amazon EC2, EBS, S3, EKS, ECS, RDS, EMR**.

**➕ Bổ sung**
- **Mẹo thi:** xử lý dữ liệu tại chỗ do luật/độ trễ nhưng muốn dùng API AWS y hệt → Outposts. Muốn chạy container trên máy sẵn có của mình → ECS/EKS Anywhere, không phải Outposts.
- **Hiểu sâu hơn:** Lợi ích gom về ba nhu cầu: **độ trễ thấp**, **data residency**, **hybrid nhất quán** (một bộ API/IaC). Vì dùng cùng API, bạn có thể dùng CloudFormation/Terraform như ở Region, chỉ khác subnet đích. Tính năng migration: chạy workload ở Outposts trước, khi sẵn sàng chuyển tiếp lên Region.
- **Ví dụ:** Bệnh viện chạy phần mềm chẩn đoán hình ảnh cần xử lý ảnh MRI tại chỗ (dữ liệu bệnh nhân không được ra ngoài), nhưng muốn dùng EKS và cùng pipeline CI/CD như các hệ thống trên cloud.
- **Tình huống thi:** Yêu cầu xử lý dữ liệu tại chỗ, độ trễ dưới vài mili giây tới máy local, dùng dịch vụ managed. **Đáp án: Outposts.** Chỉ dùng Direct Connect tới Region vẫn có độ trễ đường truyền tới Region.
- **So sánh:**

| Cần | Chọn |
|---|---|
| API AWS + phần cứng AWS trong DC của bạn | Outposts |
| Chạy container trên server sẵn có của bạn | ECS/EKS Anywhere |
| Thiết bị vận chuyển/xử lý rìa, có thể offline | Snow Family |

---

### Slide 378 · S3 on AWS Outposts
![Slide 378](images/slide-0378.png)

**🎙️ Theo bài giảng**
- Dùng **S3 API** để lưu và đọc dữ liệu **cục bộ trên Outposts**: giữ dữ liệu gần ứng dụng on-premises và **giảm truyền dữ liệu về Region**.
- Có storage class riêng **S3 Outposts**. Mã hoá mặc định là **SSE-S3**.
- Truy cập dữ liệu: tạo **S3 Access Point** trên S3 on Outposts để quản lý bảo mật, cho EC2 trong VPC truy cập qua access point này.
- Cách khác: dùng **DataSync** đồng bộ dữ liệu lên **S3 bucket trên cloud**, nơi instance truy cập trực tiếp.

**➕ Bổ sung**
- **Hiểu sâu hơn:** S3 on Outposts dùng cùng API S3 nhưng dữ liệu nằm trên phần cứng Outposts, không nằm trong Region. Khác S3 thường, bạn truy cập qua **access point** (và endpoint trong VPC) chứ không qua tên bucket công khai. Dung lượng bị giới hạn bởi dung lượng rack bạn mua.
- **Ví dụ:** Ứng dụng tại chỗ ghi log video lớn vào S3 Outposts, giữ lại 7 ngày để xử lý. Một job DataSync chuyển dữ liệu cần lưu lâu dài sang bucket S3 ở Region.
```
App (EC2 on Outposts) -> S3 access point -> S3 on Outposts
                                          \-> DataSync -> S3 (Region)
```
- **Tình huống thi:** Dữ liệu phải ở tại chỗ để xử lý với độ trễ thấp, dùng S3 API, đồng thời một phần cần sao lưu lên cloud. **Đáp án: S3 on Outposts + DataSync.** S3 Transfer Acceleration hay CloudFront không giúp vì dữ liệu cần lưu local.
- **Bẫy:** Đừng nhầm với S3 Standard lưu trong Region: dữ liệu S3 on Outposts không tự động nhân bản sang Region.

---

## Bài 83 – AWS Local Zones

### Slide 379 · AWS Local Zones
![Slide 379](images/slide-0379.png)

**🎙️ Theo bài giảng**
- Nội dung này nay có trong kỳ thi. Ngoài AZ và Region, **Local Zone** cho phép đặt **compute, storage, database** và một số dịch vụ AWS chọn lọc **gần người dùng cuối** để chạy ứng dụng **nhạy độ trễ**.
- Local Zone **mở rộng Region** thêm một hoặc nhiều địa điểm (như "AZ" bổ sung, nhưng gọi là local zone). Tương thích **EC2, RDS, ECS, EBS, ElastiCache, Direct Connect**, v.v.
- Ví dụ: Region **N. Virginia `us-east-1`** có 6 AZ mặc định, mở rộng thêm các local zone: **Boston, Chicago, Dallas, Houston, Miami**... Bạn định nghĩa local zone ở Boston, **mở rộng VPC** qua các AZ và local zone, rồi **launch EC2 vào local zone** đó.
- **Demo console:**
  - Vào EC2 console, chọn Region chưa có local zone (Ireland): vào **Settings → Zones** chỉ thấy 3 AZ mặc định, không có local zone.
  - Chuyển sang `us-east-1`: thấy phần **Local Zones**, **Wavelength Zones** và 6 AZ.
  - Muốn người dùng ở Boston truy cập độ trễ thấp thì **enable local zone Boston** (manage → enable → cập nhật zone group). Sau khi bật, `us-east-1-bos-1` ở trạng thái enabled.
  - Khi launch instance: vẫn thấy 6 subnet mặc định, nhưng có thể **tạo subnet mới** (ví dụ "Boston subnets") với AZ là `us-east-1-bos-1` và một CIDR block (thầy chọn `172.31.96.0/20`), rồi chọn subnet này lúc launch.
  - Thầy không tạo instance, chỉ minh hoạ có thể mở rộng VPC tới local zone. Phần subnet/CIDR này nâng cao, **sẽ không hỏi ở kỳ thi**.

**➕ Bổ sung**
| Dịch vụ | Đặt ở đâu | Dùng khi |
|---|---|---|
| **Outposts** | Data center của bạn (AWS quản lý, bạn lo an ninh vật lý) | Xử lý dữ liệu tại chỗ, dữ liệu không rời địa điểm |
| **Local Zones** | Thành phố do AWS vận hành, gần người dùng | Độ trễ thấp cho người dùng (game, media, live) |
| **CloudFront** | Edge location toàn cầu | Cache nội dung |
| **ECS/EKS Anywhere** | Máy của bạn | Chạy container theo cách AWS trên hạ tầng sẵn có |

- **Hiểu sâu hơn:** Local Zone là phần mở rộng của một Region ở thành phố khác, chạy một số dịch vụ chọn lọc. Mặc định **bị tắt (opt-in)**, bạn phải enable trước. Vì nó là một "AZ" thêm của VPC Region, bạn dùng subnet trong local zone như subnet thường, chỉ khác AZ.
- **Ví dụ:** Studio dựng phim ở Los Angeles cần workstation GPU độ trễ vài mili giây, nhưng Region gần nhất ở xa. Bật Local Zone Los Angeles, tạo subnet ở đó, launch EC2 GPU vào subnet này. Dữ liệu và dịch vụ còn lại vẫn ở Region qua cùng VPC.
- **Tình huống thi:** Ứng dụng game/live video cần độ trễ một chữ số mili giây cho người dùng ở một thành phố lớn không có Region, và muốn giữ nguyên VPC hiện có. **Đáp án: Local Zone.** Outposts yêu cầu đặt phần cứng ở chỗ bạn; CloudFront chỉ cache nội dung, không chạy compute cho ứng dụng.
- **Bẫy:** Local Zone không có đủ mọi dịch vụ như Region. Phải kiểm tra dịch vụ nào có sẵn. Hạ tầng thuộc AWS, nên **không** phù hợp nếu đề nói dữ liệu phải nằm trong data center của chính khách (khi đó chọn Outposts).


