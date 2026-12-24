# Phần 07 – Caching (Bộ nhớ đệm)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 423–453, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 94 – CloudFront - Part 1](#bài-94--cloudfront---part-1) (slide 423–432)
- [Bài 95 – CloudFront - Part 2](#bài-95--cloudfront---part-2) (slide 433–437)
- [Bài 96 – Lambda@Edge and CloudFront Functions](#bài-96--lambdaedge-and-cloudfront-functions) (slide 438–448)
- [Bài 97 – Amazon ElastiCache](#bài-97--amazon-elasticache) (slide 449–452)
- [Bài 98 – Handling Extreme Rates](#bài-98--handling-extreme-rates) (slide 453)

---

## Bài 94 – CloudFront - Part 1

### Slide 423 · Caching
![Slide 423](images/slide-0423.png)

**🎙️ Theo bài giảng**
Slide chia phần: chủ đề là caching (CloudFront, edge function, ElastiCache).

---

### Slide 424 · Amazon CloudFront
![Slide 424](images/slide-0424.png)

**🎙️ Theo bài giảng**
- CloudFront là **CDN**: nội dung được cache ở edge nên tăng hiệu năng đọc cho backend phía sau.
- Hơn 750 Points of Presence (PoP) toàn cầu (slide ghi thêm 1.140+ embedded PoP và 15 Regional Edge Caches).
- Vì phân tán ở edge nên chống được tấn công DDoS. Tích hợp **Shield**, **WAF**, **Route 53**.
- Ứng dụng phơi ra ngoài bằng HTTPS; từ CloudFront vào backend nội bộ dùng được HTTP hoặc HTTPS.
- Hỗ trợ giao thức WebSocket.
- Ví dụ: website/file nằm trên S3. User ở Mỹ vào cache ở Mỹ, cache gọi S3 một lần rồi lưu kết quả, các request sau không phải quay lại S3. User ở châu Á đi qua PoP châu Á tương tự.

**➕ Bổ sung**
- Regional Edge Cache là tầng cache lớn hơn nằm giữa edge location và origin.

**Hiểu sâu hơn**
- Không có CDN, mọi user phải đi xa tới origin (một Region). CloudFront đưa bản sao nội dung tới edge gần user. Request đi: Viewer → edge location → Regional Edge Cache → origin. Cache hit ở tầng nào thì dừng ở tầng đó.
- Nội dung nằm bao lâu trong cache do TTL quyết định (cache policy, hoặc header `Cache-Control`/`Expires` của origin). Muốn xoá sớm thì tạo **invalidation** (ví dụ `/images/*`).
- CloudFront cũng tăng tốc nội dung động (API, HTML động) vì kết nối giữa edge và origin đi trên backbone AWS, không đi Internet công cộng.

**Ví dụ**
```
User VN -> Edge Singapore -> Regional Edge Cache -> ALB (ap-northeast-1)
```
Trang e-commerce chỉ chạy ở Tokyo. User châu Âu thấy chậm. Đặt CloudFront trước ALB: ảnh, CSS, JS được cache ở edge châu Âu, chỉ API giỏ hàng đi về Tokyo.

**Tình huống thi**
Website tĩnh + động chạy ở một Region, user toàn cầu chậm, cần giảm tải origin và chống DDoS lớp 7. Đáp án: CloudFront + WAF + Shield. Sai: nhân bản EC2 sang nhiều Region (tốn kém, phức tạp), hay S3 CRR (chỉ cho file S3, không có WAF/edge).

**So sánh**
| | CloudFront | Global Accelerator |
|---|---|---|
| Cache | Có | Không |
| Giao thức | HTTP/HTTPS (và WebSocket) | TCP/UDP bất kỳ |
| Điểm vào | Tên miền CloudFront | 2 anycast IP cố định |
| Hợp với | Nội dung cache được | Game, IoT, cần IP tĩnh, failover nhanh |

---

### Slide 425 · CloudFront – Origins
![Slide 425](images/slide-0425.png)

**🎙️ Theo bài giảng**
Các loại origin:
- **S3 bucket:** phân phối file từ S3 ra web, hoặc ngược lại dùng CloudFront làm đường vào (ingress) để upload lên S3. Bảo mật bằng **OAC** (Origin Access Control).
- **MediaPackage endpoint:** giao video theo yêu cầu (VOD) hoặc live streaming bằng AWS Media Services.
- **VPC Origin:** cho ứng dụng nằm trong private subnet, gồm ALB, NLB hoặc EC2, hoàn toàn trong mạng riêng.
- **Custom origin (HTTP):** mọi backend HTTP công khai, trong hoặc ngoài AWS. Ví dụ đặt trước API Gateway (nếu muốn kiểm soát nhiều hơn, còn không thì dùng API Gateway edge-optimized), hoặc S3 bucket cấu hình làm website (phải bật static website hosting).

**➕ Bổ sung**
- Mẹo thi: S3 bật *static website hosting* được CloudFront coi là **custom origin**, nên không dùng OAC. S3 bucket thường (REST endpoint) mới dùng OAC.

**Hiểu sâu hơn**
- Origin là nơi CloudFront lấy nội dung khi cache miss. Một distribution có thể có nhiều origin; **cache behavior** (khớp theo path pattern) quyết định path nào đi origin nào.
- Ví dụ: `/static/*` → S3, `/api/*` → ALB, mặc định `*` → origin còn lại.

**Ví dụ**
```
/images/*  -> S3 bucket (OAC)
/api/*     -> ALB trong private subnet (VPC Origin)
/*         -> S3 static website (custom origin)
```

**Tình huống thi**
App có ảnh trên S3 và API trên ALB, cần một tên miền duy nhất, ảnh được cache lâu, API không cache. Đáp án: một distribution, hai origin, hai cache behavior với cache policy khác nhau. Sai: hai distribution riêng (phải quản lý hai tên miền) hoặc Route 53 weighted (không chia theo path).

**Bẫy thường gặp**
| Origin | Bảo mật truy cập |
|---|---|
| S3 REST endpoint | OAC + bucket policy |
| S3 static website | Custom origin, không dùng OAC; chỉ bảo vệ bằng header bí mật (Referer) |
| ALB/NLB/EC2 private | VPC Origin |
| ALB/EC2 public | Security group + prefix list của CloudFront |

---

### Slide 426 · CloudFront – S3 as an Origin
![Slide 426](images/slide-0426.png)

**🎙️ Theo bài giảng**
- CloudFront và S3 tích hợp chặt qua **OAC** kèm **S3 bucket policy**; bucket giữ private.
- Nội dung S3 được cache tại nhiều edge (Los Angeles, São Paulo, Mumbai, Melbourne...). Request nào edge có cache thì trả từ edge, không đụng S3.
- Kết quả: giảm độ trễ và giảm số request vào bucket.

**➕ Bổ sung**
- Bucket policy chỉ cho CloudFront đọc:
```json
{
  "Effect": "Allow",
  "Principal": {"Service": "cloudfront.amazonaws.com"},
  "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::my-bucket/*",
  "Condition": {"StringEquals": {"AWS:SourceArn": "arn:aws:cloudfront::<account-id>:distribution/<dist-id>"}}
}
```
- OAC thay cho OAI (Origin Access Identity) cũ. Đề muốn "S3 không public nhưng vẫn phân phối qua CloudFront" → OAC.

**Hiểu sâu hơn**
- OAC cho CloudFront ký request tới S3 bằng SigV4. Bucket policy chỉ cho principal `cloudfront.amazonaws.com` với điều kiện `AWS:SourceArn` là đúng distribution của bạn. Người dùng truy cập thẳng URL S3 sẽ bị `403`.
- OAC hỗ trợ SSE-KMS: khi đó **key policy** của KMS key phải cho service `cloudfront.amazonaws.com` dùng `kms:Decrypt` (và `kms:GenerateDataKey` nếu cho ghi). Quên bước này thì CloudFront nhận `403`.
- OAC hỗ trợ mọi method của S3 (kể cả PUT/DELETE khi bạn bật), OAI cũ thì không đủ, và không hỗ trợ SSE-KMS.

**Tình huống thi**
Bucket dùng SSE-KMS, đã bật OAC và bucket policy nhưng user nhận 403. Đáp án: thêm quyền cho CloudFront vào key policy. Sai: mở public bucket, hoặc chuyển sang SSE-S3 chỉ để "chạy được" khi yêu cầu bắt buộc KMS.

**So sánh**
| | OAI | OAC |
|---|---|---|
| Trạng thái | Cũ | Khuyến nghị |
| SSE-KMS | Không | Có |
| Mọi Region S3 | Hạn chế | Có |

---

### Slide 427 · CloudFront vs S3 Cross Region Replication
![Slide 427](images/slide-0427.png)

**🎙️ Theo bài giảng**
Hai thứ có use case rất khác nhau.
- **CloudFront:** mạng edge toàn cầu; file được cache theo TTL (có thể cỡ một ngày); hợp nội dung tĩnh cần có ở mọi nơi.
- **S3 Cross-Region Replication:** phải thiết lập cho từng region muốn sao chép; file cập nhật gần real-time; bản sao chỉ đọc; hợp nội dung động cần độ trễ thấp ở một vài region.

**➕ Bổ sung**
**Hiểu sâu hơn**
- CloudFront giải bài toán "nhiều user ở khắp nơi đọc cùng nội dung", dựa trên cache nên có thể cũ tới hết TTL.
- CRR giải bài toán "có bản sao dữ liệu thật ở Region khác" (DR, tuân thủ, độ trễ cho app chạy ở Region đó). Chỉ thay đổi mới sau khi bật replication mới được sao chép (đối tượng cũ cần S3 Batch Replication).

**Tình huống thi**
Công ty cần ảnh sản phẩm hiển thị nhanh cho user toàn cầu, ảnh ít đổi, tối thiểu chi phí vận hành. Đáp án: CloudFront trước S3. Sai: CRR sang 10 Region (phải quản lý 10 bucket và chọn bucket theo user, tốn lưu trữ).
Đề khác: app ở eu-west-1 cần đọc dataset 5 TB mới nhất với độ trễ thấp. Đáp án: CRR, vì CloudFront chỉ cache theo request, không thay cho dữ liệu cục bộ.

**So sánh**
| | CloudFront | S3 CRR |
|---|---|---|
| Dữ liệu | Cache tạm | Bản sao thật |
| Độ mới | Theo TTL | Gần real-time |
| Phạm vi | Mọi edge | Region chọn trước |

---

### Slide 428 · CloudFront – ALB or EC2 as an origin (VPC Origins)
![Slide 428](images/slide-0428.png)

**🎙️ Theo bài giảng**
- Dùng **VPC Origin** (private origin) để lấy nội dung trực tiếp từ private subnet, không phải phơi ra Internet.
- Giao được tới ALB, NLB và EC2 ở chế độ private.
- CloudFront kết nối qua VPC origin mà bạn phải thiết lập. Thầy đánh giá đây là cách tốt nhất, bảo mật tối ưu.

**➕ Bổ sung**
- Đề hỏi "ẩn hoàn toàn ALB/EC2 khỏi Internet nhưng vẫn dùng CloudFront" → VPC Origin.

**Hiểu sâu hơn**
- Trước đây muốn dùng CloudFront phải để ALB/EC2 public. VPC Origin cho phép origin nằm trong private subnet, CloudFront truy cập qua kết nối riêng do AWS quản lý. Bề mặt tấn công Internet vào origin biến mất.
- Bạn khai báo VPC origin trỏ tới ALB, NLB hoặc EC2, rồi gán vào distribution như một origin bình thường.

**Ví dụ**
```
Client -> CloudFront -> (VPC Origin) -> ALB private -> ASG private
```
Ngân hàng yêu cầu ALB không có IP public nhưng vẫn muốn CDN và WAF. Dùng VPC Origin.

**Tình huống thi**
"Chỉ CloudFront được truy cập ALB, ALB không được có đường vào từ Internet." Đáp án: VPC Origin. Sai: ALB public + security group theo IP (vẫn là public, dải IP thay đổi), hay Global Accelerator (không cache, không ẩn origin theo cách này).

**Bẫy**
| Cách | ALB public? |
|---|---|
| VPC Origin | Không |
| Prefix list + header bí mật | Có |

---

### Slide 429 · CloudFront – EC2 or ALB as an origin (cách cũ, public)
![Slide 429](images/slide-0429.png)

**🎙️ Theo bài giảng**
Cách cũ dùng IP công khai, vẫn nên biết vì đề thi có thể gài.
- **EC2 làm origin:** EC2 phải public để edge location truy cập được. Tuỳ biến security group chỉ cho phép các public IP của edge location.
- **ALB làm origin:** ALB phải public, còn EC2 phía sau có thể private. Security group của ALB cho phép public IP của edge location. Giữa ALB và EC2 dùng security group thông thường.
- Slide có link danh sách IP của CloudFront.

**➕ Bổ sung**
- AWS công bố dải IP trong `ip-ranges.json`, và có managed prefix list của CloudFront để dùng trong security group.

**Hiểu sâu hơn**
- Edge location kết nối tới origin bằng IP công khai của AWS. Vì vậy origin kiểu cũ phải public và bạn phải tự giới hạn ai vào được.
- Dải IP đổi theo thời gian, nên đừng gõ tay. Dùng **managed prefix list** `com.amazonaws.global.cloudfront.origin-facing` trong security group.
- Prefix list này khớp mọi distribution của mọi khách hàng, không chỉ của bạn. Để chắc chắn chỉ distribution của bạn, thêm **custom header bí mật** (ví dụ `X-Origin-Verify: <secret>`) trong cấu hình origin, rồi ALB listener rule chỉ forward khi header đúng.

**Ví dụ**
```
aws ec2 authorize-security-group-ingress --group-id sg-0abc \
  --ip-permissions 'IpProtocol=tcp,FromPort=443,ToPort=443,PrefixListIds=[{PrefixListId=pl-0123456789abcdef0}]'
```

**Tình huống thi**
Cần chặn user gọi thẳng ALB, bỏ qua WAF của CloudFront, và không được dùng VPC Origin (hệ thống cũ). Đáp án: SG theo prefix list CloudFront + custom header kiểm tra ở ALB. Sai: chỉ dùng prefix list (người khác vẫn tạo distribution của họ trỏ tới ALB bạn).

---

### Slide 430 · CloudFront – Origin Groups
![Slide 430](images/slide-0430.png)

**🎙️ Theo bài giảng**
- Mục đích: tăng high availability và failover.
- Origin group gồm một origin chính (primary) và một phụ (secondary). Primary lỗi thì dùng secondary.
- Các origin có thể ở khác AWS Region, tiện cho disaster recovery. Ví dụ primary ở us-east-1, secondary ở eu-west-1 → HA xuyên region.
- Cách chạy: request đi tới primary; nếu nhận mã lỗi, CloudFront gửi lại đúng request đó tới secondary, hy vọng nhận OK.
- Làm được với S3: một bucket chính, một bucket phụ, bật replication giữa hai bucket để bucket phụ có dữ liệu mới khi bucket chính hỏng. Cho HA mức region với S3.

**➕ Bổ sung**
- Origin group chỉ failover với một số mã lỗi bạn chọn (ví dụ 5xx, 403, 404) và request GET/HEAD/OPTIONS. Nó không tự đồng bộ dữ liệu, bạn phải tự bật replication.

**Hiểu sâu hơn**
- Origin group là một "origin ảo" gồm primary và secondary. Bạn chọn danh sách mã trạng thái kích hoạt failover (ví dụ `500, 502, 503, 504, 403, 404`). Failover xảy ra theo từng request, không phải chuyển cả distribution.
- Chỉ áp dụng cho GET, HEAD, OPTIONS. Request ghi (POST/PUT) không failover.

**Ví dụ**
```json
"OriginGroups": {"Quantity": 1, "Items": [{
  "Id": "og1",
  "FailoverCriteria": {"StatusCodes": {"Quantity": 2, "Items": [500, 503]}},
  "Members": {"Quantity": 2, "Items": [{"OriginId": "s3-primary"}, {"OriginId": "s3-secondary"}]}
}]}
```
Hai bucket ở us-east-1 và eu-west-1, bật CRR từ bucket chính sang bucket phụ.

**Tình huống thi**
Website tĩnh trên S3 cần chịu được sự cố cả một Region S3 mà không đổi DNS thủ công. Đáp án: CloudFront origin group + CRR. Sai: chỉ CRR (không tự chuyển hướng), hay Route 53 failover (DNS TTL chậm hơn, phải health check).

**So sánh**
| | Origin group | Route 53 failover |
|---|---|---|
| Mức | Từng request | DNS |
| Tốc độ | Ngay trong request | Chờ TTL |

---

### Slide 431 · CloudFront – without Origin Shield
![Slide 431](images/slide-0431.png)

**🎙️ Theo bài giảng**
- Không có Origin Shield, mỗi edge location tự hỏi origin cùng một file rồi cache riêng (nhiều bản sao).
- Origin có thể quá tải và chi phí tăng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mỗi edge location (và regional edge cache) có cache riêng. Một file "nóng" bị 50 edge hỏi origin 50 lần khi cache miss ban đầu hoặc hết hạn cùng lúc.
- Với nội dung lớn hay thay đổi nhanh (video live, ảnh resize theo yêu cầu), origin phải làm lại việc nhiều lần, tốn CPU và băng thông.

**Ví dụ**
Origin là dịch vụ ghép video theo yêu cầu. 40 edge cùng xin segment mới nhất, origin xử lý 40 lần cho cùng một file.

**Bẫy**
Đừng nhầm Regional Edge Cache với Origin Shield. Regional Edge Cache có sẵn ở nhiều Region, không bật/tắt được và không gom tất cả request về một chỗ. Origin Shield là tầng bạn chọn bật, chỉ ở một Region.

---

### Slide 432 · CloudFront – with Origin Shield
![Slide 432](images/slide-0432.png)

**🎙️ Theo bài giảng**
- Origin Shield là thêm một tầng cache để giảm tải origin và tăng availability. Chỉ cần bật một setting.
- Nằm giữa regional edge location và origin; có thể coi là "cache của cache".
- Các request giống nhau từ nhiều edge được gộp thành một request tới origin. File được lấy một lần từ S3, lưu ở Origin Shield, các edge khác lấy từ đó.
- Gánh nặng chuyển từ origin sang Origin Shield, là dịch vụ AWS scale được.

**➕ Bổ sung**
- Nên chọn region Origin Shield gần origin nhất. Đề "tăng cache hit ratio, giảm tải origin" → Origin Shield.

**Hiểu sâu hơn**
- Bạn bật Origin Shield trong cấu hình origin và chọn một Region. Mọi cache miss từ regional edge cache đi qua Origin Shield trước khi tới origin. Nhiều request cùng một object được **request collapsing** thành một.
- Có phụ phí theo request. Đáng tiền khi origin yếu, tải đọc cao, hoặc người xem ở nhiều Region.

**Ví dụ**
```
Edge x N -> Regional Edge Cache -> Origin Shield (ap-northeast-1) -> origin
```
Chọn Region Origin Shield gần origin nhất để giảm độ trễ khi miss.

**Tình huống thi**
Origin tại chỗ (on-premises) qua Direct Connect quá tải vì người xem toàn cầu, nội dung cache được. Đáp án: bật Origin Shield tại Region gần data center. Sai: tăng băng thông DX hay thêm Auto Scaling (không có ở on-premises), hay tăng TTL thôi (không gom request giữa các edge).

**Ghi nhớ**
Origin Shield tăng cache hit ratio, giảm tải origin. Nó không làm nội dung động có thể cache được nếu origin ra `no-store`.

---

## Bài 95 – CloudFront - Part 2

### Slide 433 · CloudFront Geo Restriction
![Slide 433](images/slide-0433.png)

**🎙️ Theo bài giảng**
- Dùng để giới hạn ai được truy cập distribution.
- **Allow list:** chỉ user thuộc các nước được duyệt mới vào được.
- **Block list:** chặn user từ các nước bị cấm.
- Quốc gia được xác định bằng cơ sở dữ liệu Geo-IP của bên thứ ba, ngay trong CloudFront.
- Use case: kiểm soát truy cập theo luật bản quyền.
- Ngoài chặn, còn tuỳ biến nội dung theo vị trí: CloudFront tự thêm header `CloudFront-Viewer-Country` vào request, origin hoặc function như Lambda@Edge đọc được.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Bật ở cấp distribution. Chỉ chọn một trong hai: allow list hoặc block list. User bị chặn nhận `403`.
- Muốn trả trang tuỳ chỉnh thì cấu hình custom error page cho 403.
- Độ chi tiết là quốc gia. Muốn chặn theo luật phức tạp hơn (kết hợp IP, rate limit), dùng **AWS WAF** với geo match.

**Ví dụ**
Dịch vụ streaming chỉ có bản quyền ở Nhật. Allow list `JP`. User ngoài Nhật nhận 403 tại edge, không tốn băng thông origin.

**Tình huống thi**
Chặn người dùng từ một số quốc gia truy cập website sau CloudFront với ít công sức nhất. Đáp án: CloudFront geo restriction. Sai: security group/NACL (không biết quốc gia và chỉ thấy IP edge), hay Route 53 geolocation routing (chỉ điều hướng DNS, không chặn nội dung).

**So sánh**
| | CloudFront geo restriction | Route 53 geolocation | WAF geo match |
|---|---|---|---|
| Mục đích | Chặn/cho phép | Điều hướng | Chặn kèm rule khác |

---

### Slide 434 · CloudFront Signed URL Diagram
![Slide 434](images/slide-0434.png)

**🎙️ Theo bài giảng**
- Signed URL có thời hạn để kiểm soát truy cập nội dung trong CloudFront. URL được tạo bằng API call, với vai trò trusted signer.
- Ví dụ: CloudFront nối S3 qua OAC, kèm một application server.
  1. Client xác thực và phân quyền với application server.
  2. Nếu hợp lệ, server dùng SDK tạo signed URL.
  3. Server trả signed URL cho client.
  4. Client gọi thẳng CloudFront bằng URL đó để lấy đúng nội dung từ S3.
- Mục đích: distribution không công khai cho mọi người; một số file chỉ truy cập được qua signed URL để tăng bảo mật.

**➕ Bổ sung**
- Có **signed URL** cho từng file và **signed cookies** cho nhiều file (ví dụ video HLS gồm nhiều segment).

**Hiểu sâu hơn**
- Distribution bật "restrict viewer access" thì mọi request phải có chữ ký. Chữ ký chứa **policy**: URL nào, hết hạn khi nào, IP nào được phép.
- Hiện nay AWS khuyên dùng **trusted key group** (bạn tự tạo key pair, upload public key), không cần dùng root account.
- **Signed URL**: một file/một URL. **Signed cookies**: nhiều file, không đổi URL (HLS, cả khu vực thành viên).

**Ví dụ (custom policy)**
```json
{"Statement": [{
  "Resource": "https://d111111abcdef8.cloudfront.net/video/*",
  "Condition": {
    "DateLessThan": {"AWS:EpochTime": 1767225600},
    "IpAddress": {"AWS:SourceIp": "203.0.113.0/24"}
  }
}]}
```

**Tình huống thi**
Khoá học trả phí gồm hàng trăm file `.ts`, chỉ user đã đăng nhập xem được, không muốn sửa URL trong playlist. Đáp án: signed cookies. Sai: signed URL từng segment (phải sửa playlist), hay S3 pre-signed URL (mất cache CloudFront).

**So sánh**
| Dùng | Khi |
|---|---|
| Signed URL | 1 file, client không hỗ trợ cookie (ví dụ app cài đặt) |
| Signed cookies | Nhiều file, giữ nguyên URL |

---

### Slide 435 · CloudFront Signed URL vs S3 Pre-Signed URL
![Slide 435](images/slide-0435.png)

**🎙️ Theo bài giảng**
- **CloudFront signed URL:**
  - Cho truy cập một path, bất kể origin là gì (không chỉ S3).
  - Dùng key pair cấp toàn account, chỉ root quản lý được.
  - Lọc được theo IP, path, ngày, thời hạn, nên có thể khá phức tạp.
  - Tận dụng được cache, có thể trả nội dung đã cache ở edge.
- **S3 pre-signed URL:**
  - Phát request với danh nghĩa người đã ký URL.
  - Dùng IAM key của IAM principal đã ký.
  - Thời gian sống có giới hạn.
  - Dùng được cho cả upload lẫn download.

**➕ Bổ sung**
| | CloudFront Signed URL | S3 Pre-Signed URL |
|---|---|---|
| Origin | Mọi origin | Chỉ S3 |
| Cache | Có | Không (đi thẳng S3) |
- Cần cache, lọc IP/path, origin không phải S3 → CloudFront signed URL. Cho user upload thẳng lên S3 → S3 pre-signed URL.

**Hiểu sâu hơn**
- Với S3 pre-signed URL, S3 kiểm tra chữ ký ứng với quyền của IAM principal đã ký. Nếu principal đó bị xoá hay mất quyền, URL vô dụng.
- Với CloudFront signed URL, quyền nằm ở CloudFront; origin phía sau có thể là S3 (kèm OAC), ALB, hay server bất kỳ.

**Ví dụ**
```
Download video có cache: App -> signed URL (CloudFront) -> edge -> S3 (OAC)
Upload ảnh đại diện:     App -> pre-signed PUT URL -> S3
```

**Tình huống thi**
Cho user upload trực tiếp file lên S3 mà không cấp credential. Đáp án: S3 pre-signed URL (PUT). Sai: CloudFront signed URL (dùng để xem/tải, không phải đường upload chuẩn của đề).
Đề khác: tải nội dung trả phí từ origin là ALB, hạn 1 giờ, chỉ từ dải IP công ty. Đáp án: CloudFront signed URL với custom policy. Sai: pre-signed URL (chỉ cho S3).

**Bẫy**
Signed URL của CloudFront không tự thay cho OAC. Nếu quên OAC, user vẫn lấy file thẳng từ bucket public.

---

### Slide 436 · CloudFront – Field Level Encryption
![Slide 436](images/slide-0436.png)

**🎙️ Theo bài giảng**
- Bảo vệ thông tin nhạy cảm xuyên suốt application stack, thêm một lớp bên cạnh mã hoá in-flight bằng HTTPS.
- Dữ liệu nhạy cảm do user gửi được mã hoá ngay tại edge gần user, bằng **mã hoá bất đối xứng**. Chỉ ai có private key mới giải mã được.
- Cách dùng: chỉ định các field trong POST request cần mã hoá (tối đa 10 field) và chỉ định public key để mã hoá.
- Ví dụ luồng: client → edge → CloudFront → ALB → web server, tất cả đều HTTPS. Field thẻ tín dụng được edge mã hoá bằng public key và giữ nguyên dạng mã hoá suốt đường đi.
- Chỉ web server giữ private key mới giải mã được, cần logic tuỳ biến trong ứng dụng. CloudFront và ALB không có cơ hội giải mã.

**➕ Bổ sung**
- Mẹo thi: "chỉ một thành phần cụ thể được đọc field nhạy cảm, các tầng trung gian không được" → Field Level Encryption.

**Hiểu sâu hơn**
- HTTPS chỉ bảo vệ trên đường truyền. Tới ALB hay server giữa chừng, dữ liệu vẫn có thể bị log hoặc đọc. FLE mã hoá **một số field** ngay ở edge bằng public key, nên mọi tầng giữa chỉ thấy ciphertext.
- Bạn tạo field-level encryption profile (field nào, key nào) và config, rồi gắn vào cache behavior. Áp dụng cho POST với nội dung form.

**Ví dụ**
```
Browser --(card=4111..)--> Edge: mã hoá "card" bằng public key
   -> CloudFront -> ALB -> App log chỉ thấy ciphertext -> Backend thanh toán: giải mã bằng private key
```

**Tình huống thi**
Số thẻ tín dụng chỉ được đọc bởi service thanh toán, không phải web tier hay ALB, dù TLS đã kết thúc ở ALB. Đáp án: CloudFront Field Level Encryption. Sai: chỉ HTTPS (không che field với các tầng giữa), hay KMS SSE ở DB (bảo vệ dữ liệu lưu trữ, không bảo vệ trên đường đi).

**Ghi nhớ**
Bất đối xứng: public key ở edge, private key chỉ ở thành phần được phép giải mã.

---

### Slide 437 · CloudFront – Code at the Edge (Overview)
![Slide 437](images/slide-0437.png)

**🎙️ Theo bài giảng**
- Có thể chạy code ở edge để sửa request và response gần user, không quản lý server. Phần này chỉ là tổng quan.
- Use case: URL rewrite, redirect, đổi header, kiểm tra xác thực, A/B testing, kiểm soát bot.
- Hai lựa chọn: **CloudFront Functions** và **Lambda@Edge**.
- CloudFront Functions rẻ nhất (khoảng 1/6 giá Lambda@Edge), là lựa chọn mặc định.
- Lambda@Edge khi cần thời gian chạy dài hơn, gọi mạng nhiều hơn, hoặc sửa request body.
- So sánh:
  - Nơi chạy: CloudFront Functions ở edge location (gần user nhất); Lambda@Edge ở regional edge cache.
  - Code: CloudFront Functions là JavaScript, chạy dưới 1 ms, chỉ làm việc đơn giản; Lambda@Edge là Node.js hoặc Python, tối đa 30 giây cho cả viewer và origin request.
  - Trigger: CloudFront Functions chỉ viewer request/response; Lambda@Edge thêm cả origin request/response nên kiểm soát nhiều hơn.
  - Mạng/body: CloudFront Functions gọi được 1 origin đã cấu hình và không đọc được request body (chủ yếu làm việc với header, URL, authorization); Lambda@Edge truy cập mọi thứ nên mạnh hơn.
  - Chọn CloudFront Functions khi thao tác hoặc kiểm tra header, URL rewrite, redirect, kiểm tra token. Chọn Lambda@Edge cho logic phức tạp: gọi dịch vụ khác, đổi hoặc phân tích body, xử lý code nặng.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Edge code giúp xử lý sớm ở gần user, giảm round trip về origin. Đề thi thường cho một yêu cầu rồi bắt chọn công cụ rẻ nhất đủ dùng.

**Quy tắc chọn nhanh**
| Yêu cầu | Chọn |
|---|---|
| Rewrite URL, redirect, sửa header, kiểm tra JWT đơn giản, chuẩn hoá cache key | CloudFront Functions |
| Đọc/sửa body, gọi dịch vụ AWS/bên thứ ba, chạy > vài ms, cần origin request/response | Lambda@Edge |

**Tình huống thi**
Hàng triệu request/giây, cần thêm header bảo mật `Strict-Transport-Security` vào mọi response, chi phí thấp nhất. Đáp án: CloudFront Functions ở viewer response. Sai: Lambda@Edge (đắt hơn và chậm hơn cho việc đơn giản), hay sửa code ứng dụng ở origin (không áp dụng được cho nội dung từ cache).

---

## Bài 96 – Lambda@Edge and CloudFront Functions

### Slide 438 · CloudFront – Customization At The Edge
![Slide 438](images/slide-0438.png)

**🎙️ Theo bài giảng**
- CloudFront làm được hơn CDN: chạy code tuỳ biến ở edge để kiểm tra logic sớm, hoặc chuẩn hoá cache key.
- Edge function là code bạn viết và gắn vào distribution, chạy rất gần user để giảm độ trễ.
- Nó không có hành vi cache, chỉ sửa request và response đi/về với user.
- Có hai loại: CloudFront Functions và Lambda@Edge.
- Use case: thao tác HTTP request/response; lọc request trước khi tới ứng dụng; kiểm tra authentication/authorization; tạo HTTP response ngay tại edge; A/B testing (chia user thành hai nhóm); chặn bot.
- Không phải quản lý server, deploy toàn cầu, serverless.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Hàm chạy ở edge không tạo cache. Nó chỉ chen vào đường đi của request/response. Nhưng nó ảnh hưởng cache: nếu bạn chuẩn hoá cache key (bỏ query string thừa, sắp xếp tham số) thì cache hit ratio tăng.

**Ví dụ**
URL `?utm_source=a` và `?utm_source=b` cùng một nội dung nhưng tạo hai cache key. Hàm viewer request bỏ tham số `utm_*` để chỉ còn một bản cache. (Có thể dùng cache policy chỉ cho phép tham số cần thiết, đơn giản hơn nếu đủ.)

**Tình huống thi**
A/B test: 50% user thấy trang `/v2`, giữ nguyên URL hiển thị. Đáp án: edge function đọc cookie, rewrite URI ở origin request/viewer request. Sai: hai distribution và Route 53 weighted (đổi URL, cache lẫn lộn), hay Lambda trong Region (thêm độ trễ).

---

### Slide 439 · CloudFront Functions & Lambda@Edge
![Slide 439](images/slide-0439.png)

**🎙️ Theo bài giảng**
- Luồng thông thường: client → edge location → regional edge cache → origin.
- CloudFront Functions được deploy ở edge location; Lambda@Edge ở regional edge cache. Hai mức deploy khác nhau, và điều này ảnh hưởng tới việc chọn loại nào.

**➕ Bổ sung**
**Hiểu sâu hơn**
Bốn điểm gắn hàm:
```
Viewer -> [1 viewer request] -> CloudFront cache -> [3 origin request] -> Origin
Viewer <- [4 viewer response] <- CloudFront cache <- [2 origin response] <- Origin
```
- Viewer request/response chạy **mọi request**, kể cả cache hit.
- Origin request/response chỉ chạy khi **cache miss**. Vì vậy logic nặng đặt ở origin event sẽ rẻ hơn (chạy ít lần), còn hàm ở viewer event nên nhẹ.

**Tình huống thi**
Muốn thêm header xác thực gọi origin chỉ khi phải lấy mới từ origin, tránh tốn chi phí cho cache hit. Đáp án: Lambda@Edge ở origin request. Sai: CloudFront Functions (không có origin event), hay viewer request (chạy cả khi cache hit).

---

### Slide 440 · CloudFront – CloudFront Functions
![Slide 440](images/slide-0440.png)

**🎙️ Theo bài giảng**
- Chỉ tác động viewer request và viewer response (giữa client và CloudFront), không sửa origin request/response.
- Hàm nhẹ viết bằng JavaScript, cho tuỳ biến CDN quy mô lớn và nhạy độ trễ.
- Khởi động dưới 1 ms, xử lý hàng triệu request mỗi giây.
- Chạy ở edge location, cô lập theo process.
- Viewer request: sau khi CloudFront nhận request từ viewer. Viewer response: trước khi CloudFront gửi response cho viewer.
- Là tính năng gốc của CloudFront, quản lý code ngay trong CloudFront. Hợp với biến đổi nhanh, nhạy thời gian.
- Mỗi lần gọi có thể thực hiện một network call tới origin đã cấu hình trên distribution đó. Dùng cho biến đổi, tính toán, chuẩn hoá nhanh.

**➕ Bổ sung**
**Hiểu sâu hơn**
- CloudFront Functions dùng runtime JavaScript giới hạn (ECMAScript), không có truy cập file system, không có đọc body. Phù hợp với việc ngắn, chạy trên mỗi request.
- Có hai stage: **DEVELOPMENT** (thử với test event ngay trong console) và **LIVE** (gắn vào distribution).

**Ví dụ: tự thêm `index.html`**
```javascript
function handler(event) {
  var request = event.request;
  if (request.uri.endsWith('/')) {
    request.uri += 'index.html';
  }
  return request;
}
```
S3 REST origin không tự phục vụ `index.html` ở thư mục con, hàm này giải quyết.

**Tình huống thi**
SPA trên S3 + CloudFront, đường dẫn `/about` trả 403/404. Đáp án: CloudFront Function rewrite URI (hoặc custom error response về `/index.html`). Sai: bật static website hosting nhưng vẫn dùng OAC (không đi cùng nhau).

---

### Slide 441 · CloudFront – Lambda@Edge
![Slide 441](images/slide-0441.png)

**🎙️ Theo bài giảng**
- Lambda@Edge có từ lâu, còn CloudFront Functions là mới hơn.
- Lambda viết bằng Node.js hoặc Python, scale hàng nghìn request/giây (ít hơn CloudFront Functions).
- Chạy ở regional edge cache gần nhất, cô lập theo VM.
- Sửa được cả 4 điểm: viewer request, origin request (request CloudFront gửi origin), origin response (response CloudFront nhận từ origin), viewer response.
- Khi triển khai phải viết hàm ở một region là **us-east-1**, sau đó CloudFront sao chép ra các regional edge cache.

**➕ Bổ sung**
- Hàm Lambda@Edge không chạy trong VPC của bạn.

**Hiểu sâu hơn**
- Bạn tạo hàm ở **us-east-1**, publish một **numbered version** (không dùng `$LATEST`), rồi gắn version đó vào cache behavior. CloudFront sao chép ra các Region.
- IAM role của hàm phải tin cậy cả `lambda.amazonaws.com` và `edgelambda.amazonaws.com`.
- Log CloudWatch nằm ở Region gần edge đã chạy hàm, không phải us-east-1.

**Ví dụ (trust policy)**
```json
{"Version": "2012-10-17", "Statement": [{
  "Effect": "Allow",
  "Principal": {"Service": ["lambda.amazonaws.com", "edgelambda.amazonaws.com"]},
  "Action": "sts:AssumeRole"
}]}
```

**Tình huống thi**
Lambda@Edge không hoạt động dù code đúng. Nguyên nhân thường gặp: hàm không ở us-east-1, hàm gắn `$LATEST`, hoặc role thiếu `edgelambda.amazonaws.com`. Đây là bẫy hay gặp.

---

### Slide 442 · CloudFront Functions with Lambda@Edge
![Slide 442](images/slide-0442.png)

**🎙️ Theo bài giảng**
- Có thể dùng chung: CloudFront Functions chạy ở edge location cho viewer request và viewer response; Lambda@Edge chạy ở origin request và origin response. Phân chia nhiệm vụ rõ ràng.
- Lưu ý trên slide: không thể kết hợp CloudFront Functions và Lambda@Edge trên cùng sự kiện viewer (viewer request và viewer response).

**➕ Bổ sung**
**Hiểu sâu hơn**
Mỗi sự kiện chỉ gắn **một** loại hàm.

| Sự kiện | CloudFront Functions | Lambda@Edge |
|---|---|---|
| Viewer request | Có | Có |
| Origin request | Không | Có |
| Origin response | Không | Có |
| Viewer response | Có | Có |

Kết hợp được: CloudFront Functions cho viewer (nhẹ, rẻ) + Lambda@Edge cho origin (nặng, chỉ cache miss). Không thể gắn cả hai vào cùng một viewer event.

**Tình huống thi**
Cần chuẩn hoá URL ở viewer request (hàng triệu/giây) và gọi DynamoDB ở origin request khi cache miss. Đáp án: CloudFront Functions (viewer request) + Lambda@Edge (origin request). Sai: dùng Lambda@Edge cho cả hai (đắt hơn mà không cần).

---

### Slide 443 · Using Lambda@Edge Only
![Slide 443](images/slide-0443.png)

**🎙️ Theo bài giảng**
- Nếu chỉ dùng Lambda@Edge, nó xử lý cả viewer request/response lẫn origin request/response, nhưng chỉ ở mức regional edge cache.
- Khi đó không dùng được CloudFront Functions, vì không thể dùng cả hai trên viewer events.
- Dùng khi cần khả năng Lambda@Edge có mà CloudFront Functions không có: thời gian chạy dài hơn, truy cập mạng rộng hơn, gọi API bên thứ ba...

**➕ Bổ sung**
**Hiểu sâu hơn**
- Chỉ Lambda@Edge khi bạn cần ít nhất một khả năng mà CloudFront Functions không có, và việc đó nằm ở viewer event (vì viewer event đã bị Lambda@Edge dùng).
- Mọi việc chạy ở regional edge cache, nên độ trễ cao hơn một chút và giá cao hơn.

**Ví dụ**
Viewer request cần kiểm tra token bằng cách gọi API xác thực bên thứ ba (cần network call tuỳ ý). CloudFront Functions không làm được → Lambda@Edge cho viewer request, và dùng luôn Lambda@Edge ở origin request nếu cần.

**Tình huống thi**
Hàm viewer request phải gọi một Secrets Manager/API bên ngoài rồi chặn request. Đáp án: Lambda@Edge. Sai: CloudFront Functions (không gọi mạng tuỳ ý) hoặc Lambda thông thường sau ALB (không chặn ở edge, tốn băng thông về origin).

---

### Slide 444 · CloudFront Functions vs. Lambda@Edge
![Slide 444](images/slide-0444.png)

**🎙️ Theo bài giảng**
Thầy đọc bảng so sánh, nhấn mạnh thời gian chạy tối đa.
- Runtime: JavaScript thuần vs Node.js và Python.
- Nơi chạy: edge locations vs regional edge caches.
- Trigger: CloudFront Functions chỉ viewer request/response; Lambda@Edge cả viewer và origin.
- Isolation: process vs VM.
- Thời gian tối đa: dưới 1 ms vs 30 giây (viewer trigger) và 30 giây (origin trigger). Với CloudFront Functions phải cực nhanh và cực đơn giản.
- Bộ nhớ tối đa: 2 MB vs 128 MB (viewer trigger) và 10 GB (origin trigger).
- Kích thước package: 10 KB vs 50 MB (cả hai loại trigger).
- Mạng/file system: 1 call tới origin đã cấu hình và không có file system vs mọi đích và có file system.
- Request body: CloudFront Functions không, Lambda@Edge có. CloudFront Functions chủ yếu để đọc header...
- Giá: CloudFront Functions có free tier và bằng 1/6 giá Lambda@Edge, nên nếu chuyển được logic sang CloudFront Functions thì có lợi. Lambda@Edge không có free tier, tính theo request và thời lượng.

**➕ Bổ sung**
**Hiểu sâu hơn**
Cách nhớ: CloudFront Functions = "nhỏ, nhanh, rẻ, chỉ viewer, chỉ header/URL". Lambda@Edge = "to hơn, chậm hơn, đắt hơn, đủ 4 sự kiện, đọc body, gọi mạng".

**Cách đọc đề**
| Từ khoá trong đề | Chọn |
|---|---|
| sub-millisecond, hàng triệu request/giây, lowest cost | CloudFront Functions |
| network access, body, file system, 3rd-party library, 30 giây | Lambda@Edge |
| origin request / origin response | Lambda@Edge |

**Tình huống thi**
Hàm cần chạy 5 giây để resize ảnh theo yêu cầu. Đáp án: Lambda@Edge (origin response, thời gian dài, bộ nhớ lớn). Sai: CloudFront Functions (giới hạn dưới 1 ms và bộ nhớ 2 MB).

---

### Slide 445 · CloudFront Functions vs. Lambda@Edge – Use Cases
![Slide 445](images/slide-0445.png)

**🎙️ Theo bài giảng**
- **CloudFront Functions:**
  - Chuẩn hoá cache key: biến đổi thuộc tính request (header, cookie, query string, URL) để có cache key tối ưu.
  - Thao tác header: thêm, sửa, xoá header của request hoặc response.
  - URL rewrite hoặc redirect.
  - Xác thực và phân quyền request ngay ở edge: tạo và kiểm tra token do user tạo (ví dụ JWT) để cho phép hoặc từ chối request.
- **Lambda@Edge:**
  - Thời gian chạy dài hơn (tối đa 30 giây cho cả hai loại trigger).
  - CPU hoặc memory điều chỉnh được.
  - Code phụ thuộc thư viện bên thứ ba, ví dụ AWS SDK để gọi dịch vụ AWS khác.
  - Truy cập mạng để dùng dịch vụ ngoài xử lý.
  - Truy cập file system (ví dụ cache cục bộ) hoặc đọc/sửa body của HTTP request.

**➕ Bổ sung**
- Từ khoá "request body", "gọi DynamoDB/dịch vụ khác", "xử lý lâu" → Lambda@Edge. Từ khoá "header", "redirect", "rẻ nhất, độ trễ thấp nhất" → CloudFront Functions.

**Hiểu sâu hơn**
- Chuẩn hoá cache key tăng hit ratio vì các request khác nhau về hình thức nhưng giống về nội dung dùng chung một bản cache.
- Kiểm tra JWT ở edge giúp chặn request sai trước khi tới origin, tiết kiệm tải backend.

**Ví dụ: thêm header bảo mật ở viewer response**
```javascript
function handler(event) {
  var response = event.response;
  response.headers['strict-transport-security'] =
    { value: 'max-age=63072000; includeSubdomains; preload' };
  return response;
}
```

**Tình huống thi**
Redirect `/old/*` sang `/new/*` bằng 301 cho hàng triệu request, chi phí thấp nhất. Đáp án: CloudFront Functions. Sai: Lambda@Edge, ALB rule (request phải tới origin, mất lợi ích edge).

---

### Slide 446 · CloudFront Functions vs. Lambda@Edge – Authentication and Authorization
![Slide 446](images/slide-0446.png)

**🎙️ Theo bài giảng**
- **CloudFront Functions:** chặn ở edge location, kiểm tra JWT trong header. Nếu sai, client nhận lỗi ngay mà request không đi tới origin.
- **Lambda@Edge:** chạy ở regional edge cache, chặn rồi chạy logic tuỳ biến, thậm chí gọi API bên thứ ba để kiểm tra authentication/authorization (slide minh hoạ Cognito hoặc OIDC bên thứ ba).

**➕ Bổ sung**
**Hiểu sâu hơn**
- JWT tự chứa chữ ký và hạn dùng, nên hàm chỉ cần xác thực chữ ký và đọc claim, không cần gọi dịch vụ ngoài. Đây là việc CloudFront Functions làm được.
- Khi cần hỏi dịch vụ ngoài (introspection, danh sách thu hồi, đăng nhập OIDC với redirect), phải dùng Lambda@Edge.

**Ví dụ**
```
Client + JWT -> Edge (CloudFront Function): hợp lệ? -> có: tiếp tục / không: trả 401 ngay
Client       -> Edge: chưa đăng nhập -> Lambda@Edge redirect tới IdP (OIDC/Cognito)
```

**Tình huống thi**
Kiểm tra JWT ở edge với độ trễ thấp nhất và chi phí thấp. Đáp án: CloudFront Functions. Nếu đề nói "gọi IdP bên thứ ba để xác minh token", đáp án đổi thành Lambda@Edge.

---

### Slide 447 · CloudFront Functions: Loading Content based on User-Agent
![Slide 447](images/slide-0447.png)

**🎙️ Theo bài giảng**
- Tình huống: S3 bucket + CloudFront, có user desktop và mobile cùng xin ảnh mèo độ phân giải cao (1920x1080).
- Desktop (User-Agent Chrome trên Mac): request đi thẳng tới S3 lấy ảnh đó.
- Mobile (iPhone Safari): gửi ảnh lớn là không hiệu quả. CloudFront Function kiểm tra header `User-Agent` và chuyển hướng theo loại thiết bị, đổi sang `cat-640-320.jpg` (độ phân giải thấp hơn), S3 trả ảnh nhỏ này.
- Tức là function sửa request để đổi đích của request.

**➕ Bổ sung**
**Hiểu sâu hơn**
CloudFront cho phép origin trả nội dung khác nhau theo thiết bị, nhưng nếu làm ở origin thì cache lẫn lộn hoặc cần forward header `User-Agent` (cache key vỡ vụn vì mỗi UA khác nhau). Làm ở edge function: chuẩn hoá về vài loại (mobile/desktop) rồi sửa URI, hit ratio vẫn tốt.

**Ví dụ**
```javascript
function handler(event) {
  var req = event.request;
  var ua = req.headers['user-agent'] ? req.headers['user-agent'].value : '';
  if (/iPhone|Android|Mobile/i.test(ua)) {
    req.uri = '/cat-640-320.jpg';
  }
  return req;
}
```
Cách khác không cần code: bật header `CloudFront-Is-Mobile-Viewer` trong cache policy.

**Bẫy**
Forward nguyên `User-Agent` vào cache key sẽ làm cache hit ratio rất thấp. Nên chuẩn hoá trước.

---

### Slide 448 · Lambda@Edge – Global Application
![Slide 448](images/slide-0448.png)

**🎙️ Theo bài giảng**
- Client lấy website HTML từ S3 bucket (static website hosting).
- Các dynamic API request gửi qua CloudFront để dùng cache. Lambda@Edge chạy ở regional edge cache có thể truy vấn bảng **DynamoDB**.
- Kết quả: API hoàn toàn global và serverless.
- Ở mức thi, cần hiểu khi nào dùng Lambda@Edge, khi nào CloudFront Functions.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mục tiêu: API toàn cầu, không server, độ trễ thấp. Lambda@Edge chạy gần user, truy cập DynamoDB (nên dùng **Global Tables** để bảng cũng gần user).

**Ví dụ**
```
Browser -> CloudFront -> (S3 website: HTML)
Browser -> CloudFront /api/* -> Lambda@Edge -> DynamoDB Global Table
```

**Tình huống thi**
API đọc cấu hình theo từng user, người dùng ở 4 châu lục, cần độ trễ thấp và serverless. Đáp án: CloudFront + Lambda@Edge + DynamoDB Global Tables. Sai: API Gateway + Lambda một Region (xa user), hay EC2 nhiều Region (không serverless, vận hành nhiều).

**Lưu ý**
Lambda@Edge chạy ở regional edge cache, nếu bảng DynamoDB chỉ ở một Region thì độ trễ vẫn cao vì phải gọi xa.

---

## Bài 97 – Amazon ElastiCache

### Slide 449 · Amazon ElastiCache Overview
![Slide 449](images/slide-0449.png)

**🎙️ Theo bài giảng**
- Như RDS là quan hệ được quản lý, ElastiCache là cache được quản lý, có ba công nghệ: Valkey, Redis OSS, Memcached.
- **Valkey:** bản fork mã nguồn mở của Redis, được khuyên dùng và rẻ hơn. Nó ra đời vì AWS fork Redis khi dự án không còn hoàn toàn open source.
- Cache là in-memory database, hiệu năng cao, độ trễ thấp, giảm tải DB cho workload đọc nhiều. Cái gì được query thường xuyên hoặc tính toán tốn kém thì nên cache, DB nhận ít query hơn nhiều.
- Giúp ứng dụng **stateless**, ví dụ nơi lưu session.
- AWS lo vá OS, tối ưu, setup, cấu hình, giám sát, phục hồi lỗi, backup. Bạn vẫn tự cấu hình setting và security group để truy cập.
- Dùng ElastiCache đòi hỏi **sửa nhiều code ứng dụng**, không miễn phí. Ứng dụng phải refactor để dùng cache. Cần nhớ điểm này khi làm đề thi.

**➕ Bổ sung**
- Muốn giảm tải đọc mà không sửa code: thêm read replica. Với DynamoDB không muốn sửa code nhiều: DAX.

**Hiểu sâu hơn**
- Cache giữ kết quả query tốn kém trong RAM. Ứng dụng kiểm tra cache trước, DB chỉ nhận phần còn lại. Hiệu quả khi dữ liệu đọc nhiều, ít đổi.
- ElastiCache cần dev sửa code (không trong suốt).

**Chọn công cụ cache**
| Nhu cầu | Chọn |
|---|---|
| Cache cho RDS/Aurora, session, leaderboard | ElastiCache (Valkey/Redis) |
| Cache cho DynamoDB, ít sửa code (API tương thích) | DAX |
| Giảm tải đọc, không sửa code | Read replica |
| Cache HTTP ở biên | CloudFront |
| Cache ở lớp API | API Gateway cache |

**Tình huống thi**
RDS MySQL quá tải do truy vấn đọc lặp lại, team chấp nhận thay đổi code. Đáp án: ElastiCache. Nếu đề nói "không được sửa code" thì chọn read replica. Với DynamoDB, đáp án là DAX, không phải ElastiCache.

---

### Slide 450 · ElastiCache Solution Architecture - DB Cache
![Slide 450](images/slide-0450.png)

**🎙️ Theo bài giảng**
- Ứng dụng (đã refactor) hỏi ElastiCache trước; không có thì lấy từ RDS và lưu vào ElastiCache. Chiến lược này gọi là **lazy loading**.
- Cache hit: lấy dữ liệu từ ElastiCache. Cache miss: đọc từ DB rồi ghi vào cache.
- Giúp giảm tải RDS, nhất là khi có hot key đọc rất thường xuyên.
- Phải có chiến lược **cache invalidation** để chỉ dùng dữ liệu mới nhất; không thì cache và RDS lệch nhau. Đây là bài toán rất khó của cache.

**➕ Bổ sung**
**Hiểu sâu hơn**
Hai chiến lược ghi cache phổ biến:
| | Lazy loading | Write-through |
|---|---|---|
| Khi nào ghi cache | Khi cache miss | Mỗi lần ghi DB |
| Dữ liệu cũ | Có thể (tới TTL) | Ít hơn |
| Lãng phí | Ít | Lưu cả dữ liệu không ai đọc |
| Miss lần đầu chậm | Có | Không |

Thường kết hợp thêm **TTL**.

**Ví dụ (lazy loading)**
```python
def get_user(uid):
    v = cache.get(f"user:{uid}")
    if v: return v                 # cache hit
    v = db.query_user(uid)         # cache miss
    cache.setex(f"user:{uid}", 300, v)
    return v
```

**Tình huống thi**
Dữ liệu trong cache luôn phải khớp DB ngay khi ghi. Đáp án: write-through (kèm TTL). Sai: chỉ lazy loading (có thể trả dữ liệu cũ).

---

### Slide 451 · ElastiCache Solution Architecture – User Session Store
![Slide 451](images/slide-0451.png)

**🎙️ Theo bài giảng**
- Ví dụ: ứng dụng chạy trên hai EC2, user vào qua load balancer, không bật session stickiness nên có thể rơi vào instance nào cũng được.
- User đăng nhập vào một instance; ứng dụng ghi session vào ElastiCache.
- Khi user vào instance khác, instance đó đọc session từ ElastiCache, biết user đã đăng nhập và trạng thái của họ.
- Nhờ vậy giải pháp stateless dù gặp instance nào. Đây là pattern rất phổ biến.

**➕ Bổ sung**
**Hiểu sâu hơn**
Server stateless thì thêm/bớt EC2 thoải mái. Session lưu ngoài server nên instance chết cũng không làm mất đăng nhập.

**Ví dụ**
```
SET session:abc123 '{"user":"an","cart":3}' EX 1800
GET session:abc123
```
Khoá session có hạn 30 phút. Mỗi lần user hoạt động có thể gia hạn.

**Tình huống thi**
Ứng dụng web sau ALB mất đăng nhập khi Auto Scaling xoá instance. Cần giải pháp session phân tán, độ trễ thấp. Đáp án: ElastiCache (Redis/Valkey) hoặc DynamoDB làm session store. Sai: sticky session (instance chết vẫn mất session và phân tải lệch).

**So sánh**
| | Sticky session | ElastiCache | DynamoDB |
|---|---|---|---|
| Mất khi instance chết | Có | Không | Không |
| Độ trễ | Thấp | Rất thấp | Thấp |

---

### Slide 452 · Valkey / Redis OSS vs Memcached
![Slide 452](images/slide-0452.png)

**🎙️ Theo bài giảng**
- **Valkey / Redis OSS:**
  - Multi-AZ với auto-failover (điểm phân biệt quan trọng).
  - Read replica để scale đọc và tăng HA.
  - Có persistence (AOF) và backup.
  - Use case: leaderboard, session.
  - Có replication; Redis cũng có clustering.
- **Memcached:**
  - Multi-node, chia dữ liệu (sharding).
  - Không persistence.
  - Vẫn có backup và restore cho bản Serverless.
  - Kiến trúc đa luồng (multi-threaded).
- Cần nhớ: sharding là chia dữ liệu ra nhiều instance, còn replication giống kiểu active-passive.

**➕ Bổ sung**
- Cần HA, failover, persistence, kiểu dữ liệu phong phú (sorted set cho leaderboard) → Redis/Valkey. Cache đơn giản, đa luồng, shard → Memcached.

**Hiểu sâu hơn**
- Redis/Valkey có kiểu dữ liệu phong phú (list, set, sorted set, hash), nên làm leaderboard, đếm, pub/sub được. Có replica và Multi-AZ failover, có snapshot.
- Memcached đơn giản: key-value, nhiều node, shard, đa luồng. Không replica nên mất node là mất phần dữ liệu đó (chấp nhận được với cache).

**Ví dụ**
Leaderboard game: `ZADD leaderboard 1500 player1` rồi `ZREVRANGE leaderboard 0 9` lấy top 10. Redis/Valkey làm được tự nhiên, Memcached thì không.

**Tình huống thi**
Cache cần tự failover sang replica và giữ dữ liệu sau khi restart. Đáp án: Redis/Valkey (Multi-AZ, persistence/snapshot). Sai: Memcached.
Cache đơn giản cần dung lượng và luồng xử lý lớn nhờ nhiều node, không cần HA. Đáp án: Memcached.

**Bẫy**
| | Replication | Sharding |
|---|---|---|
| Mục đích | HA, scale đọc | Scale dung lượng/ghi |
| Redis/Valkey | Có | Có (cluster mode) |
| Memcached | Không | Có |

---

## Bài 98 – Handling Extreme Rates

### Slide 453 · Handling Extreme Rates
![Slide 453](images/slide-0453.png)

**🎙️ Theo bài giảng**
Bài nói về giới hạn của từng tầng khi phải chịu lượng request cực cao, đi từ client vào trong.
- **Client / Route 53:** Route 53 là DNS toàn cầu, chịu được tải rất cao. Client cũng có thể cache dữ liệu từ API để bớt request vào hạ tầng.
- **CloudFront:** có cache, dễ đạt 100.000 request/giây.
- **Origin (ví dụ ALB, API Gateway):** ALB scale rất lớn, từng có vấn đề warm-up nhưng nay thì không. API Gateway có soft limit 10.000 RPS và có khả năng cache nên có thể chặn request ở đây.
- **Compute:** ASG hoặc ECS trên EC2 chậm vì phải bootstrap instance, nhưng vẫn scale tốt. Fargate nhanh hơn vì container chạy trên hạ tầng AWS. Lambda mặc định 1.000 concurrent execution mỗi region (soft limit, tăng được). Tầng compute không có khả năng cache.
- **Database:** RDS, Aurora, OpenSearch là provisioned, khó scale hơn (Aurora có thể là ngoại lệ). DynamoDB có auto scaling hoặc on-demand nên đọc/ghi cao hơn nhiều.
- **Cache dữ liệu:** Redis/Valkey tới 200 node, Memcached 20 node (sharding), DAX 10 node (primary + replica), giúp cache query DynamoDB.
- **Ổ đĩa:** EBS 16.000 IOPS (gp2), 64.000 IOPS (io1), cache dữ liệu lên EBS là pattern phổ biến. Instance Store cỡ hàng triệu IOPS, dùng làm local cache cho EC2. EFS có hai mode: General (hiệu năng tăng theo số file) hoặc Max I/O / provisioned I/O (muốn IOPS cao hơn số file).
- **Tích hợp/decouple:** SQS, SNS gần như không giới hạn. SQS FIFO khoảng 3.000 RPS với batching, hoặc 300 RPS không batching. Kinesis cần provision shard: mỗi shard 1 MB/s vào, 2 MB/s ra.
- **Static content:** CloudFront edge kèm S3; baseline S3 là 3.500 PUT và 5.500 GET mỗi prefix mỗi giây. Nếu dùng SSE-KMS thì giới hạn KMS (ví dụ 10.000 API call mỗi region, con số đổi theo region) sẽ thành điểm nghẽn. Compute cũng có thể gọi S3 trực tiếp, không bắt buộc qua CloudFront.
- **Kết luận:** càng đi về bên phải kiến trúc càng đắt, nên cache càng sớm càng rẻ. Cần cân nhắc caching ở phía trái, TTL, các network call, chi phí tính toán và độ trễ khi request đi sâu vào trong. Bài này nhằm cho thấy mọi giới hạn trên một slide, và vì sao xử lý ở edge tốt hơn xử lý ở tầng sâu.

**➕ Bổ sung**
**Ôn nhanh**
- [ ] CloudFront = CDN, cache ở edge, tích hợp Shield/WAF/Route 53.
- [ ] S3 private + OAC; ALB/EC2 private + VPC Origin.
- [ ] Origin group = failover giữa primary và secondary (có thể khác region).
- [ ] Origin Shield = cache cho cache, giảm tải origin.
- [ ] Geo restriction, signed URL/cookie, field level encryption: ba cách kiểm soát truy cập và bảo vệ dữ liệu.
- [ ] CloudFront Functions (JS, dưới 1 ms, rẻ) vs Lambda@Edge (Node/Python, 30 s, đọc body, mạng).
- [ ] ElastiCache: lazy loading, session store. Redis/Valkey có HA và persistence, Memcached thì không.
- [ ] Giới hạn mỗi tầng: API Gateway 10k RPS, Lambda 1000 concurrent, S3 3500/5500 mỗi prefix.

**Hiểu sâu hơn**
Quy tắc: xử lý càng gần user càng rẻ và nhanh. Từ trái sang phải: client cache → CloudFront → API Gateway cache → cache app (ElastiCache/DAX) → DB. Mỗi tầng sâu hơn tốn nhiều tiền, và có giới hạn riêng.

**Tình huống thi**
API công khai sẽ có đột biến 100.000 request/giây, dữ liệu đọc nhiều, phần lớn giống nhau. API Gateway mặc định có giới hạn khoảng 10.000 RPS (soft limit). Đáp án: đặt CloudFront phía trước và cache response (kèm TTL ngắn). Sai: chỉ tăng Lambda concurrency (DB vẫn nghẽn, tốn kém), hay chỉ thêm read replica (không đỡ API Gateway).

**Bẫy**
| Điểm nghẽn | Cách xử lý |
|---|---|
| S3 SSE-KMS bị throttle theo KMS | Dùng S3 Bucket Keys, hoặc SSE-S3 nếu được |
| DB provisioned | Cache trước DB, hoặc dùng DynamoDB on-demand |
| Lambda concurrency | Tăng quota, reserved/provisioned concurrency, đệm bằng SQS |
| SQS FIFO | Bật batching/high throughput mode |
