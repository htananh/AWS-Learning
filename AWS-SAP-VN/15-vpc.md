# Phần 15 – Amazon VPC (Mạng VPC)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 734–815, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 170 – VPC - Basics](#bài-170--vpc---basics) (slide 734–742)
- [Bài 171 – VPC IPAM](#bài-171--vpc-ipam) (slide 743–744)
- [Bài 172 – VPC Peering](#bài-172--vpc-peering) (slide 745–749)
- [Bài 173 – VPC - Transit Gateway](#bài-173--vpc---transit-gateway) (slide 750–754)
- [Bài 174 – Transit Gateway](#bài-174--transit-gateway) (slide 755–762)
- [Bài 175 – VPC Endpoints](#bài-175--vpc-endpoints) (slide 763–765)
- [Bài 176 – VPC Endpoint Policies](#bài-176--vpc-endpoint-policies) (slide 766–771)
- [Bài 177 – PrivateLink](#bài-177--privatelink) (slide 772–774)
- [Bài 178 – VPC - Lattice](#bài-178--vpc---lattice) (slide 775–777)
- [Bài 179 – AWS S2S VPN](#bài-179--aws-s2s-vpn) (slide 778–784)
- [Bài 180 – AWS Client VPN](#bài-180--aws-client-vpn) (slide 785–790)
- [Bài 181 – VPC - Verified Access](#bài-181--vpc---verified-access) (slide 791)
- [Bài 182 – Direct Connect](#bài-182--direct-connect) (slide 792–799)
- [Bài 183 – On-Premise Redundant Connections](#bài-183--on-premise-redundant-connections) (slide 800–803)
- [Bài 184 – VPC Flow Logs](#bài-184--vpc-flow-logs) (slide 804–808)
- [Bài 185 – VPC Traffic Mirroring](#bài-185--vpc-traffic-mirroring) (slide 809)
- [Bài 186 – AWS Network Firewall](#bài-186--aws-network-firewall) (slide 810–813)
- [Bài 187 – VPC Networking Costs](#bài-187--vpc-networking-costs) (slide 814–815)

---

## Bài 170 – VPC - Basics

### Slide 734 · Amazon VPC
![Slide 734](images/slide-0734.png)

**🎙️ Theo bài giảng**
Slide mở đầu phần VPC. Thầy ôn nhanh các kiến thức nền và giả định bạn đã biết sẵn; chỗ nào chưa rõ thì tự tìm hiểu thêm (hoặc xem lại phần VPC trong các khóa khác của thầy). Các bài sau mới đi sâu vào những chủ đề quan trọng cho kỳ thi.

---

### Slide 735 · VPC Basics (CIDR và IP)
![Slide 735](images/slide-0735.png)

**🎙️ Theo bài giảng**
- CIDR là một khối địa chỉ IP, viết dạng `IP/số`; con số quyết định độ rộng dải. Ví dụ `192.168.0.0/26` là 64 IP, từ `192.168.0.0` đến `192.168.0.63`.
- CIDR xuất hiện khắp AWS: security group, route table, VPC, subnet... nên phải hiểu chắc cho kỳ thi.
- IP private là IP chỉ truy cập được trong mạng riêng, và chuẩn chỉ định ba dải:
  - `10.0.0.0` – `10.255.255.255` (`10.0.0.0/8`): mạng lớn.
  - `172.16.0.0` – `172.31.255.255`: dải giữa.
  - `192.168.0.0` – `192.168.255.255` (`192.168.0.0/16`): mạng nhỏ, ví dụ router ở nhà.
- Mọi IP ngoài ba dải này là public.

**➕ Bổ sung**
CIDR: số IP = 2^(32 − prefix). `/24` = 256 IP, `/20` = 4096 IP, `/16` = 65.536 IP. Prefix càng lớn thì dải càng nhỏ.

| Dải CIDR | Ghi chú |
|---|---|
| `10.0.0.0/8` | Mạng lớn (doanh nghiệp, cloud) |
| `172.16.0.0/12` (172.16.0.0 – 172.31.255.255) | VPC mặc định của AWS dùng `172.31.0.0/16` |
| `192.168.0.0/16` | Mạng nhỏ, router gia đình |

**Mẹo thi:** Slide ghi `172.31.0.0/12` nhưng cách viết đúng của dải là `172.16.0.0/12`. Khi đề hỏi "VPC có overlap CIDR không?", đổi CIDR ra khoảng IP đầu–cuối rồi so sánh.

**Hiểu sâu hơn**
- CIDR chia địa chỉ 32 bit thành hai phần: phần mạng (cố định, `prefix` bit đầu) và phần host (thay đổi). Prefix càng nhỏ thì dải càng rộng.
- Cách tính nhanh: `/24` cố định 3 octet đầu, octet cuối chạy 0-255. `/16` cố định 2 octet đầu. Mỗi lần prefix giảm 1 thì số IP tăng gấp đôi.

**Ví dụ**
- `10.0.0.0/16` = `10.0.0.0` đến `10.0.255.255`.
- `10.0.4.0/22` = `10.0.4.0` đến `10.0.7.255` (1024 IP).
- Hai VPC `10.0.0.0/16` và `10.0.5.0/24` **overlap** vì `10.0.5.0/24` nằm trong `10.0.0.0/16`.

**Tình huống thi**
Công ty có VPC `10.0.0.0/16` và on-premises `10.0.50.0/24`, cần nối VPN. Vì sao route lỗi? Vì dải on-premises nằm trong dải VPC (overlap), route table không biết gửi gói đi đâu. Cách xử lý: đổi CIDR một bên (VPC CIDR không sửa được, phải tạo VPC mới) hoặc dùng PrivateLink/NAT để che.

**Bẫy thường gặp**
- Chọn VPC `/16` rồi dùng hết dải `10.0.0.0/8` cho một team: sau này không còn chỗ cho account khác. Nên lập kế hoạch bằng IPAM.
- Nhớ subnet `/28` chỉ có 16 - 5 = 11 IP dùng được, nên subnet quá nhỏ không hợp với ASG lớn hoặc ENI của endpoint, Lambda, EKS.

---

### Slide 736 · VPC Basics (VPC, Subnet, Route Table)
![Slide 736](images/slide-0736.png)

**🎙️ Theo bài giảng**
- **VPC**:
  - Được định nghĩa bằng một danh sách CIDR và danh sách này không sửa được.
  - Mỗi CIDR có kích thước tối thiểu `/28`, tối đa `/16` (65.536 IP).
  - VPC là mạng private nên chỉ chấp nhận dải IP private.
- **Subnet**:
  - Nằm trong VPC, có CIDR là tập con của CIDR VPC (nên gọi là subnet).
  - Instance trong subnet nhận IP private theo CIDR của subnet.
  - AWS giữ 4 IP đầu và 1 IP cuối của mỗi subnet cho mục đích mạng.
- **Route table**:
  - Điều khiển traffic được đưa đi đâu, gắn với từng subnet (ví dụ đi từ subnet này sang subnet kia thì theo route nào).
  - Luôn áp dụng route cụ thể nhất: số sau dấu `/` càng lớn (dải càng nhỏ) thì được ưu tiên. Ý này sẽ dùng lại ở phần VPC peering.

**➕ Bổ sung**
- Subnet `10.0.0.0/24` bị giữ: `10.0.0.0` (network), `.1` (router VPC), `.2` (DNS), `.3` (dự trữ), `.255` (broadcast, không dùng được).
- Subnet nằm trong đúng một AZ.
- Ví dụ: route table có `10.0.0.0/16 → local` và `0.0.0.0/0 → igw`. Gói tin đến `10.0.5.9` đi theo `local`, vì `/16` cụ thể hơn `/0`.
- Có thể thêm CIDR phụ (secondary CIDR) cho VPC sau này, nhưng không sửa được CIDR đã tạo.

| English | Tiếng Việt |
|---|---|
| CIDR block | Khối địa chỉ IP viết theo prefix |
| Subnet | Mạng con, thuộc một AZ |
| Route table | Bảng định tuyến |
| Longest prefix match | Chọn route có prefix dài nhất |

**Mẹo thi:** Đề hay hỏi "cần bao nhiêu IP cho subnet": nhớ trừ 5 IP.

**Hiểu sâu hơn**
- Route table giống bảng chỉ đường: gói tin đến, AWS tìm route khớp với IP đích và chọn route có prefix dài nhất. Route `local` luôn có sẵn và không xóa được.
- Subnet "public" hay "private" chỉ khác nhau ở route table: có route `0.0.0.0/0 -> igw` thì là public.

**Ví dụ**
VPC `10.0.0.0/16`, hai subnet `10.0.1.0/24` (public) và `10.0.2.0/24` (private).
```
Route table public:  10.0.0.0/16 -> local
                     0.0.0.0/0   -> igw-123
Route table private: 10.0.0.0/16 -> local
                     0.0.0.0/0   -> nat-456
```
Subnet `/24` có 256 IP, trừ 5 còn 251 IP dùng được.

**Tình huống thi**
Cần 500 instance trong một subnet, mỗi instance một IP. `/24` (251 IP) thiếu, `/23` (512 - 5 = 507) đủ. Đáp án là `/23`. Lưu ý subnet không trải qua nhiều AZ nên cần thêm tính cho từng AZ.

**Bẫy thường gặp**
| Hiểu sai | Đúng |
|---|---|
| Sửa CIDR chính của VPC được | Không sửa, chỉ thêm CIDR phụ |
| Subnet trải nhiều AZ | Mỗi subnet đúng một AZ |
| Route cụ thể hơn thì thua route rộng | Longest prefix match: route cụ thể thắng |

---

### Slide 737 · VPC Basics (IGW, Public/Private Subnet)
![Slide 737](images/slide-0737.png)

**🎙️ Theo bài giảng**
- **Internet Gateway (IGW)**: nối VPC ra internet. Sẵn sàng cao và scale ngang. Nó đóng vai NAT cho instance có public IPv4 hoặc public IPv6.
- **Public subnet**: route table gửi `0.0.0.0/0` (toàn bộ traffic internet) tới IGW. Instance phải có public IPv4 mới ra internet được.
- **Private subnet**: ra internet qua NAT Instance hoặc NAT Gateway, và NAT này phải đặt trong public subnet. Route `0.0.0.0/0` của private subnet phải trỏ tới NAT.
- Thầy nhắc đây là kiến thức bạn đã phải biết.

**➕ Bổ sung**
Kiến trúc thường gặp: web tier ở public subnet (ALB), app và database ở private subnet. App cần tải bản vá thì đi qua NAT Gateway.

**Hiểu sâu hơn**
- IGW làm hai việc: là đích route cho traffic internet, và dịch (NAT 1-1) giữa IP private và public IPv4 của instance. Instance không có public IP thì dù có route tới IGW vẫn không ra được internet.
- IGW không có băng thông giới hạn và không tính phí riêng.

**Ví dụ**
```
Internet -> IGW -> ALB (public subnet) -> EC2 app (private subnet) -> RDS (private subnet)
EC2 app --(cập nhật OS)--> NAT GW (public subnet) -> IGW -> Internet
```

**Tình huống thi**
EC2 trong subnet có route `0.0.0.0/0 -> igw` nhưng không ping ra internet được. Nguyên nhân thường gặp: instance chưa có public IPv4/Elastic IP, hoặc security group/NACL chặn. Đáp án: gán Elastic IP (hoặc bật auto-assign public IP) và kiểm tra SG/NACL. Đặt NAT Gateway ở đây là sai vì NAT dành cho instance private.

**Bẫy thường gặp**
- NAT Gateway phải nằm trong **public** subnet. Đặt trong private subnet sẽ không có đường ra IGW.
- Một VPC chỉ gắn được một IGW, nhưng IGW thì scale ngang tự động.

---

### Slide 738 · VPC Basics – NAT Instance
![Slide 738](images/slide-0738.png)

**🎙️ Theo bài giảng**
- NAT Instance là EC2 bạn tự triển khai trong public subnet. Sửa route table của private subnet để `0.0.0.0/0` đi qua nó.
- Hạn chế: chỉ một instance nên không chịu lỗi; băng thông giới hạn theo loại instance; failover phải tự lo. Ưu điểm: rẻ.
- Phải **tắt Source/Destination Check** (cài đặt của EC2). Quy tắc này đúng với mọi instance làm proxy cho traffic internet.
- Luồng: EC2 private → NAT Instance (public subnet) → internet công cộng.
- NAT Instance được gán Elastic IP, nên bên ngoài thấy mọi traffic xuất phát từ một IP. Khi gọi dịch vụ bên thứ ba, có thể nhờ họ whitelist đúng Elastic IP đó để tăng bảo mật.

**➕ Bổ sung**
NAT Gateway cũng cho Elastic IP cố định để whitelist.

**Hiểu sâu hơn**
- Mặc định EC2 chỉ nhận gói có đích là chính nó và chỉ gửi gói có nguồn là chính nó (source/destination check). NAT instance phải chuyển gói của máy khác nên bắt buộc tắt kiểm tra này.
- NAT instance thực chất là EC2 chạy iptables/masquerade, nên bạn còn dùng được nó làm port forwarding hoặc bastion.

**Ví dụ**
```
aws ec2 modify-instance-attribute \
  --instance-id i-0abc123 --no-source-dest-check
```
Route table private: `0.0.0.0/0 -> i-0abc123` (ID của NAT instance, không phải natgw).

**Tình huống thi**
Startup chạy dev environment, traffic ra internet rất ít, cần chi phí thấp nhất. NAT instance (loại nhỏ như t3.nano) rẻ hơn NAT Gateway vì NAT Gateway tính phí theo giờ + GB. Với production cần HA và băng thông lớn thì chọn NAT Gateway.

**Bẫy thường gặp**
- Quên tắt Source/Dest check là lỗi phổ biến nhất: instance private không ra được internet.
- NAT instance không tự chịu lỗi. Muốn HA phải dùng ASG + script cập nhật route.

---

### Slide 739 · VPC Basics – NAT Gateway
![Slide 739](images/slide-0739.png)

**🎙️ Theo bài giảng**
- NAT Gateway là giải pháp NAT được AWS quản lý; băng thông tự tăng theo thời gian.
- Chịu lỗi trong phạm vi một AZ. Muốn chịu lỗi giữa các AZ thì triển khai NAT Gateway ở nhiều AZ.
- Mỗi NAT Gateway gắn một Elastic IP; dịch vụ bên ngoài thấy IP đó là nguồn.
- Sơ đồ ví dụ: 2 AZ, mỗi AZ có public subnet + private subnet. Mỗi public subnet đặt một NAT Gateway với Elastic IP riêng. EC2 ở private subnet đi qua NAT Gateway, tới Internet Gateway rồi ra internet. Kết quả là setup sẵn sàng cao trên nhiều AZ.

**➕ Bổ sung**
Mỗi private subnet nên route về NAT Gateway cùng AZ.

| | NAT Instance | NAT Gateway |
|---|---|---|
| Quản lý | Bạn tự quản lý | AWS quản lý |
| Băng thông | Theo loại instance | Tự scale |
| HA | Tự làm | Trong 1 AZ; nhiều AZ cần nhiều gateway |
| Source/Dest check | Phải tắt | Không cần |
| Chi phí | Rẻ | Tính theo giờ + theo GB |

**Mẹo thi:** "HA cho NAT ra internet" → một NAT Gateway mỗi AZ. Một NAT Gateway duy nhất cho nhiều AZ là điểm lỗi đơn và còn tính phí chuyển dữ liệu giữa các AZ.

**Hiểu sâu hơn**
- NAT Gateway thuộc đúng một AZ. Nếu AZ đó hỏng, các private subnet của AZ khác route về nó cũng mất đường ra. Vì vậy mẫu chuẩn là mỗi AZ một NAT Gateway, mỗi private subnet route về NAT cùng AZ.
- Cũng nên tránh route chéo AZ vì phát sinh phí truyền dữ liệu cross-AZ.

**Ví dụ**
```
AZ-a: private-a -> NAT-a (public-a) -> IGW
AZ-b: private-b -> NAT-b (public-b) -> IGW
```
Hai route table private khác nhau: `0.0.0.0/0 -> nat-a` và `0.0.0.0/0 -> nat-b`.

**Tình huống thi**
Ứng dụng chạy 3 AZ, cần outbound internet chịu lỗi AZ. Đáp án: 3 NAT Gateway, mỗi AZ một cái. Sai: 1 NAT Gateway cho cả 3 AZ (điểm lỗi đơn), hoặc NAT Gateway trong private subnet.

**Bẫy thường gặp**
- NAT Gateway không dùng security group (chỉ NACL của subnet áp dụng), còn NAT instance dùng SG.
- NAT Gateway chỉ hỗ trợ IPv4. IPv6 dùng Egress-Only IGW.

---

### Slide 740 · VPC Basics (NACL và Security Group)
![Slide 740](images/slide-0740.png)

**🎙️ Theo bài giảng**
- **NACL**:
  - Firewall **stateless** ở mức subnet, áp dụng cho mọi instance trong subnet.
  - Có cả rule allow và **deny**.
  - Stateless nghĩa là chiều trả về phải được cho phép tường minh bằng rule, nên phải mở cả chiều vào lẫn chiều ra; vì vậy khá phức tạp.
  - Tiện để chặn nhanh, rẻ một địa chỉ IP cụ thể.
- **Security Group**:
  - Áp dụng ở mức instance, không phải subnet.
  - Chỉ có rule allow, không có deny.
  - **Stateful**: chiều trả về tự động được phép bất kể rule. Ví dụ instance gọi dịch vụ ngoài thì phản hồi chắc chắn về được (nếu NACL cũng cho phép); instance chạy HTTP server thì phản hồi cho người gọi cũng tự được đi ra.
  - Có thể tham chiếu security group khác trong cùng region, kể cả với VPC peering hoặc cross-account.

**➕ Bổ sung**

| | Network ACL (NACL) | Security Group (SG) |
|---|---|---|
| Phạm vi | Subnet | Instance / ENI |
| Loại rule | Allow và Deny | Chỉ Allow |
| Trạng thái | Stateless | Stateful |
| Tham chiếu | Theo CIDR | Có thể tham chiếu SG khác |

NACL stateless nên nhớ mở **ephemeral port** (1024–65535) cho chiều trả về.

**Mẹo thi:** "Chặn một địa chỉ IP cụ thể" → NACL (SG không có deny). "Chỉ cho traffic từ SG của tầng web" → tham chiếu SG.

**Hiểu sâu hơn**
- NACL được đánh giá theo số thứ tự rule từ nhỏ đến lớn, rule khớp đầu tiên thắng, rule `*` cuối cùng là deny mặc định. Nên để các số cách nhau (100, 200...) để chèn sau này.
- NACL mặc định của VPC cho phép tất cả. NACL tạo mới thì từ chối tất cả cho đến khi bạn thêm rule.
- SG gom mọi rule allow lại, không có thứ tự.

**Ví dụ**
Chặn IP xấu `203.0.113.5` bằng NACL:
```
Rule 90  INBOUND  ALL  203.0.113.5/32  DENY
Rule 100 INBOUND  TCP 443 0.0.0.0/0    ALLOW
Rule 100 OUTBOUND TCP 1024-65535 0.0.0.0/0 ALLOW
```

**Tình huống thi**
Web server public chạy HTTPS. Một dải IP đang tấn công và cần chặn ngay cho cả subnet. Đáp án: NACL deny. SG không có rule deny nên không dùng được. WAF cũng được nếu có ALB/CloudFront, nhưng câu hỏi nhấn mạnh "mức subnet" thì NACL.

**Bẫy thường gặp**
- Quên mở ephemeral port ở chiều ra của NACL: request vào được nhưng phản hồi bị chặn.
- Rule NACL có số nhỏ hơn thắng. Đặt `ALLOW` số nhỏ trước `DENY` thì deny không có tác dụng.

---

### Slide 741 · VPC Basics (Flow Logs và Bastion Host)
![Slide 741](images/slide-0741.png)

**🎙️ Theo bài giảng**
- **VPC Flow Logs**:
  - Ghi traffic đi qua VPC. Có thể định nghĩa ở mức VPC, subnet hoặc ENI (card mạng ảo thường gắn vào EC2).
  - Hữu ích để hiểu vì sao traffic không đi như mong muốn, ví dụ bắt traffic bị từ chối và biết lỗi ở đâu.
  - Gửi được tới CloudWatch Logs hoặc S3. Có ích để thấy traffic tăng đột biến, có thể là dấu hiệu bị tấn công.
- **Bastion host**:
  - Là EC2 public trong public subnet, dùng để SSH hai chặng vào EC2 private.
  - AWS không có bastion được quản lý; bạn phải tự lo failover, phục hồi và bảo mật.
  - Cách mới tránh dùng bastion: **SSM Session Manager**. Điều khiển được instance có SSM agent mà không cần SSH, mô hình bảo mật tốt hơn.

**➕ Bổ sung**
Session Manager không cần mở port 22, có log và phân quyền bằng IAM.

**Mẹo thi:** "Shell vào instance private, không mở port 22, không quản lý bastion" → Session Manager.

**Hiểu sâu hơn**
- Flow Logs ghi metadata của traffic (không có nội dung). Log được xuất ra sau chu kỳ gom (thường 10 phút, tùy cấu hình), nên không thật sự thời gian thực.
- Session Manager dùng SSM Agent gọi ra HTTPS tới dịch vụ SSM, nên instance không cần port 22 mở và không cần IP public. Instance private cần NAT hoặc VPC endpoint cho `ssm`, `ssmmessages`, `ec2messages`.

**Ví dụ**
Bastion host cũ: `Laptop -> bastion (public, port 22) -> EC2 private`. Cách mới:
```
aws ssm start-session --target i-0abc123
```
Quyền kiểm soát bằng IAM policy, mọi phiên có thể ghi vào S3/CloudWatch Logs.

**Tình huống thi**
Công ty yêu cầu kiểm toán ai đã vào shell của server private, không mở port inbound. Đáp án: Session Manager với logging. Sai: bastion host (phải mở SSH, phải tự quản lý), EC2 Instance Connect (vẫn cần đường mạng tới port 22).

**Bẫy thường gặp**
- Instance thiếu IAM role `AmazonSSMManagedInstanceCore` thì không hiện trong Session Manager.
- Flow Logs không bắt traffic tới DNS của Amazon (`.2`), DHCP, metadata `169.254.169.254`.

---

### Slide 742 · VPC Basics (IPv6)
![Slide 742](images/slide-0742.png)

**🎙️ Theo bài giảng**
- Mọi địa chỉ IPv6 đều public. IPv6 ra đời vì IPv4 sắp cạn: IPv4 có khoảng 4,3 tỷ địa chỉ, IPv6 có 3,4×10^38.
- Ví dụ CIDR IPv6: `2600:1f18:80c:a900::/56`. Không cần biết chi tiết cách hoạt động, ý tương tự IPv4 (địa chỉ bên trái, mask bên phải).
- Địa chỉ trông "ngẫu nhiên"; không gian quá lớn nên kẻ tấn công không quét hết được. Nếu không ai đoán ra IP thì instance phần nào được bảo vệ.
- VPC hỗ trợ IPv6 theo kiểu **dual-stack**: không thể tắt IPv4, có cả IPv4 và IPv6. Tạo CIDR IPv6 cho VPC và subnet, dùng Internet Gateway (hỗ trợ IPv6).
- **Public subnet**: tạo instance có IPv6 (thuộc CIDR IPv6 của VPC) và thêm route `::/0` (tất cả IPv6, tương đương `0.0.0.0/0` của IPv4) tới IGW.
- **Private subnet**: instance không bị truy cập từ ngoài qua IPv6 nhưng có thể gọi ra. Tạo **Egress-Only Internet Gateway** trong VPC (chỉ hỗ trợ IPv6, giống NAT Gateway cho IPv6), rồi thêm route `::/0` của private subnet tới nó. Dùng khi cần gọi dịch vụ ngoài chỉ có IPv6.
- Vì là dual-stack nên có **NAT64 và DNS64**, giúp workload chỉ có IPv6 gọi được địa chỉ IPv4.

**➕ Bổ sung**

| Nhu cầu | Giải pháp |
|---|---|
| IPv4, private ra internet | NAT Gateway |
| IPv6, private ra internet, chặn chiều vào | Egress-Only IGW |
| IPv6-only gọi tới IPv4 | NAT64 + DNS64 |

Không gian địa chỉ lớn khó bị quét nhưng không thay thế được security group.

**Mẹo thi:** "Egress-Only" luôn đi với **IPv6**. NAT Gateway chỉ dùng cho IPv4.

**Hiểu sâu hơn**
- IPv6 trên AWS đều là public và routable, nên không có "private IPv6" như IPv4. Muốn instance chỉ đi ra, không cho vào, dùng Egress-Only IGW (stateful, chặn kết nối do bên ngoài khởi tạo).
- VPC được cấp khối IPv6 `/56`, mỗi subnet nhận `/64`.

**Ví dụ**
```
Private subnet route table:
  10.0.0.0/16  -> local
  2600:1f18:80c:a900::/56 -> local
  ::/0         -> eigw-0abc
```
Instance trong subnet này gọi ra API IPv6 được, nhưng từ internet không khởi tạo kết nối vào được.

**Tình huống thi**
Số lượng IPv4 không đủ cho hàng nghìn container, cần chi phí NAT thấp. Đáp án: chạy IPv6 + Egress-Only IGW (miễn phí, không tính phí xử lý như NAT Gateway). Sai: thêm NAT Gateway, vì NAT Gateway không xử lý IPv6.

**Bẫy thường gặp**
| Thành phần | IPv4 | IPv6 |
|---|---|---|
| Ra internet từ private | NAT Gateway | Egress-Only IGW |
| Route mặc định | `0.0.0.0/0` | `::/0` |
| Có private IP | Có | Không (đều public) |

---

## Bài 171 – VPC IPAM

### Slide 743 · VPC IP Address Manager (IPAM)
![Slide 743](images/slide-0743.png)

**🎙️ Theo bài giảng**
- IPAM giúp lập kế hoạch, theo dõi và giám sát không gian IP tập trung; là nguồn thông tin IP duy nhất, dùng được trên hàng trăm account và VPC.
- **Scope**: vùng chứa cấp cao nhất bao toàn bộ không gian IP. Có hai scope mặc định: public và private.
- **IP pool**: tập hợp các dải IP (CIDR), có thể chia thành pool con theo từng region.
- IPAM giám sát và cảnh báo khi phát hiện vấn đề tiềm ẩn như IP bị chồng lấn.
- Use case: quản lý IP nhiều account sao cho không overlap, kiểm tra việc dùng public IP, tìm IP không dùng, theo dõi việc cấp CIDR, thu hồi IP dư.

**➕ Bổ sung**
**Mẹo thi:** Đề nói "nhiều account, cần đảm bảo VPC không overlap CIDR" → IPAM (kết hợp AWS Organizations/RAM để chia sẻ pool).

**Hiểu sâu hơn**
- Khi có hàng trăm account, các team tự chọn CIDR thường gây overlap, rồi không peer/TGW được. IPAM giải quyết bằng cách cấp CIDR từ pool dùng chung và có rule bắt buộc (ví dụ VPC mới phải là `/20` từ pool prod).
- Tích hợp với AWS Organizations: delegated admin quản lý IPAM cho cả tổ chức. Chia sẻ pool sang account khác bằng RAM.

**Ví dụ**
```
IPAM (account network)
 `- Private scope
     `- Pool 10.0.0.0/8
         |- Pool us-east-1 10.0.0.0/16
         `- Pool eu-west-1 10.1.0.0/16
```
Team tạo VPC chọn "allocate from IPAM pool", AWS tự cấp CIDR không trùng.

**Tình huống thi**
Hơn 200 account, hay lỗi CIDR trùng khi peering, cần quản lý tập trung và cảnh báo. Đáp án: VPC IPAM với Organizations. Sai: spreadsheet thủ công, hoặc Config rule không cấp CIDR.

**Bẫy thường gặp**
- IPAM không tự sửa VPC đã trùng, nó chỉ phát hiện và cảnh báo (VPC "noncompliant").
- IPAM có hai scope mặc định (private, public), tạo thêm scope private khi cần tách môi trường.

---

### Slide 744 · VPC IPAM (sơ đồ pool)
![Slide 744](images/slide-0744.png)

**🎙️ Theo bài giảng**
- Trong một account có IPAM, bạn tạo scope, trong scope tạo pool cha, ví dụ `10.0.0.0/8` là dải private muốn dùng cho mọi account.
- Mỗi region có pool con với CIDR riêng, ví dụ region A là `10.0.0.0/16`. VPC nào rơi trong pool con thì hợp lệ; VPC nằm ngoài pool bị từ chối.
- Region B có pool con khác, không chồng lấn (ví dụ `10.1.0.0/16`), nên VPC ở B không bao giờ trùng với VPC ở A.
- Cách này mở rộng ra mọi region và hàng trăm account, tránh được rắc rối về sau.

**➕ Bổ sung**
Trong sơ đồ, VPC D dùng `172.31.0.0/24` nằm ngoài pool nên là VPC không tuân thủ. Về sau nối VPC bằng peering hoặc Transit Gateway sẽ không vướng lỗi overlap.

**Hiểu sâu hơn**
- Hệ thống phân cấp: IPAM -> scope -> pool cha -> pool con theo region/môi trường. Mỗi pool con có thể đặt rule: kích thước CIDR tối thiểu/tối đa, tag bắt buộc, locale (region).
- VPC "compliant" nếu CIDR nằm trong pool mà nó được cấp. VPC tạo ngoài IPAM bị đánh dấu không tuân thủ nhưng vẫn chạy.

**Ví dụ**
Pool dev `10.10.0.0/16` với rule `allocation default netmask /24`: team dev chỉ nhận các VPC `/24` (256 IP). Pool prod `10.20.0.0/16` cho VPC `/20`.

**Tình huống thi**
Muốn mọi VPC trong tổ chức chỉ được tạo từ dải `10.0.0.0/8` và không trùng nhau. Đáp án: pool IPAM + rule + SCP (hoặc AWS Config) ngăn tạo VPC với CIDR tự nhập. Chỉ IPAM thôi chưa chặn được người cố ý nhập tay CIDR.

**Bẫy thường gặp**
- Rule của pool chỉ áp dụng khi VPC được tạo bằng cách chọn pool; VPC tạo thủ công với CIDR tự nhập không bị chặn bởi IPAM.
- Pool con nên đặt theo region/môi trường để dễ đọc và dễ tổng hợp route.

---

## Bài 172 – VPC Peering

### Slide 745 · VPC Peering
![Slide 745](images/slide-0745.png)

**🎙️ Theo bài giảng**
- VPC peering nối hai VPC một cách private qua mạng nội bộ AWS, làm cho chúng hoạt động như cùng một mạng.
- Hai VPC (A và B) có CIDR không chồng lấn, tạo peering connection, rồi cập nhật route table. Khi đó instance hai bên nói chuyện private với nhau, hai chiều.
- CIDR không được overlap (sẽ nói rõ ở phần cấu hình không hợp lệ).
- **Không bắc cầu**: nếu A peer C và A peer B thì B vẫn không nói chuyện được với C. Muốn B–C thông thì phải tạo riêng một peering B–C, cho từng cặp cần liên lạc.
- Peering được cả trong cùng account lẫn với account AWS khác.
- Mỗi lần tạo peering phải cập nhật route table ở subnet của từng VPC để instance biết đường đi qua peering.

**➕ Bổ sung**
n VPC cần full mesh thì cần n(n−1)/2 peering. 10 VPC cần 45 kết nối. Vì vậy khi số VPC lớn người ta chuyển sang Transit Gateway.

**Hiểu sâu hơn**
- Peering có hai bước: bên yêu cầu (requester) tạo, bên nhận (accepter) chấp nhận. Sau đó phải tự thêm route ở **cả hai** phía, và mở SG/NACL.
- Không dùng gateway hay phần cứng riêng, nên không có điểm lỗi đơn và không giới hạn băng thông.

**Ví dụ**
VPC-A `10.0.0.0/16`, VPC-B `10.1.0.0/16`:
```
aws ec2 create-vpc-peering-connection --vpc-id vpc-A --peer-vpc-id vpc-B
aws ec2 accept-vpc-peering-connection --vpc-peering-connection-id pcx-123
# Route A: 10.1.0.0/16 -> pcx-123
# Route B: 10.0.0.0/16 -> pcx-123
```

**Tình huống thi**
Hai team ở hai account khác nhau cần kết nối private 2 VPC, CIDR khác nhau, chi phí thấp, chỉ 2 VPC. Đáp án: VPC peering. Sai: Transit Gateway (dư và tốn phí), Site-to-Site VPN (qua internet).

**Bẫy thường gặp**
- Quên thêm route ở một phía là lỗi hay gặp: gói đi được nhưng không về.
- Peering không bắc cầu, không dùng được khi CIDR trùng.

---

### Slide 746 · VPC Peering – Good to know
![Slide 746](images/slide-0746.png)

**🎙️ Theo bài giảng**
- Peering dùng được giữa các region (inter-region) và giữa các account.
- Khi đã peer, bạn tham chiếu được security group của VPC đã peer, kể cả cross-account. Ví dụ rule "cho phép port 80 từ SG của một VPC khác" (trong account mình hoặc account khác). Cách này giúp quản lý bảo mật dễ hơn.

**➕ Bổ sung**
Với peering cùng region, tham chiếu SG được cả cross-account; peering inter-region thì không tham chiếu SG được, phải dùng CIDR. Traffic inter-region peering đi qua backbone AWS, không qua internet công cộng.

**Hiểu sâu hơn**
- Peering inter-region chạy qua backbone AWS, được mã hóa, không qua internet công cộng. Tham chiếu SG xuyên region thì không hỗ trợ, phải dùng CIDR.
- Tham chiếu SG giúp rule "chỉ cho SG của app tầng 2" tự cập nhật khi instance thay đổi IP.

**Ví dụ**
Rule inbound SG của database ở account B:
```
Type: MySQL/Aurora (3306)
Source: 111122223333/sg-0abc123   # account-id/sg-id của VPC peer
```

**Tình huống thi**
Hai VPC cùng region, khác account, đã peering. Muốn DB chỉ nhận từ app SG mà không liệt kê IP. Đáp án: tham chiếu SG của VPC peer trong rule. Sai: dùng CIDR cả dải VPC (rộng quá, mất tính least privilege).

**Bẫy thường gặp**
- Chi phí: peering cùng AZ miễn phí, khác AZ hoặc khác region tính phí truyền dữ liệu.
- DNS: muốn phân giải private DNS giữa hai VPC peer phải bật DNS resolution trong cấu hình peering.

---

### Slide 747 · VPC Peering – Longest Prefix Match
![Slide 747](images/slide-0747.png)

**🎙️ Theo bài giảng**
- VPC dùng **longest prefix match** để chọn route cụ thể nhất.
- Ví dụ: VPC A peer với cả VPC B và C. B và C được cấu hình y hệt nhau, cùng CIDR và cùng CIDR subnet. B và C không thể peer với nhau vì overlap, nhưng cả hai đều không overlap với A nên A tạo được hai peering.
- Yêu cầu: traffic tới đúng một instance trong B là `10.0.0.77/32` (một IP duy nhất) thì đi qua B, còn mọi traffic khác đi qua C.
- Route table của VPC A: dải `172...` là local; `10.0.0.77/32` → peering với B; `10.0.0.0/16` → peering với C.
- Route `/32` là prefix dài nhất nên được ưu tiên khi khớp. Tổng quát: route cụ thể hơn luôn thắng route rộng hơn. Nghe hiển nhiên nhưng cần nêu rõ.

**➕ Bổ sung**
Use case: một VPC peer với hai VPC khác có dải con trùng một phần. Dùng route `/32` hoặc `/24` để chỉ định đúng peering đích cho từng IP/dải.

**Hiểu sâu hơn**
- Khi nhiều route khớp một IP đích, AWS luôn chọn route có prefix dài nhất. Với peering, bạn có thể nối hai VPC có CIDR trùng vào cùng một VPC thứ ba, rồi "chọn" bằng route cụ thể.
- Route tĩnh cụ thể thắng route propagate cùng prefix.

**Ví dụ**
Route table VPC-A:
```
172.16.0.0/16  -> local
10.0.0.77/32   -> pcx-B
10.0.0.0/16    -> pcx-C
```
Gói tới `10.0.0.77` -> B. Gói tới `10.0.0.50` -> C.

**Tình huống thi**
VPC-A có route `10.0.0.0/16 -> pcx-C` và `10.0.0.0/24 -> pcx-B`. Gói tới `10.0.0.9` đi đâu? Đáp án: B, vì `/24` dài hơn `/16`. Gói tới `10.0.1.9` đi C. Phân biệt với "route nào tạo trước" hoặc "route rộng hơn" là sai.

**Bẫy thường gặp**
- Longest prefix match áp dụng cho mọi target (IGW, TGW, VGW), không riêng peering.
- Thứ tự route trong bảng không có ý nghĩa.

---

### Slide 748 · VPC Peering – Invalid Configurations
![Slide 748](images/slide-0748.png)

**🎙️ Theo bài giảng**
- **Overlapping CIDR IPv4**: hai VPC có chung một CIDR thì không peer được. Chỉ cần một CIDR trùng trong số nhiều CIDR của VPC là đủ (ví dụ `10.2.0.0` và `10.3.0.0` không trùng nhưng có CIDR khác trùng thì vẫn không peer). Với IPv6 cũng vậy; nếu đã overlap IPv4 thì dù IPv6 khác nhau vẫn không peer được.
- **Không có transitive peering**: B peer A, A peer C thì B và C không thông; phải peer riêng với nhau.
- **Không có edge-to-edge routing**:
  - Ví dụ: B peer A, A nối về mạng công ty bằng Direct Connect hoặc VPN. B truy cập được A nhưng không đi qua A để tới mạng công ty.
  - Tương tự, nếu A có internet gateway thì B không dùng được nó để ra internet.
  - Áp dụng cho: Site-to-Site VPN, Direct Connect, internet gateway, NAT gateway, Gateway VPC endpoint (S3 và DynamoDB). Phải nhớ danh sách này.

**➕ Bổ sung**
**Mẹo thi:** "VPC B peer với VPC A, A có VPN về on-premises; B có đi qua A về on-premises được không?" → Không. Dùng Transit Gateway.

**Hiểu sâu hơn**
Ba giới hạn quan trọng: (1) CIDR không được overlap, (2) không bắc cầu, (3) không edge-to-edge. Lý do: peering là kết nối giữa hai VPC chứ không phải router, nên AWS không chuyển tiếp gói từ VPC thứ ba hay từ các gateway của VPC bên kia.

**Ví dụ**
```
On-prem --VPN--> VPC-A <--peering--> VPC-B
```
EC2 trong B ping IP on-premises: **không thông**. Giải pháp: gắn VPC-A, VPC-B và VPN vào cùng Transit Gateway.

**Tình huống thi**
VPC-B peer VPC-A, VPC-A có Direct Connect về data center. Yêu cầu B truy cập data center. Đáp án: dùng Transit Gateway (hoặc tạo DX/VPN riêng cho B). Sai: thêm route trong B trỏ qua peering, vì không edge-to-edge.

**Bẫy thường gặp**
| Thứ không đi qua được peering | Lý do |
|---|---|
| VPN / Direct Connect của VPC kia | Edge-to-edge |
| IGW / NAT Gateway của VPC kia | Edge-to-edge |
| Gateway Endpoint (S3, DynamoDB) | Edge-to-edge |
| VPC thứ ba peer với VPC kia | Không bắc cầu |

---

### Slide 749 · VPC Peering – Invalid Configuration (edge to edge)
![Slide 749](images/slide-0749.png)

**🎙️ Theo bài giảng**
- Tình huống: có người đề xuất một central VPC chứa NAT gateway nối vào internet gateway, rồi nhiều VPC khác kết nối ra internet qua central VPC này. Nghe có vẻ hay.
- Thực tế: đây là cấu hình **không hợp lệ**. Private subnet của VPC peer không đi tới internet gateway được vì VPC peering không hỗ trợ edge-to-edge routing cho thiết bị NAT.
- Dù có bao nhiêu VPC peer vào central VPC thì vẫn không dùng được NAT gateway để ra internet theo kiểu tập trung. Phải nhớ cho kỳ thi.
- Cách giải quyết sẽ được trình bày ở bài sau.

**➕ Bổ sung**
Muốn dùng chung một lối ra internet cho nhiều VPC, dùng Transit Gateway (mẫu egress VPC), hoặc mỗi VPC tự có NAT Gateway.

**Hiểu sâu hơn**
Ý tưởng "NAT dùng chung" rất hấp dẫn vì tiết kiệm NAT Gateway, nhưng với peering nó không hoạt động. Thay vào đó dùng Transit Gateway: các VPC app gửi `0.0.0.0/0` tới TGW, TGW chuyển vào egress VPC chứa NAT Gateway.

**Ví dụ**
```
App VPC (0.0.0.0/0 -> tgw) -> TGW -> Egress VPC (NAT GW) -> IGW -> Internet
```
Route table của TGW: `0.0.0.0/0 -> attachment egress VPC`. Route trong egress VPC: về dải app qua `tgw`.

**Tình huống thi**
Công ty có 20 VPC, muốn một điểm ra internet duy nhất để kiểm soát và giảm chi phí NAT. Đáp án: Transit Gateway + egress VPC. Sai: peering 20 VPC với VPC trung tâm (không đi ra internet được), hay một NAT Gateway trong mỗi VPC (không tập trung, tốn kém).

**Bẫy thường gặp**
- Quên route trả về trong egress VPC (về CIDR app qua TGW) làm gói đi được nhưng không về.
- Với egress qua TGW, bật **appliance mode** nếu có firewall trong luồng để traffic hai chiều đi cùng AZ.

---

## Bài 173 – VPC - Transit Gateway

### Slide 750 · Network topologies can become complicated
![Slide 750](images/slide-0750.png)

**🎙️ Theo bài giảng**
- Topology mạng trên AWS dễ thành phức tạp: nhiều VPC cần peer với nhau, thêm VPN, Direct Connect, rồi Direct Connect Gateway để nối nhiều VPC.
- AWS tạo ra **Transit Gateway** để giải quyết, cho phép peering bắc cầu giữa hàng nghìn VPC, data center on-premises, site-to-site VPN, Direct Connect theo mô hình hub-and-spoke (hình sao).

---

### Slide 751 · Transit Gateway
![Slide 751](images/slide-0751.png)

**🎙️ Theo bài giảng**
- Transit Gateway ở giữa, nối nhiều VPC. Không cần peer các VPC với nhau; chúng thông nhau bắc cầu qua TGW, nên tất cả VPC nói chuyện được với nhau.
- Có thể nối Direct Connect Gateway vào TGW để Direct Connect vào được nhiều VPC. Hoặc dùng site-to-site VPN: gắn customer gateway và VPN connection vào TGW, cũng cho truy cập mọi VPC.
- Là tài nguyên theo region, hoạt động cross-region. Chia sẻ cross-account bằng **Resource Access Manager (RAM)**. Có thể peer các TGW giữa các region.
- Kiểm soát ai nói chuyện với ai bằng **route table của TGW**: giới hạn VPC nào, kết nối nào truy cập nhau, nên có toàn quyền điều khiển routing và bảo mật.
- Làm việc với Direct Connect Gateway và VPN connection.
- Là **dịch vụ duy nhất trên AWS hỗ trợ IP multicast**. Thấy IP multicast ở đề thi thì chọn Transit Gateway.

**➕ Bổ sung**

| | VPC Peering | Transit Gateway |
|---|---|---|
| Mô hình | Điểm-điểm, không bắc cầu | Hub-and-spoke, bắc cầu |
| Quy mô | Vài VPC | Hàng nghìn VPC + on-premises |
| Kiểm soát route | Route table của VPC | Route table của TGW |
| Phí | Không tính phí xử lý dữ liệu | Theo giờ attachment + theo GB |
| Multicast | Không | Có |

**Mẹo thi:** Từ khóa "transitive", "hàng trăm VPC", "multicast", "hub-and-spoke" → Transit Gateway.

**Hiểu sâu hơn**
- TGW là router ảo cấp region. Mỗi thứ nối vào gọi là **attachment** (VPC, VPN, Direct Connect Gateway, TGW peering).
- Mỗi attachment được **associate** với đúng một TGW route table (bảng dùng để tra gói từ attachment đó đi đâu). **Propagation** là cách attachment tự đẩy CIDR của nó vào một hay nhiều route table.
- Với VPC attachment, bạn chọn một subnet mỗi AZ. TGW tạo ENI trong subnet đó. Chỉ AZ có subnet attach mới nhận traffic.

**Ví dụ**
```
VPC-A 10.1.0.0/16 --\
VPC-B 10.2.0.0/16 ---+-- TGW -- VPN -- Data center 192.168.0.0/16
VPC-C 10.3.0.0/16 --/
Route mỗi VPC: 10.0.0.0/8 -> tgw-xxxx
```

**Tình huống thi**
Công ty có 50 VPC ở 10 account, cần mọi VPC nói chuyện với nhau và với on-premises, ít công sức quản trị. Đáp án: Transit Gateway + RAM. Sai: full-mesh peering (1225 kết nối), hoặc mỗi VPC một VPN.

**Bẫy thường gặp**
- Nối VPC vào TGW chưa đủ: phải thêm route trong route table của VPC trỏ về TGW.
- Một attachment chỉ associate một route table, nhưng có thể propagate vào nhiều bảng.

---

### Slide 752 · Transit Gateway: Site-to-Site VPN ECMP
![Slide 752](images/slide-0752.png)

**🎙️ Theo bài giảng**
- Một use case khác của TGW: tăng băng thông của Site-to-Site VPN bằng **ECMP** (Equal-cost multi-path routing). Bài thi có thể hỏi dù hơi kỹ thuật.
- ECMP là chiến lược định tuyến cho phép chuyển một gói tin qua nhiều đường tốt nhất song song. Use case: tạo nhiều kết nối Site-to-Site VPN để tăng băng thông về AWS.
- Ví dụ: TGW có 4 VPC gắn vào, và data center nối vào TGW bằng site-to-site VPN. Mỗi VPN connection có 2 tunnel. Nối thẳng vào VPC thì hai tunnel nằm trong một kết nối; còn với TGW thì cả hai tunnel dùng được cùng lúc.
- Thêm VPN attachment thứ hai vào TGW thì có 4 tunnel, tăng throughput. Điều này không làm được nếu nối data center thẳng vào VPC.

**➕ Bổ sung**
Use case: đường VPN về data center cần hơn băng thông của một VPN. Thêm VPN thứ hai, thứ ba vào TGW thay vì mua Direct Connect ngay.

**Hiểu sâu hơn**
- VPN vào VGW: hai tunnel chỉ chạy active/passive (một tunnel mang traffic, tunnel kia dự phòng), tối đa khoảng 1,25 Gbps mỗi tunnel.
- VPN vào TGW: bật ECMP, traffic chia đều qua các tunnel của nhiều VPN. Yêu cầu dùng **BGP** (dynamic routing) và các VPN phải quảng bá cùng prefix.

**Ví dụ**
```
aws ec2 create-transit-gateway \
  --options VpnEcmpSupport=enable
```
Sau đó tạo VPN connection thứ hai, thứ ba gắn vào TGW. Router on-premises quảng bá cùng `192.168.0.0/16` qua cả hai, TGW chia tải.

**Tình huống thi**
Đường VPN hiện tại bị nghẽn ở 1,25 Gbps, chưa muốn mua Direct Connect, cần tăng băng thông nhanh. Đáp án: chuyển sang TGW, tạo thêm VPN connection và bật ECMP. Sai: thêm VPN thứ hai vào cùng VGW (VGW không ECMP).

**Bẫy thường gặp**
- ECMP không hoạt động với VPN dùng route tĩnh.
- Một luồng (flow) vẫn chỉ đi trên một tunnel, nên một kết nối TCP đơn không vượt giới hạn của tunnel đó.

---

### Slide 753 · Transit Gateway: throughput with ECMP
![Slide 753](images/slide-0753.png)

**🎙️ Theo bài giảng**
- VPN tới **virtual private gateway**: một kết nối (2 tunnel) vào một VPC, throughput tối đa **1,25 Gbps**.
- VPN tới **Transit Gateway**: một VPN vào được nhiều VPC; một kết nối cho **2,5 Gbps** nhờ ECMP (dùng cả 2 tunnel). Thêm VPN thứ hai: 5,0 Gbps; thứ ba: 7,5 Gbps.
- Đây là câu hỏi thi cần biết.
- Đổi lại phải trả phí cho mỗi GB dữ liệu đi qua TGW, nên có chi phí cho việc tối ưu hiệu năng này.

**➕ Bổ sung**

| English | Tiếng Việt |
|---|---|
| ECMP | Định tuyến nhiều đường cùng chi phí |
| VPN attachment | Kết nối VPN gắn vào TGW |

**Mẹo thi:** "Tăng băng thông VPN vượt 1,25 Gbps" → VPN vào TGW + ECMP. VGW không hỗ trợ ECMP.

**Hiểu sâu hơn**
Công thức nhớ nhanh: mỗi tunnel IPsec tối đa khoảng 1,25 Gbps. TGW dùng ECMP trải traffic lên cả 2 tunnel của mỗi VPN, nên 1 VPN = 2,5 Gbps; N VPN = N x 2,5 Gbps (về lý thuyết).

**Ví dụ**
| Thiết kế | Throughput tối đa |
|---|---|
| 1 VPN vào VGW | 1,25 Gbps |
| 1 VPN vào TGW (ECMP) | 2,5 Gbps |
| 2 VPN vào TGW | 5 Gbps |
| 4 VPN vào TGW | 10 Gbps |

**Tình huống thi**
Cần 5 Gbps từ data center tới AWS qua VPN, không dùng Direct Connect. Đáp án: ít nhất 2 VPN connection gắn vào TGW với ECMP bật. Sai: một VPN vào VGW (1,25 Gbps), hay Client VPN (dành cho người dùng).

**Bẫy thường gặp**
- Nhớ đổi lại: TGW tính phí theo GB dữ liệu xử lý, nên hiệu năng cao thì chi phí cũng cao. Nếu cần băng thông ổn định lâu dài, so sánh với Direct Connect.
- Số liệu Gbps dựa trên tài liệu AWS; đề thi thường chỉ hỏi "VGW 1,25 vs TGW ECMP".

---

### Slide 754 · Transit Gateway – Share Direct Connect between multiple accounts
![Slide 754](images/slide-0754.png)

**🎙️ Theo bài giảng**
- Dùng TGW để chia sẻ một kết nối Direct Connect cho nhiều account.
- Cách làm: tạo Direct Connect giữa data center và Direct Connect location, nối vào Direct Connect gateway, rồi nối gateway này vào Transit Gateway. TGW được gắn với các VPC ở hai account khác nhau.
- Kết quả: một kết nối Direct Connect dùng chung cho nhiều account và VPC. Các kiến trúc kiểu này có thể xuất hiện trong đề thi, nên cần hiểu cách chạy.

**➕ Bổ sung**
Trong sơ đồ, đường vào là **Transit VIF**. Dùng AWS RAM chia sẻ TGW cho các account khác để VPC của họ gắn vào.

**Hiểu sâu hơn**
- Direct Connect Gateway (DXGW) là tài nguyên toàn cầu. Muốn dùng nhiều VPC qua TGW thì tạo **Transit VIF** từ DX tới DXGW, rồi **associate** DXGW với TGW. TGW chia sẻ cho account khác qua RAM.
- Một connection DX có thể phục vụ nhiều account, bạn không phải mua DX mới cho từng account.

**Ví dụ**
```
Data center -- DX -- Transit VIF -- DXGW -- TGW -- VPC (account 1)
                                                `- VPC (account 2)
```
Khai báo allowed prefixes khi associate DXGW với TGW để quảng bá những CIDR nào về on-premises.

**Tình huống thi**
Công ty có 30 account, muốn dùng chung một đường Direct Connect để vào mọi VPC và kiểm soát tập trung route. Đáp án: DX + Transit VIF + DXGW + TGW + RAM. Sai: private VIF cho từng VPC (mỗi DX connection có giới hạn số VIF), hay VPN riêng cho từng account.

**Bẫy thường gặp**
- Transit VIF chỉ kết nối tới DXGW, từ đó mới tới TGW. Không nối Transit VIF thẳng vào VPC.
- Private VIF nối VGW; Transit VIF nối TGW. Không trộn lẫn.

---

## Bài 174 – Transit Gateway

### Slide 755 · Network topologies can become complicated
![Slide 755](images/slide-0755.png)

**🎙️ Theo bài giảng**
- Topology gồm VPC, customer gateway, VPN, Direct Connect... rất phức tạp: mỗi khi cần thêm thứ nói chuyện với nhau lại phải tạo thêm VPN hoặc peering.
- Khi số account lớn lên, cần cách quản lý topology tốt hơn. Transit VPC là một giải pháp trước đây; Transit Gateway là giải pháp hiện đại hơn của AWS.

---

### Slide 756 · Transit Gateway
![Slide 756](images/slide-0756.png)

**🎙️ Theo bài giảng**
- Lý do ra đời: peering bắc cầu giữa hàng nghìn VPC và data center on-premises theo mô hình hub-and-spoke (hình sao). TGW nối được nhiều VPC, Direct Connect gateway, và on-premises qua VPN connection và customer gateway.
- Giống ý tưởng transit VPC trước đây, mọi traffic đi qua TGW và bạn kiểm soát cách nó được chuyển tới các điểm cuối.
- TGW là tài nguyên theo region, nhưng có thể peer nhiều TGW giữa các region.
- Chia sẻ TGW cho nhiều account bằng **RAM**; đây là một use case chính của RAM đi cùng TGW.
- Route table định nghĩa ngay ở mức TGW để giới hạn VPC nào nói chuyện với VPC nào.
- Hoạt động với Direct Connect gateway và VPN connection.
- Hỗ trợ **IP multicast**, theo hiểu biết của thầy là dịch vụ duy nhất làm được. Nếu ứng dụng dựa vào IP multicast thì phải dùng TGW.
- Instance trong một VPC truy cập được **NAT gateway, NLB, PrivateLink và EFS** nằm ở VPC khác cùng gắn vào TGW. Ở đây có edge-to-edge routing và tính bắc cầu, đó chính là mục đích của TGW.

**➕ Bổ sung**
Khác với VPC peering, nơi không dùng được NAT Gateway của VPC khác.

**Hiểu sâu hơn**
- Điểm mạnh của TGW so với peering là bắc cầu và kiểm soát route tập trung. TGW cũng hỗ trợ **multicast**, **ECMP** và attachment kiểu **Connect** (SD-WAN, GRE).
- Chia sẻ qua RAM: account khác có thể attach VPC vào TGW của bạn mà không cần account của bạn tạo gì thêm.

**Ví dụ**
Một team ứng dụng cần phát video thời gian thực cho nhiều EC2 bằng multicast. Chỉ TGW hỗ trợ multicast trong VPC. Tạo TGW với `MulticastSupport=enable`, tạo multicast domain, gắn subnet.

**Tình huống thi**
Ứng dụng tài chính dùng IP multicast để phân phát giá tới hàng chục EC2, muốn chạy trên AWS. Đáp án: Transit Gateway multicast domain. Sai: NLB, SNS, VPC peering (không hỗ trợ multicast).

**Bẫy thường gặp**
| Cần | Chọn |
|---|---|
| Bắc cầu nhiều VPC + on-premises | Transit Gateway |
| Multicast | Transit Gateway |
| Chỉ 2 VPC, rẻ nhất | VPC peering |
| Chia sẻ 1 service | PrivateLink |

---

### Slide 757 · Transit Gateway – Central NAT Gateway
![Slide 757](images/slide-0757.png)

**🎙️ Theo bài giảng**
- Đây là kiến trúc quan trọng cần hiểu thật kỹ; thầy khuyên đọc blog ở link trên slide.
- Bên trái là **egress VPC** chứa các NAT gateway ở hai AZ để nhận toàn bộ traffic internet từ các VPC khác. Hai NAT gateway này sẵn sàng cao. Có hai ENI cho phép nối với TGW.
- TGW nối hai VPC: app1-VPC và app2-VPC. Chỉnh route table để traffic từ app VPC đi qua egress VPC tới internet gateway và ra internet. Trước đó thầy từng trình bày ý này nhưng bằng peering thì không được vì thiếu edge-to-edge routing.
- Lợi ích: kiểm soát nhiều hơn cách traffic internet được phân phối; tập trung tài nguyên, không cần một NAT gateway và một internet gateway cho mỗi VPC; các VPC khác giữ private và buộc phải ra internet qua TGW và egress VPC.
- Route table: ở app VPC, `0.0.0.0/0` trỏ tới TGW; ở TGW, route `0.0.0.0/0` trỏ tới các ENI của egress VPC rồi tới NAT gateway.
- Trong sơ đồ, hai app VPC không nói chuyện được với nhau vì route table của TGW chưa cho phép; hoàn toàn có thể cho phép nếu muốn. Có TGW không có nghĩa mọi thứ tự peer với nhau; phải định nghĩa route table.

**➕ Bổ sung**
Gom NAT Gateway vào một chỗ nên giảm chi phí NAT và dễ kiểm tra (inspection) traffic ra internet. Mẫu này rất hay gặp trong kiến trúc multi-account.

**Hiểu sâu hơn**
Luồng gói đi ra internet: app VPC -> TGW -> egress VPC -> NAT Gateway -> IGW. Trong egress VPC có hai loại subnet: subnet gắn TGW (private) và public subnet chứa NAT. Cần route:
- App VPC: `0.0.0.0/0 -> tgw`.
- TGW route table (gắn với app attachment): `0.0.0.0/0 -> egress attachment`.
- Subnet TGW trong egress VPC: `0.0.0.0/0 -> nat-gw`.
- Public subnet: `0.0.0.0/0 -> igw` và `10.0.0.0/8 -> tgw` (route trả về).

**Ví dụ**
Lợi ích về tiền: 10 VPC, mỗi VPC 2 NAT Gateway = 20 NAT. Dùng egress VPC chỉ cần 2 NAT, bù lại trả phí xử lý dữ liệu của TGW (theo GB). Phù hợp khi traffic egress không quá lớn.

**Tình huống thi**
Cần mọi traffic ra internet từ 15 VPC đi qua điểm duy nhất để lọc và log, HA hai AZ. Đáp án: egress VPC với NAT Gateway ở 2 AZ + TGW. Sai: peering (không edge-to-edge) hoặc từng VPC tự có NAT.

**Bẫy thường gặp**
- Quên route trả về trong public subnet của egress VPC: request ra được nhưng phản hồi không về.
- Muốn app VPC cô lập nhau mà vẫn chia sẻ egress: dùng hai TGW route table (một cho app, một cho egress).

---

### Slide 758 · Transit Gateway – Sharing through RAM
![Slide 758](images/slide-0758.png)

**🎙️ Theo bài giảng**
- Chia sẻ TGW cho account khác hoặc trong AWS Organization bằng RAM.
- Ví dụ: account A đã dựng TGW. Bước 1: A **share** TGW. Bước 2: account B **accept** lời mời. Bước 3: B dùng TGW, ví dụ tạo thêm attachment cho VPC thuộc account B. Cách này giúp kiến trúc mạng đơn giản hơn.
- Nhờ RAM, VPC của nhiều account cùng nối vào một TGW.

**➕ Bổ sung**
Bước accept không cần nếu cùng AWS Organization và đã bật sharing.

**Hiểu sâu hơn**
- RAM cho phép chia sẻ tài nguyên mà không copy. Với TGW, chủ sở hữu share TGW cho account hoặc OU. Các account nhận tự tạo VPC attachment của mình.
- Cùng AWS Organizations và đã bật "Enable sharing with AWS Organizations" thì không cần accept thủ công.
- Chủ TGW có thể bật hoặc tắt **Auto accept shared attachments**. Nếu tắt, phải accept từng attachment do account khác tạo.

**Ví dụ**
```
aws ram create-resource-share --name tgw-share \
  --resource-arns arn:aws:ec2:us-east-1:111111111111:transit-gateway/tgw-0abc \
  --principals arn:aws:organizations::111111111111:organization/o-xxxx
```

**Tình huống thi**
Account network quản lý TGW, 20 account ứng dụng cần attach VPC. Đáp án: RAM share TGW cho Organization. Sai: tạo TGW trong từng account rồi peer (phức tạp và đắt).

**Bẫy thường gặp**
- Account nhận chỉ thấy TGW trong region được share. TGW là tài nguyên theo region, không chia sẻ xuyên region (dùng TGW peering).
- Share TGW không đồng nghĩa share route table: owner vẫn kiểm soát routing.

---

### Slide 759 · Transit Gateway – Use Different Route Tables to Prevent VPC from Communicating
![Slide 759](images/slide-0759.png)

**🎙️ Theo bài giảng**
- Không muốn account prod và staging, hay dev và pre-prod, nói chuyện với nhau. Mặc định mọi thứ nối được với nhau, nhưng có thể tạo route table riêng và gắn vào TGW để chỉ định attachment nào route tới nhau.
- Ví dụ: **Prod route table** liệt kê CIDR và next hop (TGW attachment). Gắn với VPC-A (prod) và VPC-B (pre-prod) thì A và B nói chuyện được với nhau; C và D bị cô lập vì không có trong bảng này.
- **Staging route table** với attachment đúng thì staging và dev nói chuyện được với nhau nhưng không với prod.

**➕ Bổ sung**
Sơ đồ có 5 account (Prod, Pre-Prod, Staging, Dev, Network Service). Route table của TGW dùng association + propagation.

**Mẹo thi:** Tách môi trường bằng nhiều TGW route table, không cần nhiều TGW.

**Hiểu sâu hơn**
- Mặc định TGW có một route table, mọi attachment associate và propagate vào đó, nên mọi VPC thấy nhau. Để cô lập, tạo nhiều route table và quyết định: attachment nào **associate** vào bảng nào (bảng dùng khi gói đi **ra** từ attachment), và attachment nào **propagate** vào bảng nào (ai thấy CIDR của nó).

**Ví dụ**
| Route table | Associate | Thấy CIDR của |
|---|---|---|
| Prod-RT | VPC-Prod | VPC-Prod, VPC-Shared |
| Dev-RT | VPC-Dev | VPC-Dev, VPC-Shared |
| Shared-RT | VPC-Shared | Prod và Dev |
Prod không có CIDR của Dev trong bảng nên không tới được Dev. Cả hai vẫn tới được Shared (dịch vụ chung như DNS, AD).

**Tình huống thi**
Prod và Dev dùng chung một TGW, yêu cầu cấm Dev truy cập Prod nhưng cả hai dùng chung shared-services VPC. Đáp án: nhiều TGW route table với association/propagation chọn lọc. Sai: hai TGW riêng, hay NACL cho từng subnet (khó quản lý).

**Bẫy thường gặp**
- Nhầm association (bảng nào dùng cho attachment) với propagation (ai quảng bá route vào bảng).
- Route tĩnh blackhole có thể dùng để chặn rõ ràng một CIDR.

---

### Slide 760 · Transit Gateway to Direct Connect Gateway
![Slide 760](images/slide-0760.png)

**🎙️ Theo bài giảng**
- Có data center, một Direct Connect location và Direct Connect gateway thì có thể nối nhiều region.
- Ví dụ: một TGW ở us-east-1 và một TGW ở us-west-2; Direct Connect gateway nối được vào cả hai TGW, nên có kết nối trực tiếp vào nhiều region.
- Nếu VPC ở us-east-1 cần nói chuyện với VPC ở us-west-2, tạo **inter-region TGW peering** để hai TGW peer với nhau; kết nối đi thẳng và ở lại trong AWS.

**➕ Bổ sung**
**Hiểu sâu hơn**
- DXGW là tài nguyên toàn cầu nên một DX có thể tiếp cận TGW ở nhiều region. TGW ở mỗi region lại nối VPC của region đó.
- Các TGW ở hai region nối nhau bằng **TGW peering attachment**, traffic đi backbone AWS và được mã hóa.

**Ví dụ**
```
DC -- DX -- DXGW -- TGW us-east-1 -- VPC
                \-- TGW us-west-2 -- VPC
TGW us-east-1 <== peering ==> TGW us-west-2
```
Route peering là static: ở mỗi TGW thêm `10.2.0.0/16 -> peering-attachment`.

**Tình huống thi**
Data center cần truy cập VPC ở hai region qua Direct Connect, và hai region cũng phải nói chuyện nhau. Đáp án: DX + DXGW + TGW mỗi region + TGW peering. Sai: tạo DX riêng cho từng region (tốn), VPC peering cross-region (không bắc cầu, không phục vụ on-premises).

**Bẫy thường gặp**
- DXGW không route giữa các VPC với nhau; muốn VPC-VPC phải dùng TGW (hoặc peering).
- Peering TGW không tự propagate route, phải khai báo static.

---

### Slide 761 · Transit Gateway – Inter & Intra Region Peering
![Slide 761](images/slide-0761.png)

**🎙️ Theo bài giảng**
- Trong một region có TGW, gắn Site-to-Site VPN, VPC... Có thể tạo TGW thứ hai (hoặc TGW của bên thứ ba) với topology riêng, và dựng **intra-region peering mesh** giữa chúng.
- Làm tương tự ở region khác. Muốn nối các region, tạo thêm một **hub TGW** và nối các hub bằng **inter-region peering mesh**; hub nối với TGW trong region bằng intra-region peering. Mở rộng được sang region thứ ba.
- Bị tính phí theo giờ cho mỗi peering attachment, **không có phí xử lý dữ liệu**. Nếu dữ liệu đi cross-region qua attachment thì tính phí chuẩn (ví dụ từ region A sang B).
- Khi tạo các peering này phải chỉ rõ **Transit Gateway ID**.

**➕ Bổ sung**
Peering TGW dùng route tĩnh (static); route không tự lan truyền (propagate) qua peering.

**Hiểu sâu hơn**
- Slide nói về hai kiểu: **inter-region peering** (TGW ở hai region khác nhau) và **intra-region peering** (hai TGW cùng region, ví dụ cho tách quản trị hoặc kết nối với TGW của đối tác).
- Peering luôn dùng route tĩnh. Phải khai báo ở cả hai phía.
- Không có phí xử lý dữ liệu trên peering attachment, nhưng có phí theo giờ và phí truyền dữ liệu giữa region.

**Ví dụ**
```
aws ec2 create-transit-gateway-peering-attachment \
  --transit-gateway-id tgw-aaa \
  --peer-transit-gateway-id tgw-bbb \
  --peer-account-id 222222222222 --peer-region eu-west-1
```
Sau khi accept, thêm route `10.50.0.0/16 -> tgw-attach-peer` vào route table.

**Tình huống thi**
Công ty có VPC ở us-east-1, eu-west-1, ap-southeast-1, cần mọi VPC thông nhau riêng tư, ít vận hành. Đáp án: TGW mỗi region + peering giữa các TGW (route tĩnh). Sai: peering VPC từng cặp, hay VPN giữa các region.

**Bẫy thường gặp**
- Route tĩnh bắt buộc, không có BGP giữa hai TGW.
- Gói tin tới TGW qua peering chỉ được route theo route table đã associate với peering attachment, nên phải khai báo đủ route hai chiều.

---

### Slide 762 · Transit Gateway – Pricing & Cost Optimization
![Slide 762](images/slide-0762.png)

**🎙️ Theo bài giảng**
- TGW tính phí cho mỗi GB dữ liệu xử lý. Ngoài ra có phí theo giờ cho mỗi attachment: VPC, VPN, Direct Connect, hoặc peering với TGW khác.
- Phí theo GB tính trên dữ liệu gửi vào TGW từ một attachment.
- Peering attachment (TGW–TGW) thường là link cross-region: dữ liệu đến qua nó không bị tính thêm phí xử lý, nhưng truyền dữ liệu inter-region vẫn tính.
- Tối ưu: hai VPC nói chuyện nhiều với nhau thì thêm VPC peering giữa chúng, vì không có phí xử lý.

**➕ Bổ sung**
Route cụ thể hơn đi qua peering nên không mất phí xử lý dữ liệu của TGW (A–B trong sơ đồ).

**Hiểu sâu hơn**
TGW tính phí theo hai khoản: (1) mỗi attachment mỗi giờ, (2) mỗi GB dữ liệu TGW xử lý. Do đó với hai VPC trao đổi nhiều dữ liệu, thêm một **VPC peering** trực tiếp giữa chúng giúp tránh phí xử lý của TGW. Do longest prefix match, route peering cụ thể (`/16`) thắng route tổng hợp (`10.0.0.0/8 -> tgw`).

**Ví dụ**
VPC-A và VPC-B sao chép 50 TB/tháng. Qua TGW phải trả phí theo GB cho 50 TB. Peering A-B (cùng AZ hay cùng region) bỏ khoản đó. Route A: `10.2.0.0/16 -> pcx-AB` và `10.0.0.0/8 -> tgw`.

**Tình huống thi**
Hai trong 100 VPC trao đổi dữ liệu lớn qua TGW làm hóa đơn tăng. Đáp án: thêm VPC peering giữa hai VPC đó và route cụ thể. Sai: bỏ TGW (mất kết nối các VPC khác), hay đổi TGW sang VPN.

**Bẫy thường gặp**
- Phí xử lý của TGW tính trên dữ liệu **gửi vào TGW** từ attachment.
- Vẫn còn phí truyền dữ liệu cross-AZ và cross-region ngoài phí TGW.

---

## Bài 175 – VPC Endpoints

### Slide 763 · VPC Endpoints
![Slide 763](images/slide-0763.png)

**🎙️ Theo bài giảng**
- VPC endpoint cho phép kết nối dịch vụ AWS qua mạng private thay vì internet công cộng. Endpoint scale ngang và dư thừa.
- Dùng endpoint thì không cần IGW, NAT instance hay NAT gateway để truy cập dịch vụ AWS; mọi thứ đi qua mạng nội bộ.
- Ví dụ: EC2 trong private subnet muốn gọi S3 hoặc DynamoDB thì dựng **VPC endpoint gateway** (chỉ cho S3 và DynamoDB).
- Với mọi dịch vụ (kể cả S3, DynamoDB) có thể tạo **VPC endpoint interface**. Ví dụ truy cập CloudWatch private: tạo interface endpoint, là một ENI nằm trong một subnet của bạn; EC2 kết nối qua ENI đó.
- Khi có sự cố: kiểm tra cài đặt phân giải DNS của VPC, và route table xem có route từ EC2 tới endpoint không.
- Hiện đã truy cập được VPC endpoint **cross-region**.

**➕ Bổ sung**

| | Gateway Endpoint | Interface Endpoint |
|---|---|---|
| Dịch vụ | Chỉ **S3** và **DynamoDB** | Hầu hết dịch vụ AWS (và dịch vụ qua PrivateLink) |
| Cách hoạt động | Mục vào **route table** (prefix list) | Tạo **ENI** có IP private trong subnet |
| Bảo mật | Endpoint policy | Security group + endpoint policy |
| Phí | Miễn phí | Tính theo giờ + theo GB |

**Hiểu sâu hơn**
Không có endpoint, EC2 private gọi S3 hay SQS phải đi qua NAT Gateway rồi ra internet công cộng (dù vẫn tới AWS). Endpoint đặt "cửa riêng" từ VPC tới dịch vụ trên mạng AWS: không IGW, không NAT, không IP public. Có hai kiểu: Gateway (route table) và Interface (ENI, chạy bằng PrivateLink).

**Ví dụ**
```
EC2 (private) -> Gateway Endpoint -> S3
EC2 (private) -> Interface Endpoint (ENI 10.0.2.15) -> SQS
```
Chi phí: Gateway Endpoint miễn phí. Interface Endpoint tính theo giờ cho mỗi AZ + theo GB.

**Tình huống thi**
EC2 trong private subnet phải ghi log lên S3 và gửi message SQS, chính sách cấm đường ra internet. Đáp án: Gateway Endpoint cho S3 + Interface Endpoint cho SQS, không cần NAT. Sai: NAT Gateway (vẫn đi internet), hay IGW cho private subnet.

**Bẫy thường gặp**
- Chỉ **S3** và **DynamoDB** có Gateway Endpoint. Dịch vụ khác phải Interface Endpoint.
- Phải bật `enableDnsSupport` (và với Interface Endpoint là `enableDnsHostnames`) trong VPC.

---

### Slide 764 · VPC Endpoint Gateway
![Slide 764](images/slide-0764.png)

**🎙️ Theo bài giảng**
- Chỉ dùng cho S3 và DynamoDB; phải tạo một gateway cho mỗi VPC.
- Phải cập nhật mục trong route table, nên áp dụng cho mọi instance dùng route table đó. Gateway được định nghĩa ở mức VPC.
- Route table có một mục quan trọng: đích là prefix list của S3 (tập IP public của S3), target là VPC endpoint (`vpce-...`). Nhờ đó EC2 gọi S3 sẽ đi vào gateway endpoint và truy cập S3 private.
- Cần bật DNS resolution trong VPC. Có thể dùng **cùng hostname public** của S3: nó phân giải ra IP, IP nằm trong route table, và route đó dẫn qua endpoint thay vì ra internet.
- Gateway endpoint **không mở rộng ra ngoài VPC**: không dùng được qua VPN, Direct Connect, Transit Gateway hay peering. Nó chỉ phục vụ chính VPC của bạn.

**➕ Bổ sung**
**Mẹo thi:** On-premises muốn truy cập S3 private qua VPN/DX → dùng **Interface Endpoint** cho S3 (hoặc public VIF). Gateway Endpoint không đi qua được.

**Hiểu sâu hơn**
Gateway Endpoint thực chất là một mục trong route table: đích là **prefix list** do AWS quản lý (ví dụ `pl-63a5400a` cho S3 us-east-1), target là `vpce-xxx`. AWS tự cập nhật dải IP trong prefix list. Không có ENI, không có IP trong VPC, nên không áp dụng SG (dùng endpoint policy và prefix list trong SG outbound).

**Ví dụ**
```
aws ec2 create-vpc-endpoint --vpc-id vpc-1 \
  --service-name com.amazonaws.us-east-1.s3 \
  --vpc-endpoint-type Gateway \
  --route-table-ids rtb-private
```
Route table private tự có thêm `pl-xxxx -> vpce-xxxx`.

**Tình huống thi**
Muốn truy cập S3 từ máy on-premises qua VPN mà giữ traffic private. Đáp án: Interface Endpoint cho S3 (vì Gateway Endpoint không mở rộng ra ngoài VPC), hoặc Public VIF trên Direct Connect. Sai: Gateway Endpoint, vì route chỉ có hiệu lực với gói từ trong VPC.

**Bẫy thường gặp**
| Đặc điểm | Gateway Endpoint |
|---|---|
| Qua VPN/DX/TGW/peering | Không |
| Cross-region S3 | Không (chỉ cùng region) |
| Phí | Miễn phí |
| Cần sửa route table | Có |

---

### Slide 765 · VPC Endpoints Interface
![Slide 765](images/slide-0765.png)

**🎙️ Theo bài giảng**
- Interface endpoint tạo một ENI có hostname private. Vì là ENI nên dùng được **security group** để bảo mật.
- Để truy cập ENI bằng tên bình thường, dùng **Private DNS** (cài đặt khi tạo endpoint). Khi bật, hostname public của dịch vụ sẽ phân giải ra hostname của endpoint interface private thay vì IP public.
- Hai cài đặt VPC **Enable DNS hostnames** và **Enable DNS support** phải là true.
- Ví dụ Athena: endpoint cho ra 4 tên, gồm tên Regional (`vpce-...athena.us-east-1.vpce.amazonaws.com`), hai tên zonal theo từng AZ (`...-us-east-1a...`, `...-us-east-1b...`), và tên private DNS là `athena.us-east-1.amazonaws.com`. Tên private DNS là CNAME trỏ tới các bản ghi A của ENI, nên ứng dụng không phải đổi URL. Nếu không bật private DNS thì phải dùng một trong ba tên endpoint.
- Interface endpoint truy cập được từ Direct Connect và Site-to-Site VPN.

**➕ Bổ sung**
Dùng tên zonal của AZ mình thì traffic ở lại AZ đó, không mất phí cross-AZ.

Use case: instance ở private subnet gọi CloudWatch, SQS, SSM mà không cần NAT Gateway: tạo Interface Endpoint cho các dịch vụ đó.

**Hiểu sâu hơn**
Interface Endpoint tạo ENI trong subnet bạn chọn, mỗi AZ một ENI. Gắn SG để kiểm soát ai gọi được (cho port 443 từ SG ứng dụng). Với **Private DNS** bật, tên gọi public như `sqs.us-east-1.amazonaws.com` được phân giải ra IP private của ENI, nên không đổi code. Không bật thì phải dùng tên `vpce-...`.

**Ví dụ**
Security group của endpoint:
```
Inbound: TCP 443 from sg-app
```
SDK gọi `https://sqs.us-east-1.amazonaws.com` -> DNS trả `10.0.2.15` (ENI endpoint).

**Tình huống thi**
ECS Fargate trong private subnet kéo image ECR và ghi CloudWatch Logs, không có NAT. Cần endpoint nào? ECR cần `ecr.api`, `ecr.dkr` (Interface) và S3 (Gateway, vì layer image ở S3), cùng `logs` (Interface). Đáp án này hay gặp trong đề; chỉ thêm ECR mà thiếu S3 Gateway sẽ lỗi pull layer.

**Bẫy thường gặp**
- Endpoint nên có ở mọi AZ có workload, tránh chi phí và lỗi cross-AZ.
- SG của endpoint phải cho phép inbound 443 từ nguồn gọi.

---

## Bài 176 – VPC Endpoint Policies

### Slide 766 · VPC Endpoint Policies
![Slide 766](images/slide-0766.png)

**🎙️ Theo bài giảng**
- Endpoint policy là tài liệu JSON kiểm soát truy cập dịch vụ qua endpoint.
- Ví dụ trên slide: policy cho phép `sqs:SendMessage` tới một queue cụ thể với một principal (IAM user). Gắn vào VPC endpoint thì chỉ user đó gửi được vào queue qua endpoint này, và chỉ với hành động SendMessage.
- Nó **không ghi đè hay thay thế** IAM user policy hay policy riêng của dịch vụ (như SQS queue policy); IAM user vẫn phải được cho phép gọi SQS. Đây là thêm một lớp bảo vệ ở mức endpoint.
- Lưu ý: nếu IAM user truy cập SQS bên ngoài endpoint, qua đường public, thì vẫn có thể được vì endpoint policy không áp dụng. Giải pháp: thêm SQS queue policy từ chối mọi hành động không đi qua VPC endpoint, ép mọi kết nối qua endpoint và buộc endpoint policy luôn có hiệu lực.

**➕ Bổ sung**
Quyền hiệu lực là phần giao của các policy. Dùng `aws:sourceVpce` trong queue policy để chặn đường ngoài endpoint.

**Hiểu sâu hơn**
Endpoint policy là policy tài nguyên gắn vào endpoint. Mặc định là "Allow all". Quyền cuối cùng = giao của: IAM policy của người gọi, endpoint policy, và policy của tài nguyên (bucket/queue). Chỉ cần một chỗ Deny hoặc không Allow thì bị chặn.

**Ví dụ**
Endpoint policy chỉ cho phép đọc từ hai bucket:
```json
{
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": ["s3:GetObject"],
    "Resource": ["arn:aws:s3:::data-bucket/*", "arn:aws:s3:::logs-bucket/*"]
  }]
}
```

**Tình huống thi**
Công ty cho EC2 trong VPC chỉ được ghi vào bucket của chính họ qua endpoint, để chống rò rỉ dữ liệu sang bucket của account khác. Đáp án: endpoint policy giới hạn `Resource` là bucket của họ. Sai: chỉ dùng IAM role (không ngăn việc ghi sang bucket người khác nếu role cho phép `s3:*`).

**Bẫy thường gặp**
- Endpoint policy không thay thế IAM hay bucket policy, chỉ thêm một lớp.
- Chỉ có tác dụng với traffic đi qua endpoint đó. Đường khác (NAT, public) không bị ảnh hưởng.

---

### Slide 767 · VPC Endpoint Policy & S3 bucket policy (giới hạn bucket)
![Slide 767](images/slide-0767.png)

**🎙️ Theo bài giảng**
- Ví dụ endpoint policy dùng cho S3: hạn chế truy cập, qua endpoint, chỉ tới bucket `my_secure_bucket`. Policy cho phép mọi người `GetObject` và `PutObject` trên đúng bucket đó.
- Nhắc lại: policy này áp dụng ở mức endpoint. Người ta vẫn có thể vòng qua nó nếu đi tới S3 bằng đường public.

**➕ Bổ sung**
Instance dùng endpoint này sẽ không đọc được bucket khác.

```json
{
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": ["arn:aws:s3:::my_secure_bucket", "arn:aws:s3:::my_secure_bucket/*"]
  }]
}
```

**Hiểu sâu hơn**
Giới hạn bằng `Resource` là cách "allow list bucket" ở mức endpoint: EC2 chỉ truy cập được bucket trong danh sách, dù IAM role của nó rộng hơn. Dùng để ngăn **data exfiltration** sang bucket khác (cả bucket của attacker).

**Ví dụ**
Nếu EC2 chạy `aws s3 cp file s3://other-bucket/` qua endpoint với policy ở slide, kết quả `AccessDenied`, vì `other-bucket` không nằm trong `Resource`.

**Tình huống thi**
Yêu cầu: ứng dụng trong VPC chỉ được tải lên đúng một bucket, và không được tải sang bucket nào khác, kể cả bucket của account ngoài. Đáp án: Gateway Endpoint + endpoint policy giới hạn bucket, kết hợp bỏ đường NAT/IGW để không đi vòng. Sai: chỉ IAM policy (đường NAT vẫn mở).

**Bẫy thường gặp**
- Nhớ cả `arn:aws:s3:::bucket` (cho ListBucket) và `arn:aws:s3:::bucket/*` (cho object).
- Muốn chặn hoàn toàn đường vòng, bỏ route ra internet hoặc dùng SCP `Deny` khi không đi qua endpoint.

---

### Slide 768 · VPC Endpoint Policy & S3 bucket policy (repo Amazon Linux 2)
![Slide 768](images/slide-0768.png)

**🎙️ Theo bài giảng**
- Endpoint policy này chỉ cho phép truy cập repository của Amazon Linux 2.
- Khi EC2 cập nhật hệ điều hành Linux, thực chất chúng lấy object từ một S3 bucket thuộc Amazon. Policy cho phép instance truy cập repository đó private qua VPC endpoint.

**➕ Bổ sung**
Nhờ vậy instance ở private subnet chạy `yum update` qua Gateway Endpoint mà không cần NAT, và không đi tới bucket nào khác.

**Hiểu sâu hơn**
Amazon Linux 2 lưu repo gói trên bucket S3 do AWS quản lý theo region (ví dụ `amazonlinux-2-repos-us-east-1`). Cho phép đúng bucket đó trong endpoint policy giúp `yum update` hoạt động trong subnet không internet.

**Ví dụ**
```json
{
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::amazonlinux-2-repos-us-east-1/*"
  }]
}
```

**Tình huống thi**
Server production trong private subnet không NAT, vẫn cần vá lỗi OS, yêu cầu không để EC2 đọc bucket khác. Đáp án: Gateway Endpoint S3 + policy chỉ cho repo Amazon Linux. Sai: thêm NAT Gateway (mở đường ra internet), hay mở endpoint "allow all".

**Bẫy thường gặp**
- Tên bucket repo theo region; kiểm tra tài liệu AWS trước khi dùng trong thực tế.
- AL2023 dùng repo khác; policy phải cập nhật tương ứng.

---

### Slide 769 · VPC Endpoint Policy & S3 bucket policy (điều kiện trong bucket policy)
![Slide 769](images/slide-0769.png)

**🎙️ Theo bài giảng**
- Có thể kết hợp endpoint policy với S3 bucket policy. Bucket policy có thể có điều kiện `aws:sourceVpce` (ID endpoint, ví dụ `vpce-1a2b3c4d`) để **Deny** mọi traffic không đến từ endpoint đó. Đây là cách an toàn hơn: traffic qua endpoint được phép, còn lại bị từ chối, nên bucket chỉ dùng được từ endpoint.
- Nếu có nhiều endpoint và cần điều kiện chung hơn, dùng `aws:sourceVpc` (ví dụ `vpc-111bbb22`) cho một VPC cụ thể.
- Điểm cần lưu ý: `aws:sourceVpc` chỉ hoạt động với VPC endpoint và traffic private.
- Bucket policy chỉ giới hạn theo public IP hoặc Elastic IP, **không thể** dựa trên private IP. Vì vậy điều kiện `aws:SourceIp` không áp dụng cho VPC endpoint.
- Tóm lại: muốn giới hạn theo traffic private qua endpoint thì dùng `aws:sourceVpce` hoặc `aws:sourceVpc`; muốn giới hạn theo IP public thì dùng `aws:SourceIp`.

**➕ Bổ sung**
**Mẹo thi:** "Chỉ cho phép truy cập S3 từ VPC của tôi" → `aws:sourceVpce` hoặc `aws:sourceVpc`, không phải `aws:SourceIp`.

**Hiểu sâu hơn**
Hai phía bảo vệ khác nhau:
- **Endpoint policy**: giới hạn EC2 trong VPC tới bucket nào.
- **Bucket policy** với `aws:sourceVpce`/`aws:sourceVpc`: giới hạn bucket chỉ nhận traffic từ endpoint/VPC nào.
Dùng cả hai để khép kín. `aws:SourceIp` không dùng được cho trường hợp này, vì S3 không thấy IP private của EC2 khi traffic đi qua endpoint.

**Ví dụ**
Bucket policy Deny mọi thứ không đến từ VPC cụ thể:
```json
{"Effect":"Deny","Principal":"*","Action":"s3:*",
 "Resource":["arn:aws:s3:::secure","arn:aws:s3:::secure/*"],
 "Condition":{"StringNotEquals":{"aws:sourceVpc":"vpc-111bbb22"}}}
```

**Tình huống thi**
Bucket chứa dữ liệu nhạy cảm chỉ được truy cập từ 3 VPC của công ty. Đáp án: bucket policy `Deny` + `StringNotEquals aws:sourceVpc` với mảng ba VPC ID. Sai: `aws:SourceIp` với CIDR VPC (IP private không khớp), IAM policy (không chặn người ngoài VPC có quyền).

**Bẫy thường gặp**
| Điều kiện | Dùng khi |
|---|---|
| `aws:sourceVpce` | Một endpoint cụ thể |
| `aws:sourceVpc` | Mọi endpoint của một VPC |
| `aws:SourceIp` | Chỉ IP public / Elastic IP |

---

### Slide 770 · Example S3 bucket policies
![Slide 770](images/slide-0770.png)

**🎙️ Theo bài giảng**
- Ví dụ 1: bucket policy giới hạn truy cập chỉ từ một VPC endpoint cụ thể: principal `*`, action `*`, effect Deny với mọi thứ không đến từ `sourceVpce` đã chỉ định.
- Ví dụ 2: tương tự nhưng Deny mọi traffic không đến từ `sourceVpc` đã chỉ định, dùng khi có nhiều VPC endpoint.

**➕ Bổ sung**
Ví dụ dạng Deny:

```json
{
  "Effect": "Deny",
  "Principal": "*",
  "Action": "s3:*",
  "Resource": ["arn:aws:s3:::my_bucket", "arn:aws:s3:::my_bucket/*"],
  "Condition": { "StringNotEquals": { "aws:sourceVpce": "vpce-1a2b3c4d" } }
}
```

Với cả VPC, thay bằng `aws:sourceVpc: vpc-111bbb22`. Cẩn thận: policy Deny kiểu này cũng chặn cả bạn khi truy cập từ Console hay máy ngoài VPC.

**Hiểu sâu hơn**
Deny kiểu "không phải từ X" rất mạnh vì nó chặn cả người quản trị, kể cả root nếu không có ngoại lệ. Khi thử nghiệm dễ tự khóa mình khỏi bucket (Console, CLI từ máy tính).

**Ví dụ**
Thêm ngoại lệ cho role quản trị để không tự khóa:
```json
"Condition": {
  "StringNotEquals": {
    "aws:sourceVpce": "vpce-1a2b3c4d",
    "aws:PrincipalArn": "arn:aws:iam::111122223333:role/BreakGlass"
  }
}
```
Lưu ý: nhiều khóa trong cùng `StringNotEquals` được AND, nên Deny chỉ có hiệu lực khi **cả hai** điều kiện sai.

**Tình huống thi**
Hai bucket policy: một dùng `aws:sourceVpce`, một dùng `aws:sourceVpc`. Khi nào chọn cái sau? Khi bucket được truy cập từ nhiều endpoint trong cùng VPC hoặc endpoint thay đổi thường xuyên, vì chỉ cần liệt kê VPC. Chọn `sourceVpce` khi cần kiểm soát chặt từng endpoint.

**Bẫy thường gặp**
- Chọn `Allow` + `StringEquals` không chặn người khác, vì S3 vẫn có thể cho phép từ đường khác. Muốn "chỉ từ endpoint" phải dùng Deny.
- Nhớ sửa chính sách bằng tài khoản root nếu bị khóa.

---

### Slide 771 · VPC Endpoint Policies for S3 – Troubleshooting
![Slide 771](images/slide-0771.png)

**🎙️ Theo bài giảng**
Bài tập: khi EC2 trong private subnet không truy cập được S3 private qua gateway endpoint, cần kiểm tra lần lượt nhiều chỗ:
- **Security group** của instance: outbound rule phải cho traffic ra.
- **VPC endpoint (gateway)** và **endpoint policy**: phải cho phép EC2 truy cập S3.
- **Route table**: mọi request tới S3 phải đi qua gateway endpoint; nếu thiếu route thì EC2 không bao giờ tới được endpoint.
- **DNS**: cài đặt DNS resolution của VPC phải bật để phân giải đúng.
- **S3 bucket policy**: phải cho phép EC2 truy cập.
- **IAM permission**: EC2 instance role có thể cho phép hoặc không truy cập bucket.
- Có rất nhiều thành phần có thể chặn kết nối, và hiểu chúng là chìa khóa cho kỳ thi.

**➕ Bổ sung**
Trong sơ đồ, route table cần mục prefix list `pl-...` → `vpce-...`.

**Hiểu sâu hơn**
Khi gỡ lỗi truy cập S3 qua endpoint, đi theo đường của gói tin: instance -> SG/NACL -> route table -> endpoint -> endpoint policy -> bucket policy -> IAM. Mỗi chỗ có thể chặn riêng.

**Ví dụ**
Danh sách kiểm tra nhanh:
```
1. aws ec2 describe-route-tables   # có pl-xxx -> vpce-xxx chưa?
2. aws ec2 describe-vpc-endpoints  # policy có chặn không?
3. SG outbound cho 443 tới prefix list S3 chưa?
4. enableDnsSupport = true chưa?
5. Bucket policy có Deny ngoài sourceVpce không?
6. IAM role có s3:GetObject chưa?
```

**Tình huống thi**
EC2 có route tới endpoint nhưng `aws s3 ls` bị timeout. Nguyên nhân khả dĩ nhất: SG/NACL outbound chặn, hoặc route table gắn với subnet khác. Nếu nhận `AccessDenied` thì không phải mạng mà là IAM, bucket policy hoặc endpoint policy. Phân biệt **timeout** (mạng) với **AccessDenied** (quyền).

**Bẫy thường gặp**
- Endpoint gắn vào route table nhưng subnet dùng route table khác.
- Bucket khác region: Gateway Endpoint chỉ phục vụ S3 cùng region.

---

## Bài 177 – PrivateLink

### Slide 772 · AWS PrivateLink (VPC Endpoint Services)
![Slide 772](images/slide-0772.png)

**🎙️ Theo bài giảng**
- PrivateLink (còn gọi VPC Endpoint Services) là cách an toàn và dễ scale nhất để đưa một dịch vụ cho hàng nghìn VPC, của mình hoặc của account khác.
- Không cần VPC peering, internet gateway, NAT gateway/instance hay route table. Mạng của bạn chỉ lộ ra một PrivateLink.
- Ví dụ: bạn là Service VPC có một application service, muốn cho khách hàng ở account khác truy cập; họ có consumer application trong Customer VPC.
  - Dùng VPC peering được, nhưng mọi instance của khách thấy được mọi instance của bạn, rủi ro quá lớn.
  - Đi qua internet công cộng thì dịch vụ phải public, không mong muốn.
- Giải pháp PrivateLink: tạo **Network Load Balancer** trong Service VPC và **ENI** trong Customer VPC. PrivateLink tạo kết nối private giữa ENI và NLB. Khách chỉ cần gọi ENI → forward sang NLB → tới application service.
- Rất scalable: một NLB, và mỗi VPC khách hàng một ENI, lặp lại hàng nghìn lần.
- Nếu NLB nằm ở nhiều AZ và ENI cũng ở nhiều AZ thì giải pháp chịu lỗi. Thầy đánh giá PrivateLink rất hay và phải nhớ cho kỳ thi.

**➕ Bổ sung**
Use case: công ty SaaS cho khách hàng gọi API mà không lộ ra internet và không lo CIDR của khách trùng với mình.

| | VPC Peering | PrivateLink |
|---|---|---|
| Phạm vi truy cập | Cả mạng của VPC kia | Chỉ một dịch vụ |
| CIDR overlap | Không được | Được |
| Quy mô | Vài VPC | Hàng nghìn VPC |
| Hướng kết nối | Hai chiều | Một chiều (consumer → service) |

**Mẹo thi:** "Chia sẻ một ứng dụng với nhiều VPC/account, CIDR có thể trùng, không muốn mở cả mạng" → PrivateLink.

**Hiểu sâu hơn**
Nhà cung cấp tạo **endpoint service** sau **NLB** (hoặc Gateway Load Balancer). Khách tạo **Interface Endpoint** tới service đó trong VPC của họ. Nhà cung cấp có thể yêu cầu **chấp nhận** từng kết nối và liệt kê principal được phép. Kết nối là **một chiều**: khách chỉ khởi tạo gọi tới service, service không gọi ngược vào VPC khách.

**Ví dụ**
```
Customer VPC: App -> ENI (vpce) ==PrivateLink==> NLB -> EC2/ECS (Service VPC)
```
```
aws ec2 create-vpc-endpoint-service-configuration \
  --network-load-balancer-arns arn:aws:elasticloadbalancing:...:loadbalancer/net/svc/abc \
  --acceptance-required
```

**Tình huống thi**
SaaS phải cung cấp API cho hàng trăm khách ở nhiều account, CIDR có thể trùng, khách không được thấy phần còn lại của mạng SaaS. Đáp án: PrivateLink. Sai: VPC peering (mở cả mạng, không chịu CIDR trùng), TGW (lộ mạng), Internet (không private).

**Bẫy thường gặp**
- Service phải đứng sau **NLB** (hoặc GWLB); ALB không dùng trực tiếp, cần đặt NLB trước ALB.
- NLB nên có node ở mọi AZ mà khách dùng để tránh phí và lỗi cross-AZ.

---

### Slide 773 · PrivateLink for Amazon S3 with Direct Connect
![Slide 773](images/slide-0773.png)

**🎙️ Theo bài giảng**
- Bài toán: data center muốn truy cập S3 bucket qua Direct Connect. Có hai lựa chọn:
  - Dùng **public VIF**: traffic đi qua Direct Connect tới URL public của S3.
  - Để mọi traffic đi qua VPC thì tạo VPC endpoint. Không dùng được gateway endpoint vì nó chỉ hoạt động trong VPC (EC2 trong VPC thì dùng được, còn data center qua Direct Connect thì không).
- Do đó phải tạo **interface VPC endpoint cho S3** (PrivateLink). Để Direct Connect truy cập PrivateLink, tạo **private VIF**, giữ traffic private qua VPC vào S3 bucket.

**➕ Bổ sung**
**Mẹo thi:** Gateway Endpoint của S3 không đi qua DX/VPN được; Interface Endpoint thì được.

**Hiểu sâu hơn**
Từ data center muốn tới S3 qua Direct Connect có hai cách:
- **Public VIF**: tới địa chỉ public của S3 (IP của AWS), không đi qua VPC.
- **Private VIF + Interface Endpoint cho S3**: tới IP private của ENI trong VPC, rồi vào S3. Dùng khi chính sách yêu cầu không dùng IP public và muốn kiểm soát bằng SG, endpoint policy.

**Ví dụ**
```
DC -> DX -> Private VIF -> VGW/DXGW -> VPC
       -> Interface Endpoint (ENI 10.0.3.20) -> S3
```
DNS on-premises phải phân giải tên endpoint (`vpce-...s3...`) hoặc dùng resolver forwarding qua Route 53 Resolver Inbound Endpoint.

**Tình huống thi**
On-premises cần truy cập S3 qua Direct Connect, không muốn mở allow-list IP public rộng của S3 trên firewall. Đáp án: Interface Endpoint cho S3 + Private VIF. Sai: Gateway Endpoint (không dùng được từ ngoài VPC).

**Bẫy thường gặp**
- Interface Endpoint cho S3 có phí giờ và GB; Gateway Endpoint thì miễn phí nhưng chỉ cho EC2 trong VPC.
- Có thể dùng cả hai trong một VPC cho hai nhu cầu khác nhau.

---

### Slide 774 · VPC Endpoints / PrivateLink Cross-Region Connectivity
![Slide 774](images/slide-0774.png)

**🎙️ Theo bài giảng**
- Kiến trúc cần biết: dùng PrivateLink VPC endpoint cross-region. Ví dụ muốn truy cập S3 bucket ở eu-west-1 và dịch vụ chạy trên EC2 ở ap-east-1 từ us-east-1.
- Trước đây cần VPC peering; giờ dùng PrivateLink thì không cần.
- Tạo VPC interface endpoint cho S3 ngay trong VPC ở us-east-1 và liên kết với dịch vụ ở region khác, nhờ đó có kết nối private tới S3 bucket mà không cần peering.
- Nếu expose các EC2 bằng NLB thành một service, cũng tạo VPC endpoint cho ứng dụng như với NLB thông thường, kể cả cross-region, để expose ứng dụng mà không cần peering.
- Cách này tăng bảo mật và cho kiến trúc gọn.

**➕ Bổ sung**
Traffic đi trên backbone AWS, không qua internet công cộng.

**Hiểu sâu hơn**
PrivateLink hỗ trợ **cross-region**: consumer ở region A tạo Interface Endpoint tới endpoint service (hoặc dịch vụ AWS như S3) ở region B, không cần peering/TGW. Traffic đi qua backbone AWS, không qua internet công cộng. Dịch vụ AWS hỗ trợ tùy dịch vụ; kiểm tra tài liệu trước khi dùng.

**Ví dụ**
```
VPC us-east-1: EC2 -> Interface Endpoint (cross-region) -> S3/Service ở eu-west-1
```
Khi tạo endpoint, chọn tùy chọn region của service, rồi chọn service name của region kia.

**Tình huống thi**
Ứng dụng ở us-east-1 phải gọi một service nội bộ ở ap-southeast-1, hai VPC có CIDR trùng, yêu cầu bảo mật cao. Đáp án: endpoint service (NLB) ở ap-southeast-1 + Interface Endpoint cross-region ở us-east-1. Sai: VPC peering (không chịu CIDR trùng, mở cả mạng).

**Bẫy thường gặp**
- Phí cross-region data transfer vẫn áp dụng.
- Cross-region PrivateLink không thay thế được DR cho service: nếu region đích hỏng, endpoint cũng mất kết nối.

---

## Bài 178 – VPC - Lattice

### Slide 775 · Amazon VPC Lattice
![Slide 775](images/slide-0775.png)

**🎙️ Theo bài giảng**
- VPC Lattice kết nối các service giữa nhiều VPC và account, trên bất kỳ compute nào. Ví dụ: ECS service ở account A, EKS service ở account B, Lambda function ở đâu đó.
- Tạo **service network**: trung tâm dùng chung, nối với mọi service. Phải chia sẻ nó cho account khác bằng AWS RAM. Service network có thể nằm trong account riêng (ví dụ account networking).
- Chủ sở hữu service ở các account khác **associate** service của họ vào service network. Target có thể là EC2, IP, Lambda, ALB, ECS hoặc EKS.
- Bên gọi: VPC client (ví dụ app chạy trên EC2) **associate VPC** của mình với service network rồi gọi từng service bằng **DNS name**. Việc routing được làm ở phía sau.
- Điều thú vị: VPC bên gọi và các VPC chứa service **không hề nối với nhau**. Nên không cần VPC peering hay Transit Gateway; VPC có CIDR chồng lấn cũng không sao vì Lattice không dùng IP.
- Bảo mật: đặt **IAM auth policy** ở mức service network và từng service để quyết định ai gọi được gì.
- Giống ECS Service Connect nhưng cái đó chỉ cho ECS; Lattice dùng cho mọi loại compute, VPC và account, là bản tổng quát hóa.

**➕ Bổ sung**

| | ECS Service Connect | VPC Lattice | PrivateLink |
|---|---|---|---|
| Compute | Chỉ ECS | Mọi loại | Dịch vụ sau NLB (hoặc GWLB) |
| Cross-VPC / account | Hạn chế | Có | Có |
| Auth | Cấu hình ECS | IAM auth policy | Endpoint policy, SG |
| Định tuyến L7 | Có giới hạn | Có (path, header, weighted) | Không (L4) |

**Mẹo thi:** Microservice trên nhiều loại compute và nhiều account, cần auth theo IAM và CIDR trùng → VPC Lattice.

**Hiểu sâu hơn**
Có bốn khái niệm: **service** (một ứng dụng, có DNS name), **service network** (nhóm các service), **VPC association** (VPC client nối vào service network) và **auth policy** (IAM). Client gọi tên DNS của service, Lattice định tuyến L7 tới target group (EC2, ECS, EKS, Lambda, ALB, IP). Không cần đụng routing hay CIDR của VPC.

**Ví dụ**
```
VPC A (client) --assoc--> Service Network <--assoc-- Service "orders" (ECS, acc B)
                                           <--assoc-- Service "pay"    (Lambda, acc C)
Client gọi: https://orders-xxxx.vpc-lattice-svcs.us-east-1.on.aws
```
Auth policy ví dụ cho phép role `app-role` gọi `GET /orders/*`, `Condition: aws:PrincipalOrgID`.

**Tình huống thi**
Hàng chục microservice (ECS, Lambda, EKS) ở nhiều account/VPC, CIDR trùng, cần phân quyền theo IAM, ít vận hành mạng. Đáp án: VPC Lattice. Sai: TGW (không trùng CIDR, không auth cấp service), PrivateLink từng service (L4, nhiều endpoint phải quản lý), peering.

**Bẫy thường gặp**
- Lattice là L7 (HTTP/HTTPS/gRPC) cho service-to-service. PrivateLink là L4 (TCP) và chỉ một service mỗi endpoint service.
- Cần chia sẻ service network qua RAM nếu cross-account.

---

### Slide 776 · VPC Lattice – Path-Based Routing
![Slide 776](images/slide-0776.png)

**🎙️ Theo bài giảng**
- Lattice có path-based routing: đặt **listener rule** với các điều kiện rồi gửi tới các target group khác nhau.
- Mỗi target group có thể là loại compute khác nhau: ECS service, Lambda function, EC2 instances.
- Ví dụ: `/orders`, `/payments`, `/inventory` mỗi path tới một nơi khác nhau.
- Rule được xét theo priority, sau đó đến default action. Giống listener rule của Application Load Balancer.

**➕ Bổ sung**
**Hiểu sâu hơn**
Listener của Lattice (HTTP/HTTPS) có rule theo thứ tự priority: điều kiện (path, header, method) rồi action (forward tới target group). Không rule nào khớp thì dùng default action. Cách làm giống ALB nhưng chạy xuyên VPC/account và nhiều loại compute.

**Ví dụ**
| Priority | Điều kiện | Target group |
|---|---|---|
| 10 | Path prefix `/orders` | ECS service |
| 20 | Path prefix `/payments` | Lambda |
| default | | EC2 ASG |

**Tình huống thi**
Một domain API cần chuyển `/reports` sang Lambda và phần còn lại sang ECS, ở các account khác nhau. Đáp án: Lattice service với listener rules. Sai: hai ALB và Route 53 (không tách theo path), CloudFront chỉ giải quyết edge.

**Bẫy thường gặp**
- Rule nhỏ priority được xét trước.
- Listener rule và default action là hai thứ riêng: luôn đặt default action để request không khớp rule vẫn có nơi tới.

---

### Slide 777 · VPC Lattice – Weighted Routing & Logs
![Slide 777](images/slide-0777.png)

**🎙️ Theo bài giảng**
- Có **weighted routing** để chuyển dần traffic sang phiên bản mới, ví dụ 90% v1 và 10% v2. Trong ví dụ v1 là ECS service còn v2 là Lambda function; vẫn hoạt động bình thường.
- Dùng được cho **canary** hoặc **blue/green**, và test xuyên các loại compute.
- Cho một chỗ để xem mọi lời gọi giữa các loại compute (EKS, ECS, Lambda, EC2) cùng lúc, tức phần logs.

**➕ Bổ sung**
**Hiểu sâu hơn**
Weighted routing đặt trọng số cho target group trong cùng action forward: ví dụ v1 = 90, v2 = 10. Tăng dần trọng số v2 khi ổn định, hoặc quay về 100/0 để rollback tức thì. Access logs gửi tới S3, CloudWatch Logs hoặc Firehose nên có một nơi xem mọi lời gọi.

**Ví dụ**
```
forward:
  targetGroups:
    - id: tg-v1-ecs     weight: 90
    - id: tg-v2-lambda  weight: 10
```

**Tình huống thi**
Muốn thử bản mới của một microservice trên 5% traffic, giữa nhiều account, rollback nhanh không đổi DNS. Đáp án: Lattice weighted routing. Sai: Route 53 weighted (chỉ DNS, bị cache, không thay được auth/log L7).

**Bẫy thường gặp**
- Weighted trong Lattice dùng cho canary/blue-green giữa các target group; ALB cũng có weighted target group nhưng chỉ trong một ALB/VPC.

---

## Bài 179 – AWS S2S VPN

### Slide 778 · Site to Site VPN (AWS Managed VPN)
![Slide 778](images/slide-0778.png)

**🎙️ Theo bài giảng**
- Site-to-Site VPN (còn gọi AWS Managed VPN) nối data center với VPC qua internet công cộng để hai bên truy cập nhau bằng IP private, nhưng thực tế đi qua internet nên được mã hóa.
- **On-premises**: dựng một thiết bị VPN phần mềm hoặc phần cứng; thiết bị này phải truy cập được bằng một public IP (vì VPN đi qua internet).
- **Phía AWS**: tạo **Virtual Private Gateway (VGW)** gắn vào VPC (là tài nguyên mức VPC); tạo **Customer Gateway** trỏ tới public IP của thiết bị VPN on-premises; rồi tạo Site-to-Site VPN connection.
- Hai VPN tunnel được tạo để dự phòng, mã hóa bằng **IPsec**.
- Có thể tăng tốc bằng **AWS Global Accelerator** cho mạng toàn cầu.

**➕ Bổ sung**
Phía AWS cũng có thể dùng Transit Gateway thay VGW.

| English | Tiếng Việt |
|---|---|
| Customer Gateway (CGW) | Cổng phía khách hàng (thiết bị on-premises) |
| Virtual Private Gateway (VGW) | Cổng VPN phía AWS gắn với VPC |
| Tunnel | Đường hầm mã hóa IPsec |

**Mẹo thi:** Cần kết nối nhanh, rẻ → VPN. Cần băng thông ổn định, độ trễ thấp → Direct Connect.

**Hiểu sâu hơn**
Ba mảnh ghép: **CGW** (khai báo IP public + ASN của thiết bị on-premises), **VGW/TGW** (đầu phía AWS), **VPN connection** (hai tunnel IPsec, mỗi tunnel nối tới một AZ khác nhau của endpoint AWS). On-premises nên cấu hình **cả hai** tunnel, vì AWS có thể bảo trì một tunnel.

**Ví dụ**
```
aws ec2 create-customer-gateway --type ipsec.1 \
  --public-ip 203.0.113.12 --bgp-asn 65000
aws ec2 create-vpn-connection --type ipsec.1 \
  --customer-gateway-id cgw-1 --vpn-gateway-id vgw-1
```

**Tình huống thi**
Cần kết nối an toàn data center tới VPC trong vài ngày, ngân sách thấp. Đáp án: Site-to-Site VPN. Sai: Direct Connect (mất vài tuần), Client VPN (cho người dùng, không phải site).

**Bẫy thường gặp**
| | Site-to-Site VPN | Direct Connect |
|---|---|---|
| Đường đi | Internet, mã hóa IPsec | Cáp riêng |
| Thời gian | Phút/giờ | Tuần/tháng |
| Độ trễ/băng thông | Biến động | Ổn định |
| Mã hóa mặc định | Có | Không |

---

### Slide 779 · Route Propagation in Site-to-Site VPN
![Slide 779](images/slide-0779.png)

**🎙️ Theo bài giảng**
- Hai mạng (data center và VPC) có CIDR không chồng lấn, nối bằng Site-to-Site VPN (VGW một đầu, CGW một đầu). Cần cấu hình để instance trong private subnet liên lạc qua VGW.
- Phía VPC: route table ở mức subnet phải trỏ CIDR của data center tới VGW. Phía data center: cập nhật router on-premises để IP của private subnet đi qua CGW.
- Hai cách thiết lập:
  - **Static routing**: tự sửa route table ở cả VPC và data center. Ví dụ phía data center khai `10.0.0.1/24` đi qua CGW; phía AWS khai `10.3.0.0/20` đi qua VGW. Khi mạng đổi phải sửa tay nên khá phiền.
  - **Dynamic routing (BGP)**: Border Gateway Protocol cho các mạng tự chia sẻ route. BGP đi qua internet gọi là eBGP. Không cần tự cập nhật route table, mọi thứ tự động. Chỉ cần khai **ASN** (Autonomous System Number) của CGW và VGW (mỗi bên một custom ASN). Bật dynamic routing thì route table phía AWS tự cập nhật.

**➕ Bổ sung**
Bật **route propagation** trên route table của VPC để route từ VGW tự xuất hiện.

**Mẹo thi:** Cần failover tự động và nhiều route → BGP. ECMP trên TGW cũng cần BGP (dynamic).

**Hiểu sâu hơn**
- Static: bạn khai tay prefix on-premises ở VPN connection và AWS dùng đó. Phù hợp khi thiết bị không hỗ trợ BGP.
- Dynamic (BGP): hai bên trao đổi prefix, có thể failover tự động giữa hai tunnel. Cần ASN. AWS side mặc định dùng ASN `64512` nếu không đặt riêng.
- Ở phía VPC, route table cần **route propagation** từ VGW để route tự xuất hiện, hoặc thêm route tĩnh trỏ về VGW.

**Ví dụ**
```
aws ec2 enable-vgw-route-propagation \
  --route-table-id rtb-123 --gateway-id vgw-1
```
Route table sau đó có `192.168.0.0/16 -> vgw-1` (propagated).

**Tình huống thi**
Data center hay thêm mạng con mới, muốn AWS tự biết route mà không sửa tay. Đáp án: VPN dynamic routing (BGP) + bật route propagation. Sai: route tĩnh (phải sửa tay), hay CloudFormation cập nhật mỗi lần.

**Bẫy thường gặp**
- BGP chạy **trong** tunnel IPsec, nên cần thiết bị on-premises hỗ trợ BGP.
- Cùng prefix: route tĩnh trong route table thắng route propagated. Giữa các route propagated, Direct Connect được ưu tiên hơn VPN.

---

### Slide 780 · Site to Site VPN and Internet Access
![Slide 780](images/slide-0780.png)

**🎙️ Theo bài giảng**
- Câu hỏi: server on-premises có ra internet qua VPC được không (qua site-to-site VPN hoặc Direct Connect, không quan trọng)?
- Trường hợp NAT gateway: server → CGW → VGW → NAT gateway → internet gateway → google.com. **Không được**. NAT gateway có giới hạn: traffic có nguồn từ site-to-site VPN hoặc Direct Connect không đi qua NAT gateway ra internet gateway được.
- Trường hợp NAT instance: cùng kiến trúc nhưng thay NAT gateway bằng **NAT instance**. **Được**, vì bạn quản lý phần mềm trên NAT instance nên có nhiều quyền kiểm soát hơn, tạo được route từ data center ra internet qua AWS.

**➕ Bổ sung**
**Hiểu sâu hơn**
NAT Gateway chỉ phục vụ các nguồn nằm trong VPC của nó. Gói có nguồn là IP on-premises (qua VGW) bị NAT Gateway từ chối xử lý. Muốn máy on-premises ra internet thông qua AWS phải dùng NAT instance (hoặc proxy/firewall tự quản lý) với source/dest check tắt, hoặc Network Firewall/egress qua appliance.

**Ví dụ**
```
On-prem -> VPN -> VGW -> NAT instance (public subnet) -> IGW -> Internet
Cần route về dải on-premises trong route table của NAT instance.
```

**Tình huống thi**
Công ty muốn máy trong data center duyệt web qua một NAT tập trung trên AWS dùng Site-to-Site VPN. Đáp án: NAT instance (hoặc proxy EC2). Sai: NAT Gateway (không hỗ trợ nguồn từ VPN/DX), Egress-Only IGW (chỉ IPv6).

**Bẫy thường gặp**
- Đây là một trong số ít chỗ NAT instance thắng NAT Gateway.
- Với kiến trúc mới, nên cân nhắc mô hình proxy hoặc đường ra internet tại on-premises (slide kế tiếp).

---

### Slide 781 · Site to Site VPN and Internet Access (NAT on-premises)
![Slide 781](images/slide-0781.png)

**🎙️ Theo bài giảng**
- Tình huống ngược lại: data center có NAT on-premises để ra google.com, và muốn instance ở private subnet của VPC ra internet qua data center (Direct Connect hoặc site-to-site VPN). Cách này **hoạt động**, đi qua VGW rồi CGW rồi NAT on-premises.
- Đây là phương án thay cho NAT instance hay NAT gateway trên AWS. Lý do dùng: NAT on-premises có thể đã làm nhiều packet filtering, rule và kiểm tra mạng, và công ty có quy định mọi traffic internet phải đi qua data center. Khi đó đây là setup hợp lệ.

**➕ Bổ sung**
**Hiểu sâu hơn**
Chiều ngược lại thì dùng được: EC2 private ra internet qua đường VPN/DX về data center, dùng NAT/firewall on-premises. Lý do thường là tuân thủ (mọi traffic internet phải qua firewall công ty) hoặc đã có bộ lọc web (proxy, DLP).

**Ví dụ**
```
Route table private subnet: 0.0.0.0/0 -> vgw-1
EC2 -> VGW -> VPN/DX -> NAT/proxy on-prem -> Internet
```
Đánh đổi: tăng độ trễ, tốn băng thông DX/VPN, và hạn chế bởi dung lượng link.

**Tình huống thi**
Bảo mật yêu cầu mọi traffic ra internet của VPC phải đi qua firewall on-premises để kiểm tra. Đáp án: route `0.0.0.0/0` qua VGW/DXGW về data center. Sai: NAT Gateway (đi thẳng ra internet), hay IGW trong private subnet.

**Bẫy thường gặp**
- Với BGP, on-premises phải quảng bá `0.0.0.0/0` qua VPN hoặc DX.
- Cân nhắc thay bằng AWS Network Firewall nếu mục đích chỉ là kiểm tra, để tránh nghẽn link on-premises.

---

### Slide 782 · AWS VPN CloudHub
![Slide 782](images/slide-0782.png)

**🎙️ Theo bài giảng**
- CloudHub nối nhiều customer gateway với nhau: tối đa **10 customer gateway** cho mỗi virtual private gateway.
- Ví dụ mạng khách hàng có các site New York, Los Angeles, Miami; chúng nói chuyện với nhau qua VGW và các VPN connection đã tạo.
- Là mô hình hub-and-spoke chi phí thấp cho kết nối chính hoặc dự phòng giữa các địa điểm. Ví dụ New York và Los Angeles có đường nối trực tiếp, nếu hỏng thì failover sang CloudHub.
- Đem lại truyền thông an toàn giữa các site khi có nhiều VPN connection. Nhớ rằng vì là VPN nên đi qua internet công cộng, dù được mã hóa IPsec.
- Dùng được làm kết nối failover giữa các địa điểm on-premises khi đường nối trực tiếp gặp sự cố.

**➕ Bổ sung**
**Mẹo thi:** "Nối nhiều văn phòng với nhau và với VPC, rẻ" → VPN CloudHub.

**Hiểu sâu hơn**
CloudHub dựa trên VGW làm "bộ tập trung": các site nối vào cùng một VGW qua VPN riêng, và VGW chuyển traffic giữa các site (site-to-site qua AWS). Mỗi CGW cần **ASN BGP riêng**. Vì dùng VPN nên đi qua internet nhưng được mã hóa IPsec.

**Ví dụ**
```
Site NY (ASN 65001) --VPN--\
Site LA (ASN 65002) --VPN---+-- VGW (VPC)
Site MIA (ASN 65003) --VPN--/
```
Các site học route của nhau qua BGP từ VGW.

**Tình huống thi**
Công ty có 5 chi nhánh, cần kết nối chi nhánh với nhau và với VPC, chi phí thấp, chấp nhận đi qua internet. Đáp án: VPN CloudHub (nhiều CGW vào một VGW, BGP). Sai: Direct Connect cho từng chi nhánh (đắt), VPC peering (không phục vụ on-premises).

**Bẫy thường gặp**
- Phải dùng BGP, mỗi CGW có ASN khác nhau.
- Với nhu cầu lớn và băng thông cao, cân nhắc TGW hoặc SD-WAN.

---

### Slide 783 · VPN to multiple VPC
![Slide 783](images/slide-0783.png)

**🎙️ Theo bài giảng**
- Với khách hàng dùng VPN, AWS khuyên tạo **một VPN connection riêng cho mỗi customer VPC**: VPC thứ hai thì một site-to-site VPN thứ hai, VPC thứ ba thì thứ ba.
- Khi có rất nhiều VPC thì quá phức tạp, nên AWS khuyên dùng **Direct Connect** vì có Direct Connect Gateway làm được việc tương tự (sẽ nói ở các bài Direct Connect).

**➕ Bổ sung**
**Hiểu sâu hơn**
VPN gắn với VGW thì VGW chỉ gắn một VPC. Với N VPC thì cần N VPN connection (mỗi cái 2 tunnel) và N cấu hình trên thiết bị on-premises, rất khó quản lý. Hai cách gọn hơn: **Transit Gateway** (một VPN dùng cho mọi VPC) hoặc **Direct Connect Gateway** (một DX tới nhiều VPC).

**Ví dụ**
| Số VPC | Thiết kế VGW | Thiết kế TGW |
|---|---|---|
| 10 | 10 VPN connection | 1 VPN connection |

**Tình huống thi**
Công ty có 15 VPC cần kết nối về data center, muốn bớt cấu hình. Đáp án: một VPN vào Transit Gateway (hoặc DXGW). Sai: 15 VPN riêng, hoặc peering 15 VPC (không edge-to-edge).

**Bẫy thường gặp**
- VGW gắn một VPC tại một thời điểm.
- TGW tính phí theo attachment và GB, cân nhắc chi phí.

---

### Slide 784 · Shared Services VPC
![Slide 784](images/slide-0784.png)

**🎙️ Theo bài giảng**
- Một giải pháp khác cho nhiều VPC là **Shared Services VPC**: một VPN connection giữa data center và VPC dịch vụ chung (VGW, CGW, site-to-site VPN).
- Sao chép lên VPC này các service, application, database... đang có on-premises. Hoặc triển khai một đội proxy trong VPC này, proxy các request về data center.
- Sau đó các VPC khác **peer** với Shared Services VPC (A, B, C đều peer riêng).
- VPC peering không bắc cầu nên A, B, C không truy cập thẳng được data center. Nhưng vì dịch vụ đã được sao chép (hoặc có proxy chuyển request về on-premises), A truy cập được qua Shared Services VPC.
- Kết quả: không cần dựng VPN tới on-premises cho từng VPC, chỉ một VPN từ Shared Services VPC, còn lại dùng VPC peering.

**➕ Bổ sung**
Có Transit Gateway thì đơn giản hơn nhiều: không cần sao chép hay proxy.

**Hiểu sâu hơn**
Mẫu cũ trước khi có TGW: đặt VPN ở một VPC trung tâm, các VPC khác peer vào. Peering không bắc cầu nên VPC con **không** tới thẳng on-premises, chỉ tới được thứ nằm trong Shared Services VPC (bản sao dịch vụ, proxy, DNS, AD). Phù hợp khi chỉ cần một số dịch vụ chung.

**Ví dụ**
```
VPC A, B, C --peering--> Shared Services VPC --VPN--> Data center
A gọi AD/DNS đặt trong Shared VPC: OK
A gọi trực tiếp 192.168.1.10 on-prem: KHÔNG
```

**Tình huống thi**
Nhiều VPC cần dùng Active Directory và DNS chung, đã có VPN tới on-premises ở một VPC, chưa muốn dùng TGW. Đáp án: Shared Services VPC chạy AD/DNS (hoặc Route 53 Resolver rules) + peering. Sai: kỳ vọng route qua peering tới on-premises.

**Bẫy thường gặp**
- Đây là mẫu cũ. Đề mới thường chấp nhận TGW là đáp án tốt hơn cho "nhiều VPC + on-premises".

---

## Bài 180 – AWS Client VPN

### Slide 785 · AWS Client VPN
![Slide 785](images/slide-0785.png)

**🎙️ Theo bài giảng**
- Client VPN cho bạn nối từ máy tính, dùng **OpenVPN**, vào mạng private trong AWS và cả on-premises.
- Cài phần mềm trên máy, kết nối qua internet công cộng thẳng vào VPC, rồi truy cập EC2 bằng IP private.
- Nếu đã bật site-to-site VPN thì qua Client VPN còn truy cập được tài nguyên trong data center.

**➕ Bổ sung**
Client VPN dành cho từng người dùng, khác Site-to-Site VPN là nối cả hai mạng.

**Hiểu sâu hơn**
Client VPN là dịch vụ VPN managed, scale tự động, dựa trên OpenVPN. Bạn tạo **Client VPN endpoint**, **associate** nó với một hoặc nhiều subnet (mỗi AZ một subnet để HA), thêm **authorization rule** (ai được vào CIDR nào) và **route** (mạng đích). Xác thực bằng: Active Directory, mutual certificate, hoặc SAML (federated).

**Ví dụ**
```
Laptop (OpenVPN) -> Client VPN endpoint -> ENI trong subnet -> EC2 private
Authorization rule: CIDR 10.0.0.0/16, group "dev-team"
```

**Tình huống thi**
Nhân viên làm từ xa cần truy cập EC2 private, đăng nhập bằng Okta SAML. Đáp án: Client VPN endpoint với xác thực SAML. Sai: Site-to-Site VPN (cho site, không cho người dùng), Direct Connect.

**Bẫy thường gặp**
- Client VPN: người dùng. Site-to-Site VPN: mạng. Đừng nhầm.
- Quên authorization rule và route là lý do phổ biến khiến kết nối được nhưng không vào được tài nguyên.

---

### Slide 786 · Client VPN – Peered VPC
![Slide 786](images/slide-0786.png)

**🎙️ Theo bài giảng**
- Với VPC peering, chỉ cần tạo một Client VPN connection vào một VPC (VPC-A); nhờ peering truy cập được tài nguyên ở VPC-B thông qua Client VPN endpoint ở VPC-A.

**➕ Bổ sung**
Cần route và authorization rule phù hợp.

**Hiểu sâu hơn**
Client VPN endpoint ở VPC-A. Muốn vào VPC-B đã peer với A, thêm route trong endpoint tới CIDR của B (target là subnet được associate) và authorization rule. Thêm route trong VPC-B trỏ về dải client CIDR qua peering, và mở SG.

**Ví dụ**
```
Endpoint route table: 10.1.0.0/16 (VPC-B) -> subnet-xxx (VPC-A)
Authorization rule : 10.1.0.0/16 cho group "dev"
VPC-B route        : <client CIDR 172.16.0.0/22> -> pcx-AB
```

**Tình huống thi**
Người dùng đăng nhập Client VPN ở VPC-A nhưng không vào được VPC-B (peered). Thiếu gì? Route và authorization rule trong endpoint cho CIDR B, route trả về trong B cho dải client. Peering sẵn sàng chưa đủ.

**Bẫy thường gặp**
- Client VPN dùng NAT mặc định (SNAT sang IP ENI) nên route trả về thường tự đúng. Kiểm tra theo thiết kế của bạn.

---

### Slide 787 · Client VPN – Access to On-Premises
![Slide 787](images/slide-0787.png)

**🎙️ Theo bài giảng**
- Nếu đã bật site-to-site VPN hoặc Direct Connect, có Client VPN endpoint ở VPC-A thì truy cập được tài nguyên on-premises. Traffic phải đi qua AWS để tới data center.

**➕ Bổ sung**
Cần route tới dải on-premises trong Client VPN endpoint.

**Hiểu sâu hơn**
Client VPN truy cập on-premises như bình thường: gói đi qua endpoint vào VPC rồi theo route VGW/DXGW. Cần ba điều: (1) route trong endpoint tới CIDR on-premises, (2) authorization rule, (3) on-premises có route về dải client CIDR (hoặc dựa vào NAT của Client VPN).

**Ví dụ**
```
aws ec2 create-client-vpn-route --client-vpn-endpoint-id cvpn-1 \
  --destination-cidr-block 192.168.0.0/16 \
  --target-vpc-subnet-id subnet-abc
```

**Tình huống thi**
Nhân viên từ xa cần truy cập ứng dụng nội bộ ở data center đã có Direct Connect vào VPC. Đáp án: Client VPN endpoint + route tới dải on-premises. Sai: tạo thêm DX hay VPN cho từng nhân viên.

**Bẫy thường gặp**
- Client CIDR không được overlap với VPC hay on-premises.
- Nếu on-premises không có route về client CIDR, gói đi nhưng phản hồi không về.

---

### Slide 788 · Client VPN – Internet Access
![Slide 788](images/slide-0788.png)

**🎙️ Theo bài giảng**
- Client VPN còn cho truy cập internet, nên là một endpoint cho mọi thứ.
- Trường hợp VPC có hai public subnet và internet gateway: tạo Client VPN endpoint nối vào hai public subnet; có route ra internet qua internet gateway. Người dùng vừa truy cập tài nguyên VPC, vừa ra internet qua VPC.
- Nếu có cả private và public subnet thì dùng thiết bị NAT (ví dụ NAT gateway), kiến trúc tương tự.

**➕ Bổ sung**
Dùng khi công ty muốn mọi traffic của nhân viên đi qua điểm ra chung (full tunnel) để kiểm soát. Thêm route `0.0.0.0/0` vào Client VPN endpoint; với private subnet thì mỗi AZ một NAT Gateway.

**Hiểu sâu hơn**
Với **full tunnel**, mọi traffic của client (kể cả internet) đi qua VPN, nên công ty kiểm soát và log tập trung. **Split tunnel** chỉ đẩy route tới VPC qua VPN, traffic internet đi thẳng từ máy; tiết kiệm băng thông. Cấu hình bằng cờ `--split-tunnel`.

**Ví dụ**
```
Endpoint route: 0.0.0.0/0 -> subnet public (có IGW)
Authorization rule: 0.0.0.0/0 cho group "all"
```
Nếu subnet private: route `0.0.0.0/0` của subnet đó trỏ NAT Gateway.

**Tình huống thi**
Yêu cầu: mọi traffic của nhân viên từ xa phải đi qua điểm ra internet có IP cố định của công ty để partner whitelist. Đáp án: Client VPN full tunnel + NAT Gateway có Elastic IP. Sai: split tunnel (traffic internet ra bằng IP nhà nhân viên).

**Bẫy thường gặp**
- Full tunnel tăng traffic qua AWS và phí NAT.
- Phải thêm authorization rule `0.0.0.0/0` thì mới ra internet được.

---

### Slide 789 · Client VPN – Transit Gateway
![Slide 789](images/slide-0789.png)

**🎙️ Theo bài giảng**
- Nếu có Transit Gateway: ngoài VPC peering, các VPC khác nối qua TGW thì dùng Client VPN truy cập VPC-B và C qua TGW.

**➕ Bổ sung**
**Hiểu sâu hơn**
Associate subnet của Client VPN endpoint trong một VPC đã gắn TGW. Mọi VPC khác trên TGW (theo route table TGW) truy cập được qua endpoint. Một endpoint phục vụ nhiều VPC mà không cần peering.

**Ví dụ**
```
Client -> Client VPN endpoint (VPC-A) -> TGW -> VPC-B, VPC-C
Endpoint route: 10.2.0.0/16 -> subnet VPC-A; VPC-A route: 10.2.0.0/16 -> tgw
```

**Tình huống thi**
Nhân viên cần truy cập 20 VPC bằng một endpoint, đã có TGW. Đáp án: Client VPN endpoint trong một VPC attach TGW, thêm route và authorization rule. Sai: một endpoint cho từng VPC.

**Bẫy thường gặp**
- Route table TGW phải cho phép VPC chứa endpoint tới VPC đích và ngược lại.

---

### Slide 790 · Client VPN – Transit Gateway (Direct Connect, VPN)
![Slide 790](images/slide-0790.png)

**🎙️ Theo bài giảng**
- TGW cũng nối được với data center. Nếu có Direct Connect hoặc site-to-site VPN thì truy cập mọi thứ qua Client VPN và TGW.
- Tổng kết: Client VPN chỉ cung cấp kết nối private vào AWS, nên mọi kiến trúc mạng trên AWS đều dùng được với Client VPN.

**➕ Bổ sung**
**Hiểu sâu hơn**
TGW nối được VPC, VPN, DX (qua DXGW). Client VPN đứng trước TGW sẽ đi được vào tất cả. Client VPN không thay đổi mô hình mạng của bạn, chỉ là cửa vào cho người dùng.

**Ví dụ**
```
Laptop -> Client VPN -> VPC-A -> TGW -> Site-to-Site VPN / DX -> Data center
```

**Tình huống thi**
Đã có TGW nối VPC và data center. Nhân viên cần truy cập tất cả với một cổng duy nhất. Đáp án: Client VPN endpoint trong VPC gắn TGW. Sai: tạo VPN riêng cho từng người, hoặc dùng Verified Access (cho từng ứng dụng, không phải mạng).

**Bẫy thường gặp**
| Nhu cầu | Chọn |
|---|---|
| Truy cập mạng cho người dùng | Client VPN |
| Truy cập ứng dụng web, zero trust | Verified Access |
| Nối hai mạng | Site-to-Site VPN / DX |

---

## Bài 181 – VPC - Verified Access

### Slide 791 · AWS Verified Access
![Slide 791](images/slide-0791.png)

**🎙️ Theo bài giảng**
- Câu hỏi: làm sao cho nhân viên truy cập ứng dụng nội bộ mà không cần VPN?
- Mỗi request đều được kiểm tra: người dùng là ai và thiết bị có "khỏe" (healthy) không.
- Người dùng nằm trong **IAM Identity Center** hoặc nhà cung cấp danh tính **OIDC** bất kỳ. Thiết bị được kiểm tra bởi bên thứ ba như **Jamf, CrowdStrike, JumpCloud**.
- Quyền được cấp **theo từng ứng dụng**, không phải cả mạng. Với VPN truy cập được cả VPC; còn Verified Access chỉ một ứng dụng, một ALB cụ thể, nên an toàn hơn nhiều.
- Mọi request đều được ghi log.

**➕ Bổ sung**

| | Client VPN | Verified Access |
|---|---|---|
| Quyền | Cả mạng VPC | Từng ứng dụng |
| Kiểm tra thiết bị | Không | Có (trust provider) |
| Cần client VPN | Có | Không (dùng trình duyệt) |

**Mẹo thi:** "Zero trust, không VPN, kiểm tra tình trạng thiết bị" → Verified Access.

**Hiểu sâu hơn**
Verified Access thực hiện **zero trust** cho ứng dụng nội bộ. Thành phần: **trust provider** (danh tính: IAM Identity Center/OIDC; thiết bị: Jamf, CrowdStrike, JumpCloud), **instance**, **group** và **endpoint** (trỏ tới ALB, NLB hoặc ENI của ứng dụng), cùng **access policy** viết bằng ngôn ngữ **Cedar**. Mỗi request được đánh giá lại.

**Ví dụ**
```
permit(principal, action, resource)
when {
  context.idc.groups.contains("hr-team") &&
  context.crowdstrike.assessment.overall > 80
};
```

**Tình huống thi**
Nhân viên truy cập ứng dụng web nội bộ từ máy cá nhân, yêu cầu không dùng VPN, phải đúng nhóm AD và máy đạt chuẩn bảo mật. Đáp án: Verified Access. Sai: Client VPN (cấp quyền cả mạng, không kiểm tra thiết bị), CloudFront signed URL (không kiểm tra thiết bị).

**Bẫy thường gặp**
- Dùng để cấp quyền theo từng ứng dụng, không phải truy cập mạng chung. Tên thuộc tính trong policy Cedar phụ thuộc trust provider, ví dụ trên chỉ để minh họa.
- Thiết bị cần agent của trust provider thiết bị.

---

## Bài 182 – Direct Connect

### Slide 792 · Direct Connect
![Slide 792](images/slide-0792.png)

**🎙️ Theo bài giảng**
- Direct Connect cung cấp kết nối **riêng, private** từ mạng từ xa vào VPC. Kết nối này phải được dựng giữa data center và các **Direct Connect location** của AWS.
- Vì là kết nối private nên đắt hơn tự chạy giải pháp VPN.
- Truy cập dịch vụ AWS thông qua **VIF**.
- Hoàn toàn bỏ qua ISP, nên giảm chi phí mạng công cộng, tăng băng thông và độ ổn định.
- **Mặc định không dự phòng**: phải dựng một Direct Connect thứ hai để failover, hoặc dùng VPN làm failover (cũng rất phổ biến).

**➕ Bổ sung**
Thời gian thiết lập thường vài tuần đến hơn một tháng.

**Hiểu sâu hơn**
Direct Connect (DX) là sợi cáp quang từ router của bạn tới router của AWS đặt trong một colocation facility. Dữ liệu không đi qua internet nên độ trễ ổn định, băng thông cao, và phí truyền dữ liệu ra (DTO) thường rẻ hơn internet. Nhưng DX không tự mã hóa và không có dự phòng.

**Ví dụ**
Công ty tài chính chuyển 20 TB dữ liệu mỗi ngày về AWS, VPN ở 1,25 Gbps không đủ và độ trễ dao động. Họ thuê DX 10 Gbps tại location gần nhất, thêm DX thứ hai ở location khác để dự phòng.

**Tình huống thi**
Cần băng thông ổn định, độ trễ thấp và nhất quán, khối lượng dữ liệu lớn và liên tục. Đáp án: Direct Connect. Sai: Site-to-Site VPN (qua internet, tối đa khoảng 1,25 Gbps mỗi tunnel), Snowball (một lần, không liên tục).

**Bẫy thường gặp**
| | Direct Connect | Site-to-Site VPN |
|---|---|---|
| Thời gian triển khai | Tuần đến tháng | Vài phút |
| Mã hóa mặc định | Không | Có (IPsec) |
| Dự phòng | Phải tự làm | 2 tunnel |
| Độ trễ | Ổn định | Biến động |

---

### Slide 793 · Direct Connect – Virtual Interfaces (VIF)
![Slide 793](images/slide-0793.png)

**🎙️ Theo bài giảng**
- **Public VIF**: kết nối tới endpoint public của AWS (S3 bucket, EC2 service, mọi thứ của AWS).
- **Private VIF**: kết nối tới tài nguyên private trong VPC (EC2, ALB...).
- **Transit VIF**: kết nối tài nguyên trong VPC thông qua Transit Gateway.
- VPC interface endpoint truy cập được qua Private VIF.

**➕ Bổ sung**
**Mẹo thi:** "Tới S3 từ on-premises, IP public" → Public VIF. "Tới EC2 trong VPC" → Private VIF. "Nhiều VPC qua TGW" → Transit VIF.

**Hiểu sâu hơn**
VIF là một "kênh logic" (VLAN + BGP session) chạy trên cáp DX vật lý. Một DX connection mang được nhiều VIF. Mỗi VIF dùng BGP để quảng bá route.
- **Public VIF**: tới dịch vụ public của AWS (S3, DynamoDB, SQS...) bằng IP public. Không vào VPC.
- **Private VIF**: tới một VPC qua VGW hoặc tới nhiều VPC qua DXGW.
- **Transit VIF**: tới TGW qua DXGW.

**Ví dụ**
| Cần tới | VIF |
|---|---|
| S3 qua IP public của AWS | Public |
| EC2/RDS trong một VPC | Private |
| Nhiều VPC qua TGW | Transit |

**Tình huống thi**
Data center cần ghi dữ liệu lên S3 qua DX, không qua internet. Đáp án: Public VIF (hoặc Private VIF + Interface Endpoint S3). Sai: Private VIF + Gateway Endpoint (không đi qua DX).

**Bẫy thường gặp**
- Private VIF tới VGW chỉ phục vụ một VPC; muốn nhiều VPC/region dùng DXGW.
- Một connection có số VIF giới hạn, kiểm tra quota khi thiết kế.

---

### Slide 794 · Direct Connect Diagram
![Slide 794](images/slide-0794.png)

**🎙️ Theo bài giảng**
- Sơ đồ: region, data center, và Direct Connect location có **AWS cage** (chứa Direct Connect endpoint) và **customer/partner cage** (chứa router của khách hoặc đối tác). Tại data center có router/firewall của khách.
- **Private VIF** (màu xanh dương): customer router → partner router → Direct Connect endpoint → virtual private gateway → private subnet và EC2.
- Muốn tới dịch vụ AWS public như Glacier hay S3 thì dùng **Public VIF**: đi cùng đường tới Direct Connect endpoint rồi vào thẳng dịch vụ AWS.

**➕ Bổ sung**
Hai VIF đi trên hai VLAN khác nhau.

**Hiểu sâu hơn**
Đường đi vật lý: router data center -> (qua đối tác/ISP nếu cần) -> cage của khách hoặc đối tác trong DX location -> cross-connect -> router DX của AWS -> backbone AWS -> region. Cross-connect là sợi cáp nối nội bộ trong colocation.

**Ví dụ**
```
Data center router -- Partner/telco -- Customer cage ==X-connect== AWS Direct Connect endpoint
                                                             |-- Private VIF -> VGW -> VPC
                                                             `-- Public VIF  -> S3, DynamoDB
```
Hai VIF dùng chung một cáp nhưng khác VLAN ID và khác BGP session.

**Tình huống thi**
Công ty không có sẵn thiết bị trong DX location. Cách tiếp cận? Dùng **Direct Connect Partner** để kéo kết nối tới DX location (hosted connection hoặc dedicated qua đối tác). Không có cách nào "đặt DX vào thẳng data center" nếu không đi qua location.

**Bẫy thường gặp**
- DX location không phải là region AWS, chỉ là điểm kết nối vào backbone.
- Mỗi DX location nối tới một hoặc nhiều region gần nó.

---

### Slide 795 · Direct Connect – Connection Types
![Slide 795](images/slide-0795.png)

**🎙️ Theo bài giảng**
- **Dedicated Connections**: từ 1 Gbps tới 400 Gbps. Cổng ethernet vật lý dành riêng cho một khách. Yêu cầu gửi cho AWS trước, rồi AWS Direct Connect Partner hoàn tất.
- **Hosted Connections**: từ 50 Mbps tới 25 Gbps. Yêu cầu gửi qua AWS Direct Connect Partner. Có thể thêm hoặc bớt dung lượng theo nhu cầu.
- Dựng kết nối mới thường mất hơn một tháng, cần lưu ý.

**➕ Bổ sung**

| | Dedicated | Hosted |
|---|---|---|
| Tốc độ | 1 Gbps đến 400 Gbps | 50 Mbps đến 25 Gbps |
| Cổng | Cổng ethernet vật lý riêng | Đối tác chia nhỏ băng thông |
| Đặt qua | Yêu cầu AWS, đối tác hoàn tất | Đối tác Direct Connect |
| Thay đổi dung lượng | Khó hơn | Thêm hoặc bớt theo nhu cầu |

**Mẹo thi:** "Cần nhanh, băng thông nhỏ (50 Mbps)" → Hosted. Trong lúc chờ DX, dùng VPN làm cầu nối.

**Hiểu sâu hơn**
- **Dedicated**: bạn có cổng vật lý riêng trên router AWS (1, 10, 100 Gbps, nay cả 400 Gbps). Phù hợp tải lớn và ổn định.
- **Hosted**: đối tác DX cấp cho bạn một phần băng thông (từ 50 Mbps) trên hạ tầng của họ. Hợp khi cần nhỏ, nhanh, hoặc điều chỉnh linh hoạt.

**Ví dụ**
Chi nhánh nhỏ cần 200 Mbps tới AWS và có thể tăng sau: Hosted. Trung tâm dữ liệu chính cần 10 Gbps liên tục: Dedicated.

**Tình huống thi**
Cần kết nối trong vài ngày trong khi chờ DX dedicated (mất tuần), băng thông thấp. Đáp án: bắt đầu với VPN, hoặc Hosted Connection qua đối tác nếu có sẵn. Sai: mong đợi dedicated có sẵn ngay.

**Bẫy thường gặp**
- Hosted connection cung cấp **một VIF** mỗi kết nối (theo mô hình hosted VIF); dedicated có nhiều VIF hơn. Kiểm tra tài liệu khi cần con số chính xác.
- Tăng băng thông dedicated cần kết nối mới hoặc LAG; không đổi tại chỗ.

---

### Slide 796 · Direct Connect – Encryption
![Slide 796](images/slide-0796.png)

**🎙️ Theo bài giảng**
- Mặc định dữ liệu trên Direct Connect **không mã hóa** nhưng là private vì đi trên đường riêng.
- Muốn mã hóa thì dùng Direct Connect kết hợp **VPN** để có kết nối private mã hóa IPsec.
- VPN chạy trên Direct Connect dùng **Public VIF**. Cho mức bảo mật thêm nhưng thiết lập phức tạp hơn một chút.
- Ví dụ: có kết nối giữa data center và VPC, thiết lập VPN connection trên đó để mã hóa toàn bộ dữ liệu.

**➕ Bổ sung**
Có thể dùng MACsec ở một số loại cổng (khi cần mã hóa lớp 2); đề thường chờ đáp án "VPN over DX".

**Mẹo thi:** "DX phải mã hóa dữ liệu truyền" → VPN over DX (Public VIF).

**Hiểu sâu hơn**
DX là private nhưng không mã hóa. Hai cách mã hóa:
1. **IPsec VPN over DX** (qua Public VIF hoặc Transit VIF với TGW): mã hóa end-to-end ở lớp 3. Hiệu suất thấp hơn do overhead IPsec.
2. **MACsec** (lớp 2): mã hóa giữa router của bạn và router AWS trên dedicated connection tốc độ cao (10/100/400 Gbps), hiệu năng gần line rate.

**Ví dụ**
```
Router on-prem ==IPsec tunnel== qua DX Public VIF ==> VPN endpoint AWS (VGW/TGW)
```
Dùng VPN trên DX làm đường chính thì vẫn ổn định hơn VPN qua internet, vì phần mạng là DX.

**Tình huống thi**
Quy định bắt buộc dữ liệu mã hóa khi truyền, đã có Direct Connect, cần tuân thủ nhanh. Đáp án: VPN IPsec chạy trên DX. Sai: "DX tự mã hóa" (không), hay S3 SSE (mã hóa lưu trữ, không phải truyền).

**Bẫy thường gặp**
- Không nhầm: mã hóa **at rest** (SSE, KMS) khác mã hóa **in transit**.
- MACsec chỉ có trên một số loại cổng/location.

---

### Slide 797 · Direct Connect – Link Aggregation Groups (LAG)
![Slide 797](images/slide-0797.png)

**🎙️ Theo bài giảng**
- LAG gộp các kết nối Direct Connect có sẵn thành một kết nối logic lớn hơn, để tăng tốc và có failover.
- Gộp tối đa **4 kết nối**, chế độ active-active. Có thể thêm kết nối dần dần (1, 2... tới 4).
- Ví dụ: một Direct Connect location có kết nối 1 và 2 → gộp thành LAG. Ở location khác có thể tạo LAG thứ hai.
- Mọi kết nối trong LAG phải là dedicated connection, **cùng băng thông**, và kết thúc tại **cùng một Direct Connect endpoint**.
- Đặt được số kết nối tối thiểu để LAG hoạt động; mặc định là 1.

**➕ Bổ sung**
**Mẹo thi:** LAG không giúp chịu lỗi một location. Muốn chịu lỗi cả location thì dùng nhiều DX location khác nhau.

**Hiểu sâu hơn**
LAG dùng giao thức LACP để gộp nhiều cổng vật lý thành một liên kết logic. Băng thông tổng = tổng các cổng. Có thể đặt `minimumLinks` để LAG chỉ "up" khi còn ít nhất N cổng, tránh việc chạy thiếu băng thông mà không báo.

**Ví dụ**
4 x 10 Gbps trong một LAG = 40 Gbps, cùng một DX location. Nếu cần 40 Gbps nhưng chịu lỗi cả location, dùng hai LAG ở hai location khác nhau.

**Tình huống thi**
Cần thêm băng thông cho DX hiện tại (10 Gbps) lên 20 Gbps ở cùng location với mức độ nỗ lực thấp. Đáp án: thêm một DX 10 Gbps và gộp thành LAG. Sai: mua link thứ hai ở location khác và mong tự cộng băng thông (LAG chỉ trong cùng endpoint).

**Bẫy thường gặp**
- LAG tăng băng thông và chịu lỗi **cổng**, không chịu lỗi **location**.
- Tất cả kết nối trong LAG cùng tốc độ, cùng location.

---

### Slide 798 · Direct Connect Gateway
![Slide 798](images/slide-0798.png)

**🎙️ Theo bài giảng**
- Muốn dựng Direct Connect tới một hoặc nhiều VPC ở nhiều region khác nhau (cùng hoặc khác account) thì phải dùng **Direct Connect Gateway**, vì tạo kết nối tới từng region sẽ không scale.
- Cách làm: dựng Direct Connect vào một region cụ thể, nối private VIF tới Direct Connect gateway; gateway này nói chuyện với private VIF của từng VPC, cho phép kết nối Direct Connect tới nhiều region và nhiều VPC.

**➕ Bổ sung**
Hai VPC không được có CIDR trùng khi cùng gắn vào gateway.

**Hiểu sâu hơn**
DXGW là tài nguyên toàn cầu, cho phép một private VIF (hoặc transit VIF) tiếp cận VPC ở **nhiều region và nhiều account**. Bạn **associate** VGW (hoặc TGW) với DXGW, đặt allowed prefixes. DXGW không chuyển traffic giữa các VPC với nhau.

**Ví dụ**
```
Data center -- DX (Tokyo) -- Private VIF -- DXGW -- VGW VPC us-east-1
                                                \-- VGW VPC eu-west-1
```
VPC trong DXGW không được có CIDR overlap nhau.

**Tình huống thi**
Công ty cần một DX duy nhất tới VPC ở 3 region khác nhau, nhiều account. Đáp án: DX + private VIF + DXGW. Sai: nhiều private VIF tới từng VGW (tốn VIF, không scale), hay VPC peering cross-region (không phục vụ on-premises).

**Bẫy thường gặp**
- DXGW không cho VPC-VPC nói chuyện; muốn vậy dùng TGW hoặc peering.
- CIDR VPC phải không trùng nhau (và với on-premises).

---

### Slide 799 · Direct Connect Gateway + Transit Gateway
![Slide 799](images/slide-0799.png)

**🎙️ Theo bài giảng**
- Direct Connect Gateway cũng dùng được với Transit Gateway. TGW nối nhiều VPC, VPN connection và Direct Connect connection.
- Để nối TGW với Direct Connect thì phải đi qua một Direct Connect gateway.

**➕ Bổ sung**
Qua **Transit VIF**. Data center cũng có thể thêm VPN dự phòng.

**Hiểu sâu hơn**
Dùng **Transit VIF** từ DX tới DXGW, rồi associate DXGW với TGW. TGW là hub nối VPC (cùng region với nó) và có thể peering với TGW khác. Cách này thay cho nhiều private VIF.

**Ví dụ**
```
DC -- DX -- Transit VIF -- DXGW -- TGW -- VPC1, VPC2, VPC3
```
Khi associate, khai báo **allowed prefixes** (CIDR AWS quảng bá về on-premises). Dùng nhiều Transit VIF/DX cho dự phòng.

**Tình huống thi**
Công ty có 40 VPC trong 8 account, cần một DX chung và kiểm soát route tập trung. Đáp án: DX + Transit VIF + DXGW + TGW (+ RAM). Sai: private VIF cho từng VPC (không scale), hoặc DXGW trực tiếp tới 40 VGW (vẫn khó quản lý và không kiểm soát route VPC-VPC).

**Bẫy thường gặp**
| VIF | Nối tới |
|---|---|
| Private | VGW hoặc DXGW -> VGW |
| Transit | DXGW -> TGW |
| Public | Dịch vụ public AWS |

---

## Bài 183 – On-Premise Redundant Connections

### Slide 800 · Site-to-Site Active-Active Connection
![Slide 800](images/slide-0800.png)

**🎙️ Theo bài giảng**
- Làm sao để kết nối giữa data center và AWS dự phòng? Với VPN dùng setup **active-active**.
- Hai data center (1 và 2), mỗi nơi nối vào AWS bằng một VPN connection riêng, và hai data center cũng nối với nhau bằng mạng nội bộ.
- Nếu VPN connection đầu tiên hỏng, mạng route từ data center 1 sang data center 2 rồi vào AWS qua VPN còn lại, và ngược lại.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mỗi Site-to-Site VPN có hai tunnel nhưng nếu cả hai kết thúc ở **một** thiết bị on-premises thì thiết bị đó là điểm lỗi duy nhất. Cách khắc phục: hai CGW (hai thiết bị, thường ở hai data center), mỗi CGW một VPN connection. Với BGP, hai đường đều active, route có thể được cân bằng hoặc ưu tiên bằng AS path/MED.

**Ví dụ**
```
DC1 router -- VPN1 (2 tunnel) --\
                                  VGW/TGW -- VPC
DC2 router -- VPN2 (2 tunnel) --/
DC1 <-- mạng nội bộ --> DC2
```

**Tình huống thi**
Cần VPN chịu được hỏng một router khách hàng và một tunnel. Đáp án: hai CGW, hai VPN connection, BGP. Sai: một CGW với hai tunnel (hỏng CGW là mất tất cả), hay chỉ thêm một tunnel vào cùng thiết bị.

**Bẫy thường gặp**
- Dùng BGP để failover tự động; route tĩnh cần cơ chế khác.
- Để active-active thật sự cần ECMP (với TGW), nếu không chỉ một đường mang tải.

---

### Slide 801 · Direct Connect – High Availability (nhiều DX location)
![Slide 801](images/slide-0801.png)

**🎙️ Theo bài giảng**
- Tương tự với Direct Connect: hai Direct Connect connection ở hai data center, nối với nhau bằng mạng nội bộ. Nếu một Direct Connect location hỏng thì data center đó vẫn vào AWS qua location còn lại.

**➕ Bổ sung**
HA cao nhất: nhiều kết nối ở nhiều Direct Connect location. Nhiều kết nối ở cùng location thì vẫn là điểm lỗi duy nhất của location đó.

**Hiểu sâu hơn**
Mức chịu lỗi của DX tăng dần: một kết nối (không HA) -> hai kết nối cùng location (chịu lỗi thiết bị) -> hai location (chịu lỗi cả location). Mô hình "maximum resiliency" của AWS khuyến nghị 2 kết nối tại mỗi một trong hai location.

**Ví dụ**
```
DC-A -- DX location 1 --\
                          AWS Region
DC-B -- DX location 2 --/
```
Dùng BGP cho failover; có thể bật BFD để phát hiện lỗi nhanh.

**Tình huống thi**
Ứng dụng quan trọng yêu cầu kết nối on-premises không bao giờ bị gián đoạn khi một DX location hỏng. Đáp án: ít nhất hai DX ở hai location khác nhau (tốt hơn là mỗi location hai kết nối). Sai: một DX 100 Gbps, LAG cùng location.

**Bẫy thường gặp**
- Hai kết nối cùng location vẫn chung rủi ro location (điện, cháy).
- HA cao nhất tốn nhiều tiền nhất; đề thường kết hợp ràng buộc chi phí.

---

### Slide 802 · Direct Connect – High Availability (DX + VPN backup)
![Slide 802](images/slide-0802.png)

**🎙️ Theo bài giảng**
- Có thể kết hợp: hybrid với **VPN backup**. Các data center nối với nhau và với AWS qua cả VPN lẫn Direct Connect. Nếu một đường hỏng thì có route failover qua data center 1 hoặc 2.

**➕ Bổ sung**
Phương án rẻ hơn: Direct Connect chính + VPN dự phòng; khi sự cố chấp nhận băng thông và độ trễ kém hơn.

| Mục tiêu | Phương án |
|---|---|
| HA cao nhất | 2 DX ở 2 location (mỗi location 2 kết nối nếu cần) |
| HA rẻ | 1 DX + VPN backup |
| Chỉ VPN | 2 data center active-active, hoặc 2 tunnel |

**Hiểu sâu hơn**
DX + VPN backup: chạy BGP trên cả hai; AWS ưu tiên route từ DX hơn VPN khi cùng prefix. Khi DX hỏng, traffic tự chuyển sang VPN. Tiết kiệm hơn hai DX nhưng khi failover băng thông và độ trễ kém hơn, và VPN qua internet.

**Ví dụ**
```
On-prem --DX (chính)--> VGW/TGW --> VPC
On-prem --VPN (dự phòng)--> VGW/TGW
```
Với TGW nên dùng BGP, kiểm tra thứ tự ưu tiên route.

**Tình huống thi**
Muốn failover cho DX với chi phí thấp nhất, chấp nhận hiệu năng giảm khi sự cố. Đáp án: Site-to-Site VPN backup. Sai: hai DX thêm (đắt), Client VPN (dành cho người dùng).

**Bẫy thường gặp**
- Nếu yêu cầu "băng thông không giảm khi failover" thì VPN không đủ; cần DX thứ hai.
- VPN backup nên chạy cùng prefix để failover tự động.

---

### Slide 803 · Direct Connect Gateway – SiteLink
![Slide 803](images/slide-0803.png)

**🎙️ Theo bài giảng**
- Tính năng **SiteLink** của Direct Connect gateway cho dữ liệu đi từ một Direct Connect location sang location khác, **bỏ qua các AWS region**.
- Use case: tạo kết nối mạng private giữa các data center on-premises bằng cách nối chúng vào các Direct Connect location; dữ liệu đi theo đường nhanh nhất giữa các location.
- Ví dụ: hai data center ở hai nơi trên thế giới, mỗi nơi có router, nối với các Direct Connect location khác nhau; phía AWS tạo Direct Connect gateway. Bật SiteLink thì traffic đi từ data center A qua Direct Connect, gateway, một Direct Connect khác, tới router data center B mà không đi qua AWS region.

**➕ Bổ sung**
Cần bật SiteLink trên private VIF hoặc transit VIF.

**Hiểu sâu hơn**
Bình thường traffic giữa hai data center qua DX phải vào AWS region rồi ra lại. **SiteLink** cho traffic đi thẳng giữa hai DX location trên backbone AWS, theo đường ngắn nhất, không vào region. Tính phí theo giờ và theo GB riêng.

**Ví dụ**
```
DC Tokyo -- DX Tokyo -- DXGW (SiteLink) -- DX Frankfurt -- DC Frankfurt
```
Không cần VPC trong luồng này.

**Tình huống thi**
Công ty có chi nhánh ở nhiều nước đã có DX, muốn nối chi nhánh với nhau qua mạng AWS mà không dùng VPC hay MPLS. Đáp án: DXGW SiteLink (bật trên private/transit VIF). Sai: VPN giữa chi nhánh (qua internet), TGW peering (cần VPC/TGW).

**Bẫy thường gặp**
- SiteLink không đi qua region nào, nên không xuất hiện trong VPC route.
- Cần bật SiteLink trên VIF và dùng DXGW.

---

## Bài 184 – VPC Flow Logs

### Slide 804 · VPC Flow Logs
![Slide 804](images/slide-0804.png)

**🎙️ Theo bài giảng**
- Flow Logs ghi thông tin traffic IP đi vào các interface của bạn, ở ba mức: VPC, subnet, ENI.
- Giúp giám sát và khắc phục sự cố kết nối trong VPC.
- Gửi dữ liệu tới S3, CloudWatch Logs và Amazon Data Firehose.
- Ghi được cả interface do AWS quản lý: ELB, RDS, ElastiCache, Redshift, WorkSpaces, NAT gateway, Transit Gateway...

**➕ Bổ sung**
**Mẹo thi:** Flow Logs ghi **metadata** (không có nội dung gói tin). Cần xem nội dung gói tin → Traffic Mirroring (bài 185).

**Hiểu sâu hơn**
Flow Logs gom thông tin theo "aggregation interval" (1 phút hoặc 10 phút) rồi phát hành vào nơi lưu. Mỗi bản ghi là một luồng 5-tuple (IP nguồn/đích, port, protocol) và số gói/byte, action (ACCEPT/REJECT). Có thể tạo cho VPC, subnet hoặc ENI.

**Ví dụ**
```
aws ec2 create-flow-logs --resource-type VPC --resource-ids vpc-123 \
  --traffic-type ALL --log-destination-type s3 \
  --log-destination arn:aws:s3:::my-flowlogs
```

**Tình huống thi**
Cần lưu lịch sử traffic mạng để điều tra sau sự cố, giá rẻ, phân tích bằng SQL. Đáp án: Flow Logs vào S3 + Athena. Sai: Traffic Mirroring (đắt, sao chép cả gói tin), CloudTrail (ghi API, không ghi traffic).

**Bẫy thường gặp**
- Flow Logs không bắt traffic tới DNS Amazon, metadata `169.254.169.254`, DHCP, Windows license.
- Không ghi payload. Muốn nội dung gói dùng Traffic Mirroring.

---

### Slide 805 · VPC Flow Logs Syntax
![Slide 805](images/slide-0805.png)

**🎙️ Theo bài giảng**
- Một dòng log có các trường: `version, account-id, interface-id, srcaddr, dstaddr, srcport, dstport, protocol, packets, bytes, start, end, action, log-status`. Đây là metadata về gói tin; không cần học thuộc ở mức tổng quát.
- `srcaddr` và `dstaddr`: giúp nhận ra IP có vấn đề (ví dụ một IP liên tục bị từ chối, có thể IP đó có vấn đề hoặc đang tấn công).
- `srcport` và `dstport`: nhận ra port có vấn đề.
- `action`: ACCEPT hoặc REJECT, cho biết request thành công hay thất bại do SG hoặc NACL.
- Dùng để phân tích mẫu sử dụng, phát hiện hành vi độc hại, quét port...
- Truy vấn Flow Logs: cách tốt nhất là **Athena trên S3**; hoặc **CloudWatch Logs Insights** cho phân tích kiểu streaming.

**➕ Bổ sung**
**Hiểu sâu hơn**
Cách đọc một dòng log (version 2) theo thứ tự trường:
```
2 123456789010 eni-abc 10.0.1.5 203.0.113.9 49152 443 6 20 4249 1620 1620 ACCEPT OK
```
Nghĩa: gói từ `10.0.1.5:49152` tới `203.0.113.9:443`, protocol 6 (TCP), 20 gói, 4249 byte, ACCEPT. Protocol 6 = TCP, 17 = UDP, 1 = ICMP.

**Ví dụ**
Truy vấn Athena tìm top IP bị REJECT:
```sql
SELECT srcaddr, count(*) c FROM vpc_flow_logs
WHERE action='REJECT' GROUP BY srcaddr ORDER BY c DESC LIMIT 10;
```

**Tình huống thi**
Muốn phân tích nhiều TB log, truy vấn ad hoc với chi phí thấp. Đáp án: S3 + Athena (có thể partition theo ngày). Sai: CloudWatch Logs Insights cho khối lượng rất lớn (tốn kém hơn).

**Bẫy thường gặp**
- Có thể dùng **custom format** để thêm trường (`vpc-id`, `pkt-srcaddr`, `flow-direction`, `tcp-flags`).
- `pkt-srcaddr` quan trọng khi đi qua NAT.

---

### Slide 806 · VPC Flow Logs – Troubleshoot SG & NACL issues
![Slide 806](images/slide-0806.png)

**🎙️ Theo bài giảng**
- Xem trường `action`. Nhớ rằng NACL là stateless còn security group là stateful.
- **Request vào**:
  - Inbound REJECT → lỗi do NACL hoặc SG.
  - Inbound ACCEPT nhưng outbound REJECT → chỉ có thể là **NACL**. Lý do: SG là stateful, nếu chiều vào được phép thì chiều ra tự động được phép.
- **Request ra**:
  - Outbound REJECT → NACL hoặc SG.
  - Outbound ACCEPT nhưng inbound REJECT → là **NACL**.

**➕ Bổ sung**

| Hướng | Kết quả log | Nguyên nhân |
|---|---|---|
| Inbound | REJECT | NACL hoặc SG |
| Inbound ACCEPT, Outbound REJECT | | **NACL** |
| Outbound | REJECT | NACL hoặc SG |
| Outbound ACCEPT, Inbound REJECT | | **NACL** |

**Mẹo thi:** Thấy request vào ACCEPT nhưng phản hồi ra REJECT → NACL thiếu rule cho ephemeral port.

**Hiểu sâu hơn**
Logic: SG stateful nên khi chiều vào được ACCEPT thì chiều trả lời tự động được; chỉ NACL (stateless) có thể chặn chiều trả lời. Vì vậy cặp "vào ACCEPT + ra REJECT" chỉ giải thích được bằng NACL.

**Ví dụ**
```
Inbound  ACCEPT  src=1.2.3.4 -> 10.0.1.5:443
Outbound REJECT  src=10.0.1.5:443 -> 1.2.3.4:51514
```
Kết luận: NACL outbound thiếu rule cho ephemeral port 1024-65535.

**Tình huống thi**
Flow Logs thấy request vào bị REJECT. Có thể kết luận gì? Có thể do SG hoặc NACL (không phân biệt được chỉ từ dòng này). Cần xem thêm: nếu SG đã cho phép thì còn lại NACL. Chỉ khi cặp "vào ACCEPT, ra REJECT" mới chắc chắn là NACL.

**Bẫy thường gặp**
- Flow Logs không cho biết "rule nào" chặn, chỉ cho kết quả.
- Kiểm tra cả hai hướng của cùng một luồng.

---

### Slide 807 · VPC Flow Logs – Architectures
![Slide 807](images/slide-0807.png)

**🎙️ Theo bài giảng**
- Flow Logs → CloudWatch Logs → **CloudWatch Contributor Insights** để tìm top 10 IP đóng góp nhiều traffic nhất trong VPC hoặc một ENI.
- Flow Logs → CloudWatch Logs → **metric filter** để tìm SSH hoặc RDP. Nếu SSH/RDP nhiều hơn bình thường thì kích hoạt **CloudWatch alarm** và gửi cảnh báo qua **SNS topic**, vì có thể có chuyện bất thường.
- Flow Logs → **S3 bucket** để lưu trữ, rồi dùng **Athena** phân tích bằng SQL, và trực quan hóa bằng **QuickSight**.

**➕ Bổ sung**
Chọn nhanh: cảnh báo gần thời gian thực → CloudWatch Logs. Phân tích lớn, lưu lâu, chi phí thấp → S3 + Athena.

**Hiểu sâu hơn**
Chọn đích theo mục đích:
| Mục tiêu | Đường đi |
|---|---|
| Cảnh báo gần real-time | Flow Logs -> CloudWatch Logs -> metric filter -> alarm -> SNS |
| Top talker | Flow Logs -> CloudWatch Logs -> Contributor Insights |
| Phân tích lớn, rẻ | Flow Logs -> S3 -> Athena -> QuickSight |
| Đẩy sang SIEM | Flow Logs -> Firehose -> OpenSearch/Splunk |

**Ví dụ**
Metric filter đếm kết nối SSH:
```
[version, account, eni, source, dest, srcport, destport="22", protocol="6", packets, bytes, start, end, action="ACCEPT", status]
```
Alarm khi vượt ngưỡng 100 kết nối trong 5 phút, gửi SNS tới đội bảo mật.

**Tình huống thi**
Phát hiện sớm khi có hoạt động quét port bất thường. Đáp án: CloudWatch Logs metric filter + alarm. Sai: Athena (không cảnh báo), Traffic Mirroring (quá nặng).

**Bẫy thường gặp**
- Athena phân tích theo lô, không cảnh báo thời gian thực.
- CloudWatch Logs đắt hơn S3 khi lưu lâu.

---

### Slide 808 · VPC Flow Logs – with NAT Gateway
![Slide 808](images/slide-0808.png)

**🎙️ Theo bài giảng**
- Tình huống: Flow Logs cho thấy `Action = ACCEPT` với traffic từ IP public vào VPC. Nhưng NAT gateway vốn không nhận traffic từ internet. Vậy NAT gateway có đang nhận traffic vào từ internet không?
- Giải thích: traffic vào được cho phép bởi security group hoặc NACL của NAT gateway, nhưng khi tới NAT gateway thì bị **drop**; bản thân NAT gateway không cho phép traffic đó.
- Cách xác nhận: chạy truy vấn trong CloudWatch Logs Insights.
  - Lọc `dstAddr` có `xxx.xxx` là hai octet đầu của CIDR VPC (tức đích nằm trong VPC) và `srcAddr` là IP public bạn thấy trong log.
  - Cộng `bytes` theo `srcAddr`, `dstAddr`.
- Kết quả: chỉ thấy traffic ở IP private của NAT gateway, không dòng nào khác. Đó là traffic không mời mà đến và đã bị bỏ.

**➕ Bổ sung**
```
filter (dstAddr like 'xxx.xxx' and srcAddr like '<public IP>')
| stats sum(bytes) as bytesTransferred by srcAddr, dstAddr
| limit 10
```

**Hiểu sâu hơn**
Flow Logs ghi ở mức ENI/subnet. Một dòng ACCEPT ở ENI của NAT Gateway nghĩa là SG/NACL cho qua, nhưng NAT Gateway vẫn có thể bỏ gói nếu không có kết nối đang theo dõi (NAT không chấp nhận kết nối do internet khởi tạo). Vì vậy ACCEPT không đồng nghĩa với "đã vào được ứng dụng".

**Ví dụ**
Truy vấn Logs Insights ở slide cho thấy chỉ có luồng tới IP private của NAT Gateway, không có luồng nào tới EC2 phía sau, chứng tỏ gói bị bỏ ở NAT.

**Tình huống thi**
Auditor thấy ACCEPT từ IP lạ tới NAT Gateway và lo bị xâm nhập. Đáp án: kiểm tra có luồng tiếp theo tới instance không (không có = NAT đã bỏ); khẳng định NAT không cho kết nối inbound từ internet. Sai: kết luận bị tấn công thành công, hay chặn bằng cách đổi NAT sang IGW.

**Bẫy thường gặp**
- Dùng custom field `pkt-srcaddr`/`pkt-dstaddr` để thấy IP thật phía sau NAT.
- ACCEPT chỉ nói về SG/NACL, không nói về ứng dụng.

---

## Bài 185 – VPC Traffic Mirroring

### Slide 809 · VPC – Traffic Mirroring
![Slide 809](images/slide-0809.png)

**🎙️ Theo bài giảng**
- Mục đích: bắt và kiểm tra traffic mạng trong VPC theo cách **không xâm lấn**. Traffic được chuyển tới thiết bị bảo mật do bạn quản lý.
- Cần định nghĩa **source** (ENI nguồn cần bắt traffic) và **target** (ENI hoặc Network Load Balancer).
- Ví dụ: EC2 có một ENI, có traffic vào ra. Muốn phân tích thì dựng NLB, phía sau là Auto Scaling group gồm các EC2 chạy phần mềm bảo mật. Bật Traffic Mirroring (có thể kèm filter nếu chỉ cần một phần traffic). Mọi traffic của ENI nguồn được sao sang NLB, còn EC2 nguồn vẫn chạy bình thường và không biết gì.
- Áp dụng cho nhiều source, mỗi source một ENI.
- Source và target ở cùng VPC hoặc khác VPC (khi bật VPC peering).
- Use case: content inspection, threat monitoring, khắc phục sự cố mạng.

**➕ Bổ sung**

| | Flow Logs | Traffic Mirroring |
|---|---|---|
| Dữ liệu | Metadata (IP, port, byte, action) | Bản sao gói tin đầy đủ |
| Mục đích | Audit, phát hiện bất thường | Phân tích sâu, IDS/IPS |

**Hiểu sâu hơn**
Mirroring sao chép gói từ ENI nguồn (chỉ ENI của EC2 Nitro) tới ENI hoặc NLB đích bằng **VXLAN** (UDP 4789). Có **mirror filter** (theo protocol, port, CIDR) để giảm khối lượng. Đích chạy IDS/IPS, công cụ như Suricata hay Zeek.

**Ví dụ**
```
EC2 web (ENI nguồn) -- VXLAN --> NLB -- ASG appliance (Suricata)
Filter: inbound TCP 443 từ 0.0.0.0/0
```
Đích phải mở UDP 4789 trong SG.

**Tình huống thi**
Đội bảo mật cần xem nội dung gói tin của EC2 để phát hiện mã độc, không sửa ứng dụng hay cài agent. Đáp án: Traffic Mirroring + NLB + công cụ IDS. Sai: Flow Logs (chỉ metadata), WAF (chỉ HTTP trước ALB/CloudFront).

**Bẫy thường gặp**
| | Flow Logs | Traffic Mirroring |
|---|---|---|
| Dữ liệu | Metadata | Gói tin đầy đủ |
| Chi phí | Thấp | Cao |
| Cài đặt | Dễ | Cần appliance |

---

## Bài 186 – AWS Network Firewall

### Slide 810 · Network Protection on AWS
![Slide 810](images/slide-0810.png)

**🎙️ Theo bài giảng**
- Tóm tắt các cách bảo vệ mạng đã học:
  - Network ACL.
  - Security group của VPC.
  - **AWS WAF**: bảo vệ trước request độc hại qua HTTP trên các dịch vụ cụ thể.
  - **AWS Shield** và **Shield Advanced**: chống DDoS.
  - **AWS Firewall Manager**: quản lý các rule (WAF, Shield...) trên nhiều account.
- Nhưng nếu muốn bảo vệ cả VPC theo cách tinh vi hơn thì sao?

**➕ Bổ sung**
**Hiểu sâu hơn**
Các lớp bảo vệ mạng hay đặt cạnh nhau, mỗi lớp có tầm khác nhau:
| Lớp | Tác dụng |
|---|---|
| NACL / SG | L3-L4 cơ bản, subnet/instance |
| WAF | L7 (HTTP) tại ALB, CloudFront, API Gateway |
| Shield | DDoS |
| Firewall Manager | Quản lý rule tập trung (WAF, SG, Network Firewall) |
| Network Firewall | L3-L7 cho toàn VPC |

**Tình huống thi**
Cần lọc traffic ra internet theo tên miền cho cả VPC. NACL/SG chỉ theo IP/port. WAF chỉ bảo vệ web tầng ứng dụng đứng trước. Đáp án: Network Firewall (domain filtering), hoặc Route 53 Resolver DNS Firewall nếu chỉ cần chặn ở mức DNS.

**Bẫy thường gặp**
- WAF không áp dụng cho EC2 trực tiếp, chỉ cho ALB, CloudFront, API Gateway, AppSync, v.v.
- Shield Standard miễn phí; Advanced trả phí.

---

### Slide 811 · AWS Network Firewall
![Slide 811](images/slide-0811.png)

**🎙️ Theo bài giảng**
- AWS Network Firewall bảo vệ **toàn bộ VPC** bằng một firewall bao quanh, từ lớp 3 đến lớp 7.
- Kiểm tra mọi hướng: VPC-to-VPC, outbound ra internet, inbound từ internet, và đến/từ Direct Connect và Site-to-Site VPN.
- Bên trong dùng **AWS Gateway Load Balancer**, nhưng thay vì bạn dựng appliance bên thứ ba thì AWS quản lý appliance của nó.
- Rule quản lý tập trung cross-account bằng **AWS Firewall Manager**, áp dụng cho nhiều VPC.

**➕ Bổ sung**
**Hiểu sâu hơn**
Network Firewall chạy theo mô hình **firewall endpoint** đặt trong một subnet riêng (firewall subnet) mỗi AZ. Bạn sửa route table để traffic đi qua endpoint này rồi mới tới đích. Rule dạng stateless (xử lý nhanh, theo thứ tự) và stateful (Suricata, theo dõi kết nối, domain list).

**Ví dụ**
```
Internet -> IGW -> Firewall endpoint (firewall subnet) -> Workload subnet
Route IGW edge: 10.0.1.0/24 -> vpce-firewall
Route workload: 0.0.0.0/0 -> vpce-firewall
```

**Tình huống thi**
Cần IPS và lọc domain cho traffic ra/vào của nhiều VPC, quản lý rule tập trung, không tự dựng appliance. Đáp án: Network Firewall + Firewall Manager. Sai: GWLB + appliance bên thứ ba (nhiều vận hành), SG/NACL (không lọc L7/domain).

**Bẫy thường gặp**
- Phải có firewall subnet riêng, route đúng hai chiều để không bị asymmetric routing.
- Một endpoint mỗi AZ để HA.

---

### Slide 812 · Network Firewall – Fine Grained Controls
![Slide 812](images/slide-0812.png)

**🎙️ Theo bài giảng**
- Hỗ trợ hàng nghìn rule ở mức VPC.
- Lọc theo IP và port, với hàng chục nghìn IP.
- Lọc theo giao thức, ví dụ chặn SMB cho giao tiếp chiều ra.
- Lọc theo domain: chỉ cho traffic ra tới domain `*.mycorp.com` hoặc kho phần mềm bên thứ ba.
- Khớp mẫu tổng quát bằng regex.
- Với traffic khớp rule: allow, drop hoặc alert.
- **Active flow inspection** có khả năng ngăn chặn xâm nhập (intrusion prevention) giống Gateway Load Balancer, nhưng do AWS quản lý hoàn toàn.
- Ví dụ stateful rule `drop ssh any any -> any any` chặn giao thức SSH trên **mọi port**; kể cả SSH dùng port 23 hay 4000 vẫn bị chặn.
- Log gửi tới S3, CloudWatch Logs, Amazon Data Firehose.

**➕ Bổ sung**
Rule dạng này theo cú pháp Suricata.

**Mẹo thi:** Cần lọc theo **tên miền** hoặc IPS cho cả VPC → Network Firewall. Chỉ cần chặn web tầng ứng dụng (SQL injection, XSS) → WAF.

**Hiểu sâu hơn**
Hai loại rule group: **stateless** (khớp từng gói, hành động pass/drop/forward to stateful) và **stateful** (theo kết nối; hỗ trợ domain list, rule Suricata). Rule domain dựa vào SNI của TLS hoặc header Host HTTP, nên áp dụng cho traffic HTTP(S) mà không cần giải mã.

**Ví dụ**
Cho phép ra internet chỉ tới domain công ty:
```
Domain list (allow): .mycorp.com, .github.com
```
Rule Suricata chặn SSH mọi port:
```
drop ssh any any -> any any (msg:"Block SSH"; sid:1001; rev:1;)
```

**Tình huống thi**
Phát hiện SSH chạy trên port lạ (ví dụ 4000) và chặn. Đáp án: Network Firewall stateful rule dựa trên giao thức (`ssh`), không dựa vào port. Sai: NACL/SG chặn port 22 (SSH có thể dùng port khác).

**Bẫy thường gặp**
- Không giải mã TLS mặc định (tính năng TLS inspection có riêng).
- Network Firewall tính phí theo giờ endpoint và theo GB.

---

### Slide 813 · AWS Network Firewall – Architecture
![Slide 813](images/slide-0813.png)

**🎙️ Theo bài giảng**
- Giả sử có nhiều VPC chứa instance, muốn mọi traffic đi qua một **Inspection VPC**. Cần truy cập internet nên có **Egress VPC** (NAT gateway, internet gateway). Có data center nên cần site-to-site VPN và Direct Connect gateway. Trong Inspection VPC đặt AWS Network Firewall.
- Với kiến trúc phức tạp thế này, nghĩ ngay tới **Transit Gateway** đặt ở trung tâm để nối mọi thứ và định tuyến đúng.
- **North-South: VPC ra internet** (qua inspection VPC): instance → TGW; TGW route tới inspection VPC; traffic quay lại TGW; TGW chuyển sang egress VPC; rồi qua internet gateway ra internet.
- **North-South: tới on-premises**: instance → TGW → network firewall qua lại → TGW → VPN connection hoặc Direct Connect gateway.
- **East-West: VPC tới VPC**: instance → TGW → network firewall → TGW → instance đích.
- Mọi thứ đều đi từ TGW tới network firewall để kiểm tra rồi quay lại TGW tới đích cuối.

**➕ Bổ sung**
Lợi ích: một điểm kiểm tra tập trung thay vì đặt firewall ở từng VPC.

**Hiểu sâu hơn**
Mẫu "centralized inspection" dùng TGW làm trung tâm: các VPC app attach TGW, **Inspection VPC** chứa Network Firewall, **Egress VPC** chứa NAT/IGW. Cần hai TGW route table: một cho spoke (default route về inspection), một cho inspection (route về spoke và egress). Bật **appliance mode** trên attachment của Inspection VPC để cả hai chiều của một luồng qua cùng AZ/firewall endpoint, tránh asymmetric routing.

**Ví dụ**
```
App VPC -> TGW -> Inspection VPC (Network Firewall) -> TGW -> Egress VPC (NAT) -> IGW -> Internet
App A <-> App B: TGW -> Inspection -> TGW (east-west)
```

**Tình huống thi**
Yêu cầu kiểm tra mọi traffic VPC-to-VPC và ra internet, một chỗ quản lý duy nhất, 30 VPC. Đáp án: TGW + Inspection VPC với Network Firewall (+ Egress VPC). Sai: firewall trong từng VPC (khó quản lý, tốn kém), peering (không bắc cầu).

**Bẫy thường gặp**
- Quên appliance mode gây rớt kết nối (stateful firewall thấy một chiều).
- Phí TGW và firewall cộng dồn, cân nhắc chi phí khi quy mô nhỏ.

---

## Bài 187 – VPC Networking Costs

### Slide 814 · Networking Costs in AWS per GB – Simplified
![Slide 814](images/slide-0814.png)

**🎙️ Theo bài giảng**
- Đây là bản đơn giản hóa phí mạng theo GB; thực tế phức tạp hơn nhưng đủ cho kỳ thi.
- Traffic **vào** EC2 là miễn phí.
- Hai EC2 trong cùng AZ giao tiếp bằng **private IP** thì miễn phí (AZ là tập các data center gần nhau về địa lý, nối bằng mạng nội bộ).
- Hai EC2 ở hai AZ khác nhau trong cùng region:
  - Dùng **public IP hoặc Elastic IP**: 0,02 USD/GB, vì traffic phải ra khỏi mạng AWS rồi vào lại.
  - Dùng **private IP**: 0,01 USD/GB, tức rẻ một nửa vì đi trên mạng nội bộ AWS.
- Khác region: 0,02 USD/GB, nên traffic inter-region khá đắt.
- Bài học:
  - Dùng private IP thay vì public IP để tiết kiệm và hiệu năng mạng tốt hơn. Đừng dùng public IP để các instance cùng region giao tiếp.
  - Cụm tính toán trao đổi nhiều dữ liệu thì có thể đặt cùng AZ để tiết kiệm tối đa, nhưng đổi lại mất high availability (AZ hỏng không có failover). Phải cân bằng giữa HA và chi phí theo yêu cầu của câu hỏi.
- Ví dụ thi: tạo read replica RDS để phân tích với chi phí thấp nhất. Read replica cùng AZ thì không tốn phí mạng cho việc replicate; ở AZ khác thì 0,01 USD/GB.

**➕ Bổ sung**

| Tình huống | Phí |
|---|---|
| Traffic vào EC2 | Miễn phí |
| Cùng AZ, dùng private IP | Miễn phí |
| Khác AZ cùng region, **private IP** | 0,01 USD/GB (mỗi chiều) |
| Khác AZ, **public IP / Elastic IP** | 0,02 USD/GB |
| Khác region | 0,02 USD/GB |

**Mẹo thi:** Số liệu giá có thể đổi, chỉ cần nhớ thứ tự: cùng AZ < khác AZ (private) < public IP / inter-region.

**Hiểu sâu hơn**
Quy tắc đơn giản: càng rời xa càng tốn. Cùng AZ + private IP: miễn phí. Khác AZ: phí. Khác region hoặc ra internet: phí cao hơn. Dùng **public/Elastic IP** giữa hai instance trong cùng region luôn bị tính như traffic ra internet dù chúng cùng VPC, nên luôn dùng private IP.

**Ví dụ**
Cluster Kafka 3 AZ, mỗi ngày replicate 10 TB giữa các AZ. Với `0,01 USD/GB` mỗi chiều: khoảng 10.000 GB x 0,02 (hai chiều) = 200 USD/ngày. Cân nhắc rack-awareness và đọc từ replica cùng AZ để giảm.

**Tình huống thi**
Tạo read replica RDS cho phân tích với chi phí thấp nhất. Cùng AZ với primary thì không tốn phí replicate mạng, nhưng mất HA cho replica. Đáp án phụ thuộc đề: "cost thấp nhất" -> cùng AZ; "chịu lỗi AZ" -> khác AZ.

**Bẫy thường gặp**
- Traffic vào AWS (inbound) từ internet miễn phí; traffic ra (outbound) tính phí.
- Giá đổi theo thời gian; chỉ cần nhớ thứ tự, không cần nhớ số tuyệt đối.

---

### Slide 815 · Pricing: NAT Gateway vs Gateway VPC Endpoint
![Slide 815](images/slide-0815.png)

**🎙️ Theo bài giảng**
- So sánh NAT gateway với gateway VPC endpoint khi hai nhóm EC2 ở hai private subnet cùng muốn truy cập dữ liệu trên S3.
- **Đường qua internet**: dựng public subnet có NAT gateway; subnet đó có route tới internet gateway; EC2 → NAT gateway → internet gateway → internet → S3. Chi phí theo slide: 0,045 USD/giờ cho NAT gateway, 0,045 USD/GB dữ liệu xử lý qua NAT gateway, 0,09 USD/GB truyền dữ liệu ra tới S3 cross-region, hoặc 0 nếu cùng region.
- **Đường qua VPC endpoint**: dùng route table khác, có route tới endpoint; dữ liệu đi thẳng từ private subnet qua VPC endpoint tới S3. Gateway endpoint **không tốn phí**; dữ liệu truyền vào/ra cùng region tính 0,01 USD/GB theo slide.
- Dùng VPC endpoint thay NAT gateway có thể rẻ hơn đáng kể; đề thi có thể hỏi.

**➕ Bổ sung**
Route table subnet 1: `0.0.0.0/0 → natgw-id`. Route table subnet 2: prefix list của S3 `pl-id → vpce-id`. Cùng region với S3 thì dữ liệu qua Gateway Endpoint không phát sinh phí truyền ra.

**Mẹo thi:** "Giảm chi phí NAT Gateway khi truy cập S3 hoặc DynamoDB" → Gateway VPC Endpoint.

**Hiểu sâu hơn**
NAT Gateway tính 3 khoản: phí giờ, phí **mỗi GB xử lý** và phí truyền dữ liệu (nếu có). Gateway Endpoint cho S3/DynamoDB **miễn phí** và không có phí xử lý, nên chuyển đường S3 khỏi NAT là cách tiết kiệm phổ biến nhất.

**Ví dụ**
Tải 100 TB/tháng từ S3 cùng region về EC2 private:
- Qua NAT: 100.000 GB x 0,045 = 4.500 USD phí xử lý, chưa tính phí giờ.
- Qua Gateway Endpoint: 0 USD phí endpoint.
Chỉ cần thêm route `pl-xxxx -> vpce-xxxx` vào route table private.

**Tình huống thi**
Hóa đơn NAT Gateway tăng mạnh do traffic tới S3 từ private subnet. Đáp án: tạo Gateway VPC Endpoint cho S3 (và DynamoDB nếu cần). Sai: thêm NAT Gateway (tăng phí), đổi sang NAT instance (vẫn tính traffic qua internet), Interface Endpoint (có phí giờ + GB).

**Bẫy thường gặp**
| Truy cập S3 từ private subnet | Chi phí |
|---|---|
| NAT Gateway | Giờ + GB xử lý |
| Gateway Endpoint | Miễn phí |
| Interface Endpoint | Giờ + GB |
Chỉ **cùng region** mới dùng Gateway Endpoint; S3 khác region phải đi đường khác.

---

## Ôn nhanh toàn phần VPC

- CIDR: `/28` đến `/16`; subnet mất 5 IP; route table chọn prefix dài nhất.
- NAT Gateway: mỗi AZ một cái cho HA. NAT Instance: tắt source/dest check. IPv6 private ra internet: Egress-Only IGW.
- NACL stateless có deny; SG stateful chỉ allow.
- IPAM: quản lý CIDR nhiều account, tránh overlap.
- Peering: không overlap, không bắc cầu, không edge-to-edge (VPN, DX, IGW, NAT, Gateway Endpoint). Tránh phí TGW bằng VPC peering cho cặp nói chuyện nhiều.
- Transit Gateway: hub-and-spoke, bắc cầu, nhiều route table, chia sẻ bằng RAM, ECMP cho VPN, peering giữa region, hỗ trợ multicast.
- Gateway Endpoint (S3, DynamoDB): miễn phí, sửa route table, không đi qua VPN/DX/peering/TGW. Interface Endpoint: ENI + SG, đi qua DX/VPN.
- Bucket policy: `aws:sourceVpce` hoặc `aws:sourceVpc`, không dùng `aws:SourceIp` cho endpoint.
- PrivateLink: NLB + Interface Endpoint, một chiều, CIDR trùng được. VPC Lattice: service-to-service mọi compute, IAM auth, weighted/path routing.
- Site-to-Site VPN: CGW + VGW, 2 tunnel IPsec, BGP hoặc static, CloudHub (10 CGW). NAT Gateway không dùng được cho traffic từ VPN/DX.
- Client VPN: người dùng, OpenVPN. Verified Access: zero trust, theo từng app.
- Direct Connect: Public/Private/Transit VIF, Dedicated vs Hosted, LAG tối đa 4, DX Gateway cho nhiều VPC/region, mã hóa bằng VPN over DX, SiteLink. HA = nhiều location, hoặc DX + VPN backup.
- Flow Logs: metadata; `action` + stateful/stateless để biết lỗi do SG hay NACL. Traffic Mirroring: sao chép gói tin. Network Firewall: L3–L7, domain filter, IPS, Inspection VPC.
- Chi phí: private IP rẻ hơn public IP; cùng AZ rẻ nhất; Gateway Endpoint rẻ hơn NAT Gateway khi truy cập S3.
