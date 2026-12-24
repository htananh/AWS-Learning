# Phần 14 – Migration (Di chuyển hệ thống)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 687–733, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 159 – Cloud Migration Strategies - The 7Rs](#bài-159--cloud-migration-strategies---the-7rs) (slide 687–692)
- [Bài 160 – Storage Gateway](#bài-160--storage-gateway) (slide 693–699)
- [Bài 161 – Storage Gateway - Advanced Concepts](#bài-161--storage-gateway---advanced-concepts) (slide 700–703)
- [Bài 162 – AWS Data Transfer Terminal](#bài-162--aws-data-transfer-terminal) (slide 704)
- [Bài 163 – AWS DMS - Database Migration Services](#bài-163--aws-dms---database-migration-services) (slide 705–708)
- [Bài 164 – Disaster Recovery](#bài-164--disaster-recovery) (slide 709–717)
- [Bài 165 – AWS FIS - Fault Injection Simulator](#bài-165--aws-fis---fault-injection-simulator) (slide 718–720)
- [Bài 166 – Resilience Hub](#bài-166--resilience-hub) (slide 721–723)
- [Bài 167 – VM Migrations Services](#bài-167--vm-migrations-services) (slide 724–726)
- [Bài 168 – AWS Backup](#bài-168--aws-backup) (slide 727–730)
- [Bài 169 – AWS Backup - Advanced](#bài-169--aws-backup---advanced) (slide 731–733)

---

## Bài 159 – Cloud Migration Strategies - The 7Rs

### Slide 687 · Migrations
![Slide 687](images/slide-0687.png)

**🎙️ Theo bài giảng**
Slide chia phần, mở đầu chương Migration. Không có nội dung riêng trong lời giảng.

**➕ Bổ sung**
Chương này gồm: chiến lược di chuyển (7Rs), Storage Gateway, DMS, DR, FIS, Resilience Hub, di chuyển server và AWS Backup.

---

### Slide 688 · Cloud Migration Strategies: The 7Rs
![Slide 688](images/slide-0688.png)

**🎙️ Theo bài giảng**
- AWS có một bài blog mô tả 7Rs của việc di chuyển lên cloud, kèm sơ đồ khá phức tạp. Thầy không đi vào sơ đồ mà chỉ giải thích các khái niệm phía sau.
- Thầy khuyên đọc bài blog sau bài này nếu muốn hiểu sâu hơn về cloud migration.
- Lý do phải học: đề thi có thể hỏi nên chọn chiến lược nào.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Portfolio | Danh mục ứng dụng cần di chuyển |
| Migration strategy | Chiến lược di chuyển |

Mỗi ứng dụng trong danh mục được xếp vào một hướng riêng, không phải cả công ty dùng chung một cách.

**Hiểu sâu hơn:** 7Rs là bộ "nhãn" để gán cho từng ứng dụng khi lập kế hoạch migration. Bước đầu là kiểm kê (discovery) toàn bộ ứng dụng, sau đó với mỗi ứng dụng bạn hỏi: còn cần không? có chuyển được không? muốn đầu tư sửa code đến đâu? Câu trả lời cho ra một trong 7 nhãn. Tư duy chính là chọn theo **mục tiêu kinh doanh** (nhanh, rẻ, hay tối ưu lâu dài), không có nhãn nào "tốt nhất" cho mọi trường hợp.

**Ví dụ:** Công ty có 200 ứng dụng. 20 cái không ai dùng (Retire), 10 cái chạy trên mainframe (Retain), 120 cái cần chuyển gấp trước khi hết hạn hợp đồng data center (Rehost), 30 cái đổi DB sang RDS (Replatform), 15 cái đổi sang SaaS (Repurchase), 5 cái lõi được viết lại (Refactor).

**Tình huống thi:** Công ty phải rời data center trong 3 tháng, đội ngũ ít, không muốn sửa code. Chọn **Rehost** (Application Migration Service). Refactor sai vì tốn thời gian; Repurchase sai vì phải đổi sản phẩm và đào tạo lại.

**Bẫy:** Đề thường gắn từ khóa thời gian và công sức. "Nhanh nhất, ít thay đổi nhất" → Rehost. "Tối ưu cloud-native lâu dài" → Refactor.

---

### Slide 689 · The 7Rs: Retire, Retain
![Slide 689](images/slide-0689.png)

**🎙️ Theo bài giảng**
- **Retire**: tắt những dịch vụ không cần, không phải di chuyển chúng.
  - Ít dịch vụ chạy hơn thì bề mặt tấn công nhỏ hơn, an toàn hơn.
  - Tiết kiệm chi phí, khoảng 10–20%.
  - Đội ngũ tập trung vào những tài nguyên thật sự cần duy trì.
- **Retain**: không di chuyển (tạm thời). Đây vẫn được tính là một quyết định trong chiến lược migration.
  - Lý do: bảo mật, tuân thủ dữ liệu, hiệu năng, phụ thuộc chưa giải quyết xong.
  - Hoặc không có giá trị kinh doanh khi chuyển, hoặc quá phức tạp. Slide nêu thêm mainframe, mid-range và Unix không phải x86.

**➕ Bổ sung**
**Mẹo thi:** Đề nói "ứng dụng không còn dùng" → **Retire**. Đề nói "chưa thể chuyển vì compliance/phụ thuộc" → **Retain**.

**Hiểu sâu hơn:** Retire và Retain là hai quyết định "không di chuyển". Retire nghĩa là xác nhận ứng dụng thừa rồi tắt hẳn (sau khi kiểm tra không còn ai gọi tới nó). Retain nghĩa là vẫn cần ứng dụng nhưng chưa chuyển lúc này, sẽ xem lại ở đợt sau. Với Retain, thường vẫn nối tại chỗ và AWS bằng Direct Connect/VPN và Storage Gateway, tức là hybrid.

**Ví dụ:** Khi lập danh mục, công ty phát hiện 15% server có CPU dưới 2% suốt 3 tháng và không có kết nối vào. Sau khi hỏi chủ sở hữu và xác nhận, họ tắt chúng (Retire). Một hệ thống mainframe ngân hàng bị ràng buộc quy định nên được giữ (Retain).

**Tình huống thi:** Sau khi discovery, đề cho biết một số ứng dụng không có người dùng trong 12 tháng. Đáp án: **Retire**. Chuyển chúng bằng Rehost chỉ tốn tiền vô ích.

| | Retire | Retain |
|---|---|---|
| Ứng dụng còn dùng? | Không | Có |
| Hành động | Tắt | Giữ tại chỗ, xem lại sau |
| Lợi ích | Giảm chi phí, giảm bề mặt tấn công | Tránh rủi ro compliance/phụ thuộc |

---

### Slide 690 · The 7Rs: Relocate, Rehost
![Slide 690](images/slide-0690.png)

**🎙️ Theo bài giảng**
- **Relocate**: chuyển ứng dụng từ tại chỗ sang phiên bản cloud của nó, hoặc chuyển EC2 sang VPC, account hay Region khác.
  - Ví dụ: đang chạy server trên VMware SDDC tại chỗ, muốn giữ y nguyên nhưng chạy trên VMware Cloud on AWS. Chỉ dời chỗ, không đổi gì.
- **Rehost** ("lift and shift"): cách di chuyển đơn giản nhất.
  - Đưa ứng dụng, database, dữ liệu lên AWS nguyên trạng. Nguồn có thể là máy vật lý, máy ảo, hoặc cloud khác.
  - Không tối ưu gì cho cloud, ứng dụng giữ nguyên, chỉ dùng tài nguyên cloud.
  - Chỉ riêng việc dùng tài nguyên cloud có thể tiết kiệm tới 30% chi phí.
  - Công cụ ví dụ: **AWS Application Migration Service**, chuyên làm lift and shift.

**➕ Bổ sung**
| | Relocate | Rehost |
|---|---|---|
| Đích đến | Nền tảng tương đương (VMware Cloud on AWS) hoặc VPC/account/Region khác | EC2 |
| Thay đổi ứng dụng | Gần như không | Không (chạy y nguyên) |
| Công cụ | VMware HCX, di chuyển trong AWS | Application Migration Service |

**Hiểu sâu hơn:** Rehost là "bê nguyên cái máy": công cụ sao chép đĩa của server nguồn lên AWS, sau đó khởi chạy thành EC2. Bạn sửa sau khi đã lên cloud (nhiều công ty rehost trước, tối ưu sau). Relocate khác: bạn không đổi hypervisor hay engine, chỉ đổi vị trí (ví dụ VMware tại chỗ sang VMware Cloud on AWS, hoặc chuyển giữa VPC/account/Region), nên **không cần mua lại hay viết lại** gì.

**Ví dụ:** Công ty có 500 VM chạy VMware vSphere. Muốn rời data center nhanh mà không đổi công cụ vận hành → Relocate sang VMware Cloud on AWS bằng VMware HCX. Còn nếu chấp nhận chạy trên EC2 thì dùng Rehost.

```
On-prem VM --(agent, replication liên tục)--> Staging subnet --> Test --> Cutover --> EC2
```

**Tình huống thi:** "Công ty dùng VMware, muốn giữ công cụ quản lý VMware, chuyển lên AWS ít thay đổi nhất." Đáp án: **Relocate (VMware Cloud on AWS)**. Application Migration Service sai vì nó đưa VM thành EC2 thường, mất môi trường VMware.

**Bẫy:** Hai nhãn này dễ lẫn. Relocate = giữ nền tảng, đổi nơi chạy. Rehost = đổi sang EC2 nhưng giữ ứng dụng.

---

### Slide 691 · The 7Rs: Replatform, Repurchase
![Slide 691](images/slide-0691.png)

**🎙️ Theo bài giảng**
- **Replatform** ("lift and reshape"): giữ kiến trúc lõi, nhưng tận dụng một số tối ưu của cloud.
  - Ví dụ: chuyển database sang **RDS**, hoặc ứng dụng sang **Elastic Beanstalk**.
  - Tiết kiệm thời gian và tiền nhờ dùng dịch vụ fully managed hoặc serverless.
  - Ví dụ thầy nêu: thay vì chuyển DB từ server tại chỗ sang EC2, chuyển thẳng sang RDS để có sẵn backup, khả năng chịu lỗi, high availability. Ứng dụng không đổi, chỉ dùng managed service.
- **Repurchase** ("drop and shop"): chuyển sang một sản phẩm khác khi lên cloud, thường là nền tảng SaaS.
  - Ngắn hạn tốn kém, nhưng triển khai rất nhanh.
  - Ví dụ: CRM sang Salesforce.com, HR sang Workday, CMS sang Drupal. Thay vì tự chạy tại chỗ, dùng SaaS.

**➕ Bổ sung**
**Mẹo thi:** "Chuyển DB sang RDS, giữ nguyên ứng dụng" → **Replatform**. "Thay hệ thống nội bộ bằng SaaS" → **Repurchase**.

**Hiểu sâu hơn:** Replatform thay một thành phần hạ tầng bằng bản managed, nhưng không đụng tới logic ứng dụng. Lợi ích là bạn không còn phải vá lỗi, backup, dựng HA cho phần đó nữa. Repurchase thì bỏ hẳn phần mềm cũ, mua sản phẩm khác (thường SaaS), kèm công việc chuyển dữ liệu và đào tạo người dùng.

**Ví dụ:** MySQL tự cài trên server tại chỗ → **RDS for MySQL** (cùng engine, dùng DMS hoặc snapshot, không cần SCT). Web app Tomcat → **Elastic Beanstalk**. Hệ thống HR tự phát triển → Workday (Repurchase).

**Tình huống thi:** "Muốn giảm công việc quản trị database, ứng dụng và engine MySQL giữ nguyên, ít sửa code." Đáp án: **Replatform sang RDS/Aurora MySQL**. Refactor sang DynamoDB sai vì phải viết lại. Rehost DB lên EC2 sai vì vẫn tự quản trị.

| | Replatform | Repurchase |
|---|---|---|
| Sản phẩm | Giữ | Đổi |
| Code | Gần như giữ | Bỏ |
| Ví dụ | DB → RDS | CRM → Salesforce |

---

### Slide 692 · The 7Rs: Refactor / Re-architect
![Slide 692](images/slide-0692.png)

**🎙️ Theo bài giảng**
- **Refactor / Re-architect**: thiết kế lại ứng dụng theo kiểu cloud-native.
  - Động lực: dùng cloud để tăng khả năng scale, hiệu năng, bảo mật và agility.
  - Có thể tách monolith thành microservices.
  - Đây là hướng tốn công sức nhất, nhưng thường mang lại lợi ích lớn nhất từ khả năng của cloud.
  - Ví dụ: chuyển sang kiến trúc serverless, dùng S3 để lưu dữ liệu.

**➕ Bổ sung**
Ôn nhanh 7Rs (từ ít đến nhiều công sức):
| R | Ý chính |
|---|---|
| Retire | Tắt đi |
| Retain | Giữ nguyên tại chỗ |
| Relocate | Chuyển sang nền tảng tương đương (VMware Cloud on AWS) |
| Rehost | Lift and shift lên EC2 |
| Replatform | Đổi một phần (RDS, Beanstalk) |
| Repurchase | Mua SaaS thay thế |
| Refactor | Viết lại cloud-native |

**Hiểu sâu hơn:** Refactor là thay đổi cách ứng dụng được xây, để dùng được tính năng chỉ có trên cloud: scale tự động, trả tiền theo lượng dùng, tích hợp sự kiện. Tốn công nhất vì phải sửa code, kiểm thử lại, đôi khi đổi cả mô hình dữ liệu. Nên chọn khi ứng dụng quan trọng với kinh doanh và có nhu cầu tăng trưởng, scale, hoặc tính năng mới mà kiến trúc cũ không đáp ứng được.

**Ví dụ:** Ứng dụng thương mại điện tử monolith (một WAR chạy trên 1 server) bị nghẽn mỗi dịp sale. Tách thành microservices:

```
Client -> CloudFront -> API Gateway -> Lambda -> DynamoDB
                                   \-> SQS -> Lambda (xử lý đơn)
Ảnh sản phẩm -> S3
```

**Tình huống thi:** "Ứng dụng phải scale từ 100 lên 1 triệu người dùng, muốn giảm chi phí vận hành và dùng kiến trúc serverless." Đáp án: **Refactor**. Rehost không giải quyết được scale; Replatform chỉ đổi một phần hạ tầng.

**Bẫy:** Nếu đề nhấn mạnh "thời hạn gấp" hoặc "ít thay đổi code", gần như không bao giờ là Refactor.

---

## Bài 160 – Storage Gateway

### Slide 693 · Hybrid Cloud for Storage
![Slide 693](images/slide-0693.png)

**🎙️ Theo bài giảng**
- AWS đang đẩy mạnh **hybrid cloud**: một phần hạ tầng ở AWS, một phần giữ tại chỗ.
- Nguyên nhân có thể là: migration kéo dài, yêu cầu bảo mật, yêu cầu compliance, hoặc chiến lược IT (chỉ dùng cloud cho workload co giãn, còn lại giữ tại chỗ).
- Vấn đề: S3 là công nghệ lưu trữ độc quyền (khác EFS vốn tương thích NFS). Làm sao đưa dữ liệu S3 xuống cho hệ thống tại chỗ dùng?
- Câu trả lời: **AWS Storage Gateway** là cầu nối giữa S3 và hạ tầng tại chỗ.

**➕ Bổ sung**
Storage Gateway cho client tại chỗ dùng giao thức file/block quen thuộc, còn phía sau là dịch vụ lưu trữ AWS.

**Hiểu sâu hơn:** S3 dùng API HTTP (object), còn ứng dụng tại chỗ thường chỉ biết NFS/SMB (file) hoặc iSCSI (block) hoặc phần mềm backup dùng băng từ. Storage Gateway là một **appliance/VM** đứng giữa: nói giao thức quen thuộc ở một đầu, nói API AWS ở đầu kia. Nhờ vậy bạn mở rộng dung lượng, backup, hoặc DR lên cloud mà không phải viết lại ứng dụng.

**Ví dụ:** Công ty có file server 50 TB sắp hết dung lượng và chưa muốn mua thêm ổ. Dùng File Gateway: file mới xuống S3, phần hay dùng được cache tại chỗ, người dùng vẫn mở share như cũ.

```
App server --NFS/SMB--> File Gateway (VM) --HTTPS--> S3
```

**Tình huống thi:** "Dữ liệu tại chỗ cần backup lên AWS, ứng dụng chỉ hỗ trợ NFS, không muốn đổi ứng dụng." → **S3 File Gateway**. DataSync có thể di chuyển dữ liệu nhưng không cung cấp file share cho ứng dụng tiếp tục ghi.

**So sánh:** EFS cũng cung cấp NFS, nhưng chỉ dùng được trong VPC (hoặc qua Direct Connect/VPN), còn Storage Gateway có thêm cache tại chỗ và dữ liệu ở S3.

---

### Slide 694 · AWS Storage Cloud Native Options
![Slide 694](images/slide-0694.png)

**🎙️ Theo bài giảng**
Nhắc lại các lựa chọn storage gốc của AWS:
- Block: Amazon EBS, EC2 Instance Store.
- File: Amazon EFS, Amazon FSx.
- Object: Amazon S3, Amazon Glacier.

**➕ Bổ sung**
| Loại | Dịch vụ |
|---|---|
| Block | EBS, EC2 Instance Store |
| File | EFS, FSx |
| Object | S3, S3 Glacier |

**Hiểu sâu hơn:** Chọn đúng loại storage là bước đầu của mọi câu hỏi hybrid. Hỏi ba điều: ứng dụng truy cập kiểu gì (block, file, object)? cần chia sẻ giữa nhiều máy không? giao thức nào (NFS, SMB, iSCSI)?

| Nhu cầu | Chọn |
|---|---|
| Ổ đĩa cho một EC2, độ trễ thấp | EBS |
| Rất nhanh, dữ liệu tạm, mất khi stop | Instance Store |
| NFS dùng chung cho Linux | EFS |
| SMB/Windows, Lustre (HPC), NetApp ONTAP, OpenZFS | FSx |
| Dữ liệu object, bền vững, rẻ | S3 |
| Lưu trữ lạnh dài hạn | S3 Glacier |

**Tình huống thi:** "Nhiều EC2 Windows cần share file qua SMB, tích hợp Active Directory." Đáp án: **FSx for Windows File Server**. EFS sai vì EFS dùng NFS (không hỗ trợ Windows). EBS sai vì chỉ gắn cho một instance (trừ io1/io2 Multi-Attach, vẫn không phải file share).

**Bẫy:** Đề cố tình đưa "S3" như một file system. S3 không mount thông thường được và không có POSIX đầy đủ.

---

### Slide 695 · AWS Storage Gateway
![Slide 695](images/slide-0695.png)

**🎙️ Theo bài giảng**
- Storage Gateway là cầu nối giữa dữ liệu tại chỗ và dữ liệu trên cloud.
- Các use case:
  - **Disaster recovery**: sao lưu dữ liệu tại chỗ lên cloud.
  - **Backup & restore**: phục vụ migration hoặc mở rộng dung lượng từ tại chỗ lên cloud. Ví dụ dữ liệu lạnh để trên cloud, dữ liệu nóng, dùng thường xuyên để tại chỗ.
  - **Tiered storage**.
  - Ngược lại, đặt phần lớn dữ liệu trên AWS và dùng gateway làm **cache tại chỗ** để truy cập file độ trễ thấp.
- Có ba loại: **S3 File Gateway**, **Volume Gateway**, **Tape Gateway**.

**➕ Bổ sung**
Gateway phải được cài và chạy trong data center của bạn (VM hoặc appliance).

**Hiểu sâu hơn:** Storage Gateway có hai hướng dùng, nên phải đọc đề kỹ: (1) **đẩy dữ liệu lên cloud** (backup, DR, migration), dữ liệu chính vẫn ở tại chỗ; (2) **dữ liệu chính ở cloud**, gateway chỉ là bộ **cache** tại chỗ để truy cập nhanh. Gateway cài dưới dạng VM (VMware ESXi, Hyper-V, KVM), hoặc hardware appliance của AWS, hoặc chạy trên EC2.

**Ví dụ:** Văn phòng chi nhánh có kết nối chậm tới Region. Dùng File Gateway với cache 1 TB: file hay dùng nằm ở local, phần còn lại ở S3. Dữ liệu đồng bộ ngầm lên AWS.

**Tình huống thi:** "Công ty muốn thay thư viện băng từ vật lý nhưng giữ nguyên phần mềm backup." → **Tape Gateway**. "Server cần block storage iSCSI với snapshot lên AWS" → **Volume Gateway**. "Chia sẻ file NFS/SMB lên S3" → **File Gateway**. Nhớ 3 cặp này, ba loại còn lại là bẫy của nhau.

**Bẫy:** Storage Gateway **không** thay thế DataSync khi chỉ cần di chuyển dữ liệu một lần với tốc độ cao. Đây là dịch vụ cho kết nối hybrid liên tục.

---

### Slide 696 · Amazon S3 File Gateway
![Slide 696](images/slide-0696.png)

**🎙️ Theo bài giảng**
- Có bucket S3 dùng các storage class: S3 Standard, Standard-IA, One Zone-IA, Intelligent-Tiering (không phải Glacier).
- Server ứng dụng tại chỗ muốn dùng network file system chuẩn. Tạo **S3 File Gateway** để server dùng **NFS** hoặc **SMB**. Gateway dịch các request này thành **HTTPS** gọi tới S3.
  - Với server, đó là một file share bình thường. Thực tế dữ liệu nằm trong bucket S3.
- Muốn archive thì đặt **lifecycle policy** để chuyển object sang S3 Glacier sau một thời gian.
- Gateway **cache** dữ liệu được dùng gần đây để truy cập nhanh. Không phải cả bucket nằm trên gateway, chỉ các file dùng gần đây.
- Truy cập bucket cần tạo **IAM role** cho mỗi File Gateway.
- Dùng SMB (tự nhiên hơn với Windows) thì tích hợp được **Active Directory** để xác thực user trước khi truy cập S3.

**➕ Bổ sung**
**Mẹo thi:** "Server tại chỗ cần mount thư mục NFS/SMB mà dữ liệu nằm trên S3" → **S3 File Gateway**.

**Hiểu sâu hơn:** File Gateway lưu mỗi file là **một object trong S3** (tên file = key), nên bạn dùng được mọi tính năng S3 (versioning, lifecycle, replication, event). Gateway chỉ cache phần dữ liệu mới truy cập. Quyền truy cập: NFS dùng IP client; SMB dùng AD hoặc guest access. Gateway cần quyền truy cập S3 qua một IAM role.

**Ví dụ:** Công ty media ghi video thô vào share `\fgw
aw`. Sau 30 ngày lifecycle chuyển sang S3 Glacier Flexible Retrieval:

```json
{ "Rules": [{
  "ID": "archive-30d", "Status": "Enabled", "Filter": {},
  "Transitions": [{ "Days": 30, "StorageClass": "GLACIER" }]
}]}
```

**Tình huống thi:** "Server Windows tại chỗ cần SMB share, xác thực bằng Active Directory, dữ liệu lưu trên S3." Đáp án: **S3 File Gateway** (join AD). FSx File Gateway cũng có, nhưng nó trỏ tới FSx for Windows chứ không phải S3. EFS sai vì không có SMB.

**Bẫy:** Gateway cache chỉ là bản sao cục bộ. Dữ liệu "thật" nằm trong S3, nên nếu cache mất thì không mất dữ liệu đã được upload.

---

### Slide 697 · Volume Gateway
![Slide 697](images/slide-0697.png)

**🎙️ Theo bài giảng**
- Cung cấp **block storage qua iSCSI**, dữ liệu được S3 đỡ phía sau.
- Volume được sao lưu bằng **EBS snapshot**, dùng để khôi phục volume tại chỗ khi cần.
- Hai loại:
  - **Cached volumes**: độ trễ thấp với dữ liệu mới dùng gần đây.
  - **Stored volumes**: toàn bộ dataset ở tại chỗ, backup theo lịch lên S3.
- Mục tiêu chính của Volume Gateway là backup volume của các server tại chỗ.

**➕ Bổ sung**
| Chế độ | Dữ liệu nằm ở đâu | Khi nào dùng |
|---|---|---|
| **Cached volumes** | Toàn bộ trên S3, gateway chỉ cache dữ liệu mới dùng | Muốn độ trễ thấp cho phần dữ liệu nóng, giảm dung lượng ổ tại chỗ |
| **Stored volumes** | Toàn bộ dataset ở tại chỗ, backup định kỳ lên S3 | Cần truy cập toàn bộ dữ liệu với độ trễ thấp |

**Hiểu sâu hơn:** Volume Gateway trình diện cho server một **ổ đĩa iSCSI**. Dữ liệu ghi vào được upload ngầm lên S3 (bạn không nhìn thấy các object này, chỉ thấy snapshot). Bạn có thể tạo **EBS snapshot** theo lịch, rồi tạo EBS volume từ snapshot để dùng trên EC2. Đây là cách phục hồi sự cố và cũng là cách migrate dữ liệu block lên cloud.

**Ví dụ:** Database server tại chỗ có ổ 10 TB.
- Cached: lưu 10 TB trên S3, gateway chỉ giữ 500 GB nóng. Tiết kiệm ổ đĩa tại chỗ.
- Stored: giữ toàn bộ 10 TB tại chỗ, snapshot chạy bất đồng bộ lên S3. Truy cập mọi dữ liệu nhanh.

**Tình huống thi:** "Ứng dụng cần độ trễ thấp cho **toàn bộ** dataset, vẫn muốn backup off-site." Đáp án: **Stored volumes**. Cached volumes sai vì dữ liệu cũ phải kéo từ S3, độ trễ cao. Ngược lại, "giảm dung lượng ổ tại chỗ, chỉ cần nhanh với dữ liệu nóng" → **Cached**.

**Bẫy:** Volume Gateway không cung cấp file share (NFS/SMB). Cần file thì dùng File Gateway.

---

### Slide 698 · Tape Gateway
![Slide 698](images/slide-0698.png)

**🎙️ Theo bài giảng**
- Một số công ty backup bằng băng từ vật lý.
- Với **Tape Gateway** họ giữ nguyên quy trình đó nhưng băng nằm trên cloud.
- **Virtual Tape Library (VTL)** được S3 và Glacier đỡ phía sau.
- Backup dữ liệu bằng quy trình băng từ hiện có, qua giao diện **iSCSI**.
- Hoạt động với các phần mềm backup của những hãng lớn.
- Sơ đồ: data center có backup server dùng băng, Tape Gateway làm giao diện, lưu băng vào S3 hoặc Glacier.

**➕ Bổ sung**
**Mẹo thi:** Đề nhắc "physical tapes", "backup software hiện có", muốn bỏ băng vật lý → **Tape Gateway**.

**Hiểu sâu hơn:** Tape Gateway giả lập một **thư viện băng** (VTL): có changer và các tape ảo. Phần mềm backup (Veeam, Veritas, Commvault...) ghi ra như băng thật qua iSCSI. Tape đang dùng được lưu ở S3. Khi phần mềm backup "eject" tape, nó được chuyển sang **Glacier** hoặc **Glacier Deep Archive** (archive). Bạn bỏ được việc mua băng, vận chuyển và cất kho.

**Ví dụ:** Công ty tài chính phải lưu hồ sơ 7 năm bằng băng từ. Chuyển sang Tape Gateway, lưu archive ở Deep Archive: chi phí thấp, không đổi quy trình backup.

```
Backup software --iSCSI VTL--> Tape Gateway --> S3 (tape) --eject--> Glacier Deep Archive
```

**Tình huống thi:** "Muốn bỏ băng vật lý nhưng giữ phần mềm backup hiện tại, dữ liệu lưu dài hạn rẻ." Đáp án: **Tape Gateway**. Volume Gateway sai vì phần mềm backup đang dùng giao diện băng. S3 File Gateway sai vì phần mềm backup không ghi ra file share.

---

### Slide 699 · AWS Storage Gateway (tổng hợp)
![Slide 699](images/slide-0699.png)

**🎙️ Theo bài giảng**
- Lưu ý chung: mọi gateway phải được cài trong data center. Thầy lưu ý đôi khi bạn không có server ảo để chạy thêm gateway này.
- Tóm tắt, bên tại chỗ có Storage Gateway VM, bên AWS có dịch vụ Storage Gateway:
  - **File Gateway** (có local cache): file share cho user/group qua NFS/SMB, dữ liệu nằm trên S3 ở nhiều storage tier, trừ Glacier và Glacier Deep Archive. Có thể dùng lifecycle policy chuyển sang bất kỳ class nào, kể cả Glacier.
  - **Volume Gateway**: application server mount volume qua iSCSI. Dữ liệu volume nằm trên S3, và có thể chuyển thành EBS volume để khôi phục trên AWS.
  - **Tape Gateway**: ứng dụng backup nối qua iSCSI VTL. Băng nằm trong S3 như thư viện băng, rồi chuyển xuống Glacier và Glacier Deep Archive để lưu trữ lâu dài.
- Slide nêu thêm: dữ liệu mã hóa khi truyền, đi qua Internet hoặc Direct Connect, gateway chạy trên VM (VMware, Hyper-V, KVM).

**➕ Bổ sung**
| Gateway | Giao thức phía tại chỗ | Đích trên AWS |
|---|---|---|
| File Gateway | NFS / SMB | S3 (mọi storage class, trừ Glacier và Glacier Deep Archive, phần này dùng lifecycle) |
| Volume Gateway | iSCSI | S3 + EBS snapshot |
| Tape Gateway | iSCSI VTL | S3, và Glacier / Glacier Deep Archive cho tape archive (eject khỏi phần mềm backup) |

**Hiểu sâu hơn:** Cách nhớ nhanh: hỏi ứng dụng muốn **nhìn thấy** gì. File → File Gateway; ổ đĩa (block) → Volume Gateway; băng → Tape Gateway. Với cả ba, gateway nằm tại chỗ (hoặc có thể đặt trên EC2), kết nối tới AWS qua Internet, VPN hoặc Direct Connect, dữ liệu mã hóa khi truyền.

**Tình huống thi:** "Đội phân tích muốn chạy Athena trên dữ liệu mà ứng dụng tại chỗ đang ghi qua NFS." Đáp án: **S3 File Gateway**, vì mỗi file là một object S3, Athena truy vấn trực tiếp. Volume Gateway lưu dữ liệu ở dạng block, không đọc được bằng Athena.

| | File | Volume | Tape |
|---|---|---|---|
| Giao thức | NFS/SMB | iSCSI | iSCSI VTL |
| Đọc từ AWS | Là object S3 | Qua EBS snapshot | Qua tape (restore) |
| Dùng cho | File share, data lake | Backup/DR ổ đĩa | Thay băng từ |

---

## Bài 161 – Storage Gateway - Advanced Concepts

### Slide 700 · File Gateway: Extensions
![Slide 700](images/slide-0700.png)

**🎙️ Theo bài giảng**
- Server tại chỗ truy cập File Gateway appliance qua NFS/SMB, file được lưu sau lưng trong S3.
- Bạn cũng có thể dựng một File Gateway appliance **trong VPC** để EC2 truy cập S3 như một file system qua NFS/SMB.
  - Cũng là cách chuyển ứng dụng từ tại chỗ lên cloud mà giữ nguyên giao thức. Đó là bước đầu đưa workload lên cloud.
- Vì mọi file đều là object trong S3, có thể:
  - Dùng **S3 Events** gửi sang **Lambda** để xử lý object.
  - Dùng **Athena** truy vấn dữ liệu. Athena chỉ dùng tài nguyên của S3 nên không ảnh hưởng hiệu năng File Gateway.
  - Dùng **Redshift Spectrum** hoặc **EMR** để phân tích.
  - Dùng **Cross Region Replication** sao lưu sang Region khác để DR.
- Ý chính: bề ngoài chỉ là network file system đơn giản, nhưng dữ liệu nằm trong S3 mở ra rất nhiều khả năng.

**➕ Bổ sung**
**Ví dụ / Use case:** Nhà máy ghi file log lên thư mục NFS (File Gateway) → vào S3 → Athena phân tích, không cần viết code upload.

**Hiểu sâu hơn:** Vì File Gateway ghi mỗi file thành object S3, S3 trở thành "trung tâm dữ liệu" mà nhiều dịch vụ khác cùng dùng. Gateway chỉ là cửa vào kiểu file. Đặt gateway trong VPC (chạy trên EC2) giúp ứng dụng chuyển dần lên cloud mà vẫn dùng NFS/SMB, rồi sau đó mới sửa sang gọi S3 API trực tiếp.

**Ví dụ:**

```
Máy sản xuất --SMB--> File Gateway --> S3 bucket
                                         |-- S3 Event --> Lambda (kiểm tra/ghi DynamoDB)
                                         |-- Athena (truy vấn SQL)
                                         '-- CRR --> bucket Region khác (DR)
```

**Tình huống thi:** "Dữ liệu tại chỗ ghi qua NFS cần được xử lý tự động khi có file mới, không viết code upload." Đáp án: File Gateway + **S3 Event Notification → Lambda**. Chạy cron quét thư mục là cách thủ công, không phải kiến trúc AWS.

**Bẫy:** Athena/EMR đọc thẳng S3 nên không làm chậm gateway. Đừng chọn phương án bắt analytics đọc qua NFS của gateway.

---

### Slide 701 · File Gateway: Read Only Replicas
![Slide 701](images/slide-0701.png)

**🎙️ Theo bài giảng**
- Tình huống: muốn nhân bản một file system từ data center tại chỗ này sang data center khác.
- Data center 1 có File Gateway appliance số 1, ứng dụng ghi file vào, file xuất hiện trong bucket S3.
- Data center 2 tạo một **bản sao chỉ đọc** (read-only replica) để server ứng dụng ở đó đọc dữ liệu nhanh, độ trễ thấp.
- Đây là một mẫu kiến trúc cần nhớ khi dùng File Gateway.

**➕ Bổ sung**

**Hiểu sâu hơn:** Nhiều File Gateway có thể cùng trỏ vào **một bucket S3**. Gateway ở data center 2 được cấu hình **read-only**, nên chỉ đọc dữ liệu từ bucket, không ghi. Khi file mới được ghi ở data center 1, S3 có bản mới; gateway 2 thấy bản mới sau khi cache được làm mới (refresh cache, hoặc theo thời gian cache hết hạn). Đây là cách phân phối dữ liệu từ một nơi tới nhiều nơi mà không cần tự đồng bộ file.

**Ví dụ:** Công ty phát hành bản vẽ kỹ thuật ở trụ sở (ghi), 5 nhà máy chỉ đọc qua File Gateway read-only. Nhà máy không thể vô tình sửa file gốc.

**Tình huống thi:** "Nhiều chi nhánh cần đọc cùng bộ file, chỉ trụ sở được ghi, độ trễ thấp." Đáp án: **S3 File Gateway ở mỗi chi nhánh, trỏ cùng bucket**. Sao chép file bằng rsync giữa các data center phức tạp, dễ lệch dữ liệu.

**Bẫy:** Cache có độ trễ cập nhật. Nếu cần chắc chắn thấy dữ liệu mới ngay, gọi **RefreshCache**.

---

### Slide 702 · File Gateway: Backup and Lifecycle Policies
![Slide 702](images/slide-0702.png)

**🎙️ Theo bài giảng**
- Application server làm việc với file system trên File Gateway, file được backup vào S3.
- File thường ít dùng dần theo thời gian, nên đặt **S3 lifecycle policy**: trước hết chuyển sang **S3 Standard-IA**, sau một thời gian chuyển sang **S3 Glacier**.
- Kết quả: tiết kiệm chi phí cho file system, mà server tại chỗ vẫn có giao diện NFS.

**➕ Bổ sung**

**Hiểu sâu hơn:** Lifecycle policy là cấu hình của S3, không phải của gateway. Gateway vẫn thấy file như bình thường. Lưu ý: nếu file đã chuyển sang Glacier, gateway **không đọc được ngay**, phải restore trước. Vì thế lifecycle chỉ nên áp cho dữ liệu thực sự không dùng nữa.

**Ví dụ:** Quy tắc cho thư mục `/projects`: sau 30 ngày sang Standard-IA, sau 180 ngày sang Glacier Flexible Retrieval, sau 7 năm xóa.

```json
{ "Rules": [{ "ID": "tiering", "Status": "Enabled", "Filter": {},
  "Transitions": [
    { "Days": 30,  "StorageClass": "STANDARD_IA" },
    { "Days": 180, "StorageClass": "GLACIER" }],
  "Expiration": { "Days": 2555 } }]}
```

**Tình huống thi:** "Giảm chi phí lưu trữ file ít dùng trên File Gateway mà không phải sửa ứng dụng." Đáp án: **S3 lifecycle policy**. Tự viết script chuyển file là thừa. Dùng EFS-IA không liên quan vì dữ liệu nằm trên S3.

---

### Slide 703 · File Architectures: Other possibilities
![Slide 703](images/slide-0703.png)

**🎙️ Theo bài giảng**
- **S3 Object Versioning**: bật lên thì lưu nhiều phiên bản khi object bị sửa.
  - Hữu ích khi nhân viên cần khôi phục một file về phiên bản cũ. Vì mọi thay đổi đều được lưu nên khôi phục file về bất kỳ phiên bản nào, thậm chí cả file system, đều làm được.
  - Sau khi khôi phục phải báo cho gateway biết có thay đổi, bằng API **RefreshCache** trên gateway. Gateway sẽ đồng bộ ở phía sau.
- **S3 Object Lock**: biến File Gateway thành network file system dạng **WORM** (Write Once Read Many).
  - Nếu client sửa hoặc đổi tên file, gateway tạo version mới của object mà không đụng tới các version trước. Bản gốc bị khóa giữ nguyên.
  - Nhờ đó không mất dữ liệu, bản gốc không bao giờ bị xóa. Hữu ích cho compliance, kiểm toán, khôi phục version cũ.

**➕ Bổ sung**
**Mẹo thi:** Khôi phục dữ liệu trên File Gateway từ version cũ → nhớ **RefreshCache**. Cần WORM → **Object Lock**.

**Hiểu sâu hơn:** Versioning và Object Lock là tính năng của S3, nên File Gateway thừa hưởng. Khi người dùng xóa hoặc sửa file qua NFS/SMB, S3 giữ lại các version cũ. Nếu bạn khôi phục version cũ **trực tiếp ở S3**, gateway không biết, nên cần gọi **RefreshCache** để cache khớp với S3. Object Lock (WORM) bảo đảm object không bị xóa/ghi đè trong thời gian giữ (retention).

**Ví dụ (CLI):**

```
aws storagegateway refresh-cache   --file-share-arn arn:aws:storagegateway:us-east-1:111122223333:share/share-ABC123
```

**Tình huống thi:** "Nhân viên xóa nhầm thư mục trên file share File Gateway. Cần khôi phục nhanh." Đáp án: bật **S3 versioning** từ trước, khôi phục version ở S3, sau đó **RefreshCache**. Chỉ dựa vào cache gateway sai vì cache không là backup.

| | Versioning | Object Lock |
|---|---|---|
| Mục đích | Khôi phục version cũ | WORM, tuân thủ |
| Chống xóa | Chỉ giữ version | Có (trong retention) |

---

## Bài 162 – AWS Data Transfer Terminal

### Slide 704 · AWS Data Transfer Terminal
![Slide 704](images/slide-0704.png)

**🎙️ Theo bài giảng**
- Dùng khi dữ liệu **quá nhiều để gửi qua mạng**. Trước đây dùng Snowball, giờ có cách khác.
- AWS có các site vật lý (Los Angeles, New York, London, Tokyo…). Bạn đặt một khung giờ, mang **thiết bị lưu trữ của mình** tới, rồi upload qua đường truyền tốc độ cao, tới **400 Gbps**.
- Site đó tự đẩy dữ liệu thẳng vào **Amazon S3** hoặc endpoint AWS khác trong Region.
- So sánh với dịch vụ khác:
  - Mạng đủ nhanh để upload → dùng **DataSync**.
  - Cần đường riêng (private link) lâu dài → dùng **Direct Connect**.
  - Muốn thay Snowball, chỉ cần mang dữ liệu tới một nơi để AWS lo phần upload → **Data Transfer Terminal**.

**➕ Bổ sung**
| Tình huống | Chọn |
|---|---|
| Mạng đủ nhanh để upload | **DataSync** |
| Cần đường riêng, ổn định, lâu dài | **Direct Connect** |
| Dữ liệu quá lớn, muốn mang thiết bị tới site AWS để nạp một lần | **Data Transfer Terminal** |

**Mẹo thi:** Đề nhấn mạnh "quá nhiều dữ liệu cho băng thông hiện có, nhưng không muốn chờ gửi thiết bị qua đường bưu điện" → Data Transfer Terminal. Còn đề "mạng đủ nhanh" thì đáp án là DataSync.

**Hiểu sâu hơn:** Khi dữ liệu tới hàng trăm TB hoặc PB mà băng thông hạn chế, upload qua mạng mất hàng tuần. Trước đây dùng Snowball (đặt thiết bị, chờ vận chuyển). Terminal cho phép bạn đem **thiết bị lưu trữ của mình** tới cơ sở AWS và dùng đường truyền rất lớn, nên không phải chờ gửi thiết bị qua lại. Cần đặt chỗ trước (reservation).

**Ví dụ:** Hãng xe tự lái có 300 TB dữ liệu cảm biến mỗi ngày thu từ đội xe thử nghiệm ở Los Angeles. Họ đặt lịch, đem ổ đĩa tới site, upload thẳng vào S3.

**Tình huống thi:** "Dữ liệu hàng trăm TB, có sẵn thiết bị lưu trữ, muốn tải lên nhanh mà không chờ Snowball vận chuyển, và có site ở gần." → **Data Transfer Terminal**. DataSync sai vì bị giới hạn bởi băng thông hiện có. Direct Connect sai vì mất thời gian dựng và không phải nhu cầu một lần.

**Bẫy:** Terminal chỉ có ở một số địa điểm. Nếu đề nói ở nơi xa hoặc không thể tự mang tới, Snowball vẫn là đáp án.

---

## Bài 163 – AWS DMS - Database Migration Services

### Slide 705 · DMS – Database Migration Service
![Slide 705](images/slide-0705.png)

**🎙️ Theo bài giảng**
- **DMS** giúp chuyển database lên AWS nhanh và an toàn, có tính chịu lỗi và tự phục hồi (self-healing).
- Database nguồn **vẫn dùng được** trong suốt quá trình di chuyển.
- Hai kiểu migration:
  - **Homogeneous**: cùng engine, ví dụ Oracle → Oracle.
  - **Heterogeneous**: khác engine, ví dụ Microsoft SQL Server → Aurora.
- Hỗ trợ sao chép liên tục bằng **CDC** (change data capture).
- Tác vụ chạy trên **DMS replication instance** do DMS cung cấp, hoặc **DMS Serverless** (dung lượng tự cấp phát).
- Luồng: DB nguồn → DMS replication instance → DB đích.

**➕ Bổ sung**
**Mẹo thi:** "Di chuyển DB với downtime tối thiểu, nguồn vẫn chạy" → DMS với **Full load + CDC**.

**Hiểu sâu hơn:** DMS chạy một **replication instance** (hoặc serverless) nằm giữa nguồn và đích. Nó dùng **endpoint** (cấu hình kết nối) cho nguồn và đích, và **replication task** để định nghĩa việc chuyển gì. Tác vụ đọc log giao dịch của nguồn để thực hiện CDC, nên nguồn phải bật log phù hợp (ví dụ binlog cho MySQL, supplemental logging cho Oracle).

**Ví dụ:** Chuyển Oracle tại chỗ sang Aurora PostgreSQL với downtime vài phút:
1. SCT chuyển schema.
2. DMS full load.
3. DMS CDC chạy tiếp cho tới khi cutover.
4. Dừng ứng dụng, đợi CDC bắt kịp, đổi connection string.

**Tình huống thi:** "Di chuyển DB production lên AWS, gần như không downtime, nguồn tiếp tục nhận ghi." Đáp án: **DMS full load + CDC**. Dump rồi restore cần dừng ghi. Chỉ full load sẽ bỏ lỡ thay đổi trong lúc tải.

**Bẫy:** DMS có thể làm cả **homogeneous** (dùng chính engine) lẫn **heterogeneous**. Đề dễ lừa là "chỉ DMS không làm được khác engine", thực ra phải có SCT cho schema.

---

### Slide 706 · DMS Sources and Targets
![Slide 706](images/slide-0706.png)

**🎙️ Theo bài giảng**
- **Nguồn**:
  - DB tại chỗ và trên EC2: Oracle, Microsoft SQL Server, MySQL, MariaDB, PostgreSQL, MongoDB, SAP, DB2.
  - Azure SQL Database.
  - Mọi database Amazon RDS, kể cả Aurora.
  - Amazon S3.
  - DocumentDB (cho MongoDB).
- **Đích**:
  - DB tự host tại chỗ hoặc trên EC2: Oracle, SQL Server, MySQL, MariaDB, PostgreSQL, SAP.
  - Mọi DB trên RDS, kể cả Aurora.
  - Redshift, DynamoDB, S3, OpenSearch Service, Kinesis Data Streams, MSK, DocumentDB, Timestream, Neptune (slide ghi chỉ full load).
- Lưu ý cho đề thi: **Redshift, Kinesis Data Streams, OpenSearch Service chỉ là đích**, không phải nguồn của DMS.

**➕ Bổ sung**
| | Ví dụ |
|---|---|
| Nguồn | Oracle, SQL Server, MySQL, MariaDB, PostgreSQL, MongoDB, SAP, DB2 (tại chỗ hoặc EC2); Azure SQL Database; mọi RDS/Aurora; S3; DocumentDB |
| Đích | Các DB trên (tại chỗ/EC2), RDS/Aurora, Redshift, DynamoDB, S3, OpenSearch, Kinesis Data Streams, MSK, DocumentDB, Timestream, Neptune (chỉ full load) |

**Mẹo thi:** DMS cho phép đưa dữ liệu quan hệ sang đích NoSQL / streaming / analytics (DynamoDB, Kinesis, Redshift, S3), không chỉ DB sang DB.

**Hiểu sâu hơn:** DMS không chỉ chuyển DB sang DB, nó còn đưa dữ liệu vào các đích phân tích hoặc streaming. Chú ý các đích đặc biệt: **S3, Kinesis Data Streams, Redshift, OpenSearch, DynamoDB**. Cái gì chỉ là đích thì **không** dùng làm nguồn được (Redshift, Kinesis, OpenSearch).

**Ví dụ:**

```
RDS MySQL --DMS CDC--> Kinesis Data Streams --> Lambda / Firehose --> S3
Oracle on-prem --DMS--> Redshift (phân tích)
MySQL --DMS--> OpenSearch (tìm kiếm full-text)
```

**Tình huống thi:** "Sao chép liên tục thay đổi của RDS PostgreSQL vào data lake S3 dạng file Parquet." Đáp án: **DMS với đích S3** (CDC). Dùng Lambda tự viết là thừa. Nếu đề nói nguồn là Redshift thì DMS không phù hợp (Redshift chỉ là đích).

| | Nguồn | Đích |
|---|---|---|
| RDS/Aurora | Có | Có |
| S3 | Có | Có |
| Redshift | Không | Có |
| Kinesis / OpenSearch | Không | Có |

---

### Slide 707 · AWS Schema Conversion Tool (SCT)
![Slide 707](images/slide-0707.png)

**🎙️ Theo bài giảng**
- **SCT** (Schema Conversion Tool) chuyển **schema** của database từ engine này sang engine khác.
- OLTP: từ SQL Server hoặc Oracle sang MySQL, PostgreSQL, Aurora, tức là phải đổi engine nên dùng SCT.
- OLAP: từ Teradata hoặc Oracle sang Redshift.
- Khi di chuyển, SCT chạy cạnh DMS: SCT chuyển schema từ nguồn sang đích, DMS chuyển dữ liệu.
- Cần nhớ: **cùng engine thì không cần SCT**. Ví dụ PostgreSQL tại chỗ → RDS PostgreSQL vẫn là PostgreSQL, RDS chỉ là nền tảng. Kiểu này thầy gọi là migration **replatform** (nhắc lại 7Rs).

**➕ Bổ sung**
**Mẹo thi:** Heterogeneous = **SCT + DMS**. Homogeneous = chỉ **DMS** (hoặc native tool như pg_dump, snapshot).

**Hiểu sâu hơn:** SCT phân tích schema nguồn (bảng, view, stored procedure, function) và chuyển sang cú pháp của engine đích. Phần nào không tự chuyển được, SCT xuất **báo cáo đánh giá** liệt kê việc cần sửa tay. SCT là công cụ cài trên máy của bạn, không phải dịch vụ managed. Nó **chỉ chuyển schema và code**, còn dữ liệu do DMS chuyển.

**Ví dụ:** Oracle (nhiều PL/SQL) → Aurora PostgreSQL. SCT chuyển sang PL/pgSQL, cảnh báo 5% đoạn code cần viết lại. Sau đó DMS nạp dữ liệu.

```
Oracle --SCT (schema)--> Aurora PostgreSQL
Oracle --DMS (data + CDC)--> Aurora PostgreSQL
```

**Tình huống thi:** "Chuyển Teradata data warehouse sang AWS để phân tích." Đáp án: **SCT + DMS sang Redshift**. "Chuyển MySQL tại chỗ sang RDS MySQL" → chỉ cần DMS (hoặc dump/snapshot). Thêm SCT là thừa.

**Bẫy:** Có đáp án ghi "DMS Schema Conversion" (tính năng trong DMS), thực hiện việc tương tự SCT, nhưng cho đề thi, quy tắc vẫn là: khác engine thì phải chuyển schema.

---

### Slide 708 · DMS – Good things to know
![Slide 708](images/slide-0708.png)

**🎙️ Theo bài giảng**
- Kết nối: DMS chạy qua **VPC Peering** (chuyển giữa VPC), **VPN** (site-to-site hoặc software) và **Direct Connect**.
- Ba kiểu tải:
  - **Full load**: trích xuất và nạp toàn bộ một lần.
  - **Full load + CDC**: sau lần tải đầu tiên thì tiếp tục sao chép thay đổi.
  - **CDC only**: chỉ stream các thay đổi.
- **Oracle**:
  - Làm nguồn: hỗ trợ TDE thông qua **BinaryReader**.
  - Làm đích: hỗ trợ **BLOB** trong bảng có **primary key**, và hỗ trợ TDE. Nghĩa là khi chuyển dữ liệu BLOB sang RDS Oracle, bảng phải có primary key đi kèm.
- **OpenSearch**:
  - Không tồn tại như nguồn. Làm đích thì được, ví dụ chuyển MySQL sang OpenSearch qua DMS.
  - Vì vậy DMS không dùng để sao chép dữ liệu OpenSearch. Muốn đưa dữ liệu OpenSearch đi nơi khác phải dùng công cụ riêng của OpenSearch, ví dụ export ra S3 rồi gửi tiếp.

**➕ Bổ sung**
Đề hay hỏi đường kết nối từ tại chỗ vào VPC chứa replication instance: VPN hoặc Direct Connect.

**Hiểu sâu hơn:** DMS replication instance nằm trong VPC của bạn. Muốn nối với nguồn tại chỗ cần đường riêng (VPN/Direct Connect). Với VPC khác dùng peering. Chọn kiểu tải theo mục tiêu: **Full load** (sao chép tĩnh), **Full load + CDC** (migration ít downtime), **CDC only** (đã có sẵn dữ liệu ban đầu, ví dụ từ native backup, chỉ cần bắt kịp thay đổi).

**Ví dụ:** Dataset 20 TB, mạng yếu. Dùng AWS Snowball/ native backup chuyển bản gốc, sau đó DMS **CDC only** để bắt kịp phần thay đổi sau thời điểm backup.

**Tình huống thi:** "Cần giữ hai database đồng bộ liên tục lâu dài (replication liên tục) giữa tại chỗ và AWS." Đáp án: DMS **CDC**. Dùng full load định kỳ gây tải lớn và lệch dữ liệu.

**Bẫy:** Bảng chứa BLOB/LOB cần cấu hình LOB mode phù hợp. Với Oracle đích, BLOB trong bảng cần primary key. Còn OpenSearch **không phải nguồn** nên không thể chuyển dữ liệu OpenSearch bằng DMS.

---

## Bài 164 – Disaster Recovery

### Slide 709 · Disaster Recovery Overview
![Slide 709](images/slide-0709.png)

**🎙️ Theo bài giảng**
- Đề thi chắc chắn có câu hỏi về DR, và làm solutions architect thì phải biết. AWS có một white paper về chủ đề này, thầy tóm tắt lại bằng sơ đồ để bạn không bắt buộc phải đọc.
- **Disaster**: mọi sự kiện gây tác động xấu tới tính liên tục của hoạt động kinh doanh hoặc tài chính. **DR** là chuẩn bị và phục hồi sau thảm họa.
- Các kiểu DR:
  - Tại chỗ → tại chỗ (ví dụ data center ở California và Seattle): DR truyền thống, **rất đắt**.
  - Tại chỗ làm chính, cloud làm dự phòng: **hybrid recovery**.
  - Toàn cloud: AWS Region A → Region B.
- Phải hiểu hai thuật ngữ cho đề thi: **RPO** và **RTO**.

**➕ Bổ sung**

**Hiểu sâu hơn:** DR khác với HA. **HA** (Multi-AZ, Auto Scaling) chống lại lỗi cục bộ như một server hay một AZ. **DR** chống thảm họa lớn (cả data center hoặc cả Region, lỗi do con người, ransomware) và thường cần vị trí vật lý khác hẳn. DR tốn kém nên mức độ đầu tư phải khớp với giá trị kinh doanh của hệ thống: không phải hệ thống nào cũng cần multi-region active-active.

**Ví dụ:** Cửa hàng online nhỏ chấp nhận ngừng 4 giờ và mất 1 giờ dữ liệu: backup cross-Region là đủ. Sàn giao dịch chứng khoán không chấp nhận ngừng quá vài giây: cần multi-site.

**Tình huống thi:** "Công ty có data center tại chỗ, muốn dùng AWS làm site dự phòng, không muốn xây data center thứ hai." Đáp án: **hybrid DR**: sao chép dữ liệu lên AWS (Storage Gateway, DMS, Elastic Disaster Recovery) và dựng hạ tầng khi cần.

**Bẫy:** Multi-AZ **không** thay thế DR khi đề hỏi về lỗi cả Region. Đề thường cố ý đưa Multi-AZ như phương án sai.

---

### Slide 710 · RPO and RTO
![Slide 710](images/slide-0710.png)

**🎙️ Theo bài giảng**
- **RPO** (Recovery Point Objective): liên quan tới tần suất backup, tức là có thể quay ngược về bao xa. Khoảng từ điểm backup gần nhất tới lúc thảm họa là **dữ liệu bị mất**.
  - Ví dụ backup mỗi giờ thì mất tối đa một giờ dữ liệu. RPO có thể là một giờ, có thể là một phút, tùy yêu cầu. Bản chất: chấp nhận mất bao nhiêu dữ liệu.
- **RTO** (Recovery Time Objective): thời điểm bạn phục hồi xong. Khoảng từ lúc thảm họa tới RTO là **thời gian downtime**.
  - Có hệ thống chấp nhận được 24 giờ downtime (thầy nghi ngờ điều đó), có hệ thống chỉ chịu được một phút.
- Tối ưu RPO và RTO sẽ quyết định kiến trúc. Giá trị càng nhỏ thì thường chi phí càng cao.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| RPO | Mất dữ liệu tối đa chấp nhận được (tính theo thời gian) |
| RTO | Thời gian ngừng hoạt động tối đa chấp nhận được |
| Data loss | Mất dữ liệu |
| Downtime | Thời gian ngừng |

**Mẹo thi:** RPO = "mất bao nhiêu dữ liệu", RTO = "mất bao lâu để chạy lại".

**Hiểu sâu hơn:** Hãy vẽ một trục thời gian: backup cuối → **thảm họa** → hệ thống chạy lại. Khoảng trước thảm họa là RPO (dữ liệu có thể mất). Khoảng sau là RTO (thời gian ngừng). RPO được quyết định bởi **tần suất sao chép dữ liệu** (snapshot hằng giờ, replication liên tục). RTO được quyết định bởi **tốc độ dựng lại hệ thống** (có sẵn, hay phải tạo từ đầu, và có tự động hóa không).

**Ví dụ:** Yêu cầu "RPO 5 phút, RTO 30 phút" cho DB:
- Snapshot RDS hằng ngày: RPO 24 giờ, không đạt.
- RDS cross-Region read replica: RPO tính bằng giây tới phút, RTO vài chục phút (promote replica). Đạt.

**Tình huống thi:** "Không được mất quá 1 phút dữ liệu, ngừng tối đa 10 phút." Chọn replication liên tục (Aurora Global Database, DRS), không chọn backup theo giờ.

| | RPO | RTO |
|---|---|---|
| Đo | Dữ liệu mất | Thời gian ngừng |
| Cải thiện bằng | Replication nhanh hơn | Hạ tầng dựng sẵn, tự động hóa |

---

### Slide 711 · Disaster Recovery Strategies
![Slide 711](images/slide-0711.png)

**🎙️ Theo bài giảng**
- Bốn chiến lược: **Backup and Restore**, **Pilot Light**, **Warm Standby**, **Hot Site / Multi Site**.
- Xếp theo RTO: Backup and Restore có RTO dài nhất, rồi Pilot Light, Warm Standby, Multi Site. Càng về sau càng tốn tiền nhưng RTO càng nhanh, nghĩa là downtime ít hơn.
- Thầy sẽ đi qua từng chiến lược về mặt kiến trúc ở các slide sau.

**➕ Bổ sung**
| Chiến lược | Mô tả ngắn | RTO | Chi phí |
|---|---|---|---|
| Backup and Restore | Chỉ có backup, khi sự cố mới dựng lại | Giờ | Thấp nhất |
| Pilot Light | Phần lõi (thường là DB) luôn chạy | Chục phút | Thấp |
| Warm Standby | Hệ thống đầy đủ nhưng nhỏ | Phút | Trung bình |
| Multi Site / Hot Site | Chạy full quy mô, active-active | Giây tới phút | Cao nhất |

**Hiểu sâu hơn:** Bốn chiến lược là bậc thang. Đi lên bậc cao hơn nghĩa là có thêm tài nguyên chạy sẵn, vì vậy trả nhiều tiền hơn đổi lấy RTO/RPO nhỏ hơn. Quy trình chọn: lấy RTO/RPO mà doanh nghiệp yêu cầu, chọn chiến lược **rẻ nhất vẫn đáp ứng**.

| Chiến lược | Dữ liệu | Tầng ứng dụng | RPO thường |
|---|---|---|---|
| Backup & Restore | Snapshot/backup | Chưa có | Giờ |
| Pilot Light | Replicate, DB chạy | Tắt (AMI sẵn) | Phút |
| Warm Standby | Replicate, DB chạy | Chạy, quy mô nhỏ | Giây-phút |
| Multi-Site | Replicate 2 chiều | Chạy full | Gần 0 |

**Tình huống thi:** "RTO vài giờ, ngân sách rất hạn chế." → **Backup & Restore**. "RTO vài chục phút, DB phải luôn cập nhật, giảm chi phí" → **Pilot Light**. "RTO vài phút, chấp nhận chi phí vừa" → **Warm Standby**. "Không được ngừng" → **Multi-Site**.

**Bẫy:** Đề dùng cụm "scaled-down version of the full environment" → Warm Standby, "core components only" → Pilot Light.

---

### Slide 712 · Backup and Restore (High RPO)
![Slide 712](images/slide-0712.png)

**🎙️ Theo bài giảng**
- Backup and Restore có RPO cao.
- Từ data center tại chỗ: dùng **Storage Gateway** đưa dữ liệu lên S3, kèm lifecycle policy chuyển sang **Glacier** để tối ưu chi phí.
- Trên cloud: EBS volume, Redshift, RDS được **snapshot theo lịch**. RPO có thể là 24 giờ hoặc 1 giờ, tùy tần suất snapshot.
- Khi thảm họa: dùng **AMI** để tạo lại EC2, hoặc khôi phục thẳng từ snapshot để tạo lại RDS, EBS volume, Redshift.
- Việc khôi phục tốn nhiều thời gian nên RTO cũng cao.
- Đổi lại **rẻ**: không phải quản lý hạ tầng chạy liên tục, chỉ trả tiền lưu backup, hạ tầng chỉ tạo lại khi có sự cố.
- Tóm lại: dễ, không quá đắt, RPO cao, RTO cao.

**➕ Bổ sung**

**Hiểu sâu hơn:** Đây là chiến lược rẻ nhất vì không có tài nguyên tính toán chạy sẵn. Bạn chỉ trả phí lưu backup. Để RTO không quá dài, hãy **tự động hóa** việc dựng lại bằng CloudFormation và AMI đã chuẩn bị sẵn, và sao chép backup sang Region khác từ trước (nếu không, snapshot nằm cùng Region bị hỏng sẽ mất theo).

**Ví dụ:**

```
Hằng ngày: EBS/RDS snapshot --copy--> Region DR
Thảm họa: CloudFormation tạo VPC + ASG + RDS (restore từ snapshot) -> đổi DNS Route 53
```

```
aws rds copy-db-snapshot --source-db-snapshot-identifier arn:aws:rds:us-east-1:111122223333:snapshot:db1   --target-db-snapshot-identifier db1-dr --region us-west-2 --kms-key-id alias/dr-key
```

**Tình huống thi:** "Hệ thống nội bộ, chấp nhận ngừng vài giờ, mất tối đa 24 giờ dữ liệu, chi phí thấp nhất." Đáp án: **Backup & Restore**. Pilot Light/Warm Standby đều trả tiền cho tài nguyên chạy sẵn không cần thiết.

**Bẫy:** Snapshot RDS mã hóa bằng key mặc định không copy được sang Region khác mà phải chỉ định KMS key đích.

---

### Slide 713 · Disaster Recovery – Pilot Light
![Slide 713](images/slide-0713.png)

**🎙️ Theo bài giảng**
- Một bản thu nhỏ của ứng dụng luôn chạy trên cloud. Thường là phần **lõi quan trọng**, gọi là pilot light.
- Giống Backup and Restore nhưng nhanh hơn vì hệ thống quan trọng đã chạy sẵn. Khi phục hồi chỉ cần bật thêm các phần ít quan trọng hơn.
- Ví dụ: data center có server và database. Trên AWS, dữ liệu từ DB quan trọng được **replicate liên tục** vào **RDS đang chạy**. EC2 chưa quan trọng nên **không chạy**.
- Khi thảm họa, **Route 53** failover, EC2 được tạo ra và chạy trên cloud, RDS đã sẵn sàng.
- Kết quả: RPO thấp hơn, RTO thấp hơn, vẫn kiểm soát được chi phí (chỉ RDS chạy).
- Là lựa chọn rất phổ biến. Nhớ rằng nó chỉ dành cho các hệ thống lõi quan trọng.

**➕ Bổ sung**
Pilot Light khác Warm Standby ở chỗ tầng ứng dụng **chưa chạy**.

**Hiểu sâu hơn:** Tên "pilot light" lấy từ ngọn lửa mồi của bếp gas: nhỏ, luôn cháy, và sẵn sàng đốt cả bếp. Ở đây, "ngọn lửa mồi" là **dữ liệu** (DB replicate liên tục). Phần còn lại (EC2, ELB) có sẵn định nghĩa (AMI, CloudFormation, launch template) nhưng chưa chạy, nên khi cần chỉ việc khởi tạo.

**Ví dụ:** 

```
Bình thường: On-prem DB --replicate--> RDS (chạy)    EC2: AMI sẵn, KHÔNG chạy
Thảm họa:    Route 53 failover -> ELB + ASG (launch từ AMI) -> RDS (đã có dữ liệu)
```

**Tình huống thi:** "RTO khoảng 30-60 phút, dữ liệu cập nhật gần thời gian thực, chi phí thấp." Đáp án: **Pilot Light**. Backup & Restore sai vì RPO lớn hơn. Warm Standby đắt hơn vì chạy sẵn tầng ứng dụng.

| | Pilot Light | Warm Standby |
|---|---|---|
| DB | Chạy | Chạy |
| App/EC2 | Tắt | Chạy tối thiểu |
| RTO | Dài hơn | Ngắn hơn |

---

### Slide 714 · Warm Standby
![Slide 714](images/slide-0714.png)

**🎙️ Theo bài giảng**
- Hệ thống đầy đủ đã chạy nhưng ở **kích thước tối thiểu**. Khi có thảm họa thì scale lên tải production.
- Ví dụ phức tạp hơn: data center có reverse proxy, app server, primary database; **Route 53** đang trỏ DNS về data center.
- Trên cloud: dữ liệu replicate sang **RDS secondary đang chạy**, có **EC2 Auto Scaling group** ở dung lượng tối thiểu, và có **ELB** sẵn sàng.
- Khi thảm họa: dùng Route 53 failover sang ELB, và ứng dụng chuyển sang lấy dữ liệu từ RDS bên cloud. Sau đó Auto Scaling scale rất nhanh.
- Tốn kém hơn vì ELB và EC2 Auto Scaling chạy liên tục, nhưng giảm được RPO và RTO.

**➕ Bổ sung**

**Hiểu sâu hơn:** Warm Standby chạy một bản **thu nhỏ nhưng đầy đủ chức năng** của hệ thống. Vì đã chạy, bạn có thể kiểm thử nó thường xuyên và nhận biết ngay khi nó hỏng. Khi thảm họa, Auto Scaling tăng số instance, nên RTO là thời gian scale, thường vài phút. Nên nhớ cần quota/capacity đủ ở Region DR (cân nhắc On-Demand Capacity Reservation nếu phải chắc chắn).

**Ví dụ:** Production dùng 20 instance. Region DR chạy 2 instance và Aurora replica. Khi thảm họa, ASG min tăng lên 20.

```
aws autoscaling update-auto-scaling-group --auto-scaling-group-name app-dr   --min-size 20 --desired-capacity 20 --region us-west-2
```

**Tình huống thi:** "Ứng dụng phục vụ khách hàng, RTO vài phút, có thể giảm chi phí hơn multi-site." Đáp án: **Warm Standby**. Pilot Light sai vì phải khởi động EC2 từ đầu (lâu hơn). Multi-Site sai vì đắt hơn mức yêu cầu.

---

### Slide 715 · Multi Site / Hot Site Approach
![Slide 715](images/slide-0715.png)

**🎙️ Theo bài giảng**
- RTO rất thấp (phút hoặc giây) nhưng **rất đắt**.
- Có hai hệ thống production quy mô đầy đủ, một ở AWS và một tại chỗ, với data replication giữa chúng.
- **Route 53** có thể định tuyến request tới cả data center và AWS: mô hình **active-active**.
- Failover có thể xảy ra bất kỳ lúc nào (ví dụ EC2 chuyển sang RDS database khác nếu cần). Đắt, nhưng sẵn sàng failover ngay, và là hạ tầng nhiều data center.

**➕ Bổ sung**

**Hiểu sâu hơn:** Multi-Site (active-active) có hai môi trường đều phục vụ người dùng, nên không có "failover" đúng nghĩa: khi một bên hỏng, bên kia nhận toàn bộ lưu lượng. Điểm khó là **dữ liệu**: ghi ở cả hai nơi cần cơ chế đồng bộ hai chiều (ví dụ DynamoDB Global Tables) hoặc quy tắc phân vùng. Route 53 dùng **weighted** hoặc **latency** routing kèm health check.

**Ví dụ:** Ứng dụng toàn cầu: người dùng châu Á vào Tokyo, châu Âu vào Frankfurt (latency routing). Nếu Tokyo hỏng, health check fail và Route 53 đưa người dùng sang Frankfurt.

**Tình huống thi:** "Không chấp nhận downtime, RPO gần 0, chi phí không phải vấn đề." Đáp án: **Multi-Site Active-Active**. Warm Standby vẫn cần thời gian scale nên RTO là vài phút.

**Bẫy:** Active-active **đắt gấp đôi** và phức tạp ở phần dữ liệu. Nếu đề nói "giảm chi phí" thì loại phương án này.

---

### Slide 716 · All AWS Multi Region
![Slide 716](images/slide-0716.png)

**🎙️ Theo bài giảng**
- Nếu toàn bộ chạy trên cloud, kiến trúc tương tự nhưng là **multi-region**.
- Dùng **Aurora**: có primary database ở một Region, và **Aurora Global Database** replicate sang Region khác.
- Cả hai Region đều chạy, khi failover thì Region kia sẵn sàng chạy production đầy đủ.
- Việc chọn chiến lược DR tùy bạn. Đề thi sẽ đưa kịch bản và hỏi nên chọn backup and restore, pilot light, warm standby hay multi site/hot site.

**➕ Bổ sung**
**Ví dụ / Use case:** Ứng dụng tài chính cần RTO vài phút trở xuống, chấp nhận chi phí gấp đôi hạ tầng → multi-region active-active hoặc warm standby.

**Hiểu sâu hơn:** Khi cả hai site đều là AWS, bạn có các dịch vụ hỗ trợ sẵn nhân bản multi-region:

| Thành phần | Công cụ |
|---|---|
| Aurora | **Aurora Global Database** (RPO thường dưới 1 giây, RTO tính bằng phút) |
| DynamoDB | **Global Tables** (multi-writer) |
| S3 | **Cross-Region Replication** |
| DNS | **Route 53** failover/latency + health check |
| Hạ tầng | CloudFormation StackSets |

**Ví dụ:**

```
Users -> Route 53 (failover) -> Region A: ALB -> ASG -> Aurora (primary)
                             -> Region B: ALB -> ASG -> Aurora (secondary, read-only)
Aurora Global Database: A --replicate (storage-level)--> B
```

**Tình huống thi:** "Aurora MySQL cần DR sang Region khác với RPO vài giây." Đáp án: **Aurora Global Database**. Cross-region read replica (dùng binlog) có độ trễ cao hơn và failover thủ công phức tạp. Snapshot copy có RPO lớn.

**Bẫy:** Aurora Global cho phép ghi ở một Region duy nhất (trừ tính năng write forwarding), khác với DynamoDB Global Tables.

---

### Slide 717 · Disaster Recovery Tips
![Slide 717](images/slide-0717.png)

**🎙️ Theo bài giảng**
Phần này thiên về thực tế.
- **Backup**:
  - EBS snapshot, RDS automated backup và snapshot...
  - Đẩy đều đặn lên S3 / S3-IA / Glacier, dùng lifecycle policy, **Cross Region Replication** để backup nằm ở Region khác.
  - Từ tại chỗ lên cloud: **Snowball** hoặc **Storage Gateway**.
- **High Availability**:
  - **Route 53** chuyển DNS từ Region này sang Region khác, rất hữu ích và dễ làm.
  - Multi-AZ: RDS Multi-AZ, ElastiCache Multi-AZ, EFS, S3 (sẵn sàng cao mặc định nếu bật).
  - Nếu dùng Direct Connect tới AWS mà đường truyền đứt, dùng **Site-to-Site VPN** làm phương án phục hồi.
- **Replication**:
  - RDS cross-Region replication, Aurora Global Database.
  - Phần mềm replicate database từ tại chỗ lên RDS.
  - Storage Gateway.
- **Automation**:
  - **CloudFormation**, **Elastic Beanstalk** dựng lại cả môi trường mới rất nhanh.
  - **CloudWatch** để recover hoặc reboot EC2 khi alarm báo lỗi.
  - **Lambda** để tự động hóa tùy biến, cả những việc ngoài REST API, có thể tự động hóa cả hạ tầng AWS.
  - Tự động hóa được toàn bộ DR thì rất thuận lợi.
- **Chaos testing**: muốn biết có phục hồi được không thì tự tạo thảm họa.
  - Ví dụ nổi tiếng: Netflix chạy toàn bộ trên AWS và có "**Simian Army**", ngẫu nhiên tắt EC2 (và nhiều thứ khác) ngay trên **production**, không phải dev hay test, để chắc hạ tầng chịu được lỗi.

**➕ Bổ sung**
| Nhóm | Công cụ |
|---|---|
| Backup | EBS snapshot, RDS automated backup/snapshot, S3 / S3-IA / Glacier, lifecycle, CRR; từ tại chỗ dùng Storage Gateway |
| High Availability | Route 53; RDS Multi-AZ, ElastiCache Multi-AZ, EFS, S3; Site-to-Site VPN dự phòng cho Direct Connect |
| Replication | RDS cross-Region replica, Aurora Global Database, Storage Gateway |
| Automation | CloudFormation / Elastic Beanstalk, CloudWatch, Lambda |
| Chaos | Chaos engineering, Simian Army |

**Mẹo thi:** Direct Connect đứt → **Site-to-Site VPN** làm đường dự phòng (rẻ, dựng nhanh). Cần dựng lại cả môi trường nhanh và lặp lại được → **CloudFormation**.

**Hiểu sâu hơn:** Slide này là "hộp công cụ" để ghép thành giải pháp. Nguyên tắc: **tự động hóa** (IaC, runbook) để thảm họa lúc 3 giờ sáng không phụ thuộc người, và **kiểm thử** định kỳ (game day, FIS) vì DR chưa test thì coi như chưa có.

**Ví dụ:** Quy trình DR tự động:

```
CloudWatch Alarm / Route 53 health check
   -> EventBridge -> Lambda / SSM Automation
      -> promote RDS replica -> scale ASG -> cập nhật Route 53
```

**Tình huống thi:** "Cần dựng lại toàn bộ môi trường production ở Region khác nhanh chóng, nhất quán." Đáp án: **CloudFormation** (hoặc StackSets) kèm AMI/snapshot được copy sang Region đích. Dựng thủ công bằng console là sai vì chậm và dễ sai sót.

**Bẫy:**
- AMI và snapshot là **theo Region**: phải copy chủ động sang Region khác.
- Route 53 là dịch vụ global, nên vẫn hoạt động khi một Region hỏng, rất hợp để làm cổng chuyển failover.
- Direct Connect là liên kết đơn: cần dự phòng bằng liên kết thứ hai hoặc Site-to-Site VPN.

---

## Bài 165 – AWS FIS - Fault Injection Simulator

### Slide 718 · AWS Fault Injection Service (FIS)
![Slide 718](images/slide-0718.png)

**🎙️ Theo bài giảng**
- **FIS** giúp chứng minh workload chịu được lỗi trước khi sự cố thật xảy ra. Đây là **managed chaos engineering**.
- Cách làm: thiết kế một thí nghiệm (một lỗi), FIS áp lỗi đó lên các **target**.
  - Target chọn theo tag, theo AZ, theo ID instance, hoặc bất kỳ thứ gì trong hạ tầng.
  - Chọn lấy ALL, một COUNT, hoặc một PERCENT. Cách chọn này quyết định **blast radius** của sự cố.
- Phải đặt **stop condition**: khi nào dừng thí nghiệm nếu mọi thứ đi sai. Dùng một **CloudWatch alarm**, nếu không FIS có thể phá quá nhiều hạ tầng.
- Có thể thử lỗi trên EC2, ECS, EKS, RDS, và cả lỗi mạng như làm một AZ ngừng hoạt động hoặc một subnet hỏng.
- Có sẵn các **template dựng sẵn** tạo ra các sự cố mong muốn.

**➕ Bổ sung**
Một experiment template gồm Actions, Targets (kèm selection mode), Stop conditions, và một IAM role cho FIS có quyền thực hiện hành động.

**Mẹo thi:** "Kiểm tra ứng dụng chịu lỗi AZ/instance một cách có kiểm soát" → FIS. "Giới hạn thiệt hại khi thử nghiệm" → stop condition (CloudWatch alarm) và selection mode.

**Hiểu sâu hơn:** Thay vì chờ sự cố thật, FIS cho bạn **chủ động** gây lỗi trong phạm vi kiểm soát để xem hệ thống phản ứng thế nào. Hai chốt an toàn: **selection mode** (giới hạn bao nhiêu target bị ảnh hưởng) và **stop condition** (alarm tự dừng thí nghiệm). FIS cần một **IAM role** cho phép nó thực hiện các hành động trên tài nguyên.

**Ví dụ:** Thí nghiệm "dừng 30% EC2 có tag `app=web`" kèm stop condition. Template rút gọn:

```json
{
  "description": "Stop 30% web instances",
  "targets": { "web": { "resourceType": "aws:ec2:instance",
    "resourceTags": { "app": "web" }, "selectionMode": "PERCENT(30)" } },
  "actions": { "stop": { "actionId": "aws:ec2:stop-instances",
    "targets": { "Instances": "web" } } },
  "stopConditions": [{ "source": "aws:cloudwatch:alarm",
    "value": "arn:aws:cloudwatch:us-east-1:111122223333:alarm:HighErrorRate" }]
}
```

**Tình huống thi:** "Kiểm chứng ứng dụng vẫn chạy khi mất một AZ, và tự dừng nếu lỗi vượt ngưỡng." Đáp án: **FIS + stop condition CloudWatch alarm**. Tự tắt instance bằng tay là không kiểm soát được.

---

### Slide 719 · FIS – Designing Chaos Experiments
![Slide 719](images/slide-0719.png)

**🎙️ Theo bài giảng**
Các bước thiết kế thí nghiệm:
1. Đặt **giả thuyết**. Ví dụ: nếu một AZ hỏng thì độ trễ ở phân vị 99 (p99) vẫn dưới 500 ms.
2. Xác định **steady state** bằng các metric CloudWatch (độ trễ, tỉ lệ lỗi), rồi tạo alarm để dừng khi lỗi chạm 5%.
3. Bắt đầu chạy ở **pre-production**, sau đó lên production khi đã tự tin và quen với chaos engineering hơn.
4. **Tự động hóa trong CI/CD**: mỗi lần deploy lại ứng dụng qua một stage CodePipeline thì test lại bằng FIS.

**➕ Bổ sung**

**Hiểu sâu hơn:** Chaos engineering là khoa học thực nghiệm: có giả thuyết, đo lường, thay đổi một biến, so sánh kết quả. Không phải "phá cho vui". Nếu thí nghiệm cho thấy giả thuyết sai, đó là bạn đã tìm được điểm yếu **trước** khi khách hàng gặp.

**Ví dụ:**
- Giả thuyết: "Mất một AZ, p99 latency vẫn dưới 500 ms và lỗi dưới 1%".
- Steady state: p99 hiện tại 200 ms, lỗi 0,1%.
- Chạy FIS ở môi trường staging, quan sát CloudWatch.
- Kết quả: p99 lên 900 ms vì ASG scale chậm → tăng min size, điều chỉnh health check, chạy lại.

**Tình huống thi:** "Muốn kiểm tra khả năng chịu lỗi của mỗi bản phát hành mà không tốn công thủ công." Đáp án: **tích hợp FIS vào CodePipeline** (stage test chaos). Chạy thí nghiệm thủ công mỗi quý không bắt được lỗi do bản mới.

**Bẫy:** Đề ưu tiên chạy ở pre-production trước và có stop condition. Phương án "chạy thẳng production không giới hạn" là sai.

---

### Slide 720 · FIS – Example: AZ Failure & Route 53 Failover
![Slide 720](images/slide-0720.png)

**🎙️ Theo bài giảng**
- Câu hỏi cần kiểm chứng: failover có xảy ra đúng trong **RTO** không?
- Ví dụ 1: có primary Region với hai AZ. FIS làm hỏng cả một AZ (dừng instance, chặn traffic subnet), và có alarm làm stop condition.
- Ví dụ 2 (failover test): làm hỏng toàn bộ Region chính, kiểm tra DNS có chuyển sang Region phụ không.
  - Đo thời gian: phát hiện có đủ nhanh không, failover có đủ nhanh không, tổng có nằm trong RTO không.
  - Nằm trong RTO thì tốt. Nếu không thì phải cải thiện.
- Chạy lại sau mỗi thay đổi lớn.

**➕ Bổ sung**
Thời gian phát hiện của Route 53 health check = **khoảng cách giữa các lần check × số lần fail liên tiếp**, cộng với **DNS TTL**. So tổng này với RTO. Nếu vượt thì giảm interval, giảm TTL...

**Hiểu sâu hơn:** Thời gian failover thực tế gồm: thời gian **phát hiện** (health check) + thời gian **chuyển DNS** (TTL) + thời gian **khởi động/scale** hệ thống phía còn lại. Chỉ có thí nghiệm mới cho biết con số thật. Ví dụ health check interval 30 giây, ngưỡng 3 lần lỗi = 90 giây phát hiện; TTL 60 giây thêm vào; tổng hơn 2 phút trước khi tính tới thời gian scale.

**Ví dụ:** FIS có action `aws:network:disrupt-connectivity` (scope theo AZ/subnet) để mô phỏng mất kết nối của một AZ, và các action cho EC2, RDS failover. Quan sát CloudWatch xem lỗi 5xx kéo dài bao lâu.

**Tình huống thi:** "Muốn chắc chắn failover sang Region phụ nằm trong RTO 5 phút." Đáp án: chạy **FIS**, đo thời gian thực tế. Chỉ tính toán trên giấy hoặc đọc tài liệu thì không đủ.

**Bẫy:** DNS TTL cao khiến client vẫn dùng IP cũ sau failover. Khi thiết kế DR hãy giảm TTL cho record quan trọng.

---

## Bài 166 – Resilience Hub

### Slide 721 · AWS Resilience Hub
![Slide 721](images/slide-0721.png)

**🎙️ Theo bài giảng**
- **Resilience Hub** dùng để quản lý tập trung và cải thiện "tư thế chịu lỗi" (resilience posture) của ứng dụng: đặt mục tiêu, đánh giá, triển khai khuyến nghị.
- Quy trình:
  1. **Định nghĩa ứng dụng**: từ CloudFormation stack, Resource Groups, Terraform hoặc EKS cluster.
  2. **Đặt mục tiêu** **RTO** và **RPO** cho ứng dụng.
  3. Hub **đánh giá** ứng dụng theo AWS **Well-Architected Framework**.
  4. Đưa ra **khuyến nghị** có thể hành động, dưới dạng **SOP** (Standard Operating Procedure): chuỗi bước để khôi phục ứng dụng khi có sự cố.
- **Resilience drift detection**: báo khi ứng dụng không còn đạt resilience policy.
- Tích hợp **FIS** để kiểm chứng ứng dụng phục hồi trong mục tiêu đã định.
- Có thể thiết lập multi-account qua **AWS Organizations**, với **delegated administrator**.

**➕ Bổ sung**
| | Resilience Hub | FIS |
|---|---|---|
| Vai trò | Đánh giá, khuyến nghị, theo dõi | Gây lỗi thật để thử |
| Đầu ra | Báo cáo, SOP, cảnh báo drift | Kết quả thí nghiệm |

**Hiểu sâu hơn:** Resilience Hub không tạo lỗi, nó **phân tích kiến trúc** và so với **resilience policy** (mục tiêu RTO/RPO cho các loại sự cố: ứng dụng, hạ tầng, AZ, Region). Kết quả là điểm tuân thủ (compliant/breached) và danh sách khuyến nghị. Có thể lấy khuyến nghị dưới dạng template CloudFormation, SOP của Systems Manager và alarm CloudWatch.

**Ví dụ:** Ứng dụng có RDS single-AZ và policy RTO/RPO 1 giờ cho sự cố AZ. Hub báo **policy breached** và khuyến nghị bật Multi-AZ và thêm backup.

**Tình huống thi:** "Có kiến trúc ứng dụng trong CloudFormation, muốn tự động đánh giá có đạt RTO 30 phút / RPO 5 phút không, và nhận khuyến nghị cải thiện." Đáp án: **AWS Resilience Hub**. Trusted Advisor sai vì không đánh giá theo RTO/RPO của ứng dụng. FIS sai vì chỉ gây lỗi để thử.

| | Resilience Hub | FIS | Trusted Advisor |
|---|---|---|---|
| Làm gì | Đánh giá theo RTO/RPO | Gây lỗi | Kiểm tra best practice chung |

---

### Slide 722 · AWS Resilience Hub (quy trình)
![Slide 722](images/slide-0722.png)

**🎙️ Theo bài giảng**
Vòng lặp tóm tắt:
1. **Add Application**: khai báo tài nguyên của ứng dụng.
2. **Assess**: định nghĩa resilience policy và đánh giá, tìm điểm yếu.
3. **Take Action**: triển khai khuyến nghị, alarm, SOP.
4. **Test**: chạy thử bằng FIS.
5. **Track**: theo dõi resilience posture. Nếu có thay đổi thì cơ chế **drift detection** báo khi trạng thái tuân thủ đổi.

**➕ Bổ sung**

**Hiểu sâu hơn:** Năm bước tạo thành một **vòng liên tục**: không phải đánh giá một lần rồi quên. Lý do: kiến trúc thay đổi thường xuyên (thêm tài nguyên, đổi cấu hình), nên một ứng dụng từng đạt RTO/RPO có thể trở lại vi phạm. Drift detection báo cho bạn khi điều đó xảy ra.

| Bước | Việc | Kết quả |
|---|---|---|
| Add Application | Khai báo qua CloudFormation/Terraform/Resource Groups/EKS | Danh sách tài nguyên |
| Assess | Gắn resilience policy | Báo cáo tuân thủ |
| Take Action | Làm theo khuyến nghị, SOP | Kiến trúc tốt hơn |
| Test | FIS | Bằng chứng thực nghiệm |
| Track | Drift detection | Cảnh báo khi lệch |

**Tình huống thi:** "Muốn được cảnh báo khi thay đổi cấu hình làm ứng dụng không còn đạt RTO/RPO." Đáp án: **Resilience Hub drift detection**. AWS Config có thể ghi thay đổi cấu hình nhưng không biết mục tiêu RTO/RPO của ứng dụng.

---

### Slide 723 · AWS Resilience Hub (Assessment Report, Recommendations)
![Slide 723](images/slide-0723.png)

**🎙️ Theo bài giảng**
- Ví dụ trong console: định nghĩa một ứng dụng mẫu, rồi xem nó có tuân thủ policy không.
- Nếu trạng thái là **policy breach**, mở **assessment report** và xem phần **recommendations**.
- Ví dụ: một RDS instance vi phạm policy, Hub đưa hai phương án:
  - Phương án 1: tối ưu chi phí và ít thay đổi nhất, gồm 7 thay đổi cần làm để đạt RTO/RPO đã đặt.
  - Phương án 2: tối ưu theo hướng AZ (availability zone) RTO/RPO, gồm 9 thay đổi.
- Giá trị: đánh giá được kiến trúc và nhận được khuyến nghị rất cụ thể để đạt yêu cầu resilience.

**➕ Bổ sung**
Báo cáo cho biết ứng dụng có đạt RTO/RPO mục tiêu không, kèm đề xuất cải thiện (ví dụ thêm Multi-AZ, backup, replica).

**Hiểu sâu hơn:** Báo cáo đánh giá nói rõ **RTO/RPO ước tính** so với **mục tiêu** cho từng loại sự cố, theo từng thành phần. Khuyến nghị thường có nhiều phương án với đánh đổi khác nhau (chi phí, số thay đổi, mức cải thiện). Việc của bạn là chọn phương án phù hợp ngân sách rồi triển khai (thường bằng IaC).

**Ví dụ:** Báo cáo cho một ứng dụng web:
- DynamoDB: đạt (PITR bật).
- EC2 trong 1 AZ: vi phạm → khuyến nghị trải qua 2 AZ trong ASG.
- RDS: vi phạm → Multi-AZ, hoặc cross-Region replica nếu cần chịu sự cố Region.

**Tình huống thi:** "Resilience Hub báo ứng dụng vi phạm RTO cho sự cố cấp Region, chi phí tối thiểu?" Chọn khuyến nghị đáp ứng mức yêu cầu, không dư (ví dụ pilot light/cross-Region backup thay vì multi-site nếu RTO đủ).

**Bẫy:** Hub chỉ **đánh giá và khuyến nghị**. Nó không tự động sửa tài nguyên của bạn.

---

## Bài 167 – VM Migrations Services

### Slide 724 · Server Migration – Discover, Assess, Migrate
![Slide 724](images/slide-0724.png)

**🎙️ Theo bài giảng**
- Chủ đề này ít quan trọng hơn trước, thầy chỉ điểm qua. Tình huống: nhiều server tại chỗ cần chuyển lên AWS.
- Bước 1: dùng **AWS Transform**, các AI agent phát hiện server, đánh giá và lập kế hoạch các đợt migration (migration waves). Tức là discovery và assessment.
  - Các công cụ cũ như **Application Discovery Service** và **Migration Hub** đã đóng cho khách hàng mới. Giờ dùng AWS Transform.
- Bước 2: **AWS Transform MGN**, trước đây tên **Application Migration Service**. Dùng để **rehost** server lên EC2: lấy image của server và chạy nguyên trạng trên EC2.
  - Quy trình: sao chép **liên tục** máy/image, bạn **test**, rồi **cut over** trong vài phút.
- Bộ công cụ mới: AWS Transform và Transform MGN để discover, assess, replicate, test, và migrate từ tại chỗ lên EC2.

**➕ Bổ sung**
**Mẹo thi:** Tên cũ **Application Migration Service (MGN)** vẫn có thể xuất hiện trong đề. Nó thay thế SMS (Server Migration Service) cũ. Cả hai nhằm "lift and shift" server lên EC2. Hướng này là **Rehost** trong 7Rs.

**Hiểu sâu hơn:** Migration server gồm ba giai đoạn: **Discover** (có bao nhiêu server, chúng nói chuyện với nhau thế nào, dùng tài nguyên ra sao), **Assess** (chọn chiến lược 7Rs, ước tính chi phí, chia thành các đợt - migration wave theo nhóm ứng dụng phụ thuộc nhau), **Migrate** (sao chép, test, cut over). Việc gom đúng các server phụ thuộc vào cùng một đợt rất quan trọng: nếu chuyển web server mà DB còn ở tại chỗ thì độ trễ tăng vọt.

**Ví dụ:**

```
On-prem server --(agent)--> AWS replication servers --> EBS staging
   -> Test instance (kiểm tra) -> Cutover -> EC2 production
```

**Tình huống thi:** "Cần lift and shift hàng trăm server vật lý và VM lên EC2, ít downtime, có thể thử trước khi chuyển." Đáp án: **Application Migration Service (AWS Transform MGN)**: sao chép liên tục, test không ảnh hưởng nguồn, cutover vài phút. DMS sai vì chỉ lo database. Tự tạo AMI thủ công không mở rộng được.

**Bẫy:** Đề cũ có thể ghi **Application Discovery Service**, **Migration Hub**, **SMS**. Biết chúng cùng chức năng, nhưng dịch vụ mới là Transform và MGN.

---

### Slide 725 · AWS Elastic Disaster Recovery (DRS)
![Slide 725](images/slide-0725.png)

**🎙️ Theo bài giảng**
- **Elastic Disaster Recovery (DRS)**: khôi phục server trên AWS trong vài phút sau thảm họa.
- Server nguồn nằm ở data center hoặc cloud khác. DRS sao chép **block-level liên tục** vào một **staging area** chi phí thấp trên AWS (EC2 nhỏ và EBS volume).
- **Failover**: vì mọi thứ đã sẵn trên AWS nên dựng recovery instance trong vài phút. **RPO tính bằng giây, RTO tính bằng phút**.
- **Drill**: chạy thử bằng test instance bất cứ lúc nào mà không ảnh hưởng production.
- **Failback**: quay về site gốc khi đã khôi phục xong.
- Nhờ vậy AWS trở thành chiến lược DR của bạn.

**➕ Bổ sung**
Chỉ failover mới là sự kiện DR thật. Drill dùng cùng dữ liệu nhân bản nhưng chỉ để thử.

| | MGN | DRS |
|---|---|---|
| Mục đích | Chuyển vĩnh viễn lên AWS | Giữ bản dự phòng sẵn sàng |
| Kết thúc | Cut over rồi dừng sao chép | Sao chép liên tục, chỉ failover khi có sự cố |

**Hiểu sâu hơn:** DRS cài **agent** trên server nguồn. Agent sao chép block-level liên tục vào **staging area** (EC2 replication server nhỏ + EBS rẻ). Chi phí nền thấp vì chỉ trả tiền lưu trữ và vài instance nhỏ. Khi failover, DRS khởi chạy **recovery instance** từ dữ liệu đã nhân bản, nên RTO tính bằng phút.

**Ví dụ:** Công ty có 50 server Windows và Linux tại chỗ, không muốn xây data center DR thứ hai. Cài DRS agent, cấu hình launch settings (loại instance, subnet). Mỗi quý chạy drill. Khi data center mất điện, failover; khi nguồn phục hồi, failback.

```
On-prem --agent, block-level--> Staging (EBS + EC2 nhỏ)
Failover: Staging --> Recovery EC2 (full size)
```

**Tình huống thi:** "DR cho server vật lý tại chỗ, RPO tính bằng giây, RTO tính bằng phút, chi phí nền thấp." Đáp án: **Elastic Disaster Recovery**. Backup & Restore bằng AMI có RPO/RTO lớn. Multi-site đắt hơn mức cần.

**Bẫy:** MGN và DRS cùng công nghệ sao chép nhưng mục đích khác. Chuyển vĩnh viễn → MGN, dự phòng DR → DRS.

---

### Slide 726 · On-premises strategy with AWS
![Slide 726](images/slide-0726.png)

**🎙️ Theo bài giảng**
Tóm tắt chiến lược tại chỗ + AWS:
- Có thể tải **Amazon Linux 2023** dưới dạng VM image, chạy trên VMware, KVM hoặc Microsoft Hyper-V.
- **AWS Transform**: discover, assess, lập kế hoạch migration từ tại chỗ.
- **AWS Transform MGN**: migrate VM lên AWS bằng replication.
- **Elastic Disaster Recovery**: lập chiến lược DR bằng cách giữ bản sao server và dữ liệu trên AWS.
- **DMS**: migrate database theo mọi hướng, tại chỗ → AWS, AWS → AWS, AWS → tại chỗ. Dùng với các công nghệ DB mà DMS hỗ trợ, ví dụ Oracle, MySQL, DynamoDB. Cần xem kỹ bảng nguồn/đích cụ thể.

**➕ Bổ sung**
| Nhu cầu | Công cụ |
|---|---|
| Chạy Amazon Linux 2023 tại chỗ | Tải VM image (VMware, KVM, Hyper-V) |
| Khám phá, đánh giá, lập kế hoạch | AWS Transform |
| Di chuyển VM lên AWS | AWS Transform MGN |
| DR cho server | Elastic Disaster Recovery |
| Di chuyển database | DMS |

**Hiểu sâu hơn:** Slide là bản đồ chọn công cụ cho hành trình tại chỗ → AWS. Một dự án thực tế dùng nhiều công cụ cùng lúc: Transform lên kế hoạch, MGN chuyển server ứng dụng, DMS chuyển database, DataSync/Storage Gateway chuyển và mở rộng file, DRS lo DR.

**Ví dụ:** Kế hoạch 6 tháng cho một công ty:

```
Tháng 1: AWS Transform (discovery, đánh giá, chia wave)
Tháng 2-4: MGN (server), DMS + SCT (database), DataSync (file)
Tháng 5: Cutover từng wave, Direct Connect + VPN dự phòng
Tháng 6: Elastic Disaster Recovery cho hệ thống còn tại chỗ, tắt site cũ
```

**Tình huống thi:** "Chuyển một Oracle database 5 TB sang Aurora PostgreSQL, và các server ứng dụng sang EC2." Đáp án: **SCT + DMS cho DB, MGN cho server**. Dùng MGN cho database khác engine không đổi được engine.

| Đối tượng | Công cụ |
|---|---|
| Server/VM | MGN |
| Database | DMS (+ SCT) |
| File/NAS | DataSync |
| Kế hoạch | AWS Transform |
| DR | DRS |

---

## Bài 168 – AWS Backup

### Slide 727 · AWS Backup
![Slide 727](images/slide-0727.png)

**🎙️ Theo bài giảng**
- **AWS Backup** là dịch vụ fully managed, quản lý và tự động hóa backup tập trung cho nhiều dịch vụ AWS. Danh sách dịch vụ hỗ trợ ngày càng dài.
- Mục đích: có một nơi trung tâm, không cần viết script riêng hay làm thủ công, có cái nhìn chung về chiến lược backup.
- Một số dịch vụ quan trọng được hỗ trợ:
  - EC2 và EBS, S3.
  - RDS (mọi engine), Aurora, DynamoDB, DocumentDB, Neptune.
  - EFS, FSx.
  - Storage Gateway (Volume Gateway).
  - Thêm nữa: Redshift, Timestream...
- Hỗ trợ **backup cross-Region**: đẩy backup sang Region khác cho chiến lược DR, quản lý tại một chỗ.
- Hỗ trợ **backup cross-account** nếu bạn dùng nhiều account.

**➕ Bổ sung**

**Hiểu sâu hơn:** Trước AWS Backup, mỗi dịch vụ có cách backup riêng (EBS snapshot, RDS automated backup, DynamoDB backup...), nên khó quản lý và báo cáo chung. AWS Backup gom lại trong **một plan, một vault, một chỗ theo dõi (và Backup Audit Manager)**. Bạn vẫn có thể dùng backup native; AWS Backup thêm quản trị tập trung, cross-Region, cross-account và Vault Lock.

**Ví dụ:** Công ty có EC2, RDS, EFS, DynamoDB. Thay vì 4 lịch backup khác nhau, tạo **một backup plan** gán theo tag.

**Tình huống thi:** "Cần chính sách backup thống nhất cho EBS, RDS, EFS, DynamoDB, có báo cáo tuân thủ và copy sang Region khác." Đáp án: **AWS Backup**. Tự viết Lambda chạy snapshot cho từng dịch vụ tốn công bảo trì và thiếu báo cáo tập trung.

**Bẫy:** AWS Backup **không** thay thế replication. Nó là backup theo thời điểm (RPO phụ thuộc lịch). Nếu cần RPO vài giây, dùng replication (Aurora Global, DRS).

---

### Slide 728 · AWS Backup (Backup Plan)
![Slide 728](images/slide-0728.png)

**🎙️ Theo bài giảng**
- Hỗ trợ **PITR** (point-in-time recovery) cho các dịch vụ có hỗ trợ, ví dụ Aurora.
- Hỗ trợ backup **on-demand** và **theo lịch**.
- **Backup policy theo tag**, ví dụ chỉ backup tài nguyên gắn tag production.
- Policy này gọi là **Backup Plan**, định nghĩa:
  - Tần suất: mỗi 12 giờ, hằng ngày, tuần, tháng, hoặc cron expression.
  - **Backup window**.
  - Chuyển backup sang **cold storage**: không bao giờ, hoặc sau N ngày/tuần/tháng/năm.
  - **Retention period**: giữ mãi, hoặc theo ngày/tuần/tháng/năm.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Backup plan | Chính sách backup (tần suất, retention...) |
| Backup vault | Nơi chứa các bản backup |
| Cold storage | Lưu trữ lạnh, rẻ hơn |
| Retention | Thời gian giữ backup |
| PITR | Khôi phục về một thời điểm bất kỳ |

**Hiểu sâu hơn:** Backup plan có các **rule**: mỗi rule có lịch, backup window, vault đích, **lifecycle** (chuyển cold storage, xóa) và tùy chọn **copy** sang vault/Region/account khác. **Resource assignment** chọn tài nguyên theo tag hoặc ARN. Lưu ý: chuyển sang cold storage chỉ áp dụng với một số loại tài nguyên và có thời gian lưu tối thiểu ở cold (90 ngày), nên retention phải lớn hơn khoảng này.

**Ví dụ (CLI):**

```json
{ "BackupPlanName": "daily-prod",
  "Rules": [{ "RuleName": "daily", "TargetBackupVaultName": "prod-vault",
    "ScheduleExpression": "cron(0 5 * * ? *)",
    "Lifecycle": { "MoveToColdStorageAfterDays": 30, "DeleteAfterDays": 365 },
    "CopyActions": [{ "DestinationBackupVaultArn": "arn:aws:backup:us-west-2:111122223333:backup-vault:dr-vault" }] }]}
```

**Tình huống thi:** "Backup mọi tài nguyên có tag `env=prod`, giữ 1 năm, chuyển lạnh sau 30 ngày." Đáp án: **Backup plan + resource assignment theo tag**.

---

### Slide 729 · AWS Backup (luồng hoạt động)
![Slide 729](images/slide-0729.png)

**🎙️ Theo bài giảng**
- Tạo **Backup Plan** (tần suất, retention), rồi gán các tài nguyên AWS quan trọng với bạn (danh sách trên slide có thể còn dài hơn).
- Sau đó dữ liệu được backup tự động vào **một S3 bucket nội bộ** dành riêng cho AWS Backup.

**➕ Bổ sung**
Bạn không thấy bucket đó trong tài khoản.

**Ví dụ / Use case:** Gán tag `backup=daily` cho tất cả tài nguyên cần backup, plan chọn theo tag nên tài nguyên mới tự được bảo vệ.

**Hiểu sâu hơn:** Luồng gồm: **Backup plan** (khi nào, giữ bao lâu) → **resource assignment** (tag hoặc ARN, kèm IAM role cho AWS Backup) → **Backup job** chạy → lưu **recovery point** vào **backup vault**. Vault được mã hóa bằng KMS. Từ recovery point bạn **restore** thành tài nguyên mới (không ghi đè tài nguyên cũ).

**Ví dụ:**

```
Tag backup=daily -> Backup plan (daily, giữ 35 ngày) -> Backup job -> Vault (KMS)
Restore: chọn recovery point -> tạo EBS volume / RDS instance mới
```

**Tình huống thi:** "Tài nguyên mới tạo cần tự động nằm trong chính sách backup." Đáp án: **gán theo tag** (resource assignment theo tag). Liệt kê ARN thủ công thì tài nguyên mới sẽ không được bảo vệ.

**Bẫy:** Restore tạo bản **mới**; nên thêm thời gian và cần cập nhật DNS/connection string trong DR. Đề đừng nhầm "restore" với "failover".

---

### Slide 730 · AWS Backup Vault Lock
![Slide 730](images/slide-0730.png)

**🎙️ Theo bài giảng**
- **Vault Lock** ép chính sách **WORM** (write-once, read-many): mọi backup trong vault không thể bị xóa. Bạn có thể chứng minh điều đó.
- Là lớp bảo vệ thêm cho backup trước:
  - Thao tác xóa nhầm hoặc có chủ đích.
  - Cập nhật làm rút ngắn hoặc thay đổi retention.
- **Compliance mode**: sau grace time tối thiểu **72 giờ**, không ai xóa hay rút ngắn được khóa, **kể cả root**.
- **Governance mode**: user có IAM permission phù hợp vẫn đổi hoặc gỡ khóa được.

**➕ Bổ sung**
| Chế độ | Hành vi |
|---|---|
| **Compliance** | Sau grace time tối thiểu 72 giờ thì khóa vĩnh viễn |
| **Governance** | User có IAM permission phù hợp vẫn gỡ được |

**Mẹo thi:** Cần chứng minh với kiểm toán rằng không ai xóa được backup, kể cả root → **Vault Lock, compliance mode**. Tương tự S3 Object Lock nhưng dành cho AWS Backup.

**Hiểu sâu hơn:** Backup là mục tiêu của ransomware và nhân viên có ý xấu: kẻ tấn công xóa backup trước rồi mã hóa dữ liệu. **Vault Lock** chặn điều đó bằng cách áp min/max retention và cấm xóa sớm. Với **compliance mode**, sau thời gian grace (cooling-off, tối thiểu 72 giờ) khóa không thể gỡ, ngay cả root và AWS cũng không gỡ được.

**Ví dụ (CLI):**

```
aws backup put-backup-vault-lock-configuration --backup-vault-name prod-vault   --min-retention-days 7 --max-retention-days 365 --changeable-for-days 3
```

(`changeable-for-days` là grace time; khi đặt giá trị, vault vào compliance mode sau thời gian đó.)

**Tình huống thi:** "Quy định yêu cầu backup bất biến 7 năm, kể cả quản trị viên cũng không xóa được." Đáp án: **Backup Vault Lock, compliance mode**. Chỉ dùng IAM policy deny sai vì admin có thể sửa policy. Governance mode sai vì có thể gỡ.

---

## Bài 169 – AWS Backup - Advanced

### Slide 731 · Vault Access Policy
![Slide 731](images/slide-0731.png)

**🎙️ Theo bài giảng**
- **Vault Access Policy** kiểm soát **ai được xóa** backup trong vault và **ai được copy vào** vault.
- Là **resource-based policy** gắn vào backup vault.
- Ví dụ: Deny `backup:DeleteRecoveryPoint` để chặn xóa backup. Hoặc Allow `backup:CopyIntoBackupVault` cho các account trong Organization để cho phép copy vào vault.
- Admin vẫn **sửa được** policy này, nên nó **không bất biến**. Muốn bảo vệ backup theo yêu cầu compliance thì dùng **Vault Lock**.

**➕ Bổ sung**
```json
{
  "Effect": "Deny",
  "Principal": "*",
  "Action": "backup:DeleteRecoveryPoint",
  "Resource": "*"
}
```

| | Vault Access Policy | Vault Lock |
|---|---|---|
| Bản chất | Resource policy | WORM |
| Admin sửa được | Có | Compliance mode: không |
| Dùng cho | Phân quyền xóa / copy | Tuân thủ, chống xóa |

**Hiểu sâu hơn:** Vault access policy là **resource policy** gắn vào vault, kiểm soát hành động như `backup:DeleteRecoveryPoint`, `backup:StartRestoreJob`, `backup:CopyIntoBackupVault`. Nó dùng để phân tách vai trò (người vận hành backup khác người restore), nhưng vì chủ account chỉnh sửa được nên **không đạt yêu cầu bất biến**.

**Ví dụ:** Cho phép mọi account trong Organization copy vào central vault:

```json
{ "Effect": "Allow", "Principal": "*",
  "Action": "backup:CopyIntoBackupVault", "Resource": "*",
  "Condition": { "StringEquals": { "aws:PrincipalOrgID": "o-abc123xyz" } } }
```

**Tình huống thi:** "Chặn mọi người trừ role bảo mật xóa backup, nhưng cho phép quản trị vẫn thay đổi quy tắc khi cần." Đáp án: **vault access policy**. "Không ai thay đổi được" → **Vault Lock**.

**Bẫy:** SCP trong Organizations cũng có thể deny `backup:DeleteRecoveryPoint` cho cả account thành viên, kể cả root user của account đó, và là lớp bảo vệ bổ sung.

---

### Slide 732 · AWS Backup – Multi-Account
![Slide 732](images/slide-0732.png)

**🎙️ Theo bài giảng**
- Tình huống: hàng trăm account, muốn ép và giám sát backup từ một nơi.
- Ở **management account**: bật tính năng, rồi ủy quyền quản trị (**delegated administrator**) cho account backup.
- **Central backup account** chạy mọi thứ:
  - Tạo **backup policy**, các backup plan được đẩy xuống mọi OU và account trong organization.
  - **Cross-account monitoring**: xem mọi backup, copy và restore job.
  - **Central vault** nhận mọi bản backup copy. Mọi thứ tập trung ở central backup account.

**➕ Bổ sung**
**Mẹo thi:** Quản lý backup nhiều account bằng **AWS Organizations + AWS Backup policy**, không cần tự cấu hình từng account.

**Hiểu sâu hơn:** Quy trình: ở management account bật **trusted access** cho AWS Backup, bật **cross-account management**, và chỉ định **delegated administrator** (backup account). Từ đó tạo **Backup policy** (loại policy của Organizations) áp lên OU/account. Policy tạo plan trong từng account thành viên, nên bạn không phải đăng nhập vào từng account.

**Ví dụ:**

```
Management account -> delegated admin: Backup account
Backup account: Backup policy (Org) -> OU Prod: plan "daily" (tag backup=true)
Mỗi account: backup -> copy sang Central vault (Backup account)
```

**Tình huống thi:** "300 account, cần ép buộc mọi account backup EBS/RDS theo tag, báo cáo tập trung." Đáp án: **AWS Backup + Organizations backup policy + delegated administrator**. Dùng StackSets deploy plan vào từng account cũng chạy được nhưng không giám sát tập trung và không có cross-account monitoring.

**Bẫy:** Nếu chỉ cần chống mất backup khi account bị chiếm, copy sang **vault của account riêng biệt** (logically air-gapped hoặc central account) là yếu tố then chốt.

---

### Slide 733 · AWS Backup – Cross-Account Copies (KMS)
![Slide 733](images/slide-0733.png)

**🎙️ Theo bài giảng**
- Tình huống: backup EBS đã mã hóa, muốn copy sang một central backup account.
- Điều kiện: hai account cùng Organization, và bật **cross-account backup** một lần ở management account.
- Volume EBS được mã hóa bằng một key KMS (CMK-A) ở account A, backup nằm trong vault A. Bản copy được **mã hóa lại bằng CMK-B** của account B.
- Để re-encrypt được, key của account A phải được **chia sẻ** cho account B, nên cần cấu hình thêm policy trong KMS.
- Vì vậy **không dùng được key AWS managed** như `aws/ebs`: nó không chia sẻ được nên không thể copy cross-account. Cần nhớ điểm này.

**➕ Bổ sung**
Slide còn nêu: access policy của Vault B phải cho phép copy từ Account A.

**Mẹo thi:** EBS mã hóa bằng `aws/ebs` mà đề muốn copy backup sang account khác → sai. Phải dùng CMK và chia sẻ key.

**Hiểu sâu hơn:** Backup mã hóa bằng KMS key của account nguồn. Để account đích đọc được, key phải cho phép account đích, hoặc copy được **mã hóa lại bằng key của đích**. Key **AWS managed** (`aws/ebs`) có policy cố định, không sửa được, nên không chia sẻ cross-account. Phải dùng **customer managed key (CMK)** và sửa key policy.

**Ví dụ (key policy account A, rút gọn):**

```json
{ "Sid": "AllowBackupAccount", "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::222233334444:root" },
  "Action": ["kms:Decrypt","kms:DescribeKey","kms:CreateGrant","kms:ReEncrypt*"],
  "Resource": "*" }
```

**Tình huống thi:** "Copy backup EBS mã hóa sang central backup account nhưng báo lỗi không có quyền với key." Đáp án: dùng **CMK**, chia sẻ key policy cho account đích, và vault đích cho phép copy. Chuyển sang key `aws/ebs` hoặc tắt mã hóa đều sai.

**Bẫy:** Có ba điều kiện cùng lúc: cùng Organization (tính năng cross-account bật), key policy, vault access policy ở đích. Thiếu một là fail.

---

## Ôn nhanh

- **7Rs**: Retire, Retain, Relocate, Rehost, Replatform, Repurchase, Refactor.
- **Storage Gateway**: File (NFS/SMB → S3), Volume (iSCSI, cached/stored, EBS snapshot), Tape (VTL → S3/Glacier). File Gateway restore version → RefreshCache.
- **Data Transfer Terminal**: mang thiết bị tới site AWS, up tới 400 Gbps. Mạng đủ nhanh → DataSync, đường riêng → Direct Connect.
- **DMS**: nguồn vẫn chạy, Full load / CDC. Khác engine cần **SCT**. OpenSearch chỉ là đích.
- **DR**: RPO = mất dữ liệu, RTO = downtime. Backup & Restore < Pilot Light < Warm Standby < Multi-Site (chi phí tăng, RTO giảm).
- **FIS**: chaos engineering, blast radius, stop condition = CloudWatch alarm.
- **Resilience Hub**: RTO/RPO policy, assessment, SOP, drift detection, tích hợp FIS.
- **Transform + MGN**: rehost server. **DRS**: sao chép liên tục, failover/failback, drill.
- **AWS Backup**: Backup Plan, cross-Region/account, Vault Lock (WORM, compliance mode không ai xóa được), Vault Access Policy (không bất biến), multi-account qua Organizations, cross-account EBS cần CMK.
