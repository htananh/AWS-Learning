# Phần 12 – Deployment & Instance Management (Triển khai & Quản lý instance)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 618–663, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 139 – Elastic Beanstalk](#bài-139--elastic-beanstalk) (slide 618–624)
- [Bài 140 – CodeDeploy](#bài-140--codedeploy) (slide 625–629)
- [Bài 141 – ECS Native Blue/Green Deployments](#bài-141--ecs-native-bluegreen-deployments) (slide 630)
- [Bài 142 – CloudFormation](#bài-142--cloudformation) (slide 631–634, 636–642)
- [Bài 143 – CloudFormation Dynamic References](#bài-143--cloudformation-dynamic-references) (slide 643–644)
- [Bài 144 – CloudFormation Hooks and Compliance Validation](#bài-144--cloudformation-hooks-and-compliance-validation) (slide 635, 645–646)
- [Bài 145 – CDK - Overview](#bài-145--cdk---overview) (slide 647–652)
- [Bài 146 – CDK - Advanced](#bài-146--cdk---advanced) (slide 653–655)
- [Bài 147 – AWS Systems Manager - SSM](#bài-147--aws-systems-manager---ssm) (slide 656–662)
- [Bài 148 – AWS Cloud Map](#bài-148--aws-cloud-map) (slide 663)

---

## Bài 139 – Elastic Beanstalk

### Slide 618 · Deployment & Instance Management
![Slide 618](images/slide-0618.png)

**🎙️ Theo bài giảng**
Slide chuyển phần (không có lời giảng riêng): phần mới về triển khai ứng dụng và quản lý instance.

**➕ Bổ sung**
Phần này gồm hai nhóm: đưa phiên bản mới lên hệ thống (Beanstalk, CodeDeploy, CloudFormation, CDK) và quản lý server đang chạy (Systems Manager, Cloud Map).

---

### Slide 619 · AWS Elastic Beanstalk Overview
![Slide 619](images/slide-0619.png)

**🎙️ Theo bài giảng**
- Beanstalk thiên về kỳ thi Developer, nhưng với SA Pro cần nhớ: đây là nền tảng tốt để **re-platform** ứng dụng từ on-premises lên AWS.
- Là góc nhìn "hướng developer" khi deploy app, thực chất là lớp bọc quanh EC2, ASG, Elastic IP, ELB, RDS... gom vào một màn hình dễ hiểu.
- Vẫn kiểm soát được cấu hình từng thành phần; Beanstalk thêm sự linh hoạt trong cách deploy.
- Beanstalk miễn phí, chỉ trả tiền cho tài nguyên bên dưới.

**➕ Bổ sung**
**Mẹo thi:** Từ khóa "developer-centric", "không muốn tự dựng hạ tầng", "chuyển app từ on-premises lên AWS ít sửa code" → nghĩ tới Beanstalk.


**Hiểu sâu hơn:** Beanstalk giải quyết việc "developer chỉ muốn đẩy code lên, không muốn tự ghép EC2 + ASG + ELB + RDS". Bạn upload file ứng dụng (zip/WAR), Beanstalk tự tạo môi trường, cấu hình health check, scale và cập nhật OS/platform (managed platform updates). Mọi thứ vẫn là tài nguyên thật trong account của bạn, nên có thể vào EC2/ASG/ELB chỉnh thêm. Bên dưới, Beanstalk tạo ra các CloudFormation stack.

**Ví dụ:** Công ty có app Java chạy trên server vật lý. Không muốn viết lại, chỉ muốn "có ASG + ALB + RDS" nhanh: upload bản build lên Beanstalk, sau vài phút có URL chạy được. Cấu hình tùy biến nằm trong thư mục `.ebextensions/` (file `.config`) hoặc `.platform/` đi kèm source bundle.

**Tình huống thi:** Một công ty muốn chuyển web app từ on-premises lên AWS, đội dev ít kinh nghiệm hạ tầng, không muốn sửa nhiều code. Chọn gì? **Elastic Beanstalk** (re-platform). Sai: tự dựng EC2 + ASG + ALB bằng tay (nhiều việc vận hành), Lambda (phải refactor), ECS/EKS (phải container hóa và học thêm).

| Dịch vụ | Phù hợp khi |
|---|---|
| Beanstalk | Muốn PaaS, ít sửa code, vẫn giữ quyền chỉnh hạ tầng |
| App Runner | Container/source đơn giản, gần như không cấu hình hạ tầng |
| Lambda | Refactor sang serverless, code theo sự kiện |

---

### Slide 620 · Elastic Beanstalk (platforms)
![Slide 620](images/slide-0620.png)

**🎙️ Theo bài giảng**
- Hỗ trợ nhiều platform, cần nhớ một số: Go, Java SE, Java with Tomcat, .NET trên Windows Server (IIS), Node.js, PHP, Python, Ruby, Packer Builder.
- **Java with Tomcat** đặc biệt quan trọng: có app Tomcat on-premises muốn lên cloud thì đây là lựa chọn tốt.
- Runtime không có trong danh sách thì dùng Docker: single container, multicontainer hoặc preconfigured Docker. Đóng gói được vào Docker là đưa lên Beanstalk được.
- Vì vậy Beanstalk rất hợp để re-platform: chuyển runtime sang Beanstalk, app chạy như app AWS native mà gần như không đổi code.

**➕ Bổ sung**
**Ví dụ:** App Java chạy Tomcat tại data center: đưa file WAR lên nền tảng "Java with Tomcat".

**Mẹo thi:** "Re-platform", "Tomcat" → Elastic Beanstalk. Rehost không đổi gì thường là MGN; refactor thì serverless/container.


**Hiểu sâu hơn:** Mỗi platform là một "mẫu" gồm OS + runtime + web server do AWS bảo trì. Bạn chọn platform khớp với stack của app; Beanstalk lo cài đặt và vá. Khi stack của bạn không có sẵn (ví dụ ngôn ngữ lạ), bạn đóng gói thành Docker image và dùng nền tảng Docker. Với app chạy trên Tomcat, bạn không phải tự cài Tomcat và JVM trên từng instance.

**Ví dụ:** App .NET Framework chạy trên IIS on-premises: dùng platform ".NET on Windows Server with IIS". App Rust tự viết: build Docker image, dùng platform Docker (hoặc ECS-managed Docker).

**Tình huống thi:** Công ty có hàng chục ứng dụng Tomcat on-premises, muốn lên AWS nhanh, ít thay đổi code, không muốn quản lý OS. Đáp án: Beanstalk với platform Tomcat. Sai: Lambda (cần viết lại), MGN lift-and-shift (vẫn phải tự quản lý OS/Tomcat), EKS (quá nặng cho yêu cầu này).

**So sánh nhanh:**
- **Rehost** (MGN): chuyển nguyên server, không đổi gì.
- **Replatform** (Beanstalk): đổi nền tảng chạy, giữ code.
- **Refactor** (Lambda, microservices): viết lại theo kiến trúc cloud-native.

---

### Slide 621 · Elastic Beanstalk (managed service, 3 mô hình)
![Slide 621](images/slide-0621.png)

**🎙️ Theo bài giảng**
- Managed service: Beanstalk lo cấu hình instance và OS.
- Chiến lược deploy chỉnh được, nhưng do Beanstalk thực hiện (có nhiều kiểu rollout).
- Developer chỉ chịu trách nhiệm **code ứng dụng**.
- Ba mô hình kiến trúc:
  - Single instance: tốt cho dev.
  - Load balancer + ASG: production hoặc pre-production cho web app.
  - Chỉ ASG: app không phải web chạy production, thường gọi là worker environment.

**➕ Bổ sung**

**Hiểu sâu hơn:** "Managed" ở đây nghĩa là bạn chia trách nhiệm: AWS lo OS, platform, patch, health monitoring; bạn lo code và cấu hình ứng dụng. Beanstalk cũng cho chọn chính sách deploy, mỗi chính sách đánh đổi giữa tốc độ, chi phí và rủi ro:

| Policy | Cách làm | Đặc điểm |
|---|---|---|
| All at once | Cập nhật tất cả instance cùng lúc | Nhanh nhất, có downtime, rollback phải deploy lại |
| Rolling | Từng nhóm instance | Không tạo instance mới, giảm công suất tạm thời |
| Rolling with additional batch | Thêm một batch mới trước | Giữ đủ công suất, tốn thêm chút tiền |
| Immutable | Tạo ASG mới tạm thời, cùng số instance | An toàn nhất trong các kiểu "tại chỗ", rollback nhanh, tốn gấp đôi tạm thời |
| Traffic splitting | Canary theo % traffic | Thử bản mới với một phần người dùng |

**Tình huống thi:** Cần deploy với rủi ro thấp nhất, giữ nguyên instance hiện tại và rollback nhanh, không muốn dùng hai environment riêng. Đáp án: **Immutable** (hoặc traffic splitting nếu cần canary). Sai: All at once (có downtime), Rolling (instance cũ bị sửa, rollback chậm).

---

### Slide 622 · Beanstalk Environments
![Slide 622](images/slide-0622.png)

**🎙️ Theo bài giảng**
- **Single instance:** một AZ, một EC2, gắn **Elastic IP**. Khi EC2 bị thay (update), EIP chuyển sang instance mới nên client thấy việc nâng cấp liền mạch. Có thể thêm RDS qua Beanstalk, cũng chỉ một AZ. Hợp dev vì dựng nhanh, rẻ.
- **High availability với load balancer (ví dụ ALB):** Multi-AZ (slide vẽ 2 AZ, có thể 3), ASG co giãn theo tải, RDS nên dùng **Multi-AZ** (master + standby) vì là production.
- **Worker tier:** có **SQS queue** do Beanstalk quản lý; ASG gồm các EC2 đọc message từ queue và scale theo tải của queue.
- Ba kiểu này phải nhớ khi đi thi.

**➕ Bổ sung**
**Mẹo thi:** Dev dùng Single Instance cho tiết kiệm. Production cần HA thì LB + ASG + RDS Multi-AZ.


**Hiểu sâu hơn:** Ba môi trường là ba mức đánh đổi giữa chi phí và độ sẵn sàng. Single instance dùng Elastic IP nên địa chỉ không đổi nhưng chỉ có một AZ: instance hỏng là gián đoạn. Môi trường load-balanced có ELB + ASG trải nhiều AZ, tự thay instance lỗi. Worker tier đọc SQS, không có người dùng gọi trực tiếp.

**Lưu ý RDS trong Beanstalk:** Nếu tạo RDS **bên trong** environment thì vòng đời DB gắn với environment, xóa environment là mất DB. Production nên tạo RDS **bên ngoài** Beanstalk rồi truyền connection string qua biến môi trường, để thay hoặc blue/green environment mà không đụng DB.

**Tình huống thi:** Team muốn blue/green cho app Beanstalk có database. Làm sao DB không mất khi xóa environment cũ? Đáp án: tách RDS ra ngoài environment (hoặc snapshot rồi restore khi tạo environment mới). Sai: để DB trong environment rồi swap URL (DB mới trống hoặc bị xóa theo).

| Nhu cầu | Mô hình |
|---|---|
| Dev/test, rẻ | Single instance |
| Web production HA | ALB + ASG (nhiều AZ) |
| Tác vụ nền | Worker (SQS + ASG) |

---

### Slide 623 · Web Server vs Worker Environment
![Slide 623](images/slide-0623.png)

**🎙️ Theo bài giảng**
- Tác vụ chạy lâu ngốn CPU và thread của web server nên đẩy sang **worker environment** riêng, tách app thành hai tầng (decoupling, rất phổ biến).
- Nghe "decoupling" thì nhớ tới **SQS**.
- Ví dụ tác vụ lâu: xử lý video (chèn chữ lên video), tạo file zip, filter ảnh phức tạp.
- Worker environment định nghĩa được tác vụ định kỳ bằng file **`cron.yaml`**, chạy cron job ngay trong worker.
- Kiến trúc điển hình: web tier (ALB + ASG, kiểu production) + worker tier (SQS + EC2 do ASG quản lý). Web tier bỏ việc dài vào SQS, ASG của worker tự xử lý. Cả hai tầng đều do Beanstalk quản lý.

**➕ Bổ sung**
**Ví dụ:** Người dùng upload video, web tier trả "đã nhận" ngay và gửi message vào SQS; worker encode dần.


**Hiểu sâu hơn:** Web server có số thread/worker giới hạn. Nếu một request mất 5 phút (render video), nó chiếm thread đó và các request khác phải chờ. Tách việc nặng sang worker qua queue: web tier trả lời ngay, worker xử lý ở tốc độ riêng, hai tầng scale độc lập. Trong worker environment, một daemon (`sqsd`) đọc message từ SQS rồi gửi **HTTP POST** tới ứng dụng của bạn trên chính instance đó; app trả HTTP 200 thì message bị xóa khỏi queue. Nếu app lỗi, message quay lại queue sau visibility timeout, và có thể đẩy sang dead-letter queue.

**Ví dụ `cron.yaml` (đặt ở thư mục gốc source bundle):**
```yaml
version: 1
cron:
  - name: "nightly-report"
    url: "/tasks/report"
    schedule: "0 2 * * *"
```
Beanstalk gọi POST `/tasks/report` mỗi 2 giờ sáng (UTC).

**Tình huống thi:** Web app cho user upload ảnh, mỗi ảnh xử lý 3 phút, tải tăng đột biến làm web chậm. Cách tách ít thay đổi nhất? Thêm worker environment (SQS) trong Beanstalk, scale theo độ dài queue. Sai: tăng kích thước instance web (tốn kém, không tách tải), Lambda (giới hạn 15 phút OK nhưng phải refactor).

---

### Slide 624 · Elastic Beanstalk Deployment – Blue / Green
![Slide 624](images/slide-0624.png)

**🎙️ Theo bài giảng**
- Blue/green **không phải tính năng trực tiếp** của Beanstalk, nhưng cho zero downtime và dễ release.
- Cách làm: tạo environment mới (stage, "green"), deploy v2 vào đó, kiểm tra green chạy đúng. Có sự cố thì rollback bằng cách xóa nó.
- Chuyển traffic có hai cách:
  - **Route 53 weighted routing** để dồn một ít traffic sang green (ví dụ 90% blue, 10% green), tăng dần theo thời gian đến khi toàn bộ sang v2.
  - **Swap URLs** của Beanstalk (đổi DNS): chuyển hết traffic một lần.
- Chốt: Beanstalk là lựa chọn tốt để migrate app on-premises lên cloud (re-platform) và để quản lý cả web server lẫn worker tier.

**➕ Bổ sung**
| Cách chuyển traffic | Đặc điểm |
|---|---|
| Route 53 weighted | Từ từ, kiểu canary |
| Swap URLs | Chuyển hết một lần |

**Mẹo thi:** DNS có cache nên việc chuyển traffic không tức thì tuyệt đối.


**Hiểu sâu hơn:** Các policy như immutable vẫn nằm trong cùng một environment. Blue/green của Beanstalk thì dùng **hai environment riêng**: blue (đang chạy) và green (bản mới, cấu hình y hệt). Bạn thử green bằng URL riêng của nó. Vì có thể tạo green ở mọi cấu hình, đây cũng là cách an toàn để nâng platform lớn hay đổi cấu hình lớn.

**Các bước:**
1. Clone environment blue thành green (`Clone environment`).
2. Deploy v2 vào green, test.
3. Chuyển traffic: **Swap environment URLs** (đổi CNAME) hoặc Route 53 weighted.
4. Giữ blue thêm một thời gian để rollback, rồi xóa.

**Tình huống thi:** Công ty cần release lớn, có thể rollback trong vài giây và test trên môi trường giống production trước. Đáp án: blue/green qua Beanstalk swap URLs. Sai: All-at-once (không rollback nhanh), Rolling (không test trước trên môi trường tách riêng).

**Bẫy:**
- Database nên nằm ngoài environment, nếu không blue và green có DB khác nhau.
- Swap URL đổi DNS nên client có cache vẫn có thể gọi bản cũ trong một lúc (nhớ TTL).

---

## Bài 140 – CodeDeploy

### Slide 625 · AWS CodeDeploy
![Slide 625](images/slide-0625.png)

**🎙️ Theo bài giảng**
- CodeDeploy sâu hơn ở kỳ thi DevOps Pro, nhưng SA Pro cần biết cách nó deploy lên **EC2, ASG, ECS và Lambda**.
- Bài toán: nhiều EC2 đang chạy v1, muốn lên v2. Các instance này **không** do Beanstalk quản lý, mà chạy **CodeDeploy agent** để giúp chuyển phiên bản.
- Có nhiều cách deploy khác: Ansible, Terraform, Chef, Puppet, kể cả Beanstalk. CodeDeploy là dịch vụ managed của AWS, có tích hợp sẵn với ASG, ECS và Lambda.

**➕ Bổ sung**
**Mẹo thi:** Deploy code lên fleet EC2 có sẵn, có hook kiểm tra và rollback → CodeDeploy.


**Hiểu sâu hơn:** CodeDeploy chỉ lo phần "đưa bản build lên đích và chạy các bước kiểm tra". Nó không build code (đó là CodeBuild) và không điều phối cả quy trình (đó là CodePipeline). Với EC2/on-premises, bạn cài **CodeDeploy agent**; agent hỏi CodeDeploy có deployment nào chờ, tải artifact từ S3 hoặc GitHub, rồi chạy theo `appspec.yml`. Với Lambda và ECS không cần agent.

**Ví dụ luồng CI/CD:**
```
Git push -> CodePipeline -> CodeBuild (build + test) -> S3 artifact -> CodeDeploy -> EC2/ASG
```

| Compute platform | Cần agent | Kiểu deploy |
|---|---|---|
| EC2 / on-premises | Có | In-place, blue/green (EC2 qua ASG/tag) |
| Lambda | Không | Traffic shifting qua alias |
| ECS | Không | Blue/green |

**Tình huống thi:** Hàng trăm EC2 on-premises và EC2 cùng cần deploy một bản app, không dùng Beanstalk. Đáp án: CodeDeploy (hỗ trợ cả on-premises qua agent). Sai: Beanstalk (chỉ quản lý environment của nó), CloudFormation (quản lý hạ tầng, không phải deploy code theo từng đợt).

---

### Slide 626 · CodeDeploy to EC2
![Slide 626](images/slide-0626.png)

**🎙️ Theo bài giảng**
- Mô tả cách deploy bằng file **`appspec.yml`** (thầy gọi appspec.yaml) cộng **deployment strategy** (nhanh/chậm: all at once hay từng đợt).
- Thực hiện **in-place update**: không tạo EC2 mới mà thay phiên bản trên chính instance.
- Có thể định nghĩa **hook** để kiểm tra sau mỗi pha deploy.
- Ví dụ **half at a time** với 4 instance v1: gỡ 2 cái ra, 2 cái còn lại phục vụ (nên tải lên chúng cao hơn), nâng 2 cái kia lên v2. Rồi làm nửa còn lại. CodeDeploy tự làm các bước này.
- CodeDeploy có nhiều strategy cho EC2, chỉ cần nhớ ví dụ này để hiểu quy trình. In-place nghĩa là trên cùng instance, v1 bị gỡ và v2 xuất hiện ngay sau.

**➕ Bổ sung**
```yaml
# appspec.yml (rút gọn)
version: 0.0
os: linux
files:
  - source: /
    destination: /var/www/app
hooks:
  ApplicationStop:
    - location: scripts/stop.sh
  ValidateService:
    - location: scripts/health_check.sh
```


**Hiểu sâu hơn:** CodeDeploy chạy các **lifecycle event** theo thứ tự, và bạn gắn script vào từng bước qua `hooks` trong `appspec.yml`. Với in-place, các bước chính: `ApplicationStop` -> `DownloadBundle` -> `BeforeInstall` -> `Install` -> `AfterInstall` -> `ApplicationStart` -> `ValidateService`. Nếu một script trả mã lỗi (khác 0) hoặc quá timeout, deployment thất bại và có thể rollback tự động (deploy lại bản trước).

**Deployment configuration thường gặp (EC2/on-premises):**

| Config | Ý nghĩa |
|---|---|
| `CodeDeployDefault.AllAtOnce` | Tất cả cùng lúc, nhanh nhưng rủi ro |
| `CodeDeployDefault.HalfAtATime` | Tối đa 50% instance cùng lúc |
| `CodeDeployDefault.OneAtATime` | Từng instance, chậm nhưng an toàn nhất |

**Tình huống thi:** Cần deploy lên fleet EC2, luôn giữ ít nhất một phần instance phục vụ, và có bước kiểm tra health sau khi cài. Đáp án: CodeDeploy in-place với `HalfAtATime`/`OneAtATime` + hook `ValidateService`. Sai: dùng `AllAtOnce` (mất phục vụ nếu bản mới lỗi).

**Bẫy:** In-place không đổi instance nên "môi trường sạch" không được bảo đảm. Nếu đề yêu cầu instance mới hoàn toàn, chọn blue/green.

---

### Slide 627 · CodeDeploy to ASG
![Slide 627](images/slide-0627.png)

**🎙️ Theo bài giảng**
- Hai kiểu update ASG:
  - **In-place:** cập nhật EC2 hiện có trong ASG, giống slide trước. Instance mới do ASG scale-out tạo ra trong lúc deploy cũng được CodeDeploy tự deploy.
  - **Blue/green:** tạo **ASG mới** (copy settings), instance chuyển/được tạo ở ASG mới, chọn giữ instance cũ bao lâu. **Bắt buộc dùng ELB.**
- Diễn biến blue/green trên slide: ALB đang phục vụ ASG dùng Launch Template v1; khi bắt đầu deploy v2, instance mới (Launch Template v2) được tạo, CodeDeploy cài app v2 lên đó, ALB phục vụ cả v1 và v2 một lúc; nếu ổn thì CodeDeploy gỡ instance cũ.
- Điểm cần nhớ: blue/green tạo instance **mới và sạch**, chỉ cần dựng v2 lên đó, có thể dễ hơn việc tắt v1 rồi dựng v2 trên cùng instance. Tùy yêu cầu mà chọn.

**➕ Bổ sung**
| | In-place | Blue/green |
|---|---|---|
| Instance | Dùng lại | Mới, sạch |
| Rollback | Deploy lại bản cũ | Chuyển traffic về ASG cũ |
| Cần ELB | Không bắt buộc | Có |


**Hiểu sâu hơn:** Với ASG, vấn đề là instance mới do ASG sinh ra khi scale-out có thể mang code cũ (từ AMI/launch template). CodeDeploy gắn với ASG nên instance mới tạo ra cũng được tự deploy bản mới nhất ("lifecycle hook" của ASG). Với blue/green, CodeDeploy tạo ASG mới (copy từ ASG cũ), cài app lên, đăng ký vào ELB, rồi gỡ ASG cũ ra khỏi ELB và (tùy chọn) xóa sau X phút.

**Ví dụ:** Bạn dùng AMI "golden" mới cho mỗi release. Blue/green: ASG mới từ AMI mới, test qua ELB, chuyển traffic, giữ ASG cũ 1 giờ để rollback.

**Tình huống thi:** Cần deploy bản mới lên ASG sau ALB, ưu tiên rollback nhanh nhất và instance mới sạch (không dính cấu hình cũ). Đáp án: CodeDeploy **blue/green** với ASG mới. Sai: in-place (rollback phải deploy lại), Rolling update của CloudFormation (thay instance từng đợt, rollback chậm hơn).

**Bẫy:** Blue/green trong CodeDeploy cho EC2/ASG cần Elastic Load Balancer để chuyển traffic. Trong thời gian chạy blue/green bạn trả tiền cho cả hai bộ instance.

---

### Slide 628 · CodeDeploy to AWS Lambda
![Slide 628](images/slide-0628.png)

**🎙️ Theo bài giảng**
- CodeDeploy deploy được Lambda, dùng tính năng **traffic shifting của alias**.
- Có thể khai báo Lambda **pre-traffic hook** và **post-traffic hook** để kiểm tra deploy (trước khi bắt đầu chuyển traffic và sau khi chuyển xong).
- Rollback tự động và dễ dàng nhờ **CloudWatch Alarm**.
- Nếu dùng **SAM** để deploy Lambda version mới thì SAM dùng CodeDeploy sẵn (cần nhớ).
- Diễn biến: alias đang trỏ v1. CI/CD kích hoạt CodeDeploy; CodeDeploy tạo v2, lúc này alias dành 0% cho v2. Chạy Lambda pre-traffic hook để test v2. Qua test thì alias bắt đầu chuyển traffic v1 → v2. Nếu CloudWatch Alarm (theo dõi metric Lambda hoặc khác) kêu thì tự rollback về chỉ v1. Chuyển xong thì chạy post-traffic hook (tùy chọn) để test tiếp. Mọi thứ ổn thì v1 được bỏ, alias chỉ còn phục vụ v2.

**➕ Bổ sung**
Các kiểu chuyển traffic: Canary, Linear, All-at-once. SAM bật bằng `AutoPublishAlias` và `DeploymentPreference`.

**Mẹo thi:** "Deploy Lambda từ từ, tự rollback khi lỗi" → CodeDeploy + alias + CloudWatch Alarm.


**Hiểu sâu hơn:** Lambda **alias** có thể trỏ tới hai version cùng lúc theo trọng số. CodeDeploy điều khiển trọng số đó theo thời gian, nên bạn có canary hoặc linear mà không tự viết code. Pre-traffic hook chạy khi v2 chưa nhận traffic (ví dụ gọi thử v2 xem có trả lỗi không). Post-traffic hook chạy sau khi đã chuyển 100%. Hook là Lambda function và phải báo kết quả về CodeDeploy; báo lỗi thì deployment thất bại và rollback.

**Các preset traffic shifting:**

| Kiểu | Ví dụ preset |
|---|---|
| Canary | `Canary10Percent5Minutes`: 10% trước, sau 5 phút chuyển 90% còn lại |
| Linear | `Linear10PercentEvery1Minute`: thêm 10% mỗi phút |
| All-at-once | `AllAtOnce`: chuyển hết ngay |

**SAM:**
```yaml
MyFunction:
  Type: AWS::Serverless::Function
  Properties:
    AutoPublishAlias: live
    DeploymentPreference:
      Type: Canary10Percent5Minutes
      Alarms:
        - !Ref ErrorsAlarm
      Hooks:
        PreTraffic: !Ref PreTrafficFn
```

**Tình huống thi:** Release Lambda cho phép 10% người dùng thử bản mới 10 phút, tự quay lại bản cũ nếu lỗi tăng. Đáp án: SAM `DeploymentPreference` (CodeDeploy canary) + CloudWatch Alarm. Sai: đổi alias thủ công bằng CLI (không tự rollback).

---

### Slide 629 · CodeDeploy to ECS
![Slide 629](images/slide-0629.png)

**🎙️ Theo bài giảng**
- Làm **blue/green cho ECS và Fargate**.
- Đặt deployment controller của ECS service là **CodeDeploy** (`CODE_DEPLOY`).
- **Task set** mới nhận traffic; task set cũ giữ thêm X phút để rollback tức thì.
- Cách chuyển traffic: all at once, linear hoặc canary. Canary ví dụ: 10% traffic sang bản mới trong 5 phút rồi chuyển hết (`ECSCanary10Percent5Minutes`).
- Tự rollback khi CloudWatch Alarm kêu (ví dụ quá nhiều lỗi, slide ghi 5XX > 5%).
- Hiện ECS cũng tự có blue/green riêng, còn đây là cách qua CodeDeploy.
- Sơ đồ: ALB, ECS service với task definition 1, CodeDeploy deploy task definition 2 và chuyển traffic dần theo cài đặt phần trăm và kiểu strategy; cuối cùng task definition 1 biến mất, chỉ còn task definition 2.

**➕ Bổ sung**

**Hiểu sâu hơn:** ECS service được gắn với **hai target group** của ALB (blue và green). ECS service dùng deployment controller `CODE_DEPLOY` nên CodeDeploy quản lý việc tạo **task set** mới (green), kiểm tra, rồi đổi listener của ALB từ target group blue sang green. Có thể dùng **test listener** (cổng riêng) để test green trước khi chuyển traffic production. Task set blue được giữ thêm một khoảng (termination wait time) để rollback tức thì.

**Ví dụ luồng:**
```
Prod listener :443 -> TG-blue (task def v1)
Test listener :8443 -> TG-green (task def v2)   # test trước
Sau khi OK: Prod listener :443 -> TG-green
```

**Tình huống thi:** Service Fargate sau ALB cần canary 10% rồi 100%, có rollback tự động khi alarm 5XX kêu. Đáp án: ECS blue/green qua CodeDeploy, config `ECSCanary10Percent5Minutes` + CloudWatch Alarm. Sai: ECS rolling update mặc định (không có canary theo % traffic, rollback chậm).

**Bẫy:** Muốn blue/green qua CodeDeploy thì ECS service phải dùng ALB hoặc NLB và deployment controller `CODE_DEPLOY`.

---

## Bài 141 – ECS Native Blue/Green Deployments

### Slide 630 · Amazon ECS – Built-in Blue/Green Deployments
![Slide 630](images/slide-0630.png)

**🎙️ Theo bài giảng**
- Mục tiêu: release phiên bản mới an toàn, test được, rollback trong vài giây.
- Tính năng **có sẵn trong ECS**: blue/green, linear, canary. **Không dùng/không cần CodeDeploy.**
- Task green nhận một tỷ lệ **test traffic** (đặt được phần trăm). Sau đó traffic production được chuyển dần từ blue sang green, đến khi blue 0% và green 100%.
- **Bake time:** blue vẫn chạy một thời gian, nên nếu green lỗi thì rollback tức thì.
- **Lifecycle hook:** chạy test bằng Lambda ở từng giai đoạn mỗi khi task mới được deploy. Cho Lambda **fail** là cách rollback.
- Cũng có thể đặt **CloudWatch Alarm** theo dõi metric; alarm kêu thì tập task blue nhận lại toàn bộ traffic của ALB.

**➕ Bổ sung**
| | Qua CodeDeploy | Native |
|---|---|---|
| Cần CodeDeploy | Có | Không |
| Cấu hình | `deploymentController = CODE_DEPLOY`, appspec | Trong ECS service |

**Mẹo thi:** Đề muốn "ít thành phần nhất" cho blue/green ECS thì ưu tiên native. Đề nhắc CodeDeploy/appspec là kiểu cũ. Slide còn nhắc circuit breaker như một nguồn rollback.


**Hiểu sâu hơn:** Trước đây blue/green cho ECS bắt buộc phải có CodeDeploy, nghĩa là thêm một dịch vụ, một appspec, một application và deployment group. Bản native đưa tất cả vào cấu hình của ECS service: bạn chọn chiến lược (rolling, blue/green, linear, canary), ECS tạo task set green cạnh blue, chuyển traffic qua ALB listener rule. Các khái niệm quan trọng:
- **Bake time:** thời gian giữ blue chạy sau khi đã chuyển traffic, để rollback ngay nếu green lỗi.
- **Lifecycle hooks:** Lambda chạy ở từng giai đoạn (ví dụ sau khi green khởi động, trước khi chuyển traffic) để chạy test; trả về fail thì rollback.
- **Alarms:** CloudWatch Alarm kêu thì tự rollback.

**Ví dụ lifecycle hook (ý tưởng):** Lambda gọi endpoint `/health` và `/smoke-test` của green qua test listener; bất kỳ lỗi nào thì trả `FAILED`, ECS dừng và giữ blue.

**Tình huống thi:** Team muốn blue/green cho ECS, có smoke test tự động, rollback trong vài giây, và không muốn quản lý CodeDeploy. Đáp án: ECS built-in blue/green + lifecycle hook Lambda + bake time. Sai: CodeDeploy (thêm thành phần không cần thiết), rolling update (không có môi trường green để test riêng).

---

## Bài 142 – CloudFormation

### Slide 631 · AWS CloudFormation
![Slide 631](images/slide-0631.png)

**🎙️ Theo bài giảng**
- Không cần biết CloudFormation quá sâu, nhưng phải hiểu cách hoạt động và vài tính năng đặc thù.
- Là **Infrastructure as Code (IaC)** trên AWS: viết hạ tầng thành code thì mang sang nhiều account và region, dùng lại và dựng lại nhanh ở bất kỳ đâu.
- Là nền (backbone) của **Elastic Beanstalk**, **Service Catalog** và **SAM**: một công cụ mức thấp mà các dịch vụ khác dựa vào.
- Là dịch vụ phải biết với developer, sysops, devops. Với SA Pro cần nắm một số điểm riêng, ở các slide sau.

**➕ Bổ sung**

**Hiểu sâu hơn:** Bạn mô tả trạng thái mong muốn trong **template** (YAML/JSON); CloudFormation tạo ra một **stack** gồm các resource đó, và tự tính thứ tự phụ thuộc (ví dụ tạo VPC trước subnet). Khi sửa template rồi update stack, nó chỉ thay đổi phần khác biệt. Lợi ích: lặp lại được, review được trong Git, dựng cùng một môi trường ở nhiều account/region.

**Ví dụ tối thiểu:**
```yaml
Parameters:
  Env: { Type: String, Default: dev }
Resources:
  Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Sub "logs-${Env}-${AWS::AccountId}"
Outputs:
  BucketArn: { Value: !GetAtt Bucket.Arn }
```

**Tình huống thi:** Công ty cần tạo cùng một hạ tầng cho ba môi trường dev/test/prod, nhất quán và có kiểm soát phiên bản. Đáp án: một template CloudFormation có Parameters (hoặc StackSets nếu nhiều account). Sai: làm tay trên Console (không lặp lại được), script AWS CLI tự viết (không có quản lý trạng thái và rollback).

---

### Slide 632 · Retaining Data on Deletes
![Slide 632](images/slide-0632.png)

**🎙️ Theo bài giảng**
- Mặc định xóa stack là xóa hết resource. Muốn giữ dữ liệu thì đặt **DeletionPolicy** trên từng resource.
- `Retain`: giữ/sao lưu resource khi stack bị xóa. Dùng được cho mọi resource hoặc nested stack.
- `Snapshot`: được phép xóa resource nhưng chụp snapshot trước. Chỉ cho resource snapshot được: EBS volume, ElastiCache cluster (Redis), ElastiCache replication group, RDS DBInstance, RDS DBCluster, Redshift cluster.
- `Delete` là mặc định cho đa số resource: xóa hết khi xóa stack.
- Ngoại lệ: `AWS::RDS::DBCluster` mặc định là **Snapshot**.
- Muốn xóa S3 bucket qua CloudFormation thì bucket phải **rỗng** trước, nếu không sẽ lỗi.
- Để thi: nhớ có thể đặt deletion policy để kiểm soát việc resource bị xóa hay không.

**➕ Bổ sung**
```yaml
Resources:
  MyDB:
    Type: AWS::RDS::DBInstance
    DeletionPolicy: Snapshot
```

**Mẹo thi:** "Xóa stack nhưng phải giữ dữ liệu / có bản sao lưu" → `Retain` hoặc `Snapshot`. Bucket không rỗng: dùng custom resource để làm rỗng trước.


**Hiểu sâu hơn:** DeletionPolicy là thuộc tính nằm ở **cấp resource** (ngang với `Type`, không nằm trong `Properties`), quyết định điều gì xảy ra với resource thật khi nó bị xóa khỏi stack hoặc khi xóa stack. `Retain` giữ nguyên resource (bạn tiếp tục trả tiền và phải tự dọn). `Snapshot` tạo bản sao lưu rồi mới xóa (snapshot vẫn tồn tại và tính tiền).

**Ví dụ:**
```yaml
Resources:
  Logs:
    Type: AWS::S3::Bucket
    DeletionPolicy: Retain
  Vol:
    Type: AWS::EC2::Volume
    DeletionPolicy: Snapshot
    Properties: { Size: 100, AvailabilityZone: ap-northeast-1a }
```

**Tình huống thi:** Xóa stack nhưng phải giữ lại database production để có thể khôi phục. Đáp án: `DeletionPolicy: Snapshot` (hoặc `Retain`) trên RDS. Sai: bật termination protection (chỉ chặn việc xóa cả stack, không cho phép "xóa stack nhưng giữ data"), hay bật backup tự động của RDS (bị xóa theo instance trừ khi chọn giữ).

| Thuộc tính | Tác dụng |
|---|---|
| `DeletionPolicy` | Resource bị xóa khỏi stack thì làm gì |
| `UpdateReplacePolicy` | Resource bị **thay thế** khi update thì giữ bản cũ hay không |
| Termination protection | Chặn xóa cả stack |

---

### Slide 633 · CloudFormation – Rollbacks
![Slide 633](images/slide-0633.png)

**🎙️ Theo bài giảng**
Nguyên tắc: deploy lỗi không được để lại stack dang dở.
- **Create thất bại:** xóa hết resource đã tạo. Có tùy chọn **tắt rollback** để debug.
- **Update thất bại** (stack đang chạy tốt): quay về trạng thái tốt gần nhất, lỗi hiện ở stack events.
- **Rollback trigger:** gắn CloudWatch Alarm vào update; alarm kêu thì tự rollback về trạng thái tốt cuối.
- **Nested stack:** rollback cùng một khối với root (parent) stack.
- **Rollback cũng lỗi:** CloudFormation không khôi phục được trạng thái cũ thì phải sửa resource bằng tay, rồi gọi API **ContinueUpdateRollback** để rollback tiếp.
- Cần biết khi nào rollback xảy ra và rằng lúc tạo stack có thể tắt rollback hẳn.

**➕ Bổ sung**
**Mẹo thi:** Stack kẹt ở `UPDATE_ROLLBACK_FAILED` → sửa nguyên nhân thủ công rồi `ContinueUpdateRollback`.


**Hiểu sâu hơn:** CloudFormation xem mỗi create/update là một giao dịch: nếu một resource lỗi thì hoàn tác để stack không ở trạng thái nửa vời. Trạng thái cần nhớ: `CREATE_FAILED` + `ROLLBACK_COMPLETE` (stack tạo lỗi, phải xóa rồi tạo lại, không update được), `UPDATE_ROLLBACK_COMPLETE` (update lỗi, đã quay về bản cũ), `UPDATE_ROLLBACK_FAILED` (không quay về được, ví dụ vì ai đó xóa tay một resource).

**Ví dụ rollback trigger (CLI):**
```bash
aws cloudformation update-stack --stack-name app   --template-body file://t.yaml   --rollback-configuration 'RollbackTriggers=[{Arn=arn:aws:cloudwatch:...:alarm:HighErrors,Type=AWS::CloudWatch::Alarm}],MonitoringTimeInMinutes=10'
```
CloudFormation theo dõi alarm trong thời gian update và 10 phút sau đó; alarm kêu thì rollback.

**Tình huống thi:** Stack kẹt `UPDATE_ROLLBACK_FAILED` vì một security group bị xóa tay. Bước đúng: sửa nguyên nhân (tạo lại resource hoặc bỏ qua resource đó) rồi `ContinueUpdateRollback` (có thể chọn skip resource lỗi). Sai: xóa stack ngay (mất dữ liệu), hay chạy lại `update-stack` (không cho phép ở trạng thái này).

**Mẹo:** Dùng `--disable-rollback` khi tạo stack để giữ lại resource đã tạo và đọc log debug.

---

### Slide 634 · CloudFormation Custom Resources (Lambda)
![Slide 634](images/slide-0634.png)

**🎙️ Theo bài giảng**
- Custom resource xử lý các trường hợp: dịch vụ AWS mới chưa được CloudFormation hỗ trợ; resource on-premises; làm rỗng S3 bucket trước khi xóa; lấy AMI ID trước khi dùng trong template; và "bất cứ thứ gì".
- Được hỗ trợ bởi một **Lambda function** do bạn viết. Mỗi khi stack create, update hoặc delete, Lambda được gọi, biết CloudFormation vừa làm gì, rồi tự gọi API tương ứng để quản lý resource (tạo mới, quản lý on-premises, dọn bucket...).
- Khi cần dùng CloudFormation vượt ra ngoài khả năng có sẵn thì dùng custom resource.

**➕ Bổ sung**
**Mẹo thi:** Lambda phải gửi kết quả (SUCCESS/FAILED) về CloudFormation, nếu không stack treo đến khi hết thời gian chờ.


**Hiểu sâu hơn:** Với custom resource, CloudFormation gửi một request (RequestType: `Create`, `Update` hoặc `Delete`) tới Lambda (hoặc SNS topic). Lambda làm việc cần làm, rồi **gọi HTTP PUT** tới `ResponseURL` (pre-signed URL ở S3) với `Status: SUCCESS|FAILED`. CloudFormation chờ phản hồi đó mới đi tiếp. Dữ liệu trả về (Data) có thể đọc bằng `!GetAtt`.

**Ví dụ khai báo:**
```yaml
EmptyBucket:
  Type: Custom::EmptyBucket
  Properties:
    ServiceToken: !GetAtt EmptyFn.Arn
    BucketName: !Ref Bucket
```
Khi stack bị xóa, request `Delete` đến Lambda, Lambda xóa hết object rồi báo SUCCESS, nhờ đó bucket được xóa.

**Tình huống thi:** Cần làm rỗng S3 bucket tự động khi xóa stack, hoặc gọi API của dịch vụ chưa có resource type trong CloudFormation. Đáp án: custom resource (Lambda-backed). Sai: `DeletionPolicy: Delete` (không xóa được bucket có object), CloudFormation Hooks (kiểm tra, không thực hiện hành động dọn dẹp).

**Bẫy:** Lambda lỗi mà không gửi response thì stack chờ rất lâu (mặc định 1 giờ) trước khi timeout. Luôn bọc try/catch và gửi `FAILED`.

---

### Slide 636 · CloudFormation – ChangeSets
![Slide 636](images/slide-0636.png)

**🎙️ Theo bài giảng**
- Trước khi update stack nên biết thay đổi nào sẽ xảy ra để tự tin hơn.
- Change set **không** cho biết update thành công hay thất bại, chỉ cho biết điều sẽ xảy ra.
- Quy trình: có stack gốc, tạo change set bằng cách áp template mới, xem lại thay đổi, rồi execute. Có thể tạo thêm change set khác để so và chọn cái phù hợp.
- Với nested stack, thấy thay đổi của tất cả stack con.

**➕ Bổ sung**
Change set cũng cảnh báo resource nào bị **replace** (xóa tạo lại), quan trọng với database.


**Hiểu sâu hơn:** Update stack mà không xem trước giống chạy `git push --force` không diff. Change set cho biết từng resource sẽ bị `Add`, `Modify` hay `Remove`, và với `Modify` thì `Replacement` là `True`, `False` hoặc `Conditional`. Replacement nghĩa là resource cũ bị xóa và tạo cái mới (đổi physical ID), nên với RDS hoặc EBS có thể mất dữ liệu.

**Quy trình CLI:**
```bash
aws cloudformation create-change-set --stack-name app   --change-set-name cs1 --template-body file://t.yaml
aws cloudformation describe-change-set --stack-name app --change-set-name cs1
aws cloudformation execute-change-set --stack-name app --change-set-name cs1
```

**Tình huống thi:** Cần biết trước đổi thuộc tính này có làm RDS bị tạo lại hay không, trước khi áp lên production. Đáp án: tạo change set và xem cột `Replacement`. Sai: drift detection (so với thực tế hiện tại, không dự đoán update), chạy thử ở dev (không chắc giống prod).

| | Change set | Drift detection |
|---|---|---|
| Trả lời | "Update này sẽ làm gì?" | "Thực tế đã lệch template chưa?" |

---

### Slide 637 · CloudFormation – Nested Stacks
![Slide 637](images/slide-0637.png)

**🎙️ Theo bài giảng**
- Nested stack là stack nằm trong stack khác, để tách mẫu lặp lại / thành phần dùng chung thành stack riêng rồi gọi từ stack khác.
- Ví dụ: cấu hình load balancer, security group dùng lại.
- Là best practice vì kiến thức về một thành phần nằm gọn trong một stack, dễ tái sử dụng.
- Muốn update nested stack thì luôn update stack cha (root).
- Nested stack lồng thêm nested stack được, rất sâu.

**➕ Bổ sung**

**Hiểu sâu hơn:** Nested stack khai báo bằng resource `AWS::CloudFormation::Stack` với `TemplateURL` (template con phải nằm ở S3). Stack cha truyền `Parameters` vào, và đọc `Outputs` của con bằng `!GetAtt Con.Outputs.TênOutput`. Lợi ích: một template khổng lồ (giới hạn kích thước/số resource) được chia nhỏ, và pattern dùng chung (ví dụ chuẩn ALB của công ty) được sửa một chỗ cho mọi nơi dùng.

**Ví dụ:**
```yaml
Resources:
  Alb:
    Type: AWS::CloudFormation::Stack
    Properties:
      TemplateURL: https://s3.amazonaws.com/my-templates/alb.yaml
      Parameters:
        VpcId: !Ref VpcId
```

**Tình huống thi:** Nhiều team dùng cùng cấu hình ALB chuẩn, muốn cập nhật pattern ở một nơi. Đáp án: nested stack (template ALB chung trong S3). Sai: copy-paste template (lệch dần), cross-stack (chia sẻ một instance duy nhất, không tạo bản riêng cho mỗi app).

**Bẫy:** Đừng update trực tiếp nested stack bằng tay; cập nhật từ stack cha (root), nếu không sẽ tạo drift.

---

### Slide 638 · Cross Stacks vs. Nested Stacks
![Slide 638](images/slide-0638.png)

**🎙️ Theo bài giảng**
- **Cross stack:** dùng khi các stack có **vòng đời khác nhau**. Ví dụ VPC stack xuất giá trị ở Outputs (Export), các application stack tham chiếu bằng `Fn::ImportValue`. Tiện khi cần truyền giá trị (VPC Id...) cho nhiều stack.
- **Nested stack:** dùng khi thành phần cần **tái sử dụng** (ví dụ cách cấu hình ALB chuẩn), và chỉ có ý nghĩa với stack cấp trên, không chia sẻ.
- Ví dụ nested: App stack gồm RDS stack, ASG stack, ELB stack; tạo thêm một App stack nữa thì có bộ RDS/ASG/ELB stack riêng.
- Tùy ngữ cảnh đề bài mà biết dùng loại nào.

**➕ Bổ sung**
| | Cross stack | Nested stack |
|---|---|---|
| Cơ chế | `Outputs` + `Export`, `Fn::ImportValue` | Stack cha gọi stack con như resource |
| Chia sẻ | Nhiều stack dùng chung | Chỉ stack cha dùng |

**Mẹo thi:** Giá trị đã được import thì không xóa được export.


**Hiểu sâu hơn:** Nghĩ về **vòng đời** và **số lượng instance của thành phần**:
- Cross stack: một VPC dùng chung, nhiều stack ứng dụng cùng tham chiếu. VPC ít đổi, app đổi thường xuyên.
- Nested stack: mỗi app có bộ RDS/ASG/ELB riêng, tạo và xóa cùng với app.

**Ví dụ cross stack:**
```yaml
# Stack network
Outputs:
  VpcId:
    Value: !Ref Vpc
    Export: { Name: net-VpcId }
# Stack app
Resources:
  Sg:
    Type: AWS::EC2::SecurityGroup
    Properties:
      VpcId: !ImportValue net-VpcId
      GroupDescription: app
```

**Tình huống thi:** Team mạng quản lý VPC riêng, nhiều team app cần dùng VPC ID/subnet mà không sao chép template. Đáp án: cross stack (Export/ImportValue). Sai: nested stack (VPC sẽ bị nhân bản trong mỗi app).

**Bẫy:** Stack đã bị import thì không thể sửa/xóa giá trị export đó. Nếu cần chia sẻ giữa account/region, export không đủ (export chỉ trong cùng account và region): dùng SSM Parameter Store hoặc StackSets.

---

### Slide 639 · CloudFormation – StackSets
![Slide 639](images/slide-0639.png)

**🎙️ Theo bài giảng**
- StackSets tạo, sửa, xóa stack ở **nhiều account và region trong một thao tác**.
- Chỉ tạo được từ **management account** hoặc **delegated administrator**.
- Các stack instance của StackSet được tạo/sửa/xóa ở các account tin cậy trong organization.
- Điểm mạnh: sửa StackSet thì mọi stack instance ở mọi account và region được cập nhật theo.
- **Automatic deployment:** khi dùng AWS Organizations, tự deploy StackSet cho account mới (hoặc OU). Rất mạnh để dựng cấu hình tối thiểu cho account mới.
- Sơ đồ: admin account, cùng stack triển khai ở account A (hai region) và account B.

**➕ Bổ sung**
**Ví dụ:** Triển khai role IAM cho đội bảo mật, bật AWS Config và CloudTrail ở mọi account và region.


**Hiểu sâu hơn:** StackSet gồm một template và danh sách đích (account + region). Mỗi đích có một **stack instance**. Có hai kiểu permission: **service-managed** (dùng Organizations, hỗ trợ auto-deployment cho account mới, không cần tạo IAM role) và **self-managed** (tự tạo `AWSCloudFormationStackSetAdministrationRole` và `AWSCloudFormationStackSetExecutionRole`).

**Ví dụ:** Landing zone: StackSet service-managed nhắm vào OU `Workloads`, deploy role `SecurityAudit` và bật CloudTrail ở mọi region. Account mới tạo trong OU tự nhận stack, không cần ai làm tay.

**Tình huống thi:** Mỗi account mới trong Organization phải có AWS Config và một IAM role kiểm toán ngay khi được tạo. Đáp án: CloudFormation StackSets service-managed với automatic deployment (hoặc Control Tower). Sai: chạy script CLI từng account (thủ công), nested stack (chỉ trong một account).

| | StackSets | Stack thường |
|---|---|---|
| Phạm vi | Nhiều account/region | Một account/region |
| Tạo từ | Management hoặc delegated admin | Bất kỳ |

---

### Slide 640 · CloudFormation – StackSets Deployment Options
![Slide 640](images/slide-0640.png)

**🎙️ Theo bài giảng**
Bài toán: rollout cho ~200 account mà không làm hỏng tất cả cùng lúc.
- **Maximum concurrent accounts:** số account deploy cùng lúc (số hoặc %). Đặt 3 thì chia thành các đợt (wave) 3 account.
- **Failure tolerance:** sau bao nhiêu lỗi (số hoặc %) thì dừng deployment.
- **Region order + concurrency:** chạy region lần lượt hay song song; trong mỗi region account vẫn chạy theo wave.
- Kết quả: thay đổi xấu chỉ ảnh hưởng vài account rồi rollout dừng; bạn xem được lỗi mà không hỏng cả StackSet.

**➕ Bổ sung**

**Hiểu sâu hơn:** Hai tham số tạo "bán kính ảnh hưởng" nhỏ cho một thay đổi xấu. **Max concurrent accounts** quyết định tốc độ. **Failure tolerance** quyết định ngưỡng dừng. Số lỗi vượt ngưỡng thì StackSet operation dừng, các account chưa chạy giữ nguyên. Chạy theo **sequential** region thì bạn kiểm tra một region (ví dụ ít quan trọng) trước rồi mới sang region khác.

**Ví dụ:** 200 account, Max concurrent = 10%, Failure tolerance = 2 account. Wave đầu 20 account; nếu có 3 account lỗi thì dừng, 180 account còn lại chưa bị đụng.

**Tình huống thi:** Cần rollout StackSet cho hàng trăm account sao cho một template lỗi không làm hỏng mọi account. Đáp án: đặt failure tolerance thấp và maximum concurrent accounts nhỏ, chạy region tuần tự. Sai: để mặc định rồi chạy "một lần tất cả" (mọi account bị ảnh hưởng).

**Bẫy:** Concurrency cao + failure tolerance cao = nhanh nhưng rủi ro. Tolerance bằng 0 = dừng ngay khi có lỗi đầu tiên.

---

### Slide 641 · CloudFormation Drift Overview
![Slide 641](images/slide-0641.png)

**🎙️ Theo bài giảng**
- CloudFormation dựng được hạ tầng nhưng không ngăn ai sửa tay cấu hình. Resource bị đổi so với template gọi là **drift**.
- **CloudFormation Drift** so cấu hình thực tế với cấu hình từ CloudFormation bằng một thuật toán so sánh và báo resource nào đã lệch.
- Chạy được trên cả stack hoặc từng resource, và trên StackSets (mọi stack instance).
- Tự động hóa bằng AWS Config rule `cloudformation-stack-drift-detection-check`.
- Ví dụ slide: security group cho SSH từ `10.0.0.115/32` bị sửa qua EC2 Console thành `0.0.0.0/0` → báo "Drifted".

**➕ Bổ sung**
**Mẹo thi:** Theo dõi lịch sử cấu hình mọi resource (kể cả ngoài CloudFormation) thì dùng AWS Config.


**Hiểu sâu hơn:** Drift detection đọc cấu hình hiện tại của resource (qua API) và so với template. Kết quả mỗi resource: `IN_SYNC`, `MODIFIED`, `DELETED`, `NOT_CHECKED`. Nó chỉ kiểm tra thuộc tính có khai báo trong template, và không phải mọi resource type đều hỗ trợ. Drift detection **không tự sửa**: bạn phải update stack hoặc sửa lại tay (hoặc import).

**Ví dụ CLI:**
```bash
aws cloudformation detect-stack-drift --stack-name app
aws cloudformation describe-stack-resource-drifts --stack-name app   --stack-resource-drift-status-filters MODIFIED DELETED
```

**Tình huống thi:** Kiểm toán phát hiện có người mở SSH `0.0.0.0/0` trên security group do CloudFormation tạo; cần phát hiện định kỳ các thay đổi thủ công kiểu này. Đáp án: CloudFormation drift detection, tự động bằng AWS Config rule `cloudformation-stack-drift-detection-check`. Sai: change set (không so sánh với thực tế), CloudTrail (ghi lại ai làm gì nhưng không cho biết lệch template).

| Công cụ | Cho biết |
|---|---|
| Drift detection | Resource CloudFormation đã lệch template |
| AWS Config | Lịch sử cấu hình và tuân thủ của mọi resource |
| CloudTrail | Ai gọi API nào, lúc nào |

---

### Slide 642 · CloudFormation – Integration with Secrets Manager
![Slide 642](images/slide-0642.png)

**🎙️ Theo bài giảng**
Mẫu template cần biết, gồm 3 phần:
1. Sinh một secret từ Secrets Manager.
2. Dùng `Fn::Sub`/tham chiếu để lấy secret và truyền mật khẩu vừa tạo vào RDS DB instance.
3. Tạo **secret target attachment** liên kết secret với DB instance, để khi secret **rotate** thì mật khẩu trong RDS cũng đổi theo.

**➕ Bổ sung**
```yaml
MySecret:
  Type: AWS::SecretsManager::Secret
  Properties:
    GenerateSecretString:
      SecretStringTemplate: '{"username":"admin"}'
      GenerateStringKey: password
      PasswordLength: 20
SecretAttach:
  Type: AWS::SecretsManager::SecretTargetAttachment
  Properties:
    SecretId: !Ref MySecret
    TargetId: !Ref MyDB
    TargetType: AWS::RDS::DBInstance
```


**Hiểu sâu hơn:** Vấn đề: không muốn ai (kể cả người viết template) biết mật khẩu DB. Giải pháp: để Secrets Manager **sinh** mật khẩu ngẫu nhiên (`GenerateSecretString`), template tham chiếu nó cho RDS, và **TargetAttachment** cho Secrets Manager biết secret đó thuộc DB nào để rotation có thể cập nhật cả hai phía. Mật khẩu không xuất hiện trong template, trong Git hay trong tham số stack.

**Luồng:**
```
Secrets Manager (sinh password) -> RDS MasterUserPassword ({{resolve:secretsmanager:...}})
                         ^---- SecretTargetAttachment (gắn secret với RDS) ----> rotation
```

**Tình huống thi:** Cần tạo RDS qua CloudFormation, không để mật khẩu lộ trong template, và mật khẩu tự xoay vòng. Đáp án: Secrets Manager secret + dynamic reference + SecretTargetAttachment (+ rotation schedule). Sai: truyền password qua Parameter (dù `NoEcho` vẫn nằm trong tham số, không xoay vòng), SSM Parameter Store thường (không rotation tự động).

**Bẫy:** `NoEcho` chỉ che giá trị khi hiển thị, không mã hóa hay bảo vệ nguồn.

---

## Bài 143 – CloudFormation Dynamic References

### Slide 643 · CloudFormation – Dynamic References
![Slide 643](images/slide-0643.png)

**🎙️ Theo bài giảng**
- Giá trị lưu ở SSM Parameter Store hoặc secret ở Secrets Manager có thể tham chiếu thẳng trong template.
- CloudFormation lấy giá trị lúc create, update hoặc delete. Ví dụ lấy master password của RDS từ Secrets Manager.
- Hỗ trợ ba loại: `ssm` (giá trị plaintext trong Parameter Store), `ssm-secure` (SecureString trong Parameter Store, đã mã hóa), `secretsmanager` (giá trị secret trong Secrets Manager).
- Cú pháp chung: `'{{resolve:service-name:reference-key}}'`.

**➕ Bổ sung**
**Mẹo thi:** "Không để mật khẩu trong template" → dynamic reference tới Secrets Manager hoặc `ssm-secure`.


**Hiểu sâu hơn:** Dynamic reference được **resolve lúc CloudFormation thực thi** (create/update stack), không phải lúc bạn viết template. Giá trị nhạy cảm nằm ở Secrets Manager/Parameter Store, template chỉ chứa "con trỏ". Khác với kiểu Parameter `AWS::SSM::Parameter::Value<String>` (resolve khi bắt đầu, hiện trong console stack parameters), dynamic reference cho `ssm-secure` và `secretsmanager` không lộ giá trị trong template hay output của stack.

**Ví dụ:** Lưu `/prod/db/password` dạng SecureString trong Parameter Store; template chỉ có `'{{resolve:ssm-secure:/prod/db/password:1}}'`. Developer có quyền đọc template nhưng không có quyền `kms:Decrypt` thì không đọc được mật khẩu.

| Cách | Mã hóa | Rotation | Ghi chú |
|---|---|---|---|
| `ssm` | Không | Không | Cấu hình thường (AMI ID, tên) |
| `ssm-secure` | Có (KMS) | Không | Hỗ trợ ở một số property nhất định |
| `secretsmanager` | Có | Có | Hợp mật khẩu DB, API key |

**Tình huống thi:** Cần mật khẩu DB không nằm trong template và có thể xoay vòng tự động. Đáp án: `secretsmanager` dynamic reference. Sai: `ssm-secure` (không rotation), Parameter `NoEcho` (người deploy vẫn phải nhập).

---

### Slide 644 · CloudFormation – Dynamic References (cú pháp)
![Slide 644](images/slide-0644.png)

**🎙️ Theo bài giảng**
- Ba dạng cú pháp (dài nhưng rõ):
  - SSM: `{{resolve:ssm:parameter-name:version}}`
  - SSM Secure: `{{resolve:ssm-secure:parameter-name:version}}`
  - Secrets Manager: `{{resolve:secretsmanager:secret-id:secret-string:json-key:version-stage:version-id}}`
- Ví dụ trong video: S3 bucket lấy cấu hình access control từ `ssm`; IAM user lấy password từ `ssm-secure`; RDS instance lấy master username và password từ `secretsmanager`.
- Dynamic reference rất quan trọng.

**➕ Bổ sung**
```yaml
MasterUserPassword: '{{resolve:secretsmanager:MyRDSSecret:SecretString:password}}'
```


**Hiểu sâu hơn:** Cú pháp chung là `{{resolve:dịch-vụ:khóa}}`. Với Secrets Manager, các phần phía sau là tùy chọn và theo thứ tự: `secret-id:secret-string:json-key:version-stage:version-id`. Nếu secret là JSON `{"username":"admin","password":"..."}` thì `json-key` chọn trường cần lấy. Bỏ trống phần nào thì dùng mặc định (version stage mặc định `AWSCURRENT`).

**Ví dụ:**
```yaml
MasterUsername: '{{resolve:secretsmanager:prod/rds:SecretString:username}}'
MasterUserPassword: '{{resolve:secretsmanager:prod/rds:SecretString:password}}'
InstanceType: '{{resolve:ssm:/prod/app/instance-type}}'
```

**Tình huống thi:** Template cần lấy `password` từ một secret JSON có nhiều trường. Cách đúng: chỉ định `SecretString:password` (json-key). Sai: tham chiếu cả secret (nhận nguyên chuỗi JSON).

**Bẫy:** Nếu secret bị xoay vòng sau khi stack tạo, giá trị trong resource chỉ cập nhật khi stack được update; để RDS và secret đồng bộ lâu dài hãy dùng SecretTargetAttachment.

---

## Bài 144 – CloudFormation Hooks and Compliance Validation

### Slide 635 · IaC with Built-in Compliance Validation
![Slide 635](images/slide-0635.png)

**🎙️ Theo bài giảng**
(Slide này nằm giữa phần CloudFormation trong PDF nhưng được giảng ở cuối bài Hooks.)
- **Custom resource (Lambda):** chạy code kiểm tra những gì đã deploy. Thành công thì stack được deploy; trả `FAILED` thì cả stack lỗi và tự rollback.
- **CDK app:** đặt luật ngay trong code, kiểm tra trước khi synth thành template, nên không deploy template xấu.
- **CloudTrail** ghi mọi lần deploy: ai đổi gì, lúc nào.
- Cùng với Hooks, bộ này tạo thành khung compliance đầy đủ cho CloudFormation.

**➕ Bổ sung**

**Hiểu sâu hơn:** "Compliance as code" cần kiểm tra ở nhiều thời điểm, vì mỗi lớp bắt được một loại lỗi khác nhau:
```
Viết code -> cdk synth (Aspects) -> Deploy (Hooks) -> Đang chạy (Config) -> Mọi lúc (SCP)
                                                  ghi lại bởi CloudTrail
```
Custom resource ở đây đóng vai "người gác cổng sau khi tạo": nó chạy sau khi resource khác trong stack đã tạo và có thể trả `FAILED` để làm hỏng cả stack, kích hoạt rollback.

**Tình huống thi:** Công ty muốn bảo đảm mọi stack deploy đều đạt chuẩn bảo mật, được kiểm tra trước khi resource tạo ra, và có nhật ký ai deploy gì. Đáp án: CloudFormation Hooks (hoặc CDK Aspects ở phía CDK) + CloudTrail. Sai: chỉ dùng AWS Config (phát hiện sau khi đã tạo), chỉ dùng tài liệu quy định cho developer (không cưỡng chế).

**Bẫy:** Custom resource kiểm tra chỉ chạy khi nằm trong template đó; template khác không có thì không bị kiểm tra. Hooks mới áp lên mọi template.

---

### Slide 645 · CloudFormation Hooks
![Slide 645](images/slide-0645.png)

**🎙️ Theo bài giảng**
- Mục tiêu: chặn việc tạo resource không tuân thủ luật.
- Hook áp dụng cho mọi thứ tạo trong CloudFormation: Console, CLI, CDK, SAM, StackSets.
- Hook chạy dưới dạng **Guard rules**, **Lambda function** hoặc code tùy chỉnh, kiểm tra mỗi thao tác trên resource có được phép không.
- Ví dụ: luật "mọi S3 bucket deploy qua CloudFormation phải bật versioning", áp dụng bất kể template được tạo hay sửa thế nào.
- **Failure mode:** `FAIL` chặn hẳn thao tác; `WARN` chỉ cảnh báo (resource vẫn được tạo); pass thì resource được tạo.
- Trong **Control Tower**, các proactive control thực chất là CloudFormation Hooks.

**➕ Bổ sung**
**Mẹo thi:** "Chặn resource sai chuẩn *trước khi* tạo, cho mọi cách deploy bằng CloudFormation" → CloudFormation Hooks.


**Hiểu sâu hơn:** Hook là "cổng kiểm tra" gắn vào vòng đời tạo/sửa/xóa resource (`CREATE`, `UPDATE`, `DELETE`), và chạy **trước khi** resource được provision (`preProvision`). Bạn đăng ký Hook với CloudFormation Registry, chọn target (ví dụ `AWS::S3::Bucket`) và failure mode `FAIL` hoặc `WARN`. Hook có thể viết bằng **CloudFormation Guard** (policy-as-code dạng khai báo), Lambda hoặc code tùy chỉnh.

**Ví dụ luật Guard (ý tưởng):**
```
let buckets = Resources.*[ Type == "AWS::S3::Bucket" ]
rule s3_versioning when %buckets !empty {
  %buckets.Properties.VersioningConfiguration.Status == "Enabled"
}
```
Mọi bucket không bật versioning bị chặn khi `FAIL`.

**Tình huống thi:** Chặn mọi người tạo EBS volume không mã hóa qua CloudFormation, bất kể dùng Console, CLI hay CDK. Đáp án: CloudFormation Hook (Guard) ở failure mode `FAIL`. Sai: IAM policy theo user (phức tạp, không kiểm tra giá trị property trong template một cách tự nhiên), AWS Config (chỉ phát hiện sau).

| | Hooks | Config rules | SCP |
|---|---|---|---|
| Khi nào | Trước khi tạo | Sau khi tạo | Chặn API call |
| Phạm vi | CloudFormation | Mọi cách tạo | Mọi cách tạo, theo action/điều kiện |

---

### Slide 646 · CloudFormation Hooks – Org-wide with Exceptions
![Slide 646](images/slide-0646.png)

**🎙️ Theo bài giảng**
- Dùng tính năng Organizations để deploy Hook cho mọi account, đồng thời có thể loại trừ (exclude) một account/stack không cần chịu Hook.
- Một **StackSet** triển khai Hook vào mọi member account; mỗi lần member account dùng CloudFormation, Hook kiểm tra thay đổi.
- Ngoại lệ: liệt kê stack được duyệt trong bộ lọc **Exclude** của Hook (slide).
- Resource tạo **ngoài** CloudFormation vẫn có thể được tạo, nên cần **AWS Config rules** để phát hiện; có thể nhận cảnh báo hoặc đặt automation trong Config để xóa/sửa resource không tuân thủ.

**➕ Bổ sung**
| Lớp | Thời điểm | Phạm vi |
|---|---|---|
| CDK Aspects | Lúc `cdk synth` | Chỉ app CDK |
| CloudFormation Hooks | Trước khi tạo resource | Mọi template CloudFormation |
| AWS Config rules | Sau khi tạo | Mọi resource |
| SCP | Luôn luôn | Toàn tổ chức |


**Hiểu sâu hơn:** Đưa Hook vào **StackSet** giúp mọi account trong Organizations có cùng một chính sách mà không phải đăng ký thủ công từng nơi. Hook có `TargetFilters` / bộ lọc `Include`/`Exclude` cho stack và role, nên stack đặc biệt (ví dụ stack nền tảng do team Security quản lý) được miễn có chủ đích, có ghi nhận.

**Mô hình lớp cho kiến trúc "guardrail":**
```
Mọi account (Organizations)
  |- SCP: chặn hành động ngoài luật
  |- StackSet -> CloudFormation Hook: chặn template xấu khi deploy
  |- AWS Config rule + remediation: bắt resource tạo ngoài CloudFormation
```

**Tình huống thi:** Hook đã chặn mọi bucket không bật versioning, nhưng kiểm toán vẫn thấy bucket không versioning trong nhiều account. Vì sao? Vì bucket được tạo bằng CLI/Console, không qua CloudFormation, nên Hook không chạy. Giải pháp bổ sung: AWS Config rule (có auto-remediation) hoặc SCP. Sai: "Hook bị lỗi" hay "cần thêm Hook" (Hook chỉ có tác dụng với CloudFormation).

---

## Bài 145 – CDK - Overview

### Slide 647 · AWS Cloud Development Kit (CDK)
![Slide 647](images/slide-0647.png)

**🎙️ Theo bài giảng**
- CDK định nghĩa hạ tầng cloud bằng ngôn ngữ quen thuộc: JavaScript/TypeScript, Python, Java, .NET.
- Nghe có vẻ trùng CloudFormation (YAML), nhưng thầy nói CDK "nâng cấp" CloudFormation: code được biên dịch thành template CloudFormation (JSON/YAML) ở phía sau.
- Code không compile thì báo lỗi và không sinh được template. Code đúng và type-safe thì compile thành template. Template YAML thuần thì không type-safe, dễ sai và chỉ biết kết quả ở cuối.
- Có thể deploy **hạ tầng và code chạy ứng dụng cùng lúc**: rất tốt cho Lambda, Docker container trên ECS/EKS.

**➕ Bổ sung**
CDK chạy trên CloudFormation chứ không thay thế nó.


**Hiểu sâu hơn:** CDK có ba lớp: construct **L1** (khớp 1-1 với resource CloudFormation, tên `CfnBucket`), **L2** (có mặc định hợp lý và helper, ví dụ `s3.Bucket` có `grantRead()`), **L3** (pattern, như `ApplicationLoadBalancedFargateService`). Bạn viết code, chạy `cdk synth` ra template, `cdk deploy` đẩy qua CloudFormation. Vì là ngôn ngữ lập trình nên có vòng lặp, hàm, class, test đơn vị, IDE autocomplete.

**Ví dụ (TypeScript):**
```ts
const bucket = new s3.Bucket(this, "Logs", { versioned: true });
const fn = new lambda.Function(this, "Fn", { /* ... */ });
bucket.grantRead(fn);   // tự sinh IAM policy tối thiểu
```
Một dòng `grantRead` thay cho cả đoạn IAM policy dài trong YAML.

**Tình huống thi:** Team developer thành thạo TypeScript muốn định nghĩa hạ tầng bằng ngôn ngữ họ biết, có unit test cho hạ tầng, và vẫn dùng CloudFormation để deploy. Đáp án: AWS CDK. Sai: viết YAML tay (thiếu type-check), Terraform (không phải dịch vụ AWS, không dựa vào CloudFormation).

**Lưu ý:** Lần đầu dùng CDK trong một account/region phải chạy `cdk bootstrap` (tạo stack `CDKToolkit` chứa S3 bucket, ECR, role cho việc deploy).

---

### Slide 648 · CDK Example
![Slide 648](images/slide-0648.png)

**🎙️ Theo bài giảng**
Ví dụ TypeScript với ba **construct** (thành phần cấp cao):
- VPC: đặt tên, 3 AZ, có sẵn cấu hình dựng sẵn.
- ECS cluster tên MyCluster, gắn vào VPC vừa định nghĩa.
- Fargate service có ALB (application load-balanced Fargate service) gắn vào cluster: khai báo CPU, số task (6), image options, giới hạn memory, ALB public.

**➕ Bổ sung**

**Hiểu sâu hơn:** Ví dụ trên cho thấy sức mạnh của L3 construct: vài dòng code, nhưng sinh ra rất nhiều resource: VPC (subnet, route table, NAT gateway, internet gateway), ECS cluster, task definition, Fargate service, ALB, listener, target group, security group, IAM role và log group. Đó là lý do CDK làm ngắn hơn nhiều so với viết CloudFormation thủ công.

**Ví dụ code tương đương (rút gọn):**
```ts
const vpc = new ec2.Vpc(this, "Vpc", { maxAzs: 3 });
const cluster = new ecs.Cluster(this, "Cluster", { vpc });
new ecs_patterns.ApplicationLoadBalancedFargateService(this, "Svc", {
  cluster, desiredCount: 6, cpu: 512, memoryLimitMiB: 2048,
  taskImageOptions: { image: ecs.ContainerImage.fromRegistry("nginx") },
  publicLoadBalancer: true,
});
```

**Tình huống thi:** Đề hỏi cách ít code nhất để dựng ECS Fargate + ALB theo best practice, bằng ngôn ngữ lập trình. Đáp án: CDK L3 pattern. Lưu ý: bạn không cần nhớ tên class, chỉ cần hiểu CDK "sinh nhiều resource từ ít code" và vẫn ra CloudFormation.

---

### Slide 649 · CDK in a diagram
![Slide 649](images/slide-0649.png)

**🎙️ Theo bài giảng**
- Các application construct (Lambda, DynamoDB, S3, ECS, Step Functions...) viết bằng Python, TypeScript, Java, .NET.
- Dùng CDK CLI **synthesize** thành template CloudFormation, rồi áp vào CloudFormation để dựng hạ tầng.
- CDK là một bậc trên CloudFormation, làm việc với CloudFormation dễ hơn nhiều.

**➕ Bổ sung**
```bash
cdk synth     # sinh template
cdk diff      # so với stack đang chạy
cdk deploy    # deploy qua CloudFormation
```


**Hiểu sâu hơn:** Luồng làm việc: code CDK (app -> stack -> construct) -> `cdk synth` ra thư mục `cdk.out` chứa template và asset -> `cdk deploy` tải asset (Lambda zip lên S3, Docker image lên ECR) rồi tạo/cập nhật CloudFormation stack. Do cuối cùng vẫn là CloudFormation nên tính năng như rollback, drift, change set, StackSets, Hooks đều áp dụng cho stack CDK.

**Lệnh hữu ích:**
```bash
cdk bootstrap aws://111122223333/ap-northeast-1   # chuẩn bị môi trường
cdk diff                                          # xem thay đổi trước khi deploy
cdk deploy --require-approval broadening          # hỏi khi mở rộng quyền IAM/SG
```

**Tình huống thi:** Cần xem trước thay đổi hạ tầng của ứng dụng CDK trước khi deploy. Đáp án: `cdk diff` (dựa trên change set). Sai: `cdk deploy` rồi mới xem (đã thay đổi).

**Bẫy:** CDK không "chạy" hạ tầng; CloudFormation làm việc đó. Lỗi deploy xem ở stack events của CloudFormation.

---

### Slide 650 · CDK vs SAM
![Slide 650](images/slide-0650.png)

**🎙️ Theo bài giảng**
- **SAM:** tập trung serverless; viết template khai báo bằng JSON/YAML; hợp để bắt đầu nhanh với Lambda; phía sau dùng CloudFormation.
- **CDK:** nói theo thầy là siêu tập (superset) của CloudFormation, hỗ trợ mọi dịch vụ AWS; viết hạ tầng bằng ngôn ngữ lập trình (TypeScript, Python, Java, .NET); cũng sinh ra CloudFormation.

**➕ Bổ sung**
**Mẹo thi:** "Team quen lập trình, muốn dùng ngôn ngữ lập trình để định nghĩa hạ tầng" → CDK. "Serverless, template ngắn gọn" → SAM.


**Hiểu sâu hơn:** SAM là một **transform** của CloudFormation (`Transform: AWS::Serverless-2016-10-31`): bạn viết `AWS::Serverless::Function`, SAM mở rộng thành Lambda + IAM role + API Gateway... trước khi CloudFormation xử lý. CDK thì sinh ra template đầy đủ từ code. SAM mạnh ở serverless và có `sam local`, `sam sync`, `sam deploy --guided`. CDK rộng hơn: mọi dịch vụ AWS, mọi kiểu app.

| | SAM | CDK |
|---|---|---|
| Ngôn ngữ | YAML/JSON | TypeScript, Python, Java, .NET, Go |
| Phạm vi | Chủ yếu serverless | Mọi dịch vụ AWS |
| Kết quả | CloudFormation (qua transform) | CloudFormation (qua synth) |
| Test local | `sam local` | Dùng cùng SAM CLI, unit test bằng framework ngôn ngữ |

**Tình huống thi:** Team chỉ có vài Lambda + API Gateway + DynamoDB, muốn template ngắn, test local nhanh. Đáp án: SAM. Sai: CDK nếu đề nhấn mạnh "đơn giản, đã dùng YAML". Nếu đề nhấn mạnh "ngôn ngữ lập trình", "nhiều dịch vụ", "vòng lặp, điều kiện" thì chọn CDK.

---

### Slide 651 · CDK + SAM
![Slide 651](images/slide-0651.png)

**🎙️ Theo bài giảng**
- Có thể kết hợp: dùng **SAM CLI** để test app CDK ngay trên máy.
- Trước hết phải chạy `cdk synth` để sinh template CloudFormation, rồi `sam local invoke` trỏ tới template đó để gọi function.
- Hai framework phối hợp tốt.

**➕ Bổ sung**
```bash
cdk synth
sam local invoke -t cdk.out/MyCDKStack.template.json myFunction
```


**Hiểu sâu hơn:** SAM CLI chỉ cần một template CloudFormation có resource Lambda. CDK app không có template sẵn, nên phải `cdk synth` trước để có template trong `cdk.out/`. Sau đó SAM đọc template này như bình thường, chạy function trong container giống môi trường Lambda, và cho phép debug local.

**Ví dụ quy trình:**
```bash
cdk synth --no-staging
sam local invoke MyFunction -t cdk.out/MyStack.template.json -e event.json
sam local start-api -t cdk.out/MyStack.template.json
```
Cờ `--no-staging` giúp template trỏ tới thư mục source gốc thay vì bản sao asset, để SAM tìm được code.

**Tình huống thi:** Dev dùng CDK muốn test Lambda trên máy mà không deploy. Đáp án: `cdk synth` rồi `sam local invoke`. Sai: `cdk deploy` rồi test trên cloud (chậm, tốn tiền), chỉ viết unit test (không chạy được trong runtime Lambda thật).

---

### Slide 652 · CDK Hands-On
![Slide 652](images/slide-0652.png)

**🎙️ Theo bài giảng**
Bài sau là thực hành CDK: người dùng upload ảnh lên S3 bucket; S3 kích hoạt Lambda; Lambda gọi Rekognition phân tích ảnh; kết quả được lưu vào DynamoDB. Tất cả định nghĩa trong một script CDK.

**➕ Bổ sung**

**Hiểu sâu hơn (mẹo khi làm hands-on):**
- Lần đầu dùng CDK ở account/region mới phải `cdk bootstrap`, nếu không `cdk deploy` báo thiếu stack `CDKToolkit`.
- Lambda gọi Rekognition và ghi DynamoDB cần quyền: dùng `table.grantWriteData(fn)` và thêm policy `rekognition:DetectLabels` cho role của Lambda.
- Dọn dẹp bằng `cdk destroy`; bucket có object cần `autoDeleteObjects: true` và `removalPolicy: DESTROY` thì mới xóa được.

---

## Bài 146 – CDK - Advanced

### Slide 653 · AWS CDK Pipelines
![Slide 653](images/slide-0653.png)

**🎙️ Theo bài giảng**
- Bài toán: deploy app CDK tới nhiều account/region mà không phải tự duy trì code CodePipeline, vẫn có lợi ích của pipeline.
- CDK có một construct tạo **CodePipeline** cho app CDK ngay trong cùng code.
- Luồng: lấy code từ repo (ví dụ GitHub) → build bằng CodeBuild, sinh template CloudFormation → pipeline **tự cập nhật chính nó** (self-mutation) rồi khởi động lại. Nhờ vậy code pipeline và pipeline thật trên AWS luôn đồng bộ tự động. → đưa asset lên (code lên S3, Docker image lên ECR) → CloudFormation stack deploy phần còn lại.
- Lợi ích: deploy song song nhiều account/region; mọi thứ nằm trong code, một nguồn sự thật duy nhất.
- Thêm được test và manual approval; toàn bộ định nghĩa pipeline bằng CDK.

**➕ Bổ sung**
Các bước theo slide: Source → Build (`cdk synth`) → UpdatePipeline → Assets → Deploy. Test dùng `ShellStep`; account đích tin pipeline qua `cdk bootstrap --trust`.


**Hiểu sâu hơn:** CDK Pipelines là construct bậc cao (`pipelines.CodePipeline`) tạo CodePipeline cho bạn. Điểm đặc biệt là **self-mutation**: stage `UpdatePipeline` chạy `cdk deploy` cho chính stack pipeline. Nhờ vậy khi bạn thêm stage mới (một account/region mới) vào code và push, pipeline tự thêm stage đó vào chính nó rồi mới chạy tiếp.

**Ví dụ (rút gọn):**
```ts
const pipeline = new pipelines.CodePipeline(this, "Pipe", {
  synth: new pipelines.ShellStep("Synth", {
    input: pipelines.CodePipelineSource.gitHub("org/repo", "main"),
    commands: ["npm ci", "npm run build", "npx cdk synth"],
  }),
});
pipeline.addStage(new MyAppStage(this, "Prod", { env: { account: "222233334444", region: "us-east-1" } }));
```

**Tình huống thi:** Cần pipeline CI/CD cho app CDK, deploy nhiều account/region, và muốn thêm môi trường mới chỉ bằng cách sửa code. Đáp án: CDK Pipelines (self-mutating). Sai: tự dựng CodePipeline bằng console (phải sửa tay khi thêm môi trường), Jenkins tự quản lý (thêm vận hành).

---

### Slide 654 · CDK Pipelines – Multi-Account Deployment
![Slide 654](images/slide-0654.png)

**🎙️ Theo bài giảng**
- Deploy cùng một app vào dev, rồi prod, nhiều account và region.
- Một **tools account** chạy pipeline; có **manual approval** trước khi lên prod.
- Mỗi account đích phải tin pipeline: chạy lệnh trust của CDK (`cdk bootstrap --trust <tools account>`).
- **Stage** = app deploy vào một account + một region. Ví dụ stage dev deploy qua CloudFormation vào dev account, chạy test.
- Sau đó manual approval, rồi deploy thành **wave** song song vào các prod account. Tất cả nằm trong một pipeline ở tools account và định nghĩa hoàn toàn bằng code.

**➕ Bổ sung**
**Ví dụ:** Dev us-east-1, duyệt tay, rồi wave Prod us-east-1 + Prod eu-west-1 cùng lúc.


**Hiểu sâu hơn:** Mô hình thường gặp: **tools/CI-CD account** chứa pipeline; các **target account** (dev, staging, prod) chứa tài nguyên ứng dụng. Pipeline cần quyền deploy sang account đích, nên mỗi account đích chạy `cdk bootstrap --trust <tools-account-id>` để tạo các role (deploy, file-publishing, image-publishing) mà account tools được phép assume. Không dùng access key dài hạn.

**Lệnh bootstrap ở account prod:**
```bash
cdk bootstrap aws://222233334444/us-east-1   --trust 111122223333   --cloudformation-execution-policies arn:aws:iam::aws:policy/AdministratorAccess
```
(Trong thực tế nên dùng policy hẹp hơn Administrator.)

**Tình huống thi:** Pipeline ở account tools cần deploy sang account prod mà không dùng access key. Đáp án: bootstrap account prod với `--trust` tools account, pipeline assume role cross-account. Sai: tạo IAM user ở account prod và lưu key trong pipeline (khóa dài hạn), hay copy artifact bằng tay.

**Mẹo:** Dùng `ManualApprovalStep` trước stage prod và `addWave()` để deploy song song nhiều account/region.

---

### Slide 655 · CDK Aspects & Layered Policy as Code
![Slide 655](images/slide-0655.png)

**🎙️ Theo bài giảng**
- Bài toán: đảm bảo resource tuân thủ (mã hóa, tracing, tag) trước cả khi deploy.
- **CDK Aspect:** đoạn code duyệt qua mọi construct trong phạm vi (app, stack...). Có thể sửa (thêm tag, bật mã hóa) hoặc chỉ kiểm tra. Có vấn đề thì quá trình synth thất bại, nên không deploy được, phải sửa trước. Slide: dùng `Annotations.addError()`.
- Aspect chỉ bảo vệ việc CDK sinh template; sau khi template hợp lệ còn các lớp khác: **CloudFormation Hooks** kiểm tra template; **AWS Config rules** (+ SSM remediation) tìm resource không tuân thủ sau khi đã deploy; **SCP** nếu muốn deny API call trên toàn org.
- Tức là có nhiều cách bảo vệ tùy bạn đang ở đâu trên timeline deploy.

**➕ Bổ sung**
| Lớp | Khi nào | Công dụng |
|---|---|---|
| CDK Aspects | `cdk synth` | Kiểm tra sớm nhất |
| CloudFormation Hooks | Trước khi provision | Mọi template |
| AWS Config + SSM remediation | Sau khi tạo | Phát hiện, tự sửa liên tục |
| SCP | Luôn luôn | Chặn API call cả tổ chức |

**Mẹo thi:** "Bảo đảm không ai vượt qua" → SCP. "Phát hiện sớm trong pipeline dev" → Aspects.


**Hiểu sâu hơn:** Aspect dùng **visitor pattern**: CDK duyệt cây construct lúc synth và gọi `visit(node)` cho từng nút. Bạn có thể kiểm tra rồi `Annotations.of(node).addError("...")` để làm synth thất bại, hoặc **sửa** (ví dụ tự thêm tag `CostCenter` cho mọi resource). Aspect chỉ chạy khi dùng CDK, nên không thay được lớp bảo vệ ở tầng AWS.

**Ví dụ (TypeScript):**
```ts
class BucketEncryptionCheck implements IAspect {
  visit(node: IConstruct) {
    if (node instanceof s3.CfnBucket && !node.bucketEncryption) {
      Annotations.of(node).addError("S3 bucket phải bật mã hóa");
    }
  }
}
Aspects.of(app).add(new BucketEncryptionCheck());
Tags.of(app).add("Owner", "platform-team");
```

**Tình huống thi:** Muốn dev biết lỗi compliance ngay trong lúc build CDK, trước khi tạo template deploy. Đáp án: CDK Aspects. Muốn chặn bất kể ai (CDK, CLI, Console) thì dùng SCP. Muốn chặn mọi deploy CloudFormation thì dùng Hooks. Phát hiện resource đang chạy thì AWS Config.

**Bẫy:** Aspects không ngăn ai tạo resource bằng Console/CLI, và cũng không thấy resource tạo ngoài app CDK.

---

## Bài 147 – AWS Systems Manager - SSM

### Slide 656 · AWS Systems Manager Overview
![Slide 656](images/slide-0656.png)

**🎙️ Theo bài giảng**
- Giúp quản lý EC2 và server on-premises ở quy mô lớn, cho thông tin vận hành về tình trạng hạ tầng, dễ phát hiện sự cố.
- Tự động hóa patching ở quy mô lớn để đạt compliance.
- Hỗ trợ cả Linux và Windows; tích hợp CloudWatch metrics/dashboards và AWS Config.
- Dịch vụ miễn phí.

**➕ Bổ sung**

**Hiểu sâu hơn:** Systems Manager (SSM) là bộ công cụ vận hành cho "fleet" máy chủ. Bạn không phải SSH hay RDP từng máy; thay vào đó agent trên máy nhận lệnh qua dịch vụ SSM. Các nhóm chức năng chính:

| Nhóm | Công cụ | Dùng để |
|---|---|---|
| Quản lý node | Run Command, Patch Manager, State Manager, Session Manager, Inventory | Chạy lệnh, vá, giữ cấu hình, mở shell |
| Tự động hóa | Automation (runbook), Maintenance Windows | Quy trình vận hành có bước, có duyệt |
| Cấu hình/bí mật | Parameter Store | Lưu config và secret (SecureString) |
| Sự cố | OpsCenter, Explorer | Gom và xử lý OpsItem |

**Tình huống thi:** Công ty có 500 EC2 và 200 server on-premises, cần vá OS định kỳ, không mở SSH, có audit. Đáp án: Systems Manager (hybrid activation cho on-premises). Sai: Ansible tự dựng (thêm hạ tầng), AWS Config (chỉ đánh giá, không chạy lệnh vá).

**Mẹo:** Server on-premises muốn dùng SSM thì tạo **hybrid activation** và cài SSM Agent; chúng xuất hiện với tiền tố `mi-` (managed instance).

---

### Slide 657 · How Systems Manager works
![Slide 657](images/slide-0657.png)

**🎙️ Theo bài giảng**
- Phải cài **SSM Agent** lên hệ thống cần quản lý. Mặc định có sẵn trên Amazon Linux AMI và một số Ubuntu AMI; các trường hợp khác phải tự cài.
- Agent chạy trên EC2 hoặc VM/server on-premises sẽ tự kết nối tới dịch vụ SSM.
- Instance không thấy trong Systems Manager thì có hai nguyên nhân: agent cấu hình sai, hoặc agent thiếu quyền đăng ký vào SSM.
- EC2: gắn **IAM role** đúng cho instance. VM on-premises: access key phải đúng để agent kết nối.

**➕ Bổ sung**
Thường dùng managed policy `AmazonSSMManagedInstanceCore`. Instance ở private subnet cần đường ra tới SSM (NAT hoặc VPC endpoint `ssm`, `ssmmessages`, `ec2messages`).

**Mẹo thi:** "Instance không xuất hiện trong Systems Manager" → kiểm tra SSM Agent và IAM role trước.


**Hiểu sâu hơn:** Agent **chủ động kết nối ra ngoài** (outbound HTTPS 443) tới endpoint của SSM; SSM không cần kết nối vào máy bạn. Vì thế không cần mở inbound port, nhưng instance phải có đường ra. Điều kiện để một EC2 thành "managed instance": (1) SSM Agent đang chạy, (2) instance profile có quyền SSM, (3) có kết nối mạng tới endpoint SSM.

**Checklist khi instance không xuất hiện:**
```
1. Agent đã cài và chạy?             systemctl status amazon-ssm-agent
2. Instance profile gắn đúng?        AmazonSSMManagedInstanceCore
3. Có đường ra?                      IGW/NAT, hoặc 3 VPC endpoint (ssm, ssmmessages, ec2messages)
4. Đúng Region, SG cho phép outbound 443?
```

**Tình huống thi:** EC2 trong private subnet không có NAT/Internet, muốn dùng Session Manager. Đáp án: tạo interface VPC endpoint cho `ssm`, `ssmmessages` và `ec2messages` (thêm `logs`/`s3` nếu ghi log phiên). Sai: mở port 22 và dùng bastion (đi ngược mục tiêu), gắn Internet Gateway cho subnet private (mất tính riêng tư).

---

### Slide 658 · AWS Systems Manager Run Command
![Slide 658](images/slide-0658.png)

**🎙️ Theo bài giảng**
- Chạy một document (script) hoặc lệnh trên **nhiều instance**; nhóm instance bằng resource group.
- **Rate control:** chạy nhanh đến đâu trên toàn fleet. **Error control:** nếu vài instance lỗi thì dừng hết hay chạy tiếp.
- Tích hợp IAM (không có quyền thì không chạy được) và CloudTrail (ghi lại ngay ai chạy).
- **Không cần SSH:** agent gọi API tới SSM để hỏi có lệnh nào cần chạy không, rồi chạy từ bên trong. Kết quả xem trên console.

**➕ Bổ sung**
```bash
aws ssm send-command --document-name "AWS-RunShellScript" \
  --targets Key=tag:Env,Values=prod \
  --parameters 'commands=["yum -y update"]' \
  --max-concurrency 10% --max-errors 1
```


**Hiểu sâu hơn:** Run Command dựa trên **SSM Document** (ví dụ `AWS-RunShellScript`, `AWS-RunPowerShellScript`, `AWS-RunPatchBaseline`). Chọn đích bằng instance ID, **tag** hoặc resource group. Hai núm điều khiển quan trọng: **max concurrency** (bao nhiêu máy cùng lúc, số hoặc %) và **max errors** (dừng sau bao nhiêu lỗi). Output có thể ghi vào S3 hoặc CloudWatch Logs; có thể gửi thông báo qua SNS khi xong.

**Ví dụ:** Khẩn cấp phải thay một file cấu hình trên 300 web server có tag `Role=web`: gửi lệnh với `max-concurrency 10%` và `max-errors 5` để nếu sai chỉ ảnh hưởng một nhóm nhỏ.

**Tình huống thi:** Cần chạy một script trên hàng trăm EC2 mà không SSH, có kiểm soát tốc độ và ghi nhận ai chạy. Đáp án: Run Command (rate control + CloudTrail). Sai: SSH vòng lặp (cần key, port 22, không audit tốt), User Data (chỉ chạy lúc khởi động đầu).

| | Run Command | State Manager |
|---|---|---|
| Chạy | Một lần, theo yêu cầu | Duy trì trạng thái theo lịch (association) |

---

### Slide 659 · Systems Manager – Send Command before an ASG Instance is Terminated
![Slide 659](images/slide-0659.png)

**🎙️ Theo bài giảng**
Mục tiêu: làm việc gì đó trên instance trước khi ASG terminate nó.
1. Tạo **ASG lifecycle hook** giữ instance ở trạng thái `Terminating:Wait`.
2. Khi ASG chọn terminate, nó gửi sự kiện (terminating wait) tới **EventBridge**; instance bị giữ ở trạng thái đó một lúc.
3. Tạo rule EventBridge bắt sự kiện loại này cho ASG đó, kích hoạt **SSM Automation document**.
4. Automation thực hiện hành động trên instance, một trong số đó là **SendCommand** chạy lệnh ngay trên instance sắp bị terminate (ví dụ trích log).
5. Xong thì cho ASG tiếp tục sang trạng thái kế tiếp của lifecycle hook để terminate.

**➕ Bổ sung**
**Mẹo thi:** "Chạy hành động cuối trước khi instance bị terminate" → lifecycle hook + EventBridge + SSM Automation/Run Command.


**Hiểu sâu hơn:** Lifecycle hook của ASG làm instance dừng ở `Terminating:Wait` (mặc định tối đa 1 giờ, có thể đặt heartbeat timeout). Trong lúc đó ASG phát sự kiện tới EventBridge. Rule EventBridge gọi SSM Automation runbook. Runbook có thể chạy lệnh trên instance, rồi gọi `CompleteLifecycleAction` để ASG tiếp tục terminate. Nếu không ai hoàn tất, hết timeout thì ASG theo `DefaultResult` (CONTINUE hoặc ABANDON).

**Ví dụ luồng:**
```
ASG scale-in -> Terminating:Wait -> EventBridge rule
   -> SSM Automation: (1) SendCommand: upload log lên S3  (2) CompleteLifecycleAction
   -> Terminating:Proceed -> Terminated
```

**Tình huống thi:** Trước khi ASG terminate instance, cần đẩy log ứng dụng lên S3 và gỡ instance khỏi hệ thống giám sát. Đáp án: lifecycle hook + EventBridge + SSM Automation/Run Command. Sai: viết script `shutdown` trên instance (không đảm bảo chạy khi instance bị hủy đột ngột), CloudWatch Logs agent thôi (không xử lý việc gỡ giám sát).

---

### Slide 660 · Systems Manager Patch Manager – Steps
![Slide 660](images/slide-0660.png)

**🎙️ Theo bài giảng**
1. **Patch baseline:** hướng dẫn vá những gì và áp patch nào (có thể nhiều baseline cho nhiều môi trường).
2. **Patch group:** chia môi trường dev/test/prod, dùng tag `Patch Group`.
3. **Maintenance window:** khi nào áp patch (khi nào chấp nhận instance chậm lại); gồm lịch, thời lượng, target/patch group đã đăng ký, task đã đăng ký.
4. Thêm Run Command **`AWS-RunPatchBaseline`** vào registered task của maintenance window (chạy cả Linux lẫn Windows).
5. **Rate control** (concurrency + ngưỡng lỗi) cho task, giống Run Command: bao nhiêu instance vá cùng lúc.
6. Theo dõi **patch compliance** bằng **SSM Inventory** để biết máy nào đã được vá.

**➕ Bổ sung**
**Mẹo thi:** "Vá OS định kỳ cho EC2 + on-premises, theo môi trường, có báo cáo tuân thủ" → Patch Manager + Maintenance Window.


**Hiểu sâu hơn:** Patch Manager tách "cái gì" (baseline), "cho máy nào" (patch group) và "khi nào" (maintenance window). Baseline có thể định nghĩa quy tắc phê duyệt tự động (ví dụ patch loại Security mức Critical được duyệt sau 7 ngày) và danh sách patch bị loại/được chấp thuận. AWS có baseline mặc định theo từng hệ điều hành. Kết quả compliance xem ở Patch Manager/Inventory và có thể đẩy sang Config hoặc Security Hub.

**Ví dụ:** Hai patch group: `Patch Group=Dev` (vá thứ Hai, không giới hạn) và `Patch Group=Prod` (vá Chủ nhật 02:00-04:00, mỗi lần 10% máy, dừng nếu lỗi >2).

| Khái niệm | Vai trò |
|---|---|
| Patch baseline | Luật chọn patch |
| Patch group | Tag gom máy |
| Maintenance window | Lịch + thời lượng + task |
| `AWS-RunPatchBaseline` | Document thực hiện vá |

**Tình huống thi:** Cần vá Windows và Linux theo lịch khác nhau cho từng môi trường, có báo cáo tuân thủ. Đáp án: Patch Manager với nhiều baseline/patch group + maintenance window. Sai: Inspector (phát hiện lỗ hổng, không vá), Run Command thủ công (không có lịch và báo cáo tuân thủ).

---

### Slide 661 · Systems Manager Session Manager
![Slide 661](images/slide-0661.png)

**🎙️ Theo bài giảng**
- Mở shell an toàn vào EC2 hoặc server on-premises qua console, CLI hay SDK.
- **Không cần** mở port 22, bastion host hay SSH key.
- Cách hoạt động: EC2 có SSM Agent và IAM instance profile để đăng ký; bạn kết nối qua console, Session Manager nối tới agent, chạy lệnh như SSH nhưng không phải SSH.
- Hỗ trợ Linux, macOS, Windows.
- Ưu điểm so với SSH: mọi lệnh đều được log, gửi được tới **CloudWatch Logs** hoặc **S3**, truy vết được từng phiên (SSH không có). Ai chạy lệnh độc hại thì biết chạy gì, thế nào.
- **CloudTrail** bắt được sự kiện `StartSession`, nên có thể tự động hóa và biết khi có ai mở phiên: tốt cho audit và bảo mật.

**➕ Bổ sung**
| | SSH / bastion | Session Manager |
|---|---|---|
| Port 22 | Phải mở | Không cần |
| Key | Quản lý SSH key | Dùng IAM |
| Audit | Khó | Log phiên + lệnh, CloudTrail |

**Mẹo thi:** "Truy cập instance an toàn, không mở port, không bastion, có audit" → Session Manager.


**Hiểu sâu hơn:** Session Manager mở kênh hai chiều qua dịch vụ SSM, không phải kết nối mạng trực tiếp tới instance, nên không cần public IP hay port inbound. Quyền được kiểm soát bằng **IAM** (ai được `ssm:StartSession` tới instance nào, có thể giới hạn theo tag). Có thể bật ghi log toàn bộ phiên (input/output) vào S3 hoặc CloudWatch Logs, mã hóa bằng KMS.

**Ví dụ policy cho phép mở phiên chỉ tới instance có tag Env=dev:**
```json
{
  "Effect": "Allow",
  "Action": "ssm:StartSession",
  "Resource": "arn:aws:ec2:*:*:instance/*",
  "Condition": { "StringEquals": { "ssm:resourceTag/Env": "dev" } }
}
```

**Tình huống thi:** Bộ phận security cấm mở port 22 và cấm giữ SSH key, nhưng kỹ sư vẫn cần vào instance và mọi lệnh phải được lưu. Đáp án: Session Manager + log phiên sang S3/CloudWatch Logs. Sai: bastion với SSH key (vi phạm yêu cầu), EC2 Instance Connect (vẫn cần mở port 22 từ nguồn cho phép, không ghi lệnh).

**Bẫy:** Instance trong private subnet vẫn cần đường tới SSM (NAT hoặc VPC endpoint).

---

### Slide 662 · Systems Manager OpsCenter
![Slide 662](images/slide-0662.png)

**🎙️ Theo bài giảng**
- OpsCenter giúp xử lý sự cố vận hành gọi là **OpsItems** liên quan resource AWS; OpsItem có thể là issue, event, alert.
- Khi có OpsItem, một console tổng hợp thông tin từ nhiều dịch vụ: thay đổi và quan hệ trong AWS Config, CloudTrail logs, CloudWatch alarms, thông tin CloudFormation stack, metrics...
- Có **Automation Runbook** để xử lý sau khi xác định vấn đề. Trong runbook có thể thêm bước duyệt `aws:approve`: hành động phá hủy phải chờ người duyệt (slide: người duyệt được thông báo qua SNS).
- Tạo OpsItem: nhiều cách, ví dụ mỗi khi CloudWatch Alarm bị vi phạm thì tạo OpsItem, hoặc rule EventBridge có target là tạo OpsItem.

**➕ Bổ sung**

**Hiểu sâu hơn:** Khi vận hành, thông tin về một sự cố nằm rải rác (CloudWatch alarm, CloudTrail, Config, CloudFormation). OpsCenter gom lại thành **OpsItem** có ngữ cảnh: resource liên quan, runbook đề xuất, trạng thái, người phụ trách. Nó giống một "ticket" nội bộ AWS gắn trực tiếp với tài nguyên.

**Ví dụ luồng tự động:**
```
CloudWatch Alarm (CPU cao) -> EventBridge rule -> tạo OpsItem
   -> gợi ý runbook "AWS-RestartEC2Instance" -> duyệt (aws:approve) -> thực thi
```

**Tình huống thi:** Muốn một nơi duy nhất để theo dõi và xử lý sự cố vận hành của resource AWS, kèm runbook tự động có bước phê duyệt. Đáp án: Systems Manager OpsCenter + Automation runbook (`aws:approve`). Sai: CloudWatch Dashboard (chỉ hiển thị, không quản lý sự cố), Config (theo dõi cấu hình).

| | OpsCenter | Incident Manager |
|---|---|---|
| Mục tiêu | Quản lý sự cố vận hành hằng ngày (OpsItem) | Ứng phó sự cố nghiêm trọng (on-call, escalation) |

---

## Bài 148 – AWS Cloud Map

### Slide 663 · AWS Cloud Map
![Slide 663](images/slide-0663.png)

**🎙️ Theo bài giảng**
- Cloud Map là dịch vụ **resource discovery** (service discovery) managed; thi chỉ cần biết ở mức tổng quan.
- **Không có Cloud Map:** frontend kết nối backend v1. Khi backend lên v2, phải ngắt kết nối v1, sửa code frontend, deploy lại thì mới kết nối v2: nhiều thay đổi code và thao tác thủ công.
- **Có Cloud Map:** tạo bản đồ các service/resource backend; đăng ký component kèm thuộc tính, vị trí và health status.
- Frontend truy vấn Cloud Map "backend ở đâu?" và được trả về v1. Khi có v2, gọi API cập nhật endpoint từ v1 sang v2 trong Cloud Map; lần tra cứu kế tiếp frontend thấy v2 và kết nối, **không cần đổi code**.
- Có health check tích hợp để ngừng gửi traffic tới endpoint không khỏe.
- Ứng dụng tra cứu bằng SDK, API hoặc **DNS** (tích hợp chặt với Route 53).

**➕ Bổ sung**
**Mẹo thi:** "Service discovery cho microservices, không hard-code endpoint" → Cloud Map.


**Hiểu sâu hơn:** Cloud Map có **namespace** (ví dụ `prod.local`), trong đó là **service** (ví dụ `backend`) và các **instance** đã đăng ký (kèm IP/port/thuộc tính tùy ý). Namespace có ba kiểu: API-only (chỉ qua API `DiscoverInstances`), DNS private (trong VPC) và DNS public. Với DNS, Cloud Map tự tạo bản ghi trong Route 53 hosted zone; app chỉ cần phân giải `backend.prod.local`. ECS Service Discovery và ECS Service Connect dùng Cloud Map phía sau. Health check tích hợp loại endpoint lỗi khỏi kết quả.

**Ví dụ:**
```bash
aws servicediscovery discover-instances   --namespace-name prod.local --service-name backend   --query-parameters stage=blue
```
Thuộc tính tùy ý như `stage=blue/green` giúp lọc đúng phiên bản.

**Tình huống thi:** Microservices trên ECS, EC2 và cả Lambda cần tìm nhau mà không hard-code IP, kèm health check. Đáp án: Cloud Map (và ECS service discovery cho ECS). Sai: Route 53 thủ công (không tự đăng ký/hủy), ALB (hợp cho một dịch vụ HTTP, không phải registry cho nhiều loại resource).

| | Cloud Map | ALB | Route 53 thủ công |
|---|---|---|---|
| Đăng ký tự động | Có | Có (target) | Không |
| Lọc theo thuộc tính | Có | Không | Không |

---

## Ôn nhanh
- **Beanstalk**: re-platform, 3 mô hình (single / LB+ASG / worker), blue/green tự làm bằng 2 environment.
- **CodeDeploy**: EC2 (in-place, `appspec.yml`), ASG (in-place hay blue/green, cần ELB), Lambda (alias + hook + alarm), ECS (blue/green, canary). ECS có blue/green native.
- **CloudFormation**: DeletionPolicy (Retain/Snapshot/Delete), rollback, custom resource, change set, nested vs cross stack, StackSets, drift, dynamic reference, Hooks.
- **CDK**: code → `cdk synth` → CloudFormation; SAM chỉ serverless; CDK Pipelines tự sửa; Aspects kiểm tra lúc synth.
- **Systems Manager**: SSM Agent + IAM role; Run Command, Patch Manager, Session Manager, OpsCenter.
- **Cloud Map**: service discovery, đổi endpoint không đổi code.
