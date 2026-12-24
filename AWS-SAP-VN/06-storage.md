# Phần 06 – Storage (Lưu trữ)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 380–422, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 84 – EBS & Local Instance Store](#bài-84--ebs--local-instance-store) (slide 380–390)
- [Bài 85 – Amazon EFS](#bài-85--amazon-efs) (slide 391–398)
- [Bài 86 – Amazon S3](#bài-86--amazon-s3) (slide 399–403)
- [Bài 87 – S3 - Performance](#bài-87--s3---performance) (slide 404–405)
- [Bài 88 – S3 Solution Architecture](#bài-88--s3-solution-architecture) (slide 406–408)
- [Bài 89 – Amazon FSx](#bài-89--amazon-fsx) (slide 409–414)
- [Bài 90 – AWS DataSync](#bài-90--aws-datasync) (slide 415)
- [Bài 91 – AWS DataSync - Solution Architecture](#bài-91--aws-datasync---solution-architecture) (slide 416–418)
- [Bài 92 – AWS Transfer Family](#bài-92--aws-transfer-family) (slide 419–421)
- [Bài 93 – AWS Storage Services Price Comparison](#bài-93--aws-storage-services-price-comparison) (slide 422)

---

## Bài 84 – EBS & Local Instance Store

### Slide 380 · Storage
![Slide 380](images/slide-0380.png)

**🎙️ Theo bài giảng**
Slide chuyển phần (divider): mở đầu phần Storage, bắt đầu bằng EBS và EC2 Instance Store.

**➕ Bổ sung**
| Kiểu | Dịch vụ | Dùng khi |
|---|---|---|
| Block | EBS, Instance Store | Ổ đĩa cho một EC2, database, boot volume |
| File | EFS, FSx | Nhiều máy cùng mount một hệ thống file |
| Object | S3 | Lưu file lớn theo key, truy cập qua API/HTTP |

---

### Slide 381 · EBS
![Slide 381](images/slide-0381.png)

**🎙️ Theo bài giảng**
- EBS là ổ đĩa mạng (network drive), mỗi lần gắn vào **một instance**. Ngoại lệ là Multi-Attach (slide 388).
- Volume gắn chặt với một AZ cụ thể. Muốn chuyển sang AZ khác: snapshot rồi restore ở AZ đích.
- Volume đổi kích thước được, nhưng chỉ tăng; không cần detach khi tăng.
- Chọn instance type **EBS optimized** để đạt throughput tối đa.
- Sơ đồ: một EC2 có thể gắn 1 volume (10 GB), EC2 khác gắn 2 volume.

**➕ Bổ sung**
- Đổi được cả loại volume và IOPS khi đang chạy (Elastic Volumes).
- **Mẹo thi:** "Chuyển EBS sang AZ/Region khác" → snapshot → copy/restore. Không có cách di chuyển trực tiếp.

**Hiểu sâu hơn**
EBS giống một ổ cứng cắm qua cáp mạng vào EC2: dữ liệu nằm trên hạ tầng lưu trữ của AZ, không nằm trên server vật lý chạy EC2. Vì vậy EC2 hỏng thì volume vẫn còn, gắn sang instance khác được (cùng AZ). Volume được nhân bản bên trong AZ đó, nhưng không nhân bản sang AZ khác. Thuộc tính `DeleteOnTermination` quyết định volume bị xóa khi terminate hay không (root volume mặc định là có, volume gắn thêm mặc định là không).

**Ví dụ**
Database MySQL tự cài trên EC2 ở `ap-northeast-1a`. Muốn chạy lại ở `1c`:
```
EBS (1a) -> snapshot -> create-volume --availability-zone ap-northeast-1c -> attach vào EC2 (1c)
```

**Tình huống thi**
EC2 ở AZ-a cần dùng dữ liệu của một EBS volume, nhưng AZ-a gặp sự cố, phải chạy ở AZ-b. Đáp án: tạo snapshot rồi restore thành volume ở AZ-b. Sai: "detach rồi attach sang EC2 ở AZ-b" (EBS không attach xuyên AZ), "dùng Multi-Attach" (chỉ trong cùng AZ).

**Bẫy thường gặp**
- Volume nhân bản trong một AZ không có nghĩa là Multi-AZ. Cần chịu lỗi AZ thì phải có snapshot hoặc nhân bản ở tầng ứng dụng.
- Giảm dung lượng volume không được; muốn nhỏ hơn phải tạo volume mới và copy dữ liệu.

---

### Slide 382 · EBS Volume Types
![Slide 382](images/slide-0382.png)

**🎙️ Theo bài giảng**
- Có 6 loại volume.
- **gp2/gp3** (SSD): đa dụng, cân bằng giá và hiệu năng, hợp đa số workload.
- **io1/io2 Block Express** (SSD): hiệu năng cực cao, throughput cao, độ trễ thấp, cho workload quan trọng.
- **st1** (HDD): rẻ, cho workload truy cập thường xuyên và cần throughput, thường là đọc tuần tự.
- **sc1** (HDD): lưu trữ lạnh, rẻ nhất, workload ít truy cập.
- Mỗi volume được mô tả bằng 3 thông số: dung lượng, throughput, IOPS.
- Không chắc thì tra tài liệu AWS.
- Boot volume (chứa hệ điều hành) chỉ dùng được gp2/gp3 và io1/io2.

**➕ Bổ sung**
- Với gp3, IOPS và throughput chỉnh độc lập với dung lượng; với gp2, IOPS gắn với dung lượng.
- Database cần IOPS ổn định rất cao → io1/io2. Kho log đọc tuần tự dung lượng lớn → st1.
- **Mẹo thi:** Cần IOPS vượt giới hạn gp → io1/io2. Rẻ nhất cho dữ liệu lạnh → sc1.

**Hiểu sâu hơn**
Chọn volume bằng cách hỏi: workload cần IOPS (số thao tác đọc/ghi nhỏ mỗi giây) hay throughput (MB/s đọc ghi dữ liệu lớn)? SSD mạnh về IOPS. HDD (st1, sc1) chỉ hợp throughput tuần tự và không dùng làm boot volume. gp3 là lựa chọn mặc định hiện nay: nền 3.000 IOPS và 125 MiB/s, nâng thêm riêng lẻ mà không phải tăng dung lượng.

**Ví dụ**
```bash
aws ec2 create-volume --availability-zone ap-northeast-1a \
  --volume-type gp3 --size 500 --iops 6000 --throughput 500
```
Database OLTP cần 40.000 IOPS ổn định, độ trễ dưới mili giây → `io2`. Kho log phân tích 10 TB đọc tuần tự → `st1`.

**Tình huống thi**
Một công ty chạy Oracle cần 80.000 IOPS và độ bền cao hơn gp. Đáp án: io2 (hoặc io2 Block Express). Sai: gp3 (giới hạn IOPS thấp hơn), st1 (HDD, không hợp IOPS ngẫu nhiên), RAID 0 nhiều gp2 (được về kỹ thuật nhưng không phải cách đơn giản nhất AWS khuyến nghị).

| Loại | Mạnh về | Làm boot? |
|---|---|---|
| gp2/gp3 | Đa dụng | Có |
| io1/io2 | IOPS cao, độ trễ thấp | Có |
| st1 | Throughput tuần tự | Không |
| sc1 | Rẻ nhất, dữ liệu lạnh | Không |

---

### Slide 383 · EBS Snapshots
![Slide 383](images/slide-0383.png)

**🎙️ Theo bài giảng**
- Snapshot giúp chuyển volume giữa các AZ. Chúng là **incremental**: chỉ lưu các block đã đổi.
- Việc backup tốn I/O vì AWS phải đọc volume. Nếu ứng dụng đang có nhiều traffic đọc thì hiệu năng có thể giảm, nên tránh chụp lúc tải cao.
- Snapshot lưu trong S3 ở phía sau, bạn không truy cập trực tiếp được.
- Không bắt buộc detach volume, nhưng nên làm, vì volume đang dùng có thể cho trạng thái không nhất quán.
- Copy snapshot sang AZ khác để restore được; copy sang **region** khác để làm DR.
- Từ snapshot có thể tạo **AMI**, thường dùng sau khi bootstrap ứng dụng xong.
- Volume restore từ snapshot (nhất là volume lớn) cần **pre-warm**, tức đọc hết các block để đạt hiệu năng tối đa. Hai cách:
  - **Fast Snapshot Restore (FSR)**: tính năng mới hơn, AWS đọc sẵn snapshot nên restore xong là đã warm.
  - Cách cũ: gắn volume vào EC2 rồi chạy `fio` hoặc `dd` đọc toàn bộ volume.

**➕ Bổ sung**
- FSR tính thêm phí.
- Xóa một snapshot cũ không làm hỏng các snapshot sau, vì AWS giữ các block còn được tham chiếu.
- **Mẹo thi:** "Volume mới restore từ snapshot bị chậm" → FSR hoặc pre-warm bằng dd/fio.

**Hiểu sâu hơn**
Snapshot đầu tiên là bản đầy đủ. Các snapshot sau chỉ lưu block thay đổi so với lần trước nhưng vẫn "đứng độc lập": xóa snapshot giữa chừng, AWS tự giữ lại các block mà snapshot sau còn cần. Restore xong, volume lấy block từ S3 theo kiểu lazy loading: lần đầu đọc mỗi block chậm hơn. FSR bật sẵn trước cho một số AZ nên volume tạo ra đạt hiệu năng đầy đủ ngay.

**Ví dụ**
```bash
aws ec2 create-snapshot --volume-id vol-0abc --description "nightly"
aws ec2 copy-snapshot --source-region ap-northeast-1 \
  --source-snapshot-id snap-0abc --region us-west-2   # DR sang region khác
aws ec2 enable-fast-snapshot-restores --availability-zones ap-northeast-1a --source-snapshot-ids snap-0abc
```

**Tình huống thi**
Cần dựng 50 EC2 từ cùng snapshot database lớn và máy nào cũng phải nhanh ngay từ lần khởi động đầu. Đáp án: bật Fast Snapshot Restore cho snapshot ở các AZ cần dùng. Sai: tăng IOPS volume (không giải quyết lazy loading), chạy dd trên 50 máy (chậm, tốn công, không đảm bảo ngay lúc boot).

**Bẫy thường gặp**
- Snapshot nằm ở S3 do AWS quản lý, không thấy trong bucket của bạn.
- Snapshot là regional. Muốn dùng ở region khác hoặc account khác phải copy/share.
- EBS snapshot cho volume đã mã hóa luôn được mã hóa; chia sẻ sang account khác cần chia sẻ cả KMS key (customer managed key).

---

### Slide 384 · EBS Snapshots Lock
![Slide 384](images/slide-0384.png)

**🎙️ Theo bài giảng**
- Mục tiêu: snapshot không xóa được, để chống ransomware hoặc admin bị chiếm quyền.
- Khóa snapshot trong một khoảng thời gian hoặc đến một ngày; trong thời gian đó không xóa được.
- **Governance mode**: user có quyền IAM phù hợp vẫn mở khóa và xóa được.
- **Compliance mode** (nâng cao hơn): có một **cooling-off period**, trong đó vẫn gỡ lock được. Sau đó khóa hẳn, không ai xóa được, kể cả root của account.
- Lock hết hạn thì snapshot xóa được trở lại. Vòng đời trên sơ đồ: tạo snapshot → áp lock → cooling-off → locked → lock hết hạn.
- Giống governance/compliance mode của các dịch vụ khác.
- Là tính năng riêng của EBS, chạy được mà không cần AWS Backup.

**➕ Bổ sung**
- **Mẹo thi:** "Kể cả root cũng không xóa được backup" → Compliance mode. Muốn linh hoạt cho admin có quyền → Governance mode.

**Hiểu sâu hơn**
Ransomware hoặc kẻ có credential admin thường xóa snapshot trước để bạn không phục hồi được. Lock biến snapshot thành "chỉ đọc, không xóa" trong khoảng thời gian bạn đặt. Governance: người có quyền IAM đặc biệt vẫn gỡ được, phù hợp khi muốn có lối thoát. Compliance: sau cooling-off period (tối thiểu vài giờ) thì không ai gỡ được, kể cả AWS Support, nên dùng cho yêu cầu pháp lý như WORM.

**Ví dụ**
```bash
aws ec2 lock-snapshot --snapshot-id snap-0abc \
  --lock-mode compliance --cool-off-period 24 --lock-duration 365
```
Lock 365 ngày, có 24 giờ để đổi ý. Sau 24 giờ, không thể rút ngắn.

**Tình huống thi**
Quy định yêu cầu giữ snapshot EBS 7 năm, và ngay cả root user cũng không được phép xóa. Đáp án: EBS Snapshot Lock compliance mode (hoặc AWS Backup Vault Lock compliance). Sai: IAM policy Deny delete (root/admin sửa được policy), MFA Delete (là của S3), governance mode (còn người mở được).

| | Governance | Compliance |
|---|---|---|
| Gỡ lock | Có, nếu đủ quyền IAM | Không (sau cooling-off) |
| Dùng cho | Chống xóa nhầm | Quy định pháp lý |

---

### Slide 385 · Amazon Data Lifecycle Manager
![Slide 385](images/slide-0385.png)

**🎙️ Theo bài giảng**
- Data Lifecycle Manager (DLM) tự động hóa việc tạo, giữ và xóa **snapshot EBS** và **AMI dựa trên EBS**.
- Dùng policy để lên lịch backup, copy snapshot sang account khác, xóa backup quá hạn.
- Nhận diện tài nguyên bằng **tag**. Ví dụ gắn `Environment=Prod` lên một EBS volume, hoặc lên EC2 instance (thì instance và các volume của nó được backup). DLM tạo snapshot và AMI.
- Giới hạn: không quản lý được snapshot/AMI tạo ngoài DLM, và không quản lý AMI loại instance-store backed.

**➕ Bổ sung**

**Hiểu sâu hơn**
DLM thay cho script cron + cron Lambda tự viết để chụp snapshot. Bạn tạo lifecycle policy gồm: tag để chọn tài nguyên, lịch (ví dụ mỗi 12 giờ), số bản giữ lại (ví dụ 14), và hành động phụ (copy sang region khác, chia sẻ account). DLM tự xóa bản cũ khi vượt số lượng nên chi phí không phình ra.

**Ví dụ**
```
Tag Backup=daily trên mọi volume prod
        |
DLM policy: 02:00 hằng ngày, giữ 7 bản, copy sang us-west-2 (giữ 3 bản)
        |
Snapshot tự tạo, tự xóa
```
Chạy bằng IAM role `AWSDataLifecycleManagerDefaultRole`.

**Tình huống thi**
Một công ty muốn snapshot EBS tự động mỗi đêm, giữ 30 bản, chi phí vận hành thấp nhất, chỉ có EBS. Đáp án: DLM với policy theo tag. Sai: Lambda + EventBridge tự viết (thêm việc bảo trì), AWS Backup (làm được nhưng thừa nếu chỉ cần EBS và đề nhấn "đơn giản nhất").

**Bẫy thường gặp**
- DLM chỉ quản lý snapshot/AMI do chính policy của nó tạo.
- Tag đổi hoặc bị gỡ thì volume ra khỏi policy và không còn được backup.

---

### Slide 386 · Amazon Data Lifecycle Manager vs. AWS Backup
![Slide 386](images/slide-0386.png)

**🎙️ Theo bài giảng**
- Dùng **DLM** khi muốn tự động hóa việc tạo, giữ, xóa snapshot EBS.
- Dùng **AWS Backup** khi muốn quản lý và giám sát backup của nhiều dịch vụ AWS (gồm cả EBS) từ một chỗ.
- Khác nhau ở phạm vi và độ tiện quản lý.

**➕ Bổ sung**
| | DLM | AWS Backup |
|---|---|---|
| Phạm vi | EBS snapshot và AMI | EBS, EFS, RDS, DynamoDB, FSx… |

- **Mẹo thi:** Chỉ nói snapshot EBS → DLM. Nhiều dịch vụ, cần quản lý tập trung → AWS Backup.

**Hiểu sâu hơn**
AWS Backup là dịch vụ backup trung tâm: backup plan (lịch, retention, lifecycle chuyển cold storage), backup vault (có Vault Lock), báo cáo tuân thủ, và hỗ trợ cross-account/cross-region qua AWS Organizations. DLM đơn giản hơn, tập trung riêng EBS và AMI, không tính thêm phí dịch vụ riêng (chỉ trả tiền snapshot).

**Ví dụ**
Công ty có EBS, RDS, DynamoDB, EFS trong 20 account và yêu cầu báo cáo backup cho kiểm toán:
```
Organizations -> Backup policy -> backup plan áp theo tag -> vault trung tâm (cross-account copy)
```
Dùng DLM thì phải làm riêng cho từng dịch vụ, và DLM không có RDS/DynamoDB.

**Tình huống thi**
Cần quản lý tập trung backup của EBS, RDS và EFS, theo dõi tuân thủ cho toàn tổ chức. Đáp án: AWS Backup với Organizations. Sai: DLM (chỉ EBS), script Lambda riêng cho từng dịch vụ (khó duy trì).

| Tiêu chí | DLM | AWS Backup |
|---|---|---|
| Dịch vụ | EBS, AMI | Nhiều dịch vụ |
| Cross-account tập trung | Hạn chế | Có (Organizations) |
| Vault Lock, báo cáo | Không | Có |

---

### Slide 387 · EBS Encryption – Account level setting
![Slide 387](images/slide-0387.png)

**🎙️ Theo bài giảng**
- Mặc định volume EBS mới không được mã hóa.
- Có setting cấp account: bật lên thì volume và snapshot mới tự động được mã hóa (nằm ở EC2 dashboard, tùy chọn "always encrypt new EBS volumes").
- Setting này tuy cấp account nhưng phải bật **riêng cho từng region**.

**➕ Bổ sung**
- Bật setting không mã hóa volume đã có. Với volume chưa mã hóa: snapshot → copy snapshot có bật encryption → tạo volume từ bản copy.

**Hiểu sâu hơn**
Bật "encrypt by default" thì mọi volume mới và bản copy snapshot mới đều bị ép mã hóa, dù người tạo quên tick. Mã hóa EBS dùng KMS, không làm chậm đáng kể và trong suốt với ứng dụng. Có thể chọn KMS key mặc định cho region (aws/ebs hoặc customer managed key). Cùng một key mã hóa dữ liệu trên volume, snapshot và volume tạo từ snapshot đó.

**Ví dụ**
```bash
aws ec2 enable-ebs-encryption-by-default --region ap-northeast-1
aws ec2 modify-ebs-default-kms-key-id --kms-key-id alias/prod-ebs
```
Chuyển volume chưa mã hóa sang mã hóa: snapshot → `copy-snapshot --encrypted --kms-key-id ...` → tạo volume từ bản copy → thay volume cũ.

**Tình huống thi**
Công ty cần chắc chắn mọi EBS volume mới trong mọi region đều được mã hóa, chi phí quản lý ít nhất. Đáp án: bật EBS encryption by default ở từng region (có thể dùng Organizations + SCP chặn tạo volume không mã hóa với điều kiện `ec2:Encrypted`). Sai: dặn team tick ô encryption, hoặc Config rule chỉ phát hiện sau khi đã tạo.

**Bẫy thường gặp**
- Phải bật ở từng region.
- Không đổi được trạng thái mã hóa của volume đang chạy.

---

### Slide 388 · EBS Multi-Attach – io1/io2 family
![Slide 388](images/slide-0388.png)

**🎙️ Theo bài giảng**
- Chỉ có ở họ **io1/io2** (trái với quy tắc "một volume một instance" vừa nói).
- Gắn cùng một volume vào nhiều EC2 trong **cùng AZ**; mỗi instance có quyền đọc/ghi đầy đủ.
- Hợp ứng dụng cần availability cao hơn, ví dụ Teradata hỗ trợ native tính năng này, hoặc ứng dụng tự quản lý ghi đồng thời.
- File system phải là loại **cluster-aware**, không phải XFS, EXT4…
- Tính năng hiếm dùng, cho use case đặc thù, nhưng cần biết là có tồn tại.

**➕ Bổ sung**
- **Mẹo thi:** Cần nhiều EC2 chia sẻ file system xuyên AZ → EFS, không phải Multi-Attach.

**Hiểu sâu hơn**
Bình thường EBS chỉ một EC2 ghi. Multi-Attach cho phép tối đa 16 Nitro instance cùng AZ gắn chung một volume io1/io2. EBS không tự điều phối ghi đồng thời, nên phần mềm phải tự xử lý xung đột. File system thường (ext4, XFS) không biết có máy khác ghi, dễ hỏng dữ liệu.

**Ví dụ**
```
         io2 Multi-Attach (AZ-a)
        /          |           \
   EC2-1        EC2-2        EC2-3   (cùng chạy ứng dụng cluster, tự quản lý khóa ghi)
```
Dùng cho cluster ứng dụng cần failover rất nhanh: node phụ đã gắn sẵn volume, không phải detach/attach.

**Tình huống thi**
Hai EC2 ở hai AZ khác nhau cùng đọc/ghi một file system dùng chung. Đáp án: EFS (Linux) hoặc FSx. Sai: EBS Multi-Attach (chỉ cùng AZ). Nếu đề nói "cùng AZ, block storage, io2, ứng dụng cluster-aware" thì mới là Multi-Attach.

| Cần | Chọn |
|---|---|
| Chia sẻ file xuyên AZ | EFS / FSx |
| Chia sẻ block trong 1 AZ, ứng dụng tự khóa | EBS Multi-Attach |

---

### Slide 389 · Local EC2 Instance Store
![Slide 389](images/slide-0389.png)

**🎙️ Theo bài giảng**
- Không phải ổ mạng: là đĩa vật lý gắn trên chính server chứa EC2.
- IOPS rất cao (ví dụ họ i3 có read/write IOPS lớn).
- Dung lượng mỗi đĩa tới khoảng 7,5 TiB (con số có thể thay đổi), stripe lại thì tới khoảng 60 TiB.
- Vẫn là block storage như EBS, nhưng là thiết bị vật lý.
- Không tăng được dung lượng.
- EC2 hỏng hoặc bị tắt thì mất dữ liệu.

**➕ Bổ sung**

**Hiểu sâu hơn**
Instance Store là SSD/NVMe gắn trực tiếp trên host, không đi qua mạng nên độ trễ rất thấp và IOPS rất cao. Dữ liệu gắn với vòng đời "phần cứng": stop/terminate, hoặc host hỏng thì mất. Reboot thì còn. Chỉ một số họ instance có (i3, i4i, d3, m5d...). Dung lượng cố định theo loại instance, không đổi được.

**Ví dụ**
Cụm Cassandra 3 node, replication factor 3 trên 3 AZ, mỗi node chạy `i4i`:
```
Node-a (NVMe local)  <->  Node-b (NVMe local)  <->  Node-c (NVMe local)
```
Một node mất thì dữ liệu vẫn còn ở hai node kia; nhanh hơn nhiều so với EBS. Dữ liệu vẫn nên có backup riêng (ví dụ lên S3).

**Tình huống thi**
Ứng dụng cần hàng trăm nghìn IOPS cho dữ liệu tạm (cache, shuffle của Spark) với chi phí thấp. Đáp án: instance có Instance Store. Sai: io2 (đắt hơn), EFS (độ trễ cao hơn, không cần chia sẻ).

**Bẫy thường gặp**
- "Dữ liệu cần bền vững" hoặc "sống sót khi stop" → loại ngay Instance Store.
- Instance Store được mã hóa ở tầng phần cứng, nhưng không có snapshot.

---

### Slide 390 · Instance Store vs EBS
![Slide 390](images/slide-0390.png)

**🎙️ Theo bài giảng**
- Instance store gắn vật lý, là bộ nhớ tạm (ephemeral). EBS là ổ mạng, bền vững.
- **Ưu điểm instance store:**
  - I/O tốt hơn. EBS gp2 tối đa 16.000 IOPS, io1 64.000, io2 Block Express 256.000; instance store có thể lên hàng triệu IOPS.
  - Hợp làm buffer, cache, scratch data, nội dung tạm.
  - Reboot thì dữ liệu còn.
- **Nhược điểm:**
  - Stop hoặc terminate thì mất toàn bộ dữ liệu.
  - Không resize được (EBS thì được).
  - Backup do bạn tự làm, cần cơ chế tự động nếu muốn giữ dữ liệu.

**➕ Bổ sung**
- Cache, buffer, scratch, hoặc hệ thống đã nhân bản ở tầng ứng dụng (Cassandra, Kafka) → Instance Store. Dữ liệu cần giữ → EBS.
- **Mẹo thi:** Đề yêu cầu dữ liệu sống sót khi stop → loại Instance Store.

**Hiểu sâu hơn**
Quyết định dựa trên hai câu hỏi: mất dữ liệu có chấp nhận được không, và cần IOPS cao đến mức nào? Nếu dữ liệu tái tạo được (cache, tệp tạm, bản sao ở node khác) thì Instance Store rẻ (đã gồm trong giá instance) và nhanh. Nếu không thì EBS, và dùng snapshot để backup.

**Ví dụ**
| Workload | Chọn | Lý do |
|---|---|---|
| Redis/Memcached tự cài, buffer | Instance Store | Tạm, IOPS cao |
| Database chính MySQL | EBS io2/gp3 | Cần bền, có snapshot |
| Boot volume cần giữ OS sau stop | EBS | Instance Store mất khi stop |
| Kafka broker, replication 3 | Cả hai, tùy đề | Dữ liệu đã nhân bản |

**Tình huống thi**
Một job xử lý video cần ổ đĩa scratch nhanh nhất; kết quả cuối ghi lên S3; job chạy lại được nếu hỏng. Đáp án: Instance Store cho scratch. Sai: EBS io2 (đắt không cần thiết), EFS (chậm hơn và đắt).

**Bẫy thường gặp**
- Reboot giữ dữ liệu, stop/terminate/hibernate lỗi phần cứng thì mất. Dễ nhầm "reboot" với "stop".
- Instance Store không thể tách ra gắn vào instance khác.

---

## Bài 85 – Amazon EFS

### Slide 391 · EFS – Elastic File System
![Slide 391](images/slide-0391.png)

**🎙️ Theo bài giảng**
- EFS là managed network file system (NFS), mount được vào nhiều EC2 cùng lúc.
- Chạy được với EC2 ở nhiều AZ trong cùng region. Máy on-premises cũng mount được, sau khi nối về AWS bằng Direct Connect hoặc VPN.
- Sẵn sàng cao, co giãn, khá đắt (khoảng 3 lần gp2), tính tiền theo GB **thực dùng** (EBS thì tính theo GB đã provision).
- Sơ đồ: EFS file system có Security Group; EC2 ở 3 AZ khác nhau mount được nếu cấu hình SG đúng.

**➕ Bổ sung**
- Truy cập EFS đi qua mount target (ENI trong mỗi AZ), SG cần mở cổng NFS 2049.

**Hiểu sâu hơn**
EBS gắn một instance, còn nhiều server cần cùng đọc/ghi một thư mục (web farm, CMS). EFS giải bài toán đó: một file system NFS dùng chung, tự lớn/nhỏ, dữ liệu lưu trên nhiều AZ. EC2 kết nối qua mount target (một ENI ở mỗi AZ trong VPC) nên EC2 gần nhất luôn có đường vào ngay trong AZ của nó.

**Ví dụ**
```
EC2 (AZ-a) --\
EC2 (AZ-b) ----> Mount target (ENI mỗi AZ, SG mở TCP 2049) --> EFS
EC2 (AZ-c) --/
```
```bash
sudo mount -t efs -o tls fs-0123abcd:/ /mnt/efs
```

**Tình huống thi**
Fleet web Linux trong ASG trải 3 AZ cần chung thư mục `uploads`, không muốn quản lý dung lượng. Đáp án: EFS. Sai: EBS (không chia sẻ xuyên AZ), S3 mount (S3 không phải POSIX file system), Instance Store (mất dữ liệu).

**So sánh**
| | EBS | EFS |
|---|---|---|
| Gắn vào | 1 EC2, 1 AZ | Hàng nghìn EC2, nhiều AZ |
| Dung lượng | Provision trước | Tự co giãn |
| Giá | Theo GB cấp | Theo GB dùng, đắt hơn |

---

### Slide 392 · EFS – Elastic File System
![Slide 392](images/slide-0392.png)

**🎙️ Theo bài giảng**
- Use case: content management, web serving, data sharing, WordPress.
- Cần AMI **Linux**; Windows không dùng được EFS (điểm quan trọng cho kỳ thi). File system phải tuân thủ **POSIX**.
- Giao thức NFSv4.1.
- Kiểm soát truy cập bằng security group.
- Mã hóa at-rest bằng KMS.
- Chỉ gắn được vào một VPC, với một mount target (một ENI) cho mỗi AZ.
- File API chuẩn của POSIX; file system tự scale (từ vài GB tới TB), trả tiền theo dùng, không cần capacity planning.

**➕ Bổ sung**
- **Mẹo thi:** Linux nhiều AZ cần file system dùng chung → EFS. Windows (SMB) → FSx for Windows.

**Hiểu sâu hơn**
EFS nói chuyện bằng NFS, nên chỉ client hiểu NFS và POSIX (Linux) dùng được. Windows cần SMB → FSx for Windows. Bảo mật có ba lớp: Security Group (mạng), IAM/file system policy và Access Point (quyền truy cập), KMS (mã hóa at-rest). Mã hóa in-transit bằng TLS qua mount helper `amazon-efs-utils` (option `tls`).

**Ví dụ**
CloudFormation tối thiểu:
```yaml
FileSystem:
  Type: AWS::EFS::FileSystem
  Properties:
    Encrypted: true
    PerformanceMode: generalPurpose
    ThroughputMode: elastic
MountTargetA:
  Type: AWS::EFS::MountTarget
  Properties:
    FileSystemId: !Ref FileSystem
    SubnetId: !Ref SubnetA
    SecurityGroups: [!Ref EfsSg]
```

**Tình huống thi**
Ứng dụng Windows Server cần file share dùng chung có tích hợp Active Directory. Đáp án: FSx for Windows File Server. Sai: EFS (không hỗ trợ Windows/SMB).

**Bẫy thường gặp**
- Mã hóa at-rest của EFS phải chọn lúc tạo file system, không bật sau.
- Security group của mount target phải cho phép TCP 2049 từ SG của EC2.

---

### Slide 393 · EFS – Performance & Storage Classes
![Slide 393](images/slide-0393.png)

**🎙️ Theo bài giảng**
- Quy mô: hàng nghìn NFS client đồng thời, hơn 10 GB/s throughput, tự lớn tới cỡ petabyte.
- **Performance mode** (chọn lúc tạo file system):
  - **General Purpose** (mặc định): nhạy độ trễ, như web server, CMS.
  - **Max I/O**: độ trễ cao hơn nhưng throughput lớn và song song cao, hợp big data, xử lý media.
- **Throughput mode**:
  - **Bursting**: 1 TB lưu trữ ≈ 50 MiB/s, burst lên tới 100 MiB/s (không cần nhớ số, chỉ để hình dung).
  - **Provisioned**: tự đặt throughput, không phụ thuộc dung lượng (ví dụ 1 GiB/s với 1 TB).
  - **Elastic**: tự tăng giảm theo tải; đọc tới 3 GiB/s, ghi tới 1 GiB/s; hợp workload khó đoán.

**➕ Bổ sung**
- **Mẹo thi:** File system nhỏ mà cần throughput cao → Provisioned hoặc Elastic. Tải thất thường → Elastic.

**Hiểu sâu hơn**
Hai trục độc lập. Performance mode quyết định kiểu truy cập: General Purpose (độ trễ thấp, đủ cho đa số), Max I/O (song song cực lớn, độ trễ cao hơn, hợp big data). Throughput mode quyết định băng thông: Bursting (tỉ lệ theo dung lượng, kèm credit burst), Provisioned (đặt cố định, trả thêm), Elastic (tự co giãn, trả theo lượng dùng). Với workload mới, AWS thường khuyên General Purpose + Elastic.

**Ví dụ**
| Workload | Cấu hình |
|---|---|
| WordPress, CMS | General Purpose + Elastic |
| Cụm phân tích hàng nghìn client song song | Max I/O |
| Thư mục nhỏ 100 GB nhưng cần 500 MiB/s ổn định | Provisioned |

**Tình huống thi**
EFS nhỏ (50 GB) nhưng ứng dụng thỉnh thoảng cần throughput cao bất thường, khó đoán. Đáp án: Elastic throughput. Sai: Bursting (credit tỉ lệ với dung lượng, file system nhỏ sẽ hết nhanh), Provisioned (trả tiền cả khi không dùng, trừ khi biết trước mức cần).

**Bẫy thường gặp**
- Performance mode chọn lúc tạo; không đổi sau đó. Throughput mode thì đổi được (có giới hạn tần suất).
- Muốn tăng throughput của Bursting bằng cách chép file rác cho to ra là cách cũ, đề thi hay dùng làm đáp án sai.

---

### Slide 394 · EFS – Storage Classes
![Slide 394](images/slide-0394.png)

**🎙️ Theo bài giảng**
- Storage tiers là tính năng lifecycle management: chuyển file sang tầng khác sau N ngày.
  - **Standard**: file truy cập thường xuyên.
  - **EFS-IA**: lưu rẻ hơn nhưng mất phí khi lấy file.
  - **Archive**: hiếm truy cập (vài lần mỗi năm), lưu rẻ hơn nhiều.
- Dùng lifecycle policy để đặt sau bao nhiêu ngày thì chuyển tầng nào. Ví dụ: file không được truy cập 60 ngày thì chuyển từ Standard sang IA.
- Về availability và durability:
  - **Standard**: Multi-AZ, hợp production, chịu được sự cố.
  - **One Zone**: một AZ, hợp dev, backup bật mặc định, kết hợp được với IA (One Zone-IA).
- Chọn đúng class có thể tiết kiệm trên 90% chi phí.

**➕ Bổ sung**

**Hiểu sâu hơn**
Lifecycle management của EFS đo lần truy cập cuối của từng file. Hết N ngày không đụng tới thì file chuyển xuống IA, rồi Archive; truy cập lại thì có thể chuyển ngược về Standard (cấu hình `TransitionToPrimaryStorageClass`). Phía ứng dụng vẫn thấy cùng một đường dẫn, không đổi code. IA và Archive rẻ nhưng tính phí mỗi lần đọc.

**Ví dụ**
```bash
aws efs put-lifecycle-configuration --file-system-id fs-0123abcd --lifecycle-policies \
  TransitionToIA=AFTER_30_DAYS TransitionToArchive=AFTER_90_DAYS \
  TransitionToPrimaryStorageClass=AFTER_1_ACCESS
```

**Tình huống thi**
File share Linux 20 TB, chỉ 10% được dùng hằng tuần, muốn giảm chi phí mà không đổi ứng dụng. Đáp án: bật EFS lifecycle (IA/Archive). Sai: chép sang S3 rồi sửa app (tốn công), chuyển sang EBS (đắt hơn, không chia sẻ).

**So sánh**
| | Standard | One Zone |
|---|---|---|
| Số AZ | Nhiều AZ | 1 |
| Chịu mất AZ | Có | Không |
| Dùng cho | Production | Dev/test, dữ liệu tái tạo |

Phí truy cập IA/Archive cao: dữ liệu đọc thường xuyên thì để Standard.

---

### Slide 395 · EFS - On-premises & VPC Peering
![Slide 395](images/slide-0395.png)

**🎙️ Theo bài giảng**
- EFS có các ENI dự phòng qua nhiều AZ. VPC khác có thể peer với VPC của EFS để EC2 truy cập.
- Server on-premises truy cập qua Direct Connect hoặc Site-to-Site VPN. Có thể dự phòng bằng DX + DX hoặc DX + VPN.
- Server on-premises phải mount bằng **địa chỉ IPv4 của ENI** (mount target), **không dùng DNS**. EC2 thì dùng DNS được. Nên lấy IP của ENI rồi mount NFS bằng IP đó.

**➕ Bổ sung**

**Hiểu sâu hơn**
EFS không có endpoint public. Máy ngoài VPC phải vào qua mạng riêng tới mount target. Từ on-premises: Direct Connect hoặc VPN tới VPC, rồi mount NFS tới IP của mount target. Lý do dùng IP: DNS name của EFS (`fs-xxx.efs.region.amazonaws.com`) phân giải bằng DNS riêng của VPC mà server on-premises thường không truy vấn được (trừ khi cấu hình Route 53 Resolver inbound endpoint). VPC khác dùng peering (hoặc Transit Gateway) để vào.

**Ví dụ**
```bash
# on-premises, qua DX/VPN
sudo mount -t nfs4 -o nfsvers=4.1 10.0.1.25:/ /mnt/efs   # IP của mount target
```
```
On-prem --DX/VPN--> VPC A --(peering)--> VPC B (EC2 mount EFS ở VPC A)
```

**Tình huống thi**
Server on-premises cần đọc dữ liệu trên EFS qua Direct Connect; mount bằng DNS name báo lỗi. Đáp án: mount bằng IP của mount target (hoặc Route 53 Resolver inbound endpoint). Sai: bật public access (EFS không có), dùng Public VIF.

---

### Slide 396 · EFS – Access Points
![Slide 396](images/slide-0396.png)

**🎙️ Theo bài giảng**
- Access point giúp quản lý truy cập của ứng dụng vào môi trường NFS và tăng bảo mật.
- Ép một POSIX user và group cố định khi truy cập file system.
- Giới hạn vào một thư mục, có thể chỉ định thư mục root khác.
- Hạn chế client bằng IAM policy.
- Ví dụ: file system có `/data`, `/secret`, `/config`. Access Point 1 (UID/GID 1001, path `/config`) chỉ thấy `/config`. Access Point 2 (UID/GID 1002, path `/data`) cho nhóm Analytics chỉ thấy `/data`. Tất cả quản lý qua IAM.

**➕ Bổ sung**

**Hiểu sâu hơn**
Access Point là "cửa vào" có luật riêng của một file system. Khi client đi qua access point, mọi thao tác chạy dưới UID/GID do access point ép (bỏ qua user thật của client), và root directory của client bị đổi thành đường dẫn của access point. Nhờ đó mỗi ứng dụng/team chỉ thấy phần của mình, không cần tạo nhiều file system.

**Ví dụ**
```bash
aws efs create-access-point --file-system-id fs-0123abcd \
  --posix-user Uid=1002,Gid=1002 \
  --root-directory 'Path=/data,CreationInfo={OwnerUid=1002,OwnerGid=1002,Permissions=750}'
```
Policy IAM giới hạn: role của Lambda A chỉ mount được qua `fsap-AAA`, role Lambda B qua `fsap-BBB` (điều kiện `elasticfilesystem:AccessPointArn`).

**Tình huống thi**
Hàng trăm Lambda/container dùng chung một EFS, mỗi app chỉ được đụng vào thư mục riêng, không muốn tạo nhiều file system. Đáp án: EFS Access Point cho từng app + IAM policy. Sai: nhiều file system (đắt, khó quản lý), chỉ dùng chmod (client có thể tự đổi UID).

Lambda mount EFS được cũng thông qua access point.

---

### Slide 397 · EFS – File System Policies
![Slide 397](images/slide-0397.png)

**🎙️ Theo bài giảng**
- File system policy là resource-based policy, giống bucket policy của S3.
- Mặc định cho mọi client toàn quyền.
- Ví dụ trên slide: chỉ cho một IAM user mount và ghi, và bắt buộc dùng secure transport (kết nối mã hóa).

**➕ Bổ sung**
```json
{
  "Effect": "Deny",
  "Principal": {"AWS": "*"},
  "Action": "*",
  "Condition": {"Bool": {"aws:SecureTransport": "false"}}
}
```

**Hiểu sâu hơn**
File system policy áp ở cấp file system (không phải thư mục), tách khỏi IAM identity policy. Quyền cuối cùng là kết hợp: cần IAM identity (hoặc policy cho phép) cho các action `elasticfilesystem:ClientMount`, `ClientWrite`, `ClientRootAccess`. Có thể chặn kết nối không mã hóa bằng `aws:SecureTransport`. Khi tạo file system bằng console, có tùy chọn "Disable root access by default" giúp giảm rủi ro.

**Ví dụ**
Chỉ cho role `app-role` mount và ghi (không root):
```json
{
  "Effect": "Allow",
  "Principal": {"AWS": "arn:aws:iam::111122223333:role/app-role"},
  "Action": ["elasticfilesystem:ClientMount", "elasticfilesystem:ClientWrite"],
  "Resource": "arn:aws:elasticfilesystem:ap-northeast-1:111122223333:file-system/fs-0123abcd"
}
```

**Tình huống thi**
Bắt buộc mọi client mount EFS qua TLS, và một account khác chỉ được đọc. Đáp án: file system policy với Deny khi `SecureTransport=false` và Allow cross-account `ClientMount`. Sai: chỉ dùng Security Group (không kiểm soát được TLS hay principal).

---

### Slide 398 · EFS – Cross-Region Replication
![Slide 398](images/slide-0398.png)

**🎙️ Theo bài giảng**
- Sao chép dữ liệu của EFS file system sang region khác.
- Làm được cho file system mới lẫn đang có, không cần tạo lại.
- Ví dụ: nguồn ở us-east-1, đích ở eu-west-2.
- RPO và RTO cỡ vài phút, tốt cho DR.
- Chạy ngầm, không ảnh hưởng provisioned throughput của file system.
- Use case: compliance và business continuity, có bản sao y hệt ở region khác.

**➕ Bổ sung**
- **Mẹo thi:** DR cho EFS sang region khác → EFS Replication (hoặc AWS Backup copy), không cần tự viết rsync.

**Hiểu sâu hơn**
EFS Replication tạo file system đích ở region khác (hoặc cùng region) và đồng bộ liên tục thay đổi từ nguồn ở chế độ nền. File system đích chỉ đọc cho tới khi bạn failover (xóa replication để đích ghi được) và sau đó phải tự trỏ ứng dụng sang đích. Dữ liệu ở đích được mã hóa bằng KMS key bạn chọn cho file system đích.

**Ví dụ**
```bash
aws efs create-replication-configuration --source-file-system-id fs-0123abcd \
  --destinations Region=eu-west-2
```
```
EFS (us-east-1) --async replication (RPO vài phút)--> EFS (eu-west-2, chỉ đọc)
Sự cố: xóa replication -> đích ghi được -> app chuyển sang đích
```

**Tình huống thi**
Cần DR cho EFS sang region khác với RPO cỡ phút và ít công vận hành. Đáp án: EFS Replication. Sai: AWS Backup copy (RPO theo lịch backup, thường lâu hơn), DataSync cron (có độ trễ theo lịch, phải tự quản lý), tự rsync trên EC2 (tốn công).

**Bẫy thường gặp**
- Replication không thay cho backup: xóa nhầm file ở nguồn cũng lan sang đích. Vẫn cần AWS Backup nếu cần khôi phục theo thời điểm.

---

## Bài 86 – Amazon S3

### Slide 399 · S3 – Overview
![Slide 399](images/slide-0399.png)

**🎙️ Theo bài giảng**
- S3 là object storage, serverless, dung lượng không giới hạn, pay as you go. Hợp nội dung tĩnh (ảnh, video).
- Truy cập object bằng key, không có chỉ mục để tìm kiếm (có thể dùng DynamoDB để index).
- Không phải file system, không mount native vào EC2.
- Anti-pattern:
  - Rất nhiều file nhỏ.
  - Cần file system POSIX hoặc file lock → dùng EFS.
  - Tìm kiếm, truy vấn, chia sẻ dữ liệu nhanh.
  - Website có nhiều nội dung động.

**➕ Bổ sung**

**Hiểu sâu hơn**
S3 lưu object (dữ liệu + metadata + key) trong bucket phẳng; "thư mục" chỉ là prefix trong key. Dữ liệu được lưu dư thừa trên ≥3 AZ (trừ One Zone), durability 11 số 9. Truy cập qua HTTP API, nên mở rộng gần như vô hạn, nhưng không có thao tác ghi đè một phần file hay khóa file như file system.

**Ví dụ**
```
s3://my-bucket/images/2026/12/cat.jpg
   bucket        key (prefix = images/2026/12/)
```
Đúng chỗ dùng S3: ảnh người dùng, backup, data lake, static website. Sai chỗ: database giao dịch, thư mục dùng chung cần lock.

**Tình huống thi**
Ứng dụng cần lưu hàng tỷ ảnh, phục vụ trực tiếp ra internet, tốn ít nhất để vận hành. Đáp án: S3 (+ CloudFront). Sai: EFS (đắt, không cần POSIX), EBS (phải quản lý server).

**So sánh**
| Cần | Dịch vụ |
|---|---|
| Object, HTTP, không cần mount | S3 |
| POSIX, lock, nhiều Linux mount | EFS |
| Ổ đĩa cho 1 EC2 | EBS |
| Tìm kiếm theo thuộc tính | DynamoDB/OpenSearch lập index, S3 chỉ lưu |

Strong consistency: từ 2020 S3 đọc-sau-ghi nhất quán cho mọi object.

---

### Slide 400 · S3 Storage Classes Comparison
![Slide 400](images/slide-0400.png)

**🎙️ Theo bài giảng**
- Bảng so sánh các class: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive. Thầy cho rằng bạn nên đã biết hết; nếu chưa thì xem tài liệu hoặc khóa Associate.
- Điều cần nhớ ở đây: dùng **S3 Lifecycle Policies** để chuyển object giữa các tier hoặc xóa.

**➕ Bổ sung**
Số liệu trên slide: durability 11 số 9 cho mọi class.

| Class | Availability | AZ | Min. thời gian lưu | Min. kích thước tính phí | Phí retrieval |
|---|---|---|---|---|---|
| Standard | 99.99% | ≥3 | Không | Không | Không |
| Intelligent-Tiering | 99.9% | ≥3 | Không | Không | Không |
| Standard-IA | 99.9% | ≥3 | 30 ngày | 128 KB | Theo GB |
| One Zone-IA | 99.5% | 1 | 30 ngày | 128 KB | Theo GB |
| Glacier Instant Retrieval | 99.9% | ≥3 | 90 ngày | 128 KB | Theo GB |
| Glacier Flexible Retrieval | 99.99% | ≥3 | 90 ngày | 40 KB | Theo GB |
| Glacier Deep Archive | 99.99% | ≥3 | 180 ngày | 40 KB | Theo GB |

- Không biết pattern truy cập → Intelligent-Tiering. Dữ liệu tái tạo được → One Zone-IA. Lưu lâu, lấy trong mili giây → Glacier Instant Retrieval. Rẻ nhất, lấy chậm → Deep Archive.

**Hiểu sâu hơn**
Chọn class theo hai thông tin: object được đọc bao thường xuyên, và mất bao lâu để lấy lại. Lifecycle rule tự động hóa: ví dụ sau 30 ngày chuyển Standard-IA, sau 90 ngày chuyển Glacier Flexible, sau 365 ngày chuyển Deep Archive, sau 7 năm xóa. Chuyển xuống thì được, chuyển ngược lên (sang class nóng hơn) bằng lifecycle thì không; phải copy.

**Ví dụ**
```json
{"Rules":[{"ID":"tiering","Status":"Enabled","Filter":{"Prefix":"logs/"},
 "Transitions":[{"Days":30,"StorageClass":"STANDARD_IA"},
                {"Days":90,"StorageClass":"GLACIER"}],
 "Expiration":{"Days":2555}}]}
```

**Tình huống thi**
Dữ liệu có pattern truy cập không đoán được, không muốn quản lý lifecycle thủ công. Đáp án: Intelligent-Tiering. Sai: Standard-IA (phí retrieval nếu truy cập đột xuất), lifecycle thủ công (không biết khi nào object nguội).
Dữ liệu lưu 10 năm cho kiểm toán, lấy trong 12 giờ là chấp nhận được, rẻ nhất → Glacier Deep Archive.

**Bẫy thường gặp**
- IA/Glacier có kích thước tối thiểu và thời gian lưu tối thiểu: object nhỏ hoặc xóa sớm vẫn bị tính phí đủ.
- Retrieval của Glacier Flexible: Expedited (1-5 phút), Standard (3-5 giờ), Bulk (5-12 giờ). Deep Archive: Standard 12 giờ, Bulk 48 giờ.

---

### Slide 401 · S3 – Replication (Versioning enabled)
![Slide 401](images/slide-0401.png)

**🎙️ Theo bài giảng**
- Cần bật **versioning** trên bucket. Có 2 loại: **CRR** (Cross Region) và **SRR** (Same Region). Sao chép diễn ra rất nhanh.
- Kết hợp được với Lifecycle Rules: ví dụ bucket đích có rule chuyển dữ liệu sang Glacier. Mặc định replication không mang theo tier, nên bạn phải quản lý tier và lifecycle trực tiếp ở bucket đích.
- Lợi ích: giảm độ trễ khi truy cập toàn cầu, DR, bảo mật.
- **S3 Replication Time Control (RTC)**: cam kết sao chép đa số object trong vài giây và 99.9% trong 15 phút. Object trễ thì có S3 event notifications cùng metric replication trên CloudWatch để theo dõi. Hữu ích cho compliance, DR.

**➕ Bổ sung**
- Replication chỉ áp cho object **mới** sau khi bật. Object cũ cần S3 Batch Replication.
- SRR hay dùng để gom log, đồng bộ prod/test, hoặc sang account khác.

**Hiểu sâu hơn**
Replication là bất đồng bộ, dựa trên rule gắn với bucket nguồn (có thể lọc theo prefix/tag). Cần IAM role cho S3 đọc nguồn và ghi đích. Bucket đích có thể ở account khác; khi đó cần bucket policy ở đích và có thể bật "Change object ownership to destination owner". Thao tác xóa một version cụ thể (theo version ID) không được replicate, để xóa độc hại không lan sang đích.

**Ví dụ**
```
Bucket nguồn (ap-northeast-1, versioning on)
   --CRR + RTC--> Bucket đích (us-west-2, versioning on, lifecycle -> Glacier)
```
Kiểm tra trạng thái: header `x-amz-replication-status` = `PENDING` / `COMPLETED` / `FAILED` / `REPLICA`.

**Tình huống thi**
Phải có bản sao ở region khác và 99.9% object có mặt ở đích trong 15 phút để đáp ứng compliance. Đáp án: CRR + S3 RTC. Sai: CRR thường (không cam kết SLA), tự viết Lambda copy (không có SLA).
Cần copy cả object cũ đã có sẵn → S3 Batch Replication (hoặc Batch Operations).

**Bẫy thường gặp**
- Không có replication dây chuyền: A→B, B→C không làm A→C.
- Object đã mã hóa SSE-KMS cần cấu hình thêm để replicate (chọn KMS key đích và quyền).

---

### Slide 402 · S3 Event Notifications
![Slide 402](images/slide-0402.png)

**🎙️ Theo bài giảng**
- Phản ứng với sự kiện trong bucket: `S3:ObjectCreated`, `S3:ObjectRemoved`, `S3:ObjectRestore`, `S3:Replication`…
- Lọc theo tên object (ví dụ chỉ file JPEG).
- Use case: tự tạo thumbnail cho ảnh upload lên S3.
- Tạo bao nhiêu event cũng được. Thường gửi trong vài giây, đôi khi mất một phút hoặc hơn.
- Đích: **SNS, SQS, Lambda**.

**➕ Bổ sung**
- Cần resource policy trên Lambda/SQS/SNS cho phép S3 gọi.

**Hiểu sâu hơn**
Khi có sự kiện, S3 gửi JSON mô tả bucket, key, kích thước tới đích bạn chọn. Cách làm: Lambda xử lý ngay; SQS làm hàng đợi đệm cho consumer chậm; SNS fan-out nhiều subscriber. Lọc bằng prefix/suffix (ví dụ prefix `uploads/`, suffix `.jpg`). Điều quan trọng: tránh vòng lặp, ví dụ Lambda ghi thumbnail lại đúng bucket và prefix đã kích hoạt event.

**Ví dụ**
```
User upload --> S3 (ObjectCreated, suffix .jpg) --> SQS --> Lambda tạo thumbnail --> S3 (prefix thumbs/)
```
Cần cấp quyền cho S3 gọi đích, ví dụ policy trên SQS:
```json
{"Effect":"Allow","Principal":{"Service":"s3.amazonaws.com"},
 "Action":"sqs:SendMessage","Resource":"arn:aws:sqs:...:img-queue",
 "Condition":{"ArnLike":{"aws:SourceArn":"arn:aws:s3:::my-bucket"}}}
```

**Tình huống thi**
Mỗi ảnh upload cần được xử lý bởi 3 hệ thống độc lập. Đáp án: S3 → SNS → 3 SQS (fan-out). Sai: ba rule S3 notification trùng prefix/event (không cho phép chồng lặp cùng loại event và prefix).

---

### Slide 403 · S3 Event Notifications with Amazon EventBridge
![Slide 403](images/slide-0403.png)

**🎙️ Theo bài giảng**
- Bật tính năng thì mọi event của bucket được chia sẻ sang **EventBridge**. Ở đó đặt rule phức tạp tùy ý, gửi tới hơn 18 dịch vụ AWS.
- Lọc nâng cao bằng JSON rule (metadata, kích thước object, tên…). Notification thường không lọc được theo những thứ này.
- Một rule gửi được nhiều đích, ví dụ Step Functions, Kinesis Streams/Firehose.
- Có thêm archive, replay event, gửi tin cậy hơn. Đây là bản nâng cấp của S3 notifications.

**➕ Bổ sung**
| | Event Notifications | EventBridge |
|---|---|---|
| Đích | Lambda, SQS, SNS | Hơn 18 dịch vụ |
| Lọc | Prefix/suffix tên | JSON rule nâng cao |
| Thêm | Không | Archive, Replay |

**Hiểu sâu hơn**
S3 chỉ cần gửi mọi event sang EventBridge mặc định; sau đó rule EventBridge quyết định đi đâu. Event có đầy đủ trường (bucket, key, size, etag...) để lọc bằng content filtering (prefix, suffix, numeric, anything-but, exists). Có thể làm việc với đích nhiều hơn, retry và DLQ, archive/replay để dựng lại sự kiện cũ khi sửa bug.

**Ví dụ**
```json
{
  "source": ["aws.s3"],
  "detail-type": ["Object Created"],
  "detail": {
    "bucket": {"name": ["my-bucket"]},
    "object": {"key": [{"suffix": ".csv"}], "size": [{"numeric": [">", 1048576]}]}
  }
}
```
Rule này chỉ kích hoạt cho file `.csv` lớn hơn 1 MB, gửi tới Step Functions.

**Tình huống thi**
Cần gửi event S3 tới Step Functions và lọc theo kích thước object, có thể replay khi lỗi. Đáp án: bật EventBridge cho bucket. Sai: S3 Event Notifications (đích chỉ SNS/SQS/Lambda, lọc chỉ prefix/suffix, không replay).

**Bẫy thường gặp**
- Có thể dùng đồng thời cả hai cơ chế trên cùng bucket.

---

## Bài 87 – S3 - Performance

### Slide 404 · S3 Performance
![Slide 404](images/slide-0404.png)

**🎙️ Theo bài giảng**
- **Multi-part upload**: nên dùng cho file > 100 MB, **bắt buộc** cho file > 5 GB. Upload song song các phần để tận dụng băng thông; S3 tự ghép lại thành file lớn sau khi đủ các phần.
- **S3 Transfer Acceleration**: cho cả upload và download. File được chuyển tới **edge location**, rồi edge forward tới bucket ở region đích. Edge location nhiều hơn region (hiện hơn 200 và đang tăng). Dùng chung được với multi-part upload.
- Ví dụ: file ở Mỹ, bucket ở Úc. Upload qua edge location ở Mỹ bằng internet công cộng (rất nhanh vì gần), rồi từ edge sang bucket ở Úc qua mạng riêng nhanh của AWS. Giảm đoạn internet công cộng, tăng đoạn mạng riêng.

**➕ Bổ sung**
- **Mẹo thi:** Upload xa địa lý chậm → Transfer Acceleration. File lớn → Multi-part. Download nhanh toàn cầu → CloudFront.

**Hiểu sâu hơn**
Multi-part upload cắt file thành các phần (5 MB tới 5 GB mỗi phần, tối đa 10.000 phần), upload song song, phần nào lỗi thì chỉ gửi lại phần đó. Transfer Acceleration giải quyết vấn đề khác: khoảng cách. Client gửi vào edge location gần nhất, sau đó đi trên backbone của AWS tới bucket. Dùng endpoint riêng `bucket.s3-accelerate.amazonaws.com`, phải bật trên bucket trước.

**Ví dụ**
```bash
aws s3api put-bucket-accelerate-configuration --bucket my-bucket \
  --accelerate-configuration Status=Enabled
aws s3 cp big.iso s3://my-bucket/ --endpoint-url https://s3-accelerate.amazonaws.com
```
Đọc nhanh: dùng byte-range fetch để tải song song nhiều đoạn của một object, hoặc đọc đúng phần cần (ví dụ header).

**Tình huống thi**
Chi nhánh ở Singapore upload file 20 GB mỗi ngày lên bucket ở us-east-1, rất chậm và hay đứt. Đáp án: Multi-part upload + S3 Transfer Acceleration. Sai: CloudFront (tối ưu download/cache, không phải chiều upload lớn), tăng size instance (không phải nút thắt).

**So sánh**
| Vấn đề | Giải pháp |
|---|---|
| File lớn, hay đứt | Multi-part |
| Xa bucket về địa lý | Transfer Acceleration |
| Download nhiều người, toàn cầu | CloudFront |
| Đọc phần của object | Byte-range fetch |

Prefix: S3 cho 3.500 PUT và 5.500 GET mỗi giây mỗi prefix; tăng bằng cách dùng nhiều prefix.

---

### Slide 405 · S3 – Fast Global Browser Uploads
![Slide 405](images/slide-0405.png)

**🎙️ Theo bài giảng**
- Bài toán: upload file lớn từ trình duyệt, nhanh và an toàn.
- Browser gọi API Gateway, Lambda ở sau tạo multipart upload trong S3 và trả về pre-signed URL. URL dùng endpoint Transfer Acceleration, nên các phần được upload song song thẳng vào edge location. Backend hoàn tất upload khi đủ các phần.
- Không có traffic file đi qua server của bạn, và browser không chứa credentials AWS.
- Nhắc lại: dùng lifecycle rule để abort các multipart upload dở dang.

**➕ Bổ sung**

**Hiểu sâu hơn**
Mục tiêu: file không đi qua server của bạn và browser không giữ credentials. Backend chỉ làm "người cấp phép": Lambda gọi `CreateMultipartUpload`, rồi tạo pre-signed URL cho từng `UploadPart` (dùng endpoint accelerate). Browser dùng các URL đó để PUT các phần song song. Cuối cùng browser (hoặc Lambda) gọi `CompleteMultipartUpload` với danh sách ETag của các phần.

**Ví dụ**
```
Browser -> API Gateway -> Lambda: CreateMultipartUpload, trả list pre-signed URL (part 1..N)
Browser -> PUT part i -> S3 Transfer Acceleration endpoint (song song)
Browser -> API Gateway -> Lambda: CompleteMultipartUpload
```
Lifecycle dọn dẹp upload dở dang:
```json
{"Rules":[{"ID":"abort","Status":"Enabled","Filter":{},
 "AbortIncompleteMultipartUpload":{"DaysAfterInitiation":7}}]}
```

**Tình huống thi**
Người dùng toàn cầu upload video vài GB từ web, không muốn chạy fleet EC2 trung chuyển, không nhúng access key vào frontend. Đáp án: Pre-signed URL multipart + Transfer Acceleration, tạo bởi Lambda. Sai: upload qua EC2/ALB (tốn tiền, nút thắt), Cognito/IAM user key trong JS (có thể dùng Cognito Identity Pool nhưng đề này chọn pre-signed URL vì đơn giản).

**Bẫy thường gặp**
- Phần upload dở vẫn bị tính phí lưu trữ cho tới khi bị abort; luôn đặt lifecycle.

---

## Bài 88 – S3 Solution Architecture

### Slide 406 · S3 Solution Architecture – Exposing Static Objects
![Slide 406](images/slide-0406.png)

**🎙️ Theo bài giảng**
- Câu hỏi: phục vụ object tĩnh cho client thế nào? Có nhiều cách, không có cách duy nhất đúng.
- Cách 1: EC2 public, dữ liệu trên EBS hoặc Instance Store. Rẻ, chạy được, nhưng không scale tốt và không sẵn sàng cao.
- Cách 2: thêm **CloudFront** trước EC2/EBS. Dữ liệu được cache ở edge toàn cầu nên gần client hơn. Tốt hơn nhưng chưa hoàn hảo: nếu EC2 hỏng và object chưa được cache thì CloudFront báo không khả dụng.
- Cách 3: CloudFront → ALB → fleet EC2 trong Auto Scaling group. Các EC2 cần chia sẻ cùng file nên EBS không dùng được, phải dùng **EFS** (POSIX, chỉ Linux, scale được). Chạy tốt nhưng khá đắt.
- Cách 4: CloudFront đứng trước **S3** trực tiếp. Rất hợp với object tĩnh khá lớn và ít cập nhật. Thầy thấy đây là cách nên ưu tiên, nhưng còn tùy kiến trúc và yêu cầu.

**➕ Bổ sung**
- Dùng OAC để bucket không cần public.

**Hiểu sâu hơn**
Bài này cho thấy cách tiến hóa kiến trúc theo yêu cầu: rẻ → nhanh toàn cầu → HA → ít vận hành. Với object tĩnh, S3 là nơi lưu tốt nhất vì không phải quản lý server, tự scale, bền vững. CloudFront thêm cache gần người dùng và giảm chi phí truyền dữ liệu ra internet. Origin Access Control (OAC) cho phép chỉ CloudFront đọc bucket, nên bucket giữ private.

**Ví dụ**
Bucket policy cho OAC:
```json
{"Effect":"Allow","Principal":{"Service":"cloudfront.amazonaws.com"},
 "Action":"s3:GetObject","Resource":"arn:aws:s3:::my-site/*",
 "Condition":{"StringEquals":{"AWS:SourceArn":"arn:aws:cloudfront::111122223333:distribution/E123ABC"}}}
```
```
Client -> CloudFront (cache) -> S3 (private, OAC)
```

**Tình huống thi**
Phục vụ ảnh/video tĩnh cho người dùng toàn cầu, chi phí vận hành thấp, S3 không được public. Đáp án: CloudFront + S3 với OAC. Sai: EC2 + EBS (phải quản lý, không HA), ALB + EC2 + EFS (đắt), bucket public (vi phạm yêu cầu bảo mật).

**Bẫy thường gặp**
- OAC thay thế OAI (cũ); đề cũ có thể ghi OAI.
- Nếu object phải trả lời bằng logic động (đăng nhập, cá nhân hóa) thì S3 thuần không đủ, cần tầng động hoặc Lambda@Edge/CloudFront Functions.

---

### Slide 407 · S3 Solution Architecture – Indexing objects in DynamoDB
![Slide 407](images/slide-0407.png)

**🎙️ Theo bài giảng**
- S3 không có indexing nên không tìm object được. Cách làm đúng: index vào DynamoDB.
- Ghi vào S3, S3 event notification kích hoạt Lambda. Lambda đọc một phần file (thường dùng byte range fetch) hoặc cả file, rồi chèn metadata vào DynamoDB table.
- Từ đó tạo API tìm metadata: theo ngày, tổng dung lượng đã dùng của một khách hàng, liệt kê object có thuộc tính nhất định, tìm object upload trong một khoảng ngày (cần index phù hợp).
- S3 + Lambda + DynamoDB là một cặp rất hợp.

**➕ Bổ sung**
- Cần tìm kiếm full-text thì cân nhắc OpenSearch thay DynamoDB.

**Hiểu sâu hơn**
S3 là key-value rất tốt cho lưu, nhưng `ListObjects` chậm và chỉ theo prefix. Muốn truy vấn theo thuộc tính (khách hàng, ngày, tag) thì phải có chỉ mục riêng. Mẫu chuẩn: mỗi lần có object mới, event kích hoạt Lambda ghi một dòng metadata vào DynamoDB (key = object key, kèm size, ngày, owner). Truy vấn chạy trên DynamoDB (nhanh, rẻ), khi cần nội dung thật mới lấy từ S3 theo key.

**Ví dụ**
```
Upload -> S3 -> Event -> Lambda -> PutItem DynamoDB {pk: customerId, sk: uploadDate#key, size, s3Key}
API: Query pk=customerId AND sk BETWEEN '2026-12-01' AND '2026-12-31'
```
Tổng dung lượng của khách hàng: cộng `size` khi ghi (atomic counter) thay vì quét toàn bucket.

**Tình huống thi**
Cần API tìm "tất cả file upload bởi khách X trong tháng 12" trên hàng chục triệu object, với độ trễ thấp. Đáp án: S3 event → Lambda → DynamoDB index. Sai: S3 ListObjects theo prefix (chậm, không lọc thuộc tính), S3 Select (chỉ trong một object), Athena (hợp phân tích ad-hoc, không phải API độ trễ thấp).

**So sánh**
| Cần | Chọn |
|---|---|
| Tra cứu theo key/thuộc tính, độ trễ thấp | DynamoDB |
| Full-text, tìm mờ | OpenSearch |
| SQL ad-hoc trên dữ liệu S3 | Athena |

---

### Slide 408 · Solution Architecture on AWS – Dynamic vs Static Content
![Slide 408](images/slide-0408.png)

**🎙️ Theo bài giảng**
- Best practice: **tách nội dung động và tĩnh**.
- Request DNS tới Route 53. Nội dung động (REST API, HTTP server) đi qua ALB + EC2 hoặc API Gateway + Lambda: ít hoặc không cache, dữ liệu nhỏ và mới. Database là DynamoDB, tầng cache/session có thể là DAX và DynamoDB. Đây chỉ là một kiến trúc ví dụ; ý chính là đường động có rất nhiều request.
- Nội dung tĩnh, ít đổi (HTML, file lớn, video) đi qua CDN như CloudFront để cache ở edge, tiết kiệm chi phí và tăng hiệu năng. Lưu ở tầng scale tốt như S3.
- Nội dung động có thể upload file thẳng vào S3. Có thể dùng Lambda phản ứng với event của S3 để index vào DynamoDB, từ đó hỗ trợ đường động. Động và tĩnh vì vậy vẫn liên kết với nhau.
- Không bắt buộc đi qua CloudFront để vào S3 (trừ khi cấu hình OAI). Nếu không, dùng **pre-signed URL** để truy cập S3 trực tiếp, cả upload lẫn download, không qua proxy.
- Đề thi sẽ hỏi kiểu kiến trúc thế này, nên hãy hình dung nhiều kiến trúc.

**➕ Bổ sung**
| Tầng | Dịch vụ |
|---|---|
| DNS | Route 53 |
| CDN | CloudFront |
| Động | ALB + EC2, API Gateway + Lambda |
| Tĩnh | S3 |
| Cache/session | DAX, DynamoDB |

**Hiểu sâu hơn**
Hai loại nội dung có đặc tính khác nhau nên scale và chi phí khác nhau. Tĩnh: cache được, ít đổi, phục vụ từ S3 + CloudFront rất rẻ. Động: tính toán theo từng request, cần compute (ALB + ASG hoặc API Gateway + Lambda) và database. Tách ra thì phần tĩnh không làm tốn compute, phần động scale độc lập.

**Ví dụ**
```
Client -> Route 53 -> CloudFront
   /static/*, /img/*  -> S3 (OAC)
   /api/*             -> ALB -> ASG -> DynamoDB (+ DAX)
   Upload             -> pre-signed URL -> S3 -> event -> Lambda -> DynamoDB
```
CloudFront có nhiều behavior theo path; một distribution có thể có nhiều origin.

**Tình huống thi**
Trang thương mại điện tử có tải rất cao vào ảnh sản phẩm, API giỏ hàng cần dữ liệu mới nhất. Đáp án: ảnh ở S3 + CloudFront, API qua ALB/API Gateway, không cache hoặc TTL ngắn. Sai: đưa tất cả qua một ALB + EC2 (phải scale cho cả tải ảnh), cache TTL dài cho API giỏ hàng (dữ liệu cũ).

**Bẫy thường gặp**
- Pre-signed URL cho phép truy cập S3 tạm thời mà không cần public hay proxy, hợp cả upload lẫn download.
- Muốn chặn nội dung S3 chỉ cho người đã đăng nhập: CloudFront signed URL/cookie hoặc pre-signed URL.

---

## Bài 89 – Amazon FSx

### Slide 409 · Amazon FSx – Overview
![Slide 409](images/slide-0409.png)

**🎙️ Theo bài giảng**
- FSx cho chạy các file system hiệu năng cao của bên thứ ba trên AWS, dạng fully managed. Giống RDS chạy MySQL/Postgres, FSx là "RDS cho file system".
- Bốn loại: **Lustre**, **Windows File Server**, **NetApp ONTAP**, **OpenZFS**. Có thể có thêm sau này; cần biết bốn loại này cho kỳ thi.

**➕ Bổ sung**

**Hiểu sâu hơn**
Nhiều workload doanh nghiệp gắn với một file system cụ thể (NTFS/SMB, NetApp, ZFS, Lustre cho HPC). EFS và S3 không có các tính năng đó. FSx cho phép "lift and shift" mà không đổi ứng dụng, AWS lo phần cứng, vá, backup, HA. Nhớ nhanh theo từ khóa của đề.

**Ví dụ**
| Từ khóa trong đề | Chọn |
|---|---|
| Windows, SMB, Active Directory, DFS | FSx for Windows |
| HPC, ML training, đọc S3 như file system | FSx for Lustre |
| NetApp, đa giao thức NFS+SMB+iSCSI, dedup | FSx for NetApp ONTAP |
| ZFS, NFS, độ trễ cực thấp | FSx for OpenZFS |

**Tình huống thi**
Công ty có NAS NetApp on-premises, ứng dụng dùng iSCSI và SMB, muốn chuyển lên AWS mà không đổi ứng dụng. Đáp án: FSx for NetApp ONTAP. Sai: EFS (chỉ NFS), FSx for Windows (không iSCSI), Storage Gateway (hybrid, không phải di chuyển hẳn).

**Bẫy thường gặp**
- Câu hỏi hay kết hợp giao thức + hệ điều hành client. Chỉ có Windows & ONTAP có SMB. Chỉ ONTAP có iSCSI.

---

### Slide 410 · Amazon FSx for Windows (File Server)
![Slide 410](images/slide-0410.png)

**🎙️ Theo bài giảng**
- Share drive Windows được quản lý hoàn toàn: hỗ trợ giao thức **SMB** và **NTFS**.
- Tích hợp **Microsoft Active Directory** cho bảo mật user; có ACL và user quota.
- Dù là Windows, vẫn **mount được trên EC2 Linux**.
- Nếu đã có Windows File Server (ví dụ on-premises), dùng **DFS Namespaces** để gom các file system lại, nối FSx với server cũ.
- Quy mô: hàng chục GB/s, hàng triệu IOPS, hàng trăm PB.
- Lưu trữ: **SSD** cho workload nhạy độ trễ (database, media processing, data analytics); **HDD** rẻ hơn cho workload đa dạng (thư mục home, CMS).
- Truy cập từ on-premises qua kết nối riêng (VPN hoặc Direct Connect).
- Có thể cấu hình **Multi-AZ** để sẵn sàng cao.
- Dữ liệu được backup hằng ngày vào S3.

**➕ Bổ sung**
- **Mẹo thi:** "Windows file share, SMB, AD" → FSx for Windows. Không chọn EFS (Linux only).

**Hiểu sâu hơn**
FSx for Windows là Windows Server thật (managed): NTFS, SMB, ACL, shadow copies, quota. Xác thực qua AWS Managed Microsoft AD hoặc self-managed AD (on-premises). Multi-AZ: một file server chủ động ở AZ-a, một standby ở AZ-b, đồng bộ nhân bản; sự cố thì failover tự động trong cùng một DNS name.

**Ví dụ**
```
Windows EC2 / Linux EC2 --SMB--> FSx for Windows (Multi-AZ) <--AD auth--> AWS Managed AD <-trust-> AD on-prem
On-prem --DX/VPN--> mount \\fs-123.corp.example.com\share
```
Gom file share cũ và mới: DFS Namespaces tạo đường dẫn logic `\\corp\files` trỏ tới nhiều file system.

**Tình huống thi**
Công ty chuyển file server Windows lên AWS, người dùng đăng nhập bằng AD hiện có, cần HA qua AZ. Đáp án: FSx for Windows Multi-AZ + AD (self-managed hoặc trust). Sai: EFS (Linux), S3 (không SMB), Windows Server tự cài trên EC2 (đúng nhưng nhiều việc vận hành, không phải "managed").

**So sánh**
| | EFS | FSx for Windows |
|---|---|---|
| Giao thức | NFS | SMB |
| Client | Linux | Windows (Linux cũng mount được) |
| AD | Không | Có |

---

### Slide 411 · Amazon FSx for Lustre
![Slide 411](images/slide-0411.png)

**🎙️ Theo bài giảng**
- Lustre là file system phân tán song song cho tính toán quy mô lớn; tên ghép từ "Linux" và "cluster".
- Dùng cho machine learning và **HPC**. Gặp từ khóa HPC thì nghĩ tới FSx for Lustre.
- Ví dụ: video processing, financial modeling, electronic design automation.
- Quy mô: hàng trăm GB/s, hàng triệu IOPS, độ trễ dưới mili giây.
- Lưu trữ: **SSD** cho workload độ trễ thấp, nhiều IOPS, thao tác file nhỏ và ngẫu nhiên; **HDD** cho workload cần throughput, thao tác file lớn và tuần tự. SSD đắt hơn HDD.
- Tích hợp S3 liền mạch: đọc S3 như file system qua FSx và ghi kết quả tính toán ngược lại S3. Đề thi có thể hỏi điểm này.
- Dùng được từ server on-premises qua VPN hoặc Direct Connect.

**➕ Bổ sung**

**Hiểu sâu hơn**
Lustre chia dữ liệu ra nhiều server lưu trữ (stripe) để hàng nghìn client đọc ghi song song, nên throughput rất lớn. Tích hợp S3: link file system với một bucket; file hiển thị như trong file system (nạp lười khi đọc lần đầu), kết quả có thể export lại S3. Rất hợp pipeline ML/HPC: dữ liệu bền ở S3, tính toán nhanh trên Lustre.

**Ví dụ**
```
S3 (dữ liệu gốc) <-- data repository association --> FSx Lustre <-- mount --> cụm EC2 GPU/HPC
Sau job: ghi kết quả -> export về S3 -> xóa file system (scratch) để tiết kiệm
```
```bash
sudo mount -t lustre -o noatime,flock fs-0123.fsx.ap-northeast-1.amazonaws.com@tcp:/abcd /fsx
```

**Tình huống thi**
Job mô phỏng tài chính cần đọc hàng trăm TB trong S3 với throughput cực cao và độ trễ dưới mili giây, chạy vài giờ rồi thôi. Đáp án: FSx for Lustre scratch, liên kết với S3. Sai: EFS Max I/O (chậm hơn nhiều), EBS io2 (không chia sẻ cho cụm lớn), FSx for Windows (không cho HPC).

**Bẫy thường gặp**
- Lustre chỉ chạy trên Linux client; không phải giải pháp cho Windows.

---

### Slide 412 · FSx Lustre - File System Deployment Options
![Slide 412](images/slide-0412.png)

**🎙️ Theo bài giảng**
- Hai kiểu triển khai.
- **Scratch**: lưu tạm, dữ liệu **không được nhân bản** (server hỏng là mất file). Đổi lại burst rất cao, nhanh gấp 6 lần persistent, khoảng 200 MBps mỗi TiB. Dùng cho xử lý ngắn hạn và tối ưu chi phí. Trên sơ đồ chỉ có một bản dữ liệu; có thể gắn S3 bucket làm data repository (tùy chọn).
- **Persistent**: lưu dài hạn, dữ liệu nhân bản **trong cùng một AZ** (không xuyên AZ). Server nền hỏng thì file được thay trong vài phút, trong suốt với người dùng. Dùng cho xử lý dài hạn và dữ liệu nhạy cảm. Trên sơ đồ có hai bản dữ liệu.
- Cả hai đều nằm trong một AZ duy nhất.

**➕ Bổ sung**

**Hiểu sâu hơn**
Chọn theo mức quan trọng của dữ liệu. Scratch: không nhân bản, nếu server lỗi thì mất dữ liệu trên server đó, đổi lại rẻ và nhanh nhất cho dữ liệu tạm hoặc có thể sinh lại từ S3. Persistent: nhân bản trong cùng AZ, có tự phục hồi, hợp dữ liệu sống lâu. Persistent có thêm tùy chọn backup và tăng throughput.

**Ví dụ**
| Tình huống | Chọn |
|---|---|
| Xử lý batch 6 giờ, dữ liệu gốc ở S3, kết quả export về S3 | Scratch |
| Pipeline ML chạy nhiều tháng, dữ liệu trung gian khó tạo lại | Persistent |
| Cần HA qua AZ | Không có trong Lustre; dùng ONTAP/Windows Multi-AZ hoặc đồng bộ về S3 |

**Tình huống thi**
Xử lý ngắn hạn, tối ưu chi phí và hiệu năng, dữ liệu gốc đã nằm ở S3. Đáp án: FSx for Lustre Scratch. Sai: Persistent (đắt hơn, không cần), EFS (chậm hơn).

**Bẫy thường gặp**
- Persistent không phải Multi-AZ. Đề đòi "chịu lỗi AZ" thì Lustre không phải đáp án trực tiếp.
- Scratch không có backup; nên đồng bộ kết quả về S3.

---

### Slide 413 · Amazon FSx for NetApp ONTAP
![Slide 413](images/slide-0413.png)

**🎙️ Theo bài giảng**
- NetApp ONTAP được quản lý trên AWS, tương thích giao thức **NFS, SMB, iSCSI**.
- Dùng để chuyển workload đang chạy trên ONTAP hoặc NAS on-premises lên AWS.
- Tương thích rộng: Linux, Windows, macOS, VMware Cloud on AWS, WorkSpaces, AppStream 2.0, EC2, ECS, EKS.
- Dung lượng tự co giãn.
- Có snapshot, replication, chi phí thấp, nén, và **data de-duplication**.
- **Point-in-time instantaneous cloning**: clone file system rất nhanh để làm môi trường staging, test workload mới.
- Đây là các dấu hiệu để chọn ONTAP khi đề nhắc tới.

**➕ Bổ sung**

**Hiểu sâu hơn**
ONTAP là hệ điều hành lưu trữ của NetApp. FSx for NetApp ONTAP đem toàn bộ tính năng đó lên AWS: volume, snapshot, SnapMirror (replication), FlexClone (clone tức thì), dedup/nén, tiering dữ liệu nguội xuống capacity pool (rẻ hơn). Một file system có thể phục vụ cùng lúc Linux (NFS), Windows (SMB), và block (iSCSI) cho ứng dụng cần LUN.

**Ví dụ**
```
On-prem NetApp --SnapMirror--> FSx for ONTAP (AWS)  # di chuyển/DR
Linux apps (NFS) + Windows users (SMB) + SQL Server (iSCSI)  -> cùng một FSx for ONTAP
FlexClone: tạo bản sao 10 TB trong vài giây để test, tốn thêm rất ít dung lượng
```

**Tình huống thi**
Muốn di chuyển NAS NetApp lên AWS giữ nguyên công cụ và quy trình quản trị, cần cả NFS và SMB, và tiết kiệm bằng dedup. Đáp án: FSx for NetApp ONTAP. Sai: EFS (chỉ NFS), FSx for Windows (chỉ SMB, không iSCSI), FSx for OpenZFS (chỉ NFS, không dedup).

**So sánh nhanh**
| | ONTAP | OpenZFS |
|---|---|---|
| Giao thức | NFS, SMB, iSCSI | NFS |
| Dedup | Có | Không |
| Nguồn di chuyển | NetApp/NAS | ZFS |

---

### Slide 414 · Amazon FSx for OpenZFS
![Slide 414](images/slide-0414.png)

**🎙️ Theo bài giảng**
- OpenZFS được quản lý trên AWS, chỉ hỗ trợ **NFS** (v3, v4, v4.1, v4.2).
- Use case chính: chuyển workload đang chạy ZFS lên AWS.
- Tương thích rộng như ONTAP: Linux, macOS, Windows, VMware Cloud on AWS, WorkSpaces, AppStream 2.0, EC2/ECS/EKS.
- Hiệu năng tốt: tới 1.000.000 IOPS, độ trễ dưới 0,5 ms.
- Có snapshot, nén, chi phí thấp, **không có dedup** (khác ONTAP).
- Có point-in-time instantaneous cloning để test workload.
- Với thông tin này bạn chọn được đúng file system cho từng use case.

**➕ Bổ sung**
| Loại | Giao thức | Chọn khi |
|---|---|---|
| Windows | SMB | Windows, AD |
| Lustre | Lustre client | HPC, ML, tích hợp S3 |
| NetApp ONTAP | NFS, SMB, iSCSI | Chuyển NetApp/NAS, đa giao thức, dedup |
| OpenZFS | NFS | Chuyển ZFS, IOPS cao, độ trễ thấp |

**Hiểu sâu hơn**
OpenZFS là file system mã nguồn mở với snapshot, clone, nén rất mạnh. FSx for OpenZFS thích hợp khi đã chạy ZFS (trên Linux/FreeBSD/Solaris) và cần chuyển lên AWS với ít thay đổi nhất, hoặc cần file system NFS độ trễ thấp (sub-ms) với IOPS cao.

**Ví dụ**
```bash
sudo mount -t nfs -o nfsvers=4.2 fs-0123.fsx.ap-northeast-1.amazonaws.com:/fsx /mnt/zfs
```
Dùng làm kho dữ liệu cho phân tích, CI/CD (clone volume nhanh cho mỗi build), hoặc thay NAS ZFS.

**Tình huống thi**
Công ty đang dùng ZFS on-premises qua NFS, cần chuyển lên AWS với độ trễ dưới 0,5 ms và clone tức thì để test, không cần SMB hay iSCSI. Đáp án: FSx for OpenZFS. Sai: ONTAP (có thể làm nhưng thừa tính năng, đề nhấn ZFS), EFS (độ trễ cao hơn, không clone tức thì).

**Bẫy thường gặp**
- Không có dedup (ONTAP có).
- Đừng nhầm "ZFS" và "ONTAP": đề sẽ nhấn một chi tiết như iSCSI/SMB/dedup để phân biệt.

---

## Bài 90 – AWS DataSync

### Slide 415 · AWS DataSync
![Slide 415](images/slide-0415.png)

**🎙️ Theo bài giảng**
- Dịch vụ này xuất hiện khá nhiều trong đề thi. Đơn giản, cần nắm chức năng cốt lõi: **đồng bộ dữ liệu**, di chuyển lượng lớn từ/đến nhiều nơi.
- Từ on-premises hoặc cloud khác vào AWS (giao thức NFS, SMB, HDFS, S3 API…): cần chạy **agent** ở phía đó.
- Giữa các dịch vụ AWS với nhau: **không cần agent**.
- Đích gồm S3 (mọi storage class, kể cả Glacier), EFS, các loại FSx.
- Task **không liên tục** mà chạy theo lịch: hằng giờ, hằng ngày, hằng tuần, nên có độ trễ.
- Giữ nguyên **quyền file và metadata** (NFS POSIX, SMB). Trong đề thi, đây thường là lựa chọn duy nhất bảo toàn metadata khi di chuyển file.
- Một agent/task dùng tới 10 Gbps; có thể đặt giới hạn băng thông để không chiếm hết mạng.
- Đồng bộ được hai chiều (on-premises → AWS và AWS → on-premises).

**➕ Bổ sung**
- **Mẹo thi:** Di chuyển hoặc đồng bộ định kỳ lượng lớn dữ liệu file, giữ metadata → DataSync. Truy cập hybrid liên tục → Storage Gateway. Không đủ băng thông mạng → Snowball.

**Hiểu sâu hơn**
DataSync là dịch vụ chuyển dữ liệu có tăng tốc (giao thức riêng song song, nén, kiểm tra toàn vẹn), nhanh hơn nhiều so với `rsync`/`cp` thủ công. Khái niệm chính: Location (nguồn, đích), Task (cấu hình chuyển, lịch, bộ lọc), Agent (VM hoặc EC2 đặt cạnh nguồn không phải AWS). Task chạy theo lịch hoặc bấm chạy; lần sau chỉ chép phần thay đổi.

**Ví dụ**
```
NAS on-prem (NFS) -> DataSync Agent (VM) -> DataSync service -> S3 Glacier Instant Retrieval
Lịch: mỗi đêm 01:00, bandwidth limit 2 Gbps, giữ nguyên quyền POSIX
```
```bash
aws datasync create-task --source-location-arn arn:...:location/loc-src \
  --destination-location-arn arn:...:location/loc-dst \
  --schedule ScheduleExpression="cron(0 16 * * ? *)"
```

**Tình huống thi**
Di chuyển 200 TB file từ NAS (NFS) lên S3, giữ nguyên quyền và timestamp, có đường truyền 10 Gbps. Đáp án: DataSync. Sai: S3 CLI sync (không giữ metadata POSIX), Snowball (chậm hơn nếu đã có băng thông tốt; hợp khi mạng yếu), Storage Gateway (hybrid truy cập liên tục, không phải di chuyển hàng loạt).

**So sánh**
| Nhu cầu | Chọn |
|---|---|
| Chuyển/đồng bộ lớn, theo lịch, giữ metadata | DataSync |
| Truy cập hybrid liên tục, cache cục bộ | Storage Gateway |
| Băng thông kém, hàng chục TB+ | Snow Family |
| Chuyển giữa 2 dịch vụ AWS | DataSync (không agent) |

---

## Bài 91 – AWS DataSync - Solution Architecture

### Slide 416 · AWS DataSync – NFS / SMB to AWS (S3, EFS, FSx…)
![Slide 416](images/slide-0416.png)

**🎙️ Theo bài giảng**
- Trường hợp đồng bộ file on-premises (NFS/SMB) lên AWS.
- Cài **DataSync Agent** tại on-premises và chỉ cho nó kết nối tới server NFS/SMB.
- Agent kết nối được mã hóa tới dịch vụ DataSync trong region, rồi ghi tới S3 (mọi class), EFS hoặc FSx.
- Đồng bộ một chiều hoặc ngược lại từ AWS về on-premises. Cũng dùng được cho cloud khác → AWS.

**➕ Bổ sung**

**Hiểu sâu hơn**
Agent là VM (VMware, KVM, Hyper-V) hoặc EC2 cài image DataSync. Nó đọc file qua NFS/SMB từ NAS, nén và gửi qua TLS tới dịch vụ DataSync trong region, rồi dịch vụ ghi vào đích. Phải kích hoạt agent (activation key) để liên kết với account.

**Ví dụ**
```
NAS (NFS/SMB) --LAN--> DataSync Agent --TLS (internet/DX/VPN)--> DataSync --> S3 / EFS / FSx
```
Chuyển ngược về: đảo nguồn và đích (S3 → NAS) cho trường hợp restore hoặc đồng bộ hai chiều bằng hai task.

**Tình huống thi**
Công ty media cần chép 50 TB dữ liệu SMB lên FSx for Windows vào cuối tuần, giữ ACL, không cần chạy liên tục. Đáp án: DataSync với agent on-premises, nguồn SMB, đích FSx for Windows. Sai: Robocopy thủ công (không quản lý tập trung, dễ mất ACL nếu cấu hình sai), S3 Transfer Acceleration (không áp dụng cho SMB).

**Bẫy thường gặp**
- Không có agent ở on-premises thì DataSync không đọc được NAS.
- Dữ liệu từ cloud khác (ví dụ Google Cloud Storage, Azure Blob) cũng dùng agent hoặc kết nối trực tiếp tùy loại.

---

### Slide 417 · AWS DataSync – Transfer between AWS storage services
![Slide 417](images/slide-0417.png)

**🎙️ Theo bài giảng**
- DataSync còn đồng bộ giữa các dịch vụ lưu trữ AWS: S3, EFS, FSx qua lại với nhau.
- Copy cả dữ liệu lẫn metadata, điểm hay gặp trong đề thi.
- Nhắc lại: đồng bộ giữa hầu hết mọi nơi, nhưng theo lịch (hằng giờ/ngày/tuần), giữ metadata và quyền file. Cần agent khi kết nối tới NFS/SMB server.

**➕ Bổ sung**

**Hiểu sâu hơn**
Khi cả nguồn và đích đều là dịch vụ AWS, DataSync chạy hoàn toàn trên hạ tầng AWS, không cần agent. Dùng để đổi nơi lưu: từ EFS sang FSx, từ S3 sang EFS, hoặc sang account/region khác. Giữ nguyên metadata nên phù hợp hơn lệnh `aws s3 cp` cho file system.

**Ví dụ**
```
EFS (ap-northeast-1) --DataSync task--> EFS (us-east-1)   # di chuyển hoặc DR theo lịch
S3 bucket --DataSync--> FSx for Lustre                    # nạp dữ liệu trước khi chạy HPC
```
```bash
aws datasync create-location-efs --efs-filesystem-arn arn:aws:elasticfilesystem:... \
  --ec2-config SubnetArn=...,SecurityGroupArns=...
```

**Tình huống thi**
Chuyển file system Linux từ EFS sang FSx for OpenZFS, giữ quyền POSIX, không viết code. Đáp án: DataSync (không cần agent). Sai: cài rsync trên EC2 trung gian (phải quản lý), AWS Backup restore sang loại khác (không được; backup chỉ restore về cùng dịch vụ).

**Bẫy thường gặp**
- Không cần agent khi cả hai đầu đều là AWS. Có agent chỉ khi đầu kia ngoài AWS.

---

### Slide 418 · AWS DataSync – Private VIF through Direct Connect
![Slide 418](images/slide-0418.png)

**🎙️ Theo bài giảng**
- Muốn truy cập DataSync riêng tư qua Direct Connect thì phải đi qua VPC.
- Agent kết nối vào Direct Connect. Nếu dùng **Public VIF**, traffic đi vòng bên ngoài VPC tới URL công cộng của DataSync, thường không phải điều bạn muốn.
- Thay vào đó: tạo **interface VPC endpoint (PrivateLink)** và dùng **Private VIF** giữa Direct Connect và endpoint đó. Agent đi qua Direct Connect vào VPC, tới interface endpoint, rồi tới dịch vụ DataSync.

**➕ Bổ sung**
- **Mẹo thi:** Yêu cầu "không đi qua Internet công cộng" → Direct Connect Private VIF + VPC endpoint cho DataSync.

**Hiểu sâu hơn**
Direct Connect có hai loại VIF: Public VIF tới dịch vụ AWS công khai (S3, endpoint công khai của DataSync), Private VIF vào VPC. DataSync mặc định dùng endpoint public. Muốn đi hoàn toàn qua đường riêng: tạo interface VPC endpoint cho DataSync (PrivateLink), agent trỏ vào IP riêng của endpoint thông qua Private VIF. Traffic không chạm internet và có thể áp dụng security group.

**Ví dụ**
```
NAS -> Agent -> Direct Connect (Private VIF) -> VPC -> Interface endpoint (com.amazonaws.<region>.datasync)
                                                  -> DataSync service -> S3/EFS/FSx
```
```bash
aws ec2 create-vpc-endpoint --vpc-id vpc-0abc --service-name com.amazonaws.ap-northeast-1.datasync \
  --vpc-endpoint-type Interface --subnet-ids subnet-0a --security-group-ids sg-0abc
```

**Tình huống thi**
Ngân hàng yêu cầu dữ liệu từ DC chuyển lên S3 không đi qua internet công cộng, dùng Direct Connect hiện có. Đáp án: DataSync agent + Private VIF + VPC interface endpoint. Sai: Public VIF (tới endpoint công khai, không "riêng tư" theo kiến trúc), Site-to-Site VPN qua internet (đi internet, dù mã hóa), Snowball (không dùng DX).

**Bẫy thường gặp**
- Dùng Public VIF vẫn là đường riêng vật lý nhưng traffic tới endpoint công khai của AWS, nên đề "private" thường muốn endpoint nội VPC.

---

## Bài 92 – AWS Transfer Family

### Slide 419 · AWS Transfer Family
![Slide 419](images/slide-0419.png)

**🎙️ Theo bài giảng**
- Dùng khi muốn đưa dữ liệu vào/ra **S3 hoặc EFS** nhưng chỉ muốn dùng giao thức FTP, không dùng S3 API hay EFS NFS.
- Ba giao thức: **FTP** (không mã hóa), **FTPS** (FTP qua SSL, mã hóa), **SFTP** (secure FTP, mã hóa). Không cần chuyên sâu, chỉ cần biết FTP không mã hóa còn FTPS và SFTP mã hóa khi truyền.
- Hạ tầng fully managed, scalable, reliable, highly available (multi-AZ).
- Giá: trả theo **endpoint được provision mỗi giờ** cộng phí theo GB dữ liệu truyền.
- Lưu và quản lý credentials của user ngay trong dịch vụ, hoặc tích hợp hệ thống xác thực có sẵn: Microsoft Active Directory, LDAP, Okta, Amazon Cognito, hoặc custom.
- Use case: chia sẻ file, dataset công khai, CRM, ERP…

**➕ Bổ sung**

**Hiểu sâu hơn**
Nhiều đối tác, hệ thống ERP/CRM cũ chỉ biết FTP/SFTP. Thay vì tự chạy server SFTP trên EC2 (vá lỗi, HA, lưu trữ), Transfer Family đặt giao thức đó trước S3 hoặc EFS. Đối tác upload bằng SFTP, file xuất hiện ngay trong S3. Quyền được xác định bởi user → IAM role + (tùy chọn) policy thư mục logic (home directory mapping).

**Ví dụ**
```
Đối tác (SFTP client) -> Transfer Family (SFTP) -> S3 bucket "partner-drop/<user>/"
S3 event -> Lambda xử lý file đơn hàng -> DynamoDB
```
Mỗi user một thư mục riêng nhờ home directory và IAM role giới hạn prefix.

**Tình huống thi**
Công ty cần nhận file hằng ngày từ 30 đối tác qua SFTP, lưu vào S3, không muốn quản lý server, xác thực bằng LDAP có sẵn. Đáp án: Transfer Family SFTP + custom identity provider (Lambda/API Gateway tới LDAP). Sai: EC2 chạy vsftpd (phải vận hành), S3 pre-signed URL (đối tác không hỗ trợ), DataSync (không phải endpoint cho đối tác).

**Bẫy thường gặp**
- FTP thuần (không mã hóa) chỉ dùng trong VPC, và không dùng cho endpoint công khai.
- Tính phí theo giờ mỗi endpoint, nên xóa khi không dùng.

---

### Slide 420 · AWS Transfer Family
![Slide 420](images/slide-0420.png)

**🎙️ Theo bài giảng**
- Có ba "flavor" (SFTP, FTPS, FTP). User truy cập trực tiếp qua endpoint FTP, hoặc dùng Route 53 để đặt tên host riêng.
- Dịch vụ dùng một **IAM role** để lấy hoặc đẩy file tới S3/EFS, làm trong suốt, không cần cấu hình nhiều.
- Để bảo mật, xác thực user qua hệ thống ngoài như AD, LDAP… (như slide trước).
- Trên sơ đồ ghi FTP chỉ dùng trong VPC.

**➕ Bổ sung**
- **Mẹo thi:** Đối tác vẫn dùng SFTP, bạn muốn đưa dữ liệu vào S3 mà không quản lý server → Transfer Family.

**Hiểu sâu hơn**
Luồng: client kết nối endpoint → dịch vụ xác thực user (service managed, AD, hoặc custom Lambda) → nhận về IAM role + home directory → dùng role đó thao tác S3/EFS. Dùng Route 53 CNAME để đưa tên miền `sftp.congty.com` cho đối tác; sau này đổi endpoint phía sau mà không báo họ.

**Ví dụ**
IAM role gắn cho user (giới hạn đúng thư mục):
```json
{"Effect":"Allow","Action":["s3:PutObject","s3:GetObject"],
 "Resource":"arn:aws:s3:::partner-drop/${transfer:UserName}/*"}
```
Trust policy của role: `Principal: transfer.amazonaws.com`.

**Tình huống thi**
Muốn cho đối tác dùng tên miền cố định, và đổi hạ tầng phía sau mà đối tác không phải đổi cấu hình. Đáp án: Route 53 record trỏ tới endpoint Transfer Family. Sai: đưa đối tác địa chỉ IP/DNS gốc của endpoint công khai (có thể đổi).

**So sánh**
| Giao thức | Mã hóa | Ghi chú |
|---|---|---|
| SFTP | Có (SSH) | Phổ biến nhất |
| FTPS | Có (TLS) | Cần certificate |
| FTP | Không | Chỉ nội VPC |

---

### Slide 421 · AWS Transfer Family – Endpoint Types
![Slide 421](images/slide-0421.png)

**🎙️ Theo bài giảng**
- Đề thi sẽ bắt chọn đúng loại endpoint. Có 3 loại:
- **Public endpoint**: IP public do AWS quản lý và có thể thay đổi, nên dùng tên DNS. Không đặt được allow list theo IP nguồn ở lớp mạng (vẫn có bảo mật bên trong endpoint).
- **VPC endpoint với internal access**: SFTP nằm trong VPC. EC2 trong VPC truy cập riêng tư; data center công ty nối qua VPN hoặc Direct Connect cũng truy cập được. Có **IP private tĩnh**, đặt allow list bằng **security group** hoặc **NACL**.
- **VPC endpoint với internet-facing access** (bản lai): như trên, nhưng gắn thêm **Elastic IP** làm IP public. Bạn tự gắn EIP nên toàn quyền kiểm soát, và dùng security group để quyết định ai từ internet vào được SFTP.

**➕ Bổ sung**
- **Mẹo thi:** Đối tác cần allow-list IP cố định của bạn → VPC endpoint gắn Elastic IP.

**Hiểu sâu hơn**
Ba loại endpoint khác nhau ở khả năng kiểm soát địa chỉ IP và nguồn truy cập. Public: đơn giản nhưng IP không cố định, không dùng Security Group. VPC internal: có IP private cố định, kiểm soát bằng SG/NACL, truy cập từ VPC, on-premises (VPN/DX). VPC internet-facing: thêm Elastic IP để có IP public cố định và vẫn kiểm soát bằng SG.

**Ví dụ**
```
Partner (IP cố định) -> EIP -> VPC endpoint Transfer (SG chỉ cho IP partner:22) -> S3
Nhân viên nội bộ -> VPN/DX -> VPC endpoint (internal) -> S3
```

**Tình huống thi**
Đối tác chỉ cho phép kết nối tới IP cố định đã đăng ký trong firewall của họ, và công ty muốn chỉ đối tác đó vào được. Đáp án: VPC endpoint internet-facing gắn Elastic IP + Security Group cho IP của đối tác. Sai: Public endpoint (IP có thể đổi, không SG), VPC internal (đối tác từ internet không vào được).

**So sánh**
| | Public | VPC internal | VPC internet-facing |
|---|---|---|---|
| IP | Do AWS, đổi được | Private tĩnh | EIP tĩnh |
| SG/NACL | Không | Có | Có |
| Truy cập từ internet | Có | Không | Có |

---

## Bài 93 – AWS Storage Services Price Comparison

### Slide 422 · Price of Storage (GB Month)
![Slide 422](images/slide-0422.png)

**🎙️ Theo bài giảng**
- Thầy từng gặp một câu thi bắt chọn giải pháp **rẻ nhất** khi các lựa chọn gần như tương đương, nên cần biết thứ tự giá. Biết use case của từng dịch vụ cũng giúp loại đáp án sai. Chọn giữa EBS và EFS thì khó hơn.
- Thứ tự từ **đắt nhất** xuống:
  1. **EBS io1/io2**: dùng cho database, nhạy độ trễ, provisioned IOPS tăng chi phí rất nhanh.
  2. **EFS Standard và EFS One Zone**: đắt vì là network file system hiệu năng tốt, nhân bản nhiều AZ, nhưng rẻ hơn io1/io2.
  3. **EBS gp2/gp3**: volume provisioned, vẫn khá đắt.
  4. **EBS st1**: HDD, truy cập ít, đọc tuần tự, rẻ hơn.
  5. **EFS IA** (Standard-IA): lần đầu tầng lưu trữ EFS có giá tương đương S3 Standard.
  6. **EBS sc1**: lưu trữ lạnh, giá bằng khoảng một phần ba st1.
  7. **EFS One Zone-IA**: rẻ nhất trong nhóm EBS/EFS, rẻ hơn sc1. Nhưng mất AZ là mất dữ liệu, và lấy file thường xuyên sẽ tốn nhiều.
  8. **S3 Standard-IA** và các class bên dưới.
- Chỉ cần nhớ bức tranh tổng thể ("mind screenshot").

**➕ Bổ sung**
Số liệu trên slide (USD/GB/tháng, chỉ minh họa; giá thật khác theo region và thay đổi):
| Dịch vụ | Class | Giá |
|---|---|---|
| EFS | Standard / One-Zone / Standard-IA / One-Zone-IA | 0.30 / 0.16 / 0.025 / 0.0133 |
| EBS | io1, io2 | 0.125 + 0.065/IOPS |
| EBS | gp2 / gp3 / st1 / sc1 | 0.10 / 0.08 / 0.045 / 0.015 |
| S3 | Standard / Standard-IA / One-Zone-IA / Intelligent-Tiering | 0.023 / 0.0125 / 0.01 / 0.023 |
| S3 | Glacier Instant / Flexible / Deep Archive | 0.004 / 0.0036 / 0.00099 |
- S3 gần như luôn rẻ nhất cho dung lượng lớn. Dùng lifecycle (S3, EFS) để đẩy dữ liệu lạnh sang tầng rẻ.
- **Mẹo thi:** Đề nhấn "chi phí thấp nhất" cho dữ liệu ít truy cập → tầng IA/Glacier hoặc sc1; cần file system dùng chung thì cân nhắc EFS-IA.

**Hiểu sâu hơn**
Giá chỉ là một phần. Với mỗi câu hỏi "rẻ nhất", trước hết loại các đáp án không đáp ứng chức năng (ví dụ cần chia sẻ nhiều AZ thì EBS bị loại), sau đó mới so giá. Quy tắc chung: object (S3) < block HDD < block SSD < file system nhiều AZ. Phí khác ngoài GB-tháng: S3 có request và retrieval, EFS IA có phí đọc, EBS io có phí IOPS, mọi dịch vụ có phí truyền dữ liệu ra.

**Ví dụ**
Lưu 100 TB dữ liệu lạnh truy cập vài lần mỗi năm:
- S3 Glacier Deep Archive: khoảng 100.000 GB × 0,00099 ≈ 99 USD/tháng.
- S3 Standard: khoảng 100.000 × 0,023 ≈ 2.300 USD/tháng.
- EBS gp3: khoảng 100.000 × 0,08 ≈ 8.000 USD/tháng.
(Số theo bảng minh họa ở trên, giá thực tế tra theo region.)

**Tình huống thi**
Hai giải pháp cùng đáp ứng yêu cầu: dữ liệu file nhiều AZ dùng chung nhưng truy cập thưa. Đáp án rẻ nhất: EFS + lifecycle sang IA/Archive. Sai: EFS Standard toàn bộ, hoặc EBS io2 (đắt nhất).

**Bẫy thường gặp**
- Đáp án rẻ nhất phải còn đáp ứng yêu cầu bền vững/AZ: EFS One Zone-IA rẻ nhưng mất AZ là mất dữ liệu.
- Ngoài dung lượng, cân nhắc phí retrieval và thời gian lưu tối thiểu của IA/Glacier.

---

## Ôn nhanh – Phần Storage
- [ ] EBS: gắn một AZ, chỉ gp/io làm boot, snapshot incremental, FSR cho restore nhanh, Snapshot Lock (Compliance: root cũng không xóa).
- [ ] DLM chỉ lo snapshot/AMI EBS; AWS Backup quản lý nhiều dịch vụ.
- [ ] Multi-Attach: io1/io2, cùng AZ, file system cluster-aware.
- [ ] Instance Store: nhanh, tạm, mất khi stop/terminate.
- [ ] EFS: NFS, Linux, multi-AZ, Access Point, Elastic throughput, Replication; mount on-premises bằng IP.
- [ ] S3: chọn class theo pattern truy cập, CRR/SRR cần versioning, RTC 15 phút, EventBridge cho lọc nâng cao.
- [ ] Upload nhanh: Multi-part + Transfer Acceleration, pre-signed URL từng phần.
- [ ] FSx: Windows (SMB, AD), Lustre (HPC, S3), ONTAP (NFS/SMB/iSCSI), OpenZFS (NFS).
- [ ] DataSync: agent cho on-premises, không cần agent cho AWS-AWS; private qua DX + VPC endpoint.
- [ ] Transfer Family: FTP/FTPS/SFTP vào S3 hoặc EFS; VPC endpoint + EIP cho IP tĩnh.
