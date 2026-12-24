# Phần 03 – Identity & Federation (Danh tính & Liên kết)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 9–101, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 4 – IAM](#bài-4--iam) (slide 9–19)
- [Bài 5 – IAM Access Analyzer](#bài-5--iam-access-analyzer) (slide 20–21)
- [Bài 6 – STS](#bài-6--sts) (slide 22–29)
- [Bài 7 – Identity Federation & Cognito](#bài-7--identity-federation--cognito) (slide 30–38)
- [Bài 8 – SAML vs SCIM vs OAuth 2.0 vs OIDC](#bài-8--saml-vs-scim-vs-oauth-20-vs-oidc) (slide 39–44)
- [Bài 9 – IAM Roles Anywhere](#bài-9--iam-roles-anywhere) (slide 45–46)
- [Bài 10 – AWS Directory Services](#bài-10--aws-directory-services) (slide 47–55)
- [Bài 11 – AWS Organizations](#bài-11--aws-organizations) (slide 56–64)
- [Bài 12 – Organizations Policies – Types and SCPs](#bài-12--organizations-policies--types-and-scps) (slide 65–70)
- [Bài 13 – Organizations Policies – Tags, Regions and More](#bài-13--organizations-policies--tags-regions-and-more) (slide 71–77)
- [Bài 14 – Organizations – RCPs and Data Perimeters](#bài-14--organizations--rcps-and-data-perimeters) (slide 78–82)
- [Bài 15 – AWS IAM Identity Center](#bài-15--aws-iam-identity-center) (slide 83–89)
- [Bài 16 – AWS Control Tower](#bài-16--aws-control-tower) (slide 90–95)
- [Bài 17 – AWS Resource Access Manager – RAM](#bài-17--aws-resource-access-manager--ram) (slide 96–100)
- [Bài 18 – Summary of Identity & Federation](#bài-18--summary-of-identity--federation) (slide 101)

---

## Bài 4 – IAM

### Slide 9 · Identity & Federation
![Slide 9](images/slide-0009.png)

**🎙️ Theo bài giảng**
Slide chỉ là trang mở đầu phần, không có nội dung riêng trong video.

**➕ Bổ sung**
Phần này là nền cho cả kỳ thi: ai được làm gì, trong account nào, đăng nhập bằng cách nào. Nếu cuối khóa còn mơ hồ, hãy quay lại đọc phần này.

---

### Slide 10 · IAM – What should you know by now
![Slide 10](images/slide-0010.png)

**🎙️ Theo bài giảng**
Thầy bỏ qua kiến thức cơ bản, chỉ nhắc lại:
- **User**: credential dài hạn. Có thể gom vào group.
- **Role**: credential ngắn hạn, lấy qua **STS** (assume role) để làm các việc role được phép.
- **EC2 instance role**: instance lấy credential ngắn hạn từ EC2 metadata service. Mỗi instance chỉ gắn **một role** tại một thời điểm. Nhờ đó instance truy cập được S3, DynamoDB…
- **Service role**: gán cho chính dịch vụ. Ví dụ API Gateway hay CodeDeploy cần thao tác lên Auto Scaling group hoặc Lambda thì dịch vụ đó phải có role với đủ quyền.
- **Cross-account role**: để làm việc ở account khác. Không bao giờ chia sẻ credential của user giữa các account, luôn dùng assume role.
- **Policy** có 3 loại: AWS managed (AWS viết, có thể thay đổi theo thời gian, mỗi cái làm một việc cụ thể); customer managed (bạn viết, gắn cho nhiều user/role, có version); inline (gắn cho đúng một user/role, không chia sẻ được).
- **Resource-based policy**: ví dụ S3 bucket policy, SQS queue policy. Sẽ có nhiều pattern hay từ đây.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Long-term credentials | Credential dài hạn |
| Short-term credentials | Credential ngắn hạn, tự hết hạn |
| Inline policy | Policy gắn trực tiếp vào một danh tính |
| Resource-based policy | Policy gắn trên tài nguyên |

Mẹo thi: "ứng dụng trên EC2 cần truy cập S3" → **instance role**, không nhúng access key vào code.

**Hiểu sâu hơn**: user có credential dài hạn (password, access key) nên nếu lộ thì rủi ro kéo dài. Role không có credential cố định: mỗi lần dùng, STS cấp một bộ `AccessKeyId + SecretAccessKey + SessionToken` tự hết hạn. Vì vậy mọi thứ "không phải người thật" (EC2, Lambda, ECS task, CI/CD) nên dùng role.

**Ví dụ**: ứng dụng trên EC2 đọc S3. Instance profile gắn role `AppRole`; SDK tự gọi metadata service lấy credential và tự làm mới.
```bash
# trên instance (IMDSv2)
TOKEN=$(curl -s -X PUT http://169.254.169.254/latest/api/token -H "X-aws-ec2-metadata-token-ttl-seconds: 60")
curl -s -H "X-aws-ec2-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/iam/security-credentials/AppRole
```

**Tình huống thi**: app Java trên EC2 cần ghi vào DynamoDB, team định lưu access key trong file cấu hình. Đáp án đúng: tạo IAM role với quyền DynamoDB tối thiểu, gắn vào instance. Sai: lưu key trong file hay Parameter Store (vẫn là key dài hạn, phải xoay), dùng key của root.

**Bẫy / So sánh**
| Loại policy | Ai viết | Dùng lại được | Có version |
|---|---|---|---|
| AWS managed | AWS | Có | AWS tự cập nhật |
| Customer managed | Bạn | Có | Có (tối đa 5 version) |
| Inline | Bạn | Không, 1-1 với danh tính | Không |

---

### Slide 11 · IAM Policies Deep Dive
![Slide 11](images/slide-0011.png)

**🎙️ Theo bài giảng**
- Policy là tài liệu JSON gồm: Effect, Action, Resource, Condition và đôi khi Policy Variables.
- Ví dụ trong bài: statement Allow `ec2:AttachVolume` và `ec2:DetachVolume` trên mọi EC2 instance, kèm condition `StringEquals` theo resource tag `Department = Development`. Kết quả: chỉ instance có tag đó mới gắn/gỡ volume được. Policy có thể phức tạp hơn nhiều, nhưng AWS vận hành theo kiểu này.
- **Explicit Deny** luôn thắng mọi Allow. Sẽ có một bài riêng về thứ tự đánh giá policy.
- Best practice: **least privilege**, chỉ cấp đúng thứ cần dùng.
- **IAM Access Advisor**: xem các quyền đã cấp và lần cuối mỗi quyền được dùng. Quyền không ai dùng một năm thì cân nhắc gỡ.
- **Access Analyzer**: phân tích tài nguyên đang chia sẻ cho bên ngoài (ví dụ S3 bucket mở cho account khác ngoài dự kiến) để khóa lại.
- Nếu chưa quen policy thì nên vào link ví dụ trên slide đọc vài mẫu.

**➕ Bổ sung**
Access Advisor trả lời "quyền nào không được dùng". Access Analyzer trả lời "ai bên ngoài truy cập được". Hai công cụ này hay bị đánh tráo trong đáp án.

**Hiểu sâu hơn**: một statement trả lời 4 câu hỏi: ai (Principal, chỉ có ở resource policy / trust policy), làm gì (Action), trên cái gì (Resource), khi nào (Condition). Mặc định là implicit deny. Allow chỉ có hiệu lực khi không có Deny nào khớp.

**Ví dụ**: chỉ cho dev của team "Development" gắn/gỡ EBS volume trên instance có tag đúng.
```json
{ "Effect": "Allow",
  "Action": ["ec2:AttachVolume", "ec2:DetachVolume"],
  "Resource": "arn:aws:ec2:*:*:instance/*",
  "Condition": { "StringEquals": { "aws:ResourceTag/Department": "Development" } } }
```

**Tình huống thi**: công ty muốn gỡ quyền thừa của 200 IAM role mà không làm hỏng ứng dụng. Cách làm: xem **Access Advisor** (last accessed) để biết dịch vụ nào không dùng, hoặc sinh policy từ CloudTrail bằng Access Analyzer. Sai: dùng Access Analyzer external access (nó tìm chia sẻ ra ngoài, không nói quyền nào thừa).

**Bẫy**: Access Advisor = quyền nào **không dùng**. Access Analyzer = ai **bên ngoài** vào được. Credential report = trạng thái credential (key, MFA, password) của user.

---

### Slide 12 · IAM AWS Managed Policies – AdministratorAccess
![Slide 12](images/slide-0012.png)

**🎙️ Theo bài giảng**
- Mặc định nếu không khai báo gì thì mọi thứ bị từ chối.
- Thêm một statement `Allow`, `Action: *`, `Resource: *` thì có toàn quyền admin.
- Vì admin dùng rất phổ biến nên AWS cung cấp sẵn thành managed policy.

**➕ Bổ sung**
**Hiểu sâu hơn**: `AdministratorAccess` thực chất là policy `Allow *:*`. Tuy nhiên nó vẫn **không** vượt được SCP, permission boundary hay explicit Deny. Admin của một account không thể làm gì bị SCP của Organizations chặn.

**Ví dụ**
```json
{ "Effect": "Allow", "Action": "*", "Resource": "*" }
```

**Tình huống thi**: developer đã có `AdministratorAccess` nhưng không tạo được S3 bucket ở Region `us-west-2`. Nguyên nhân thường gặp: một SCP (hoặc permission boundary) đang Deny Region đó. Đáp án đúng là kiểm tra SCP/boundary, không phải thêm policy Allow nữa vì Allow không thắng được Deny.

**Bẫy**: "Admin" không có nghĩa là "mọi thứ". Root user của member account cũng bị SCP giới hạn (management account thì không).

---

### Slide 13 · IAM AWS Managed Policies – PowerUserAccess
![Slide 13](images/slide-0013.png)

**🎙️ Theo bài giảng**
- `PowerUserAccess` ít đặc quyền hơn admin. Statement đầu: `Allow` + **`NotAction`** gồm `iam:*`, `organizations:*`, `account:*` trên mọi resource, nghĩa là không cho làm gì với IAM, Organizations và Account.
- Statement sau vẫn cho một vài action: `iam:CreateServiceLinkedRole`, `iam:DeleteServiceLinkedRole`, `iam:ListRoles`, `organizations:DescribeOrganization`, `account:ListRegions`.
- Vì sao dùng `NotAction` mà không `Deny`? Nếu Deny `iam:*` rồi lại Allow vài action IAM thì các action đó vẫn bị chặn do explicit Deny. `NotAction` giúp hai ý này cùng tồn tại.

**➕ Bổ sung**
`Allow + NotAction` = "cho tất cả trừ nhóm này". Nó **không** tự từ chối nhóm bị loại, chỉ là không cấp.

**Hiểu sâu hơn**: `NotAction` + `Allow` nghĩa là "cho mọi action trừ danh sách này". Nó không từ chối nhóm bị loại. Nếu một policy khác cấp `iam:*` thì người dùng vẫn có quyền IAM.

**Ví dụ**
```json
{ "Effect": "Allow",
  "NotAction": ["iam:*", "organizations:*", "account:*"],
  "Resource": "*" }
```
Developer có policy này tạo được EC2, Lambda, S3… nhưng gọi `iam:CreateUser` sẽ bị implicit deny.

**Tình huống thi**: cho developer toàn quyền dịch vụ, không được quản lý user/role. Đáp án: `PowerUserAccess`. Sai: `AdministratorAccess` (quá rộng), tự viết nhiều Allow từng dịch vụ (khó bảo trì).

**Bẫy / So sánh**
| Cấu trúc | Ý nghĩa |
|---|---|
| `Allow` + `NotAction: X` | Cho mọi thứ trừ X (X không bị cấm tường minh) |
| `Deny` + `NotAction: X` | Cấm mọi thứ trừ X (hay dùng trong SCP chặn Region) |

---

### Slide 14 · IAM Policies Conditions
![Slide 14](images/slide-0014.png)

**🎙️ Theo bài giảng**
Condition gồm ba phần: operator, key, value. Các nhóm operator:
- **String** (`StringEquals`, `StringNotEquals`, `StringLike`…): ví dụ so sánh principal tag `job-category`, hoặc `s3:prefix` để mỗi user chỉ vào thư mục home của mình.
- **Numeric**: bằng, khác, nhỏ hơn…
- **Date**: so sánh ngày, hữu ích để cấp quyền tạm thời cho một dịch vụ.
- **Bool**: `aws:SecureTransport` (kiểm SSL), `aws:MultiFactorAuthPresent` (kiểm MFA).
- **IpAddress / NotIpAddress** với `aws:SourceIp` dạng CIDR (ví dụ /24): hay dùng trong S3 bucket policy để chỉ cho IP nguồn nhất định.
- **ArnEquals, ArnLike**, và **Null** (kiểm xem giá trị có tồn tại không).
- Không cần nhớ chi tiết. Chỉ cần biết là làm được, để khi đề hỏi thì chọn IAM policy thay vì viết script riêng.

**➕ Bổ sung**
Ép HTTPS cho bucket: statement `Deny` với `"Bool": {"aws:SecureTransport": "false"}`.

**Hiểu sâu hơn**: Condition biến policy từ "tĩnh" thành "theo ngữ cảnh": cùng một người nhưng khác IP, khác giờ, có MFA hay không thì kết quả khác. Mỗi condition gồm operator, key và giá trị. Nhiều key trong cùng một operator là AND, nhiều giá trị của một key là OR.

**Ví dụ**: chỉ cho xóa EC2 khi đăng nhập có MFA và đến từ dải IP văn phòng.
```json
{ "Effect": "Allow", "Action": "ec2:TerminateInstances", "Resource": "*",
  "Condition": {
    "Bool": { "aws:MultiFactorAuthPresent": "true" },
    "IpAddress": { "aws:SourceIp": "203.0.113.0/24" } } }
```

**Tình huống thi**: bucket chỉ được truy cập từ IP công ty, mọi nơi khác bị chặn. Dùng bucket policy `Deny` với `NotIpAddress` trên `aws:SourceIp`. Lưu ý: nếu truy cập đi qua VPC endpoint thì `aws:SourceIp` không còn là IP public, phải dùng `aws:SourceVpce` hoặc `aws:SourceVpc`.

**Bẫy**: `aws:SourceIp` không phù hợp khi dịch vụ AWS gọi thay bạn (ví dụ CloudFormation). Dùng `aws:ViaAWSService` để loại trừ.

---

### Slide 15 · IAM Policies Variables and Tags
![Slide 15](images/slide-0015.png)

**🎙️ Theo bài giảng**
- Biến hay gặp nhất: `${aws:username}`. Resource `arn:aws:s3:::mybucket/${aws:username}/*` cho mỗi user thao tác trên prefix trùng tên mình, tức mỗi người có "thư mục" riêng.
- Biến của AWS: `aws:CurrentTime`, `aws:TokenIssueTime`, `aws:principaltype`, `aws:SecureTransport`, `aws:SourceIp`, `aws:userid`, `ec2:SourceInstanceARN`.
- Biến theo dịch vụ: `s3:prefix`, `s3:max-keys`, `s3:x-amz-acl`, `sns:Endpoint`, `sns:Protocol`.
- Biến dựa trên tag: `iam:ResourceTag/key-name`, `aws:PrincipalTag/key-name`.
- Rất mạnh, nên xem các ví dụ ở link trước để thấy hết phạm vi.

**➕ Bổ sung**
Phân quyền theo tag (ABAC) giúp một policy dùng cho nhiều team thay vì viết policy riêng cho từng người.

**Hiểu sâu hơn**: policy variable giúp một policy phục vụ nhiều người. AWS thay `${aws:username}` bằng tên người gọi lúc đánh giá. Với tag, `aws:PrincipalTag/X` là tag của người gọi, `aws:ResourceTag/X` là tag của tài nguyên. Đây là nền của **ABAC** (attribute-based access control).

**Ví dụ**: mỗi user chỉ vào "thư mục" riêng trong một bucket chung.
```json
{ "Effect": "Allow", "Action": ["s3:GetObject", "s3:PutObject"],
  "Resource": "arn:aws:s3:::company-home/${aws:username}/*" }
```
ABAC: user có tag `Project=Alpha` chỉ được thao tác EC2 có tag `Project=Alpha`.
```json
"Condition": { "StringEquals": { "aws:ResourceTag/Project": "${aws:PrincipalTag/Project}" } }
```

**Tình huống thi**: 500 developer chia thành 40 dự án, mỗi người chỉ được dùng tài nguyên của dự án mình, không muốn sửa policy mỗi khi có dự án mới. Đáp án: ABAC với tag trên principal và tài nguyên. Sai: tạo 40 policy/role riêng (RBAC, tăng công quản lý).

**So sánh**: RBAC cần thêm policy khi thêm nhóm. ABAC chỉ cần gắn tag đúng.

---

### Slide 16 · IAM Roles vs Resource Based Policies
![Slide 16](images/slide-0016.png)

**🎙️ Theo bài giảng**
- Phần trọng tâm thi. Có hai cách: gắn policy lên tài nguyên (ví dụ S3 bucket policy), hoặc dùng role làm "proxy".
- Ví dụ: user ở account A cần vào S3 bucket ở account B.
  - Cách 1: assume một role ở account B, role đó có quyền với bucket.
  - Cách 2: bucket policy ở B cho phép user của A.
- Cả hai đều cho user A vào được bucket, nhưng có một khác biệt rất lớn (slide sau).

**➕ Bổ sung**
**Hiểu sâu hơn**: cả hai cách đều cho phép truy cập cross-account, nhưng khác ở "danh tính lúc gọi". Cách role: bạn trở thành role ở account B. Cách resource policy: bạn vẫn là user của account A, bucket B chỉ ghi "tin user này". Với resource policy cross-account, thường cần **cả hai phía**: policy của B cho phép principal A, và identity policy ở A cho phép user dùng action đó.

**Ví dụ**: bucket policy ở account B cho user ở account A.
```json
{ "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::111111111111:user/alice" },
  "Action": "s3:GetObject", "Resource": "arn:aws:s3:::bucket-b/*" }
```

**Tình huống thi**: hai account cần chia sẻ dữ liệu một bucket, team muốn ít thay đổi nhất, không muốn người dùng phải chuyển role. Resource-based policy là lựa chọn đơn giản hơn. Role phù hợp hơn khi dịch vụ không hỗ trợ resource policy.

**Bẫy**: không phải dịch vụ nào cũng có resource policy (ví dụ EC2 không có). Khi đó bắt buộc dùng role.

---

### Slide 17 · IAM Roles vs Resource Based Policies (khác biệt)
![Slide 17](images/slide-0017.png)

**🎙️ Theo bài giảng**
- Khi assume role (dù là user, application hay service), bạn **bỏ quyền gốc** và nhận quyền của role. Ở cách 1, user A mất quyền của mình ở account A trong lúc đang dùng role ở B.
- Với resource-based policy, principal **không phải bỏ quyền nào**.
- Use case: user ở account A cần **scan DynamoDB table ở account A** rồi **ghi nội dung vào S3 bucket ở account B**. User cần làm việc ở hai account cùng lúc, nên dùng quyền IAM ở A cho DynamoDB và **resource policy trên bucket ở B** cho phép ghi. Đây là case rất tiêu biểu cho resource-based policy.
- Dịch vụ hỗ trợ resource-based policy ngày càng nhiều: S3, SNS, SQS, Lambda, ECR, Backup, EFS, Glacier, AWS Artifact, Secrets Manager, ACM, KMS, CloudWatch Logs, API Gateway, EventBridge… Gần như mọi tài nguyên quan trọng đều có.

**➕ Bổ sung**
Cần làm việc với **hai account cùng lúc** mà không đổi quyền → resource-based policy. Chỉ cần "vào" account khác để làm việc ở đó → assume role.

**Hiểu sâu hơn**: khi `AssumeRole`, session mới chỉ mang quyền của role. Quyền gốc tạm thời "biến mất". Với resource policy thì principal vẫn mang quyền gốc cộng thêm quyền được resource cấp. Đây là lý do thi hay hỏi use case "làm việc ở hai account cùng lúc".

**Ví dụ**: job ở account A quét DynamoDB (A) rồi ghi file vào S3 (B).
```
Job (role ở A) --Scan--> DynamoDB (A)        # dùng quyền IAM ở A
Job (role ở A) --PutObject--> S3 bucket (B)  # bucket policy ở B cho phép principal A
```
Nếu dùng AssumeRole sang B để ghi S3, job mất quyền đọc DynamoDB ở A trong session đó.

**Tình huống thi**: Lambda ở account A đọc SQS (A) và ghi vào S3 (B) trong cùng một invocation, yêu cầu ít code nhất. Đáp án: bucket policy ở B cho execution role của Lambda. Sai: assume role sang B rồi gọi lại SQS (credential không còn dùng cho A), tạo IAM user ở B với access key (credential dài hạn).

**So sánh**
| | AssumeRole | Resource-based policy |
|---|---|---|
| Quyền gốc | Mất trong session | Giữ |
| Cần đổi credential | Có | Không |
| Dịch vụ hỗ trợ | Mọi dịch vụ | Chỉ dịch vụ có resource policy |

---

### Slide 18 · IAM Permission Boundaries
![Slide 18](images/slide-0018.png)

**🎙️ Theo bài giảng**
- Permission boundary dùng được cho **user và role**, không dùng cho group.
- Là tính năng nâng cao: dùng một managed policy để đặt **quyền tối đa** mà một IAM entity có thể có.
- Ví dụ: boundary cho `s3:*`, `cloudwatch:*`, `ec2:*`; policy của user chỉ cho `iam:CreateUser`. Hai thứ kết hợp cho kết quả **không có quyền nào**, vì `iam:CreateUser` nằm ngoài boundary.

**➕ Bổ sung**
Quyền hiệu lực = phần giao của boundary và identity policy. Boundary không tự cấp quyền.

**Hiểu sâu hơn**: boundary là "trần quyền". Identity policy có thể rất rộng, nhưng quyền hiệu lực chỉ là phần nằm trong boundary. Boundary không bao giờ cấp quyền, chỉ giới hạn. Một người không có identity policy thì boundary dù rộng cũng không giúp gì.

**Ví dụ**: boundary cho `s3:*`, `ec2:*`. Identity policy gắn cho user: `s3:*` và `iam:CreateUser`.
```
Boundary:         s3:*  ec2:*
Identity policy:  s3:*  iam:CreateUser
Hiệu lực (giao):  s3:*              # iam:CreateUser bị cắt
```
Gắn bằng CLI:
```bash
aws iam put-user-permissions-boundary --user-name alice \
  --permissions-boundary arn:aws:iam::123456789012:policy/DevBoundary
```

**Tình huống thi**: giao cho team lead quyền tạo role cho ứng dụng nhưng đảm bảo role đó không vượt quyền cho phép. Đáp án: cho lead `iam:CreateRole` với điều kiện `iam:PermissionsBoundary` phải bằng ARN boundary đã định. Sai: SCP (áp cả account chứ không riêng lead), giao quyền admin IAM.

**Bẫy**: boundary dùng cho user và role, **không** cho group. Session policy cũng chỉ giới hạn, không cấp.

---

### Slide 19 · IAM Permission Boundaries (use cases)
![Slide 19](images/slide-0019.png)

**🎙️ Theo bài giảng**
- Dùng chung được với **SCP của Organizations**: quyền cuối cùng là phần giao của SCP, permission boundary và identity-based policy.
- Use case:
  - Ủy quyền cho người không phải admin làm một số việc trong khuôn khổ boundary, ví dụ tạo IAM user mới.
  - Cho developer tự gán policy và tự quản lý quyền, nhưng không thể leo thang đặc quyền (tự biến mình thành admin).
  - Hạn chế **một user cụ thể**, thay vì hạn chế cả account bằng Organizations + SCP.

**➕ Bổ sung**
| Công cụ | Phạm vi | Gắn vào |
|---|---|---|
| SCP | Cả account / OU | Organizations |
| Permission boundary | Một user hoặc role | IAM |
| Identity policy | Cấp quyền thực tế | User, group, role |

Mẹo thi: "cho developer tạo role nhưng không được tạo role mạnh hơn mình" → permission boundary, kèm điều kiện bắt buộc gắn boundary khi tạo role.

**Hiểu sâu hơn**: có ba lớp giới hạn độc lập (SCP, boundary, session policy) và một lớp cấp quyền (identity/resource policy). Quyền cuối là phần được cấp mà đồng thời nằm trong mọi lớp giới hạn. Mỗi lớp trả lời một câu: SCP "account này được làm gì", boundary "danh tính này tối đa làm gì", identity policy "danh tính này được cấp gì".

**Ví dụ**: ủy quyền tạo user cho helpdesk mà không cho họ nâng quyền.
```json
{ "Effect": "Allow", "Action": ["iam:CreateUser", "iam:PutUserPermissionsBoundary"],
  "Resource": "*",
  "Condition": { "StringEquals": { "iam:PermissionsBoundary": "arn:aws:iam::123456789012:policy/HelpdeskBoundary" } } }
```
Mọi user do helpdesk tạo đều bị gắn boundary, không thể tự cấp mình quyền admin.

**Tình huống thi**: chỉ một user bị nghi ngờ cần giảm quyền, không muốn đụng tới cả account. Đáp án: permission boundary cho user đó. SCP quá rộng; xóa policy có thể làm hỏng việc khác.

**So sánh**: SCP = trần cho cả account/OU. Boundary = trần cho một user/role. Session policy = trần cho một session (truyền lúc AssumeRole).

---


## Bài 5 – IAM Access Analyzer

### Slide 20 · IAM Access Analyzer
![Slide 20](images/slide-0020.png)

**🎙️ Theo bài giảng**
- Là tính năng trong IAM console, dùng để tìm tài nguyên đang được **chia sẻ ra bên ngoài**.
- Hỗ trợ: S3 bucket, IAM role, KMS key, Lambda function và layer, SQS queue, Secrets Manager secret.
- Lý do cần: các tài nguyên này có thể gắn resource policy hoặc chia sẻ cho account khác. Nhiều khi bạn quên mất, dữ liệu có thể bị bên ngoài truy cập và thành rủi ro bảo mật.
- Bạn khai báo **zone of trust** = các account của bạn hoặc cả AWS Organization. Ai nằm ngoài zone mà có quyền vào tài nguyên thì bị báo thành **finding**.
- Ví dụ: một S3 bucket chia sẻ cho role, user, một account khác, client bên ngoài theo IP và VPC endpoint. Nếu zone of trust là account của bạn, role/user/VPC endpoint thuộc account bạn thì không sao, còn account khác và client bên ngoài bị báo finding. Bạn xem finding trong console và quyết định xử lý nếu thấy là rủi ro.

**➕ Bổ sung**
Mẹo thi: "phát hiện tài nguyên bị chia sẻ ngoài organization" → IAM Access Analyzer. Nó chỉ **phát hiện**, không tự chặn.

**Hiểu sâu hơn**: Access Analyzer đọc resource policy (và cấu hình chia sẻ) bằng suy luận logic, so với **zone of trust** bạn chọn (account hoặc organization). Điều gì cho phép principal ngoài zone truy cập thì thành **finding**. Bạn có thể archive finding nếu chia sẻ là chủ ý. Có thể tạo analyzer ở từng Region, và delegated administrator cho cả organization.

**Ví dụ**: bucket `partner-exports` có bucket policy cho account đối tác. Zone of trust là organization của bạn, nên xuất hiện finding "external access". Bạn xác nhận đây là chủ ý và archive nó. Nếu có finding "Principal: *" thì phải xử lý ngay.

**Tình huống thi**: kiểm toán yêu cầu liệt kê mọi KMS key và IAM role cho phép account ngoài organization truy cập. Đáp án: IAM Access Analyzer với zone of trust là organization. Sai: Config rule (kiểm cấu hình từng resource, không suy luận quyền truy cập ngoài), GuardDuty (phát hiện hành vi bất thường), Macie (tìm dữ liệu nhạy cảm trong S3).

**Bẫy**: Access Analyzer chỉ **phát hiện**, không chặn. Muốn chặn thì dùng RCP, SCP hoặc sửa policy.

---

### Slide 21 · IAM Access Analyzer – Policy Validation & Generation
![Slide 21](images/slide-0021.png)

**🎙️ Theo bài giảng**
- **Policy validation**: kiểm policy theo cú pháp và best practice. Kết quả gồm general warning, security warning, error, suggestion, kèm khuyến nghị cụ thể để cải thiện.
- **Policy generation**: tạo IAM policy khớp với hoạt động thực tế.
  - Ví dụ: Lambda gọi API vào S3 bucket hoặc Kinesis Data Stream. Các API call này được ghi vào **CloudTrail**.
  - Access Analyzer đọc CloudTrail log, tối đa **90 ngày**, rồi sinh policy với action và service chi tiết.
  - Policy sinh ra gần với best practice vì chỉ gồm các API call ứng dụng đã thực sự gọi trong 90 ngày qua.

**➕ Bổ sung**
Use case: Lambda đang chạy với policy rộng cho tiện. Sau vài tuần, sinh policy từ CloudTrail rồi thay policy cũ.
Mẹo thi: "tạo least-privilege policy từ hoạt động thực tế" → Access Analyzer policy generation (nguồn là CloudTrail).

**Hiểu sâu hơn**: policy generation giải quyết vấn đề "không biết cần quyền gì nên cấp rộng". Quy trình: chạy ứng dụng với role rộng, chọn role và khoảng thời gian (tối đa 90 ngày) trong Access Analyzer, chỉ định trail CloudTrail, nó sinh policy dựa trên action đã gọi. Với một số dịch vụ nó chỉ ra action cấp dịch vụ, bạn cần xem lại Resource (thường là `*`).

**Ví dụ**: luồng tinh gọn quyền cho Lambda.
```
Role rộng (s3:*, kinesis:*) -> chạy 30 ngày -> CloudTrail ghi API call
   -> Access Analyzer sinh policy (s3:GetObject, kinesis:PutRecord)
   -> gắn policy mới, gỡ policy rộng
```

**Tình huống thi**: team bảo mật muốn áp least privilege cho role đang dùng thật, không đoán quyền. Đáp án: Access Analyzer policy generation từ CloudTrail. Sai: Access Advisor (chỉ cho biết dịch vụ nào đã dùng, không sinh policy), policy validation (kiểm cú pháp, không biết nhu cầu thực).

**So sánh**
| Tính năng | Làm gì |
|---|---|
| Policy validation | Kiểm cú pháp, cảnh báo bảo mật của policy bạn viết |
| Policy generation | Sinh policy từ hoạt động CloudTrail |
| External access findings | Tìm tài nguyên chia sẻ ra ngoài zone of trust |

---

## Bài 6 – STS

### Slide 22 · Using STS to Assume a Role
![Slide 22](images/slide-0022.png)

**🎙️ Theo bài giảng**
- STS quan trọng: cho assume role giữa các account, trong cùng account, và là nền của identity federation.
- Quy trình: tạo IAM role (cùng account hoặc cross-account), định nghĩa principal nào được truy cập role, rồi dùng **STS (Security Token Service)** gọi `AssumeRole` để lấy credential tạm và đóng vai role đó.
- Credential tạm có hiệu lực **15 phút đến 12 giờ**.
- Sơ đồ: user gọi `AssumeRole` lên STS, STS kiểm tra quyền và cấu hình, trả credential tạm để truy cập role đích.

**➕ Bổ sung**
```bash
aws sts assume-role --role-arn arn:aws:iam::222222222222:role/UpdateApp \
  --role-session-name dev-session --duration-seconds 3600
```

**Hiểu sâu hơn**: STS là "quầy phát thẻ tạm". Bạn chứng minh được phép (qua trust policy của role + quyền `sts:AssumeRole` của bạn), STS phát `AccessKeyId`, `SecretAccessKey`, `SessionToken`. Cần cả ba giá trị khi gọi API. Hết hạn là vô dụng, không phải thu hồi.

**Ví dụ**: trust policy cho phép account nguồn assume role.
```json
{ "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::111111111111:root" },
  "Action": "sts:AssumeRole" }
```
Principal là `root` của account nghĩa là "account đó", không phải riêng root user. Account nguồn vẫn phải cấp `sts:AssumeRole` cho user/role cụ thể bên trong.

**Tình huống thi**: pipeline ở account Tools cần deploy sang account Prod, không muốn lưu key dài hạn. Đáp án: role trong Prod tin account Tools, pipeline assume role. Sai: tạo IAM user trong Prod rồi lưu key.

**Bẫy**: thời hạn mặc định của `AssumeRole` là 1 giờ. Role chaining (role assume role khác) bị giới hạn tối đa 1 giờ.

---

### Slide 23 · Assuming a Role with STS
![Slide 23](images/slide-0023.png)

**🎙️ Theo bài giảng**
Các tình huống assume role:
- Cho IAM user trong account của bạn truy cập tài nguyên ở account khác cũng của bạn.
- Cho user ở account của **bên thứ ba** vào account bạn.
- Cho dịch vụ AWS truy cập tài nguyên AWS (service role).
- Cho user xác thực từ bên ngoài (identity federation). Phần federation sẽ học sâu vì cần nắm hết.

**Thu hồi session**: có thể thu hồi session và credential đang hoạt động của một role bằng cách đổi policy, thêm statement điều kiện thời gian, hoặc dùng managed policy `AWSRevokeOlderSessions`. Nhờ điều kiện thời gian, role không dùng được nữa với token cấp trước mốc đó, thêm một lớp an toàn.

Nhắc lại: khi assume role, bạn bỏ quyền gốc và nhận quyền của role. Đã so sánh role với resource-based policy ở bài trước.

**➕ Bổ sung**
**Hiểu sâu hơn**: một role có hai phần: **trust policy** (ai được assume) và **permission policy** (assume xong làm được gì). Nhầm hai phần này là lỗi cấu hình hay gặp. Cùng một cơ chế phục vụ người, dịch vụ, bên thứ ba và federated user.

**Ví dụ**: thu hồi session đang chạy của một role khi nghi bị lộ. Cách này gắn policy deny với điều kiện thời gian cấp token (đó là việc console làm khi bấm "Revoke active sessions").
```json
{ "Effect": "Deny", "Action": "*", "Resource": "*",
  "Condition": { "DateLessThan": { "aws:TokenIssueTime": "2026-12-24T00:00:00Z" } } }
```
Session cấp trước mốc này bị chặn. Người dùng hợp lệ chỉ cần assume lại để lấy token mới.

**Tình huống thi**: credential tạm của một role bị lộ, nhưng ứng dụng khác vẫn dùng role đó. Đáp án: Revoke active sessions (deny theo `aws:TokenIssueTime`), không xóa role. Sai: đổi password user (không ảnh hưởng token đã cấp), xóa role (làm hỏng mọi workload dùng nó).

**Bẫy**: thu hồi chỉ chặn token cũ; không cần đổi trust policy.

---

### Slide 24 · Providing Access to an IAM User in Your or Another AWS Account That You Own
![Slide 24](images/slide-0024.png)

**🎙️ Theo bài giảng**
- Đây là trường hợp trong vòng tròn tin cậy của bạn (account bạn sở hữu). Slide kế sẽ nói về account bạn **không** sở hữu.
- Ví dụ: tạo role ở account A (hoặc một account khác của bạn) cho phép terminate EC2 instance. User assume role đó để thực hiện.
- Lợi ích:
  - Phải **cấp quyền assume rõ ràng** cho user.
  - Có thể buộc user chủ động chuyển sang role qua Console, CLI hoặc API `AssumeRole`. Đây là thêm một lớp bảo mật.
  - Có thể thêm **MFA** vào role để chỉ user đăng nhập bằng MFA mới assume được.
  - Đạt least privilege và audit bằng CloudTrail.
- Thầy nhấn mạnh: bước trung gian này thêm nhiều bảo mật cho thao tác nguy hiểm như terminate EC2, và solutions architect nên nghĩ đến pattern này thường xuyên.

**➕ Bổ sung**
Trust policy bắt MFA:
```json
"Condition": { "Bool": { "aws:MultiFactorAuthPresent": "true" } }
```

**Hiểu sâu hơn**: thay vì cho user quyền nguy hiểm ngay trong tài khoản hằng ngày, tách ra một role "đặc quyền" và buộc user chủ động chuyển vào khi cần. Đây là phiên bản AWS của `sudo`. Mọi lần chuyển đều được CloudTrail ghi lại với tên session.

**Ví dụ**: role `EC2Terminator` cho phép xóa instance, chỉ assume được khi có MFA.
```json
{ "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::222222222222:user/bob" },
  "Action": "sts:AssumeRole",
  "Condition": { "Bool": { "aws:MultiFactorAuthPresent": "true" } } }
```
```bash
aws sts assume-role --role-arn arn:aws:iam::222222222222:role/EC2Terminator \
  --role-session-name bob-cleanup --serial-number arn:aws:iam::222222222222:mfa/bob --token-code 123456
```

**Tình huống thi**: bảo vệ thao tác xóa tài nguyên production khỏi lỗi vô ý của dev. Đáp án: role riêng + MFA condition, dev assume khi cần. Sai: cho quyền thẳng trong policy của user (không có lớp kiểm soát).

**So sánh**: lỗi "AccessDenied khi assume" thường do thiếu một trong hai phía: trust policy của role, hoặc `sts:AssumeRole` ở identity policy của user.

---

### Slide 25 · Cross account access with STS
![Slide 25](images/slide-0025.png)

**🎙️ Theo bài giảng**
Phần ôn lại cách STS cross-account chạy. Có account Production (S3 bucket `productionapp`) và account Development (hai group: Testers, Developers). Muốn cho Developers vào bucket:
1. Admin ở Production tạo role `UpdateApp` cho account Development quyền đọc/ghi bucket.
2. Ở Development, cấp cho group Developers quyền assume role `UpdateApp`.
3. Member của group Developers gọi STS để xin truy cập role.
4. STS trả credential tạm của role.
5. Dùng credential đó truy cập bucket.

Thầy chốt lại cho chắc, vì phần sau sẽ phức tạp hơn.

**➕ Bổ sung**
Cross-account cần **hai phía**: trust policy của role (bên đích) và quyền `sts:AssumeRole` trong identity policy (bên nguồn).

**Hiểu sâu hơn**: cross-account assume role luôn cần hai phía đồng ý. Production: role `UpdateApp` có trust policy cho account Development và permission policy S3. Development: group Developers có quyền `sts:AssumeRole` trên ARN của role. Thiếu phía nào cũng lỗi.

**Ví dụ**: policy cấp cho group Developers ở Development.
```json
{ "Effect": "Allow", "Action": "sts:AssumeRole",
  "Resource": "arn:aws:iam::333333333333:role/UpdateApp" }
```
```
Developer -> STS (AssumeRole UpdateApp) -> credential tạm -> S3 productionapp
```

**Tình huống thi**: Testers cũng ở account Development nhưng không được vào Production. Đáp án: chỉ gắn quyền `sts:AssumeRole` cho group Developers; trust policy của role có thể tin cả account nhưng không ai khác có quyền assume. Cách khác: thu hẹp trust vào role/user cụ thể.

**Bẫy**: trust policy tin `root` của account Development chưa đủ, user phải có quyền `sts:AssumeRole`.

---

### Slide 26 · Providing Access to AWS Accounts Owned by Third Parties
![Slide 26](images/slide-0026.png)

**🎙️ Theo bài giảng**
- **Zone of trust** = account và organization bạn sở hữu. Bên thứ ba (ví dụ công ty tư vấn, đối tác cung cấp dịch vụ) nằm ngoài, không thuộc organization của bạn.
- Dùng **IAM Access Analyzer** để biết tài nguyên nào (ví dụ S3 bucket) đang được chia sẻ ra ngoài zone of trust.
- Muốn cấp quyền cho bên thứ ba cần:
  - **Account ID** của bên thứ ba.
  - **External ID**: bí mật chung giữa bạn và bên thứ ba, để gắn duy nhất role với đúng đối tác. Phải khai báo khi định nghĩa trust và khi assume role. Do **bên thứ ba chọn**.
  - Policy quyền cho role.

**➕ Bổ sung**
Trust policy ví dụ:
```json
{
  "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::999999999999:root" },
  "Action": "sts:AssumeRole",
  "Condition": { "StringEquals": { "sts:ExternalId": "partner-secret-123" } }
}
```

**Hiểu sâu hơn**: External ID giải quyết bài toán SaaS đối tác (monitoring, backup, FinOps) vào account khách hàng. Đối tác dùng chung một account AWS cho mọi khách, nên cần cách phân biệt khách này với khách kia. External ID duy nhất cho từng khách, do đối tác sinh, khách đưa vào trust policy.

**Ví dụ**: công ty tư vấn có Account ID riêng cần đọc Cost Explorer của bạn. Bạn tạo role với trust policy như ở trên (Principal là account tư vấn + `sts:ExternalId`), đưa ARN role cho họ. Họ gọi:
```bash
aws sts assume-role --role-arn arn:aws:iam::444444444444:role/CostReader \
  --role-session-name consultant --external-id partner-secret-123
```

**Tình huống thi**: nhà cung cấp SaaS cần truy cập account khách hàng một cách an toàn, ngăn khách khác lợi dụng. Đáp án: role cross-account với External ID. Sai: chia sẻ access key của IAM user (dài hạn, khó thu hồi), chỉ dựa vào Account ID (không chống được confused deputy).

**Bẫy**: External ID **không phải** mật khẩu bí mật để xác thực người; nó chống nhầm lẫn đại diện. Nó không thay MFA hay trust policy.

---

### Slide 27 · The confused deputy
![Slide 27](images/slide-0027.png)

**🎙️ Theo bài giảng**
Sơ đồ lấy từ tài liệu AWS: account của bạn bên trái, bên thứ ba ở giữa, account kẻ tấn công bên phải. Kẻ tấn công dùng account giữa để tấn công bạn.

*Khi không có External ID*
- Bạn tạo `ExampleRole` và đưa ARN cho bên thứ ba (account giữa) để họ assume vào tài nguyên của bạn.
- Account bên phải bảo bên thứ ba rằng "đây là role trong account của tôi", nhưng thực ra đưa đúng ARN `ExampleRole` của bạn.
- Account giữa không xác minh được role đó thuộc bên trái hay phải, nên assume role. Họ tưởng làm việc trên account phải, nhưng thật ra thao tác trên account bên trái.
- Đó là "confused deputy": account giữa bị nhầm.

*Khi có External ID* (thầy nhấn mạnh đây là câu hỏi thi)
- Bạn và account giữa thống nhất một External ID bí mật. Khi assume ARN, account giữa phải gửi kèm ID đó nên vào được role.
- Kẻ tấn công dùng lại ARN của bạn nhưng không biết ID, nên chỉ đưa ID khác cho account giữa. External ID không khớp, truy cập bị từ chối.

Kết luận: bên thứ ba cần vào account bạn một cách an toàn → STS `AssumeRole` + **External ID**.

**➕ Bổ sung**
**Hiểu sâu hơn**: confused deputy là khi một bên có quyền (deputy) bị lừa dùng quyền đó cho kẻ không có quyền. Đối tác (deputy) có quyền assume role của mọi khách. Kẻ tấn công cũng là khách của đối tác, đưa ARN role của bạn như thể của mình. Đối tác dùng quyền của mình assume role của bạn rồi đưa dữ liệu cho kẻ tấn công.

**Ví dụ**: luồng khi có External ID.
```
Bạn   : trust partner + ExternalId = "A-123" (đối tác sinh cho bạn)
Kẻ xấu: bảo đối tác dùng role ARN của bạn, nhưng đối tác gửi ExternalId "X-999" của kẻ xấu
STS   : "A-123" != "X-999" -> AccessDenied
```
Với dịch vụ AWS thay mặt bạn (SNS, S3 notification…), cơ chế tương đương là điều kiện `aws:SourceArn` / `aws:SourceAccount` trong resource policy.

**Tình huống thi**: câu hỏi thi khá chắc chắn: "ngăn confused deputy khi cho bên thứ ba assume role" → External ID. Sai: giới hạn IP, thêm MFA, hoặc dùng ARN role bí mật.

**Bẫy**: External ID chỉ có tác dụng khi **trust policy của bạn** yêu cầu nó. Đối tác tự gửi ID mà trust policy không check thì vô nghĩa.

---

### Slide 28 · Session Tags in STS
![Slide 28](images/slide-0028.png)

**🎙️ Theo bài giảng**
- Khi assume role, hoặc khi federation dùng STS, bạn có thể truyền **session tag** trong lời gọi API. Ví dụ `Department=HR`. STS trả credential tạm mang session tag.
- Trong IAM policy dùng condition `aws:PrincipalTag`: so tag trong policy với tag được truyền lúc assume, để đảm bảo principal gọi request có đúng tag. Slide ghi ví dụ: cho principal truyền session tag chỉ khi principal đó có sẵn tag quy định.
- Ví dụ: S3 bucket `hr-docs` có policy `StringEquals` `aws:PrincipalTag/Department = HR`. Chỉ người đã assume với session tag đó mới gọi API vào bucket được.
- Đặc biệt hữu ích khi federate user qua STS và muốn điều kiện policy dựa trên tag đi qua federation.

**➕ Bổ sung**
**Hiểu sâu hơn**: session tag là thuộc tính gắn vào session lúc assume, đi theo credential tạm suốt phiên. Nhờ đó ABAC chạy được với federated user hoặc role dùng chung: một role, nhiều người, mỗi người một bộ tag. Muốn truyền tag, trust policy phải cho phép `sts:TagSession`.

**Ví dụ**: trust policy cho phép truyền tag.
```json
{ "Effect": "Allow", "Principal": { "AWS": "arn:aws:iam::111111111111:root" },
  "Action": ["sts:AssumeRole", "sts:TagSession"] }
```
```bash
aws sts assume-role --role-arn arn:aws:iam::555555555555:role/HrAccess \
  --role-session-name amy --tags Key=Department,Value=HR
```

**Tình huống thi**: 1 role dùng chung cho 20 phòng ban, mỗi phòng ban chỉ truy cập bucket có tag cùng phòng ban, không tạo 20 role. Đáp án: session tag + ABAC (`aws:PrincipalTag`). Sai: 20 role riêng (khó quản lý).

**Bẫy**: nếu quên `sts:TagSession` trong trust policy thì lời gọi có `--tags` bị từ chối.

---

### Slide 29 · STS Important APIs
![Slide 29](images/slide-0029.png)

**🎙️ Theo bài giảng**
- `AssumeRole`: cơ bản nhất, vào role trong account mình hoặc cross-account.
- `AssumeRoleWithSAML`: lấy credential cho user đăng nhập bằng SAML.
- `AssumeRoleWithWebIdentity`: cho user đăng nhập bằng IdP như Amazon Cognito, Login with Amazon, Facebook, Google, hoặc IdP tương thích OpenID Connect. AWS **không còn khuyên** dùng API này, nên dùng Cognito.
- `GetSessionToken`: dùng cho MFA, khi đăng nhập bằng MFA để lấy credential (từ user hoặc root user).
- `GetFederationToken`: lấy credential tạm cho federated user, thường qua một proxy app phát token trong mạng công ty cho ứng dụng phân tán.
- Bốn API đầu quan trọng nhất; thầy cho rằng API thứ năm có lẽ không vào đề.

**➕ Bổ sung**
Mẹo thi: "bắt MFA khi gọi CLI" → `GetSessionToken`. "Corporate dùng SAML" → `AssumeRoleWithSAML`.

**Hiểu sâu hơn**: mỗi API ứng với một nguồn danh tính khác nhau. Nhớ theo câu hỏi "bạn xác thực bằng gì": đã có AWS principal → `AssumeRole`; assertion SAML → `AssumeRoleWithSAML`; token OIDC → `AssumeRoleWithWebIdentity`; MFA → `GetSessionToken`; broker tự chế → `GetFederationToken`.

**Ví dụ**: bắt MFA khi dùng CLI.
```bash
aws sts get-session-token --serial-number arn:aws:iam::123456789012:mfa/alice --token-code 654321
```
Kết quả là credential tạm đã mang cờ MFA, dùng được với policy có `aws:MultiFactorAuthPresent`.

**Tình huống thi**: GitHub Actions workflow cần deploy lên AWS không dùng key. Đáp án: OIDC provider + `AssumeRoleWithWebIdentity`. Sai: `GetFederationToken` (cho broker tự viết), `AssumeRoleWithSAML` (GitHub không phát SAML assertion cho việc này).

**So sánh**
| API | Đầu vào | Dùng cho |
|---|---|---|
| AssumeRole | Credential AWS | Cross-account, trong account |
| AssumeRoleWithSAML | SAML assertion | Federation doanh nghiệp |
| AssumeRoleWithWebIdentity | Token OIDC | Web/mobile, CI, EKS |
| GetSessionToken | Credential + MFA | MFA cho user/root |
| GetFederationToken | Credential của broker | Custom identity broker |

---

## Bài 7 – Identity Federation & Cognito

### Slide 30 · Identity Federation in AWS
![Slide 30](images/slide-0030.png)

**🎙️ Theo bài giảng**
- Federation cho người dùng **ngoài AWS** quyền truy cập tài nguyên AWS trong account của bạn. User đã có trong directory của công ty, nên không tạo IAM user riêng mà quản lý user ngoài AWS.
- Use case: công ty có hệ thống định danh riêng (ví dụ Active Directory), hoặc web/mobile app cần truy cập tài nguyên AWS.
- Luồng: trước hết phải thiết lập **trust** giữa AWS và identity provider (bước này chỉ vẽ ở slide này). User đăng nhập vào IdP, nhận credential cho AWS, rồi truy cập AWS bằng credential tạm đó.
- Các kiểu: **SAML 2.0**, **custom identity broker**, **web identity federation** (có hoặc không Cognito), **IAM Identity Center**. Thầy giảng ba kiểu đầu trước. Identity Center là thế hệ mới và có bài riêng, nhưng thi vẫn cần biết hết.

**➕ Bổ sung**
**Hiểu sâu hơn**: federation = "mượn danh tính từ nơi khác". AWS không giữ password của nhân viên; nó tin một IdP đã xác thực họ, rồi đổi bằng chứng đó lấy credential tạm. Lợi ích: một nơi quản lý user (offboarding một chỗ), không có IAM user dư thừa, không có access key dài hạn.

**Ví dụ**: công ty 3.000 nhân viên đã có Active Directory. Thay vì tạo 3.000 IAM user, dùng ADFS/IAM Identity Center để nhân viên đăng nhập bằng tài khoản AD và nhận role theo nhóm AD.

**Tình huống thi**: công ty có AD on-prem, muốn nhân viên vào console không tạo IAM user. Đáp án hiện đại: IAM Identity Center nối với AD/IdP. Cách cũ: SAML 2.0 federation trực tiếp. Sai: đồng bộ user vào IAM bằng script, hoặc dùng chung một IAM user.

**So sánh**
| Nhu cầu | Chọn |
|---|---|
| Nhân viên, nhiều account | IAM Identity Center |
| Nhân viên, IdP SAML, 1-2 account | SAML 2.0 federation |
| IdP không có SAML | Custom identity broker |
| Người dùng app web/mobile | Cognito |

---

### Slide 31 · SAML 2.0 Federation
![Slide 31](images/slide-0031.png)

**🎙️ Theo bài giảng**
- SAML 2.0 (Security Assertion Markup Language) là chuẩn mở của nhiều IdP như ADFS. Tích hợp được với Microsoft Active Directory (qua ADFS) hoặc bất kỳ IdP tương thích SAML 2.0.
- Truy cập Console, CLI hoặc API bằng credential tạm. Không cần tạo IAM user cho từng nhân viên.
- Cần thiết lập trust giữa IAM và IdP SAML 2.0 theo **cả hai chiều**.
- Bên dưới dùng API `AssumeRoleWithSAML` của STS, đổi SAML assertion lấy credential tạm.
- Đây là cách cũ. **IAM Identity Center** là cách mới, được quản lý và đơn giản hơn, nhưng vẫn phải học SAML federation.

**➕ Bổ sung**
**Hiểu sâu hơn**: "trust hai chiều" nghĩa là: (1) IdP phải biết AWS là service provider (tải metadata của AWS, relying party trust); (2) AWS phải biết IdP (tạo **IAM identity provider** bằng file metadata XML của IdP). Sau đó tạo role có trust policy cho SAML provider đó.

**Ví dụ**: trust policy của role cho SAML.
```json
{ "Effect": "Allow",
  "Principal": { "Federated": "arn:aws:iam::123456789012:saml-provider/CorpADFS" },
  "Action": "sts:AssumeRoleWithSAML",
  "Condition": { "StringEquals": { "SAML:aud": "https://signin.aws.amazon.com/saml" } } }
```
IdP gửi trong assertion claim chỉ định role ARN và provider ARN mà user được dùng.

**Tình huống thi**: công ty có ADFS, muốn nhân viên vào AWS console bằng đăng nhập hiện tại, 1 account. Đáp án: IAM SAML identity provider + role, user đăng nhập qua ADFS. Sai: AD Connector (dùng cho dịch vụ như WorkSpaces, không phải cấp console qua ADFS), Cognito (dành cho người dùng app).

**Bẫy**: khi có nhiều account, mỗi account phải tạo SAML provider và role riêng. Đó là lý do Identity Center được ưu tiên.

---

### Slide 32 · SAML 2.0 Federation – AWS API Access
![Slide 32](images/slide-0032.png)

**🎙️ Theo bài giảng**
Luồng khi user muốn truy cập S3 bằng API:
1. App gửi yêu cầu xác thực tới portal/IdP của công ty.
2. IdP kiểm tra với identity store (ví dụ dựa trên LDAP).
3. Đăng nhập thành công thì IdP trả **SAML assertion**, bằng chứng user đúng là người đó.
4. User gọi `AssumeRoleWithSAML` lên STS kèm assertion. STS xác minh assertion đến từ nguồn tin cậy.
5. STS trả credential tạm.
6. User gọi AWS API bằng credential này.

**➕ Bổ sung**
**Hiểu sâu hơn**: ở luồng này user đã đăng nhập vào portal công ty; portal mới là bên gọi STS. Điểm quan trọng: **IdP xác thực trước, AWS sau**. AWS không bao giờ thấy password.

**Ví dụ**: ứng dụng nội bộ tải báo cáo từ S3.
```
User -> Portal công ty -> IdP (LDAP) -> SAML assertion
User/app -> STS AssumeRoleWithSAML(assertion, role ARN, provider ARN) -> credential tạm
App -> S3 GetObject
```
```bash
aws sts assume-role-with-saml --role-arn <role> --principal-arn <saml-provider> --saml-assertion file://assertion.b64
```

**Tình huống thi**: script CLI trong mạng công ty cần credential AWS dựa trên đăng nhập AD. Đáp án: lấy SAML assertion từ IdP rồi `AssumeRoleWithSAML`. Sai: tạo access key cho từng người.

**Bẫy**: `AssumeRoleWithSAML` không cần credential AWS để gọi; assertion là bằng chứng.

---

### Slide 33 · SAML 2.0 Federation – AWS Console Access
![Slide 33](images/slide-0033.png)

**🎙️ Theo bài giảng**
- Luồng gần giống API: vẫn có IdP và identity store LDAP, vẫn có bước xác thực và SAML assertion.
- Khác ở chỗ: user **POST** assertion tới **AWS sign-in endpoint for SAML** (`https://signin.aws.amazon.com/saml`). Endpoint này lấy credential qua STS và trả một **sign-in URL** cho Console. User được chuyển hướng (redirect) vào AWS Management Console.
- Hai luồng giống nhau vì cùng dùng SAML 2.0 federation.

**➕ Bổ sung**
**Hiểu sâu hơn**: với console không dùng STS API trực tiếp; trình duyệt POST assertion tới endpoint sign-in của AWS. Endpoint này tự gọi STS rồi trả URL đăng nhập đã gắn token (federation URL). User được chuyển vào console mà không nhập gì thêm.

**Ví dụ**
```
Browser -> IdP (đăng nhập) -> trang HTML chứa SAML assertion
Browser POST assertion -> https://signin.aws.amazon.com/saml
AWS sign-in -> STS -> trả redirect URL
Browser -> AWS Management Console (đã đăng nhập, role đã chọn)
```

**Tình huống thi**: nhân viên nhấn nút "AWS" trong portal công ty và vào thẳng console. Đây là SAML federation (IdP-initiated). Đáp án thi: SAML 2.0 + sign-in endpoint. Sai: tạo IAM user + password cho từng người.

**So sánh**
| | API access | Console access |
|---|---|---|
| Bên gọi | App/CLI | Trình duyệt |
| Bước cuối | `AssumeRoleWithSAML` | POST assertion tới `signin.aws.amazon.com/saml` |

---

### Slide 34 · SAML 2.0 Federation – Active Directory FS (ADFS)
![Slide 34](images/slide-0034.png)

**🎙️ Theo bài giảng**
- Cơ chế y hệt slide trước. Khác duy nhất: IdP phía trên bên trái là **Microsoft Active Directory Federation Services**, còn phía dưới bên phải là chính Active Directory nơi user nằm.
- Mục đích slide: phân biệt IdP (ADFS) với directory (Active Directory).

**➕ Bổ sung**
**Hiểu sâu hơn**: ADFS là **IdP/federation server** (phát assertion), còn Active Directory là **kho định danh** (lưu user, password). ADFS hỏi AD "user này đúng không", rồi mới ký assertion. Đừng nhầm hai thứ.

**Ví dụ**
```
User -> ADFS -> xác thực với AD (LDAP/Kerberos) -> SAML assertion -> AWS sign-in -> Console
```

**Tình huống thi**: công ty dùng Windows AD, muốn SSO vào console. Nếu đề nói "ADFS" → SAML federation. Nếu đề nói "nhiều account, quản lý tập trung" → Identity Center nối với AD.

**Bẫy**: ADFS cần dựng server riêng (on-prem), phải bảo trì. Identity Center giảm gánh nặng này.

---

### Slide 35 · Custom Identity Broker Application
![Slide 35](images/slide-0035.png)

**🎙️ Theo bài giảng**
- Chỉ dùng khi IdP **không tương thích SAML 2.0**.
- Luồng: user đăng nhập vào identity broker, broker kiểm tra đăng nhập với identity store, rồi chính broker xác thực và xin credential tạm từ AWS.
- Lần này không có API AWS nào dành sẵn, nên broker có quyền admin và xin credential trực tiếp từ STS. Broker phải **tự xác định IAM role phù hợp** cho từng user, tức việc quản lý user dồn vào broker.
- Broker dùng `AssumeRole` hoặc `GetFederationToken` của STS. Credential nhận về được chuyển cho user để gọi AWS API hoặc redirect vào Console.
- Đây là cách cũ, SSO sẽ học sau.

**➕ Bổ sung**
**Hiểu sâu hơn**: broker là ứng dụng bạn tự viết, đóng vai IdP-to-AWS. Nó tự xác thực user, tự quyết user nhận role nào, rồi gọi STS bằng credential của chính broker. Vì broker có quyền STS rộng nên phải bảo vệ rất kỹ. Dùng khi IdP không phát SAML.

**Ví dụ**: hệ thống đăng nhập cũ của công ty chỉ có LDAP.
```python
sts.get_federation_token(Name="alice", Policy=policy_json, DurationSeconds=3600)
```
Broker truyền `Policy` để giới hạn quyền xuống thấp hơn quyền của broker. Credential trả về được chuyển hoặc đổi sang URL console.

**Tình huống thi**: IdP không hỗ trợ SAML 2.0, cần cấp quyền AWS. Đáp án: custom identity broker (`AssumeRole`/`GetFederationToken`). Sai: SAML federation (IdP không hỗ trợ), Cognito user pool (dành cho người dùng app).

**Bẫy**: `GetFederationToken` cho phép gọi bằng IAM user, quyền hiệu lực là giao giữa quyền user và policy truyền vào.

---

### Slide 36 · Web Identity Federation – Without Cognito
![Slide 36](images/slide-0036.png)

**🎙️ Theo bài giảng**
- AWS **không khuyên** dùng nữa, nên dùng Cognito, nhưng vẫn phải biết.
- Bối cảnh khác với trước: môi trường không tin cậy, client truy cập dịch vụ AWS trực tiếp nhưng xác thực qua IdP bên thứ ba (Amazon, Google, Facebook, hoặc IdP tương thích OpenID Connect). Cần cấu hình trust với AWS.
- Luồng: client đăng nhập IdP, nhận web identity token, dùng API `AssumeRoleWithWebIdentity` của STS đổi token lấy credential tạm, rồi truy cập tài nguyên AWS trực tiếp.

**➕ Bổ sung**
**Hiểu sâu hơn**: client (app di động, web) lấy token từ IdP công khai (Google, Facebook, Amazon), rồi gọi thẳng STS `AssumeRoleWithWebIdentity`. App phải nhúng logic đổi token. AWS khuyên dùng Cognito vì nó gánh phần này và thêm tính năng.

**Ví dụ**: trust policy cho Google.
```json
{ "Effect": "Allow", "Principal": { "Federated": "accounts.google.com" },
  "Action": "sts:AssumeRoleWithWebIdentity",
  "Condition": { "StringEquals": { "accounts.google.com:aud": "<google-client-id>" } } }
```

**Tình huống thi**: mobile app cho đăng nhập bằng Facebook và lưu ảnh vào S3. Đáp án ưu tiên: **Cognito identity pool**. Cách "không Cognito" (`AssumeRoleWithWebIdentity` trực tiếp) vẫn đúng nhưng AWS khuyến nghị Cognito. Nếu cả hai nằm trong đáp án, chọn Cognito.

**Bẫy**: không bao giờ nhúng credential dài hạn vào app di động.

---

### Slide 37 · Web Identity Federation – With Cognito
![Slide 37](images/slide-0037.png)

**🎙️ Theo bài giảng**
- Được ưu tiên hơn cách trước, vì an toàn và đơn giản hơn. Tạo IAM role cho Cognito với **least privilege** và xây trust giữa OIDC IdP và AWS.
- Luồng: client đăng nhập IdP bên thứ ba, nhận ID token, đổi token đó với **Amazon Cognito** lấy Cognito token, rồi dùng Cognito token đổi với STS để có credential tạm cho AWS. Sau đó truy cập tài nguyên trực tiếp.
- Lợi ích của Cognito: hỗ trợ user **ẩn danh**, hỗ trợ **MFA**, **đồng bộ dữ liệu**.
- Cognito làm vai trò **token vending machine** vì đổi token lấy credential.

**➕ Bổ sung**
**Hiểu sâu hơn**: Cognito có hai thành phần dễ nhầm. **User pool**: thư mục người dùng + đăng nhập (trả JWT). **Identity pool**: đổi token (từ user pool hoặc IdP bên thứ ba) lấy **credential AWS tạm**. Nói "cấp credential AWS cho user app" là identity pool.

**Ví dụ**
```
App -> Google login -> ID token
App -> Cognito Identity Pool (token) -> STS -> credential tạm (role authenticated)
App -> S3 / DynamoDB trực tiếp
Khách chưa đăng nhập -> role unauthenticated (quyền thấp hơn)
```

**Tình huống thi**: app di động cần user (kể cả khách ẩn danh) tải ảnh lên S3, mỗi người chỉ vào thư mục của mình. Đáp án: Cognito identity pool, role với policy dùng `${cognito-identity.amazonaws.com:sub}`. Sai: API Gateway + Lambda cho mọi upload (tốn thêm), IAM user cho mỗi người.

**So sánh**
| | User pool | Identity pool |
|---|---|---|
| Làm gì | Đăng ký, đăng nhập, JWT | Cấp credential AWS |
| Đầu ra | ID/access token | Credential tạm (STS) |
| Dùng để | Authenticate user | Authorize truy cập dịch vụ AWS |

---

### Slide 38 · Web Identity Federation – IAM Policy
![Slide 38](images/slide-0038.png)

**🎙️ Theo bài giảng**
- Có thể giới hạn IAM policy cho user web identity bằng policy variable.
- Ví dụ trong bài: policy cho user chỉ list bucket với prefix là user ID của mình, và get/update/put object trong prefix đó.
- Các biến: `cognito-identity.amazonaws.com:sub`, `www.amazon.com:user_id`, `graph.facebook.com:id`, `accounts.google.com:sub`. Dùng chúng trong condition để user chỉ có đúng quyền cần thiết.
- Kết thúc: đây là các cách cũ, trừ khi dùng Cognito. Thầy khuyên xem lại bài này trước kỳ thi.

**➕ Bổ sung**
Ví dụ: `arn:aws:s3:::app-data/${cognito-identity.amazonaws.com:sub}/*`.

**Hiểu sâu hơn**: sau khi có credential, quyền vẫn phải thu hẹp từng người. Biến policy lấy định danh người dùng từ token (sub) để mỗi người chỉ vào đúng prefix của mình, dù tất cả dùng chung một role.

**Ví dụ**
```json
{ "Effect": "Allow", "Action": ["s3:GetObject", "s3:PutObject"],
  "Resource": "arn:aws:s3:::app-data/${cognito-identity.amazonaws.com:sub}/*" }
{ "Effect": "Allow", "Action": "s3:ListBucket", "Resource": "arn:aws:s3:::app-data",
  "Condition": { "StringLike": { "s3:prefix": "${cognito-identity.amazonaws.com:sub}/*" } } }
```
(Hai statement trong cùng mảng `Statement`.)

**Tình huống thi**: hàng triệu người dùng mobile, mỗi người chỉ vào dữ liệu của mình, không tạo hàng triệu IAM user. Đáp án: Cognito identity pool + role dùng policy variable. Sai: một bucket mỗi user, một role mỗi user.

**Bẫy**: `s3:ListBucket` áp lên **bucket**, nên cần điều kiện `s3:prefix` để giới hạn danh sách.

---

## Bài 8 – SAML vs SCIM vs OAuth 2.0 vs OIDC

### Slide 39 · SAML vs SCIM vs OAuth 2.0 vs OIDC
![Slide 39](images/slide-0039.png)

**🎙️ Theo bài giảng**
- Đề thi có thể nhắc bốn giao thức này, nên cần hiểu ở mức tổng quan. Slide này là bảng tóm tắt, các slide sau đi vào từng cái.
- Bảng (khớp slide):

| Giao thức | Làm gì | Trên AWS |
|---|---|---|
| SAML 2.0 | Sign-in (SSO), XML assertion từ IdP | Workforce SSO: Identity Center, `AssumeRoleWithSAML` |
| SCIM | Provisioning: tạo/sửa/xóa user và group | Okta / Entra ID đồng bộ vào Identity Center |
| OAuth 2.0 | Authorization: access token + scope để gọi API | Cognito app client, API Gateway JWT authorizer |
| OIDC | Sign-in, lớp danh tính trên OAuth 2.0, ID token JWT | Đăng nhập app, Cognito, EKS IRSA (`AssumeRoleWithWebIdentity`) |

**➕ Bổ sung**
**Hiểu sâu hơn**: bốn giao thức trả lời bốn câu hỏi khác nhau. SAML/OIDC: "bạn là ai" (authentication). OAuth 2.0: "app này được làm gì thay bạn" (authorization). SCIM: "danh sách user/group có đồng bộ không" (provisioning).

**Ví dụ**: nhân viên mới vào công ty. SCIM tạo user trong Identity Center. Nhân viên đăng nhập bằng SAML. Ứng dụng nội bộ gọi API bằng OAuth 2.0 access token.

**Tình huống thi**: Okta cần tự đồng bộ người dùng và nhóm vào AWS. Đáp án: SCIM. Sai: SAML (chỉ đăng nhập, không tạo user), OAuth (ủy quyền API).

**Bẫy / So sánh**
| Từ khóa trong đề | Giao thức |
|---|---|
| "XML assertion", workforce SSO | SAML 2.0 |
| "JWT ID token", web/CI login | OIDC |
| "access token", "scope" | OAuth 2.0 |
| "tự tạo/xóa user, group" | SCIM |

---

### Slide 40 · SAML 2.0 – Workforce Sign-In to AWS
![Slide 40](images/slide-0040.png)

**🎙️ Theo bài giảng**
- SAML 2.0 giúp nhân viên đăng nhập bằng tài khoản công ty rồi vào các account AWS. Là chuẩn XML: IdP ký một **assertion** xác nhận user là ai. IdP chính là directory công ty (Microsoft Entra ID, Okta, ADFS).
- Luồng: nhân viên đăng nhập IdP, IdP nối với IAM Identity Center, trả SAML assertion (XML đã ký), Identity Center đổi lấy credential tạm cho các account (Dev, Test, Prod).
- Không dùng Identity Center thì phải dùng API `AssumeRoleWithSAML`. Có Identity Center thì chỉ cần nối với IdP của công ty.
- Nhớ: SAML 2.0 dùng cho **sign-in**.

**➕ Bổ sung**
Không dùng Identity Center thì phải tạo IAM SAML provider ở từng account, rất vất vả khi có nhiều account.
Mẹo thi: "SSO cho nhân viên vào nhiều account AWS" → IAM Identity Center + IdP qua SAML.

**Hiểu sâu hơn**: assertion là tài liệu XML được IdP ký, chứa: bạn là ai, thuộc nhóm nào, thời hạn. AWS tin chữ ký nên tin nội dung. Identity Center nhận assertion rồi đổi thành role tương ứng ở từng account (qua permission set), nên nhân viên chỉ thấy các account được gán.

**Ví dụ**
```
Nhân viên -> Entra ID (MFA) -> SAML assertion -> IAM Identity Center
Identity Center -> access portal: [Dev] [Test] [Prod] -> chọn -> role tạm trong account đó
```

**Tình huống thi**: 40 account, công ty dùng Entra ID, muốn nhân viên SSO không phải tạo SAML provider ở 40 account. Đáp án: IAM Identity Center + Entra ID làm IdP bên ngoài. Sai: IAM SAML provider ở từng account (làm được nhưng rườm rà).

**Bẫy**: SAML đăng nhập; nếu đề nói "tạo user tự động" thì phải thêm SCIM.

---

### Slide 41 · SCIM – Automatic User & Group Provisioning
![Slide 41](images/slide-0041.png)

**🎙️ Theo bài giảng**
- Câu hỏi: làm sao giữ user/group trên AWS đồng bộ tự động với directory công ty? Dùng **SCIM**, API chuẩn để tạo, cập nhật, xóa user và group.
- Directory (Entra ID, Okta) đẩy mọi user và group sang IAM Identity Center nhờ SCIM, ví dụ nhóm Developers và Admins. Sau đó gán permission set cho từng group để vào các account.
- Người rời công ty bị vô hiệu ở directory, SCIM đồng bộ nên cũng bị gỡ khỏi Identity Center.
- SCIM lo provisioning, SAML 2.0 lo đăng nhập và lấy credential AWS. Trên thực tế dùng **cả hai**.

**➕ Bổ sung**
Mẹo thi: "tự động tạo/xóa user khi nhân viên vào/nghỉ" → SCIM.

**Hiểu sâu hơn**: SAML với IdP ngoài chỉ chuyển danh tính lúc đăng nhập, không cho AWS biết danh sách user/group. SCIM bổ sung phần đó: IdP chủ động gọi API SCIM của Identity Center khi có thay đổi (thêm, đổi nhóm, vô hiệu). Nhờ vậy bạn gán permission set cho **group** có sẵn.

**Ví dụ**: nhân viên chuyển từ team Dev sang team Ops trong Okta. SCIM cập nhật group membership trong Identity Center. Lần đăng nhập sau, người đó tự có permission set của Ops, mất permission set của Dev.

**Tình huống thi**: nhân viên nghỉ việc nhưng vẫn truy cập AWS vì user còn trong Identity Center. Giải pháp lâu dài: bật SCIM để vô hiệu hóa ở IdP tự đồng bộ. Sai: dựa vào quy trình thủ công xóa từng user.

**So sánh**: SAML = "mở cửa" lúc đăng nhập. SCIM = "cập nhật danh sách khách" liên tục.

---

### Slide 42 · OAuth 2.0 – Access Tokens for APIs
![Slide 42](images/slide-0042.png)

**🎙️ Theo bài giảng**
- OAuth 2.0 là lớp **authorization**: app lấy token để gọi API. Server cấp **access token** kèm **scope**, scope xác định app được làm gì.
- Luồng: client kết nối **Cognito User Pool** (đóng vai authorization server), gửi client ID và secret. Sau khi đăng nhập, User Pool trả access token kèm scope.
- Client gọi **API Gateway** có **JWT authorizer**. Authorizer kiểm tra token và scope trước khi gọi backend, đảm bảo token đủ scope để gọi Lambda ở backend. Nếu hợp lệ thì backend được gọi.

**➕ Bổ sung**
Ví dụ: token chỉ có scope `orders/read` thì GET được, POST bị từ chối.

**Hiểu sâu hơn**: OAuth 2.0 tách "ai đăng nhập" khỏi "app được phép gì". Access token chứa scope (ví dụ `orders/read`). Resource server (API) kiểm token và scope mà không cần biết password.

**Ví dụ**: API Gateway HTTP API với JWT authorizer trỏ vào Cognito User Pool.
```
Client -> Cognito User Pool (login + scope orders/read) -> access token (JWT)
Client -> API Gateway (Authorization: Bearer <token>) -> JWT authorizer kiểm issuer, audience, scope -> Lambda
```

**Tình huống thi**: API phục vụ app mobile, cần xác thực người dùng và giới hạn từng endpoint theo scope, ít code nhất. Đáp án: Cognito User Pool + API Gateway authorizer (JWT/Cognito). Sai: IAM auth (dành cho caller có credential AWS), tự viết Lambda authorizer (nhiều code hơn).

**Bẫy**: OAuth 2.0 là **authorization**. Muốn biết "người dùng là ai" thì dùng OIDC (ID token).

---

### Slide 43 · OIDC – Web Identity Federation
![Slide 43](images/slide-0043.png)

**🎙️ Theo bài giảng**
- OIDC là Web Identity Federation: cho code chạy ngoài AWS lấy credential AWS mà **không lưu access key**. Dựa trên OpenID Connect, lớp sign-in phía trên OAuth 2.0. IdP phát hành ID token ký, dạng JWT.
- Ví dụ GitHub Actions: cần tin cậy một identity provider (IAM OIDC provider). Workflow gửi JWT lên STS, STS kiểm tra trust policy của role (kiểm repo) xem role có tin OIDC provider của GitHub không. Hợp lệ thì trả credential tạm. Sau đó từ GitHub Actions có thể deploy qua CloudFormation.
- API dùng là `AssumeRoleWithWebIdentity`, đổi token lấy credential tạm.
- Cơ chế này được dùng ở backend của GitHub Actions, EKS pod, mobile app.

**➕ Bổ sung**
Trust policy giới hạn repo:
```json
"Condition": { "StringLike": { "token.actions.githubusercontent.com:sub": "repo:my-org/my-repo:*" } }
```
Mẹo thi: "CI/CD ngoài AWS cần deploy, không lưu access key" → OIDC provider + role.

**Hiểu sâu hơn**: OIDC cho phép workload bên ngoài chứng minh danh tính bằng JWT do IdP ký. AWS xác minh chữ ký, đối chiếu `iss`, `aud`, `sub` với trust policy của role, rồi phát credential tạm. Bạn không lưu secret nào trong CI.

**Ví dụ**: workflow GitHub Actions.
```yaml
permissions: { id-token: write, contents: read }
steps:
  - uses: aws-actions/configure-aws-credentials@v4
    with:
      role-to-assume: arn:aws:iam::123456789012:role/GitHubDeploy
      aws-region: ap-northeast-1
```
Trust policy của role nên giới hạn `sub` theo repo/branch để repo khác không assume được.

**Tình huống thi**: CI/CD ngoài AWS cần deploy, tuân thủ cấm access key dài hạn. Đáp án: IAM OIDC identity provider + role + `AssumeRoleWithWebIdentity`. Sai: IAM user với key lưu trong secrets (key dài hạn), IAM Roles Anywhere (dành cho server có chứng chỉ X.509, không phải CI dùng OIDC).

**So sánh**: EKS dùng OIDC cho **IRSA** (pod assume role). Cùng nguyên lý: token của cluster → trust policy → credential tạm.

---

### Slide 44 · SAML vs OIDC vs OAuth 2.0 vs SCIM (tóm lại)
![Slide 44](images/slide-0044.png)

**🎙️ Theo bài giảng**
Tóm tắt bốn giao thức (không cần nhớ sâu):
- **SAML**: sign-in, assertion XML gửi từ IdP, dùng với Identity Center hoặc `AssumeRoleWithSAML`.
- **SCIM**: provisioning, đồng bộ user và group, ví dụ giữa Okta hoặc ADFS với Identity Center.
- **OAuth 2.0**: authorization, lấy access token + scope để gọi API. Dùng ở Cognito user pool và API Gateway JWT authorizer.
- **OIDC**: lớp trên OAuth, để đổi token lấy credential AWS qua `AssumeRoleWithWebIdentity`.
- Đề thi không hỏi chi tiết các giao thức này, nhưng biết ở mức tổng quan sẽ giúp ích.

**➕ Bổ sung**
**Hiểu sâu hơn**: ghi nhớ nhanh bằng một câu hỏi cho từng giao thức. SAML: "ai đăng nhập vào portal doanh nghiệp?" OIDC: "ai đăng nhập vào app/CI?" OAuth: "app này gọi API với quyền gì?" SCIM: "ai còn làm ở công ty?"

**Ví dụ**: một công ty dùng cả bốn. Okta (IdP) → SCIM đẩy user vào Identity Center; nhân viên SAML SSO vào AWS; app web dùng OIDC để đăng nhập khách hàng qua Cognito; API dùng OAuth scope để cho phép.

**Tình huống thi**: câu hỏi chỉ nêu hành vi ("tự động thêm user mới từ Okta vào AWS", "SSO XML") và yêu cầu chọn giao thức. Đọc từ khóa trong bảng ở Slide 39 là đủ.

**Bẫy**: OIDC không thay OAuth, nó là lớp danh tính chạy **trên** OAuth 2.0.

---

## Bài 9 – IAM Roles Anywhere

### Slide 45 · IAM Roles Anywhere
![Slide 45](images/slide-0045.png)

**🎙️ Theo bài giảng**
- Gắn IAM role cho workload **ngoài AWS** (on-premises server, container, ứng dụng, multi-cloud) với credential tạm, dùng cùng role và policy như workload trong AWS. Tiện quản lý và bảo mật.
- Không cần lưu và quản lý credential dài hạn như access key trên server on-prem. Trước đây phải làm kiểu đó.
- Cách hoạt động:
  - Tạo role A cho on-prem server A, kèm một **profile** xác định quyền.
  - Tạo **AWS Private CA** và thiết lập trust giữa IAM Roles Anywhere với CA này (trust anchor) để phát hành certificate.
  - Phát hành certificate từ Private CA và lưu lên server A. Có certificate và gọi đúng API của IAM Roles Anywhere, server chứng minh danh tính, assume role và truy cập bucket A.
  - Server khác thì phát hành certificate **mới** (best practice là không dùng chung), gắn role B và vào bucket B.
  - Quyền được cấp rõ ràng nên server A không vào được tài nguyên của role B: tách biệt danh tính và bảo mật.

**➕ Bổ sung**
**Hiểu sâu hơn**: Roles Anywhere dựa trên PKI. Bạn tạo **trust anchor** (trỏ tới Private CA hoặc CA bên ngoài), một **profile** (role nào được assume, session policy), rồi server dùng certificate do CA đó cấp để ký yêu cầu. Service xác minh chữ ký, trả credential tạm. Không có secret nào được lưu cố định ngoài private key của certificate.

**Ví dụ**: server on-prem chạy ETL ghi S3. Dùng `aws_signing_helper` làm credential process.
```ini
# ~/.aws/config
[profile onprem]
credential_process = aws_signing_helper credential-process \
  --certificate /etc/pki/server.crt --private-key /etc/pki/server.key \
  --trust-anchor-arn <trust-anchor-arn> --profile-arn <profile-arn> --role-arn <role-arn>
```

**Tình huống thi**: 200 server on-prem cần ghi vào S3, bộ phận bảo mật cấm access key dài hạn, công ty đã có PKI. Đáp án: IAM Roles Anywhere với trust anchor là CA hiện có hoặc AWS Private CA. Sai: IAM user mỗi server, Systems Manager Hybrid Activation chỉ cho SSM agent (không cấp quyền gọi API tùy ý).

**Bẫy**: certificate là danh tính của server. Thu hồi bằng CRL/revoke ở CA; cũng có thể vô hiệu hóa profile.

---

### Slide 46 · IAM Roles Anywhere vs IAM Users
![Slide 46](images/slide-0046.png)

**🎙️ Theo bài giảng**
*IAM User cho server on-prem*
- Dùng access key, không hết hạn (có thể đặt hết hạn trong AWS nhưng không phải mặc định).
- Key dễ bị lộ (đăng lên GitHub, log, backup).
- Xoay key rất khó, audit rối.
- IAM user vốn dành cho người thật.

*IAM Roles Anywhere*
- Dùng chứng chỉ **X.509** từ Private CA làm bằng chứng danh tính của server, đổi lấy credential tạm qua đúng STS API.
- Credential tự hết hạn (ví dụ sau một giờ). Xoay certificate sau khi hết hạn, hoặc thu hồi thủ công từ Private CA.
- Thiết kế cho server on-prem hoặc bất kỳ thứ gì ngoài AWS.

**➕ Bổ sung**
Mẹo thi: "server on-premises cần gọi AWS mà không dùng access key dài hạn" → IAM Roles Anywhere.

**Hiểu sâu hơn**: IAM user cho máy móc là mô hình "chìa khóa vĩnh viễn". Roles Anywhere đổi thành "thẻ ra vào tạm", gắn với certificate có hạn dùng. Rủi ro chính khi lộ key giảm từ "kéo dài vô hạn" xuống "vài giờ".

**Ví dụ**: so sánh vận hành.
| Việc | IAM user | Roles Anywhere |
|---|---|---|
| Credential | Access key dài hạn | Credential tạm (STS) |
| Xoay | Thủ công, hay bị quên | Cấp lại certificate |
| Thu hồi | Xóa/vô hiệu key | Revoke certificate hoặc tắt profile |
| Audit | CloudTrail theo user | CloudTrail theo role session |

**Tình huống thi**: yêu cầu "xóa mọi access key dài hạn của server on-prem" → Roles Anywhere. Nếu workload chạy trong AWS (EC2, Lambda, ECS) → role gắn trực tiếp, không cần Roles Anywhere.

**Bẫy**: Roles Anywhere cần chứng chỉ X.509 hợp lệ; nó không dùng cho người dùng đăng nhập console.

---

## Bài 10 – AWS Directory Services

### Slide 47 · What is Microsoft Active Directory (AD)?
![Slide 47](images/slide-0047.png)

**🎙️ Theo bài giảng**
- Đề thi nhấn mạnh Microsoft AD và AWS Directory Services, nhất là với người không có nền Microsoft, nên cần hiểu rõ để chọn đúng đáp án (thường có vài câu).
- AD chạy trên bất kỳ Windows Server nào có **AD Domain Services**. Đây là cơ sở dữ liệu các đối tượng: tài khoản user, máy tính, máy in, file share, security group.
- Quản trị bảo mật tập trung: tạo tài khoản, gán quyền trong môi trường Windows/Microsoft.
- Các đối tượng được tổ chức thành **tree**, nhiều tree gọi là **forest**.
- Ví dụ đơn giản hóa: **Domain Controller** biết user John và mật khẩu. Các máy Windows nối vào domain controller nên John dùng cùng mật khẩu trên mọi máy, AD kiểm tra đăng nhập.

**➕ Bổ sung**
**Hiểu sâu hơn**: AD là "danh bạ trung tâm" của công ty Windows. Máy tính, user, nhóm đều đăng ký trong đó. Khi bạn đăng nhập PC, máy hỏi **domain controller** (DC) "user này đúng không". Quyền truy cập file share, máy in, ứng dụng đều dựa trên nhóm trong AD. Giao thức chính: LDAP (tìm kiếm danh bạ), Kerberos (xác thực).

**Ví dụ**: công ty có domain `corp.example.com`. User `john` thuộc nhóm `Finance`. Nhóm `Finance` được phép vào file share `\\fs01\finance`. Khi John đăng nhập PC bất kỳ trong domain, anh ta thấy file share đó.

**Tình huống thi**: đề nhắc "ứng dụng Windows dựa trên AD (SharePoint, SQL Server, .NET) cần chạy trên AWS" → nghĩ ngay tới AWS Managed Microsoft AD. Đề nhắc "chỉ cần LDAP đơn giản, rẻ" → Simple AD.

**Bẫy**: AD (kho danh tính) khác ADFS (dịch vụ SSO/federation). Nhiều đề dùng cả hai từ để gây nhầm.

---

### Slide 48 · What is ADFS (AD Federation Services)?
![Slide 48](images/slide-0048.png)

**🎙️ Theo bài giảng**
- ADFS cung cấp **single sign-on** cho nhiều ứng dụng, dùng SAML với bên thứ ba: AWS Console, Dropbox, Office 365…
- Luồng: user vào URL của ADFS, ADFS xác thực user với Active Directory, trả SAML token, user POST token tới AWS sign-in endpoint để nhận sign-in URL của Console, rồi được chuyển hướng vào Console.
- Sau này dịch vụ SSO sẽ cải tiến cách làm này.

**➕ Bổ sung**
**Hiểu sâu hơn**: AD chỉ hiểu mạng nội bộ (Kerberos/LDAP); các ứng dụng đám mây nói SAML. ADFS đứng giữa, dịch danh tính AD thành SAML assertion. Nhờ đó một lần đăng nhập AD dùng được cho AWS, Office 365, Dropbox…

**Ví dụ**
```
User (trong mạng công ty) -> ADFS -> kiểm tra với AD -> SAML token
User POST token -> AWS sign-in endpoint -> Console
```

**Tình huống thi**: công ty đã có ADFS, muốn nhân viên SSO vào console AWS. Đáp án: cấu hình IAM SAML provider trỏ tới ADFS + role. Với nhiều account nên thêm Identity Center. Sai: tạo IAM user cho từng người.

**Bẫy**: ADFS thường cần chạy trên server on-prem, có HA riêng. Nếu ADFS chết thì SSO đứng.

---

### Slide 49 · AWS Directory Services
![Slide 49](images/slide-0049.png)

**🎙️ Theo bài giảng**
Có ba loại, đều là managed service:
- **AWS Managed Microsoft AD**: Microsoft AD thật trên cloud. Tự tạo AD trên AWS, quản lý user ngay tại đó, hỗ trợ **MFA**. Muốn nối với AD on-prem thì thiết lập **trust**. User có thể xác thực ở phía nào cũng được.
- **AD Connector**: là proxy nối cloud với AD on-prem, hỗ trợ MFA. User chỉ quản lý ở **một nơi** là AD on-prem. Yêu cầu xác thực qua Connector rồi chuyển về on-prem để lấy kết quả. Thầy nhận xét tên gọi dễ gây nhầm.
- **Simple AD**: không phải Microsoft AD, là API tương thích AD (Samba), do AWS quản lý nhưng độc lập, **không join** được với AD on-prem. Rẻ hơn, ít tính năng hơn (không MFA, không dính với SQL Server…).
- Khác biệt Managed AD vs AD Connector: Managed AD có user ở **hai nơi** (on-prem và cloud) và có trust; AD Connector chỉ ở on-prem, cloud dùng proxy.

**➕ Bổ sung**
**Hiểu sâu hơn**: ba loại, ba mục đích. Cách chọn: (1) cần AD thật chạy trên AWS (ứng dụng AD, trust, MFA) → Managed AD; (2) có AD on-prem, chỉ cần AWS dịch vụ hỏi AD đó → AD Connector; (3) nhu cầu nhỏ, không cần Microsoft AD thật → Simple AD.

**Ví dụ**
```
On-prem AD <--trust--> AWS Managed Microsoft AD (có user riêng trên AWS)
On-prem AD <--proxy--- AD Connector (không lưu user trên AWS)
Simple AD (Samba, độc lập, không trust)
```

**Tình huống thi**: công ty muốn dùng WorkSpaces, user vẫn quản lý ở AD on-prem, không muốn nhân bản user lên AWS. Đáp án: AD Connector. Nếu đề yêu cầu "tạo trust để on-prem và AWS cùng tin nhau, chạy SharePoint trên EC2" → Managed Microsoft AD.

**So sánh**
| | Managed AD | AD Connector | Simple AD |
|---|---|---|---|
| User nằm ở | AWS (và on-prem nếu trust) | On-prem | AWS |
| Trust với on-prem | Có | Không | Không |
| MFA | Có | Có | Không |
| Chi phí/độ phức tạp | Cao nhất | Thấp | Thấp nhất |

---

### Slide 50 · AWS Directory Services – AWS Managed Microsoft AD
![Slide 50](images/slide-0050.png)

**🎙️ Theo bài giảng**
- Triển khai Microsoft AD trong VPC của bạn. Hai AZ, mỗi AZ một **domain controller (AD DC)** để đạt high availability.
- Tạo EC2 Windows và chạy ứng dụng AD truyền thống (ví dụ SharePoint). Có tính năng **seamless domain join** cho EC2 từ nhiều account và VPC.
- Tích hợp: RDS for SQL Server, WorkSpaces, QuickSight; SSO để cho truy cập ứng dụng bên thứ ba.
- Có thể là repository độc lập trên AWS hoặc join với AD on-prem.
- Multi-AZ tối thiểu 2 AZ, muốn mở rộng và tăng sẵn sàng thì thêm domain controller (ví dụ thêm 2 thành 4 AD DC).
- Tự động **backup** (giống RDS) và tự động **sao chép multi-Region** cho directory.

**➕ Bổ sung**
**Hiểu sâu hơn**: AWS dựng sẵn và vận hành hộ bạn hai domain controller ở hai AZ (vá lỗi, backup, giám sát). Bạn không có quyền admin hệ điều hành của DC, chỉ có quyền delegated admin trong AD. Bạn chỉ lo user, group, Group Policy.

**Ví dụ**: ứng dụng SharePoint trên EC2 Windows cần domain join.
```
VPC (2 AZ): DC1 (AZ-a) + DC2 (AZ-b)  <- Managed Microsoft AD
EC2 Windows (account A, B) --seamless domain join--> corp.example.com
RDS for SQL Server --Windows Authentication--> Managed AD
```

**Tình huống thi**: yêu cầu "RDS for SQL Server dùng Windows Authentication với user AD, ít vận hành" → Managed Microsoft AD (Simple AD không hỗ trợ). Sai: tự dựng AD trên EC2 (nhiều vận hành), AD Connector (không tích hợp RDS SQL Server theo bài).

**Bẫy**: đa Region (multi-Region replication) là tính năng của Managed AD. Đừng nhầm với trust: replication là chép directory, trust là tin lẫn nhau giữa hai directory độc lập.

---

### Slide 51 · AWS Microsoft Managed AD – Integrations
![Slide 51](images/slide-0051.png)

**🎙️ Theo bài giảng**
- Managed Microsoft AD ở giữa. Tích hợp với AD on-prem bằng **two-way forest trust** (slide sau nói kỹ).
- Tích hợp dịch vụ AWS: quan trọng nhất là RDS for SQL Server, ngoài ra WorkSpaces, QuickSight, Connect, WorkDocs và single sign-on. Qua SSO có thêm các ứng dụng SAML như GitHub, Box, Dropbox, Office 365.
- Ứng dụng AD truyền thống như .NET, SharePoint, SQL Server chạy trên EC2 cũng tích hợp được.
- Điểm cần nhớ: đây là lựa chọn **tích hợp sâu nhất** với AWS trong các directory service.

**➕ Bổ sung**
**Hiểu sâu hơn**: giá trị của Managed AD là nó là điểm "đóng đinh" danh tính Windows cho cả AWS lẫn on-prem. Dịch vụ AWS hỗ trợ AD sẽ dùng nó xác thực; ứng dụng AD truyền thống cũng dùng nó; on-prem tin nó qua trust.

**Ví dụ**: sơ đồ tích hợp.
```
On-prem AD <--two-way forest trust--> AWS Managed Microsoft AD
                                         |-- RDS SQL Server
                                         |-- WorkSpaces / QuickSight / Connect
                                         |-- EC2 (SharePoint, .NET)
                                         |-- IAM Identity Center (SSO)
```

**Tình huống thi**: công ty muốn cả WorkSpaces, RDS SQL Server và EC2 domain join dùng một danh tính, kèm MFA. Đáp án: Managed Microsoft AD. Sai: Simple AD (không MFA, không tích hợp RDS SQL Server), AD Connector (không hỗ trợ domain join cho EC2/RDS theo bài).

**Bẫy**: đề nhấn "tích hợp sâu nhất với dịch vụ AWS" → Managed Microsoft AD.

---

### Slide 52 · Connect to on-premises AD
![Slide 52](images/slide-0052.png)

**🎙️ Theo bài giảng**
- Đây là phần rất quan trọng cho thi. Kết nối AD on-prem với AWS Managed Microsoft AD cần **Direct Connect (DX)** hoặc **VPN** giữa on-prem và VPC.
- Mỗi bên quản lý user riêng. Có ba kiểu **forest trust**: một chiều AWS tin on-prem; một chiều on-prem tin AWS; **hai chiều** (cả hai tin nhau, truy cập qua lại).
- Forest trust **khác** đồng bộ (synchronization). AWS Managed Microsoft AD không hỗ trợ replication theo kiểu đó, nên user sống độc lập trên hai AD. Nhờ trust, khi thiếu user ở bên này thì hỏi domain controller bên kia.
- Ví dụ: ứng dụng AD truyền thống ở on-prem yêu cầu một domain thuộc AWS (như `awsAD.mycorp.com`) thì nhờ two-way trust nó kiểm tra được user ở phía AWS. EC2 thì seamless domain join vào Managed AD.
- Không cần biết chi tiết ở mức này trong đề thi, nhưng giúp hiểu trust là gì.

**➕ Bổ sung**
Mẹo thi: đọc kỹ hướng trust. Người dùng ở bên nào cần vào tài nguyên ở bên nào thì bên có tài nguyên phải tin bên có người dùng.

**Hiểu sâu hơn**: forest trust giống hiệp ước: hai AD vẫn độc lập, nhưng user của AD này được phép đăng nhập vào tài nguyên của AD kia. Không có sao chép user. Cần đường mạng riêng (VPN/Direct Connect) giữa on-prem và VPC.

**Ví dụ**: ba kiểu trust.
| Kiểu | Ý nghĩa |
|---|---|
| One-way: AWS tin on-prem | User on-prem vào được tài nguyên trên AWS |
| One-way: on-prem tin AWS | User trong AWS vào được tài nguyên on-prem |
| Two-way | Cả hai chiều |

**Tình huống thi**: nhân viên on-prem (AD on-prem) cần vào ứng dụng chạy trên EC2 join Managed AD, không tạo lại user. Đáp án: trust do **AWS tin on-prem** (hoặc two-way). Sai: AD Connector (không có trust), sao chép AD bằng script.

**Bẫy**: hướng trust ngược với hướng truy cập: bên có tài nguyên (trusting) tin bên có user (trusted).

---

### Slide 53 · Solution Architecture: Active Directory Replication
![Slide 53](images/slide-0053.png)

**🎙️ Theo bài giảng**
- Muốn bản sao AD on-prem trên AWS để giảm độ trễ, và vẫn đăng nhập được nếu Direct Connect/VPN hỏng. Cần thiết lập trust giữa các AD.
- Cách làm: on-prem có AD với domain `onpremAD.example.com`; trong VPC có AWS Managed Microsoft AD với domain khác (`awsAD.example.com`). Cách duy nhất để có replication là tự triển khai AD trên **EC2 Windows** và cấu hình replication từ AD on-prem.
- Nhờ đó có bản sao AD on-prem ngay trong VPC, giảm latency và có chiến lược disaster recovery.
- Cuối cùng thiết lập **two-way forest trust** giữa AD trên EC2 và AWS Managed Microsoft AD trong VPC.
- Đây là kiểu solution architecture có thể gặp trong đề, nên phải nắm vững cái cơ bản trước.

**➕ Bổ sung**
**Hiểu sâu hơn**: Managed AD không nhận replication từ AD on-prem. Nếu muốn một bản sao thật (cùng domain, cùng dữ liệu) trong AWS để giảm độ trễ và sống sót khi mất đường truyền, phải dựng domain controller của chính AD đó trên EC2, cho replicate như một DC bình thường. Sau đó kết nối chúng với Managed AD bằng trust.

**Ví dụ**
```
On-prem DC  <--AD replication (VPN/DX)-->  EC2 DC (cùng domain)   # bản sao trong VPC
EC2 DC / on-prem AD <--two-way forest trust--> AWS Managed Microsoft AD (domain khác)
```

**Tình huống thi**: yêu cầu "ứng dụng trên AWS vẫn xác thực khi Direct Connect đứt, độ trễ thấp" → có DC của AD on-prem chạy trên EC2 trong VPC (replication). AD Connector sẽ **không** hoạt động khi mất kết nối (nó chỉ là proxy).

**Bẫy**: Managed AD (trust) ≠ AD replicate. Replication cần tự vận hành EC2 DC.

---

### Slide 54 · AWS Directory Services – AD Connector
![Slide 54](images/slide-0054.png)

**🎙️ Theo bài giảng**
- AD Connector đơn giản hơn nhiều: là **gateway/proxy** chuyển yêu cầu về Microsoft AD on-prem.
- **Không cache**. User chỉ quản lý ở on-prem, **không thiết lập được trust**. Cần VPN hoặc Direct Connect.
- Không tích hợp SQL Server, không seamless join, không chia sẻ directory.
- Nếu đường kết nối hỏng thì Connector coi như vô dụng.
- Luồng: user nhập credential (qua SSL) vào trang sign-in tùy chỉnh; trang này nối tới AD Connector (có thể Multi-AZ); Connector proxy request qua VPN/Direct Connect tới AD ở văn phòng và xác thực bằng **LDAP**. Nếu đúng, IAM thực hiện STS `AssumeRole` và trả credential tạm, user được xác thực vào AWS.

**➕ Bổ sung**
Mẹo thi: "giữ user ở AD on-prem, không muốn tạo directory mới trên AWS" → AD Connector.

**Hiểu sâu hơn**: AD Connector không lưu gì. Mỗi yêu cầu đăng nhập đi qua Connector về AD on-prem thật. Ưu điểm: không phải đồng bộ user, chi phí thấp. Nhược điểm: phụ thuộc hoàn toàn vào đường kết nối và AD on-prem.

**Ví dụ**: dùng AD Connector cho WorkSpaces và console.
```
Nhân viên -> WorkSpaces/IAM Identity Center -> AD Connector (VPC) -> VPN/DX -> AD on-prem
```
Khi tạo cần thông tin: DNS của AD on-prem, tài khoản dịch vụ có quyền đọc directory.

**Tình huống thi**: công ty đã có AD on-prem, muốn dùng Amazon WorkSpaces/Identity Center cho nhân viên, không muốn nhân bản user. Đáp án: AD Connector. Sai: Managed AD (nhân bản user, cần trust), Simple AD (độc lập).

**Bẫy**: không có cache; mất VPN/DX thì đăng nhập thất bại. Không trust, không chia sẻ directory.

---

### Slide 55 · AWS Directory Services – Simple AD
![Slide 55](images/slide-0055.png)

**🎙️ Theo bài giảng**
- Simple AD là dịch vụ tương thích AD rất rẻ với các tính năng directory phổ biến. Hỗ trợ join EC2 và quản lý user/group.
- **Không** hỗ trợ MFA, không tích hợp RDS SQL Server, không SSO. Dành cho số user nhỏ: 500 user (small) đến khoảng 5.000 user (large) tùy tier.
- Chạy trên Samba 4, tương thích Microsoft AD ở mức API. Chi phí thấp, quy mô nhỏ, chỉ có khả năng AD cơ bản hoặc tương thích LDAP. **Không thiết lập được trust** với AD on-prem.
- Quan trọng nhất là Managed Microsoft AD, nhưng giờ đã thấy ba lựa chọn.

**➕ Bổ sung**
| Nhu cầu | Chọn |
|---|---|
| Cần MFA, trust với on-prem, RDS SQL Server | Managed Microsoft AD |
| User ở on-prem, chỉ cần proxy | AD Connector |
| Nhỏ, rẻ, không cần tính năng nâng cao | Simple AD |

**Hiểu sâu hơn**: Simple AD hữu ích khi bạn chỉ cần danh bạ cơ bản (user, group, join EC2 Linux/Windows) với chi phí thấp, và không có AD on-prem để kết nối. Tính năng như MFA, trust, schema extension, tích hợp RDS SQL Server đều không có.

**Ví dụ**: startup 300 người chạy vài EC2 Windows cần domain join và Group Policy cơ bản, không có AD on-prem, không dùng SSO. Simple AD là đủ và rẻ.

**Tình huống thi**: cần "directory nhỏ, rẻ, tương thích LDAP/AD cơ bản, không có on-prem" → Simple AD. Nếu đề nói "MFA", "trust", "RDS SQL Server", "SSO", "nhiều nghìn user" → loại Simple AD.

**Bẫy**: Simple AD là Samba 4, **không phải** Microsoft AD thật nên không có forest trust.

---

## Bài 11 – AWS Organizations

### Slide 56 · AWS Organizations
![Slide 56](images/slide-0056.png)

**🎙️ Theo bài giảng**
- Organizations giúp quản lý nhiều account cùng lúc.
- Ở trên cùng là **Root OU**, chứa **management account** (account dùng cho mọi việc quản trị).
- Dưới root có các **OU**, ví dụ OU Dev, OU Prod, mỗi OU chứa nhiều **member account** (account bình thường thuộc organization).
- Phải phân biệt management account (quản lý tất cả) với member account.
- OU có thể lồng nhau, ví dụ OU HR nằm trong OU Prod, cùng với Finance…

**➕ Bổ sung**
**Hiểu sâu hơn**: Organizations gom nhiều account thành một cây để quản lý chung: hóa đơn, chính sách, dịch vụ bảo mật. Mỗi account chỉ thuộc **một** OU tại một thời điểm. Chính sách gắn ở root/OU được **kế thừa** xuống mọi account dưới đó.

**Ví dụ**
```
Root
 |- Management account
 |- OU Prod  -> acc-web, acc-data
 |- OU Dev   -> acc-dev1, acc-dev2
```
```bash
aws organizations create-account --email dev3@example.com --account-name acc-dev3
aws organizations move-account --account-id <id> --source-parent-id <root> --destination-parent-id <ou-dev>
```

**Tình huống thi**: công ty cần áp một quy tắc cho 50 account dev nhưng không cho prod. Đáp án: đặt các account dev vào một OU và gắn SCP vào OU đó. Sai: gắn SCP lên từng account (khó duy trì), lên root (ảnh hưởng cả prod).

**Bẫy**: management account **không bị SCP giới hạn** và không nên chạy workload; chỉ dùng cho quản trị và thanh toán.

---

### Slide 57 · AWS Organizations – OrganizationAccountAccessRole
![Slide 57](images/slide-0057.png)

**🎙️ Theo bài giảng**
- Role đặc biệt cần biết cho thi: **`OrganizationAccountAccessRole`**.
- Khi management account **tạo member account bằng API của Organizations**, một IAM role tên như trên tự được tạo trong member account.
- Management account assume role này bằng `AssumeRole`. Role cấp **quyền admin đầy đủ** trong member account cho management account. Đây là cách Organizations quản trị.
- Dùng cho tác vụ admin (ví dụ tạo IAM user). Có thể được IAM user trong management account assume nếu được phép.
- Tự thêm vào account mới tạo bằng Organizations. Nếu bạn **mời** một account đã có sẵn vào organization thì phải **tự tạo role** này, nếu không sẽ không hoạt động.

**➕ Bổ sung**
Đề hỏi "vì sao không assume được vào account được mời" → thiếu `OrganizationAccountAccessRole`.

**Hiểu sâu hơn**: role này có trust policy tin management account, và policy `AdministratorAccess`. Nó là "cửa sau chính thức" để management account quản trị member account, ví dụ khi khôi phục account mất credential.

**Ví dụ**: vào member account từ management account.
```bash
aws sts assume-role \
  --role-arn arn:aws:iam::222222222222:role/OrganizationAccountAccessRole \
  --role-session-name admin-fix
```
Với account được **mời** (không phải tạo mới), tạo thủ công role cùng tên có trust vào management account và quyền admin.

**Tình huống thi**: sau khi mời một account có sẵn vào organization, admin ở management account không assume được role vào nó. Nguyên nhân: account được mời không tự có `OrganizationAccountAccessRole`. Đáp án: tạo role đó ở member account (trust management account). Sai: tạo lại account, cấp thêm quyền cho IAM user ở management account.

**Bẫy**: role chỉ được tạo tự động khi account được **tạo** bởi Organizations API/console.

---

### Slide 58 · Multi Account Strategies
![Slide 58](images/slide-0058.png)

**🎙️ Theo bài giảng**
- Có thể tạo account theo phòng ban, cost center, môi trường dev/test/prod, theo ràng buộc tuân thủ (dùng SCP), để cách ly tài nguyên tốt hơn (ví dụ VPC), có service limit riêng cho từng account, hoặc account riêng cho logging.
- Cân nhắc: nhiều account hay một account nhiều VPC.
- Nhiều account thì cần chuẩn tag để tính phí.
- Gợi ý: bật **CloudTrail** ở mọi account, gửi log về S3 bucket ở account trung tâm; gom CloudWatch Logs vào account logging trung tâm; tạo account riêng cho bảo mật.
- Đây chỉ là chiến lược, không có quy tắc cứng, tùy kiến trúc của bạn.

**➕ Bổ sung**
Nhiều account: cách ly mạnh hơn, quota tách biệt. Một account nhiều VPC: đơn giản hơn nhưng dễ dính quota và khó phân quyền.

**Hiểu sâu hơn**: account là ranh giới bảo mật và quota mạnh nhất của AWS. Một lỗi hay một tài khoản bị xâm nhập chỉ ảnh hưởng trong account đó (blast radius nhỏ). Đổi lại phải quản lý nhiều account, nên cần Organizations, Control Tower, Identity Center để vận hành.

**Ví dụ**: mô hình phổ biến.
| Account | Mục đích |
|---|---|
| Management | Billing, Organizations |
| Security / Audit | GuardDuty, Security Hub (delegated admin) |
| Log Archive | CloudTrail, Config, VPC Flow Logs tập trung |
| Shared Services | CI/CD, AD, mạng chung |
| Workload (dev/test/prod) | Ứng dụng |

**Tình huống thi**: team prod cần quota EC2 riêng và cách ly lỗi khỏi dev. Đáp án: account riêng cho prod (quota theo account). Sai: cùng account khác VPC (quota và IAM vẫn chung).

**So sánh**: tách theo **môi trường** (dev/prod), theo **ứng dụng/team**, hoặc theo **chức năng** (security, logging). Đề thi thường chấp nhận kết hợp.

---

### Slide 59 · Organizational Units (OU) – Examples
![Slide 59](images/slide-0059.png)

**🎙️ Theo bài giảng**
Ba ví dụ cách chia OU, quyết định là do bạn:
- **Theo business unit**: management account, mỗi OU là một đơn vị (Sales, Retail, Finance), bên trong có nhiều account.
- **Theo môi trường**: OU Prod, Dev, Test.
- **Theo dự án**: OU Project 1, 2, 3.

**➕ Bổ sung**
**Hiểu sâu hơn**: thiết kế OU quyết định bạn gắn SCP ở đâu. Cấu trúc nên phản ánh **chính sách** chứ không phải sơ đồ tổ chức. Account có yêu cầu chính sách giống nhau thì nên ở cùng OU.

**Ví dụ**: OU `Workloads/Prod` gắn SCP cấm tắt CloudTrail và cấm Region ngoài danh sách; OU `Sandbox` được thoải mái hơn nhưng có SCP chặn dịch vụ đắt tiền.

**Tình huống thi**: công ty có 3 business unit, mỗi BU có dev/prod, yêu cầu SCP khác nhau cho prod và dev. Đáp án: OU lồng nhau (BU → Prod/Dev) hoặc OU theo môi trường, tùy yêu cầu chính sách chung theo cái nào. Ý chính: thiết kế theo chính sách cần áp.

**Bẫy**: OU lồng tối đa 5 cấp. Một account chỉ nằm trong một OU.

---

### Slide 60 · AWS Organization – Feature Modes
![Slide 60](images/slide-0060.png)

**🎙️ Theo bài giảng**
Hai feature mode:
- **Consolidated billing**: gộp hóa đơn mọi account, một phương thức thanh toán từ management account. Lợi ích: giá tốt nhờ gộp mức dùng (volume discount cho EC2, S3…).
- **All features** (mặc định): gồm consolidated billing, cộng thêm **SCP**.
  - Account được mời phải chấp nhận bật all features.
  - Có SCP thì chặn được member account rời organization.
  - Đã bật all features thì **không quay lại** chỉ consolidated billing được.

**➕ Bổ sung**
**Hiểu sâu hơn**: Consolidated billing chỉ là gộp hóa đơn. All features thêm khả năng **kiểm soát** (SCP, tag policy, backup policy, tích hợp dịch vụ như Identity Center, delegated admin). Hầu như mọi tổ chức dùng All features.

**Ví dụ**: bạn muốn cấm mọi account dùng Region `sa-east-1`. Cần SCP → cần All features. Nếu organization chỉ ở consolidated billing, không dùng được SCP.

**Tình huống thi**: tổ chức đang ở consolidated billing muốn thêm SCP. Đáp án: bật All features (account thành viên phải chấp nhận lời mời bật). Sai: tạo lại organization.

**Bẫy**: bật All features cần member đồng ý; không quay lại được consolidated billing only.

---

### Slide 61 · Delegated Administrator Pattern
![Slide 61](images/slide-0061.png)

**🎙️ Theo bài giảng**
- Cho phép chạy các dịch vụ bảo mật cho cả organization từ một account chuyên dụng.
- Management account **đăng ký một member account làm delegated administrator** cho một dịch vụ. Account này chạy dịch vụ cho mọi account khác, account mới tự được bật.
- Ví dụ GuardDuty, Security Hub, Config. Hơn 30 dịch vụ hỗ trợ.
- Đề thi hỏi nhiều về pattern này, nên hiểu tổng thể.
- Các bước giống nhau cho mỗi dịch vụ: **bật trusted access**, rồi **đăng ký account admin** từ organization.

**➕ Bổ sung**
Use case: account Security làm delegated admin cho GuardDuty, Security Hub, Config, đội bảo mật không cần quyền vào management account.
Mẹo thi: management account càng ít chạy workload/dịch vụ càng tốt. Đề gợi ý "giảm quyền vào management account" → delegated administrator.

**Hiểu sâu hơn**: vấn đề: nếu mọi dịch vụ quản trị (GuardDuty, Security Hub…) chạy ở management account thì đội bảo mật cần quyền vào management account (nơi nên khóa chặt). Delegated admin chuyển việc quản trị dịch vụ sang một member account chuyên dụng.

**Ví dụ**: bật GuardDuty tập trung.
```bash
# từ management account
aws organizations enable-aws-service-access --service-principal guardduty.amazonaws.com
aws guardduty enable-organization-admin-account --admin-account-id <security-account-id>
```
Sau đó account Security quản lý GuardDuty cho mọi member, kể cả account mới (auto-enable).

**Tình huống thi**: đội bảo mật cần xem finding GuardDuty của 100 account, nhưng không được truy cập management account. Đáp án: đăng ký account Security làm delegated administrator. Sai: tạo IAM user ở mỗi account, cho đội bảo mật assume `OrganizationAccountAccessRole` (quá rộng).

**Bẫy**: hai bước: **trusted access** (cho dịch vụ dùng Organizations) rồi **register delegated admin**. Thiếu bước nào cũng lỗi.

---

### Slide 62 · Delegated Administrator – Supported Services
![Slide 62](images/slide-0062.png)

**🎙️ Theo bài giảng**
Danh sách dịch vụ hỗ trợ theo nhóm:
- **Security**: GuardDuty, Security Hub, Inspector, Macie, Detective, Access Analyzer, Firewall Manager, Security Lake, Incident Response.
- **Audit & governance**: CloudTrail, Config, Audit Manager, Identity Center, IAM, Organizations, Service Catalog, Resource Explorer.
- **Operations**: StackSets, Backup, Systems Manager, CloudWatch, Health, Trusted Advisor, Resilience Hub, User Notifications, Transform, MGN.
- **Network & cost**: VPC IPAM, Network Manager, Reachability Analyzer, Compute Optimizer, S3 Storage Lens.
- Thầy không đưa hết dịch vụ mới vào slide. Ý chính: nhiều dịch vụ hỗ trợ, nên nếu đề thi cho "delegated administrator" làm một đáp án thì nhiều khả năng đúng. Khi học từng dịch vụ, thầy sẽ nhắc lại tính năng này.

**➕ Bổ sung**
**Hiểu sâu hơn**: danh sách dài, nhưng nhớ theo nhóm: bảo mật (GuardDuty, Security Hub, Macie, Inspector, Detective, Firewall Manager), tuân thủ/kiểm toán (Config, CloudTrail, Audit Manager), vận hành (StackSets, Backup, Systems Manager), mạng/chi phí (IPAM, Network Manager).

**Ví dụ**: StackSets với `SERVICE_MANAGED` permission và delegated admin cho phép account Platform triển khai stack lên cả OU mà không dùng management account.

**Tình huống thi**: "triển khai CloudFormation StackSets lên tất cả account, tự động cho account mới, không chạy từ management account". Đáp án: service-managed StackSets + delegated administrator. Sai: StackSets self-managed (phải tạo role ở từng account).

**Bẫy**: không phải dịch vụ nào cũng hỗ trợ delegated admin. Nếu đề đưa tùy chọn này thì thường đúng, nhưng vẫn kiểm tra dịch vụ.

---

### Slide 63 · AWS Organizations – Reserved Instances
![Slide 63](images/slide-0063.png)

**🎙️ Theo bài giảng**
- Với consolidated billing, toàn bộ account được coi như **một account** về phí. Mọi account nhận lợi ích giá theo giờ của Reserved Instance do bất kỳ account khác mua, kể cả khi account đó không dùng hết RI. Đây là mức tiết kiệm tối đa.
- Payer account (management) có thể **tắt chia sẻ** discount RI và Savings Plans cho bất kỳ account nào, kể cả chính payer. Account đã tắt thì không chia sẻ với account khác.
- Muốn chia sẻ RI/Savings Plans giữa hai account thì **cả hai** phải bật chia sẻ. Đề thi có thể hỏi chi tiết này.

**➕ Bổ sung**
**Hiểu sâu hơn**: với consolidated billing, mức dùng của mọi account được cộng chung để tính giá bậc thang và áp RI/Savings Plans. Một RI mua ở account A giảm giá cho instance khớp thuộc account B nếu A hay B chưa dùng hết.

**Ví dụ**: account A mua 10 RI `m5.large` nhưng chỉ dùng 6. 4 RI còn lại giảm giá cho 4 instance `m5.large` ở account B trong cùng organization (cùng AZ/Region theo loại RI).

**Tình huống thi**: công ty muốn tối ưu chi phí RI giữa nhiều account. Đáp án: consolidated billing (chia sẻ RI/Savings Plans mặc định). Nếu một account cần giữ RI riêng cho mình, tắt chia sẻ ở management account cho account đó.

**Bẫy**: chia sẻ cần cả hai phía bật. Chỉ **management (payer)** account điều khiển được cài đặt này.

---

### Slide 64 · AWS Organizations – Moving Accounts
![Slide 64](images/slide-0064.png)

**🎙️ Theo bài giảng**
- Chuyển member account từ organization cũ sang mới: (1) organization mới gửi **lời mời** cho member account, (2) member account **chấp nhận**.
- Trước đây phải gỡ account khỏi organization cũ trước, giờ không cần nữa.

**➕ Bổ sung**
**Hiểu sâu hơn**: chuyển account giữa hai organization gồm hai bước chính: gửi lời mời từ org mới (hoặc remove khỏi org cũ rồi mời), account chấp nhận. Sau khi chuyển, các SCP/policy của org cũ không còn áp dụng; cần đưa account vào OU thích hợp ở org mới.

**Ví dụ**
```bash
aws organizations invite-account-to-organization --target Id=<account-id>,Type=ACCOUNT
# ở member account
aws organizations accept-handshake --handshake-id <h-id>
```

**Tình huống thi**: công ty mua lại công ty khác, cần đưa account của họ vào organization của mình. Đáp án: gửi invitation từ organization của mình, member account chấp nhận. Nhớ tạo `OrganizationAccountAccessRole` nếu cần quản trị.

**Bẫy**: nếu account là management account của org cũ, phải xóa các member khỏi org cũ trước (hoặc xóa org) rồi mới có thể mời nó vào org khác.

---

## Bài 12 – Organizations Policies – Types and SCPs

### Slide 65 · AWS Organizations – Policy Types
![Slide 65](images/slide-0065.png)

**🎙️ Theo bài giảng**
- Policy giúp áp cùng một luật cho mọi account từ một chỗ. Có hai nhóm:
  - **Authorization policies**: chỉ **giới hạn** (cap) quyền, không bao giờ cấp. Gồm **SCP** và **RCP** (sẽ học kỹ).
  - **Declarative policies**: ép một **cấu hình dịch vụ**, ví dụ bắt buộc IMDSv2 ở mọi account được gắn. Slide liệt kê danh sách dịch vụ dài (EC2, S3, Backup, Tag, Chat apps, AI opt-out, Security Hub, Inspector, GuardDuty, Bedrock, Upgrade rollout).
- Gắn vào root, OU hoặc account; account bên dưới **kế thừa**.
- Declarative policy **áp dụng cả management account**, còn SCP và RCP **không**.

**➕ Bổ sung**
**Hiểu sâu hơn**: có hai kiểu: **authorization** (SCP, RCP) chỉ giới hạn quyền tối đa. **Declarative** ép trạng thái cấu hình (ví dụ "IMDSv2 bắt buộc"). Còn **management policy** (tag, backup, AI opt-out) chuẩn hóa vận hành. Tất cả kế thừa theo cây OU.

**Ví dụ**: muốn mọi EC2 trong tổ chức dùng IMDSv2. Dùng declarative policy cho EC2. Muốn cấm tạo EC2 loại đắt tiền: SCP với condition `ec2:InstanceType`.

**Tình huống thi**: "ép cấu hình dịch vụ (IMDSv2, block public AMI) cho cả account hiện tại và tương lai, kể cả management account". Đáp án: declarative policy. Sai: SCP (không đặt được cấu hình), AWS Config rule (chỉ phát hiện).

**So sánh**
| Loại | Bản chất | Áp cho management account? |
|---|---|---|
| SCP | Giới hạn principal | Không |
| RCP | Giới hạn tài nguyên | Không |
| Declarative | Ép cấu hình dịch vụ | Có |

---

### Slide 66 · Organizations – Declarative Policy Types
![Slide 66](images/slide-0066.png)

**🎙️ Theo bài giảng**
- Mỗi dịch vụ một loại policy, để mọi account có cùng một cấu hình.
- Ví dụ: EC2 → bắt IMDSv2 (và chặn chia sẻ công khai AMI/snapshot theo slide). S3 → bật Block Public Access ở mọi account. Security Hub → bật ở mọi Region chọn. Inspector → bật scan ở mọi account. Còn có Backup, Tag và các dịch vụ khác trong danh sách.
- Triển khai cấu hình cho mọi account **qua Organizations**, không qua CloudFormation.
- Áp dụng cả management account, ví dụ bật S3 Block Public Access ở root thì management account cũng được áp.

**➕ Bổ sung**
| Loại | Tác dụng (theo slide) |
|---|---|
| EC2 | Bắt IMDSv2, chặn chia sẻ AMI/snapshot công khai |
| S3 | Bật Block Public Access ở mọi account |
| Backup | Cùng backup plan cho tài nguyên mọi account |
| Tag | Chuẩn key và giá trị tag |
| Chat applications | Kênh Slack/Teams nào được vào account |
| AI services opt-out | Chặn AI service lưu nội dung của bạn |
| Security Hub, Inspector, GuardDuty | Bật dịch vụ ở mọi nơi |
| Bedrock | Bắt Bedrock Guardrails |
| Upgrade rollout | Nâng cấp minor RDS/Aurora: dev trước, prod sau |

Mẹo thi: "bắt IMDSv2 / chặn public AMI ở mọi account kể cả account mới" → declarative policy. SCP không đặt được cấu hình dịch vụ kiểu này.

**Hiểu sâu hơn**: declarative policy được dịch vụ thực thi ở tầng control plane, nên ngay cả một admin không tắt được cấu hình, và tài nguyên mới tự tuân theo. Khác với Config rule (phát hiện sau, sửa sau).

**Ví dụ**: với EC2, declarative policy đặt thuộc tính http_tokens về 
equired cho các account trong OU, làm cấu hình mặc định này do tổ chức áp, account owner không tự đổi được. Cú pháp JSON đầy đủ: xem tài liệu declarative policy khi viết thật.

**Tình huống thi**: cần đảm bảo mọi account bật S3 Block Public Access dù account owner cố tắt. Đáp án: declarative policy cho S3 (hoặc SCP chặn `s3:PutAccountPublicAccessBlock`; nhưng declarative áp cả management). Sai: Config remediation (có độ trễ, admin sửa được).

**Bẫy**: declarative policy áp **mọi** account bao gồm management; SCP thì không.

---

### Slide 67 · Service Control Policies (SCP)
![Slide 67](images/slide-0067.png)

**🎙️ Theo bài giảng**
- SCP là **allowlist** hoặc **blocklist** cho các IAM action trong organization. Gắn ở **OU hoặc account**.
- SCP gắn lên **management account bị bỏ qua**, để management account không bao giờ bị khóa chính mình.
- Áp dụng cho mọi user và role trong account, **kể cả root user**.
- **Không ảnh hưởng service-linked role**: role này cho phép dịch vụ AWS tích hợp với organization nên không được bị SCP chặn.
- Để một hành động được phép, **mọi SCP dọc đường từ root qua từng OU đến account đích phải có explicit Allow**.
- Use case: hạn chế dịch vụ (ví dụ cấm EMR), hoặc ép tuân thủ PCI bằng cách tắt một số dịch vụ.

**➕ Bổ sung**
SCP chặn được cả root user của member account. SCP không áp dụng management account. SCP không tự cấp quyền.

**Hiểu sâu hơn**: SCP không cấp quyền. Nó đặt "hàng rào" mà identity policy phải nằm trong. Quyền hiệu lực = Allow trong IAM **và** được SCP cho phép ở **mọi tầng** từ root xuống account. Mặc định có `FullAWSAccess` ở root, nên mới đầu mọi thứ được phép.

**Ví dụ**: blocklist cấm tắt CloudTrail và cấm rời organization.
```json
{ "Effect": "Deny",
  "Action": ["cloudtrail:StopLogging", "cloudtrail:DeleteTrail", "organizations:LeaveOrganization"],
  "Resource": "*" }
```

**Tình huống thi**: yêu cầu "không ai kể cả root user của member account được tắt GuardDuty". Đáp án: SCP Deny `guardduty:DisableOrganizationAdminAccount`/`DeleteDetector`... gắn ở OU. Sai: IAM policy (admin gỡ được), permission boundary từng user.

**Bẫy**: SCP không áp dụng cho management account, service-linked role. Có SCP Deny mà vẫn được → kiểm tra có đang ở management account không.

---

### Slide 68 · SCP Hierarchy
![Slide 68](images/slide-0068.png)

**🎙️ Theo bài giảng**
Sơ đồ: Root OU có `FullAWSAccess`, management account ở dưới, các OU Sandbox, Workload (Test, Prod) có account bên trong.
- SCP "deny Athena" gắn lên management account: không có tác dụng, management account làm được mọi thứ vì không có SCP nào áp dụng (an toàn để không tự khóa mình).
- OU Sandbox có `FullAWSAccess` + deny S3. Vẫn phải có `FullAWSAccess` để cho Allow rõ ràng, nếu không OU đó không được phép gì.
- Account A: có `FullAWSAccess` ở root, Sandbox và chính nó, thêm deny EC2 gắn riêng. Vì có hai explicit deny (S3 từ Sandbox, EC2 từ account) nên không dùng được S3 và EC2.
- Account B, C: không có SCP riêng, làm được mọi thứ trừ S3 (deny từ Sandbox).
- `FullAWSAccess` gắn OU Workloads, SCP allow EC2 gắn OU Test: account D chỉ dùng được EC2.
- OU Prod cần gắn `FullAWSAccess`; khi đó account E, F làm được mọi thứ.

**➕ Bổ sung**
Quy tắc nhanh: Deny ở tầng trên không thể "mở lại" ở tầng dưới.

**Hiểu sâu hơn**: đọc theo đường đi từ root xuống account: mỗi cấp phải **Allow** (thường là `FullAWSAccess`), và bất kỳ cấp nào Deny là chặn. Thay `FullAWSAccess` bằng allowlist cụ thể thì chỉ action trong allowlist được qua.

**Ví dụ**: đường đi tới Account D.
```
Root:      FullAWSAccess            (allow *)
Workloads: FullAWSAccess            (allow *)
Test:      allow ec2:* (bỏ FullAWSAccess)
Account D: FullAWSAccess            (allow *)
=> Qua tầng Test chỉ còn ec2:*  => D dùng được EC2.
```

**Tình huống thi**: OU có SCP allow `ec2:*` nhưng account bên dưới vẫn dùng được S3? Không. Đường đi tới account phải Allow S3 ở **mọi** tầng. Đề thường cho hình, bạn đi từ trên xuống, giao các Allow rồi trừ các Deny.

**Bẫy**: SCP "Allow" ở tầng dưới không mở rộng quyền mà tầng trên không có.

---

### Slide 69 · SCP Examples
![Slide 69](images/slide-0069.png)

**🎙️ Theo bài giảng**
- Ví dụ thứ nhất là **chặn một dịch vụ**: trước hết Allow mọi action, rồi Deny DynamoDB (kiểu blocklist).
- Ví dụ thứ hai là **allowlist**: chỉ Allow EC2 và CloudWatch, không cho gì khác.

**➕ Bổ sung**
| Chiến lược | Cách làm | Ưu / nhược |
|---|---|---|
| Blocklist | Giữ `FullAWSAccess`, thêm Deny cho action cấm | Dễ dùng, dịch vụ mới tự được phép |
| Allowlist | Bỏ `FullAWSAccess`, chỉ Allow service cụ thể | Chặt hơn, tốn công quản lý |

**Hiểu sâu hơn**: blocklist dễ vận hành vì dịch vụ mới tự được phép; allowlist an toàn hơn nhưng phải cập nhật khi cần dịch vụ mới. Allowlist cần bỏ `FullAWSAccess` ở tầng đó.

**Ví dụ**: blocklist DynamoDB.
```json
{ "Version": "2012-10-17", "Statement": [
  { "Effect": "Allow", "Action": "*", "Resource": "*" },
  { "Effect": "Deny", "Action": "dynamodb:*", "Resource": "*" } ] }
```
Allowlist EC2 + CloudWatch:
```json
{ "Version": "2012-10-17", "Statement": [
  { "Effect": "Allow", "Action": ["ec2:*", "cloudwatch:*"], "Resource": "*" } ] }
```

**Tình huống thi**: sandbox chỉ được dùng EC2 và S3. Đáp án: gỡ `FullAWSAccess` khỏi OU, gắn SCP allowlist. Sai: chỉ gắn thêm SCP Allow EC2/S3 mà vẫn giữ `FullAWSAccess` (không giới hạn được gì).

**Bẫy**: SCP Allow không chặn gì nếu `FullAWSAccess` vẫn còn ở cùng tầng.

---

### Slide 70 · IAM Policy Evaluation Logic
![Slide 70](images/slide-0070.png)

**🎙️ Theo bài giảng**
- Sơ đồ giải thích cách bạn được cho phép hay không làm một hành động trong AWS. Không cần thuộc lòng nhưng phải hiểu logic.
- Thứ tự đánh giá trong bài:
  1. Nếu có **explicit Deny** ở bất kỳ policy nào → bị từ chối ngay.
  2. **SCP** của Organizations: có Allow thì sang bước tiếp, không thì là implicit deny.
  3. **Resource-based policy** (S3 bucket, SQS queue…): kiểm tra có policy và có Allow không.
  4. **Identity-based policy**: kiểm tra tương tự; không Allow thì implicit deny.
  5. **Permission boundary**.
  6. **Session policy** (liên quan STS, thầy không đi sâu).
- Chỉ khi tất cả đều cho phép và không có deny nào thì kết quả cuối là Allow.

**➕ Bổ sung**
Các lớp Organizations và boundary chỉ **giới hạn**. Phải có ít nhất một policy thật sự **cấp** quyền (identity hoặc resource policy). RCP (nếu có) cũng được đánh giá như một lớp giới hạn trên tài nguyên. Biến thể chi tiết (cross-account, resource policy cấp trực tiếp cho principal) xem tài liệu AWS.

**Hiểu sâu hơn**: học thuộc 3 quy tắc: (1) Explicit Deny luôn thắng. (2) Phải có Allow tường minh qua mọi lớp **giới hạn** (SCP, boundary, session policy). (3) Trong cùng account, identity policy **hoặc** resource policy Allow là đủ; cross-account cần cả hai phía.

**Ví dụ**: user trong account A đọc S3 ở account B.
```
Identity policy ở A: Allow s3:GetObject trên bucket B   (cần)
Bucket policy ở B:   Allow principal A                  (cần)
SCP ở A:             không chặn                          (cần)
```
Cùng account: chỉ cần identity policy hoặc bucket policy Allow (nếu principal là user/role cụ thể, bucket policy Allow là đủ).

**Tình huống thi**: user có `AdministratorAccess` nhưng vẫn `AccessDenied`. Kiểm tra theo thứ tự: explicit Deny, SCP, boundary, session policy, resource policy (với cross-account hoặc KMS/SQS).

**Bẫy**: Allow trong boundary không cấp quyền. Chỉ identity/resource policy mới cấp.

---

## Bài 13 – Organizations Policies – Tags, Regions and More

### Slide 71 · Restricting Tags with IAM Policies
![Slide 71](images/slide-0071.png)

**🎙️ Theo bài giảng**
- Các policy (IAM/SCP) có thể giới hạn tag. Muốn hạn chế tag cụ thể thì dùng condition key **`aws:TagKeys`**, để đối chiếu các tag key gắn trên tài nguyên với key khai báo trong policy. Phần này hay vào đề thi.
- Ví dụ 1: chỉ cho IAM user tạo EBS volume nếu có cả tag `Env` và `CostCenter`. Policy dùng kiểu "match all" (`ForAllValues:StringEquals` với `aws:TagKeys` là Env, CostCenter), tức yêu cầu cả hai tag phải có.
- Ví dụ 2: dùng `ForAnyValue`, tối thiểu có một trong hai tag là được. Tạo volume chỉ có `Env` mà không có `CostCenter` vẫn chạy, và ngược lại.

**➕ Bổ sung**
Cẩn thận: `ForAllValues` với tập rỗng vẫn đúng, nên thường phải kèm điều kiện bắt buộc tag tồn tại. Đề hay bậy ở đây.

**Hiểu sâu hơn**: `aws:TagKeys` là danh sách **key** tag có trong request tạo/gắn tag. `ForAllValues` = mọi key trong request phải nằm trong danh sách cho phép. `ForAnyValue` = ít nhất một key phải nằm trong danh sách. Ép **bắt buộc có** tag thường dùng `aws:RequestTag/key` kết hợp `Null`.

**Ví dụ**: chỉ cho dùng hai key tag `Env`, `CostCenter` (không cho key lạ).
```json
"Condition": { "ForAllValues:StringEquals": { "aws:TagKeys": ["Env", "CostCenter"] } }
```

**Tình huống thi**: yêu cầu "mọi tài nguyên phải có tag CostCenter khi tạo". Đáp án: Deny khi `Null: {"aws:RequestTag/CostCenter": "true"}`. Cách chỉ dùng `ForAllValues` không đủ vì nó cũng đúng khi request không có tag nào.

**So sánh**
| Operator | Ý nghĩa |
|---|---|
| `ForAllValues` | Mọi giá trị của request nằm trong danh sách (đúng cả khi rỗng) |
| `ForAnyValue` | Ít nhất một giá trị khớp |

---

### Slide 72 · Using SCP to Deny a Region
![Slide 72](images/slide-0072.png)

**🎙️ Theo bài giảng**
- SCP có thể cấm cả một Region bằng condition `aws:RequestedRegion` (thầy nói là "RequestRegion").
- Statement là `Deny`, đặt danh sách Region bị cấm (ví dụ `eu-central-1`, `eu-west-1`). Có thể nêu từng dịch vụ bằng action như `ec2:*`, `rds:*`.
- Có thể thêm **bypass**: ví dụ dùng `ArnNotLike` để hai role được miễn SCP này.
- Ý chính: SCP dùng để giới hạn member account chỉ được dùng (hoặc không được dùng) một số Region. Policy có thể khá phức tạp.

**➕ Bổ sung**
Pattern phổ biến: Deny + `NotAction` (loại trừ dịch vụ global như IAM, Organizations, Route 53, CloudFront, Support) + `StringNotEquals` trên `aws:RequestedRegion` để chỉ cho dùng các Region được duyệt.
```json
{ "Effect": "Deny",
  "NotAction": ["iam:*", "organizations:*", "route53:*", "cloudfront:*", "support:*"],
  "Resource": "*",
  "Condition": { "StringNotEquals": { "aws:RequestedRegion": ["eu-west-1", "ap-northeast-1"] } } }
```
Mẹo thi: "chỉ cho dùng các Region được duyệt" (data residency) → SCP với `aws:RequestedRegion`.

**Hiểu sâu hơn**: AWS có dịch vụ global (IAM, Organizations, Route 53, CloudFront, Support) gọi tới endpoint ở `us-east-1`. Nếu SCP deny mọi thứ ngoài Region được duyệt mà không loại trừ dịch vụ global thì sẽ hỏng cả IAM. Vì vậy dùng `NotAction`.

**Tình huống thi**: tuân thủ dữ liệu yêu cầu chỉ dùng `eu-west-1` và `eu-central-1`. Đáp án: SCP Deny + `StringNotEquals aws:RequestedRegion`, loại trừ dịch vụ global. Sai: IAM policy từng user (admin gỡ được), Config rule (chỉ phát hiện).

**Bẫy**: SCP không áp dụng management account, nên Region ở management account vẫn mở. Control Tower cũng có control "deny Region" dùng cơ chế này.

---

### Slide 73 · Using SCP to Restrict Creating Resources without appropriate Tags
![Slide 73](images/slide-0073.png)

**🎙️ Theo bài giảng**
- SCP có thể chặn IAM user/role tạo tài nguyên nếu thiếu tag, ví dụ không cho launch EC2 instance khi không có tag `Project` và `CostCenter`.
- Condition trong SCP là `Null` với `aws:RequestTag/Project` = true, đi kèm `Deny`: request nào không chứa tag Project thì bị từ chối. Tương tự cho CostCenter.
- So với ví dụ trước: ví dụ trước dùng IAM policy trực tiếp để yêu cầu dùng các tag, còn ví dụ này dùng cho SCP.

**➕ Bổ sung**
```json
"Condition": { "Null": { "aws:RequestTag/Project": "true" } }
```

**Hiểu sâu hơn**: `Null: true` nghĩa là "key không tồn tại trong request". Deny khi key không tồn tại = từ chối request không có tag đó. Phải áp dụng cho từng action tạo tài nguyên (ví dụ `ec2:RunInstances`).

**Ví dụ**
```json
{ "Effect": "Deny", "Action": "ec2:RunInstances", "Resource": "arn:aws:ec2:*:*:instance/*",
  "Condition": { "Null": { "aws:RequestTag/CostCenter": "true" } } }
```
Launch EC2 không kèm tag CostCenter bị `UnauthorizedOperation`.

**Tình huống thi**: bắt buộc mọi EC2 có tag `Project` ở mọi account, người quản trị account cũng không bỏ qua được. Đáp án: SCP Deny như trên. Sai: tag policy (chỉ chuẩn hóa giá trị, không bắt buộc phải có tag), Config (phát hiện sau).

**Bẫy**: tag policy **không** buộc phải có tag; chỉ quy định tag đã có thì đúng format.

---

### Slide 74 · AWS Organizations – Tag Policies
![Slide 74](images/slide-0074.png)

**🎙️ Theo bài giảng**
- **Tag policy** định nghĩa ở cấp organization, chuẩn hóa tag cho mọi tài nguyên: tag nhất quán, kiểm tra tài nguyên đã gắn tag, phân loại tài nguyên đúng.
- Bạn định nghĩa tag key và các giá trị cho phép. Hữu ích cho **cost allocation tag** và **ABAC**.
- Chặn thao tác gắn tag không tuân thủ trên dịch vụ/tài nguyên được chọn. Có thể sinh **báo cáo** liệt kê tài nguyên có tag và không tuân thủ. Dùng **EventBridge** để theo dõi tag sai.
- Ví dụ trên slide (Secrets Manager): key `CostCenter` chỉ có thể nhận giá trị 100 hoặc 200.

**➕ Bổ sung**
Tag policy định dạng tag đúng (key/value cho phép). SCP/IAM policy mới ép **phải có tag** khi tạo tài nguyên. Hai thứ bổ sung cho nhau.

**Hiểu sâu hơn**: tag policy đảm bảo **tính nhất quán**: `CostCenter` chứ không phải `costcenter`, `Cost-Center`. Tag sai chính tả làm báo cáo chi phí rời rạc. Tag policy có chế độ báo cáo compliance, và có thể bật enforcement cho một số loại tài nguyên.

**Ví dụ**: tag policy.
```json
{ "tags": { "CostCenter": {
    "tag_key": { "@@assign": "CostCenter" },
    "tag_value": { "@@assign": ["100", "200"] },
    "enforced_for": { "@@assign": ["secretsmanager:secret"] } } } }
```

**Tình huống thi**: báo cáo chi phí có nhiều biến thể `Env`, `env`, `Environment`. Đáp án: tag policy chuẩn hóa key/value, rồi cost allocation tag. Sai: SCP chặn tag (không chuẩn hóa), Lambda sửa tay.

**So sánh**
| | Tag policy | SCP/IAM với tag condition |
|---|---|---|
| Chuẩn hóa key/value | Có | Một phần |
| Bắt buộc phải có tag khi tạo | Không | Có |

---

### Slide 75 · Tagging Strategy for Cost Allocation
![Slide 75](images/slide-0075.png)

**🎙️ Theo bài giảng**
- Yêu cầu: team tài chính muốn chia hóa đơn theo team, dự án, môi trường.
- Key bắt buộc: `CostCenter`, `Project`, `Environment`, `Owner`.
- **Tag policy** quy định key và giá trị hợp lệ, chặn tag sai.
- **AWS Config** (rule `required-tags`) kiểm tra tag bắt buộc ở từng account, và **SSM Automation** tự sửa bằng cách thêm tag còn thiếu.
- Khi tag đã được ép, **kích hoạt chúng làm cost allocation tag** ở management account, rồi phân tích bằng **Cost Explorer** và **Cost and Usage Report (CUR)**.

**➕ Bổ sung**
Tag chỉ xuất hiện trong báo cáo chi phí sau khi được **activate** làm cost allocation tag.

**Hiểu sâu hơn**: ba lớp phối hợp: (1) **chuẩn hóa** bằng tag policy, (2) **ép/khắc phục** bằng SCP/Config + SSM Automation, (3) **báo cáo** bằng cost allocation tag. Thiếu lớp nào thì báo cáo chi phí thiếu hoặc sai.

**Ví dụ**
```
Tag policy (CostCenter in {100,200}) -> SCP bắt buộc tag khi tạo
 -> Config required-tags phát hiện tài nguyên cũ thiếu tag -> SSM Automation gắn bổ sung
 -> Activate cost allocation tag (management account) -> Cost Explorer / CUR
```

**Tình huống thi**: tài chính cần chi phí theo dự án cho 60 account. Đáp án: chuẩn hóa tag (tag policy), activate cost allocation tag ở management account, phân tích bằng Cost Explorer/CUR. Sai: tạo budget riêng từng account (không cho chi phí theo dự án xuyên account).

**Bẫy**: tag chỉ hiện trong báo cáo chi phí sau khi được **activate** làm cost allocation tag, và chỉ ở management account.

---

### Slide 76 · AWS Organizations – AI Services Opt-out Policies
![Slide 76](images/slide-0076.png)

**🎙️ Theo bài giảng**
- Bối cảnh: một số dịch vụ AI/ML của AWS (Lex, Comprehend, Polly…) có thể dùng nội dung bạn đưa vào để cải tiến dịch vụ.
- Bạn có thể **opt-out** việc lưu/dùng nội dung. Tạo **opt-out policy** để áp cho mọi member account và mọi Region.
- Opt-out tất cả dịch vụ AI hoặc chỉ vài dịch vụ (slide ví dụ chỉ Rekognition và Lex).
- Gắn được vào root, OU cụ thể hoặc từng member account.

**➕ Bổ sung**
Mẹo thi: "không cho AWS dùng dữ liệu để huấn luyện AI service trên toàn organization" → AI opt-out policy.

**Hiểu sâu hơn**: mặc định, một số dịch vụ AI có thể dùng nội dung bạn đưa vào để cải thiện mô hình. Với dữ liệu nhạy cảm (y tế, tài chính) bạn thường phải tắt. Opt-out policy làm việc đó **một lần** cho cả organization thay vì tự bật cho từng account/Region.

**Ví dụ**: yêu cầu pháp lý "dữ liệu khách không được dùng để huấn luyện". Gắn AI services opt-out policy lên root, opt-out `default` (tất cả dịch vụ). Hoặc chỉ opt-out Rekognition và Lex như ví dụ trên slide.

**Tình huống thi**: 100 account, yêu cầu tắt việc lưu nội dung cho mọi dịch vụ AI. Đáp án: AI opt-out policy ở root. Sai: SCP deny các API AI (làm hỏng chức năng thay vì chỉ tắt chia sẻ), Config rule.

**Bẫy**: opt-out khác với việc **chặn dùng** dịch vụ. Dịch vụ vẫn dùng được, chỉ không dùng dữ liệu để cải thiện.

---

### Slide 77 · AWS Organizations – Backup Policies
![Slide 77](images/slide-0077.png)

**🎙️ Theo bài giảng**
- **Backup policy** giúp định nghĩa backup plan bằng AWS Backup ở cấp organization, dưới dạng tài liệu JSON.
- Kiểm soát chi tiết: tần suất, khung giờ, Region đích…
- Gắn vào root, OU hoặc member account.
- Backup plan **immutable**: hiện trong AWS Backup của member account nhưng chỉ **xem**, chỉ quản lý được từ management account.
- Đây là hết phần policy của Organizations.

**➕ Bổ sung**
Ví dụ: yêu cầu tuân thủ "mọi tài nguyên có tag `backup=true` được backup hàng ngày và sao chép sang Region khác" cho mọi account, team không tự tắt được.

**Hiểu sâu hơn**: AWS Backup plan do mỗi account tự quản dễ lệch nhau. Backup policy chuẩn hóa: cùng lịch, retention, vault đích. Policy gắn vào OU thì account mới tự có plan. Account chỉ **xem**, không sửa/xóa plan.

**Ví dụ**: policy rút gọn ý tưởng: lịch hằng ngày 02:00, retention 35 ngày, chọn tài nguyên theo tag `backup=true`, copy sang vault Region khác.

**Tình huống thi**: yêu cầu tuân thủ "mọi account backup hằng ngày, không tắt được, quản lý tập trung". Đáp án: Organizations backup policy (kèm vault lock nếu cần immutability). Sai: backup plan tạo thủ công từng account (admin account sửa được).

**Bẫy**: backup policy tạo **plan**; vẫn cần role và vault có sẵn trong từng account.

---

## Bài 14 – Organizations – RCPs and Data Perimeters

### Slide 78 · Resource Control Policies (RCP)
![Slide 78](images/slide-0078.png)

**🎙️ Theo bài giảng**
- Mục tiêu: chặn người **ngoài organization** chạm tới tài nguyên của bạn.
- Đặt RCP ở root, OU hoặc account. Phải **bật loại policy RCP** trước.
- RCP **giới hạn quyền trên tài nguyên** (ví dụ S3 bucket ở member account) bất kể người gọi là ai. Principal bên ngoài bị từ chối dù bucket policy cho phép, vì RCP deny. Nếu RCP không chặn, người trong organization vào được, miễn là bucket policy cũng cho phép.
- RCP chỉ **bớt** quyền, không cấp quyền, nên vẫn phải quản lý bucket policy.
- **Không** áp dụng cho tài nguyên của management account và cho service-linked role.
- Hỗ trợ nhiều dịch vụ: S3, STS, KMS, SQS, Secrets Manager, DynamoDB, ECR…

**➕ Bổ sung**
**Hiểu sâu hơn**: SCP bảo vệ "người của bạn đi đâu". Nhưng một S3 bucket mở cho người ngoài (bucket policy sai) là vấn đề của **tài nguyên**. RCP là rào ở phía tài nguyên: dù bucket policy cho phép, RCP deny thì request bị chặn. RCP **không** cấp quyền, chỉ giới hạn.

**Ví dụ**: tình huống: team vô tình đặt bucket policy `Principal: *`. Có RCP deny principal ngoài organization → người ngoài vẫn bị chặn, dù bucket policy mở.

**Tình huống thi**: yêu cầu "không tài nguyên S3/SQS/KMS nào trong tổ chức truy cập được bởi principal ngoài organization, bất chấp resource policy". Đáp án: RCP với `aws:PrincipalOrgID`. Sai: SCP (không áp cho principal ngoài), Access Analyzer (chỉ phát hiện).

**Bẫy**: RCP không áp dụng cho tài nguyên của management account và service-linked role. Dịch vụ AWS thay bạn phải được loại trừ (`aws:PrincipalIsAWSService`).

---

### Slide 79 · RCP Example: No External S3 Access
![Slide 79](images/slide-0079.png)

**🎙️ Theo bài giảng**
- Mục tiêu: dù bucket policy thế nào cũng không được mở dữ liệu S3 cho người ngoài.
- Tạo RCP ở **root**: `Deny s3:*` trừ khi người gọi thuộc organization của bạn (thể hiện bằng condition `aws:PrincipalOrgID`).
- Ngoại lệ: dịch vụ AWS đang làm thay bạn (`aws:PrincipalIsAWSService`) không bị RCP này ảnh hưởng.
- Bucket policy công khai hay quá rộng của các team **không ghi đè được** RCP, vì RCP áp ở tầng cao nhất.
- Không phải SCP (SCP chỉ áp cho principal của bạn). Không phải Deny riêng trong từng bucket (có thể bị sửa). Không phải Access Analyzer (chỉ phát hiện bucket public).

**➕ Bổ sung**
Đề gợi ý "chặn truy cập từ ngoài organization cho tài nguyên, bất chấp resource policy" → **RCP**.

**Hiểu sâu hơn**: ý của điều kiện: Deny khi principal **không** thuộc org của bạn **và** không phải dịch vụ AWS hoạt động thay bạn. Hai ngoại lệ này để tránh làm hỏng các tính năng như CloudTrail ghi log vào bucket, S3 replication.

**Ví dụ**
```json
{ "Effect": "Deny", "Principal": "*", "Action": "s3:*", "Resource": "*",
  "Condition": {
    "StringNotEqualsIfExists": { "aws:PrincipalOrgID": "o-exampleorgid" },
    "BoolIfExists": { "aws:PrincipalIsAWSService": "false" } } }
```

**Tình huống thi**: sau khi bật RCP, partner bên ngoài organization không đọc được bucket dù bucket policy cho phép. Đây là hành vi đúng. Nếu cần ngoại lệ phải đưa partner vào điều kiện (ví dụ thêm `aws:PrincipalAccount` được duyệt).

**Bẫy**: điều kiện `IfExists` quan trọng, vì request ẩn danh hoặc của dịch vụ có thể thiếu key.

---

### Slide 80 · SCP vs RCP
![Slide 80](images/slide-0080.png)

**🎙️ Theo bài giảng**
- Câu hỏi để chọn: bạn muốn bảo vệ **người của mình** hay **tài nguyên của mình**?
- **SCP**: giới hạn điều principal **của bạn** làm được trên bất kỳ tài nguyên nào (ví dụ cấm tạo S3 bucket).
- **RCP**: giới hạn điều **bất kỳ ai** làm được trên tài nguyên **của bạn** (ví dụ S3 bucket); điều RCP deny thì không ai làm được.
- Cả hai đều chỉ **hạn chế**: vẫn cần identity hay resource policy cho phép hành động.

**➕ Bổ sung**
| | SCP | RCP |
|---|---|---|
| Nhìn vào | Principal của bạn | Tài nguyên của bạn |
| Cấp quyền? | Không | Không |

**Hiểu sâu hơn**: chọn theo "đối tượng cần giới hạn". Giới hạn **nhân viên của bạn** (đi đâu, dùng gì) → SCP. Giới hạn **ai chạm được tài nguyên của bạn** (kể cả người ngoài) → RCP.

**Ví dụ**
```
SCP: "account dev không được tạo bucket public"       (principal của bạn)
RCP: "không ai ngoài org được GetObject bucket của tôi" (mọi principal)
```

**Tình huống thi**: bạn lo dữ liệu bị lộ qua bucket policy sai từ các team, muốn lớp bảo vệ tập trung. Đáp án: RCP. Bạn lo developer tạo tài nguyên đắt tiền: SCP.

**Bẫy / So sánh**
| | SCP | RCP |
|---|---|---|
| Ảnh hưởng principal ngoài org | Không | Có (với tài nguyên của bạn) |
| Áp management account | Không | Không |
| Ví dụ dịch vụ | Mọi dịch vụ | Nhóm dịch vụ được hỗ trợ (S3, STS, KMS, SQS, Secrets Manager…) |

---

### Slide 81 · Data Perimeters
![Slide 81](images/slide-0081.png)

**🎙️ Theo bài giảng**
- Data perimeter: dữ liệu chỉ di chuyển giữa bên đáng tin, qua mạng dự kiến. Có ba loại:
  - **Identity perimeter**: chỉ danh tính đáng tin truy cập tài nguyên của bạn.
  - **Resource perimeter**: danh tính của bạn chỉ truy cập tài nguyên đáng tin.
  - **Network perimeter**: request chỉ đến từ mạng của bạn, ví dụ dùng SCP/RCP với condition `aws:SourceVpc` hoặc `aws:SourceIp`.
- Nhớ: khi dịch vụ AWS đang làm thay bạn thì được miễn khỏi RCP và SCP của bạn (`aws:PrincipalIsAWSService`, `aws:ViaAWSService`).

**➕ Bổ sung**
| Perimeter | Công cụ / khóa (theo slide) |
|---|---|
| Identity | RCP, resource policy, endpoint policy; `aws:PrincipalOrgID` |
| Resource | SCP, endpoint policy; `aws:ResourceOrgID` |
| Network | SCP, RCP; `aws:SourceVpc`, `aws:SourceIp` |

**Hiểu sâu hơn**: data perimeter là "hàng rào ba lớp quanh dữ liệu": đúng **người** (identity), đúng **tài nguyên** (resource), đúng **mạng** (network). Mỗi lớp dùng công cụ khác: RCP/resource policy bảo vệ tài nguyên của bạn; SCP bảo vệ khỏi người của bạn đưa dữ liệu ra ngoài.

**Ví dụ**
```
Identity : chỉ principal trong org vào bucket của tôi   (RCP, aws:PrincipalOrgID)
Resource : principal của tôi chỉ ghi vào bucket trong org (SCP, aws:ResourceOrgID)
Network  : chỉ từ VPC/IP của tôi                         (aws:SourceVpc / aws:SourceIp)
```

**Tình huống thi**: yêu cầu "dữ liệu không rời mạng công ty và không đến tài khoản ngoài". Đáp án: kết hợp perimeter: SCP `aws:ResourceOrgID`, RCP `aws:PrincipalOrgID`, VPC endpoint policy, điều kiện `aws:SourceVpc`.

**Bẫy**: nhớ ngoại lệ cho dịch vụ AWS thay bạn, nếu không sẽ làm hỏng CloudTrail, Config, replication.

---

### Slide 82 · Resource Perimeter – aws:ResourceOrgID
![Slide 82](images/slide-0082.png)

**🎙️ Theo bài giảng**
- Ví dụ triển khai resource perimeter: chặn user hoặc code gửi dữ liệu tới bucket **ngoài** organization.
- Bước 1, **SCP**: Deny khi `aws:ResourceOrgID` không phải org ID của bạn (có ngoại lệ cho tài nguyên do AWS sở hữu).
- Bước 2: với S3 gateway endpoint, thêm **VPC endpoint policy** chỉ cho gửi dữ liệu tới tài nguyên trong organization.
- Hai lớp này cùng chặn việc sao chép dữ liệu ra bucket bên ngoài, dù credential hợp lệ. Chủ đề thi: "ngăn dữ liệu rời khỏi organization".

**➕ Bổ sung**
**Hiểu sâu hơn**: lo ngại: người dùng hợp lệ (hoặc kẻ có credential) sao chép dữ liệu sang bucket cá nhân ở account ngoài. Identity perimeter không chặn được vì principal là của bạn. Resource perimeter chặn bằng cách kiểm **bucket đích** có thuộc org của bạn hay không.

**Ví dụ**
```json
{ "Effect": "Deny", "Action": "s3:*", "Resource": "*",
  "Condition": { "StringNotEqualsIfExists": { "aws:ResourceOrgID": "o-exampleorgid" } } }
```
Kèm VPC endpoint policy cho S3 giới hạn tài nguyên trong org, để chặn cả đường mạng đi qua endpoint.

**Tình huống thi**: chống exfiltration sang bucket ngoài organization, dù credential hợp lệ. Đáp án: SCP `aws:ResourceOrgID` + VPC endpoint policy. Sai: RCP (bảo vệ tài nguyên của bạn khỏi người ngoài, không chặn người của bạn ghi ra ngoài), Macie (phát hiện dữ liệu nhạy cảm).

**Bẫy**: tài nguyên do AWS sở hữu (ví dụ bucket AWS dùng để tải bản cập nhật) cần được loại trừ khỏi điều kiện, nếu không có thể gây lỗi.

---

## Bài 15 – AWS IAM Identity Center

### Slide 83 · AWS IAM Identity Center (successor to AWS Single Sign-On)
![Slide 83](images/slide-0083.png)

**🎙️ Theo bài giảng**
- Là bản kế nhiệm, đổi tên của **AWS Single Sign-On**: cùng một dịch vụ.
- Cho **một lần đăng nhập** vào: mọi AWS account trong Organizations; ứng dụng cloud doanh nghiệp (Salesforce, Box, Microsoft 365…) và bất kỳ ứng dụng nào có tích hợp SAML 2.0; và EC2 Windows instance.
- Đề thi nhiều khả năng hỏi về "một login vào nhiều AWS account".
- Nguồn danh tính (nơi lưu user) có hai hướng: **identity store tích hợp sẵn** trong Identity Center, hoặc IdP bên thứ ba như Active Directory, OneLogin, Okta.
- Khuyên: nếu thực tế có nhiều AWS account thì nên dùng dịch vụ này.

**➕ Bổ sung**
**Hiểu sâu hơn**: trước đây mỗi account cần SAML provider và role riêng. Identity Center cho một cổng duy nhất: người dùng đăng nhập, chọn account + role (permission set), vào console/CLI. Quản lý quyền tập trung theo group.

**Ví dụ**: nhân viên đăng nhập vào portal `https://<tên>.awsapps.com/start`, thấy các account và role được gán. CLI dùng:
```bash
aws configure sso
aws sso login --profile dev
```
Credential CLI là tạm, tự hết hạn.

**Tình huống thi**: 50 account, 500 nhân viên, dùng Okta, không muốn tạo IAM user. Đáp án: Identity Center + Okta (SAML + SCIM). Sai: IAM user ở từng account, SAML provider ở từng account.

**Bẫy**: Identity Center đặt ở một Region; chọn Region ngay từ đầu vì đổi khó.

---

### Slide 84 · AWS IAM Identity Center – Login Flow
![Slide 84](images/slide-0084.png)

**🎙️ Theo bài giảng**
- Ảnh chụp trang Identity Center của thầy. Luồng: vào trang login, nhập username và password, rồi vào portal của Identity Center.
- Trong portal thấy các account đã bật; bấm vào account muốn dùng rồi vào thẳng Management Console, đã đăng nhập sẵn. Không cần biết cách đăng nhập riêng vào từng console, không phải nhập mật khẩu lại.
- Giống vậy với account, ứng dụng doanh nghiệp: đó là SSO.

**➕ Bổ sung**
**Hiểu sâu hơn**: người dùng chỉ đăng nhập một lần vào portal. Từ đó mỗi lần mở console của một account, Identity Center đổi phiên SSO thành credential tạm của role tương ứng. Bạn không phải nhớ nhiều mật khẩu, và có thể bật MFA tập trung.

**Ví dụ**
```
Login portal (MFA) -> Danh sách: Dev(Admin), Prod(ReadOnly) -> chọn Prod -> Console với role ReadOnly
```

**Tình huống thi**: yêu cầu SSO + MFA tập trung cho toàn bộ account. Đáp án: Identity Center bật MFA. Sai: bật MFA riêng từng IAM user ở từng account.

**Bẫy**: đăng nhập portal xong chưa có quyền gì. Quyền do permission set + assignment quyết định.

---

### Slide 85 · AWS IAM Identity Center (kiến trúc)
![Slide 85](images/slide-0085.png)

**🎙️ Theo bài giảng**
- Trình duyệt kết nối tới trang login của Identity Center. Identity Center tích hợp với các user store: **Active Directory** (cloud hoặc on-prem, quản lý user/group bằng AD), hoặc **identity store tích hợp sẵn** (định nghĩa user/group giống như IAM).
- Rồi tích hợp SSO cho organization, EC2 Windows, ứng dụng cloud doanh nghiệp và ứng dụng SAML 2.0 tùy biến. Một login cho tất cả nên luồng đơn giản hơn nhiều.
- Login xong không có quyền vào mọi thứ: quyền được định bằng **permission set** trong Identity Center.

**➕ Bổ sung**
**Hiểu sâu hơn**: có hai nguồn danh tính: (1) **Identity Center directory** (tích hợp sẵn) cho tổ chức nhỏ chưa có IdP. (2) **Ngoài**: Active Directory (qua Managed AD hoặc AD Connector) hoặc IdP SAML (Okta, Entra ID). Chỉ chọn **một** nguồn tại một thời điểm.

**Ví dụ**: công ty có AD on-prem → Identity Center nối AD qua AD Connector hoặc Managed AD (trust). Công ty dùng Okta → SAML + SCIM.

**Tình huống thi**: nhân viên dùng AD on-prem, muốn SSO vào AWS và Salesforce. Đáp án: Identity Center nối AD (AD Connector hoặc trust với Managed AD) + ứng dụng SAML. Sai: tạo IAM user, dùng Cognito (dành cho khách hàng app).

**So sánh**
| Nguồn | Khi dùng |
|---|---|
| Identity Center directory | Chưa có IdP, tổ chức nhỏ |
| AD | Đã có AD |
| IdP SAML (Okta, Entra) | Đã có IdP đám mây |

---

### Slide 86 · IAM Identity Center – External IdPs
![Slide 86](images/slide-0086.png)

**🎙️ Theo bài giảng**
- (Thầy nói phần này sau slide 89.) Tích hợp IdP ngoài bằng **SAML 2.0**: người dùng vào access portal và đăng nhập bằng danh tính công ty. Hỗ trợ Okta, Microsoft Entra ID, OneLogin.
- Hạn chế: với SAML 2.0 không truy vấn IdP để biết user/group. Do đó phải tự tạo user/group trong Identity Center **giống hệt** như ở IdP ngoài. Thầy nói đây là vấn đề vì tốn công thủ công; request đăng nhập thì được chuyển tiếp.
- Giải pháp: **SCIM** (System for Cross-domain Identity Management) = tự động provisioning/đồng bộ identity user từ IdP ngoài vào Identity Center. IdP phải hỗ trợ SCIM. Bật lên thì user/group tự được tạo, không phải tạo tay. SCIM là bạn đồng hành hoàn hảo của SAML 2.0.

**➕ Bổ sung**
**Hiểu sâu hơn**: SAML chỉ nói "đây là user X" lúc đăng nhập. Identity Center chưa biết X thuộc group nào nếu chưa có dữ liệu. Vì vậy cần SCIM để IdP đẩy user/group sang. Nếu không có SCIM, bạn phải tạo user/group trùng tên bằng tay.

**Ví dụ**: bật SCIM trong Identity Center, lấy **endpoint** và **access token** dán vào Okta. Okta đẩy group `Developers` sang, bạn gán permission set cho group này.

**Tình huống thi**: Okta là IdP, nhân viên mới không vào được AWS vì chưa có user trong Identity Center. Đáp án: bật SCIM provisioning. Sai: tạo thủ công mỗi lần (không mở rộng được).

**Bẫy**: SCIM token có thời hạn, cần xoay theo cảnh báo của Identity Center.

---

### Slide 87 · IAM Identity Center (permission set & assignment)
![Slide 87](images/slide-0087.png)

**🎙️ Theo bài giảng**
- Ngữ cảnh: organization, Identity Center đặt ở management account; hai OU là Development và Production, mỗi OU có các account (Dev A, Dev B, Prod A, Prod B). Có hai developer là Bob và Alice.
- Bước 1: giống IAM, tạo group **Developers** chứa Bob và Alice.
- Bước 2: tạo **permission set**. Ví dụ `FullAccess` (admin) rồi **assign** vào các account Development, gán cho group Developers. Bob và Alice sẽ assume role full access trên các account Dev.
- Tương tự, permission set `ReadOnlyAccess` assign vào các account Production cho group Developers, và họ chỉ đọc được Prod.

**➕ Bổ sung**
Assignment = (user/group) + (permission set) + (account). Mỗi lần assign, Identity Center tạo IAM role tương ứng trong account đích.

**Hiểu sâu hơn**: assignment ba thành phần: **ai** (user/group) + **quyền gì** (permission set) + **ở đâu** (account). Khi assign, Identity Center tạo role (tên bắt đầu `AWSReservedSSO_`) trong account đích. Người dùng assume role đó.

**Ví dụ**
```
Group Developers + FullAccess     -> account Dev A, Dev B
Group Developers + ReadOnlyAccess -> account Prod A, Prod B
```
Tạo permission set bằng CLI (tóm tắt):
```bash
aws sso-admin create-permission-set --instance-arn <arn> --name ReadOnlyAccess
aws sso-admin create-account-assignment --instance-arn <arn> --target-id <acct> --target-type AWS_ACCOUNT \
  --permission-set-arn <ps-arn> --principal-type GROUP --principal-id <group-id>
```

**Tình huống thi**: dev cần full ở dev, chỉ đọc ở prod, quản lý theo group. Đáp án: hai permission set, hai assignment cho group. Sai: tạo IAM user ở từng account.

**Bẫy**: thay đổi permission set phải **provision lại** lên các account để role cập nhật.

---

### Slide 88 · IAM Identity Center – Organization Instance
![Slide 88](images/slide-0088.png)

**🎙️ Theo bài giảng**
Thầy không nói riêng về slide này trong video. Sơ đồ là bản gần như y hệt slide 87 (cho cùng ví dụ group Developers, hai permission set `ReadOnlyAccess` và `FullAccess`), khác ở nhãn "organization instance".

**➕ Bổ sung**
**Organization instance** là bản Identity Center gắn với cả organization, quản lý truy cập nhiều account. Có thể đăng ký member account làm delegated administrator cho Identity Center để không quản trị trong management account (xem Slide 61).

**Hiểu sâu hơn**: có hai loại instance: **organization instance** (gắn với organization, quản lý nhiều account) và **account instance** (chỉ cho ứng dụng trong một account). Bài thi tập trung vào organization instance.

**Ví dụ**: bạn bật Identity Center ở management account, sau đó cấp quyền quản trị cho account Security (delegated administrator) để đội IAM làm việc mà không dùng management account.

**Tình huống thi**: đội IAM cần quản lý quyền cho các account nhưng không dùng management account. Đáp án: delegated administrator cho Identity Center. Lưu ý: một số thao tác (như quản lý quyền vào management account) vẫn cần management account.

**Bẫy**: chỉ có một organization instance cho mỗi organization.

---

### Slide 89 · AWS IAM Identity Center – Fine-grained Permissions and Assignments
![Slide 89](images/slide-0089.png)

**🎙️ Theo bài giảng**
Ba khái niệm:
- **Multi-account permissions**: quản lý truy cập nhiều account trong organization. **Permission set** là tập gồm một hay nhiều IAM policy gán cho user/group để định nghĩa quyền AWS.
  - Ví dụ: permission set `DB Admins` cho quyền RDS và Aurora ở cả account Dev và Prod. Identity Center tự tạo IAM role tương ứng. Gán cho group Database Admins; khi user đăng nhập qua Identity Center và vào console Dev/Prod thì tự assume IAM role đó và có đúng quyền.
- **Application assignment**: xác định user/group nào dùng ứng dụng nào (SSO tới ứng dụng SAML 2.0 như Salesforce, Box, Microsoft 365). Cung cấp sẵn URL, certificate, metadata.
- **ABAC**: quyền chi tiết theo **thuộc tính** user trong identity store của Identity Center (cost center, chức danh như junior/senior, locale để giới hạn Region…). Use case nâng cao: định nghĩa permission set một lần, muốn đổi quyền thì chỉ đổi thuộc tính.

**➕ Bổ sung**
Mẹo thi: nhiều account + SSO + quản lý tập trung → Identity Center. Federation SAML thủ công từng account là cách cũ.

**Hiểu sâu hơn**: ABAC trong Identity Center: thuộc tính (ví dụ `department`) có trong identity store hoặc đến từ IdP (SAML assertion/SCIM). Chúng chuyển thành **session tag** để policy dùng `aws:PrincipalTag`. Nhờ đó một permission set phục vụ nhiều nhóm.

**Ví dụ**: permission set dùng chung cho mọi phòng ban.
```json
{ "Effect": "Allow", "Action": ["ec2:StartInstances", "ec2:StopInstances"], "Resource": "*",
  "Condition": { "StringEquals": { "aws:ResourceTag/Department": "${aws:PrincipalTag/Department}" } } }
```
Người có `Department=Finance` chỉ start/stop EC2 gắn tag `Department=Finance`.

**Tình huống thi**: 30 phòng ban, tránh 30 permission set. Đáp án: ABAC. Sai: permission set riêng cho mỗi phòng ban.

**Bẫy**: permission set nhiều nhưng thiếu assignment thì user không có quyền. Thêm: quyền hiệu lực vẫn bị SCP giới hạn.

---

## Bài 16 – AWS Control Tower

### Slide 90 · AWS Control Tower
![Slide 90](images/slide-0090.png)

**🎙️ Theo bài giảng**
- Cách dễ để thiết lập và quản trị môi trường **multi-account** an toàn, tuân thủ, theo best practice.
- Lợi ích: tự động hóa việc dựng môi trường chỉ với vài cú click; quản lý policy liên tục bằng **controls**; phát hiện vi phạm và tự khắc phục; theo dõi tuân thủ qua dashboard tương tác.
- Chạy **trên AWS Organizations**: tự thiết lập organization, tổ chức account và áp các SCP cần thiết.

**➕ Bổ sung**
**Hiểu sâu hơn**: tự dựng multi-account (Organizations + SCP + Config + CloudTrail + Identity Center + log account) mất nhiều công sức và dễ sai. Control Tower đóng gói thành "landing zone" theo best practice, kèm bộ **controls** sẵn. Bên dưới vẫn là Organizations, CloudFormation StackSets, Service Catalog, Config.

**Ví dụ**: công ty mới chuyển lên AWS, cần ngay môi trường nhiều account có log tập trung và guardrail. Bật Control Tower: nó tạo OU Security, account Log Archive và Audit, bật CloudTrail + Config toàn tổ chức, áp mandatory controls.

**Tình huống thi**: "dựng môi trường multi-account an toàn, ít công sức nhất, theo best practice". Đáp án: Control Tower. Sai: tự viết CloudFormation + SCP (nhiều việc), chỉ dùng Organizations (không có landing zone và controls dựng sẵn).

**Bẫy / So sánh**: Organizations = cấu trúc và policy. Control Tower = dựng và quản trị **trên** Organizations. Identity Center = đăng nhập.

---

### Slide 91 · AWS Control Tower – Account Factory
![Slide 91](images/slide-0091.png)

**🎙️ Theo bài giảng**
- **Account Factory** tự động hóa việc cấp phát account và triển khai. Cho tạo **baseline đã duyệt** và tùy chọn cấu hình cho account (ví dụ cấu hình VPC mặc định, subnet, Region).
- Bên dưới dùng **AWS Service Catalog** để provision account mới.
- Ví dụ sơ đồ: môi trường cloud nối VPN/Direct Connect với data center có ADFS và Active Directory. Landing zone tạo account qua Account Factory, ở giữa là IAM Identity Center. Muốn tích hợp AD on-prem thì tạo **AWS Managed Microsoft AD** làm nguồn xác thực cho Identity Center, rồi tạo **two-way trust** giữa AD on-prem và AWS. Account tạo qua landing zone/Account Factory được cấu hình sẵn để xác thực qua Identity Center, dùng AD trên cloud và on-prem.

**➕ Bổ sung**
Mẹo thi: "tạo account mới đúng chuẩn, tự động" → Account Factory (Control Tower).

**Hiểu sâu hơn**: mỗi lần cần account mới thì làm tay rất chậm và không đồng nhất. Account Factory dùng **Service Catalog** product để tạo account mới: đặt tên, email, OU, rồi tự áp baseline (VPC, logging, controls). Có thể tự động hóa qua API/IaC.

**Ví dụ**
```
Yêu cầu account mới -> Account Factory (Service Catalog) -> tạo account trong OU
 -> baseline: CloudTrail/Config/controls + VPC mặc định (tùy cấu hình)
 -> gán permission set trong Identity Center
```

**Tình huống thi**: đội ứng dụng muốn tự phục vụ tạo account chuẩn trong vài phút. Đáp án: Account Factory (Control Tower). Sai: `organizations create-account` thủ công (không có baseline).

**Bẫy**: nếu cần tùy biến sau khi tạo (ví dụ thêm VPC riêng), dùng **Account Factory Customization** hoặc Account Factory for Terraform; đề thường hỏi ở mức khái niệm.

---

### Slide 92 · AWS Control Tower – Landing Zone
![Slide 92](images/slide-0092.png)

**🎙️ Theo bài giảng**
- **Landing zone** = môi trường multi-account dựng theo best practice, tự động provision, an toàn, tuân thủ. Thành phần:
  - **AWS Organization**: tạo và quản lý cấu trúc nhiều account.
  - **Account Factory**: cấu hình nhanh account mới đúng config và policy.
  - **OU**: nhóm và phân loại account theo mục đích.
  - **SCP**: áp quyền và hạn chế chi tiết.
  - **IAM Identity Center**: đã thiết lập sẵn, quản lý truy cập tập trung.
  - **Controls**: preventive (SCP, RCP), detective (Config), proactive (CloudFormation Hooks).
  - **Shared accounts**: **Log Archive** (CloudTrail và Config log) và **Audit** (đội bảo mật dùng để audit).
- Chỉ một click trong Control Tower là có hết.

**➕ Bổ sung**
**Hiểu sâu hơn**: landing zone là "mặt bằng chuẩn" chứa mọi thứ nền tảng. Hai account chia sẻ do Control Tower tạo: **Log Archive** (chỉ chứa log, ai cũng khó sửa/xóa) và **Audit** (đội bảo mật xem/kiểm tra, có quyền chỉ đọc vào các account).

**Ví dụ**: yêu cầu kiểm toán "log phải ở account riêng, không ai trong account workload xóa được". Landing zone đã gửi CloudTrail và Config log về Log Archive, workload account chỉ ghi, không xóa.

**Tình huống thi**: đề hỏi "account nào chứa log CloudTrail tập trung trong Control Tower" → Log Archive. "Account dùng để audit" → Audit.

**Bẫy**: management account không nên chạy workload. Control Tower dùng StackSets để triển khai baseline lên từng account.

---

### Slide 93 · AWS Control Tower – Landing Zone (sơ đồ)
![Slide 93](images/slide-0093.png)

**🎙️ Theo bài giảng**
- "Landing zone" là cách gọi tổng hợp các thứ trên: organization gồm management account và các OU; trong **Security OU** thường có account Log Archive và Audit.
- Có Account Factory để tạo account mới và đảm bảo cấu hình đúng; IAM Identity Center để user đăng nhập mọi account an toàn bằng một login.
- Controls: preventive (áp SCP ở cấp organization) hoặc detective (dùng Config, giám sát tuân thủ trên toàn organization/account).

**➕ Bổ sung**
Sơ đồ slide còn có Sandbox OU cùng Security OU.

**Hiểu sâu hơn**: sơ đồ nhắc cấu trúc OU điển hình: **Security OU** (Log Archive, Audit), **Sandbox OU**, và OU workload bạn thêm. Controls gắn theo OU.

**Ví dụ**
```
Root
 |- Management account (Control Tower, Organizations, Identity Center)
 |- Security OU -> Log Archive, Audit
 |- Sandbox OU  -> account thử nghiệm
 |- Workloads OU (bạn tạo) -> Prod / Dev
```

**Tình huống thi**: muốn áp control khác nhau cho sandbox và production. Đáp án: đặt chúng ở OU khác, bật control theo OU. Sai: gắn mọi control ở root.

**Bẫy**: Control Tower chỉ quản lý OU/account đã **đăng ký** (enroll). Account có sẵn phải enroll thì mới có control và baseline.

---

### Slide 94 · AWS Control Tower – Detect and Remediate Policy Violations
![Slide 94](images/slide-0094.png)

**🎙️ Theo bài giảng**
Controls dùng để phát hiện và khắc phục vi phạm, mang lại governance liên tục.
- **Preventive**: dùng SCP (và RCP). Ví dụ: không cho tạo access key cho root user.
- **Detective**: dùng AWS Config. Cấp quyền thoáng cho account nhưng Config phát hiện, ví dụ root user có bật MFA chưa. Config cho biết tài nguyên compliant hay non-compliant.
- **Proactive**: dùng CloudFormation Hooks, kiểm tra tài nguyên trước khi provision (theo slide).
- Ví dụ tài nguyên không gắn tag: detective control trong Control Tower dùng Config theo dõi tài nguyên thiếu tag ở member account. Khi NON_COMPLIANT thì kích hoạt SNS topic thông báo admin, gọi Lambda để tự sửa bằng cách thêm tag.

**➕ Bổ sung**
| Loại | Cơ chế | Khi nào chạy |
|---|---|---|
| Proactive | CloudFormation Hooks | Trước khi tài nguyên được tạo |
| Preventive | SCP, RCP | Chặn hành động |
| Detective | AWS Config | Sau khi tài nguyên tồn tại, không chặn |

**Hiểu sâu hơn**: ba lớp control ứng với ba thời điểm. **Proactive**: kiểm trước khi tạo (CloudFormation Hooks). **Preventive**: chặn hành động đang diễn ra (SCP/RCP). **Detective**: phát hiện tài nguyên sai sau khi tồn tại (Config).

**Ví dụ**: yêu cầu "bucket phải bật mã hóa".
- Proactive: Hook từ chối template CloudFormation tạo bucket không mã hóa.
- Preventive: SCP chặn `s3:PutBucketEncryption` bị tắt (nếu phù hợp).
- Detective: Config rule báo bucket không mã hóa là NON_COMPLIANT.

**Tình huống thi**: muốn ngăn tạo tài nguyên không tuân thủ qua CloudFormation **trước** khi chúng được tạo. Đáp án: proactive control. Muốn **chặn** hành động của người dùng: preventive (SCP). Muốn **phát hiện** tài nguyên đã tồn tại: detective (Config).

**Bẫy**: detective control không chặn, chỉ báo. Preventive control chỉ áp dụng cho member account; management account không bị SCP.

---

### Slide 95 · AWS Control Tower – Controls Levels
![Slide 95](images/slide-0095.png)

**🎙️ Theo bài giảng**
- **Mandatory**: Control Tower tự bật và áp. Ví dụ: cấm đọc công khai trên account Log Archive.
- **Strongly recommended**: dựa trên best practice AWS, tùy chọn. Ví dụ: bật mã hóa cho EBS volume gắn EC2 (thầy nói ngắn gọn; slide ghi rõ là mã hóa).
- **Elective**: doanh nghiệp hay dùng, tùy chọn. Ví dụ: cấm hành động xóa object S3 khi không có MFA.

**➕ Bổ sung**
**Hiểu sâu hơn**: mức guidance cho biết mức độ khuyên dùng. **Mandatory**: luôn bật, không tắt được. **Strongly recommended**: khuyên bật, bạn tự chọn. **Elective**: tùy nhu cầu.

**Ví dụ**: mandatory: không cho phép đọc công khai trên Log Archive. Strongly recommended: bật mã hóa EBS. Elective: cấm xóa object S3 khi không có MFA.

**Tình huống thi**: đội tuân thủ muốn thêm control chặn tắt CloudTrail nhưng control này mặc định không bật. Đáp án: bật control tương ứng (strongly recommended/elective) cho OU. Nếu đề nói "control luôn bật, không gỡ được" → mandatory.

**Bẫy**: đừng nhầm "mức guidance" (mandatory/strongly recommended/elective) với "loại" (preventive/detective/proactive). Hai trục khác nhau.

---

## Bài 17 – AWS Resource Access Manager – RAM

### Slide 96 · AWS Resource Access Manager (RAM) – 1
![Slide 96](images/slide-0096.png)

**🎙️ Theo bài giảng**
- RAM chia sẻ tài nguyên AWS bạn sở hữu cho account khác: bất kỳ account nào, hoặc chỉ account trong organization. Mục đích: **tránh nhân bản tài nguyên**.
- Chia sẻ trong organization: phải bật sharing với Organizations từ management account. Account trong organization nhận tài nguyên trực tiếp, **không cần lời mời**. Account ngoài organization nhận **lời mời** và phải chấp nhận.
- **VPC subnet**: một trong những use case hay nhất, cho nhiều account chạy tài nguyên trong **cùng subnet**. Phải cùng AWS Organizations. **Không** chia sẻ được default security group và default VPC. Participant quản lý tài nguyên của mình trong đó, nhưng không xem/sửa/xóa được tài nguyên của participant khác hay của owner. Nói cách khác chỉ chia sẻ phần mạng.
- **Transit Gateway**.
- **Route 53**: Resolver rule và DNS Firewall rule group.

**➕ Bổ sung**
**Hiểu sâu hơn**: không có RAM thì để hai account dùng chung một tài nguyên phải nhân bản hoặc dùng IAM cross-account phức tạp. RAM cho chủ tài nguyên "chia sẻ" nó cho principal khác (account, OU, organization). Trong organization có thể chia sẻ không cần lời mời khi bật sharing.

**Ví dụ**: chia sẻ Transit Gateway cho cả OU Workloads.
```bash
aws ram create-resource-share --name tgw-share \
  --resource-arns <tgw-arn> --principals <ou-arn>
```
Các account trong OU thấy TGW và tạo attachment cho VPC của mình.

**Tình huống thi**: một TGW ở account Network cần được dùng bởi 40 account, ít công quản trị nhất. Đáp án: RAM chia sẻ TGW cho organization/OU. Sai: tạo TGW trong từng account (đắt, khó peering), VPC peering (không scale).

**Bẫy**: người nhận chỉ **dùng** tài nguyên, không sở hữu; chủ tài nguyên vẫn chịu trách nhiệm cấu hình.

---

### Slide 97 · AWS Resource Access Manager (RAM) – 2
![Slide 97](images/slide-0097.png)

**🎙️ Theo bài giảng**
- Thầy chỉ đi qua danh sách: Aurora DB cluster, AWS Private CA, CodeBuild project, EC2 Dedicated Host và Capacity Reservation, Glue (catalog, database, table), Network Firewall policy, Resource Groups, Systems Manager Incident Manager (contact, response plan), Outposts (Outpost, site)… Danh sách còn dài và thầy sẽ không cập nhật hết.
- Nhấn mạnh: use case quan trọng nhất cho thi là chia sẻ **VPC**.

**➕ Bổ sung**
**Hiểu sâu hơn**: RAM hỗ trợ nhiều tài nguyên nhưng với thi cần nhớ nhóm mạng và dùng chung: **subnet, Transit Gateway, Route 53 Resolver rule, prefix list**; cùng với License Manager config, Aurora clone/cluster, Private CA… Danh sách thay đổi thường xuyên.

**Ví dụ**: account Network sở hữu subnet và TGW; account ứng dụng dùng chúng mà không phải tự dựng mạng.

**Tình huống thi**: chọn dịch vụ RAM hỗ trợ trong các lựa chọn. Quy tắc nhớ: **nếu là tài nguyên mạng dùng chung** thì RAM thường là đáp án. Với dữ liệu (ví dụ S3 bucket) thì dùng resource policy, không dùng RAM.

**Bẫy**: S3, SQS, KMS key không chia sẻ qua RAM; chúng dùng resource-based policy.

---

### Slide 98 · Resource Access Manager – VPC example
![Slide 98](images/slide-0098.png)

**🎙️ Theo bài giảng**
- Ví dụ: VPC owner có private subnet được chia sẻ cho Account 1 và Account 2. Mỗi account **tự chịu trách nhiệm** tài nguyên của mình, không xem/sửa/xóa tài nguyên account khác. Ví dụ Account 1 có EC2 và ALB, Account 2 có EC2: chúng nói chuyện được với nhau nhưng không nhìn thấy tài nguyên của nhau. Database có thể nằm trong private subnet của VPC owner.
- Vì mạng được chia sẻ, mọi thứ trong VPC giao tiếp được với nhau, truy cập nhau qua **private IP**. Không cần VPC peering.
- Có thể tham chiếu **security group** của account khác để bảo mật tối đa.
- Use case: ứng dụng cùng ranh giới tin cậy có thể triển khai chung một VPC cho mạng đơn giản; ứng dụng kết nối dày đặc cũng tương tự vì chỉ có một VPC, mặc định ứng dụng nào trong đó cũng nói chuyện được.

**➕ Bổ sung**
RAM chia sẻ subnet (nhiều account, **một** VPC) khác VPC peering/Transit Gateway (kết nối **nhiều** VPC).

**Hiểu sâu hơn**: "VPC sharing" cho phép nhiều account đặt tài nguyên vào cùng một VPC (qua subnet được chia sẻ). Owner của VPC quản lý subnet, route table, mạng; participant quản lý tài nguyên của mình. Lợi ích: ít VPC, ít peering/TGW, địa chỉ IP thống nhất, giảm chi phí NAT/endpoint.

**Ví dụ**
```
VPC owner (account Network): subnet-a (AZ-a), subnet-b (AZ-b) --RAM--> Account 1, Account 2
Account 1: EC2 + ALB trong subnet-a
Account 2: EC2 trong subnet-b
Hai EC2 giao tiếp bằng private IP, không cần peering
```

**Tình huống thi**: nhiều team (account riêng) cần chạy trong cùng mạng, giảm số VPC, giao tiếp private IP, vẫn tách quyền quản lý tài nguyên. Đáp án: VPC sharing (RAM). Sai: VPC peering/TGW (nhiều VPC, vẫn phải định tuyến), PrivateLink (một chiều, theo dịch vụ).

**So sánh**
| Cách | Mô hình |
|---|---|
| RAM subnet sharing | Nhiều account, **một** VPC |
| VPC peering | Hai VPC, không bắc cầu |
| Transit Gateway | Nhiều VPC qua hub |
| PrivateLink | Một dịch vụ cụ thể, một chiều |

---

### Slide 99 · Prefix List – Resource Access Manager
![Slide 99](images/slide-0099.png)

**🎙️ Theo bài giảng**
- **Managed prefix list**: tập một hay nhiều CIDR, giúp cấu hình và duy trì security group rule và route table dễ hơn.
- Ví dụ: Account A có prefix list gồm CIDR 1, 2, 3 (mạng nội bộ công ty). Thay vì lặp các CIDR trong nhiều security group, tạo prefix list rồi security group tham chiếu nó.
- **Customer-managed**: bạn định nghĩa và quản lý CIDR, **chia sẻ được** cho account/organization khác qua RAM. Account nhận thì rule inbound có thể đơn giản như "SSH cổng 22 từ prefix list A". Sửa prefix list thì mọi security group và route table đang dùng nó được cập nhật cùng lúc, quản lý tập trung.
- **AWS-managed**: CIDR do AWS định nghĩa cho dịch vụ của họ; bạn **không** tạo, sửa, chia sẻ hay xóa được.

**➕ Bổ sung**
**Hiểu sâu hơn**: prefix list như "biến" chứa danh sách CIDR. Security group và route table tham chiếu prefix list thay vì lặp từng CIDR. Đổi prefix list thì mọi nơi dùng nó cập nhật. Mỗi entry tính vào giới hạn rule (theo max entries của prefix list), nên cần đặt max entries phù hợp.

**Ví dụ**
```bash
aws ec2 create-managed-prefix-list --prefix-list-name corp-cidrs --address-family IPv4 --max-entries 20 \
  --entries Cidr=10.1.0.0/16 Cidr=10.2.0.0/16
```
Security group rule: inbound TCP 22 từ prefix list `corp-cidrs`. Chia sẻ prefix list qua RAM cho account khác.

**Tình huống thi**: 80 security group ở 20 account cần cùng danh sách CIDR văn phòng và thay đổi thường xuyên. Đáp án: customer-managed prefix list chia sẻ qua RAM. Sai: sửa từng security group, hoặc tự viết script.

**Bẫy**: AWS-managed prefix list (ví dụ cho S3, CloudFront) chỉ dùng được, không sửa/chia sẻ được.

---

### Slide 100 · Resource Access Manager – Route 53 Outbound Resolver
![Slide 100](images/slide-0100.png)

**🎙️ Theo bài giảng**
- Dùng khi có hạ tầng hybrid, nhiều account và VPC, muốn mở rộng forwarding rule tới DNS nội bộ.
- Ở account chính tạo Route 53 **Resolver outbound endpoint** và **forwarding rule** (domain name → target IP, ví dụ `example.com` và `acme.example.com` → `172.16.0.10`).
- Quy trình: (1) **share** rule qua RAM, (2) account khác **accept**, (3) **associate** rule với VPC của mình. VPC nào có rule đó sẽ resolve được các domain đã khai báo. Resolver rule được quản lý tập trung.

**➕ Bổ sung**
**Hiểu sâu hơn**: nhiều VPC cần phân giải domain nội bộ ở on-prem. Thay vì tạo outbound endpoint và rule ở từng account, tạo một lần ở account mạng rồi **chia sẻ rule** qua RAM. Account khác **associate** rule với VPC của mình.

**Ví dụ**
```
Account Network: Resolver outbound endpoint + rule corp.example.com -> 172.16.0.10 (DNS on-prem)
RAM share rule -> Account App (accept) -> associate rule với VPC App
VPC App: query corp.example.com -> outbound endpoint -> DNS on-prem
```

**Tình huống thi**: 30 account/VPC cần phân giải domain on-prem với ít cấu hình lặp. Đáp án: chia sẻ Resolver forwarding rule qua RAM. Sai: tạo outbound endpoint ở mỗi VPC (đắt), sửa `/etc/resolv.conf` từng instance.

**Bẫy**: bước **associate** là bắt buộc; chia sẻ xong chưa tự áp lên VPC.

---

## Bài 18 – Summary of Identity & Federation

### Slide 101 · Summary of Identity & Federation
![Slide 101](images/slide-0101.png)

**🎙️ Theo bài giảng**
- Thầy thừa nhận đây là phần nặng nhưng phải nắm hết. Nếu cuối khóa chưa chắc thì nên quay lại đọc, sẽ dễ hiểu hơn.
- User và account quản lý trong AWS; tạo account bằng **Organizations**; đi sâu hơn thì dùng **Control Tower** để dựng multi-account an toàn, tuân thủ, dùng guardrail để ngăn hoặc gắn nhãn non-compliant.
- Federation: **SAML 2.0** (cách cũ); nếu không có SAML thì **custom identity broker** với `GetFederationToken`; **IAM Identity Center** để nối nhiều account trong organization và ứng dụng SAML.
- Web identity federation kiểu cũ thì không khuyên; dùng **Cognito** (có anonymous mode, MFA).
- **Directory Service**: Managed Microsoft AD (độc lập hoặc trust với on-prem; có MFA, seamless join, tích hợp RDS); AD Connector (proxy yêu cầu về on-prem); Simple AD (độc lập, rẻ, tương thích AD, không MFA, không tính năng nâng cao).
- **RAM** để chia sẻ tài nguyên, ví dụ VPC subnet.
- Quy tắc chọn đáp án: AWS thường nghiêng về cách hiện đại. SSO (Identity Center) được ưu tiên hơn federation SAML 2.0 thủ công; Cognito được ưu tiên hơn web identity federation trực tiếp. Đáp án sẽ trộn SAML federation, web identity, SSO, Cognito, nên phải nắm vững từng dịch vụ.

**➕ Bổ sung**
**Ôn nhanh**
- [ ] Explicit Deny luôn thắng; mặc định là từ chối.
- [ ] Assume role thì bỏ quyền gốc; resource-based policy thì giữ quyền gốc.
- [ ] Permission boundary, SCP, RCP chỉ **giới hạn**, không cấp quyền.
- [ ] SCP không áp dụng management account; áp dụng root user của member account; không ảnh hưởng service-linked role.
- [ ] RCP bảo vệ tài nguyên trước người ngoài; declarative policy áp cả management account.
- [ ] Bên thứ ba vào account → `AssumeRole` + External ID.
- [ ] SAML = đăng nhập, SCIM = đồng bộ, OAuth 2.0 = ủy quyền API, OIDC = đăng nhập web/CI.
- [ ] Web/mobile → Cognito. Server on-prem không key → IAM Roles Anywhere.
- [ ] AD: Managed AD (trust), AD Connector (proxy), Simple AD (rẻ).
- [ ] Nhiều account + SSO → IAM Identity Center. Dựng landing zone → Control Tower.
- [ ] Ngăn dữ liệu rời org → `aws:ResourceOrgID`; chặn người ngoài vào tài nguyên → RCP.
- [ ] Chia sẻ subnet/TGW/prefix list/Resolver rule → RAM.

**Tình huống thi tổng hợp**
1. Công ty 80 account, dùng Okta, cần SSO + tự đồng bộ user → Identity Center + SAML + SCIM.
2. CI/CD trên GitHub deploy vào AWS không dùng key → OIDC provider + role.
3. Chặn principal ngoài org vào bucket dù bucket policy mở → RCP.
4. Ép mọi account chỉ dùng 2 Region → SCP `aws:RequestedRegion`.
5. Server on-prem cần credential tạm, có PKI → IAM Roles Anywhere.
6. Dựng multi-account nhanh, có log tập trung → Control Tower.
7. Ứng dụng SharePoint trên EC2 + RDS SQL Server Windows auth → Managed Microsoft AD.

