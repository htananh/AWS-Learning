# Phần 17 – Other Services (Dịch vụ khác)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 852–866, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 201 – Other Services](#bài-201--other-services) (slide 852)
- [Bài 202 – CICD](#bài-202--cicd) (slide 853–859)
- [Bài 203 – CodePipeline Multi Region & Cross-Account](#bài-203--codepipeline-multi-region--cross-account) (slide 860–862)
- [Bài 204 – CodePipeline CloudFormation & StackSets](#bài-204--codepipeline-cloudformation--stacksets) (slide 863)
- [Bài 205 – EC2 Image Builder](#bài-205--ec2-image-builder) (slide 864)
- [Bài 207 – AWS Clean Rooms](#bài-207--aws-clean-rooms) (slide 865)
- [Bài 208 – AWS Signer](#bài-208--aws-signer) (slide 866)

---

## Bài 201 – Other Services

### Slide 852 · Other Services
![Slide 852](images/slide-0852.png)

**🎙️ Theo bài giảng**
- Phần này gom các dịch vụ "khác". Không cần học sâu, chỉ cần biết dịch vụ là gì để dùng đúng khi gặp trong câu hỏi.
- Gồm nhiều bài rất ngắn, mỗi bài một chủ đề. Nắm ở mức tổng quan là đủ kiến thức cho kỳ thi.

---

## Bài 202 – CICD

Bài này mở đầu bằng lưu ý: CI/CD là trọng tâm lớn hơn ở kỳ thi Developer, còn SA Pro chỉ cần hiểu cách nó vận hành ở góc nhìn kiến trúc sư giải pháp.

### Slide 853 · Continuous Integration
![Slide 853](images/slide-0853.png)

**🎙️ Theo bài giảng**
- Dev đẩy code lên code repository rất thường xuyên (GitHub, CodeCommit, Bitbucket...).
- Cần đảm bảo code vừa đẩy là hợp lệ và build được. Một build/test server kiểm tra ngay khi có push: CodeBuild trên AWS, hoặc Jenkins CI và các công cụ khác.
- Build server lấy code từ repo, build, test, rồi báo kết quả pass/fail cho dev.
- Nếu fail thì lỗi được phát hiện sớm và sửa sớm.
- CI giờ là một phần của quy trình ở mọi công ty hiện đại. Lợi ích: giao phần mềm nhanh hơn vì code được test liên tục, deploy thường xuyên hơn.
- Dev vui hơn vì không phải tự chạy test trên máy mình, cứ chờ build server chạy hộ (bộ test đôi khi chạy rất lâu).

**➕ Bổ sung**
| Vai trò | Dịch vụ AWS | Lựa chọn khác |
|---|---|---|
| Code repository | CodeCommit | GitHub, Bitbucket |
| Build + test server | CodeBuild | Jenkins CI |

**Hiểu sâu hơn**
- CI giải quyết vấn đề "tích hợp muộn": nếu 10 dev làm 2 tuần rồi mới gộp code, xung đột và lỗi nổ ra cùng lúc. CI buộc mỗi lần push đều được build và test ngay, nên lỗi nhỏ và dễ truy nguồn.
- Các bước: dev push (hoặc mở pull request) -> repo kích hoạt build -> CodeBuild chạy `buildspec.yml` (cài dependency, chạy unit test, đóng gói) -> trả pass/fail và lưu artifact vào S3.
- CodeBuild chạy trong container, tính tiền theo phút build, không có server nào phải quản lý. Nó cũng có thể chạy trong VPC để test với database private.

**Ví dụ**
```yaml
# buildspec.yml
version: 0.2
phases:
  install:
    commands: [npm ci]
  build:
    commands: [npm test, npm run build]
artifacts:
  files: ['dist/**/*']
```

**Tình huống thi**: Công ty muốn mỗi lần push đều chạy test, bộ test chạy 40 phút, không muốn quản lý server. Chọn gì? Đáp án: **CodeBuild** (không giới hạn 15 phút, serverless, trả theo phút dùng). Lambda sai vì giới hạn 15 phút. Một EC2 chạy Jenkins đúng chức năng nhưng bạn phải tự vận hành và trả tiền khi nhàn rỗi.

**Bẫy**: CI chỉ build và test. Việc đưa lên môi trường là CD. CodePipeline không tự build, nó gọi CodeBuild.

---

### Slide 854 · Continuous Delivery
![Slide 854](images/slide-0854.png)

**🎙️ Theo bài giảng**
- Continuous Delivery: đảm bảo phần mềm có thể phát hành một cách đáng tin cậy bất cứ khi nào cần.
- Mục tiêu là deploy thường xuyên và nhanh. Bỏ tư duy "3 tháng phát hành một lần" (có thể gây thảm hoạ), chuyển sang "5 lần một ngày", mỗi bản phát hành an toàn.
- Thường nghĩa là phải tự động hoá cách deploy lên hạ tầng. Công cụ: AWS CodeDeploy, Jenkins CD, Spinnaker, v.v.
- Luồng minh hoạ: dev push code, phần CI lấy code, build, test. Khi build pass, một deployment server deploy ứng dụng mỗi lần build pass. Ứng dụng đang v1 sẽ lên v2 sau deploy, và càng push nhiều thì càng có nhiều lần deploy.

**➕ Bổ sung**
- Ví dụ: fleet đang chạy v1. Sau khi build pass, CodeDeploy thay dần từng server sang v2.
- Continuous Delivery thường vẫn có một bước duyệt tay trước production. Continuous Deployment mới là tự động hoàn toàn.

**Hiểu sâu hơn**
- Ba khái niệm hay bị nhầm: **Continuous Integration** (build + test mỗi lần push), **Continuous Delivery** (luôn có bản sẵn sàng deploy, thường vẫn bấm duyệt tay), **Continuous Deployment** (không duyệt tay, pass test là lên production).
- CodeDeploy là dịch vụ deploy: nhận artifact và đẩy lên EC2, on-premises, Lambda hoặc ECS theo chiến lược bạn chọn.

**Ví dụ**: Fleet 10 EC2 trong ASG đang chạy v1. CodeDeploy với chiến lược in-place `OneAtATime` (hoặc blue/green) thay dần sang v2, kèm health check. Nếu alarm CloudWatch kêu, CodeDeploy tự rollback.

**Tình huống thi**: Công ty muốn giảm rủi ro khi deploy, cần chuyển traffic sang bản mới và quay lại bản cũ ngay nếu lỗi. Đáp án: CodeDeploy **blue/green** (hoặc canary/linear cho Lambda, ECS). Sai: ghi đè in-place trên cả fleet vì rollback chậm và có downtime.

| | Delivery | Deployment |
|---|---|---|
| Duyệt tay trước prod | Có thể có | Không |
| Mức tự động | Cao | Hoàn toàn |

---

### Slide 855 · Technology Stack for CICD
![Slide 855](images/slide-0855.png)

**🎙️ Theo bài giảng**
- Các pha: code, build, test, deploy, rồi provision hạ tầng để deploy lên.
- **Code**: CodeCommit là repo phiên bản của AWS. Tương tự có GitHub hoặc repo bên thứ ba (không phải AWS native).
- **Build + test**: AWS CodeBuild làm tốt cả hai việc. Điểm hay: **không giới hạn thời gian** build, tốt hơn dùng Lambda để test code. Trên AWS, muốn build/test thì chọn CodeBuild. Phương án thay thế mã nguồn mở, chạy đa cloud: Jenkins CI hoặc CI server bên thứ ba.
- **Deploy + provision** có nhiều lựa chọn:
  - Elastic Beanstalk: vừa provision hạ tầng vừa deploy ứng dụng dần dần lên các EC2 instance.
  - Fleet EC2 tự quản (có thể tạo bằng CloudFormation) và dùng CodeDeploy để deploy code lên đó.
- **Điều phối** toàn bộ các bước: AWS CodePipeline, cho phép định nghĩa một pipeline.

**➕ Bổ sung**
| Pha | Dịch vụ |
|---|---|
| Code | CodeCommit / GitHub |
| Build + Test | CodeBuild / Jenkins CI |
| Deploy + Provision | Elastic Beanstalk, hoặc CodeDeploy lên fleet EC2 |
| Điều phối | CodePipeline |

- Lambda có giới hạn 15 phút, nên build/test chạy lâu thì chọn CodeBuild. CodePipeline chỉ orchestrate, không tự build hay deploy.
- Lưu ý hiện tại: AWS đã ngừng nhận khách hàng mới cho CodeCommit (từ tháng 7/2024), nhưng đề thi vẫn có thể nhắc tới nó.

**Hiểu sâu hơn**
- Mỗi pha có dịch vụ chuyên trách và CodePipeline nối chúng thành một chuỗi **stage -> action**. Một stage có thể gồm nhiều action chạy song song hoặc tuần tự. Các stage trao nhau dữ liệu qua **artifact** lưu trong S3.
- Chọn nơi deploy theo mức bạn muốn kiểm soát: Elastic Beanstalk (ít quản lý nhất), CodeDeploy lên EC2/ASG (kiểm soát chiến lược), CloudFormation (hạ tầng như code), ECS/EKS.

**Ví dụ**
```
CodeCommit -> CodeBuild(test+build) -> CodeDeploy -> ASG (EC2)
        \_______ tất cả do CodePipeline điều phối ______/
```

**Tình huống thi**: Cần pipeline "source -> build -> approve -> deploy", ít vận hành nhất. Đáp án: CodePipeline + CodeBuild + CodeDeploy (hoặc Beanstalk). Sai: tự viết Lambda gọi từng bước, vì không có UI, retry, approval sẵn có.

| Nhầm lẫn | Đúng |
|---|---|
| CodePipeline build code | Không, nó gọi CodeBuild |
| CodeDeploy tạo hạ tầng | Không, nó chỉ deploy ứng dụng lên hạ tầng có sẵn |

---

### Slide 856 · CICD Architecture
![Slide 856](images/slide-0856.png)

**🎙️ Theo bài giảng**
- Thầy nói đây là ví dụ kiến trúc thực tế, và là mức độ kiến thức sẽ bị hỏi ở SA Pro.
- Code nằm trong CodeCommit với nhiều nhánh: nhánh dev và nhánh prod. Nhánh là một phiên bản code độc lập với nhánh khác. Lúc phát triển thì sửa nhánh dev; xong thì merge dev vào prod.
- **Nhánh dev**: tạo một "DEV" CodePipeline. Bên trong, CodeBuild lấy code nhánh dev để build (có thể test luôn). Sau đó nối với CodeDeploy qua CodePipeline để deploy, ví dụ lên môi trường Beanstalk dev, hoặc ASG, hoặc đích khác tuỳ bạn.
- Khi nhìn môi trường Beanstalk dev thấy ổn, muốn phát hành cho toàn bộ người dùng thì tạo pull request, merge dev vào prod.
- **Nhánh prod**: tạo "PROD" CodePipeline, dùng CodeBuild build nhánh prod, CodeDeploy deploy lên môi trường production (ví dụ Beanstalk). Cũng có thể dùng CloudFormation hay lựa chọn khác.
- Điều cần rút ra: **mỗi nhánh CodeCommit một CodePipeline**, không có cách dùng một pipeline cho cả hai nhánh. Mỗi pipeline có CodeBuild, CodeDeploy và môi trường Beanstalk riêng, để tách bạch dev và prod.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Vì sao mỗi nhánh một pipeline: pipeline gắn với đúng một branch của source. Muốn nhánh `dev` đi vào môi trường dev và `prod` đi vào production thì cần hai pipeline với cấu hình riêng (build, role, môi trường đích).
- Quy trình: dev commit vào `dev` -> pipeline dev tự chạy -> kiểm tra ở môi trường dev -> pull request, merge `dev` vào `prod` -> pipeline prod tự chạy. Nhờ vậy production chỉ thay đổi khi có merge có chủ đích.

**Ví dụ**
```
branch dev  -> Pipeline-DEV  -> CodeBuild -> Beanstalk (dev env)
   | PR + review + merge
branch prod -> Pipeline-PROD -> CodeBuild -> Beanstalk (prod env)
```
Để an toàn hơn, thêm **manual approval** trước stage deploy của Pipeline-PROD.

**Tình huống thi**: Team có nhánh `dev` và `prod`, muốn mỗi nhánh tự deploy lên môi trường tương ứng. Đáp án: hai CodePipeline, mỗi cái trỏ một branch. Sai: một pipeline duy nhất với hai nhánh nguồn, vì pipeline chỉ theo dõi một branch cho mỗi source action.

---

### Slide 857 · CodeCommit Trigger for AWS Lambda
![Slide 857](images/slide-0857.png)

**🎙️ Theo bài giảng**
- Mỗi commit đẩy vào CodeCommit có thể kích hoạt một Lambda function. Function làm được nhiều việc; ví dụ là quét xem có AWS credential bị lộ trong code mỗi lần push, và tự vô hiệu hoá để khắc phục.
- Luồng: dev push code vào CodeCommit, CodeCommit invoke Lambda, Lambda chứa code đặc biệt để quét credential.
- Nếu tìm thấy, Lambda:
  - gọi API IAM để disable access key;
  - khoá (lock) repository CodeCommit;
  - gửi thông báo tới SNS topic, nối với email của administrator.

**➕ Bổ sung**
- Đề hỏi "tự động xử lý credential bị lộ trong repo" → CodeCommit trigger/EventBridge + Lambda + IAM + SNS. Tốt hơn nữa là không bao giờ để key trong code (dùng IAM role, Secrets Manager).

**Hiểu sâu hơn**
- Mục đích: phản ứng tự động với sự kiện trên repo mà không cần máy chủ. Lộ AWS key trong code là sự cố bảo mật nghiêm trọng vì bot quét GitHub/repo công khai trong vài phút.
- Cách làm hiện nay: sự kiện CodeCommit đi qua **EventBridge** (hoặc trigger của repo) tới Lambda. Lambda lấy diff của commit, tìm mẫu như `AKIA[0-9A-Z]{16}`, rồi xử lý.

**Ví dụ pattern EventBridge**
```json
{
  "source": ["aws.codecommit"],
  "detail-type": ["CodeCommit Repository State Change"],
  "detail": {"event": ["referenceUpdated"]}
}
```
Lambda gọi `iam:UpdateAccessKey` với `Status=Inactive`, rồi `sns:Publish` báo admin.

**Tình huống thi**: Phát hiện key bị commit, cần vô hiệu hóa tự động và báo security team. Đáp án: EventBridge/trigger + Lambda + IAM + SNS. Sai: chạy cron quét repo mỗi ngày (chậm, key đã bị lộ cả ngày). Giải pháp tốt nhất vẫn là phòng ngừa: dùng IAM role và Secrets Manager.

---

### Slide 858 · Good to know – CICD
![Slide 858](images/slide-0858.png)

**🎙️ Theo bài giảng**
- CodePipeline có thể có **manual approval stage**.
- **Chạy unit test**: tạo CodePipeline, source là CodeCommit; mỗi lần push, test chạy trong CodeBuild.
- **Build và lưu Docker image tự động**: script trong CodeBuild build Docker image rồi push lên Amazon ECR bằng các lệnh.
- **Deploy CloudFormation tự động**: đẩy template vào CodeCommit, rồi dùng deploy stage của CodePipeline để deploy template CloudFormation.

**➕ Bổ sung**
- Sơ đồ: CodeCommit → CodeBuild (chạy test) → CodeBuild (build image) → ECR.

**Hiểu sâu hơn**
- CodePipeline là bộ điều phối, nên các tác vụ cụ thể là action. **Manual approval** tạm dừng pipeline, gửi thông báo qua SNS, người có quyền bấm Approve/Reject.
- Build Docker trong CodeBuild cần bật **privileged mode**, vì Docker daemon chạy trong container build.

**Ví dụ buildspec đẩy image lên ECR**
```yaml
phases:
  pre_build:
    commands:
      - aws ecr get-login-password | docker login --username AWS --password-stdin $REPO_URI
  build:
    commands:
      - docker build -t $REPO_URI:$CODEBUILD_RESOLVED_SOURCE_VERSION .
      - docker push $REPO_URI:$CODEBUILD_RESOLVED_SOURCE_VERSION
```

**Tình huống thi**: Template CloudFormation nằm trong repo, cần review trước khi áp dụng lên prod. Đáp án: stage CloudFormation tạo **change set**, sau đó manual approval, rồi execute change set. Sai: deploy thẳng, vì không có bước xem trước thay đổi.

---

### Slide 859 · CodePipeline – GitHub integration
![Slide 859](images/slide-0859.png)

**🎙️ Theo bài giảng**
- Cần biết CodePipeline tích hợp GitHub qua hai phiên bản.
- **Version 1**: có hai cách.
  - CodePipeline kiểm tra GitHub định kỳ (mỗi X phút hoặc X giây) xem có thay đổi không. Cách này không hiệu quả.
  - Hiệu quả hơn: GitHub thiết lập **HTTP webhook** gửi thông báo cho CodePipeline mỗi khi repo có cập nhật.
- **Version 2** (mới): GitHub và CodePipeline liên kết qua **CodeStar source connection**, thực chất là một GitHub application. Qua kết nối này, mọi thay đổi push lên GitHub được CodePipeline tự động nhận.

**➕ Bổ sung**
- V2 là cách hiện đại nên chọn. CodeStar Source Connection nay còn gọi là CodeConnections.

**Hiểu sâu hơn**
- V1 dùng OAuth token cá nhân và polling hoặc webhook do bạn cấu hình. V2 dùng **GitHub App** được cài vào account/org, tách khỏi tài khoản cá nhân, quyền hẹp hơn, và pipeline được kích hoạt theo sự kiện nên không phải polling.
- Connection được tạo bằng console, ở trạng thái `Pending` cho tới khi người có quyền trên GitHub bấm xác nhận cài app.

**Ví dụ**
```
GitHub push -> (GitHub App / CodeConnections) -> CodePipeline -> CodeBuild
```

**Tình huống thi**: Công ty dùng GitHub, muốn pipeline chạy ngay mỗi khi push, không polling và không lưu personal token. Đáp án: **CodeStar Source Connection (V2)**. Sai: polling mỗi phút (chậm, lãng phí), hay S3 sao chép thủ công.

| | V1 | V2 |
|---|---|---|
| Cơ chế | Polling hoặc webhook | Connection (GitHub App) |
| Khuyến nghị | Cũ | Nên dùng |

---

## Bài 203 – CodePipeline Multi Region & Cross-Account

### Slide 860 · CodePipeline – Multi Region
![Slide 860](images/slide-0860.png)

**🎙️ Theo bài giảng**
- Nhiều action trong pipeline có thể nằm ở các region khác nhau. Use case: deploy một Lambda function qua CloudFormation vào nhiều region, tất cả từ một CodePipeline.
- Phải nhớ: **S3 artifact store phải được định nghĩa cho từng region có action**. Artifact store là nơi chứa artifact của CodePipeline. Pipeline chính đã có một cái ở region của nó; nếu có action ở region khác thì phải có thêm.
- Service role của CodePipeline phải có quyền đọc/ghi mọi artifact bucket đó.
- Tạo pipeline bằng console thì dùng bucket mặc định được cấu hình sẵn. Tạo bằng CLI hoặc SDK thì phải **tạo bucket trước** và cấp quyền cho CodePipeline. Thầy nhấn mạnh đây là điểm rất quan trọng.
- Với cross-region action, chỉ cần tham chiếu **tên input artifact**; CodePipeline tự copy từ region này sang region kia, nên cấu hình rất dễ.

**➕ Bổ sung**
- Đáp án sai thường là "tự viết Lambda/script copy artifact giữa các region". CodePipeline đã làm việc đó.

**Hiểu sâu hơn**
- Mỗi action chạy ở region của nó và đọc artifact từ S3 cùng region. Vì vậy mỗi region có action phải có artifact bucket riêng. CodePipeline sao chép input artifact sang bucket đó khi cần.
- Cấu hình nằm ở `artifactStores` (một map theo region) trong định nghĩa pipeline.

**Ví dụ**
```json
"artifactStores": {
  "eu-west-1": {"type": "S3", "location": "my-art-euw1"},
  "us-east-2": {"type": "S3", "location": "my-art-use2"}
}
```
Dùng CLI/SDK mà quên tạo bucket ở region phụ sẽ báo lỗi khi tạo pipeline.

**Tình huống thi**: Pipeline ở eu-west-1 phải deploy Lambda sang us-east-2 và ap-southeast-1, ít việc tự viết nhất. Đáp án: thêm action ở các region đó, mỗi region có một S3 artifact bucket, service role có quyền ghi. Sai: dựng ba pipeline riêng hoặc tự `aws s3 cp` giữa region.

---

### Slide 861 · CodePipeline – CloudFormation Multi Region
![Slide 861](images/slide-0861.png)

**🎙️ Theo bài giảng**
- Ví dụ: deploy Lambda vào hai region. Pipeline nằm ở eu-west-1, nên artifact store đầu tiên ở eu-west-1.
- Code ở CodeCommit, chuyển sang CodeBuild. CodeBuild build code và sinh file yaml cho CloudFormation deploy Lambda. Vì deploy nhiều region, cần **một template cho mỗi region**.
- Ở region của pipeline: action CloudFormation lấy template từ CodeBuild làm input và deploy Lambda. Đây là pipeline bình thường.
- Vì deploy cross-region, định nghĩa thêm action CloudFormation ở us-east-2. Cần tạo thêm artifact store (S3 bucket) ở us-east-2. CodePipeline tự copy input artifact (ví dụ `template-us-east-2.yaml`) sang đó, CloudFormation dùng file này từ đúng artifact store.
- Về cấu hình, ta chỉ khai báo action CloudFormation ở region khác và input artifact là `template-us-east-2.yaml`; vị trí file do CodePipeline tự lo. Kết quả là Lambda được deploy ở region khác.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Lambda là tài nguyên theo region, nên mỗi region cần một deployment riêng. CodeBuild sinh nhiều output artifact (mỗi region một template, ví dụ chứa tham số hoặc đường dẫn code Lambda theo region). Mỗi action CloudFormation lấy đúng artifact của region mình.
- Mã Lambda cũng phải có ở bucket trong region đó (Lambda lấy code từ S3 cùng region). Đây là lý do cần template và artifact riêng.

**Ví dụ**
```
CodeCommit -> CodeBuild -> artifacts: template-eu-west-1.yaml
                                      template-us-east-2.yaml
Stage Deploy:
  CFN action (eu-west-1) <- template-eu-west-1.yaml
  CFN action (us-east-2) <- template-us-east-2.yaml
```

**Tình huống thi**: Cùng một pipeline phải triển khai một stack tới nhiều region. Đáp án: nhiều action CloudFormation, mỗi region một action và artifact bucket. Với số lượng account/region lớn thì cân nhắc **StackSets** (xem bài 204).

---

### Slide 862 · CodePipeline – Cross-Account Deployments
![Slide 862](images/slide-0862.png)

**🎙️ Theo bài giảng**
- Mục tiêu: từ một tooling account deploy sang account dev, staging, prod mà không chia sẻ access key.
- Tooling account chứa pipeline và S3 artifact bucket. Mỗi target account có một **deploy role** tin cậy (trust) role của pipeline, để pipeline assume role cần thiết.
- Nhờ credential tạm thời, pipeline chạy được action ở các account khác, ví dụ chạy CloudFormation.
- Cần thêm **customer managed KMS key** và **bucket policy** để các role ở target account đọc được artifact trong tooling account.
- Muốn deploy lên prod thì có thể thêm **manual approval** trước đó, để chắc dev và staging chạy đúng ý trước lần deploy cuối.

**➕ Bổ sung**
- Mỗi action khai báo `roleArn` của role đích; CodePipeline gọi `AssumeRole`.
- Phải là customer managed key vì AWS managed key không chia sẻ cross-account được. Key policy cũng phải cho role đích dùng key.
- Ví dụ trust policy ở account đích (rút gọn):
```json
{
  "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::<TOOLING_ACCT>:role/PipelineRole" },
  "Action": "sts:AssumeRole"
}
```
- Thiếu customer managed KMS key hoặc bucket policy là lỗi cross-account hay gặp ("action ở account đích không đọc được artifact"). Đáp án đúng luôn dùng IAM role, không dùng IAM user access key.

**Hiểu sâu hơn**
- Mô hình: tooling account chứa pipeline và artifact bucket; mỗi account đích có role tin cậy pipeline. Pipeline `AssumeRole` lấy credential tạm. Không có access key dài hạn nào được chia sẻ.
- Account đích còn cần quyền đọc artifact: bucket policy cho phép role đích `s3:GetObject`, và key policy của KMS key cho phép role đích `kms:Decrypt`.

**Ví dụ bucket policy trong tooling account (rút gọn)**
```json
{
  "Effect": "Allow",
  "Principal": {"AWS": "arn:aws:iam::<PROD_ACCT>:role/CFNDeployRole"},
  "Action": ["s3:GetObject", "s3:GetObjectVersion"],
  "Resource": "arn:aws:s3:::tooling-artifacts/*"
}
```

**Tình huống thi**: Pipeline ở account A deploy sang B, lỗi "access denied" khi đọc artifact. Nguyên nhân: artifact mã hóa bằng AWS managed key hoặc thiếu bucket/key policy cho account B. Sửa: dùng customer managed KMS key và cấp quyền cho role ở B.

| Sai | Đúng |
|---|---|
| Tạo IAM user ở account đích, chia sẻ access key | IAM role + AssumeRole |
| AWS managed key `aws/s3` | Customer managed KMS key |

---

## Bài 204 – CodePipeline CloudFormation & StackSets

### Slide 863 · CodePipeline – CloudFormation as a Target
![Slide 863](images/slide-0863.png)

**🎙️ Theo bài giảng**
- CloudFormation là một deploy action, dùng để deploy mọi loại tài nguyên AWS, kể cả Lambda function (CloudFormation thuần, CDK hoặc SAM).
- Luồng: code trong CodeCommit (có thể chính là template). Tạo **change set** từ CloudFormation, rồi **manual approval** để chắc change set đúng ý, sau đó **execute change set**. Hoặc deploy thẳng không cần duyệt.
- Từ CodePipeline cũng deploy được **StackSets**, tức nhắm tới nhiều account và region. Có hai action:
  - `CloudFormationStackSet`: tạo và cập nhật chính StackSet.
  - `CloudFormationStackInstances`: thêm account, OU và region vào việc deploy StackSet.
- Các thiết lập cấu hình: stack name, change set name, template input, parameters (nếu muốn ghi đè), IAM role, action mode, v.v.

**➕ Bổ sung**
- Đây là lựa chọn thay thế cho CodeDeploy khi deploy Lambda.

**Hiểu sâu hơn**
- Action CloudFormation có nhiều **action mode**: `CREATE_UPDATE` (deploy thẳng), `CHANGE_SET_REPLACE` (tạo change set), `CHANGE_SET_EXECUTE` (chạy change set), `DELETE_ONLY`, `REPLACE_ON_FAILURE`.
- Luồng an toàn: `CHANGE_SET_REPLACE` -> Manual approval (người xem change set) -> `CHANGE_SET_EXECUTE`.
- **StackSets** triển khai cùng một template lên nhiều account/region. Hai action: `CloudFormationStackSet` (tạo/cập nhật định nghĩa) và `CloudFormationStackInstances` (chọn account/OU/region đích).

**Ví dụ**
```
Source -> CFN(CHANGE_SET_REPLACE) -> Approval -> CFN(CHANGE_SET_EXECUTE)
```

**Tình huống thi**: Cần tự động đẩy một baseline (ví dụ bật AWS Config rule) tới 50 account trong một OU mỗi khi template đổi. Đáp án: CodePipeline với hai action StackSet, đích là OU. Sai: 50 pipeline riêng, hoặc chạy CLI thủ công từng account.

---

## Bài 205 – EC2 Image Builder

### Slide 864 · EC2 Image Builder
![Slide 864](images/slide-0864.png)

**🎙️ Theo bài giảng**
- Dịch vụ dùng để tự động tạo máy ảo hoặc container image; tức tự động tạo, bảo trì, kiểm tra (validate) và test AMI.
- Có thể chạy theo lịch, ví dụ build AMI mỗi tuần hoặc mỗi khi package được cập nhật.
- Dịch vụ **miễn phí**; chỉ trả tiền cho tài nguyên bên dưới (các EC2 instance).
- AMI tạo xong có thể publish sang nhiều region và nhiều account, hỗ trợ phân phối.
- Quy trình sau khi cấu hình các build instruction:
  1. Tạo một **builder EC2 instance**, gần như không có gì trên đó.
  2. Chạy các **build components** để tuỳ biến phần mềm trên instance theo hướng dẫn, qua đó dựng AMI.
  3. Xong thì tạo AMI từ đó.
  4. Tạo một EC2 instance mới từ AMI để **test**: AMI có chạy được không, có an toàn không, v.v.
  5. AMI được **phân phối**: ở region tạo ra, và nếu muốn thì sang region khác và nhiều account.
- Kết quả là một cách tập trung để build AMI trên AWS.

**➕ Bổ sung**
- Ví dụ "golden AMI" hằng tuần có bản vá OS mới nhất, được test rồi chia sẻ cho các account trong tổ chức.
- Đề hỏi "tự động hoá việc tạo và vá AMI theo lịch" → EC2 Image Builder, không tự viết script cron/Lambda.

**Hiểu sâu hơn**
- Vấn đề: tạo "golden AMI" thủ công (mở instance, cài, patch, snapshot) tốn công và dễ sai. Image Builder biến nó thành pipeline: **recipe** (AMI gốc + các component) -> **infrastructure configuration** (loại instance, subnet, role) -> **distribution settings** (region/account đích) -> **lịch chạy**.
- Component là script (YAML) cho bước build và test, ví dụ cài agent, patch OS, chạy kiểm tra CIS.

**Ví dụ**: Mỗi thứ Hai pipeline lấy Amazon Linux mới nhất, cài CloudWatch agent, patch, test, tạo AMI và chia sẻ cho 20 account, cập nhật launch template.

**Tình huống thi**: Cần AMI luôn patch mới nhất, được kiểm thử, phân phối nhiều region, ít vận hành nhất. Đáp án: **EC2 Image Builder**. Sai: Lambda + cron tự chạy `CreateImage` (không có test, không có phân phối, tự duy trì).

| | Image Builder | Systems Manager Automation |
|---|---|---|
| Mục đích | Tạo và phân phối AMI/container image | Chạy runbook vận hành |

---

## Bài 207 – AWS Clean Rooms

### Slide 865 · AWS Clean Rooms
![Slide 865](images/slide-0865.png)

**🎙️ Theo bài giảng**
- Đây là dịch vụ ngách, cho phép phân tích dữ liệu cùng đối tác mà không bên nào thấy từng dòng (row) của bên kia.
- Có một **collaboration** gồm hai hay nhiều member, ví dụ advertiser account và publisher account. Mỗi bên có dữ liệu riêng: bảng customers và bảng ad impressions.
- Mỗi member đưa một bảng vào collaboration kèm một **analysis rule**, ví dụ cột nào được phép, loại aggregate nào được phép.
- Clean Rooms chạy query trên cả hai bảng, join bằng khoá chung, và tạo kết quả.
- Kết quả chỉ được trả cho member được phép nhận. Ví dụ với số đếm (count), chỉ advertiser thấy; publisher không thấy gì. Cả hai bên đều không chia sẻ dữ liệu dòng thô, nên phân tích được "sạch".
- Thầy cam đoan chừng này là đủ cho kỳ thi.

**➕ Bổ sung**
- Ví dụ: advertiser join theo email đã hash để đếm số khách hàng chạm tới theo campaign. Chỉ advertiser nhận số đếm.
- Từ khoá "chia sẻ/phân tích dữ liệu với đối tác mà không để lộ dữ liệu thô" → Clean Rooms.

**Hiểu sâu hơn**
- Bài toán: hai công ty muốn biết "bao nhiêu khách của tôi đã xem quảng cáo của bạn" nhưng không ai được đưa danh sách khách cho bên kia. Clean Rooms cho phép chạy SQL trên dữ liệu của cả hai, kèm quy tắc kiểm soát, mà không sao chép dữ liệu thô sang nhau.
- Dữ liệu nằm nguyên ở nơi gốc (ví dụ S3, thường qua Glue Data Catalog). Mỗi bên đặt **analysis rule** (aggregation, list, custom) để giới hạn truy vấn nào được chạy.

**Ví dụ**
```sql
SELECT COUNT(DISTINCT c.hashed_email)
FROM customers c JOIN impressions i ON c.hashed_email = i.hashed_email;
```
Chỉ trả về con số tổng hợp, không có dòng chi tiết.

**Tình huống thi**: Hai tổ chức cần phân tích chung tập khách hàng mà không chia sẻ dữ liệu thô. Đáp án: **AWS Clean Rooms**. Sai: Lake Formation cross-account (chia sẻ quyền truy cập dữ liệu thật), S3 replication hoặc Redshift data share (bên kia thấy dữ liệu).

---

## Bài 208 – AWS Signer

### Slide 866 · AWS Signer – Container Images & Pipeline
![Slide 866](images/slide-0866.png)

**🎙️ Theo bài giảng**
- AWS Signer dùng để ký (sign), qua đó đảm bảo độ tin cậy và tính toàn vẹn của code.
- **Lambda**: ký code; khi chạy, Lambda có thể từ chối code chưa ký, hoặc cảnh báo nếu có code chưa ký.
- **Container image**: cũng ký được, chữ ký lưu trong **ECR** cạnh image, nhờ đó kiểm tra chữ ký và tin cậy image trong đó.
- Nên **verify chữ ký trước khi deploy**. Ví dụ EKS làm việc này tự động bằng admission controller.
- Có thể đưa vào pipeline CI/CD: build bằng CodeBuild, quét bằng Amazon Inspector, ký bằng AWS Signer, verify chữ ký, rồi deploy lên ECR, EKS hoặc Lambda.

**➕ Bổ sung**
- Lambda code signing config có hai chế độ: **Enforce** (từ chối) và **Warn** (chỉ ghi log). Container image được ký bằng Signer + Notation.
- "Chỉ cho chạy code/image đã ký bởi nguồn tin cậy" → AWS Signer. Inspector tìm lỗ hổng, Signer chứng minh nguồn gốc và tính toàn vẹn.

**Hiểu sâu hơn**
- Signer tạo chữ ký số bằng khóa do AWS quản lý (signing profile). Người nhận kiểm tra chữ ký để biết (1) code đến từ nguồn tin cậy, (2) nội dung không bị sửa sau khi ký.
- Với Lambda, bạn tạo **code signing config** gắn với signing profile và gắn vào function. Với container, ký image trong ECR rồi dùng admission controller (ví dụ trên EKS) để chỉ cho chạy image đã ký.

**Ví dụ pipeline**
```
CodeCommit -> CodeBuild -> Inspector scan -> Signer (ký) -> ECR/Lambda
                                         verify khi deploy
```

**Tình huống thi**: Chính sách bảo mật yêu cầu chỉ code do pipeline CI/CD ký mới được chạy trên Lambda. Đáp án: AWS Signer + code signing config với `UntrustedArtifactOnDeployment = Enforce`. Sai: chỉ dùng Inspector (tìm lỗ hổng, không chứng minh nguồn gốc), hay IAM policy (kiểm soát ai gọi API, không kiểm tra nội dung code).

| Dịch vụ | Trả lời câu hỏi |
|---|---|
| Inspector | Có lỗ hổng không? |
| Signer | Ai tạo và có bị sửa không? |

---

## Ôn nhanh

- [ ] CI = build + test mỗi lần push (CodeBuild). CD = tự deploy (CodeDeploy, Beanstalk, CloudFormation). CodePipeline điều phối tất cả.
- [ ] Mỗi nhánh CodeCommit cần một pipeline riêng.
- [ ] Push lên CodeCommit → Lambda quét key lộ → IAM vô hiệu key + SNS báo admin.
- [ ] GitHub V2 dùng CodeStar Source Connection, tốt hơn V1 polling/webhook.
- [ ] Multi-region: mỗi region một S3 artifact bucket; CodePipeline tự copy artifact.
- [ ] Cross-account: deploy role trust pipeline role + customer managed KMS key + bucket policy.
- [ ] CloudFormation action: change set + manual approval; StackSets qua `CloudFormationStackSet` và `CloudFormationStackInstances`.
- [ ] EC2 Image Builder: tự tạo, test, phân phối AMI. Miễn phí dịch vụ.
- [ ] Clean Rooms: phân tích chung, không lộ dữ liệu thô.
- [ ] Signer: ký code/image; Lambda Enforce vs Warn.
