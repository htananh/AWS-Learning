# Chương 3 – Domain 1: SDLC Automation (Tự động hóa vòng đời phát triển phần mềm)

> Nguồn: khóa AWS Certified DevOps Engineer Professional (DOP-C02) – Stéphane Maarek. Slide 6–94.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài: [DVA] Introduction to CICD in AWS](#bài-dva-introduction-to-cicd-in-aws) (slide 6–10)
- [Bài: [DVA] CodeCommit - Overview](#bài-dva-codecommit---overview) (slide 11–14)
- [Bài: [Important] AWS Console UI Update](#bài-important-aws-console-ui-update)
- [Bài: [DVA] CodeCommit - Hands On Part 1](#bài-dva-codecommit---hands-on-part-1)
- [Bài: [DVA] CodeCommit - Hands On Part 2](#bài-dva-codecommit---hands-on-part-2)
- [Bài: CodeCommit - Advanced](#bài-codecommit---advanced) (slide 15–19)
- [Bài: [DVA] CodePipeline - Overview](#bài-dva-codepipeline---overview) (slide 20–23)
- [Bài: [DVA] CodePipeline - Hands On - Prerequisite](#bài-dva-codepipeline---hands-on---prerequisite)
- [Bài: [DVA] CodePipeline - Hands On](#bài-dva-codepipeline---hands-on)
- [Bài: [DVA] CodePipeline - Extras](#bài-dva-codepipeline---extras) (slide 24–26)
- [Bài: CodePipeline - CloudFormation Integration](#bài-codepipeline---cloudformation-integration) (slide 27–29)
- [Bài: CodePipeline - Advanced](#bài-codepipeline---advanced) (slide 30–35)
- [Bài: CodeBuild - Overview](#bài-codebuild---overview) (slide 36–42)
- [Bài: [DVA] CodeBuild - Hands On Part 1](#bài-dva-codebuild---hands-on-part-1)
- [Bài: [DVA] CodeBuild - Hands On Part 2](#bài-dva-codebuild---hands-on-part-2)
- [Bài: CodeBuild - Advanced](#bài-codebuild---advanced) (slide 43–50)
- [Bài: [DVA] CodeDeploy - Overview](#bài-dva-codedeploy---overview) (slide 51–57)
- [Bài: CodeDeploy - EC2 Deep Dive](#bài-codedeploy---ec2-deep-dive) (slide 58–66)
- [Bài: CodeDeploy - ECS Deep Dive](#bài-codedeploy---ecs-deep-dive) (slide 67–70)
- [Bài: CodeDeploy - Lambda Deep Dive](#bài-codedeploy---lambda-deep-dive) (slide 71–75)
- [Bài: CodeDeploy - Rollbacks & Troubleshooting](#bài-codedeploy---rollbacks--troubleshooting) (slide 76–80)
- [Bài: [DVA] CodeArtifact - Overview](#bài-dva-codeartifact---overview) (slide 81–84)
- [Bài: [DVA] CodeArtifact - Upstream Repositories & Domains](#bài-dva-codeartifact---upstream-repositories--domains) (slide 85–88)
- [Bài: [DVA] CodeArtifact - Hands On](#bài-dva-codeartifact---hands-on)
- [Bài: EC2 Image Builder](#bài-ec2-image-builder) (slide 89–90)
- [Bài: EC2 Image Builder - Extras](#bài-ec2-image-builder---extras) (slide 91–92)
- [Bài: [SOA] AWS Amplify](#bài-soa-aws-amplify) (slide 93)
- [Bài: AWS Amplify - Extras](#bài-aws-amplify---extras) (slide 94)

---

## Bài: [DVA] Introduction to CICD in AWS

### Slide 6 · Domain 1 - SDLC Automation
![Slide 6](images/slide-0006.png)

Slide mở đầu Domain 1 (không có lời giảng riêng).

---

### Slide 7 · CICD – Introduction
![Slide 7](images/slide-0007.png)

**🎙️ Theo bài giảng**
- Phần CI/CD rất quan trọng với kỳ thi. Trước đó mọi bước (tạo resource, dùng CLI, deploy bằng Beanstalk) đều làm thủ công nên dễ sai.
- Mục tiêu: push code lên repo, rồi code tự được test và deploy lên AWS, qua nhiều môi trường (dev, test, staging/pre-prod, prod).
- Với prod đôi khi cần thêm bước manual approval.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CI/CD là chuỗi tự động: *code → build → test → deploy*. Mỗi môi trường (dev, test, staging, prod) giống một "cổng kiểm tra". Code chỉ đi tiếp khi qua cổng trước.
- Vì sao cần: deploy tay dễ sai (quên bước, sai phiên bản), chậm, khó lặp lại. Tự động hóa cho kết quả giống nhau mỗi lần và có lịch sử để audit.
- Pipeline là *code* (infrastructure as code), nên có thể review, version, tái sử dụng.

**Ví dụ**: Công ty có app Node.js. Dev push lên `main` → build + unit test → deploy dev → integration test → deploy staging → manual approval → deploy prod. Cả chuỗi mất vài phút thay vì nửa ngày làm tay.

**Tình huống thi**: Công ty muốn mọi thay đổi code tự chạy test và chỉ lên prod sau khi quản lý duyệt. Chọn gì? → **CodePipeline** với stage test + action **Manual approval** trước stage prod. Viết script chạy cron trên EC2 hay deploy tay đều không đáp ứng "tự động + có kiểm soát".

---

### Slide 8 · Continuous Integration (CI)
![Slide 8](images/slide-0008.png)

**🎙️ Theo bài giảng**
- Developer push code lên repo trung tâm rất thường xuyên: GitHub, Bitbucket (bên thứ ba) hoặc CodeCommit (AWS).
- Build/test server tự lấy code và kiểm tra ngay khi có push: CodeBuild (AWS) hoặc Jenkins (open source).
- Developer nhận kết quả pass/fail, không cần test trên máy mình mà làm việc khác trong lúc chờ.
- Lợi ích: phát hiện và sửa bug sớm, code giao nhanh hơn, deploy thường xuyên hơn, developer làm việc dễ chịu hơn.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CI giải quyết "integration hell": nhiều dev làm lâu trên nhánh riêng, đến lúc ghép thì xung đột và lỗi dồn lại. CI buộc ghép code **nhỏ và thường xuyên**, mỗi lần ghép đều được build + test.
- Các bước: push → trigger (webhook/EventBridge) → build server kéo code → compile + unit test + lint → báo kết quả → lưu artifact.
- Lỗi được phát hiện vài phút sau khi gây ra, nên dễ biết commit nào hỏng.

**Ví dụ**: 20 dev push 100 commit/ngày. Mỗi commit kích hoạt CodeBuild chạy `npm test`. Commit làm hỏng test bị chặn merge, người push sửa ngay.

**Tình huống thi**: Cần bộ build/test managed, không muốn quản lý server Jenkins. → **CodeBuild** (fully managed, trả theo phút build). Jenkins trên EC2 phải tự vá, tự scale.

| | CodeBuild | Jenkins |
|---|---|---|
| Quản lý server | Không | Tự quản lý |
| Scale | Tự động, không queue | Tự cấu hình agent |
| Tính phí | Theo phút build | Theo EC2 chạy 24/7 |

---

### Slide 9 · Continuous Delivery (CD)
![Slide 9](images/slide-0009.png)

**🎙️ Theo bài giảng**
- Mỗi lần push, nếu build/test xanh thì deployment server tự đưa bản mới lên application server (v1, push tiếp thì thành v2).
- Chuyển từ tư duy "một release mỗi 3 tháng" (dễ lỗi vì hiếm khi làm) sang tự động hóa, có thể tới 5 release mỗi ngày.
- Công cụ deploy tự động: CodeDeploy (AWS), Jenkins CD, Spinnaker, v.v.

**➕ Bổ sung**
- Phân biệt (hay gặp trong đề): *Continuous Delivery* = sau khi test xong, bước lên prod vẫn có thể cần duyệt tay; *Continuous Deployment* = tự động hoàn toàn đến prod, không duyệt.

**Hiểu sâu hơn**
- Delivery = mọi bản build qua test đều **sẵn sàng deploy**. Deployment = tự deploy luôn lên prod, không người duyệt.
- Mục đích: release nhỏ, thường xuyên → rủi ro mỗi lần thấp, rollback dễ, tìm lỗi nhanh. Release 3 tháng một lần gom hàng trăm thay đổi nên khi hỏng rất khó tìm nguyên nhân.

**Ví dụ**: Một team có pipeline dừng ở "Manual approval" trước prod → đó là *Continuous Delivery*. Bỏ bước approval, push là lên prod → *Continuous Deployment*.

**Tình huống thi**: "Công ty cần release nhiều lần mỗi ngày, giảm lỗi do thao tác tay, nhưng bộ phận compliance yêu cầu duyệt trước khi lên prod." → Continuous **Delivery** với manual approval action trong CodePipeline. Đáp án "tự động hoàn toàn đến prod" sai vì thiếu bước duyệt.

| | Delivery | Deployment |
|---|---|---|
| Lên prod | Có thể cần duyệt tay | Hoàn toàn tự động |
| Rủi ro | Thấp hơn, có người chốt | Cần test rất tốt |

---

### Slide 10 · Technology Stack for CICD
![Slide 10](images/slide-0010.png)

**🎙️ Theo bài giảng**
- Code: CodeCommit, GitHub, Bitbucket hoặc repo bên thứ ba khác.
- Build + test: CodeBuild, hoặc đối thủ open source Jenkins CI / CI server bên thứ ba.
- Deploy: CodeDeploy (đích là EC2, on-premises, Lambda, ECS). Elastic Beanstalk là phương án thay thế, vừa deploy vừa provision hạ tầng.
- Điều phối toàn bộ quy trình: CodePipeline.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mỗi giai đoạn có một dịch vụ AWS tương ứng, gắn với nhau bằng CodePipeline (nhạc trưởng).

| Giai đoạn | Dịch vụ AWS | Thay thế ngoài AWS |
|---|---|---|
| Source | CodeCommit, S3, ECR | GitHub, GitLab, Bitbucket |
| Build/Test | CodeBuild | Jenkins, TeamCity |
| Deploy | CodeDeploy, Beanstalk, CloudFormation, ECS | Spinnaker |
| Điều phối | CodePipeline | Jenkins pipeline |

- CodeDeploy chỉ **đưa code lên** hạ tầng đã có. Beanstalk vừa tạo hạ tầng vừa deploy. CloudFormation tạo/cập nhật hạ tầng.

**Tình huống thi**: Cần chuỗi tự động lấy code từ GitHub, build, rồi deploy lên Lambda theo canary. → CodePipeline (source: GitHub qua CodeStar connection) → CodeBuild → CodeDeploy. Chỉ dùng CodeBuild không đủ vì CodeBuild không điều phối nhiều stage và không làm canary.

---

## Bài: [DVA] CodeCommit - Overview

### Slide 11 · AWS CodeCommit
![Slide 11](images/slide-0011.png)

**🎙️ Theo bài giảng**
- Version control cho biết code thay đổi thế nào theo thời gian: ai commit, đổi gì, thêm/xóa gì, và cho phép rollback.
- Công nghệ nền phổ biến là Git. Repo Git ở máy local thường được đẩy lên repo trung tâm online để cộng tác (tới hàng trăm nghìn dev), có backup trên cloud, xem và audit được lịch sử.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Git lưu mỗi commit là một snapshot kèm tác giả, thời gian, message. Nhờ vậy xem được lịch sử, so sánh (diff), quay lại bản cũ (revert).
- Repo local + repo trung tâm (remote). Dev `commit` ở local, `push` lên remote, `pull` để lấy thay đổi người khác.
- Nhánh (branch) cho phép làm tính năng riêng rồi merge lại qua pull request.

**Ví dụ**:
```bash
git clone <url>          # lấy repo về
git checkout -b feature-x
git add . && git commit -m "add login"
git push origin feature-x   # rồi mở pull request
```

**Bẫy**: `commit` chỉ lưu ở máy bạn. Chưa `push` thì repo trung tâm (và CodePipeline) chưa thấy gì.

---

### Slide 12 · AWS CodeCommit
![Slide 12](images/slide-0012.png)

**🎙️ Theo bài giảng**
- Dịch vụ Git bên thứ ba (GitHub, GitLab, Bitbucket) có thể tốn tiền; CodeCommit là repo Git **private** nằm trong AWS.
- Không giới hạn kích thước repo, fully managed, highly available.
- Code chỉ ở trong AWS: tăng bảo mật và compliance nếu không được phép để code ở nơi khác. Có mã hóa và kiểm soát truy cập.
- Tích hợp Jenkins, CodeBuild và các CI tool khác.

**➕ Bổ sung**
- AWS đã ngừng nhận khách hàng mới cho CodeCommit (từ 25/7/2024), khách cũ vẫn dùng được. Đề DOP-C02 vẫn có thể hỏi CodeCommit.

**Hiểu sâu hơn**
- CodeCommit là Git host do AWS quản lý: AWS lo storage, HA, backup. Bạn không cần dựng GitLab server.
- Điểm bán hàng cho đề thi: code **không rời AWS**, kiểm soát bằng IAM, mã hóa bằng KMS, nhật ký bằng CloudTrail.
- Lưu ý: tính năng chủ yếu là Git + pull request + approval rule. Không có issue tracker, wiki, Actions như GitHub.

**Tình huống thi**: Công ty tài chính yêu cầu mã nguồn chỉ nằm trong AWS, truy cập kiểm soát bằng IAM, và kích hoạt CodeBuild khi có commit. → CodeCommit + EventBridge/CodePipeline. GitHub public hay repo tự dựng trên EC2 không thỏa "fully managed, IAM".

**Bẫy**: Đừng nhầm CodeCommit với S3 versioning. S3 lưu object có version, nhưng không có commit/branch/merge/pull request.

---

### Slide 13 · CodeCommit – Security
![Slide 13](images/slide-0013.png)

**🎙️ Theo bài giảng**
- Tương tác bằng Git CLI chuẩn. Authentication: **SSH keys** hoặc **HTTPS**.
- Authorization: **IAM policies** cho user/role theo từng repo (chỉ một cách quản lý quyền trong AWS).
- Mã hóa at rest tự động bằng **KMS**; in transit qua HTTPS hoặc SSH.
- Cross-account: không chia sẻ SSH key hay credential, mà tạo **IAM role** trong account của mình rồi dùng STS `AssumeRole`.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Có 2 lớp: *authentication* (bạn là ai: SSH key hoặc HTTPS credential) và *authorization* (IAM policy cho phép gì).
- HTTPS có hai cách: Git credentials (username/password sinh trong IAM) hoặc `git-remote-codecommit` (GRC) dùng thẳng IAM credentials/role, tiện khi dùng role tạm thời (SSO, EC2 role).
- Cross-account **không** chia sẻ khóa. Account B tạo role trust account A; user ở A `sts:AssumeRole` sang B rồi dùng quyền của role đó.

**Ví dụ policy cho phép đọc một repo**:
```json
{"Effect":"Allow",
 "Action":["codecommit:GitPull","codecommit:GetBranch"],
 "Resource":"arn:aws:codecommit:us-east-1:111122223333:my-repo"}
```

**Tình huống thi**: Developer ở account khác cần push vào repo của bạn, và bạn không muốn tạo IAM user cho họ. → Tạo IAM **role** trong account chứa repo, cho phép account kia assume. Tạo IAM user + chia sẻ SSH key là sai về bảo mật.

---

### Slide 14 · CodeCommit vs. GitHub
![Slide 14](images/slide-0014.png)

**🎙️ Theo bài giảng**
- Giống nhau: code review (pull request), tích hợp CodeBuild, auth SSH/HTTPS.
- Khác nhau: GitHub dùng GitHub user và SSO (bản enterprise); CodeCommit dùng IAM user/role. GitHub host trên GitHub (hoặc server riêng với Enterprise), CodeCommit chỉ host trên AWS.
- UI của CodeCommit khá tối giản, GitHub đầy đủ tính năng hơn.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cả hai đều là Git, nên lệnh Git y hệt. Khác nhau ở chỗ quản lý danh tính, nơi host và tính năng xung quanh.

| | CodeCommit | GitHub |
|---|---|---|
| Danh tính | IAM user/role | GitHub user (SSO với Enterprise) |
| Nơi host | Chỉ trong AWS | github.com hoặc Enterprise Server |
| Mã hóa/Audit | KMS, CloudTrail | Do GitHub |
| Tính năng thêm | Ít (PR, approval rule) | Nhiều (Actions, issues, projects) |

**Tình huống thi**: Cần repo Git private, phân quyền theo IAM, tích hợp CloudTrail. → CodeCommit. Cần cộng đồng open source, Actions → GitHub.

**Bẫy**: Đề có thể hỏi "tích hợp GitHub với CodePipeline thế nào": dùng **CodeStar Connections** (GitHub App), không phải polling.

---

## Bài: [Important] AWS Console UI Update

- Giao diện console AWS đổi (màu sáng hơn, nút bo tròn) nhưng cách dùng giữ nguyên; video cũ vẫn dùng được.

---

## Bài: [DVA] CodeCommit - Hands On Part 1

### Các bước demo chính
**🎙️ Theo bài giảng**
- Console CodeCommit nằm chung menu với CodeBuild, CodeDeploy, CodePipeline.
- Tạo repo `my-nodejs-app`. Trang Connection steps có HTTPS, SSH, HTTPS (GRC). **Gotcha:** đăng nhập bằng root account thì không thấy SSH, phải dùng IAM user.
- Upload `index.html` (mỗi lần một file), nhập author, email, commit message → commit đầu tiên trên nhánh mặc định `master`.
- Các mục bên trái: Pull requests (merge nhánh khác vào nhánh chính; cần biết cho thi DevOps), Commits (Commit Visualizer, Compare commits), Branches, Git tags.
- **Settings → Notifications**: tạo *notification rule* (detail type Full hoặc Basic). Event gồm: comment trên commit/PR, approval status (status change, rule override), pull request (source updated, created, status changed, merged), branch/tag (created, deleted, updated). Target: SNS topic hoặc Chatbot Slack. SNS topic do console tạo có tiền tố `codestar-notifications`.
- **Settings → Triggers**: gắn với sự kiện code cụ thể (push lên nhánh có sẵn, tạo/xóa branch hoặc tag), chọn được tên nhánh. Target: SNS hoặc Lambda. Có phần chồng lấn với notification rule.

**➕ Mẹo**
- Notification rule dùng cho thông báo "người đọc", còn trigger dùng khi cần **hành động** (gọi Lambda). Đề hay hỏi cách chọn.
- Nhánh mặc định có thể là `main` hoặc `master` tùy cách tạo repo; pipeline phải khai đúng tên nhánh.
- IAM user cần quyền `codecommit:*` phù hợp và credential Git (HTTPS) hoặc SSH key đã upload.

---

## Bài: [DVA] CodeCommit - Hands On Part 2

### Các bước demo chính
**🎙️ Theo bài giảng**
- Dùng CloudShell (đã có Git và Python). Cài package Python `git-remote-codecommit`, rồi `git clone` bằng URL kiểu GRC lấy từ Connection steps.
- Upload thêm `app.js`, `cron.yaml`, `package.json` vào CloudShell, chuyển vào thư mục repo.
- `git status` (file untracked) → `git add .` → `git config` đặt email và username → `git commit -m "..."` → `git push`.
- **Gotcha:** commit xong mà chưa `git push` thì console CodeCommit chưa thấy gì.
- Thầy nhấn mạnh: không cần giỏi Git để thi, nhưng phải hiểu CodeCommit làm việc với Git thế nào. Có thể dùng Create file/Upload file trên console thay thế.

**➕ Mẹo**
- Lỗi "access denied" khi clone thường do thiếu IAM policy hoặc GRC chưa dùng đúng profile/region.
- `git remote -v` giúp kiểm tra remote đang trỏ về đâu; `git log --oneline` xem commit đã lên chưa.
- Trong thi chỉ cần hiểu luồng `add → commit → push`, không cần thuộc lệnh phức tạp.

---

## Bài: CodeCommit - Advanced

### Slide 15 · CodeCommit – Monitoring with EventBridge
![Slide 15](images/slide-0015.png)

**🎙️ Theo bài giảng**
- Sự kiện trong CodeCommit (pull request tạo mới/đổi trạng thái, reference mới, comment mới) đều vào EventBridge.
- Từ đó kích hoạt SNS, Lambda hoặc CodePipeline để tự động hóa.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeCommit gửi event vào EventBridge (default bus) cho: pull request created/updated/merged, comment, `referenceCreated/Updated/Deleted` (nhánh, tag).
- Một rule EventBridge khớp event rồi gọi target: SNS (báo), Lambda (xử lý), CodePipeline/CodeBuild (build).

**Ví dụ**: Rule bắt push vào nhánh `main` để chạy pipeline.
```json
{"source":["aws.codecommit"],
 "detail-type":["CodeCommit Repository State Change"],
 "resources":["arn:aws:codecommit:us-east-1:111122223333:my-repo"],
 "detail":{"event":["referenceCreated","referenceUpdated"],
           "referenceType":["branch"],"referenceName":["main"]}}
```

**Tình huống thi**: Gửi email khi có pull request mới. → EventBridge rule (hoặc notification rule của CodeCommit) → SNS. Không cần Lambda chỉ để gọi SNS.

**So sánh**: *Notification rule* (gửi SNS/Chatbot, đơn giản) vs *Trigger* (SNS/Lambda theo sự kiện push) vs *EventBridge rule* (linh hoạt nhất, nhiều target).

---

### Slide 16 · Migrate Git Repository to CodeCommit
![Slide 16](images/slide-0016.png)

**🎙️ Theo bài giảng**
- Tạo repo CodeCommit, `git clone` repo nguồn (GitHub, GitLab...) về máy (toàn bộ file và commit), rồi push sang URL của CodeCommit.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Git là distributed nên migrate chỉ là đổi remote. Lịch sử đầy đủ được giữ khi dùng bản clone đầy đủ.
- Dùng `--mirror` để lấy tất cả nhánh và tag.

**Ví dụ**:
```bash
git clone --mirror https://github.com/acme/app.git
cd app.git
git push --mirror https://git-codecommit.us-east-1.amazonaws.com/v1/repos/app
```

**Bẫy**: `git clone` thường chỉ checkout một nhánh; chỉ `--mirror` (hoặc fetch tất cả nhánh) mới mang đủ nhánh/tag. Ngoài ra pull request, issue trên GitHub **không** chuyển sang CodeCommit.

---

### Slide 17 · CodeCommit – Cross-Region Replication
![Slide 17](images/slide-0017.png)

**🎙️ Theo bài giảng**
- Dùng khi cần pull nhanh hơn cho dev toàn cầu hoặc làm backup (ví dụ us-east-1 sang eu-west-2).
- Push vào nhánh có sẵn hoặc tạo/xóa nhánh → CodeCommit phát event EventBridge (`referenceCreated`, `referenceUpdated`) → EventBridge kích hoạt một ECS task → task `git clone` repo nguồn rồi đẩy sang repo đích ở region khác. Có thể dùng CodeBuild thay ECS task.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeCommit repo thuộc **một region**. Không có replication tự động, nên bạn tự dựng bằng event-driven.
- Luồng: push → event `referenceUpdated` → EventBridge rule → chạy ECS (Fargate) task hoặc CodeBuild → `git clone --mirror` nguồn, `git push --mirror` sang repo đích ở region khác.
- Task cần IAM role có quyền pull ở nguồn và push ở đích.

**Ví dụ**: Team ở Tokyo và Frankfurt. Repo chính ở `ap-northeast-1`, bản sao ở `eu-central-1` để dev châu Âu clone nhanh và làm bản dự phòng khi region chính lỗi.

**Tình huống thi**: Cần bản sao repo CodeCommit ở region khác cho DR. → EventBridge + CodeBuild/ECS chạy mirror. Không có cờ "cross-region replication" để bật trong CodeCommit; AWS Backup/S3 CRR không áp dụng cho repo Git.

---

### Slide 18 · CodeCommit – Branch Security
![Slide 18](images/slide-0018.png)

**🎙️ Theo bài giảng**
- Đã cấp quyền push vào repo thì user push được vào mọi nhánh. Muốn hạn chế nhánh phải dùng **IAM policy** gắn cho user/group.
- Ví dụ: senior dev được push vào `production`; group junior gắn policy `Deny` có Condition khi push vào nhánh `main`/`prod`.
- Resource policy gắn thẳng vào repo CodeCommit **chưa được hỗ trợ**, nên chỉ làm được ở mức user/group trong IAM.

**➕ Bổ sung**
```json
{"Effect":"Deny","Action":["codecommit:GitPush","codecommit:MergePullRequestBy*"],
 "Resource":"*",
 "Condition":{"StringEqualsIfExists":{"codecommit:References":["refs/heads/main","refs/heads/prod"]},
              "Null":{"codecommit:References":"false"}}}
```

**Hiểu sâu hơn**
- Quyền `GitPush` áp cho cả repo. Để hạn chế theo nhánh, dùng condition key `codecommit:References` trong **IAM policy** (gắn user/group/role), vì CodeCommit không có resource policy hay branch protection như GitHub.
- `Null: codecommit:References = false` nghĩa là "chỉ áp khi request có nhắc đến reference". Cần thiết vì một số lệnh push không có reference.
- Chặn cả `MergePullRequestBy*` để không merge vào nhánh được bảo vệ bằng đường pull request.

**Ví dụ**: Junior được push mọi nhánh trừ `main`, `prod`. Gắn policy Allow chung + policy Deny ở trên cho group Junior (Deny luôn thắng Allow).

**Tình huống thi**: "Chỉ senior được merge vào `prod`, không dùng cách khác ngoài AWS." → IAM policy với `codecommit:References`. Resource policy trên repo là **sai** vì CodeCommit không hỗ trợ.

---

### Slide 19 · CodeCommit – Pull Request Approval Rules
![Slide 19](images/slide-0019.png)

**🎙️ Theo bài giảng**
- Đảm bảo chất lượng code: quy định một nhóm người được duyệt và số người tối thiểu phải duyệt trước khi merge (ví dụ pool 5 người, cần 2 người đồng ý).
- Người duyệt chỉ định bằng ARN của IAM principal (user, federated user, role, group...).
- Dùng **approval rule template** để áp tự động cho mọi PR vào các nhánh như dev, prod.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Approval rule: "PR vào nhánh X cần ≥ N người trong nhóm Y duyệt mới merge được".
- Approval rule template giúp áp dụng cùng quy tắc cho nhiều repo và nhánh (lọc theo tên nhánh), thay vì cấu hình từng PR.
- Người duyệt xác định bằng ARN, hỗ trợ wildcard cho role/federated user, ví dụ `arn:aws:sts::123456789012:assumed-role/Dev/*`.

**Ví dụ**: Template "prod-gate": cần 2 approval từ `arn:aws:iam::123456789012:group/...` hoặc role Senior. Áp cho mọi repo, nhánh `main` và `prod`.

**Tình huống thi**: Yêu cầu bắt buộc 2 reviewer trước khi merge vào `main` trên nhiều repo. → **Approval rule template** gắn với các repo. Làm thủ công từng PR không bảo đảm; IAM Deny cũng không đếm số approval.

---

## Bài: [DVA] CodePipeline - Overview

### Slide 20 · AWS CodePipeline
![Slide 20](images/slide-0020.png)

**🎙️ Theo bài giảng**
- Visual workflow tool điều phối CI/CD trong AWS.
- Source: CodeCommit, ECR, S3, hoặc ngoài AWS như Bitbucket, GitHub.
- Build: CodeBuild, Jenkins, CloudBees, TeamCity.
- Test: CodeBuild, Device Farm (app iOS/Android), tool bên thứ ba.
- Deploy: CodeDeploy, Beanstalk, CloudFormation, ECS, S3. Invoke: gọi Lambda hoặc Step Functions.
- Pipeline chia thành các *stage*; mỗi stage có action chạy tuần tự và/hoặc song song.
- Ví dụ: build → test → deploy staging → load test → (manual approval ở bất kỳ stage nào) → deploy prod.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Pipeline = các **stage** chạy tuần tự. Mỗi stage có nhiều **action**. Action cùng `RunOrder` chạy song song, `RunOrder` lớn hơn chạy sau.
- Giữa các stage có transition, có thể tắt tạm (disable transition) để chặn deploy.
- Mỗi lần chạy là một *execution*. Chế độ: Superseded (mặc định, bản mới thay bản đang chờ), Queued, Parallel.

**Ví dụ pipeline thực tế**: `Source (GitHub)` → `Build (CodeBuild)` → `DeployStaging (CloudFormation)` → `LoadTest (CodeBuild)` → `Approval` → `DeployProd (CodeDeploy)`.

**Tình huống thi**: Cần chạy unit test và security scan song song trong cùng stage. → hai action cùng `RunOrder` trong stage đó. Không cần hai pipeline.

**So sánh**: CodePipeline chỉ **điều phối**. Việc build là của CodeBuild, deploy là của CodeDeploy/CloudFormation. Đề hay hỏi "dịch vụ nào điều phối" → CodePipeline.

---

### Slide 21 · Technology Stack for CICD
![Slide 21](images/slide-0021.png)

(slide không được giảng riêng) Nhắc lại sơ đồ stack ở slide 10: Code (CodeCommit/GitHub), Build/Test (CodeBuild/Jenkins), Deploy (CodeDeploy/Beanstalk), tất cả được CodePipeline điều phối.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Slide nhắc lại bức tranh: CodePipeline ở giữa nối Source → Build → Deploy. Mỗi mũi tên là một **artifact** lưu trong S3 (xem slide 22).
- Nhờ tách vai, bạn thay từng mảnh được: đổi GitHub thành CodeCommit, hoặc CodeBuild thành Jenkins, mà pipeline vẫn giữ nguyên hình dạng.

---

### Slide 22 · CodePipeline – Artifacts
![Slide 22](images/slide-0022.png)

**🎙️ Theo bài giảng**
- Artifact là thứ sinh ra từ mỗi stage và được lưu trong **S3 bucket** để chuyển cho stage sau.
- Luồng: dev push vào CodeCommit → CodePipeline lấy code, tạo artifact đưa lên S3 → CodeBuild nhận artifact làm input (nên CodeBuild không cần truy cập thẳng CodeCommit) → build sinh artifact triển khai, lại lưu S3 → CodeDeploy nhận để deploy.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mỗi action có *input artifacts* và *output artifacts*. CodePipeline nén chúng, lưu vào **artifact store** (S3 bucket) và truyền tên artifact cho action tiếp theo.
- Vì thế CodeBuild không gọi CodeCommit trực tiếp; nó nhận `SourceArtifact` từ S3. Cũng nhờ vậy CodeBuild trong pipeline không cần quyền CodeCommit.
- Artifact được mã hóa: mặc định bằng aws/s3 managed key, hoặc customer managed KMS key (bắt buộc khi cross-account).

**Ví dụ** (tên artifact trong pipeline): `SourceArtifact` → CodeBuild → `BuildArtifact` → CodeDeploy.

**Tình huống thi**: Stage Deploy báo không tìm thấy file. → Kiểm tra stage Build có khai báo đúng `artifacts` trong `buildspec.yml` và pipeline có truyền đúng *output artifact name* làm input cho stage sau. Service role cần quyền S3 trên artifact bucket.

**Bẫy**: Artifact bucket nằm **cùng region** với pipeline (và mỗi region khác cần một bucket riêng).

---

### Slide 23 · CodePipeline – Troubleshooting
![Slide 23](images/slide-0023.png)

**🎙️ Theo bài giảng**
- Theo dõi thay đổi trạng thái pipeline/action/stage qua CloudWatch Events / EventBridge (ví dụ báo email khi pipeline fail hoặc stage bị cancel).
- Stage fail thì hiện trực quan trong console kèm thông tin lỗi.
- Pipeline không thực hiện được action (gọi CodeBuild, lấy code CodeCommit...) → kiểm tra **IAM service role** của CodePipeline.
- Muốn xem API call bị từ chối thì dùng CloudTrail.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Ba hướng khi pipeline có sự cố: (1) *Quan sát*: EventBridge event `CodePipeline Pipeline/Stage/Action Execution State Change`. (2) *Quyền*: service role của pipeline hoặc role của action. (3) *Audit*: CloudTrail để xem API nào bị `AccessDenied`.

**Ví dụ**: Báo Slack/email khi pipeline fail.
```json
{"source":["aws.codepipeline"],
 "detail-type":["CodePipeline Pipeline Execution State Change"],
 "detail":{"state":["FAILED"]}}
```
Target: SNS topic.

**Tình huống thi**: Pipeline fail ở stage Source với CodeCommit báo "không có quyền". → Sửa **service role của CodePipeline** (thiếu `codecommit:GetBranch`, `GetCommit`, `UploadArchive`...). Sửa quyền của developer là sai chỗ.

| Triệu chứng | Chỗ xem đầu tiên |
|---|---|
| Action không gọi được dịch vụ | Service role |
| Cần biết ai gọi API gì | CloudTrail |
| Muốn thông báo khi fail | EventBridge + SNS |

---

## Bài: [DVA] CodePipeline - Hands On - Prerequisite

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo lại ứng dụng Elastic Beanstalk `my first web app, Beanstalk`, platform Node.js managed, sample application, single instance, bỏ qua key pair.
- Tạo hai environment web server: một env dev và một env tên `prod`, cùng dùng sample app. CodePipeline sẽ deploy vào cả hai.
- **Gotcha:** nhớ xóa environment sau khi học xong, nếu không EC2 vẫn tính tiền.

**➕ Mẹo**
- Hai environment (dev, prod) giúp thực hành mô hình "deploy dev → duyệt → deploy prod".
- Xóa Beanstalk application sau demo để dừng phí EC2 và load balancer (nếu có).

---

## Bài: [DVA] CodePipeline - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo pipeline custom `MyFirstPipeline`, execution mode `Queued`, tạo mới **service role** (rất quan trọng để pipeline hoạt động), để mặc định artifact store và encryption key.
- Source provider có nhiều lựa chọn: CodeCommit, ECR, S3, Bitbucket, GitHub v1/v2, GitHub Enterprise Server, GitLab, GitLab self-managed. Thầy khuyên **GitHub (Version 2)**: tạo *connection* `MyGitHubConnection`, authorize AWS Connector for GitHub, cài GitHub App, khi trạng thái Available là dùng được.
- Chọn repo `my-nodejs-app`, nhánh `main`, output artifact format mặc định; trigger lọc "push vào branch main".
- Bỏ qua build; deploy provider là **AWS Elastic Beanstalk**, chọn application và environment dev.
- **Gotcha:** có thể phải vào service role của pipeline và attach thêm policy `AdministratorAccess-AWSElasticBeanstalk` (chỉ cho demo) vì thiếu quyền Beanstalk.
- Kết quả: môi trường dev đổi sang nền xanh (blue) sau khi deploy.
- Sửa pipeline: thêm stage `DeployToProd` gồm hai action tuần tự: **Manual approval** (tùy chọn SNS topic, URL review, comment) rồi deploy Beanstalk sang env `prod` với input là source artifact. Một stage chứa được nhiều action.
- Sửa `index.html` đổi màu sang đỏ, commit vào `main` → pipeline tự chạy → dev đỏ → dừng ở manual approval → duyệt ("Looks good in red") → prod được deploy và cũng đỏ.
- Tab pipeline history cho xem các lần chạy, thời gian, trạng thái, commit tương ứng.

**➕ Mẹo**
- Thiếu quyền ở một action: sửa **service role** của pipeline, không sửa quyền người dùng. Ngoài demo, hãy cấp quyền tối thiểu thay vì `AdministratorAccess-*`.
- Pipeline mode **Queued** giữ các lần chạy theo thứ tự; **Superseded** bỏ bản đang chờ khi có bản mới.
- Manual approval chỉ chặn đúng pipeline đó; các lần chạy khác có thể vẫn tiếp tục tùy execution mode.

---

## Bài: [DVA] CodePipeline - Extras

### Slide 24 · CodePipeline – Events vs. Webhooks vs. Polling
![Slide 24](images/slide-0024.png)

**🎙️ Theo bài giảng**
- **Events** (ưu tiên, mặc định): ví dụ commit mới trong CodeCommit sinh event EventBridge, rule đó start pipeline. Áp dụng cho mọi event trong AWS.
- Với GitHub: dùng **CodeStar Source Connection** (thực chất là một GitHub App nối GitHub với AWS), cũng chạy theo event và rất nhanh.
- **Webhook**: cách cũ hơn. CodePipeline mở một HTTP endpoint, script gửi payload đến đó thì pipeline chạy.
- **Polling**: pipeline định kỳ kiểm tra source. Không khuyến khích vì kém hiệu quả.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cách pipeline biết "có code mới":
  1. **Event-based** (khuyến nghị): nguồn phát event → EventBridge rule → `StartPipelineExecution`. Với GitHub/Bitbucket/GitLab dùng **CodeStar Connections** (nay gọi là CodeConnections).
  2. **Webhook**: CodePipeline sinh URL, hệ thống ngoài gọi vào.
  3. **Polling**: pipeline hỏi nguồn theo chu kỳ, chậm và tốn.
- Cũng có thể bắt đầu thủ công hoặc theo lịch (EventBridge Scheduler).

| | Event | Webhook | Polling |
|---|---|---|---|
| Độ trễ | Gần như ngay | Ngay | Theo chu kỳ |
| Hiệu quả | Cao | Cao | Thấp |
| Khuyến nghị | Có | Dùng khi cần | Không |

**Tình huống thi**: Pipeline đang polling CodeCommit, muốn giảm độ trễ và chi phí. → chuyển sang **EventBridge rule** (đây là mặc định khi tạo bằng console mới).

---

### Slide 25 · CodePipeline – Action Types Constraints for Artifacts
![Slide 25](images/slide-0025.png)

**🎙️ Theo bài giảng**
- Không cần học thuộc bảng, chỉ cần hiểu 3 cột đầu: owner, action type, provider.
- **Owner**: `AWS` (action của dịch vụ AWS), `ThirdParty` (GitHub, Alexa Skills Kit...), `Custom` (ví dụ Jenkins).
- **Action type** ứng với các giai đoạn: Source (S3, ECR, GitHub, CodeCommit); Build (CodeBuild, Jenkins); Test (CodeBuild, Device Farm, Jenkins); Approval (loại `Manual`); Invoke (Lambda, Step Functions); Deploy (S3, CloudFormation, CodeDeploy, Elastic Beanstalk, ECS, Service Catalog).
- Hai cột cuối (số input/output artifact hợp lệ) thầy bỏ qua.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mỗi action trong pipeline xác định bởi ba thuộc tính: **category** (Source/Build/Test/Deploy/Approval/Invoke), **owner** (AWS/ThirdParty/Custom), **provider** (CodeBuild, CodeDeploy, ...).
- Mỗi cặp category + provider chỉ cho một số lượng input/output artifact nhất định (ví dụ Source không có input, có 1 output). Thiết kế sai số artifact sẽ khiến pipeline lỗi khi tạo.

**Ví dụ**: Action Deploy lên Beanstalk: category `Deploy`, owner `AWS`, provider `ElasticBeanstalk`, cần 1 input artifact.

**Tình huống thi**: Cần gọi Lambda để chạy kiểm tra tùy chỉnh giữa hai stage. → action category **Invoke**, provider **Lambda**. Lambda phải gọi `PutJobSuccessResult` hoặc `PutJobFailureResult`, nếu không action treo đến timeout.

**Bẫy**: Jenkins là owner `Custom`/`ThirdParty` tùy cách tích hợp, không phải `AWS`.

---

### Slide 26 · CodePipeline – Manual Approval Stage
![Slide 26](images/slide-0026.png)

**🎙️ Theo bài giảng**
- Đây là điểm đã xuất hiện trong câu hỏi thi: owner là `AWS`, action type là `Manual`.
- Luồng: commit mới → pipeline chạy tới bước manual approval → gửi SNS topic (ra email) cho IAM user → user duyệt thì pipeline đi tiếp (CodeDeploy).
- User cần hai quyền: `GetPipeline*` (để xem pipeline và tìm bước approval) và `PutApprovalResult` trên action approval (để approve hoặc reject).

**➕ Bổ sung**
- Policy tối thiểu cho người duyệt: `codepipeline:GetPipeline`, `codepipeline:GetPipelineState`, `codepipeline:PutApprovalResult`, giới hạn resource tới `pipeline/stage/action`.

**Hiểu sâu hơn**
- Manual approval là một action chặn pipeline cho đến khi có người Approve/Reject (hoặc hết hạn, mặc định 7 ngày thì tính là fail).
- Khi tới action, CodePipeline có thể gửi thông báo đến SNS (kèm link review). Người duyệt dùng console hoặc API `PutApprovalResult`.
- Đặt trước stage nhạy cảm (prod), hoặc sau khi tạo CloudFormation change set để xem trước thay đổi.

**Ví dụ policy cho approver**:
```json
{"Effect":"Allow",
 "Action":["codepipeline:GetPipelineState","codepipeline:PutApprovalResult"],
 "Resource":"arn:aws:codepipeline:us-east-1:111122223333:MyPipeline/DeployProd/Approve"}
```

**Tình huống thi**: Chỉ nhóm Release Managers được duyệt deploy prod. → Thêm action Manual approval + IAM policy cấp `PutApprovalResult` **chỉ cho nhóm đó** trên ARN `pipeline/stage/action`. Cho tất cả dev quyền này là sai.

---

## Bài: CodePipeline - CloudFormation Integration

### Slide 27 · CodePipeline – CloudFormation as a Target
![Slide 27](images/slide-0027.png)

**🎙️ Theo bài giảng**
- CloudFormation là deploy action, deploy được mọi loại resource AWS (kể cả Lambda), bằng CloudFormation thuần, CDK hoặc SAM (thay thế cho CodeDeploy).
- Mẫu 1: template nằm trong CodeCommit → tạo **change set** → manual approval để kiểm tra → execute change set. Mẫu 2: deploy thẳng, không duyệt.
- **StackSets** tới nhiều account/region: action `CloudFormationStackSet` (tạo/cập nhật StackSet) và `CloudFormationStackInstances` (thêm account, OU, region).
- Cấu hình được: stack name, change set name, template input, parameter override, IAM role, action mode...

**➕ Bổ sung**

**Hiểu sâu hơn**
- CloudFormation action cho phép pipeline **tạo/cập nhật hạ tầng** (IaC) thay vì chỉ đưa code. Dùng cho Lambda, SAM, CDK (CDK synth ra template) hay bất kỳ resource nào.
- Mẫu an toàn: `CHANGE_SET_REPLACE` (tạo change set) → **Manual approval** (người xem change set sẽ đổi gì) → `CHANGE_SET_EXECUTE`.
- Action cần một **IAM role cho CloudFormation** (role mà stack dùng để tạo resource), tách khỏi service role của pipeline. Nếu template có IAM resource cần capability `CAPABILITY_IAM`/`CAPABILITY_NAMED_IAM`.

**Ví dụ**: Template `infra.yaml` trong CodeCommit. Stage 1 tạo change set, stage 2 approval, stage 3 execute. Prod chỉ đổi sau khi người duyệt thấy "Replacement: True" cho một DB và từ chối.

**Tình huống thi**: Muốn xem trước tác động trước khi cập nhật stack prod. → **change set + manual approval**. `CREATE_UPDATE` chạy ngay, không có bước xem trước.

**So sánh**: StackSets dùng để triển khai *cùng template* tới nhiều account/region. Một stack thường chỉ ở một account/region.

---

### Slide 28 · CodePipeline – CloudFormation Integration
![Slide 28](images/slide-0028.png)

**🎙️ Theo bài giảng**
- Ví dụ kiến trúc: CodeBuild build app và tạo `template.yaml` → CloudFormation mode `CREATE_UPDATE` dựng hạ tầng test (ví dụ ALB + ASG + EC2) → stage CodeBuild test qua HTTP vào ALB (functional/load test) → nếu ổn dùng `DELETE_ONLY` xóa stack test → một action `CREATE_UPDATE` nữa để deploy/cập nhật hạ tầng prod.
- Ý nghĩa: tạo và hủy hạ tầng ngay trong pipeline rất dễ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mẫu "môi trường test tạm": dựng hạ tầng thật → test → xóa để khỏi tốn tiền → deploy prod.
- Mỗi bước là một action CloudFormation với *action mode* khác nhau; test chạy bằng CodeBuild nhắm vào output của stack (ví dụ URL của ALB, truyền qua *output variables* hoặc parameter override).

**Ví dụ luồng**:
1. Build: tạo `template.yaml` + artifact.
2. `CREATE_UPDATE` stack `app-test`.
3. CodeBuild chạy `curl`/load test vào ALB của stack test.
4. `DELETE_ONLY` stack `app-test`.
5. `CREATE_UPDATE` stack `app-prod`.

**Tình huống thi**: Cần test tích hợp trên hạ tầng giống prod mà không giữ chi phí lâu dài. → tạo stack test trong pipeline, test, rồi `DELETE_ONLY`. Giữ môi trường test chạy 24/7 tốn tiền; test trên prod rủi ro.

**Bẫy**: Nếu stage test fail, bước xóa có thể không chạy, để lại stack. Hãy tính chuyện dọn dẹp (ví dụ dùng action xóa sau, hoặc cơ chế TTL).

---

### Slide 29 · CodePipeline – CloudFormation as a Target
![Slide 29](images/slide-0029.png)

**🎙️ Theo bài giảng**
- Nhóm change set: tạo hoặc thay change set, hoặc execute change set (dùng khi cần manual approval để kiểm tra trước).
- Nhóm stack: create/update stack, delete stack, replace failed stack.
- Override parameter: truyền một JSON object (nằm trong input artifact) ghi đè giá trị parameter. Static override dùng template configuration file; dynamic override dùng parameter truyền lúc runtime. Mọi parameter phải có trong template.

**➕ Bổ sung**
- Tên mode trong API: `CHANGE_SET_REPLACE`, `CHANGE_SET_EXECUTE`, `CREATE_UPDATE`, `DELETE_ONLY`, `REPLACE_ON_FAILURE`.

**Hiểu sâu hơn**
- *Action mode* quyết định CloudFormation làm gì:

| Mode | Làm gì |
|---|---|
| `CREATE_UPDATE` | Tạo stack nếu chưa có, cập nhật nếu có |
| `REPLACE_ON_FAILURE` | Nếu stack ở trạng thái failed thì xóa rồi tạo lại |
| `DELETE_ONLY` | Xóa stack |
| `CHANGE_SET_REPLACE` | Tạo (hoặc thay) change set |
| `CHANGE_SET_EXECUTE` | Chạy change set đã duyệt |

- *Parameter override*: ghi đè parameter template bằng JSON, ví dụ `{"InstanceType":"t3.small"}`. Dùng **`Fn::GetParam`** để lấy giá trị từ file JSON trong artifact (dynamic). Khác với *template configuration file* (static, nằm trong artifact).

**Ví dụ** (`ParameterOverrides`):
```json
{"ImageTag":{"Fn::GetParam":["BuildArtifact","build.json","tag"]},
 "Env":"prod"}
```

**Tình huống thi**: Cùng một template deploy dev và prod với kích thước khác nhau. → dùng parameter override hoặc template configuration file theo môi trường, không nhân đôi template.

---

## Bài: CodePipeline - Advanced

### Slide 30 · CodePipeline – Best Practices
![Slide 30](images/slide-0030.png)

**🎙️ Theo bài giảng**
- Một CodeDeploy deployment với nhiều deployment group chạy song song, thay vì tạo nhiều deployment riêng.
- Các action có cùng giá trị **RunOrder** thì chạy song song (build + test, hoặc deploy nhiều region).
- Mẫu phổ biến: deploy pre-prod, manual approval, rồi mới deploy prod.

**➕ Bổ sung**

**Hiểu sâu hơn**
- `RunOrder`: số nhỏ chạy trước; **cùng số = song song**. Ví dụ build (RunOrder 1) và static analysis (RunOrder 1) chạy cùng lúc, rồi deploy (RunOrder 2).
- Deploy multi-region: nhiều action cùng RunOrder trong một stage, mỗi action chọn region khác.
- Dùng *một CodeDeploy deployment với nhiều deployment group* khi cần cùng bản release cho nhiều nhóm, thay vì nhiều deployment rời nhau.

**Ví dụ**: Stage `Test` có `UnitTest` (RunOrder 1) và `SecurityScan` (RunOrder 1). Stage `Deploy` có `PreProd` (1) và `Approval` (2) và `Prod` (3).

**Tình huống thi**: Pipeline chạy chậm vì mỗi action chạy tuần tự. → đặt các action độc lập cùng RunOrder. Tạo thêm pipeline thì làm mất tính điều phối.

---

### Slide 31 · CodePipeline & EventBridge
![Slide 31](images/slide-0031.png)

**🎙️ Theo bài giảng**
- Mọi thay đổi trạng thái pipeline đều thành event EventBridge. Ví dụ CodeBuild fail thì invoke Lambda để chẩn đoán hoặc SNS báo email.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodePipeline phát event ở 3 mức: pipeline, stage, action, với các state như STARTED, SUCCEEDED, FAILED, CANCELED.
- Rule EventBridge lọc theo `state`, `pipeline`, `stage`, rồi gọi target: SNS, Lambda, SQS, Step Functions, hay một pipeline khác.

**Ví dụ**: Khi action `Build` FAILED, rule gọi Lambda để lấy log CodeBuild và gửi vào Slack.
```json
{"source":["aws.codepipeline"],
 "detail-type":["CodePipeline Action Execution State Change"],
 "detail":{"state":["FAILED"],"type":{"category":["Build"]}}}
```

**Tình huống thi**: "Thông báo cho nhóm khi bất kỳ stage deploy nào thất bại". → EventBridge rule (stage/action state change FAILED) → SNS. Không cần polling API.

---

### Slide 32 · CodePipeline – Invoke Action
![Slide 32](images/slide-0032.png)

**🎙️ Theo bài giảng**
- CodePipeline không tự gọi API tùy ý; muốn gọi REST API thì dùng action **Invoke** chạy Lambda, giúp mở rộng khả năng pipeline rất nhiều.
- Invoke cũng khởi động được state machine **Step Functions** (ghi DynamoDB, chạy ECS task, workflow nhiều bước), sau đó pipeline tiếp tục sang CodeBuild/CodeDeploy.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Pipeline chỉ gọi được các action có sẵn. Muốn thêm logic tùy ý (gọi API ngoài, kiểm tra, cập nhật ticket, ghi DynamoDB) thì dùng action **Invoke** với **Lambda** hoặc **Step Functions**.
- Lambda do pipeline gọi nhận `CodePipeline.job` trong event và **phải báo kết quả** bằng `PutJobSuccessResult`/`PutJobFailureResult`, không thì action treo.

**Ví dụ**:
```python
import boto3
cp = boto3.client('codepipeline')
def handler(event, ctx):
    job = event['CodePipeline.job']['id']
    try:
        # ... gọi API kiểm tra ...
        cp.put_job_success_result(jobId=job)
    except Exception as e:
        cp.put_job_failure_result(jobId=job,
            failureDetails={'type':'JobFailed','message':str(e)})
```

**Tình huống thi**: Cần gọi REST API nội bộ để xác nhận ticket change-request trước khi deploy. → action Invoke gọi Lambda. Manual approval là cho người, không tự gọi API.

---

### Slide 33 · CodePipeline – Multi Region
![Slide 33](images/slide-0033.png)

**🎙️ Theo bài giảng**
- Các action trong một pipeline có thể ở nhiều region (ví dụ deploy Lambda qua CloudFormation tới nhiều region từ một pipeline).
- Phải có **S3 artifact store ở mỗi region** có action. Service role của pipeline cần quyền đọc/ghi mọi bucket đó.
- Tạo pipeline bằng console thì dùng bucket mặc định; bằng CLI/SDK thì phải tự tạo bucket trước và cấp quyền.
- Khi action ở region khác tham chiếu input artifact, CodePipeline tự copy artifact sang artifact store của region đó.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Pipeline có "home region", nhưng từng action có thể chạy ở region khác. Mỗi region dùng đều cần **artifact bucket riêng** ở region đó (do CodePipeline copy artifact sang).
- Tạo bằng console thì AWS tự tạo bucket; với CLI/CloudFormation bạn khai `ArtifactStores` cho từng region.
- Service role phải có quyền đọc/ghi mọi bucket đó, và nếu dùng KMS key thì key cũng phải theo region.

**Ví dụ CloudFormation (rút gọn)**:
```yaml
ArtifactStores:
  - Region: us-east-1
    ArtifactStore: {Type: S3, Location: my-art-use1}
  - Region: eu-west-1
    ArtifactStore: {Type: S3, Location: my-art-euw1}
```

**Tình huống thi**: Deploy Lambda lên 3 region từ một pipeline. → Một pipeline, 3 action ở 3 region, mỗi region có artifact bucket. Không cần 3 pipeline; không dùng S3 CRR cho artifact.

---

### Slide 34 · CodePipeline – CloudFormation Multi Region
![Slide 34](images/slide-0034.png)

**🎙️ Theo bài giảng**
- Pipeline ở eu-west-1: CodeCommit → CodeBuild build code và sinh một template cho mỗi region (`template-eu-west-1.yaml`, `template-us-east-2.yaml`).
- Action CloudFormation ở eu-west-1 dùng template của region đó; action CloudFormation ở us-east-2 dùng `template-us-east-2.yaml`, được CodePipeline tự copy sang artifact store ở us-east-2 (phải tạo S3 bucket ở đó).
- Kết quả: Lambda được deploy ở cả hai region.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Vấn đề: một số resource (Lambda code bucket, AMI ID...) khác nhau theo region. Template phải tham chiếu tài nguyên **trong cùng region** với stack.
- Cách giải: CodeBuild sinh ra **một template (và package code) cho mỗi region**, đưa vào cùng output artifact. Mỗi action CloudFormation chọn file template của region mình.
- CodePipeline copy artifact sang bucket của từng region, nên action ở region đích đọc được local.

**Ví dụ**: `aws cloudformation package --template-file t.yaml --s3-bucket code-euw1 --region eu-west-1 --output-template-file template-eu-west-1.yaml`, rồi lặp lại cho `us-east-2`.

**Tình huống thi**: Deploy Lambda ở 2 region nhưng stack ở region B báo không thấy code S3. → code package phải nằm trong bucket **của region B**; dùng template riêng cho từng region.

---

### Slide 35 · CodePipeline – Cross-Account Deployments
![Slide 35](images/slide-0035.png)

**🎙️ Theo bài giảng**
- Muốn deploy từ account tooling sang dev/staging/prod mà không chia sẻ access key: pipeline và S3 artifact bucket ở tooling account; mỗi account đích có **deploy role** tin cậy role của pipeline. Pipeline assume role để lấy temporary credentials (ví dụ chạy CloudFormation).
- Cần thêm **customer-managed KMS key** và bucket policy để role ở account đích đọc được artifact.
- Có thể thêm manual approval trước khi deploy prod.

**➕ Bổ sung**
- Bẫy: artifact mã hóa bằng AWS managed key `aws/s3` thì account khác không dùng được; bắt buộc customer managed key kèm key policy cho account đích.

**Hiểu sâu hơn**
- Mô hình chuẩn: **tooling account** chứa pipeline + artifact bucket + KMS key. Mỗi account đích (dev/stg/prod) có **role** tin cậy account tooling. Pipeline assume role đó để chạy action (CloudFormation, CodeDeploy).
- Account đích cần đọc artifact trong bucket của tooling: bucket policy cho phép role đích, và KMS key policy cho phép role đích `kms:Decrypt`.
- Không dùng IAM user/access key chia sẻ; mọi thứ là role + temporary credentials.

**Ví dụ**: Trust policy ở role đích (account 222222222222):
```json
{"Effect":"Allow",
 "Principal":{"AWS":"arn:aws:iam::111111111111:role/CodePipelineServiceRole"},
 "Action":"sts:AssumeRole"}
```

**Tình huống thi**: Deploy sang account prod, action báo không giải mã được artifact. → artifact bị mã hóa bằng key `aws/s3`; chuyển sang **customer managed key** và thêm account prod vào key policy. Cấp access key cho pipeline là sai.

---

## Bài: CodeBuild - Overview

### Slide 36 · AWS CodeBuild
![Slide 36](images/slide-0036.png)

**🎙️ Theo bài giảng**
- CodeBuild là cách lấy source code rồi build/test nó (chi tiết từng ý ở các slide sau).

**➕ Bổ sung** (nội dung slide, không được giảng riêng)
- Dịch vụ CI fully managed, tự scale, không có hàng đợi build, không phải quản lý server.
- Biên dịch code, chạy test, tạo package phần mềm. Là lựa chọn thay cho Jenkins.
- Tính tiền theo phút compute (thời gian build). Dùng Docker bên dưới để build lặp lại được; dùng image dựng sẵn hoặc image tự tạo.
- Bảo mật: KMS mã hóa artifact, IAM cho quyền, VPC cho network, CloudTrail ghi log API call.

**Hiểu sâu hơn**
- "Không có hàng đợi build" nghĩa là mỗi build chạy trong container riêng, được cấp sẵn; số build đồng thời bị giới hạn bởi quota service (có thể xin tăng).
- Vì tính phí theo phút build, không có build thì không tốn tiền, khác Jenkins phải giữ máy chạy.

**Ví dụ**: Team nhỏ build 200 lần/ngày, mỗi lần 3 phút trên `general1.small`. Không phải chạy EC2 24/7, chỉ trả cho 600 phút build.

**Tình huống thi**: "Cần dịch vụ build không phải quản lý server, scale theo số commit." → **CodeBuild**. Jenkins trên EC2 hay Beanstalk đều vẫn phải quản lý.

| | CodeBuild | CodePipeline |
|---|---|---|
| Vai trò | Chạy lệnh build/test | Điều phối nhiều stage |
| Tính phí | Theo phút build | Theo pipeline hoạt động |

---

### Slide 37 · AWS CodeBuild
![Slide 37](images/slide-0037.png)

**🎙️ Theo bài giảng**
- Source: CodeCommit, S3, Bitbucket, GitHub. Lệnh build nằm trong file **`buildspec.yml`**. Thi hay hỏi đúng tên file này và nó phải nằm ở **root** của source. (Cũng có thể gõ lệnh trực tiếp trong console, nhưng best practice là dùng file.)
- Log lưu ở S3 và CloudWatch Logs; Metrics cho thống kê build; EventBridge phát hiện build lỗi để báo; CloudWatch alarm khi lỗi quá nhiều.
- Build project có thể định nghĩa trong CodeBuild hoặc trong CodePipeline; CodePipeline cũng gọi được project CodeBuild có sẵn.

**➕ Bổ sung**

**Hiểu sâu hơn**
- `buildspec.yml` nằm ở **root** source (mặc định). Có thể đổi tên/đường dẫn bằng cách khai *buildspec override* trong project hoặc lệnh `start-build`.
- Log: CloudWatch Logs (mặc định bật) và S3 tùy chọn. EventBridge nhận event `CodeBuild Build State Change`; CloudWatch metrics (`Builds`, `FailedBuilds`, `Duration`) dùng cho alarm.

**Ví dụ**: Báo khi build fail:
```json
{"source":["aws.codebuild"],
 "detail-type":["CodeBuild Build State Change"],
 "detail":{"build-status":["FAILED"]}}
```

**Tình huống thi**: Build fail với "YAML_FILE_ERROR: stat buildspec.yml: no such file". → file chưa nằm ở root (hoặc tên sai). Chuyển file về root hoặc khai buildspec path trong project.

**Bẫy**: `buildspec.yml` và `appspec.yml` (CodeDeploy) là hai file khác nhau. Một cái cho build, một cái cho deploy.

---

### Slide 38 · CodeBuild – Supported Environments
![Slide 38](images/slide-0038.png)

**🎙️ Theo bài giảng**
- Image dựng sẵn cho Java, Ruby, Python, Go, Node.js, Android, .NET Core, PHP.
- Ngôn ngữ khác thì tự mở rộng Docker image (bạn tự lo môi trường).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Môi trường build = một Docker image chạy trong container. Có **curated image** do AWS bảo trì (Amazon Linux/Ubuntu kèm runtime), hoặc **custom image** từ ECR/Docker Hub.
- Chọn *compute type* (small/medium/large...) theo CPU/RAM cần thiết. Muốn build Docker image bên trong CodeBuild thì bật **privileged mode**.

**Ví dụ**: Dự án Rust không có trong danh sách runtime dựng sẵn → tạo Docker image có Rust, đẩy lên ECR, chỉ định làm environment image. Service role của CodeBuild cần quyền pull ECR.

**Tình huống thi**: Cần build với phiên bản tool riêng không có trong image AWS. → **custom Docker image** trong ECR, hoặc cài ở phase `install`. Không cần dựng EC2 riêng.

**Bẫy**: Chạy `docker build` trong CodeBuild báo "Cannot connect to the Docker daemon" → chưa bật **privileged mode**.

---

### Slide 39 · CodeBuild – How it Works
![Slide 39](images/slide-0039.png)

**🎙️ Theo bài giảng**
- CodeBuild lấy code (ví dụ từ CodeCommit), dựng một container từ Docker image (do AWS đóng gói hoặc image của bạn), nạp source + `buildspec.yml` và chạy các lệnh trong đó.
- Có thể **cache** file (dependency) vào S3 để build sau nhanh hơn (tùy chọn).
- Log ra CloudWatch Logs và S3 (nếu bật). Artifact tạo ra được lấy khỏi container, mã hóa và đưa vào S3.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Trình tự: nhận trigger → provision container từ image → tải source (và cache nếu có) → chạy phase theo `buildspec.yml` → upload artifact + log → hủy container. Môi trường **không giữ trạng thái** giữa các build.
- Vì container luôn mới, dependency phải cài lại mỗi lần. Cache S3 (hoặc local cache) giảm thời gian tải.

**Ví dụ**: Build npm mất 4 phút, trong đó `npm ci` 2 phút. Bật cache `node_modules` → build sau chỉ còn khoảng 2,5 phút.

**Tình huống thi**: Build lặp tải lại dependency và quá chậm. → bật **cache** (S3 hoặc local) trong project + khai `cache.paths` trong buildspec. Tăng kích thước compute chỉ giúp một phần.

**Bẫy**: Artifact không tự có; chỉ file khai trong `artifacts` mới được upload.

---

### Slide 40 · CodeBuild – buildspec.yml
![Slide 40](images/slide-0040.png)

**🎙️ Theo bài giảng**
- `env`: biến môi trường, gồm `variables` (plain text), `parameter-store` (SSM Parameter Store), `secrets-manager` (Secrets Manager). Không để mật khẩu plain text trong file.
- `phases`: `install` (cài package cần thiết), `pre_build` (lệnh trước build), `build` (lệnh build chính), `post_build` (hoàn tất, ví dụ đóng zip).
- `artifacts`: file nào trong container được đẩy lên S3 (có mã hóa).
- `cache`: file dependency cache lên S3.
- Điều cần nhớ nhất: tên file và vị trí.

**➕ Bổ sung**
```yaml
version: 0.2
env:
  parameter-store: { DB_PASS: /app/db/pass }
phases:
  install:   { commands: [npm ci] }
  build:     { commands: [npm test, npm run build] }
artifacts:
  files: ['**/*']
  base-directory: dist
cache:
  paths: ['node_modules/**/*']
```

**Hiểu sâu hơn**
- Thứ tự phase: `install` → `pre_build` → `build` → `post_build`. Nếu `install`, `pre_build` hoặc `build` fail thì build dừng (`post_build` vẫn có thể chạy tùy cấu hình); `post_build` chạy cả khi `build` fail trừ khi dừng sớm.
- `env.variables`: plain text. `env.parameter-store`: lấy từ SSM Parameter Store. `env.secrets-manager`: lấy từ Secrets Manager (`secret-id:json-key`). Service role cần quyền đọc tương ứng.
- `artifacts.files` + `base-directory` quyết định gì được lưu. `reports` khai báo test report.

**Ví dụ lấy secret**:
```yaml
env:
  secrets-manager:
    DB_PASS: prod/db:password
```

**Tình huống thi**: Cần dùng mật khẩu DB trong build mà không lộ trong repo/log. → Secrets Manager hoặc Parameter Store (SecureString) trong `env`. Để plain text trong `variables` là sai.

| | Parameter Store | Secrets Manager |
|---|---|---|
| Xoay vòng tự động | Không | Có |
| Chi phí | Standard miễn phí | Tính theo secret |

---

### Slide 41 · CodeBuild – Local Build
![Slide 41](images/slide-0041.png)

**🎙️ Theo bài giảng**
- Khi cần troubleshoot sâu hơn log: chạy CodeBuild trên máy bằng **CodeBuild Agent**, cần cài Docker, để tái hiện build và xem lỗi.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Local build dùng **CodeBuild agent** (một Docker image do AWS cung cấp) chạy trên laptop. Bạn test `buildspec.yml` mà không phải commit, chờ pipeline, tiết kiệm thời gian debug.
- Cần Docker và script `codebuild_build.sh`; truyền biến môi trường, artifact ra thư mục local.

**Ví dụ**:
```bash
./codebuild_build.sh -i aws/codebuild/standard:7.0 -a ./out -s .
```

**Tình huống thi**: Build lỗi khó đoán, log CloudWatch không đủ. → chạy CodeBuild local để lặp nhanh. Không cần tạo EC2 để tái hiện.

**Bẫy**: Local build không dùng service role của project, nên lỗi quyền AWS có thể chỉ xuất hiện trên cloud (cần truyền credential riêng).

---

### Slide 42 · CodeBuild – Inside VPC
![Slide 42](images/slide-0042.png)

**🎙️ Theo bài giảng**
- Mặc định container CodeBuild chạy **ngoài VPC** của bạn nên không chạm được tài nguyên trong VPC.
- Khai báo VPC ID, subnet IDs, security group IDs để CodeBuild truy cập RDS, ElastiCache, EC2, ALB nội bộ (ví dụ RDS trong private subnet).
- Use case: integration test, query dữ liệu, gọi internal load balancer.

**➕ Bổ sung**
- Muốn CodeBuild trong VPC còn tải package từ internet thì subnet cần đường ra NAT.

**Hiểu sâu hơn**
- Mặc định CodeBuild chạy ở mạng do AWS quản lý, nên không thể kết nối private resource trong VPC của bạn. Khi cấu hình VPC, CodeBuild tạo ENI trong subnet bạn chọn.
- Dùng **private subnet** (có NAT gateway để ra internet tải package, hoặc VPC endpoint cho S3/ECR/CloudWatch Logs). Public subnet không cho build ra internet vì ENI không có public IP.

**Ví dụ**: Integration test cần truy vấn RDS ở private subnet. Khai VPC, 2 subnet private, security group được RDS SG cho phép port 5432.

**Tình huống thi**: Build trong VPC không tải được npm package/không ghi được log. → thiếu đường ra: thêm **NAT gateway** hoặc VPC endpoints. Đặt vào public subnet không giải quyết.

---

## Bài: [DVA] CodeBuild - Hands On Part 1

### Các bước demo chính
**🎙️ Theo bài giảng**
- Mục tiêu demo: dùng CodeBuild không để build mà để kiểm tra chữ "Congratulations" vẫn còn trong trang web mỗi lần deploy.
- Tạo project `MyFirstBuild`. Source: GitHub (kết nối OAuth, authorize CodeSuite), repo `my-nodejs-app`, nhánh `main`. Bật rebuild khi có code push (webhook), Single build, filter event `PUSH` (có thể chọn thêm Pull Request, Release).
- Environment: Managed image, Ubuntu, runtime Standard, image `standard:7.0`; tạo service role `CodeBuildDemoServiceRole`.
- Additional configuration: **Timeout** mặc định 1 giờ (có thể giảm, ví dụ 10 phút); mục **VPC**; compute size (ví dụ 3 GB RAM, 2 vCPU); biến môi trường.
- Buildspec: dùng file `buildspec.yml` ở root source. Artifacts và logs (CloudWatch Logs/S3) là tùy chọn.
- Chạy build lần đầu **thất bại như dự kiến** vì repo chưa có `buildspec.yml`.

**➕ Mẹo**
- Source GitHub qua webhook/CodeConnections; build tự chạy khi push là cách thay cho polling.
- Service role của CodeBuild phải có quyền ghi CloudWatch Logs; thiếu quyền thì build chạy nhưng không thấy log.
- Timeout mặc định 60 phút; đặt thấp hơn giúp build treo không tốn tiền.

---

## Bài: [DVA] CodeBuild - Hands On Part 2

### Các bước demo chính
**🎙️ Theo bài giảng**
- Thêm `buildspec.yml` vào repo GitHub: `version: 0.2`, phase `install` dùng runtime nodejs, các phase `pre_build`, `build`, `post_build` chủ yếu `echo`. Test thật nằm ở phase build: `grep -Fq "Congratulations" index.html`. Có chữ thì pass, không thì fail.
- Commit lên `main` → build tự chạy nhờ webhook GitHub → CodeBuild (submitter là GitHub-Hookshot).
- Phase details gồm: submitted, queued, provisioning, download_source, install, pre_build, build, post_build, upload_artifacts, finalizing, complete. Log đầy đủ ở CloudWatch Logs; log cho biết file yaml có mấy phase và mấy lệnh mỗi phase.
- Tích hợp CodePipeline: xóa webhook event ở primary source của project để CodePipeline là bên kích hoạt build. Thêm stage `TestCode` trước Deploy, action `CodeBuildTest`, provider CodeBuild, input `SourceArtifact`, project `MyFirstBuild`, output `OutputOfTest`.
- Thử đổi "Congratulations" thành "horrible": build **fail** ở lệnh grep, pipeline dừng ở stage test nên thay đổi **không** được deploy. Sửa lại có "Congratulations" thì build pass và deploy tiếp sang Beanstalk dev (submitter lúc này là CodePipeline).
- Ý nghĩa: toàn bộ test và deploy tự chạy sau mỗi commit.

**➕ Mẹo**
- Khi đưa CodeBuild vào CodePipeline, tắt webhook của project để tránh build chạy hai lần.
- Exit code khác 0 của một lệnh trong `build` làm phase fail, nên `grep -q` là cách kiểm tra đơn giản.
- Test fail ở stage trước thì pipeline dừng, đây là lý do chính để thêm stage test trước Deploy.

---

## Bài: CodeBuild - Advanced

### Slide 43 · CodeBuild – Environment Variables
![Slide 43](images/slide-0043.png)

**🎙️ Theo bài giảng**
- **Default**: AWS cung cấp sẵn cho mọi build (`AWS_DEFAULT_REGION`, `CODEBUILD_BUILD_ARN`, `CODEBUILD_BUILD_ID`, `CODEBUILD_BUILD_IMAGE`...).
- **Custom static**: định nghĩa lúc tạo project, có thể override khi gọi API `start-build`.
- **Custom dynamic**: lấy giá trị từ **SSM Parameter Store** hoặc **Secrets Manager** lúc runtime (cho giá trị bí mật).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Ba loại biến: *default* (`CODEBUILD_*`, có sẵn), *custom plaintext* (khai trong project hoặc override khi `start-build`), và *custom từ Parameter Store/Secrets Manager* (lấy lúc build).
- Biến bí mật nên đặt ở Parameter Store/Secrets Manager, không đặt plaintext.

**Ví dụ**:
```bash
aws codebuild start-build --project-name app   --environment-variables-override name=STAGE,value=prod,type=PLAINTEXT
```

**Tình huống thi**: Cần API key cho bước build, không để trong repo hay trong cấu hình project dưới dạng text. → `type=PARAMETER_STORE` (SecureString) hoặc `SECRETS_MANAGER`, và cấp quyền cho service role.

**Bẫy**: Khai `PLAINTEXT` cho mật khẩu thì lộ trong console/API của project.

---

### Slide 44 · CodeBuild – Security
![Slide 44](images/slide-0044.png)

**🎙️ Theo bài giảng**
- CodeBuild có **service role** để thay bạn truy cập AWS: tải code CodeCommit, lấy tham số SSM, upload artifact S3, lấy secret Secrets Manager, ghi CloudWatch Logs...
- Mã hóa in transit và at rest cho cache, log; artifact đầu ra được mã hóa nên cần quyền KMS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Service role là role CodeBuild assume khi chạy. Mọi quyền AWS trong build (đẩy ECR, ghi S3, đọc secret) đến từ role này, không từ người bấm build.
- Artifact và cache có thể mã hóa bằng KMS (mặc định `aws/s3`; dùng CMK nếu cần chia sẻ cross-account). Service role cần `kms:Decrypt/GenerateDataKey` tương ứng.

**Ví dụ policy tối thiểu cho push image**:
```json
{"Effect":"Allow",
 "Action":["ecr:GetAuthorizationToken","ecr:BatchCheckLayerAvailability",
           "ecr:PutImage","ecr:InitiateLayerUpload","ecr:UploadLayerPart",
           "ecr:CompleteLayerUpload"],
 "Resource":"*"}
```

**Tình huống thi**: Build không đẩy được image lên ECR (AccessDenied). → bổ sung quyền ECR vào **service role của CodeBuild**. Sửa quyền developer là sai.

---

### Slide 45 · CodeBuild – Build Badges
![Slide 45](images/slide-0045.png)

**🎙️ Theo bài giảng**
- Huy hiệu pass/fail sinh động theo trạng thái build gần nhất (ví dụ hiện trong comment của pull request CodeCommit), truy cập qua URL công khai.
- Hỗ trợ CodeCommit, GitHub, Bitbucket, ở mức nhánh (branch).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Badge là ảnh SVG phản ánh trạng thái build mới nhất của một nhánh. Bật trong project, copy URL, nhúng vào README hoặc comment PR.
- URL badge công khai, không cần đăng nhập, nên đừng dùng nếu trạng thái build là thông tin nhạy cảm.

**Ví dụ**: README có `![build](https://codebuild.us-east-1.amazonaws.com/badges?uuid=...)` hiện "passing" hoặc "failing".

**Tình huống thi**: Muốn hiện trạng thái build trên PR/README cho team. → **Build badge**. Không cần tự dựng dashboard.

---

### Slide 46 · CodeBuild – Triggers
![Slide 46](images/slide-0046.png)

**🎙️ Theo bài giảng**
- Các cách kích hoạt: CodeCommit → EventBridge → CodeBuild trực tiếp; CodeCommit → EventBridge → Lambda → gọi API CodeBuild; GitHub → webhook → CodeBuild.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeBuild có thể được kích hoạt theo nhiều cách: CodePipeline action, webhook (GitHub/Bitbucket), EventBridge rule (có cả lịch cron), gọi API `StartBuild` từ Lambda/CLI.
- Qua EventBridge, target có thể là CodeBuild trực tiếp, hoặc Lambda để thêm logic trước khi gọi `StartBuild`.

**Ví dụ**: Chạy build đêm (nightly): EventBridge schedule `cron(0 17 * * ? *)` → target CodeBuild project.

**Tình huống thi**: Cần build theo lịch hằng đêm, không gắn với commit. → **EventBridge schedule** → CodeBuild. Không cần EC2 với crontab.

---

### Slide 47 · CodeBuild – Validate Pull Requests
![Slide 47](images/slide-0047.png)

**🎙️ Theo bài giảng**
- Mục tiêu: test code của PR trước khi merge, giữ chất lượng và tránh xung đột. Kết quả hiện qua badge trên PR.
- Luồng: tạo PR (ví dụ merge nhánh development vào production) → PR được tạo/cập nhật sinh event EventBridge → (1) Lambda comment lên PR rằng build bắt đầu; (2) CodeBuild chạy test trên code của PR. Kết quả build đi vào EventBridge → Lambda parse event rồi comment kết quả lên PR.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mục tiêu: reviewer thấy PR đã qua build/test **trước khi** bấm merge.
- Hai nhánh xử lý song song khi PR tạo/cập nhật: (1) Lambda comment "đã bắt đầu build" (2) CodeBuild chạy test với commit của PR. Khi build xong, event `Build State Change` → Lambda comment kết quả lên PR (`PostCommentForPullRequest`).
- CodeBuild cần biết commit nào để build: truyền `sourceVersion` là commit ID/PR source.

**Tình huống thi**: Muốn PR vào `main` luôn chạy test và hiện kết quả trên PR. → EventBridge (PR state change) → CodeBuild + Lambda comment kết quả. Chạy test sau khi merge thì lỗi đã vào `main`.

---

### Slide 48 · CodeBuild – Validate Pull Requests
![Slide 48](images/slide-0048.png)

**🎙️ Theo bài giảng**
- Ví dụ trực quan: comment "build started" ở dưới, rồi comment "build failed" ở trên; với PR pass thì comment báo CodeBuild pass nên merge được vào master an toàn.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Slide minh họa kết quả cuối: comment tự động trên PR cho biết build bắt đầu, rồi pass/fail. Với người review, chỉ cần nhìn comment mới nhất là biết có an toàn để merge không.
- Có thể kết hợp **approval rule template** để PR không merge được khi chưa đủ duyệt, và badge để hiển thị trạng thái.

**Tình huống thi**: Hai yêu cầu: PR phải qua test tự động và cần 2 người duyệt. → CodeBuild validate PR (qua EventBridge/Lambda) + approval rule template. Mỗi cơ chế giải quyết một phần.

---

### Slide 49 · CodeBuild – Test Reports
![Slide 49](images/slide-0049.png)

**🎙️ Theo bài giảng**
- Trên UI CodeBuild có **report group / test report** hiển thị tỷ lệ pass (ví dụ 75%), nên không phải đọc log để biết test nào lỗi.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Không có test report thì muốn biết test nào fail phải đọc log dài. Report group gom kết quả theo từng test case, có lịch sử theo thời gian.
- Report group lưu kết quả của nhiều build; report là một lần chạy. Có thể xuất raw data sang S3.

**Ví dụ**: Một build chạy 200 test, 150 pass (75%). Console liệt kê từng test fail kèm thông báo lỗi.

**Tình huống thi**: Team muốn xem xu hướng test fail qua nhiều build mà không đọc log. → **CodeBuild test reports (report groups)**. Dùng CloudWatch Logs Insights cũng được nhưng không có giao diện test case sẵn.

---

### Slide 50 · CodeBuild – Test Reports
![Slide 50](images/slide-0050.png)

**🎙️ Theo bài giảng**
- Báo cáo chứa chi tiết các test chạy trong build (unit test, configuration test, functional test), tạo bằng bất kỳ framework nào xuất được file report.
- Định dạng CodeBuild hiểu: JUnit XML, NUnit XML, NUnit3 XML, Cucumber JSON, TestNG XML, Visual Studio TRX.
- Khai báo mục `reports` (report group) trong `buildspec.yml`, chỉ ra vị trí file report; kết quả tự hiện trong CodeBuild.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Bạn không viết test bằng CodeBuild; test chạy bằng framework của mình (JUnit, pytest, Jest...) rồi xuất file report theo định dạng hỗ trợ. CodeBuild chỉ **đọc file** đó.
- Khai trong `buildspec.yml` mục `reports`.

**Ví dụ**:
```yaml
reports:
  unit-tests:
    files: ['junit.xml']
    base-directory: reports
    file-format: JUNITXML
```

**Tình huống thi**: Test chạy xong nhưng không thấy báo cáo trong CodeBuild. → thiếu mục `reports` trong buildspec hoặc sai `file-format`/đường dẫn. Service role cần quyền `codebuild:CreateReportGroup`, `CreateReport`, `UpdateReport`, `BatchPutTestCases`.

---

## Bài: [DVA] CodeDeploy - Overview

### Slide 51 · AWS CodeDeploy
![Slide 51](images/slide-0051.png)

**🎙️ Theo bài giảng**
- Dịch vụ tự động hóa việc deploy: nâng ứng dụng từ v1 lên v2.
- Đích: **EC2 instances / on-premises servers** (cùng phương pháp), **Lambda**, **ECS**.
- Hỗ trợ rollback tự động khi deploy lỗi hoặc có alarm kích hoạt.
- Điều chỉnh tốc độ: OneAtATime, HalfAtATime, AllAtOnce, blue/green, hoặc cấu hình tùy chỉnh.
- File **`appspec.yml`** định nghĩa cách deployment diễn ra.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeDeploy lo phần "đưa bản mới lên đích và kiểm soát rủi ro". Nó không build. Input là **revision** (bundle từ S3 hoặc GitHub) kèm `appspec`.
- Thuật ngữ: *application* (tên logic) → *deployment group* (tập đích: tag EC2, ASG, ECS service, Lambda alias) → *deployment configuration* (tốc độ) → *deployment* (một lần chạy).
- Tự rollback khi deploy lỗi hoặc alarm CloudWatch kích hoạt.

**Ví dụ**: App `shop` có hai group: `staging` và `prod`. Cùng revision, config `HalfAtATime` ở staging, `OneAtATime` ở prod.

**Tình huống thi**: Cần deploy lên EC2 và on-premises bằng một dịch vụ. → CodeDeploy (có agent chạy trên cả hai). Beanstalk chỉ lo môi trường Beanstalk.

| | EC2/on-prem | Lambda | ECS |
|---|---|---|---|
| Cần agent | Có | Không | Không |
| Kiểu deploy | In-place, blue/green | Canary/Linear/AllAtOnce | Blue/green |
| appspec | YAML (hooks, files) | YAML/JSON | YAML/JSON |

---

### Slide 52 · CodeDeploy – EC2/On-premises Platform
![Slide 52](images/slide-0052.png)

**🎙️ Theo bài giảng**
- Hai kiểu: **in-place** và **blue/green**. Bắt buộc cài **CodeDeploy agent** trên instance, vì agent là thứ thực hiện việc cập nhật.
- Tốc độ: `AllAtOnce` (nhanh nhất, downtime nhiều nhất); `HalfAtATime` (giảm 50% capacity); `OneAtATime` (chậm nhất, ảnh hưởng availability thấp nhất); hoặc custom.

**➕ Bổ sung**

**Hiểu sâu hơn**
- **In-place**: cập nhật ngay trên instance hiện có, instance bị gỡ khỏi LB tạm thời. Ít tốn tài nguyên nhưng giảm capacity khi deploy, rollback phải deploy lại.
- **Blue/green**: dựng nhóm mới, chuyển traffic, giữ nhóm cũ để rollback nhanh. Tốn gấp đôi tài nguyên trong lúc chuyển.
- Deployment config EC2 tính theo *số instance healthy tối thiểu*. In-place hỗ trợ cả On-premises; blue/green EC2 **không** áp dụng cho on-premises.

**Tình huống thi**: Ứng dụng cần rollback gần như tức thì và không giảm capacity khi deploy. → **Blue/green** (traffic quay lại nhóm cũ). In-place rollback chậm vì phải deploy lại bản cũ.

---

### Slide 53 · CodeDeploy – In-Place Deployment
![Slide 53](images/slide-0053.png)

**🎙️ Theo bài giảng**
- Ví dụ HalfAtATime với 4 instance chạy v1: agent dừng app trên 2 instance, nâng lên v2; xong rồi làm nửa còn lại.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Với `HalfAtATime`, 4 instance: bước 1 gỡ 2 instance khỏi LB (nếu có), dừng app, cài v2, start, kiểm tra, đưa trở lại. Bước 2 làm 2 instance còn lại. Trong lúc đó chỉ có 50% capacity.
- Nếu một bước fail, CodeDeploy dừng, có thể auto rollback.

**Tình huống thi**: Ứng dụng nhạy cảm với availability, vẫn dùng in-place. → `OneAtATime` (chậm nhất, mất ít capacity nhất). `AllAtOnce` nhanh nhưng có downtime.

**Bẫy**: Deployment in-place trên instance **không có** LB thì không có bước chặn traffic; ứng dụng có thể bị lỗi trong lúc cập nhật.

---

### Slide 54 · CodeDeploy – Blue-Green Deployment
![Slide 54](images/slide-0054.png)

**🎙️ Theo bài giảng**
- ALB trỏ tới ASG chạy v1. Tạo ASG mới (thủ công hoặc CodeDeploy tự tạo) chạy v2 song song; load balancer chuyển sang v2; v1 bị gỡ.
- Gọi là blue/green vì instance mới được dựng lên còn instance cũ bị terminate.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Blue = đang chạy v1 (nhận traffic). Green = nhóm mới v2. CodeDeploy tạo/nhận green, chạy hook, đăng ký vào ALB target group, rút blue ra.
- Rollback chỉ là chuyển traffic về blue (còn giữ trong thời gian chờ).
- Với EC2, dùng **ASG copy tự động** hoặc chọn instance sẵn có theo tag.

**Tình huống thi**: Muốn zero-downtime và rollback nhanh khi deploy lên EC2 có ALB. → CodeDeploy **blue/green** với ALB. Elastic Beanstalk "immutable" cũng tương tự, nhưng câu hỏi về CodeDeploy thì chọn blue/green.

| | In-place | Blue/green |
|---|---|---|
| Hạ tầng mới | Không | Có (ASG mới) |
| Rollback | Deploy lại bản cũ | Chuyển traffic về |
| Chi phí tạm thời | Thấp | Cao hơn |

---

### Slide 55 · CodeDeploy Agent
![Slide 55](images/slide-0055.png)

**🎙️ Theo bài giảng**
- Agent phải chạy trên EC2 như điều kiện tiên quyết. Cài bằng lệnh Linux, hoặc cài/cập nhật tự động qua **Systems Manager** nếu instance do SSM quản lý.
- Instance profile cần quyền đọc **S3**, nơi lưu application revision mà agent tải về để nâng v1 lên v2.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Agent là tiến trình trên instance, **kéo** (poll) lệnh deploy từ CodeDeploy, tải revision từ S3/GitHub, chạy hook theo `appspec`. Instance không cần nhận kết nối vào từ CodeDeploy.
- Điều kiện: instance profile có quyền đọc bucket S3 chứa revision; instance ra được endpoint CodeDeploy (internet/NAT/VPC endpoint).
- Cài tự động qua **SSM Distributor/State Manager** và cập nhật định kỳ.

**Ví dụ**:
```bash
sudo yum install -y ruby wget
wget https://aws-codedeploy-us-east-1.s3.us-east-1.amazonaws.com/latest/install
chmod +x install && sudo ./install auto
sudo systemctl status codedeploy-agent
```

**Tình huống thi**: Deployment kẹt ở "Pending"/không có lifecycle event chạy. → agent chưa chạy hoặc instance thiếu quyền S3/không ra được internet. ECS và Lambda **không cần** agent.

---

### Slide 56 · CodeDeploy – Lambda Platform
![Slide 56](images/slide-0056.png)

**🎙️ Theo bài giảng**
- CodeDeploy tự động dịch chuyển traffic giữa các version Lambda dưới một **alias** (ví dụ alias `PROD` từ v1 sang v2). Tích hợp sẵn trong **SAM**.
- **Linear**: tăng đều mỗi N phút (ví dụ `LambdaLinear10PercentEvery3Minutes`: 10%, 20%, 30%... đến 100%).
- **Canary**: một phần nhỏ traffic sang v2 trong một khoảng thời gian rồi chuyển hết (ví dụ `LambdaCanary10Percent5Minutes`, `10Percent30Minutes`).
- **AllAtOnce**: chuyển ngay, không có thời gian kiểm tra.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeDeploy không sửa code Lambda; nó **dịch chuyển trọng số alias** giữa hai version. Alias `PROD` trỏ v1 100% → dần v2 → 100%.
- Có thể gắn **CloudWatch alarm** và **hook** (Lambda) kiểm tra; fail thì tự rollback alias về v1.

| Kiểu | Ví dụ | Hành vi |
|---|---|---|
| Canary | `LambdaCanary10Percent5Minutes` | 10% trong 5 phút, rồi 100% |
| Linear | `LambdaLinear10PercentEvery1Minute` | +10% mỗi phút |
| AllAtOnce | `LambdaAllAtOnce` | 100% ngay |

**Tình huống thi**: Muốn thử Lambda mới với một phần nhỏ traffic và tự rollback khi lỗi tăng. → CodeDeploy canary + CloudWatch alarm trên alias. Nếu cấu hình bằng **SAM**: `DeploymentPreference` trong function.

---

### Slide 57 · CodeDeploy – ECS Platform
![Slide 57](images/slide-0057.png)

**🎙️ Theo bài giảng**
- Tự động deploy **task definition** mới, **chỉ hỗ trợ blue/green**.
- ALB trỏ target group blue (v1); CodeDeploy tạo target group green chạy task definition mới với cùng capacity, rồi chuyển traffic blue → green theo Linear, Canary hoặc AllAtOnce (tương tự Lambda, ví dụ `ECSLinear10PercentEvery1Minutes`).

**➕ Bổ sung**

**Hiểu sâu hơn**
- ECS dùng **blue/green** qua ALB/NLB: hai target group (blue, green) và hai listener (production, tùy chọn *test*). Green chạy task definition mới ở cùng capacity.
- Traffic chuyển theo canary/linear/all-at-once. Sau khi xong, task cũ bị terminate sau thời gian chờ cấu hình.
- Chỉ định các thành phần: ECS cluster/service, load balancer, target group, listener.

**Tình huống thi**: Deploy phiên bản mới của ECS service, cần chuyển 10% traffic trước, rồi toàn bộ. → CodeDeploy với `ECSCanary10Percent5Minutes`. Dùng ECS rolling update (loại deployment của ECS) cũng được nhưng không có canary/linear traffic shifting như thế.

**Bẫy**: CodeDeploy-ECS **không có** in-place; phải khai service dùng deployment controller `CODE_DEPLOY`.

---

## Bài: CodeDeploy - EC2 Deep Dive

### Slide 58 · CodeDeploy – In-place Deployments
![Slide 58](images/slide-0058.png)

**🎙️ Theo bài giảng**
- Xác định instance cần cập nhật bằng **EC2 tag** (ví dụ ProjectName=FinanceApp) hoặc bằng **Auto Scaling group**.
- Dùng ASG thì instance mới launch sau này cũng được CodeDeploy tự deploy phiên bản mới.
- Nếu có load balancer, traffic tới instance bị chặn trước khi cập nhật và mở lại sau đó.

**➕ Bổ sung**

**Hiểu sâu hơn**
- *Deployment group* xác định tập instance đích bằng **tag** (hoặc nhiều tag, kết hợp AND/OR), **ASG**, hoặc cả hai. Instance on-premises dùng tag riêng sau khi đăng ký.
- Với ASG: CodeDeploy gắn **lifecycle hook** vào ASG; instance mới launch sẽ tự nhận bản deploy gần nhất. Vì vậy không phải làm thủ công khi scale out.
- Với ELB gắn kèm: deregister instance trước khi cập nhật (kết nối đang có được drain), register lại sau khi qua ValidateService.

**Ví dụ**: Group `prod-web` gồm mọi EC2 có tag `ProjectName=FinanceApp`. Thêm instance mới có tag này vào lần deploy sau sẽ được cập nhật.

**Tình huống thi**: Instance mới do ASG scale-out luôn chạy bản cũ. → deployment group phải gắn với **ASG** (không chỉ tag) để CodeDeploy deploy cho instance mới. Chạy lại deployment thủ công mỗi lần là sai.

---

### Slide 59 · CodeDeploy – In-place Deployment Hooks
![Slide 59](images/slide-0059.png)

**🎙️ Theo bài giảng**
- Hook là script chạy trong vòng đời cập nhật instance. Thứ tự (có load balancer, in-place): `BeforeBlockTraffic` → `BlockTraffic` → `AfterBlockTraffic` → `ApplicationStop` → `DownloadBundle` → `BeforeInstall` → `Install` → `AfterInstall` → `ApplicationStart` → `ValidateService` → `BeforeAllowTraffic` → `AllowTraffic` → `AfterAllowTraffic`.
- Các bước chạy được script của bạn: BeforeBlockTraffic, AfterBlockTraffic, ApplicationStop, BeforeInstall, AfterInstall, ApplicationStart, ValidateService, BeforeAllowTraffic, AfterAllowTraffic.
- Các bước CodeDeploy giữ riêng (màu xám, không chạy script được): BlockTraffic, DownloadBundle (agent tải bundle, ví dụ từ S3), Install (sao chép file), AllowTraffic.
- Ví dụ: BeforeBlockTraffic để gửi thống kê request trước khi chặn traffic.
- Thực tế thường phải cung cấp ít nhất `ApplicationStop` và `ApplicationStart`, vì CodeDeploy cần biết cách dừng/khởi động app.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hook là các điểm trong vòng đời. CodeDeploy chạy script của bạn, nếu **exit code ≠ 0** hoặc hết `timeout` thì hook fail → deployment fail (và có thể rollback).
- Phân biệt: bước **của CodeDeploy** (DownloadBundle, Install, BlockTraffic, AllowTraffic) bạn không gắn script được. Bước **của bạn** khai trong `appspec.yml`.
- `ApplicationStop` chạy bằng script của **revision trước** (đã nằm trên instance). Nó không chạy ở lần deploy đầu tiên.

**Thứ tự cần nhớ** (không LB): `ApplicationStop` → `DownloadBundle` → `BeforeInstall` → `Install` → `AfterInstall` → `ApplicationStart` → `ValidateService`.

**Tình huống thi**: App cũ cần dừng đàng hoàng trước khi cập nhật. → script ở `ApplicationStop`. Cần chạy migration/đổi quyền sau khi copy file → `AfterInstall`. Cần xác nhận app sống → `ValidateService`.

**Bẫy**: Script `ApplicationStop` của chính revision đang deploy **không** chạy lần đầu vì chưa tồn tại bản cũ trên instance.

---

### Slide 60 · CodeDeploy – EC2 Deployment Hooks
![Slide 60](images/slide-0060.png)

**🎙️ Theo bài giảng**
- Mục `hooks` trong `appspec.yml` chỉ đường dẫn script cho từng hook (ví dụ AfterInstall chạy `RunResourceTests.sh`). Agent chạy script đúng thời điểm, nên có thể kiểm tra app sau khi cài.
- Agent còn truyền biến môi trường vào script, ví dụ tên deployment group.

**➕ Bổ sung**
```yaml
version: 0.0
os: linux
files:
  - source: /
    destination: /var/www/app
hooks:
  ApplicationStop:  [{location: scripts/stop.sh,  timeout: 60}]
  ApplicationStart: [{location: scripts/start.sh, timeout: 60}]
  ValidateService:  [{location: scripts/check.sh, timeout: 60}]
```

**Hiểu sâu hơn**
- `appspec.yml` cho EC2/on-prem gồm: `version`, `os` (linux/windows), `files` (copy file từ bundle tới đích), `permissions` (đổi owner/mode), `hooks`. File phải nằm ở **root** của revision bundle.
- `timeout` mỗi hook mặc định 3600 giây; nên đặt ngắn hơn cho script dễ treo.
- Có thể chạy script dưới user cụ thể bằng `runas`.

**Ví dụ**:
```yaml
version: 0.0
os: linux
files:
  - source: /build
    destination: /opt/app
permissions:
  - object: /opt/app
    owner: appuser
    mode: 755
hooks:
  AfterInstall:
    - location: scripts/after.sh
      runas: root
```

**Tình huống thi**: Báo "appspec.yml not found". → file không ở root bundle hoặc tên sai. Hãy so sánh: Lambda/ECS dùng appspec có cấu trúc khác (`Resources`, không có `files`/`hooks` script).

---

### Slide 61 · CodeDeploy – Deployment Hooks Examples
![Slide 61](images/slide-0061.png)

**🎙️ Theo bài giảng**
- BeforeInstall: giải mã file, backup bản hiện tại.
- AfterInstall: cấu hình app, đổi quyền file.
- ApplicationStart: bật service đã dừng ở ApplicationStop.
- ValidateService: xác nhận deploy thành công.
- BeforeAllowTraffic: health check trước khi nhận traffic thật từ load balancer.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Nên gắn việc nào vào hook nào để khi lỗi dễ biết nguyên nhân:

| Hook | Việc điển hình |
|---|---|
| ApplicationStop | Dừng service/gỡ khỏi pool nội bộ |
| BeforeInstall | Backup, giải nén, dọn thư mục |
| AfterInstall | Chmod/chown, sinh config, `npm ci` |
| ApplicationStart | Start service |
| ValidateService | `curl localhost/health` phải trả 200 |
| BeforeAllowTraffic | Smoke test trước khi nhận traffic |

**Ví dụ `check.sh`**:
```bash
#!/bin/bash
curl -sf http://localhost/health || exit 1
```

**Tình huống thi**: Cần chắc app chạy đúng trước khi LB gửi traffic thật. → `ValidateService` (và `BeforeAllowTraffic` nếu có LB). Exit code khác 0 làm deploy fail.

---

### Slide 62 · CodeDeploy – Blue/Green Deployments
![Slide 62](images/slide-0062.png)

**🎙️ Theo bài giảng**
- Bắt buộc có load balancer.
- **Manual mode**: tự tạo sẵn instance blue và green, nhận diện bằng tag; traffic chuyển dần v1 sang v2 đến khi v1 không còn traffic.
- **Automatic mode**: tham chiếu một ASG, CodeDeploy tự tạo ASG mới sao chép cấu hình và capacity; ALB chuyển traffic từ v1 sang v2.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Blue/green EC2 cần **ELB** (Classic/ALB/NLB) để chuyển traffic. Hai cách chuẩn bị green: **copy ASG tự động** (CodeDeploy tạo ASG mới từ launch template/config của ASG cũ) hoặc **chọn thủ công** instance có sẵn.
- Sau khi green qua hook, CodeDeploy đăng ký green vào target group, rồi gỡ blue.
- Không dùng được cho on-premises.

**Tình huống thi**: "Deploy EC2 không downtime, có thể quay lại ngay, sử dụng ASG." → blue/green với copy ASG. Nếu đề không có load balancer thì blue/green không áp dụng; chọn in-place.

| | Manual | Automatic (copy ASG) |
|---|---|---|
| Ai tạo green | Bạn | CodeDeploy |
| Dọn blue | Bạn quyết | Terminate/Keep theo cấu hình |

---

### Slide 63 · CodeDeploy – Blue-Green Instance Termination
![Slide 63](images/slide-0063.png)

**🎙️ Theo bài giảng**
- Tùy chọn `BlueInstanceTerminationOption`: **Terminate** các instance blue sau deploy thành công, có thời gian chờ (mặc định 1 giờ để kịp rollback, tối đa 2 ngày); hoặc **Keep Alive**: giữ instance chạy nhưng gỡ khỏi ELB và deployment group (an toàn nhất, tốn kém nhất, bạn tự xóa).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Sau khi traffic sang green, instance blue vẫn còn một khoảng để kịp rollback nhanh.
- *Terminate*: xóa sau thời gian chờ (đặt trong deployment group). Tiết kiệm chi phí.
- *Keep alive*: không xóa, chỉ gỡ khỏi LB/deployment group. Bạn phải tự dọn, tốn tiền nếu quên.

**Ví dụ**: Prod quan trọng, đặt chờ 1 giờ để quan sát metric rồi mới terminate blue. Nếu lỗi trong 1 giờ đó, rollback chuyển traffic về blue.

**Tình huống thi**: Cần giữ instance cũ để điều tra sau deploy. → *Keep alive*. Cần tối ưu chi phí → *Terminate* với thời gian chờ ngắn.

---

### Slide 64 · CodeDeploy – Blue/Green Deployment Hooks
![Slide 64](images/slide-0064.png)

**🎙️ Theo bài giảng**
- Hook giống trước nhưng chạy khác chỗ. Trên instance v2 (chưa có traffic) chạy ApplicationStop, DownloadBundle, BeforeInstall, Install, AfterInstall, ApplicationStart, ValidateService, rồi BeforeAllowTraffic, AllowTraffic, AfterAllowTraffic khi ELB bắt đầu gửi traffic.
- Trên instance v1 chỉ chạy BeforeBlockTraffic, BlockTraffic, AfterBlockTraffic vì chúng sắp bị terminate nên không cần dừng app.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Blue/green có hai tập instance, mỗi tập chạy các hook khác nhau:
  - **Green (mới)**: ApplicationStop*, DownloadBundle, BeforeInstall, Install, AfterInstall, ApplicationStart, ValidateService, rồi BeforeAllowTraffic, AllowTraffic, AfterAllowTraffic.
  - **Blue (cũ)**: BeforeBlockTraffic, BlockTraffic, AfterBlockTraffic. Không cần dừng app vì sắp bị loại bỏ.
- Thứ tự tổng: green cài đặt xong → green nhận traffic → blue bị chặn traffic.

**Tình huống thi**: Hook nào chạy trên instance blue (cũ) khi blue/green? → chỉ `BeforeBlockTraffic`, `BlockTraffic`, `AfterBlockTraffic`. Việc cài đặt (`Install`, `AfterInstall`, `ApplicationStart`...) chạy trên green. Chọn đáp án "chạy `ApplicationStop` trên blue" là sai vì blue sắp bị loại bỏ.

**So sánh**: In-place có hook trên cùng một instance. Blue/green tách hook theo tập instance.

---

### Slide 65 · CodeDeploy – Deployment Configurations
![Slide 65](images/slide-0065.png)

**🎙️ Theo bài giảng**
- Cấu hình tốc độ: `CodeDeployDefault.AllAtOnce` (deploy nhiều instance nhất có thể cùng lúc, có downtime), `CodeDeployDefault.HalfAtATime` (tối đa một nửa), `CodeDeployDefault.OneAtATime` (từng instance). Có thể tạo cấu hình custom theo phần trăm.
- Slide mô tả là số instance tối thiểu phải còn available trong lúc deploy.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Deployment configuration = tốc độ + "minimum healthy hosts". Ví dụ `OneAtATime` yêu cầu ít nhất tổng-1 instance healthy; deploy thất bại nếu không đủ.
- Custom config: ví dụ "70% minimum healthy hosts" cho cân bằng giữa tốc độ và capacity.

| Config | Instance cập nhật mỗi lượt | Downtime | Tốc độ |
|---|---|---|---|
| `AllAtOnce` | Tất cả | Có thể | Nhanh nhất |
| `HalfAtATime` | 50% | Giảm capacity | Trung bình |
| `OneAtATime` | 1 | Thấp nhất | Chậm nhất |

**Ví dụ CLI**:
```bash
aws deploy create-deployment-config --deployment-config-name Min70   --minimum-healthy-hosts type=FLEET_PERCENT,value=70
```

**Tình huống thi**: Cần cập nhật nhanh nhưng luôn giữ ít nhất 70% capacity. → custom config `FLEET_PERCENT=70`.

---

### Slide 66 · CodeDeploy – Triggers
![Slide 66](images/slide-0066.png)

**🎙️ Theo bài giảng**
- CodeDeploy gửi sự kiện deployment hoặc instance vào SNS topic: `DeploymentSuccess`, `DeploymentFailure`, `InstanceFailure`... để gửi email (ví dụ một instance trong nhóm deploy lỗi).

**➕ Bổ sung**

**Hiểu sâu hơn**
- *Trigger* của CodeDeploy gửi sự kiện tới **SNS** theo từng event (DeploymentStart/Success/Failure/Rollback, InstanceStart/Success/Failure...).
- Khác với EventBridge: Trigger gắn trong deployment group, đơn giản, chỉ ra SNS. EventBridge linh hoạt hơn (Lambda, SQS, ...).

**Ví dụ**: Gửi email on-call khi `DeploymentFailure` hoặc `InstanceFailure`.

**Tình huống thi**: Nhận email khi bất kỳ deployment thất bại. → trigger SNS trong deployment group (hoặc EventBridge rule). Không cần tự poll API.

**Bẫy**: SNS topic phải cho phép service role CodeDeploy publish (resource policy/quyền SNS).

---

## Bài: CodeDeploy - ECS Deep Dive

### Slide 67 · CodeDeploy – Deployment to ECS
![Slide 67](images/slide-0067.png)

**🎙️ Theo bài giảng**
- Tự động deploy một **task definition** mới vào ECS service. Chỉ hỗ trợ **blue/green** và service phải gắn với load balancer.
- Bạn (developer) phải tự chuẩn bị trước: push image mới lên ECR, tạo revision task definition tham chiếu image đó, rồi viết `appspec.yml` tham chiếu task definition mới (kèm thông tin load balancer nếu cần).
- Đặt `appspec.yml` vào S3 rồi gọi CodeDeploy; nó dựng tập ECS task mới, xong thì xóa task cũ. **Không cần CodeDeploy agent.**

**➕ Bổ sung**

**Hiểu sâu hơn**
- Điểm khác lớn: ECS deploy **không cần agent**. CodeDeploy gọi ECS API để tạo task set mới (green), gắn target group, chuyển traffic, xóa task set cũ.
- Bạn phải chuẩn bị: image trên ECR, task definition mới (đã register), `appspec` trỏ tới nó.
- Service dùng `deploymentController: CODE_DEPLOY` và có ALB/NLB với 2 target group.

**Ví dụ `appspec.yml` (ECS)**:
```yaml
version: 0.0
Resources:
  - TargetService:
      Type: AWS::ECS::Service
      Properties:
        TaskDefinition: arn:aws:ecs:us-east-1:111122223333:task-definition/web:7
        LoadBalancerInfo:
          ContainerName: web
          ContainerPort: 80
```

**Tình huống thi**: Cần deploy container mới lên ECS với rollback nhanh khi lỗi. → CodeDeploy blue/green cho ECS. Chạy `update-service` với rolling update cũng đưa bản mới lên nhưng không có chuyển traffic dần qua target group.

---

### Slide 68 · CodeDeploy – Deployment to ECS
![Slide 68](images/slide-0068.png)

**🎙️ Theo bài giảng**
- Tự động hóa bằng CodePipeline: CodeCommit → CodeBuild làm 3 việc (1. build Docker image và push lên ECR; 2. tạo và đăng ký revision task definition mới; 3. tạo `appspec.yml` tham chiếu task definition đó) → CodeDeploy nhận `appspec.yml` làm input artifact, chuyển traffic và xóa task cũ.
- `appspec.yml` cho ECS có `TaskDefinition` (ARN task definition mới) và `LoadBalancerInfo` (container name, container port).

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeBuild trong pipeline này làm cả việc "đóng gói" cho CodeDeploy: build image + push ECR, cập nhật task definition (thay `image` bằng tag mới), sinh `appspec.yml` và `taskdef.json`.
- Action Deploy kiểu **CodeDeployToECS** nhận artifact chứa `appspec.yml` + `taskdef.json` và có thể thay placeholder image (`<IMAGE1_NAME>`) bằng image từ ECR source/artifact.

**Ví dụ lệnh trong buildspec**:
```yaml
build:
  commands:
    - docker build -t $REPO:$CODEBUILD_RESOLVED_SOURCE_VERSION .
    - docker push $REPO:$CODEBUILD_RESOLVED_SOURCE_VERSION
post_build:
  commands:
    - printf '[{"name":"web","imageUri":"%s"}]' $REPO:$CODEBUILD_RESOLVED_SOURCE_VERSION > imagedefinitions.json
```
(`imagedefinitions.json` dùng cho action ECS standard; CodeDeploy-ECS dùng `appspec.yml` + `taskdef.json`.)

**Tình huống thi**: Pipeline ECS blue/green cần những file nào trong artifact? → `appspec.yml` (và task definition). Nhầm với `imagedefinitions.json` là của action **ECS (rolling)**.

---

### Slide 69 · CodeDeploy – Deployment to ECS
![Slide 69](images/slide-0069.png)

**🎙️ Theo bài giảng**
- Load balancer chuyển traffic giữa hai target group theo: **Linear** (`ECSLinear10PercentEvery1Minutes`, `ECSLinear10PercentEvery3Minutes`), **Canary** (`ECSCanary10Percent5Minutes`, 15 phút: 10% traffic sang group mới trong một khoảng, ổn thì chuyển hết) hoặc **AllAtOnce** (`ECSAllAtOnce`).
- Có thể định nghĩa **test listener** thứ hai trên load balancer để gửi traffic thử vào target group mới trước khi listener production chuyển traffic.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hai listener: *production listener* nhận traffic người dùng, *test listener* (cổng khác) chỉ để kiểm thử green trước khi chuyển traffic thật.
- Canary/Linear dịch chuyển trọng số giữa hai target group theo thời gian. Sau khi xong, task cũ bị terminate sau thời gian chờ (có thể đặt).

| Config | Hành vi |
|---|---|
| `ECSCanary10Percent5Minutes` | 10% 5 phút rồi toàn bộ |
| `ECSLinear10PercentEvery1Minutes` | +10% mỗi phút |
| `ECSAllAtOnce` | Chuyển ngay |

**Tình huống thi**: Muốn QA kiểm thử bản mới bằng một URL riêng trước khi cho người dùng thật. → cấu hình **test listener** (cổng test) + hook `AfterAllowTestTraffic`.

---

### Slide 70 · CodeDeploy – ECS Deployment Hooks
![Slide 70](images/slide-0070.png)

**🎙️ Theo bài giảng**
- Hook của ECS là **Lambda function** (không phải script), chạy một lần cho mỗi deployment.
- Thứ tự: `BeforeInstall` → `Install` (ECS tạo task mới từ task definition mới) → `AfterInstall` (ví dụ Lambda `ValidateAfterInstall` kiểm tra task group mới) → `AllowTestTraffic` (nếu có test listener, gửi traffic thử) → `AfterAllowTestTraffic` (Lambda xác minh task xử lý traffic thử đúng, như health check) → `BeforeAllowTraffic` → `AllowTraffic` (chuyển traffic production) → `AfterAllowTraffic` (Lambda theo dõi task mới xử lý traffic tốt).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hook ECS là **Lambda function** khai trong `appspec.yml` mục `Hooks`. Lambda phải báo kết quả về CodeDeploy bằng `PutLifecycleEventHookExecutionStatus` (Succeeded/Failed).
- Hook chỉ chạy một lần mỗi deployment (khác EC2 chạy theo từng instance).

**Ví dụ**:
```yaml
Hooks:
  - BeforeInstall: "LambdaFnBeforeInstall"
  - AfterAllowTestTraffic: "LambdaFnSmokeTest"
  - AfterAllowTraffic: "LambdaFnMonitor"
```

**Tình huống thi**: Chạy smoke test vào green qua test listener trước khi chuyển production traffic. → Lambda ở `AfterAllowTestTraffic`; trả `Failed` thì rollback. Dùng `AfterAllowTraffic` là muộn vì traffic thật đã sang.

---

## Bài: CodeDeploy - Lambda Deep Dive

### Slide 71 · CodeDeploy – Deployment to Lambda
![Slide 71](images/slide-0071.png)

**🎙️ Theo bài giảng**
- Tạo trước một Lambda version mới; alias đang trỏ version 1, muốn trỏ sang version 2. Khai báo thông tin version mới trong `appspec.yml`, đặt vào S3, gọi CodeDeploy. CodeDeploy cập nhật alias sang version 2 và chuyển traffic dần. **Không cần CodeDeploy agent.**

**➕ Bổ sung**

**Hiểu sâu hơn**
- Bạn publish version mới (`publish-version`) trước. CodeDeploy chỉ đổi **alias** (`PROD` từ v1 sang v2) theo kiểu canary/linear.
- Người dùng gọi alias (hoặc API Gateway trỏ alias), nên không cần đổi nơi gọi.
- Không cần agent, chỉ cần `appspec` + (tuỳ chọn) hook Lambda và alarm.

**Ví dụ**:
```bash
aws lambda publish-version --function-name myFunction
aws deploy create-deployment --application-name app --deployment-group-name grp   --revision revisionType=S3,s3Location={bucket=b,key=appspec.yml,bundleType=YAML}
```

**Tình huống thi**: Lambda đang được gọi qua alias, muốn rollout dần và tự rollback khi alarm. → CodeDeploy + alias weighted routing. Nếu code gọi `$LATEST` hay ARN version cố định thì dịch chuyển alias **không** có tác dụng.

---

### Slide 72 · Lambda & CodeDeploy – AppSpec.yml
![Slide 72](images/slide-0072.png)

**🎙️ Theo bài giảng**
- `appspec.yml` cho Lambda rất đơn giản, các trường bắt buộc: `Name` (tên function), `Alias` (tên alias), `CurrentVersion`, `TargetVersion`.

**➕ Bổ sung**
```yaml
version: 0.0
Resources:
  - myFunction:
      Type: AWS::Lambda::Function
      Properties:
        Name: myFunction
        Alias: PROD
        CurrentVersion: "1"
        TargetVersion: "2"
```

**Hiểu sâu hơn**
- Bốn thuộc tính: `Name`, `Alias`, `CurrentVersion`, `TargetVersion`. Có thể thêm mục `Hooks` (`BeforeAllowTraffic`, `AfterAllowTraffic`) trỏ tên Lambda hook.
- `CurrentVersion` phải đúng version alias đang trỏ, nếu không deployment lỗi.

**Ví dụ thêm hook**:
```yaml
Hooks:
  - BeforeAllowTraffic: "PreTrafficCheck"
  - AfterAllowTraffic: "PostTrafficCheck"
```

**So sánh appspec** (hay nhầm):

| Nền tảng | Trọng tâm trong appspec |
|---|---|
| EC2/on-prem | `files`, `permissions`, `hooks` (script) |
| ECS | `TaskDefinition`, `LoadBalancerInfo`, hook Lambda |
| Lambda | `Name`, `Alias`, `CurrentVersion`, `TargetVersion` |

**Mẹo**: với SAM không cần tự viết `appspec`; chỉ cần `AutoPublishAlias` và `DeploymentPreference`.

---

### Slide 73 · CodeDeploy – Deployment to Lambda
![Slide 73](images/slide-0073.png)

**🎙️ Theo bài giảng**
- Tự động bằng CodePipeline: push code vào CodeCommit → CodeBuild build, 1. deploy Lambda version mới, 2. tạo `appspec.yml` tham chiếu version đó → CodeDeploy nhận `appspec.yml` làm input artifact và chuyển traffic của alias từ version hiện tại sang `TargetVersion`.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Phần tự động của pipeline Lambda: build code, `aws lambda publish-version` (hoặc dùng SAM/CloudFormation), rồi sinh `appspec.yml` với `CurrentVersion` và `TargetVersion` đúng.
- Nếu dùng **SAM + CloudFormation**, CodeDeploy được cấu hình giùm: SAM tạo application, deployment group và quản lý alias trong stack.

**Tình huống thi**: Deploy Lambda an toàn từ pipeline với canary, ít cấu hình nhất. → SAM với `DeploymentPreference: Canary10Percent5Minutes` + `Alarms`. Tự viết script cập nhật alias thì thiếu rollback tự động.

---

### Slide 74 · CodeDeploy – Deployment to Lambda
![Slide 74](images/slide-0074.png)

**🎙️ Theo bài giảng**
- Kiểm soát tốc độ chuyển traffic của alias: Linear (ví dụ `LambdaLinear10PercentEvery3Minutes`, 10% rồi 20%... mỗi 3 phút), Canary (ví dụ 10% trong 10 phút rồi chuyển hết), hoặc `LambdaAllAtOnce`.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Đây là cách dùng *weighted alias* của Lambda: alias trỏ hai version với trọng số, CodeDeploy tăng trọng số từng bước.

| Config | Hành vi |
|---|---|
| `LambdaCanary10Percent5Minutes` | 10% trong 5 phút, rồi 100% |
| `LambdaCanary10Percent10Minutes` | 10% trong 10 phút |
| `LambdaLinear10PercentEvery2Minutes` | +10% mỗi 2 phút |
| `LambdaAllAtOnce` | 100% ngay |

**Tình huống thi**: Phát hiện lỗi sớm với ít người dùng bị ảnh hưởng nhất. → **Canary** (ví dụ 10% trong 10 phút) kèm alarm. Linear tăng đều nên nhiều người dùng hơn bị ảnh hưởng dần; AllAtOnce rủi ro cao nhất.

---

### Slide 75 · CodeDeploy – Lambda Deployment Hooks
![Slide 75](images/slide-0075.png)

**🎙️ Theo bài giảng**
- Hook là Lambda function, chỉ có 3 bước: `BeforeAllowTraffic`, `AllowTraffic`, `AfterAllowTraffic`. Chỉ `BeforeAllowTraffic` và `AfterAllowTraffic` chạy được hook.
- Ví dụ: Lambda `ValidateBeforeAllowTraffic` làm health check trước khi nhận traffic; hook sau để kiểm tra version mới chạy ổn.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hook là Lambda **khác** với function đang deploy. `BeforeAllowTraffic` chạy khi alias chưa chuyển traffic; `AfterAllowTraffic` sau khi traffic đã chuyển xong.
- Hook phải gọi `PutLifecycleEventHookExecutionStatus` với `Succeeded`/`Failed`. Fail thì CodeDeploy rollback alias.

**Ví dụ**:
```python
import boto3
cd = boto3.client('codedeploy')
def handler(event, ctx):
    # chạy smoke test gọi version mới
    cd.put_lifecycle_event_hook_execution_status(
      deploymentId=event['DeploymentId'],
      lifecycleEventHookExecutionId=event['LifecycleEventHookExecutionId'],
      status='Succeeded')
```

**Tình huống thi**: Kiểm tra version mới trước khi bất kỳ người dùng nào được gửi vào. → `BeforeAllowTraffic`. Nếu quên gọi `PutLifecycleEventHookExecutionStatus`, deployment treo đến timeout.

---

## Bài: CodeDeploy - Rollbacks & Troubleshooting

### Slide 76 · CodeDeploy – Redeploy & Rollbacks
![Slide 76](images/slide-0076.png)

**🎙️ Theo bài giảng**
- Rollback = CodeDeploy deploy lại một revision đã deploy trước đó.
- Tự động khi deploy thất bại (EC2, ECS task...) hoặc khi một CloudWatch alarm đã liên kết bị kích hoạt; hoặc rollback thủ công. Cũng có thể **tắt rollback**.
- Khi rollback, CodeDeploy tạo **một deployment mới** từ last known good revision, không phải khôi phục (restore) phiên bản cũ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Rollback của CodeDeploy là một **deployment mới** với revision tốt gần nhất. Nó không "undo" thay đổi trên instance.
- Auto rollback: bật trong deployment group với hai điều kiện: *deployment failed* và/hoặc *alarm threshold met*.
- Nếu deployment fail và rollback cũng fail, instance có thể ở trạng thái lẫn lộn; cần xem log agent.

**Ví dụ**: Alarm `5xxErrors > 5%` gắn vào deployment group. Khi canary Lambda làm lỗi tăng, alarm kêu, CodeDeploy tự chuyển alias về v1.

**Tình huống thi**: Cần rollback tự động khi tỉ lệ lỗi tăng sau deploy. → gắn **CloudWatch alarm** + bật auto rollback "when alarm thresholds are met". Chỉ bật "on deployment failure" không bắt được lỗi runtime sau khi deploy xong.

---

### Slide 77 · CodeDeploy – Troubleshooting
![Slide 77](images/slide-0077.png)

**🎙️ Theo bài giảng**
- Lỗi `InvalidSignatureException` (signature expired) do lệch giờ giữa CodeDeploy và EC2 (cần time reference chính xác). Cách xử lý: đồng bộ giờ instance với nguồn giờ của AWS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Mọi request AWS API đều được ký (SigV4) kèm timestamp, và bị từ chối nếu lệch giờ quá vài phút. Agent trên EC2/on-prem có đồng hồ sai sẽ gặp `InvalidSignatureException`.
- Cách xử lý: đồng bộ giờ bằng NTP/**Amazon Time Sync Service** (EC2 có sẵn `169.254.169.123`, dùng chrony).

**Ví dụ**:
```bash
sudo systemctl status chronyd
chronyc tracking
```

**Tình huống thi**: Server on-premises đăng ký với CodeDeploy báo "Signature expired". → sửa **đồng hồ** của server. Tăng quyền IAM hay mở port không giải quyết.

---

### Slide 78 · CodeDeploy – Troubleshooting
![Slide 78](images/slide-0078.png)

**🎙️ Theo bài giảng**
- Khi deployment hoặc lifecycle event bị bỏ qua (EC2/on-prem), sẽ gặp các lỗi như "too many individual instances failed deployment", "too few healthy instances are available" hoặc instance gặp vấn đề health constraints.
- Kiểm tra: CodeDeploy agent đã cài và đang chạy; service role hoặc instance profile có đủ quyền; nếu dùng HTTP proxy thì chạy agent với tham số `proxy_uri`; lệch ngày giờ giữa CodeDeploy và agent.
- Lỗi deployment cũng có thể bắt bằng EventBridge.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Lỗi "too few healthy instances" / "too many individual instances failed" liên quan **minimum healthy hosts**: deploy dừng khi số instance healthy tụt dưới ngưỡng.
- Checklist khi lifecycle event bị skip: agent chạy chưa (`systemctl status codedeploy-agent`), log `/var/log/aws/codedeploy-agent/` và `/opt/codedeploy-agent/deployment-root/`, IAM instance profile, service role, mạng (proxy, NAT), đồng hồ.

| Triệu chứng | Nguyên nhân thường gặp |
|---|---|
| Event bị skip, deployment pending | Agent không chạy/không ra được mạng |
| AccessDenied lấy revision | Instance profile thiếu quyền S3 |
| Script fail | Exit code ≠ 0, thiếu quyền thực thi, sai đường dẫn |

**Tình huống thi**: Deployment lên EC2 hiển thị "The overall deployment failed because too many individual instances failed". → xem log từng instance để tìm nguyên nhân hook, không phải sửa deployment config.

---

### Slide 79 · CodeDeploy – Troubleshooting
![Slide 79](images/slide-0079.png)

**🎙️ Theo bài giảng**
- Đang deploy lên ASG mà có scale-out thì instance mới nhận revision **đã deploy gần nhất** (v1), không phải revision đang deploy (v2). ASG tạm thời chạy cả hai phiên bản.
- Mặc định sau deploy thành công, CodeDeploy tự chạy **follow-on deployment** để cập nhật các instance lỗi thời từ v1 lên v2.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Hai nguồn "version": revision đang deploy và revision "last successful". Instance mới do scale-out trong lúc deploy nhận **last successful** (v1), nên tạm thời ASG có cả v1 và v2.
- CodeDeploy xử lý bằng **follow-on deployment** để cập nhật các instance lỗi thời.

**Tình huống thi**: Sau deploy, một vài instance vẫn chạy bản cũ. → instance mới scale-out trong lúc deploy; follow-on deployment sẽ cập nhật. Muốn tránh: tạm thời tắt scale-out hoặc dùng **blue/green** (ASG mới đã có bản mới).

**Bẫy**: Lifecycle hook của ASG gắn bởi CodeDeploy; xóa hook thủ công sẽ làm instance mới không được deploy.

---

### Slide 80 · CodeDeploy – Troubleshooting
![Slide 80](images/slide-0080.png)

**🎙️ Theo bài giảng**
- Blue/green: bước `AllowTraffic` fail mà log deployment không báo lỗi. Nguyên nhân: **health check của ELB cấu hình sai**. Xem lại health check của ELB; nếu đúng thì traffic mới được phép chảy vào EC2 mới.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Ở blue/green, `AllowTraffic` là bước đăng ký instance green vào target group và đợi health check pass. Nếu target không healthy thì bước này fail, nhưng log CodeDeploy không nêu lý do, vì lỗi nằm ở ELB.
- Nguyên nhân thường gặp: health check path/port sai, security group không cho ALB vào instance, app chưa lắng nghe, thời gian health check quá ngắn.

**Ví dụ kiểm tra**:
```bash
aws elbv2 describe-target-health --target-group-arn <arn>
```

**Tình huống thi**: Blue/green fail ở AllowTraffic, `ValidateService` đã pass. → kiểm tra **health check của ELB** (đường dẫn, port, security group). Cài lại agent là sai hướng.

---

## Bài: [DVA] CodeArtifact - Overview

### Slide 81 · AWS CodeArtifact
![Slide 81](images/slide-0081.png)

**🎙️ Theo bài giảng**
- Phần mềm phụ thuộc vào phần mềm khác (code dependencies); lưu và lấy các dependency này gọi là **artifact management**. Cách truyền thống là tự dựng hệ thống, khá phức tạp.
- CodeArtifact là hệ thống artifact management secure, scalable, tiết kiệm chi phí, tích hợp công cụ phổ biến: Maven, Gradle, npm, yarn, twine, pip, NuGet. Developer và CodeBuild lấy dependency thẳng từ CodeArtifact trong AWS.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Ứng dụng phụ thuộc thư viện (npm, pip, Maven...). Nếu lấy trực tiếp từ internet: bị phụ thuộc mạng ngoài, package có thể bị gỡ hoặc bị thay bằng bản độc hại (supply-chain).
- CodeArtifact là **kho trung gian riêng**: cache gói từ repo công khai, chứa thêm package nội bộ, kiểm soát truy cập bằng IAM.

**Ví dụ**: Team Java dùng Maven. `settings.xml` trỏ CodeArtifact. Khi build, Maven lấy lib từ CodeArtifact; lần đầu CodeArtifact lấy từ Maven Central rồi lưu.

**Tình huống thi**: Tổ chức muốn dev và CodeBuild chỉ lấy package từ nguồn do tổ chức kiểm soát, vẫn dùng npm/pip quen thuộc. → **CodeArtifact** (repository với external connection). S3 thuần không hiểu giao thức npm/pip.

---

### Slide 82 · AWS CodeArtifact
![Slide 82](images/slide-0082.png)

**🎙️ Theo bài giảng**
- Artifact nằm trong AWS (thay vì dịch vụ bên thứ ba hoặc tự dựng trên EC2). Bạn định nghĩa **domain**, mỗi domain là tập repository.
- CodeArtifact làm **proxy** cho public repository (npm, pip, NuGet, Maven): developer chạy `npm`/`pip` trỏ vào CodeArtifact, nó chuyển yêu cầu ra ngoài. Lợi ích: an ninh mạng (dev chỉ nói chuyện với CodeArtifact) và dependency được **cache**, nên package biến mất khỏi repo công khai vẫn còn bản của bạn để build lại sau này.
- Có thể publish artifact riêng: IT leader/developer publish và approve package vào repo khác trong CodeArtifact. CodeBuild cũng lấy dependency từ đây thay vì repo công khai.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cấu trúc: **domain** (đơn vị quản lý/lưu trữ) chứa **repository**. Repo có thể có **upstream** và tối đa một **external connection** tới repo công khai.
- Khi dev xin package: tìm trong repo, rồi upstream; nếu thấy ở external thì **cache** lại (giữ bản sao). Về sau dù bản gốc bị gỡ vẫn dùng được.
- Truy cập qua **authorization token** (tạo từ `aws codeartifact get-authorization-token`).

**Ví dụ**:
```bash
aws codeartifact login --tool npm --repository my-repo   --domain my-company --domain-owner 111122223333
```

**Tình huống thi**: Package công khai biến mất, build của công ty hỏng. → dùng CodeArtifact làm proxy để giữ bản cache. Ngoài ra, chỉ dùng CodeArtifact giúp mạng chỉ cần mở tới một endpoint.

---

### Slide 83 · CodeArtifact – EventBridge Integration
![Slide 83](images/slide-0083.png)

**🎙️ Theo bài giảng**
- Sự kiện package được tạo/sửa/xóa vào EventBridge, từ đó kích hoạt Lambda, Step Functions, SNS, SQS hoặc CodePipeline.
- Ví dụ: package version cập nhật → CodePipeline chạy: lấy source CodeCommit → CodeBuild build lại với dependency mới (vì lý do bảo mật) → CodeDeploy lên production. Pipeline tự động luôn dùng dependency mới nhất.

**➕ Bổ sung**

**Hiểu sâu hơn**
- CodeArtifact phát event khi package version được tạo, sửa, xóa (`CodeArtifact Package Version State Change`). Bạn dùng event này để tự động hóa theo dõi dependency.

**Ví dụ**: Thư viện nội bộ `utils` có version mới → EventBridge → CodePipeline của các ứng dụng dùng nó chạy lại build.
```json
{"source":["aws.codeartifact"],
 "detail-type":["CodeArtifact Package Version State Change"],
 "detail":{"packageName":["utils"],"operationType":["Created"]}}
```

**Tình huống thi**: Mỗi khi có bản vá thư viện, tự rebuild ứng dụng. → EventBridge rule từ CodeArtifact → CodePipeline. Không cần cron polling.

---

### Slide 84 · CodeArtifact – Resource Policy
![Slide 84](images/slide-0084.png)

**🎙️ Theo bài giảng**
- Người dùng/role trong cùng account truy cập repo bằng IAM policy. Muốn cho **account khác** truy cập phải dùng **resource policy**.
- Cấp quyền cho một principal là **tất cả package hoặc không package nào** trong repo, không chọn từng package.
- Ví dụ resource policy cho Bob ở Account B quyền đọc package trong repo của Account A. Đây là câu hỏi thi; cross-account hay dùng resource policy.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Cùng account: IAM policy là đủ. **Khác account**: cần *resource policy* trên repository/domain *và* IAM policy bên account người dùng (cả hai cùng cho phép).
- Quyền ở mức cả repo, không chọn từng package.

**Ví dụ resource policy cho Account B đọc repo ở A**:
```json
{"Version":"2012-10-17","Statement":[{
 "Effect":"Allow",
 "Principal":{"AWS":"arn:aws:iam::222222222222:root"},
 "Action":["codeartifact:ReadFromRepository","codeartifact:GetPackageVersionReadme",
           "codeartifact:GetRepositoryEndpoint","codeartifact:ListPackages"],
 "Resource":"*"}]}
```

**Tình huống thi**: Account khác cần đọc package từ repo của bạn. → resource policy trên repo (hoặc domain). Tạo IAM user ở account bạn rồi chia sẻ credential là sai.

**Bẫy**: Người dùng account B cũng cần `sts:GetServiceBearerToken` và `codeartifact:GetAuthorizationToken` ở domain để lấy token.

---

## Bài: [DVA] CodeArtifact - Upstream Repositories & Domains

### Slide 85 · CodeArtifact – Upstream Repositories
![Slide 85](images/slide-0085.png)

**🎙️ Theo bài giảng**
- Một repository có thể có repository khác làm **upstream** (ví dụ `my-repo` có upstream Repository A và B). Package manager kết nối vào repo gốc còn tìm được dependency trong mọi upstream.
- Dev chỉ dùng **một endpoint duy nhất**. Tối đa **10 upstream** mỗi repo, tức tìm trong cả cây repo.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Upstream giúp dev chỉ cần **một endpoint**. Khi package không có trong repo, CodeArtifact tìm tuần tự trong các upstream (và ngược lên external connection).
- Thứ tự upstream quan trọng: tìm theo thứ tự đã khai. Tối đa 10 upstream trực tiếp.
- Cấu trúc thường dùng: repo team → repo chung của công ty → repo có external connection.

**Tình huống thi**: Nhiều team muốn dùng chung package nội bộ + package công khai qua một endpoint. → repo team có upstream tới repo chung, repo chung có upstream tới repo giữ external connection. Không cần dev cấu hình nhiều endpoint.

**Bẫy**: Package trùng tên có ở cả nội bộ và công khai có thể gây *dependency confusion*; CodeArtifact có package origin controls để chặn.

---

### Slide 86 · CodeArtifact – External Connection
![Slide 86](images/slide-0086.png)

**🎙️ Theo bài giảng**
- **External connection** nối một repo CodeArtifact với repo công khai (Maven, npm, PyPI, NuGet). **Tối đa một external connection mỗi repository** (và mỗi repo công khai chỉ nối một lần) để có cache sạch.
- Gói lấy từ npm mà chưa có trong Repo A thì được lấy về và cache ở Repo A. Muốn dùng nhiều repo công khai thì tạo nhiều repo CodeArtifact.
- Cách làm: một repo có external connection tới npmjs.com; các repo còn lại của account khai báo repo đó làm upstream, nên mọi package từ npmjs được cache ở upstream rồi các repo B, C, D đều dùng được.

**➕ Bổ sung**

**Hiểu sâu hơn**
- External connection = đường lấy package từ repo công khai (npmjs, PyPI, Maven Central, NuGet...). Mỗi repo tối đa **một** external connection.
- Thiết kế phổ biến: tạo các repo "cầu nối" (`npm-store`, `pypi-store`) mỗi cái một external connection; các repo khác khai chúng làm upstream.
- Package khi được lấy từ external sẽ được lưu (cache) ở repo có external connection.

**Tình huống thi**: Cần dùng cả npm và PyPI qua CodeArtifact. → hai repo riêng, mỗi repo một external connection (hoặc hai upstream trong repo chung). Không thể gắn nhiều external vào một repo.

| | Upstream | External connection |
|---|---|---|
| Nối tới | Repo CodeArtifact khác | Repo công khai |
| Số lượng | Tối đa 10 | Tối đa 1 mỗi repo |

---

### Slide 87 · CodeArtifact – Retention
![Slide 87](images/slide-0087.png)

**🎙️ Theo bài giảng**
- Package tìm thấy ở upstream thì một **tham chiếu** tới nó được giữ lại và luôn có sẵn ở repo downstream. Sửa/xóa package ở upstream sau đó không ảnh hưởng bản của bạn.
- Repo trung gian không giữ package (để tiết kiệm).
- Ví dụ lấy Lodash 4.17.20 từ npmjs.com qua 3 repo: package được giữ ở Repo A (downstream nhất, nơi dev kết nối) và Repo C (có external connection); Repo B (trung gian) không giữ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Khi package được lấy qua nhiều tầng, **bản được giữ** là ở repo đầu tiên hứng yêu cầu (nơi dev kết nối) và ở repo có external connection. Repo trung gian không giữ.
- Ý nghĩa: sau khi đã lấy về, thay đổi hay xóa ở nguồn không ảnh hưởng bản của bạn. Đây cũng là cách bảo vệ khỏi package bị gỡ.

**Tình huống thi**: Dev lấy `lodash@4.17.20` qua Repo A → B → C (C có external). Repo nào giữ package? → A và C, không phải B.

**Bẫy**: Package chưa từng được request thì chưa có trong repo; CodeArtifact lấy theo nhu cầu, không đồng bộ toàn bộ.

---

### Slide 88 · CodeArtifact – Domains
![Slide 88](images/slide-0088.png)

**🎙️ Theo bài giảng**
- Domain có thể trải qua nhiều account và nhiều repository; chung một nơi lưu trữ nên **dedupe storage** (chỉ lưu một lần, repo chỉ giữ tham chiếu, chỉ trả tiền một lần).
- **Fast copying**: kéo package từ upstream chỉ cập nhật metadata.
- **Chia sẻ dễ** giữa các team vì cùng metadata, cùng asset, mã hóa bằng **một KMS key**.
- **Domain resource-based policy** áp cho mọi account và repo trong domain: ví dụ hạn chế account nào truy cập repo, ai được cấu hình external connection.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Domain là ranh giới quản trị: một KMS key, một nơi lưu asset, dùng chung cho nhiều repo và account. Một package xuất hiện ở nhiều repo chỉ được **lưu một lần** (dedupe).
- Domain policy kiểm soát việc ai tạo repo, ai gắn external connection, account nào dùng domain.

**Ví dụ**: Tập đoàn có domain `corp` ở account "shared-tools". Repo của các account dev/prod đều thuộc domain đó, chia sẻ asset, trả tiền lưu trữ một lần.

**Tình huống thi**: Nhiều team/account cùng dùng thư viện lớn, muốn giảm chi phí lưu trữ và quản trị tập trung. → **một domain** chứa nhiều repository. Không cần mỗi team một domain riêng.

---

## Bài: [DVA] CodeArtifact - Hands On

### Các bước demo chính
**🎙️ Theo bài giảng**
- Tạo repository `Demo Repository` và chọn upstream `pypi-store`; tạo **domain** `my-company` (đại diện công ty, nơi lưu dữ liệu package) và chọn KMS key (dùng AWS managed key). Kết quả có 2 repo: `pypi-store` (có external connection tới PyPI công khai) và demo repository (upstream là pypi-store).
- Mở CloudShell, xem *connection instructions* chọn pip. **Gotcha:** lệnh login tự động báo không tìm thấy `pip` vì CloudShell chỉ có `pip3`; làm thủ công: lấy authorization token từ CodeArtifact (gắn với domain, domain owner, region) và export, rồi `pip3 config set ...`. Token **hiệu lực 12 giờ**, hết hạn phải chạy lại.
- `pip3 install response` kéo package từ CodeArtifact; các dependency của nó cũng được tải. Trong console thấy package xuất hiện ở **cả demo repo lẫn repo có external connection** (mỗi nơi giữ một bản).
- Cài `response==0.4.0` thì phiên bản này cũng xuất hiện sau khoảng 30 giây (có thể phải chờ).
- Có sẵn mẫu **repository policy** (read-only, read/publish, full access) và **domain policy** (contributor, full access cho IAM principal hoặc organization).
- Dọn dẹp: xóa hai repo rồi xóa domain.

**➕ Mẹo**
- Token hết hạn sau 12 giờ (mặc định) nên lỗi 401 khi `pip`/`npm` thường do cần lấy token lại.
- Package chỉ xuất hiện ở repo khi đã được yêu cầu, nên "không thấy package" ngay sau khi tạo repo là bình thường.
- Dọn dẹp: xóa repository trước, rồi mới xóa domain.

---

## Bài: EC2 Image Builder

### Slide 89 · EC2 Image Builder
![Slide 89](images/slide-0089.png)

**🎙️ Theo bài giảng**
- Dịch vụ tự động tạo VM hoặc container image: tạo, duy trì, validate và test **AMI**. Chạy theo lịch (hàng tuần, khi package cập nhật...) hoặc theo automation.
- **Miễn phí**, chỉ trả tiền tài nguyên bên dưới (EC2). AMI có thể publish tới nhiều region và nhiều account.
- Quy trình: tạo **builder EC2 instance** gần như trống → áp **build components** để tùy chỉnh phần mềm → tạo AMI → tạo **test EC2 instance** từ AMI và chạy test suite (AMI chạy được không, có an toàn không) → phân phối AMI.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Vấn đề: tạo "golden AMI" tay (chạy EC2, cài phần mềm, vá, chụp AMI) chậm và không lặp lại. Image Builder tự động hóa bằng **pipeline**: *image recipe* (AMI gốc + component) → build → test → distribute.
- *Component* là tài liệu YAML mô tả bước build/test. *Infrastructure configuration* chỉ định instance type, subnet, IAM role cho builder. *Distribution settings* chọn region/account.

**Ví dụ**: Mỗi tuần pipeline lấy Amazon Linux mới nhất, cài agent bảo mật + app, chạy test, tạo AMI, chia sẻ sang 3 account.

**Tình huống thi**: Cần AMI đã vá lỗi mới nhất, kiểm thử tự động, phân phối nhiều region, ít công sức vận hành. → **EC2 Image Builder** (có thể kích hoạt theo lịch). Tự viết script chạy trên EC2 hoặc dùng SSM Automation cũng làm được nhưng không có pipeline test/distribute tích hợp.

---

### Slide 90 · EC2 Image Builder – CICD Architecture
![Slide 90](images/slide-0090.png)

**🎙️ Theo bài giảng**
- CodePipeline điều phối: Stage 1 CodeCommit lấy code, CodeBuild build ra file thực thi. Stage 2 dùng CloudFormation tự động chạy EC2 Image Builder lấy build mới nhất và tạo AMI. Stage 3 CloudFormation làm **rolling update** cho ASG, thay dần instance từ AMI cũ sang AMI mới, mỗi lần một ít.
- Kết quả: tự động từ push code đến AMI và rollout lên production.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Image Builder được gọi như một phần của pipeline ứng dụng, thường qua **CloudFormation** (resource `AWS::ImageBuilder::*`).
- Stage 3 dùng CloudFormation cập nhật launch template của ASG với AMI mới và **UpdatePolicy** (`AutoScalingRollingUpdate`) để thay instance dần.

**Ví dụ (rút gọn)**:
```yaml
Resources:
  MyASG:
    Type: AWS::AutoScaling::AutoScalingGroup
    UpdatePolicy:
      AutoScalingRollingUpdate:
        MinInstancesInService: 2
        MaxBatchSize: 1
```

**Tình huống thi**: Mỗi lần có bản build mới cần tạo AMI mới và thay instance trong ASG không downtime. → CodePipeline + Image Builder + CloudFormation rolling update. Cũng có thể dùng **instance refresh** của ASG khi chỉ đổi AMI.

---

## Bài: EC2 Image Builder - Extras

### Slide 91 · EC2 Image Builder – Sharing using RAM
![Slide 91](images/slide-0091.png)

**🎙️ Theo bài giảng**
- Dùng **RAM (Resource Access Manager)** để chia sẻ image, recipe và component của EC2 Image Builder giữa các account hoặc trong AWS Organization: account A share, account B accept. Sau đó account B launch EC2 từ AMI được chia sẻ.

**➕ Bổ sung**

**Hiểu sâu hơn**
- **AWS RAM** chia sẻ tài nguyên mà không phải copy. Với Image Builder: chia sẻ *components, images, recipes* giữa account/OU, account nhận phải *accept* lời mời chia sẻ (hoặc dùng sharing trong Organization).
- Khác với chia sẻ AMI bằng *launch permission* (chỉ AMI); RAM chia sẻ cả công thức để team khác tự build.

**Tình huống thi**: Đội platform muốn các account khác dùng chung component bảo mật, không sao chép tay. → chia sẻ qua **RAM**. Copy component sang từng account khó duy trì.

**Bẫy**: Chia sẻ AMI cho account khác cần quyền với snapshot (và KMS key nếu mã hóa); RAM không thay thế điều đó cho AMI mã hóa.

---

### Slide 92 · EC2 Image Builder – Tracking Latest AMIs
![Slide 92](images/slide-0092.png)

**🎙️ Theo bài giảng**
- Muốn lưu AMI ID mới nhất vào **SSM Parameter Store** để cả tổ chức biết (ví dụ build hàng tuần có bản vá bảo mật mới nhất).
- Luồng: AMI mới được tạo → thông báo **SNS** → kích hoạt **Lambda** → Lambda ghi AMI ID vào SSM Parameter Store. Người dùng tra Parameter Store; CloudFormation tham chiếu AMI ID bằng **dynamic reference** tới SSM nên luôn dùng AMI mới nhất.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Image Builder có thể gửi thông báo **SNS** khi image hoàn tất. Lambda nhận, đọc AMI ID, `ssm:PutParameter` vào một tham số cố định (ví dụ `/golden/ami/latest`).
- Template CloudFormation dùng **SSM parameter type** hoặc dynamic reference để lấy AMI mới nhất mỗi lần deploy.

**Ví dụ**:
```yaml
Parameters:
  LatestAmi:
    Type: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>
    Default: /golden/ami/latest
```

**Tình huống thi**: Đảm bảo mọi stack luôn dùng AMI mới nhất mà không sửa template. → lưu AMI ID trong **Parameter Store** và tham chiếu bằng SSM parameter. Hardcode AMI ID trong template phải sửa từng lần.

---

## Bài: [SOA] AWS Amplify

### Slide 93 · AWS Amplify – web and mobile applications
![Slide 93](images/slide-0093.png)

**🎙️ Theo bài giảng**
- Amplify là bộ công cụ để phát triển và deploy ứng dụng web/mobile full stack; coi nó như **Elastic Beanstalk cho ứng dụng web và mobile**: một chỗ gom nhiều dịch vụ AWS.
- Developer dùng Amplify CLI tạo **backend**, bên trong dùng S3 (lưu trữ), Cognito (identity), AppSync và API Gateway (API), SageMaker (ML), Lex, Lambda, DynamoDB...
- Một nơi cấu hình authentication, storage, API (REST hoặc GraphQL), CI/CD, PubSub, Analytics, AI/ML predictions, monitoring.
- Kết nối code từ GitHub, CodeCommit, Bitbucket, GitLab hoặc upload trực tiếp; thêm Amplify Frontend Libraries (web, mobile, nhiều framework); deploy bằng Amplify Console, dùng CloudFront để phân phối.

**➕ Bổ sung**

**Hiểu sâu hơn**
- Amplify gom các dịch vụ AWS cho người làm front-end: hosting (S3 + CloudFront), auth (Cognito), API (AppSync/API Gateway), storage, CI/CD. Dev không cần học từng dịch vụ.
- Amplify Hosting dựng CI/CD từ Git: mỗi commit build và deploy tự động.

**Tình huống thi**: Team front-end muốn dựng nhanh web app có login, API, hosting và CI/CD với ít hiểu biết về hạ tầng. → **AWS Amplify**. Elastic Beanstalk cho ứng dụng server; CloudFormation cho IaC tổng quát.

| | Amplify | Elastic Beanstalk |
|---|---|---|
| Đối tượng | Web/mobile front-end, serverless | Ứng dụng server trên EC2 |
| Hosting | S3 + CloudFront | EC2 + ELB |

---

## Bài: AWS Amplify - Extras

### Slide 94 · AWS Amplify – Continuous Deployment
![Slide 94](images/slide-0094.png)

**🎙️ Theo bài giảng**
- Kết nối CodeCommit và có **một deployment Amplify cho mỗi branch**. Ví dụ branch development gắn domain `dev.example.com`, branch production gắn `example.com` (custom domain, ví dụ qua Route 53).

**➕ Bổ sung**

**Hiểu sâu hơn**
- Amplify Hosting liên kết **mỗi branch** với một môi trường riêng. Push vào branch → build → deploy tự động. Cũng có **preview** cho pull request.
- Gắn domain tùy chỉnh (Route 53 hoặc DNS ngoài); Amplify cấp HTTPS (certificate) tự động.

**Ví dụ**: branch `dev` → `dev.example.com`, branch `main` → `example.com`. Merge `dev` vào `main` thì prod được cập nhật.

**Tình huống thi**: Cần môi trường riêng cho từng nhánh với CI/CD mà không tự dựng pipeline. → Amplify Hosting nhiều branch. Tự tạo CodePipeline cho từng nhánh tốn công hơn.

