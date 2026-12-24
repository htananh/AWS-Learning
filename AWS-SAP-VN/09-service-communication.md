# Phần 09 – Service Communication (Giao tiếp giữa dịch vụ)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 493–520, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 104 – Step Functions](#bài-104--step-functions) (slide 493–502)
- [Bài 105 – SQS](#bài-105--sqs) (slide 503–507)
- [Bài 106 – Amazon MQ](#bài-106--amazon-mq) (slide 508–509)
- [Bài 107 – Amazon SNS](#bài-107--amazon-sns) (slide 510–513)
- [Bài 108 – Amazon SNS – SQS Fan Out Pattern](#bài-108--amazon-sns--sqs-fan-out-pattern) (slide 514–519)
- [Bài 109 – SNS – Dead Letter Queues](#bài-109--sns--dead-letter-queues) (slide 520)

---

## Bài 104 – Step Functions

### Slide 493 · Service Communication
![Slide 493](images/slide-0493.png)

**🎙️ Theo bài giảng**
Slide mở đầu chương (không có lời giảng riêng). Chương gồm Step Functions, SQS, Amazon MQ, SNS.

**➕ Bổ sung**
Chương này nói về cách các thành phần trong hệ thống giao tiếp: điều phối (Step Functions), hàng đợi (SQS), message broker (Amazon MQ) và pub/sub (SNS).

---

### Slide 494 · AWS Step Functions
![Slide 494](images/slide-0494.png)

**🎙️ Theo bài giảng**
- Thi không cần hiểu sâu Step Functions, nhưng phải biết nó làm được gì và đặt ở đâu trong kiến trúc.
- Là workflow trực quan, serverless, để điều phối Lambda (và cả dịch vụ khác).
- Luồng được mô tả bằng một **state machine** dạng JSON.
- Tính năng: tuần tự, song song, điều kiện, timeout, xử lý lỗi...
- Một execution chạy tối đa **1 năm** (solution architect cần nhớ).
- Có thể làm bước "human approval": dừng đến khi có người duyệt rồi mới đi tiếp.
- Nối nhiều Lambda bằng Step Functions là mẫu rất phổ biến, nhưng giữa các lần gọi có thêm độ trễ vì phải truyền dữ liệu từ hàm này sang hàm kia.

**➕ Bổ sung**
- Use case: xử lý đơn hàng: kiểm tra kho → tính tiền → chờ quản lý duyệt nếu đơn lớn → gửi mail; lỗi thì retry hoặc rẽ sang nhánh hoàn tiền.
- Mẹo thi: thấy "orchestrate", "workflow nhiều bước", "chờ duyệt", "chạy lâu nhiều ngày/tháng" → **Step Functions**.

**Hiểu sâu hơn**
- Vấn đề: nối nhiều Lambda bằng cách hàm này gọi hàm kia thì logic điều phối (retry, rẽ nhánh, timeout) nằm lẫn trong code, khó theo dõi và khó sửa.
- Step Functions tách phần điều phối ra khỏi code. Bạn khai báo **state machine** bằng Amazon States Language (JSON). Mỗi bước là một **state** (Task, Choice, Parallel, Map, Wait, Succeed, Fail). Dịch vụ giữ trạng thái giữa các bước, nên hàm Lambda không cần biết hàm tiếp theo là gì.
- Retry và Catch được khai báo ngay trong state, không cần tự viết vòng lặp.

**Ví dụ**
```json
{
  "StartAt": "ChargeCard",
  "States": {
    "ChargeCard": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:111122223333:function:charge",
      "Retry": [{"ErrorEquals": ["States.TaskFailed"], "MaxAttempts": 3}],
      "Catch": [{"ErrorEquals": ["States.ALL"], "Next": "Refund"}],
      "Next": "Ship"
    },
    "Ship":   {"Type": "Task", "Resource": "arn:aws:lambda:us-east-1:111122223333:function:ship", "End": true},
    "Refund": {"Type": "Fail"}
  }
}
```

**Tình huống thi**
Một quy trình duyệt khoản vay gồm 6 bước, có bước chờ nhân viên duyệt vài ngày, và phải retry khi một API ngoài lỗi. Nên dùng gì?
Đáp án: **Step Functions Standard** với callback/human approval (task token). Lambda gọi Lambda sai vì Lambda chỉ chạy tối đa 15 phút và không giữ trạng thái chờ nhiều ngày. SQS chỉ đệm message, không điều phối nhánh và retry theo logic.

**Bẫy thường gặp**
| Cần | Chọn |
|---|---|
| Workflow nhiều bước, retry, chờ người duyệt | Step Functions |
| Chỉ tách rời producer/consumer | SQS |
| Phản ứng theo sự kiện, định tuyến theo rule | EventBridge |

---

### Slide 495 · Visual workflow in Step Functions
![Slide 495](images/slide-0495.png)

**🎙️ Theo bài giảng**
- Console vẽ đồ thị từ JSON state machine.
- Khi execution chạy, thấy theo thời gian thực từng bước ở các trạng thái: success, failed, canceled, in progress.
- Xong rồi vẫn xem lại được toàn bộ đường đi của execution.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Đồ thị này không chỉ để xem. Với mỗi state, bạn mở được **input và output** của bước đó, nên debug nhanh: biết bước nào lỗi và dữ liệu vào lúc đó là gì.
- Workflow Studio cho phép kéo thả state để dựng state machine, rồi xuất ra JSON.

**Tình huống thi**
Nhóm vận hành muốn thấy trực quan execution nào đang kẹt và ở bước nào, mà không viết thêm code giám sát. Đáp án: console Step Functions (execution history/graph view). Nếu cần cảnh báo, kết hợp **CloudWatch metrics/alarm** (ví dụ `ExecutionsFailed`) và EventBridge cho sự kiện đổi trạng thái execution.

---

### Slide 496 · Step Function Integrations
![Slide 496](images/slide-0496.png)

**🎙️ Theo bài giảng**
- **Optimized integrations**: gọi Lambda; chạy AWS Batch job; chạy ECS task và chờ nó xong; thao tác item trong DynamoDB; publish vào SNS, SQS; chạy job EMR, Glue, SageMaker; chạy một Step Functions workflow khác.
- **AWS SDK integrations**: truy cập hơn **200 dịch vụ AWS** trực tiếp từ state machine, hoạt động như một lời gọi API SDK thông thường.
- Kết luận của thầy: Step Functions rất đa năng.

**➕ Bổ sung**
Ghi DynamoDB hoặc gửi SQS ngay trong workflow, không cần Lambda trung gian: ít code, ít thứ phải bảo trì.

**Hiểu sâu hơn**
- **Optimized integration**: AWS viết sẵn cách gọi, hiểu tham số của dịch vụ đó, và hỗ trợ các kiểu chờ kết quả.
- **AWS SDK integration**: gọi trực tiếp API của hơn 200 dịch vụ. Dùng khi dịch vụ hay API cần chưa có optimized integration.
- Ba kiểu gọi (`Resource` ARN khác nhau): **Request Response** (gọi xong đi tiếp), **Run a Job `.sync`** (chờ job xong, ví dụ ECS task, Glue), **Wait for Callback `.waitForTaskToken`** (dừng đến khi hệ thống ngoài trả token).

**Ví dụ**
Ghi thẳng vào DynamoDB, không cần Lambda:
```json
"SaveOrder": {
  "Type": "Task",
  "Resource": "arn:aws:states:::dynamodb:putItem",
  "Parameters": {
    "TableName": "Orders",
    "Item": {"orderId": {"S.$": "$.orderId"}}
  },
  "End": true
}
```

**Tình huống thi**
Workflow cần chạy một ECS Fargate task và chỉ đi tiếp khi task kết thúc. Đáp án: Resource `arn:aws:states:::ecs:runTask.sync`. Tự viết Lambda poll trạng thái task là thừa, tốn tiền và thêm code phải bảo trì.

---

### Slide 497 · Step Functions Workflow Triggers
![Slide 497](images/slide-0497.png)

**🎙️ Theo bài giảng**
Các cách khởi động một state machine:
- AWS Management Console.
- AWS SDK (API `StartExecution`).
- AWS CLI (`start-execution`).
- Lambda (cũng qua SDK).
- API Gateway: mỗi lời gọi API có thể kích hoạt một workflow.
- EventBridge: tích hợp rất rộng.
- CodePipeline: gọi Step Functions trong CI/CD.
- Một Step Functions khác.

**➕ Bổ sung**
```bash
aws stepfunctions start-execution \
  --state-machine-arn arn:aws:states:us-east-1:111122223333:stateMachine:Order \
  --input '{"orderId":"1036"}'
```

**Hiểu sâu hơn**
Trigger không nằm trong state machine. Một thứ bên ngoài phải gọi `StartExecution`. Chọn trigger theo nguồn sự kiện:
| Nguồn | Trigger |
|---|---|
| Người dùng gọi REST API | API Gateway (service integration) |
| Sự kiện AWS, lịch cron | EventBridge rule / Scheduler |
| Pipeline CI/CD | CodePipeline action |
| Code ứng dụng | SDK `StartExecution` |

**Ví dụ**
Rule EventBridge khởi động workflow khi file upload lên S3 (S3 gửi event sang EventBridge):
```json
{
  "source": ["aws.s3"],
  "detail-type": ["Object Created"],
  "detail": {"bucket": {"name": ["my-upload-bucket"]}}
}
```
Target của rule là state machine; EventBridge cần IAM role có `states:StartExecution`.

**Tình huống thi**
Mỗi đêm 2h cần chạy một workflow ETL nhiều bước, ít vận hành nhất. Đáp án: EventBridge Scheduler/rule theo lịch → Step Functions. Chạy một EC2 có cron là sai vì phải quản lý server.

---

### Slide 498 · Step Functions – Sample Projects
![Slide 498](images/slide-0498.png)

**🎙️ Theo bài giảng**
- Slide cho URL trang sample projects trong console; ứng dụng của Step Functions rất nhiều.
- Ví dụ thầy nêu: xử lý lượng lớn message từ SQS bằng SQS + Lambda; huấn luyện model ML khi phải đồng bộ SageMaker, Lambda, S3; quản lý batch job; chạy Fargate task khi có sự kiện.
- Ý chính: hễ cần nối chuỗi và điều phối các thứ trên AWS, Step Functions thường là cách tốt nhất.

**➕ Bổ sung**
**Hiểu sâu hơn**
Các sample project là mẫu dựng sẵn (có CloudFormation/IaC) để bạn deploy và chạy thử. Ba mẫu hay gặp ngoài đời:
- **Map state** để xử lý song song nhiều phần tử (mỗi file trong một danh sách).
- Vòng lặp **poll job**: Wait → kiểm tra trạng thái → Choice → quay lại hoặc kết thúc.
- **Callback pattern** để chờ hệ thống bên ngoài.

**Tình huống thi**
Cần xử lý 10.000 ảnh trong S3, mỗi ảnh một Lambda, rồi gom kết quả. Đáp án: Step Functions với **Map state** (Distributed Map cho quy mô lớn, đọc danh sách trực tiếp từ S3). Dùng một Lambda duy nhất lặp qua tất cả ảnh sẽ chạm giới hạn 15 phút.

---

### Slide 499 · Step Functions – Tasks
![Slide 499](images/slide-0499.png)

**🎙️ Theo bài giảng**
Các loại task cần nhớ cho kỳ thi:
- **Lambda task**: gọi một hàm Lambda.
- **Activity task**: bạn dựng một HTTP activity worker (EC2, thiết bị mobile, hoặc data center on-premises). Worker này **poll** dịch vụ Step Functions để hỏi có việc gì không, và Step Functions giao việc. Không phải serverless.
- **Service task**: tích hợp trực tiếp với dịch vụ AWS được hỗ trợ: Lambda, ECS task, Fargate, DynamoDB, Batch job, SNS topic, SQS queue.
- **Wait task**: chờ một khoảng thời gian hoặc đến một mốc thời gian.
- Câu hỏi hay gặp: Step Functions có tích hợp với **Mechanical Turk** không? Không. Gặp Mechanical Turk thì thường đáp án là **SWF** (bài sau), không phải Step Functions.

**➕ Bổ sung**
| Loại task | Ai thực thi |
|---|---|
| Lambda / Service task | AWS (serverless) |
| Activity task | Worker do bạn tự chạy, poll về |

**Hiểu sâu hơn**
- **Activity task** dùng khi việc phải chạy ở nơi Lambda không với tới, ví dụ server on-premises hoặc phần mềm cần cài đặt riêng. Worker chủ động hỏi (`GetActivityTask`), làm xong thì báo `SendTaskSuccess` hoặc `SendTaskFailure`. Vì worker gọi ra ngoài, không cần mở cổng inbound vào data center.
- **Wait state** dùng `Seconds` hoặc `Timestamp`, không tốn compute khi chờ.

**Tình huống thi**
Một workflow cần chạy bước xử lý trên máy chủ on-premises, không thể chuyển lên cloud. Đáp án: **Activity task** với worker on-premises poll Step Functions. Lambda không chạy được on-premises; service task chỉ gọi dịch vụ AWS.

**So sánh**
| Cần | Đáp án |
|---|---|
| Chờ con người duyệt qua email/ticket | Task với `.waitForTaskToken` |
| Worker tự quản lý, poll | Activity task |
| Mechanical Turk | SWF, không phải Step Functions |

---

### Slide 500 · Step Functions – Standard vs. Express
![Slide 500](images/slide-0500.png)

**🎙️ Theo bài giảng**
- **Standard** là loại ra đầu tiên: tối đa 1 năm; khoảng 2.000 execution bắt đầu mỗi giây; khoảng 4.000 state transition mỗi giây mỗi tài khoản; tính tiền theo **state transition** (mỗi lần execution đi qua một bước); xem được execution history; ngữ nghĩa **exactly-once**.
- **Express** ra đời vì một số khách thấy Standard đắt khi tải cao và không cần đến 1 năm, chỉ cần việc rất ngắn và nhanh: tối đa **5 phút**; hơn 100.000 execution bắt đầu mỗi giây; state transition gần như không giới hạn; tính tiền theo số execution, thời lượng và bộ nhớ (giống Lambda); không có history riêng, chỉ xem qua **CloudWatch Logs** bằng cách bật logging; ngữ nghĩa **at-least-once**.
- Tóm lại: Express cho workflow nhanh, thông lượng cao; Standard cho workflow dài, thông lượng thấp hơn. Hiểu mức này là đủ để thi.

**➕ Bổ sung**
| | Standard | Express |
|---|---|---|
| Thời gian tối đa | 1 năm | 5 phút |
| Tốc độ bắt đầu | >2.000/s | >100.000/s |
| Tính tiền | Theo state transition | Theo execution, thời gian, bộ nhớ |
| Ngữ nghĩa | Exactly-once | At-least-once |

Mẹo thi: IoT/streaming khối lượng lớn, mỗi lần vài giây → Express. Có bước duyệt tay, chạy nhiều giờ/ngày, không được chạy trùng → Standard. Express là at-least-once nên các bước nên **idempotent**.

**Hiểu sâu hơn**
- Standard tính tiền theo state transition, nên workflow ngắn nhưng chạy hàng triệu lần sẽ rất đắt. Express tính theo số request và thời lượng/bộ nhớ nên rẻ hơn khi tải cao.
- Express không giữ execution history trong console; muốn tra cứu phải bật **logging sang CloudWatch Logs**.
- At-least-once nghĩa là một bước có thể chạy hai lần. Thiết kế bước ghi dữ liệu theo kiểu **idempotent** (ví dụ dùng `orderId` làm khóa, ghi có điều kiện).

**Ví dụ**
- 1 triệu sự kiện IoT mỗi phút, mỗi sự kiện xử lý 2 giây → **Express**.
- Quy trình onboarding nhân viên chạy 3 tuần, có chờ duyệt → **Standard**.

**Tình huống thi**
Chi phí Step Functions tăng mạnh vì hàng trăm nghìn workflow ngắn (dưới 1 phút) mỗi giờ. Đáp án: chuyển sang **Express**. Giữ Standard rồi tăng quota không giải quyết bài toán chi phí. Ngược lại, workflow cần "exactly-once" cho thanh toán thì không dùng Express.

---

### Slide 501 · Step Functions – Express Workflow – Synchronous vs. Asynchronous
![Slide 501](images/slide-0501.png)

**🎙️ Theo bài giảng**
- **Synchronous Express**: người gọi chờ workflow xong rồi nhận kết quả. Hợp để điều phối microservice, xử lý lỗi, retry, task song song. Ví dụ: user gọi API Gateway → API Gateway bắt đầu workflow và chờ → kết quả trả về API Gateway → trả cho user.
- **Asynchronous Express**: không chờ workflow xong. Hợp với việc không cần phản hồi tức thì, messaging. Ví dụ: API Gateway chỉ khởi động workflow, trả lại "start confirmed". User biết workflow đã chạy nhưng không biết kết quả từ request này.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Sync dùng API `StartSyncExecution`: kết nối giữ mở đến khi workflow xong (tối đa 5 phút, cũng là giới hạn Express). Hợp khi người gọi cần kết quả ngay.
- Async dùng `StartExecution`: trả về ngay execution ARN; kết quả đọc sau qua CloudWatch Logs hoặc workflow tự gửi kết quả đi (SNS, SQS, DynamoDB).
- Với API Gateway, REST API hỗ trợ cả hai. Bạn chọn trong integration request.

**Ví dụ**
```
Sync : Client -> API GW -> StartSyncExecution (Express) -> ... -> kết quả -> API GW -> Client
Async: Client -> API GW -> StartExecution (Express) -> trả 200 "started"
                                  \-> workflow chạy nền -> ghi DynamoDB / publish SNS
```

**Tình huống thi**
Ứng dụng web cần gọi workflow 3 bước và hiển thị kết quả trong cùng request, mất khoảng 2 giây. Đáp án: **Express Synchronous** qua API Gateway. Async không trả kết quả. Standard không hỗ trợ gọi đồng bộ kiểu này.

---

### Slide 502 · Step Functions – Solution Architecture
![Slide 502](images/slide-0502.png)

**🎙️ Theo bài giảng**
- Có ba cách kích hoạt trong sơ đồ: SDK/CLI; EventBridge (hầu như dịch vụ nào cũng kích hoạt được); API Gateway qua **service proxy integration**, để người dùng gọi REST API là chạy workflow (sync hoặc async như vừa thấy).
- State machine mô tả bằng JSON, có biểu diễn trực quan, và tích hợp với Lambda, DynamoDB, SQS...
- Điều thầy muốn nhấn: Step Functions không chỉ gồm Lambda. Nó tích hợp sâu với dịch vụ khác, ví dụ đọc DynamoDB hoặc gửi SQS ngay từ Step Functions mà không cần Lambda.

**➕ Bổ sung**
**Hiểu sâu hơn**
API Gateway có thể gọi trực tiếp API của AWS service (service integration) bằng mapping template, không cần Lambda ở giữa. Với Step Functions, API Gateway gọi `StartExecution` hoặc `StartSyncExecution`. Như vậy bạn có một REST endpoint nhưng backend là workflow serverless hoàn toàn, ít code.

**Ví dụ**
```
User -> API Gateway (REST) -> Step Functions Express (sync)
                                 |-> Lambda: validate
                                 |-> DynamoDB: GetItem (SDK integration)
                                 \-> SQS: SendMessage (SDK integration)
```

**Tình huống thi**
Cần endpoint REST kích hoạt quy trình nhiều bước, giảm tối đa số Lambda phải viết. Đáp án: API Gateway service integration → Step Functions, các bước đọc/ghi dùng SDK integration. Đặt một Lambda "proxy" ở giữa chỉ để gọi `StartExecution` là thêm một thành phần không cần thiết.

---

## Bài 105 – SQS

### Slide 503 · Amazon SQS
![Slide 503](images/slide-0503.png)

**🎙️ Theo bài giảng**
- SQS là queue managed, serverless, tích hợp IAM để bảo mật.
- Standard queue scale cực lớn, không cần provision.
- Mục đích chính: **decouple** các dịch vụ để scale độc lập và xử lý bất đồng bộ.
- Không hợp với message lớn: tối đa **1.024 KB**. Muốn gửi file 10 MB: upload lên S3, lấy S3 key, gửi key qua SQS; consumer nhận key rồi lấy file từ S3.
- Consumer đọc được từ EC2 (có thể do Auto Scaling group quản lý) hoặc Lambda (qua event source mapping).
- Kiến trúc hay gặp: SQS làm **write buffer cho DynamoDB**. Thay vì ghi thẳng và bị throttle, ghi vào SQS (scale mượt), rồi một ứng dụng riêng lấy từ SQS ghi vào DynamoDB.
- **SQS FIFO**: message nhận theo đúng thứ tự gửi. Vì ràng buộc thứ tự nên giới hạn 300 msg/s không batch, tối đa 3.000 msg/s khi batch.

**➕ Bổ sung**
Mẹo thi: "decouple", "xử lý ít nhất một lần", "đệm tải" → SQS. "Cần đúng thứ tự" → SQS FIFO.

**Hiểu sâu hơn**
- Producer gửi message, SQS lưu nhiều bản trên nhiều AZ. Consumer **poll** (kéo) message. Nhận xong, message không bị xóa mà bị ẩn trong thời gian **visibility timeout** (mặc định 30 giây). Consumer xử lý xong phải gọi `DeleteMessage`; nếu không, message hiện lại và bị xử lý lần nữa.
- Standard queue: **at-least-once**, thứ tự best-effort, nên consumer phải idempotent. FIFO: giữ thứ tự theo Message Group ID, khử trùng bằng deduplication ID.
- Retention mặc định 4 ngày, tối đa 14 ngày.
- Scale consumer theo độ dài queue: CloudWatch metric `ApproximateNumberOfMessagesVisible` → Auto Scaling group.

**Ví dụ**
```
Web -> API GW -> SQS -> Lambda (batch 10) -> DynamoDB
```
Flash sale: 50.000 request/giây ghi đơn. Ghi thẳng DynamoDB bị throttle. Đặt SQS ở giữa, consumer ghi với tốc độ DynamoDB chịu được.

**Tình huống thi**
Ứng dụng upload video lớn 200 MB cần chuyển cho worker xử lý. Đáp án: lưu video vào **S3**, gửi S3 key qua SQS. Nhét thẳng video vào message sai vì vượt giới hạn kích thước.

**So sánh**
| | SQS | SNS | Kinesis Data Streams |
|---|---|---|---|
| Mô hình | Queue, 1 consumer xử lý mỗi message | Pub/Sub, push | Stream, nhiều consumer đọc lại được |
| Giữ message | Xóa sau khi xử lý | Không lưu | Giữ theo retention, replay được |

---

### Slide 504 · Amazon SQS – Dead Letter Queue (DLQ)
![Slide 504](images/slide-0504.png)

**🎙️ Theo bài giảng**
- Kịch bản: consumer không xử lý xong message trong **visibility timeout** (lỗi, hoặc không đủ thời gian) thì message tự quay lại queue.
- Nếu việc này xảy ra liên tục (ví dụ consumer không hiểu nội dung message) thì thành vòng lặp lỗi, là vấn đề lớn.
- Giải pháp: đặt ngưỡng **MaximumReceives**. Vượt ngưỡng, SQS coi message là bất thường và chuyển nó sang **Dead Letter Queue**; message bị bỏ khỏi queue đầu và nằm ở queue thứ hai để xử lý sau.
- DLQ rất hữu ích để debug. Nó cũng là một SQS queue nên bạn vẫn phải xử lý message trong đó, nhưng có thêm thời gian tìm nguyên nhân.
- DLQ của FIFO queue phải là FIFO; DLQ của Standard queue phải là Standard.
- Message trong DLQ phải được xử lý trước khi hết hạn, nên đặt retention dài, ví dụ **14 ngày**.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Cấu hình bằng **redrive policy** trên queue nguồn: `deadLetterTargetArn` và `maxReceiveCount`. Mỗi lần message được nhận mà không bị xóa, `ReceiveCount` tăng 1. Vượt ngưỡng thì SQS chuyển sang DLQ.
- Message "poison" (dữ liệu sai định dạng) sẽ không bao giờ xử lý được. Không có DLQ, nó lặp mãi và tốn tài nguyên.
- Đặt cảnh báo CloudWatch trên `ApproximateNumberOfMessagesVisible` của DLQ để biết khi có message lỗi.

**Ví dụ**
```bash
aws sqs set-queue-attributes --queue-url https://sqs.us-east-1.amazonaws.com/111122223333/orders \
  --attributes '{"RedrivePolicy":"{\"deadLetterTargetArn\":\"arn:aws:sqs:us-east-1:111122223333:orders-dlq\",\"maxReceiveCount\":\"5\"}"}'
```

**Tình huống thi**
Một số message làm consumer crash liên tục, làm chậm cả queue. Đáp án: cấu hình DLQ với `maxReceiveCount` phù hợp. Tăng visibility timeout không giúp vì message vẫn lỗi. Xóa message bằng tay là không bền vững.

**Bẫy**
- Retention của message vào DLQ tính từ thời điểm message được gửi lần đầu vào queue nguồn (với standard queue), nên đặt retention DLQ dài hơn queue nguồn.
- DLQ và queue nguồn phải cùng loại (Standard hay FIFO), cùng account và cùng region.

---

### Slide 505 · SQS DLQ – Redrive to Source
![Slide 505](images/slide-0505.png)

**🎙️ Theo bài giảng**
- **Redrive to source** giúp tiêu thụ message trong DLQ để hiểu chúng sai ở đâu.
- Quy trình: message không xử lý được nằm trong DLQ → kiểm tra và debug thủ công → sửa code consumer (nếu message vốn đúng) → redrive message từ DLQ về source queue (hoặc queue khác), theo lô, không cần code tự viết.
- Consumer xử lý lại message mà không biết nó từng vào DLQ.

**➕ Bổ sung**
**Hiểu sâu hơn**
Trước đây muốn đưa message từ DLQ về lại queue chính, bạn phải viết script đọc và gửi lại. Nay chỉ cần bấm **Start DLQ redrive** trong console hoặc dùng API `StartMessageMoveTask`. Có thể đặt tốc độ chuyển (số message mỗi giây) để không làm quá tải consumer vừa sửa.

**Ví dụ**
```bash
aws sqs start-message-move-task \
  --source-arn arn:aws:sqs:us-east-1:111122223333:orders-dlq \
  --max-number-of-messages-per-second 20
```
Quy trình: cảnh báo DLQ → xem message → fix bug consumer, deploy → redrive.

**Tình huống thi**
Sau khi sửa lỗi consumer, 5.000 message trong DLQ cần được xử lý lại với ít công sức nhất. Đáp án: **DLQ redrive** về source queue. Viết Lambda tự đọc DLQ rồi gửi lại thì được nhưng thừa công. Redrive trước khi sửa lỗi thì message lại rơi vào DLQ.

---

### Slide 506 · Lambda – Event Source Mapping (SQS & SQS FIFO)
![Slide 506](images/slide-0506.png)

**🎙️ Theo bài giảng**
- Event source mapping poll SQS (mặc định dùng **long polling**, đã tối ưu), nhận về một lô rồi gọi hàm Lambda với lô đó.
- Cấu hình: chọn queue nguồn và **batch size 1–10** message. Batch 1 là đọc từng message nhanh nhất; 10 hiệu quả hơn.
- Khuyến nghị trong tài liệu AWS: **visibility timeout của queue = 6 lần timeout của hàm Lambda**, để message đang bị đọc lại không hết hạn khi hàm chưa xong.
- Muốn dùng DLQ: đặt ở **SQS queue**, không đặt ở Lambda. DLQ của Lambda chỉ áp dụng cho lần gọi **bất đồng bộ**; đặt ở hàm sẽ không có tác dụng với message SQS.
- Cách khác: **Lambda Destinations** cho trường hợp thất bại; đích có thể là SNS topic hoặc SQS queue.

**➕ Bổ sung**
Mẹo thi: "message lỗi từ SQS không biến mất, cấu hình DLQ ở đâu?" → trên **SQS queue** (redrive policy), không phải trên hàm Lambda.

**Hiểu sâu hơn**
- Lambda có một nhóm poller đọc SQS thay bạn. Hàm chỉ được gọi khi có message; không cần tự viết vòng poll. Khi message chất đống, Lambda tăng số poller/hàm chạy song song.
- Nếu hàm lỗi, **cả batch** quay lại queue sau visibility timeout. Một message hỏng làm cả lô bị xử lý lại. Dùng **partial batch response** (`ReportBatchItemFailures`) để chỉ trả về các message lỗi.
- Visibility timeout nhỏ hơn timeout hàm thì message hiện lại khi hàm còn đang chạy, gây xử lý trùng. Vì vậy AWS khuyến nghị gấp khoảng 6 lần.

**Ví dụ**
```python
def handler(event, ctx):
    failed = []
    for r in event["Records"]:
        try: process(r["body"])
        except Exception: failed.append({"itemIdentifier": r["messageId"]})
    return {"batchItemFailures": failed}
```

**Tình huống thi**
Hàm Lambda đọc SQS, message lỗi bị xử lý lại vô hạn và không vào DLQ của hàm. Đáp án: đặt **DLQ + maxReceiveCount trên SQS queue**. Lambda DLQ chỉ dùng cho gọi async (S3, SNS, EventBridge).

**So sánh**
| | Lambda DLQ | Lambda Destinations | SQS DLQ |
|---|---|---|---|
| Áp dụng cho | Gọi async | Gọi async | Message trong queue |
| Dùng cho SQS event source | Không | Không (nguồn là poll) | Có |

---

### Slide 507 · SQS - Solution Architecture
![Slide 507](images/slide-0507.png)

**🎙️ Theo bài giảng**
- Mô hình request/response bất đồng bộ: client đẩy việc vào **SQS request queue**; work processor đọc, xử lý, rồi gửi kết quả vào **SQS response queue** để client đọc.
- Lợi ích: **decoupling** (scale hai phía độc lập), **fault tolerance** (processor hỏng thì processor khác nhận việc), **load balancing** (scale ngang khi xử lý request). SQS tự nó cũng scale tốt.
- Đây chỉ là một ví dụ; SQS dùng được trong rất nhiều kiến trúc. Hễ thấy cần decouple và đảm bảo việc được xử lý ít nhất một lần thì SQS là đáp án tốt.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Mỗi request mang một **correlation ID** (và địa chỉ response queue nếu có nhiều client). Client dùng ID để khớp phản hồi với yêu cầu.
- Worker nằm trong Auto Scaling group, scale theo số message chờ. Nếu một worker chết giữa chừng, message hiện lại sau visibility timeout và worker khác lấy.
- Muốn biết chính xác "message trên mỗi instance" để scale, dùng custom metric = `ApproximateNumberOfMessagesVisible` / số instance.

**Ví dụ**
```
Client -> SQS request -> ASG workers (EC2/Lambda) -> SQS response -> Client
                              \-> lỗi nhiều lần -> DLQ
```

**Tình huống thi**
Web tier gọi trực tiếp tier xử lý ảnh, khi tải tăng thì mất request. Đáp án: chèn **SQS** giữa hai tier, tier xử lý scale theo độ dài queue. Tăng kích thước instance tier xử lý không loại bỏ nguy cơ mất request khi tải đột biến. ELB trước tier xử lý không đệm được request khi backend quá tải.

---

## Bài 106 – Amazon MQ

### Slide 508 · Amazon MQ
![Slide 508](images/slide-0508.png)

**🎙️ Theo bài giảng**
- SQS và SNS là dịch vụ cloud-native, dùng giao thức/API độc quyền của AWS.
- Ứng dụng on-premises truyền thống hay dùng giao thức mở: **MQTT, AMQP, STOMP, OpenWire, WSS**. Khi migrate lên cloud, có thể không muốn viết lại ứng dụng theo API của SQS/SNS.
- **Amazon MQ**: managed message broker cho **RabbitMQ** và **ActiveMQ** (hai công nghệ on-premises cung cấp các giao thức mở trên).
- Hệ quả: scale không bằng SQS/SNS (gần như vô hạn); chạy trên server nên có thể gặp sự cố server, vì vậy dùng **Multi-AZ với failover** để sẵn sàng cao; một broker có cả tính năng **queue** (giống SQS) lẫn **topic** (giống SNS).

**➕ Bổ sung**
| | SQS / SNS | Amazon MQ |
|---|---|---|
| Giao thức | API riêng của AWS | Giao thức mở |
| Scale | Rất lớn, serverless | Hạn chế hơn, chạy trên broker |
| Dùng khi | Ứng dụng mới trên cloud | Migrate ứng dụng cũ, giữ code |

Mẹo thi: "migrate ứng dụng dùng RabbitMQ/ActiveMQ/IBM MQ, ít sửa code nhất" → **Amazon MQ**.

**Hiểu sâu hơn**
- Amazon MQ chạy broker trên instance do bạn chọn loại (có thể cấu hình trong VPC). Bạn không cài đặt hay vá broker, nhưng vẫn là một cụm có kích thước cố định, không scale vô hạn như SQS.
- Multi-AZ: ActiveMQ dùng **active/standby** ở hai AZ (lưu trữ EFS), RabbitMQ dùng **cluster** trên nhiều AZ. Khi AZ lỗi, broker failover.
- Kết nối từ on-premises đến broker qua Direct Connect hoặc VPN, vì broker nằm trong VPC.

**Ví dụ**
Công ty có ứng dụng Java dùng JMS với ActiveMQ tại data center. Đổi sang SQS thì phải viết lại code gửi/nhận. Chuyển sang Amazon MQ chỉ cần đổi endpoint broker.

**Tình huống thi**
Ứng dụng on-premises dùng **AMQP/MQTT** để trao đổi message, cần migrate lên AWS mà **không sửa code**. Đáp án: **Amazon MQ**. SQS/SNS sai vì dùng API riêng của AWS nên phải viết lại. Tự cài RabbitMQ trên EC2 đúng chức năng nhưng tăng gánh nặng vận hành so với dịch vụ managed.

**So sánh**
| Điều kiện | Chọn |
|---|---|
| Ứng dụng mới, cloud-native | SQS/SNS |
| Cần giao thức mở, JMS, giữ code cũ | Amazon MQ |
| Cần scale cực lớn, rẻ | SQS/SNS |

---

### Slide 509 · Amazon MQ – Re-platform
![Slide 509](images/slide-0509.png)

**🎙️ Theo bài giảng**
- IBM MQ, TIBCO EMS, RabbitMQ, Apache ActiveMQ đều chuyển được sang Amazon MQ nhờ tương thích giao thức.
- Blog AWS trên slide minh họa việc chuyển từ IBM WebSphere MQ sang Amazon MQ.
- Thầy nhấn mạnh: đề thi sẽ hỏi về migration, cần chọn đúng công cụ cho đúng kiểu migrate.

**➕ Bổ sung**
Đây là kiểu **re-platform**: đổi nền tảng chạy, giữ nguyên ứng dụng.

**Hiểu sâu hơn**
Re-platform ("lift, tinker and shift") giữ kiến trúc ứng dụng nhưng thay phần hạ tầng bằng dịch vụ managed. Ở đây: broker tự vận hành (IBM MQ, RabbitMQ, ActiveMQ) thay bằng Amazon MQ. Lợi ích là bỏ việc vá lỗi, backup và HA của broker, mà không đụng vào code. Cách làm: dựng broker Amazon MQ trong VPC, nối mạng với on-premises (VPN/Direct Connect), chuyển dần producer/consumer.

**Tình huống thi**
Công ty có ActiveMQ on-premises, muốn giảm gánh nặng vận hành mà không sửa ứng dụng (tiêu chí: ít thay đổi nhất, nhanh nhất). Đáp án: **Amazon MQ (ActiveMQ)**. Refactor sang SQS/SNS là "re-architect": tốn công, không phải lựa chọn nhanh nhất.

**So sánh các chiến lược (6R)**
| Chiến lược | Ví dụ với message broker |
|---|---|
| Rehost | Chạy ActiveMQ trên EC2 |
| Replatform | Amazon MQ |
| Refactor | Viết lại dùng SQS/SNS |

---

## Bài 107 – Amazon SNS

### Slide 510 · Amazon SNS
![Slide 510](images/slide-0510.png)

**🎙️ Theo bài giảng**
- Bài toán: gửi một message cho nhiều bên nhận.
- Tích hợp trực tiếp: Buying service tự gửi email, gửi cho Fraud service, Shipping service, và cả SQS queue. Rất rườm rà vì mỗi lần thêm bên nhận lại phải viết thêm tích hợp.
- **Pub/Sub**: Buying service publish một message vào **SNS topic**; topic có nhiều subscriber, mỗi subscriber tự nhận bản message của mình.

**➕ Bổ sung**
**Hiểu sâu hơn**
- Tích hợp trực tiếp tạo **coupling**: Buying service phải biết từng bên nhận, và mỗi bên mới là một lần sửa code và deploy lại.
- Pub/Sub đảo ngược điều đó. Publisher chỉ biết topic. Bên nhận tự subscribe hoặc hủy mà publisher không đổi.
- SNS là **push**: message đẩy đến subscriber ngay, không lưu lại. Subscriber không sẵn sàng thì message có thể mất, trừ khi có retry/DLQ hoặc subscriber là SQS.

**Ví dụ**
```
Buying service -> SNS topic "orders" -> Email (kế toán)
                                     -> SQS (Fraud)
                                     -> Lambda (Shipping)
```

**Tình huống thi**
Một sự kiện đơn hàng cần thông báo đồng thời cho 5 hệ thống, và sau này sẽ thêm hệ thống khác mà không sửa service gốc. Đáp án: **SNS topic**. SQS đơn lẻ sai vì mỗi message chỉ một consumer xử lý. Gọi API tuần tự từng hệ thống tạo coupling.

---

### Slide 511 · Amazon SNS (subscribers)
![Slide 511](images/slide-0511.png)

**🎙️ Theo bài giảng**
- Event producer chỉ gửi vào một SNS topic.
- Có bao nhiêu event receiver (subscription) cũng được.
- Mỗi subscriber nhận **mọi** message của topic, trừ khi dùng tính năng lọc message (có, xem slide 519).
- Giới hạn: hơn 12 triệu subscription mỗi topic, 100.000 topic mỗi tài khoản (có thể tăng). Con số có thể đổi theo thời gian; **thi không hỏi giới hạn của SNS**.
- Subscriber gồm: email; SMS và mobile notification; HTTP(S) endpoint; SQS (gửi thẳng vào queue); Lambda (chạy code khi nhận message); Amazon Data Firehose (đẩy tiếp vào S3, Redshift...).

**➕ Bổ sung**
**Hiểu sâu hơn**
- Subscriber SQS, Lambda, Firehose: nhận trong AWS. Email, SMS, HTTP(S): cần **xác nhận subscription** (endpoint phải confirm), tránh việc ai đó đăng ký hộ người khác.
- SNS không có "đọc lại". Người đăng ký sau không nhận message cũ.
- Gửi SMS/push tới người dùng cuối (mobile push, SMS) cũng qua SNS.

**Ví dụ**
```bash
aws sns subscribe --topic-arn arn:aws:sns:us-east-1:111122223333:orders \
  --protocol sqs --notification-endpoint arn:aws:sqs:us-east-1:111122223333:fraud-q
```

**So sánh**
| | SNS | SQS |
|---|---|---|
| Kiểu | Push, pub/sub | Pull, queue |
| Lưu message | Không | Có (đến 14 ngày) |
| Số bên nhận mỗi message | Nhiều | Một consumer xử lý |

---

### Slide 512 · SNS integrates with a lot of AWS services
![Slide 512](images/slide-0512.png)

**🎙️ Theo bài giảng**
- Nhiều dịch vụ AWS gửi dữ liệu thẳng vào SNS: CloudWatch Alarms, thông báo của Auto Scaling group, thay đổi trạng thái CloudFormation, Budgets, S3 events, DMS, Lambda, DynamoDB, RDS events...
- Không cần học thuộc. Chỉ cần nhớ: có thông báo nào phát sinh trong AWS thì các dịch vụ đó gửi vào một SNS topic được chỉ định.

**➕ Bổ sung**
**Hiểu sâu hơn**
Mô hình phổ biến: dịch vụ AWS phát sự kiện vận hành → SNS topic → người hoặc hệ thống phản ứng. Ví dụ CloudWatch alarm → SNS → email on-call hoặc Lambda tự khắc phục. Để dịch vụ đó ghi vào topic, **access policy của topic** phải cho phép principal của dịch vụ (ví dụ `cloudwatch.amazonaws.com`, `s3.amazonaws.com`).

**Tình huống thi**
Khi ASG thêm hoặc bớt instance, đội vận hành muốn nhận email. Đáp án: cấu hình **ASG notifications** gửi vào SNS topic có subscription email. Viết Lambda poll ASG API là thừa.

**Bẫy**
Với phản ứng theo sự kiện có rule phức tạp (lọc theo nội dung, nhiều target, schedule) thì **EventBridge** thường phù hợp hơn SNS. SNS hợp cho fan-out đơn giản và thông báo.

---

### Slide 513 · Amazon SNS – Security
![Slide 513](images/slide-0513.png)

**🎙️ Theo bài giảng**
- Bảo mật giống SQS.
- Mã hóa: in-flight bằng HTTPS API (mặc định); at-rest bằng khóa KMS; client-side nếu client muốn tự mã hóa/giải mã (trách nhiệm của client).
- Kiểm soát truy cập: IAM policy điều chỉnh toàn bộ API của SNS là trung tâm.
- **SNS access policy**, giống S3 bucket policy: dùng cho truy cập **cross-account** vào topic, và để cho dịch vụ khác (như S3 events) ghi vào topic.

**➕ Bổ sung**
```json
{
  "Effect": "Allow",
  "Principal": {"Service": "s3.amazonaws.com"},
  "Action": "SNS:Publish",
  "Resource": "arn:aws:sns:us-east-1:111122223333:my-topic",
  "Condition": {"ArnLike": {"aws:SourceArn": "arn:aws:s3:::my-bucket"}}
}
```

**Hiểu sâu hơn**
- Hai lớp quyền: **IAM policy** (cho identity trong cùng account) và **topic policy** (resource-based). Truy cập cross-account hoặc từ dịch vụ AWS cần topic policy cho phép.
- Mã hóa at-rest dùng KMS. Nếu dùng **khóa do khách quản lý (CMK)**, khóa phải cho phép dịch vụ publish (ví dụ S3 hoặc CloudWatch) dùng `kms:GenerateDataKey` và `kms:Decrypt`. Quên bước này là lỗi hay gặp: S3 event không được gửi vào topic mã hóa.
- Có thể ép HTTPS bằng `aws:SecureTransport` trong policy.

**Ví dụ**
Cho account khác publish vào topic:
```json
{
  "Effect": "Allow",
  "Principal": {"AWS": "arn:aws:iam::444455556666:root"},
  "Action": "SNS:Publish",
  "Resource": "arn:aws:sns:us-east-1:111122223333:orders"
}
```

**Tình huống thi**
S3 event cần ghi vào một SNS topic đã bật mã hóa bằng KMS CMK nhưng không thấy message. Kiểm tra: topic access policy cho `s3.amazonaws.com` và **key policy** cho phép S3 dùng khóa. Khóa AWS managed `alias/aws/sns` không sửa được policy, nên không dùng được với nguồn như S3 hay CloudWatch; cần CMK.

---

## Bài 108 – Amazon SNS – SQS Fan Out Pattern

### Slide 514 · SNS + SQS: Fan Out
![Slide 514](images/slide-0514.png)

**🎙️ Theo bài giảng**
- Mục tiêu: một message đến nhiều SQS queue. Gửi riêng từng queue sẽ có vấn đề: app crash giữa chừng, gửi lỗi, hoặc sau này thêm queue.
- **Fan-out**: push **một lần** vào SNS topic, rồi subscribe bao nhiêu SQS queue tùy ý; mọi queue đều nhận message.
- Ví dụ: Buying service gửi một message vào SNS topic; Fraud service và Shipping service đọc từ queue riêng của mình.
- Mô hình tách rời hoàn toàn, không mất dữ liệu. SQS cho phép lưu dữ liệu, xử lý trễ và retry công việc.
- Có thể thêm SQS subscriber theo thời gian.
- Phải bảo đảm **access policy của SQS queue** cho phép SNS topic ghi vào.
- **Cross-region delivery**: SNS topic ở một region gửi được tới SQS queue ở region khác (nếu quyền cho phép).

**➕ Bổ sung**
Mẹo thi: "một sự kiện, nhiều hệ thống xử lý độc lập, không mất message" → SNS + SQS fan-out.

**Hiểu sâu hơn**
- Vì sao cần SQS sau SNS: SNS là push, không lưu. Mỗi consumer có queue riêng nên tự xử lý theo tốc độ của mình, retry độc lập, và có DLQ riêng. Consumer chết một giờ thì message vẫn nằm trong queue.
- Thêm consumer mới chỉ là tạo queue và subscribe, không đổi producer.
- Queue policy phải cho phép topic gửi, điều kiện theo `aws:SourceArn`.

**Ví dụ**
```json
{
  "Effect": "Allow",
  "Principal": {"Service": "sns.amazonaws.com"},
  "Action": "sqs:SendMessage",
  "Resource": "arn:aws:sqs:us-east-1:111122223333:fraud-q",
  "Condition": {"ArnEquals": {"aws:SourceArn": "arn:aws:sns:us-east-1:111122223333:orders"}}
}
```

**Tình huống thi**
Một sự kiện đơn hàng phải được hai hệ thống xử lý độc lập, mỗi hệ thống có thể ngừng vài giờ mà không mất sự kiện. Đáp án: **SNS topic + hai SQS queue**. Chỉ SNS với HTTP/Lambda subscriber dễ mất message khi subscriber ngừng quá lâu. Producer gửi hai lần vào hai queue không đảm bảo atomic nếu crash giữa chừng.

---

### Slide 515 · Application: S3 Events to multiple queues
![Slide 515](images/slide-0515.png)

**🎙️ Theo bài giảng**
- Giới hạn của S3 event: với mỗi tổ hợp (loại sự kiện, ví dụ object created) và prefix (ví dụ `images/`) chỉ được **một** event rule.
- Muốn cùng một S3 event tới nhiều SQS queue thì dùng fan-out: S3 gửi event vào SNS topic, nhiều SQS queue subscribe topic.
- Ngoài queue còn subscribe được ứng dụng khác, email, Lambda... Event từ S3 nhờ đó tới nhiều đích.

**➕ Bổ sung**
**Hiểu sâu hơn**
Quy tắc: một S3 event notification không được có hai cấu hình trùng loại sự kiện và prefix/suffix chồng nhau. Cách gốc: S3 → SNS → nhiều SQS/Lambda. Một cách khác hiện có: bật S3 → **EventBridge**, rồi tạo nhiều rule/target (lọc theo nội dung). Trong đề thi, ưu tiên đáp án nào được nêu, nhưng "fan-out SNS" là mẫu kinh điển.

**Ví dụ**
```
S3 (ObjectCreated, prefix images/) -> SNS topic -> SQS thumbnail
                                                -> SQS metadata
                                                -> Lambda virus scan
```

**Tình huống thi**
Ảnh upload vào `images/` cần được cả dịch vụ tạo thumbnail và dịch vụ trích metadata xử lý, mỗi dịch vụ có queue riêng. Đáp án: S3 event → **SNS** → hai SQS. Tạo hai event notification cùng loại và prefix trên bucket sẽ bị từ chối.

---

### Slide 516 · Application: SNS to Amazon S3 through Amazon Data Firehose
![Slide 516](images/slide-0516.png)

**🎙️ Theo bài giảng**
- SNS tích hợp trực tiếp với Amazon Data Firehose: Buying service → SNS topic → Firehose → S3 bucket, hoặc bất kỳ đích Firehose hỗ trợ.
- Cách này giúp lưu lâu dài message của topic và linh hoạt về nơi lưu.

**➕ Bổ sung**
**Hiểu sâu hơn**
Firehose là subscriber **được quản lý**, không cần viết Lambda để ghi S3. Firehose gom message theo buffer (kích thước/thời gian) rồi ghi một file lên S3. Có thể kèm chuyển đổi định dạng (Parquet/ORC) và nén. Đích khác: Redshift, OpenSearch, Splunk, HTTP endpoint.

**Ví dụ**
```
Orders -> SNS -> Firehose -> S3 (s3://audit-bucket/orders/yyyy/mm/dd/) -> Athena
```

**Tình huống thi**
Cần lưu mọi message của topic vào S3 để kiểm toán và truy vấn sau, ít vận hành nhất. Đáp án: subscribe **Firehose** vào SNS rồi ghi S3. Lambda ghi từng message vào S3 cũng chạy được nhưng tạo nhiều file nhỏ và thêm code.

---

### Slide 517 · Amazon SNS – FIFO Topic
![Slide 517](images/slide-0517.png)

**🎙️ Theo bài giảng**
- SNS có chế độ **FIFO**: giữ thứ tự message trong topic. Producer gửi 1, 2, 3, 4 thì subscriber nhận 1, 2, 3, 4 theo đúng thứ tự.
- Tính năng giống SQS FIFO: sắp thứ tự theo **Message Group ID** (cùng group thì có thứ tự); khử trùng bằng **Deduplication ID** hoặc content-based deduplication.
- Subscriber chỉ có thể là SQS queue (Standard và FIFO, theo slide).
- Thông lượng bị giới hạn, bằng thông lượng SQS FIFO.

**➕ Bổ sung**
**Hiểu sâu hơn**
- **Message Group ID**: các message cùng group được giao đúng thứ tự; các group khác nhau xử lý song song. Chọn group theo thực thể cần thứ tự (ví dụ `customerId`, `orderId`).
- **Deduplication**: trong cửa sổ 5 phút, message trùng ID bị bỏ. Có thể bật content-based deduplication (hash nội dung).
- Đánh đổi: bạn mất thông lượng gần như không giới hạn của SNS Standard.

**Ví dụ**
Một tài khoản ngân hàng có chuỗi giao dịch "nạp 100", "rút 50", "rút 80". Đảo thứ tự có thể gây lỗi số dư. Dùng `MessageGroupId = accountId` để mỗi tài khoản có thứ tự riêng.

**Tình huống thi**
Cần phát sự kiện cho nhiều hệ thống và mỗi hệ thống nhận đúng thứ tự gửi. Đáp án: **SNS FIFO topic**. SNS Standard không đảm bảo thứ tự. Một SQS FIFO đơn lẻ giữ thứ tự nhưng không phát cho nhiều consumer độc lập.

**Bẫy**
Topic FIFO chỉ có subscriber SQS (theo bài giảng). Muốn gửi email/SMS/HTTP thì dùng topic Standard.

---

### Slide 518 · SNS FIFO + SQS FIFO: Fan Out
![Slide 518](images/slide-0518.png)

**🎙️ Theo bài giảng**
- Dùng khi cần **fan-out + thứ tự + khử trùng**.
- Buying service gửi vào SNS FIFO topic, topic phân phối sang hai SQS FIFO queue cho Fraud service và Shipping service.

**➕ Bổ sung**
| Nhu cầu | Chọn |
|---|---|
| Fan-out, không cần thứ tự | SNS Standard + SQS Standard |
| Fan-out + thứ tự + khử trùng | SNS FIFO + SQS FIFO |
| Thứ tự, không fan-out | SQS FIFO |

**Hiểu sâu hơn**
Hai tầng cùng đảm bảo thứ tự: SNS FIFO giữ thứ tự khi phát; SQS FIFO giữ thứ tự khi consumer đọc. Mỗi service có queue riêng nên chúng chậm nhanh khác nhau mà không ảnh hưởng nhau. Message group ID được truyền xuống queue.

**Ví dụ**
```
Buying (MessageGroupId=customer42) -> SNS FIFO "orders.fifo" -> SQS FIFO fraud.fifo
                                                            -> SQS FIFO shipping.fifo
```
Tên topic và queue FIFO phải kết thúc bằng `.fifo`.

**Tình huống thi**
Hai microservice cần nhận cùng một chuỗi sự kiện theo thứ tự, không xử lý trùng, mỗi service scale độc lập. Đáp án: **SNS FIFO + hai SQS FIFO**. SNS Standard + SQS Standard thì mất thứ tự và có thể trùng. Hai queue FIFO riêng kèm producer gửi hai lần không bảo đảm nhất quán giữa hai queue.

---

### Slide 519 · SNS – Message Filtering
![Slide 519](images/slide-0519.png)

**🎙️ Theo bài giảng**
- **Filter policy**: JSON policy dùng để lọc message gửi tới từng subscription của topic. Subscription không có filter policy thì nhận mọi message (mặc định).
- Ví dụ: Buying service gửi giao dịch vào topic với các trường Order 1036, Product Pencil, Qty 4, State Placed.
  - SQS queue "Placed orders" có filter `State = Placed`, chỉ nhận đơn Placed.
  - SQS queue "Cancelled orders" lọc Cancelled; email subscription cho đơn Cancelled dùng cùng kiểu filter.
  - SQS queue "Declined orders" lọc Declined.
  - Một SQS queue không có filter nhận tất cả.
- Gộp fan-out, message filtering, FIFO queue và FIFO topic cho rất nhiều khả năng; thầy cảnh báo đề thi sẽ kiểm tra tất cả.

**➕ Bổ sung**
```json
{ "State": ["Placed"] }
```
Mẹo thi: mỗi consumer chỉ nhận một phần message mà không muốn tạo nhiều topic → **filter policy** trên subscription.

**Hiểu sâu hơn**
- Filter áp dụng **ở subscription**, nên chỉ message khớp mới được giao. Message không khớp bị loại cho subscription đó (không tính phí giao).
- Mặc định lọc theo **message attributes**. Cũng có thể lọc theo **nội dung body** (`FilterPolicyScope: MessageBody`) khi message là JSON.
- Policy hỗ trợ so khớp chính xác, `anything-but`, `prefix`, `numeric`, `exists`.

**Ví dụ**
Lọc theo attribute, chỉ nhận đơn có `State=Placed` và `Qty` từ 10 trở lên:
```json
{
  "State": ["Placed"],
  "Qty": [{"numeric": [">=", 10]}]
}
```
```bash
aws sns set-subscription-attributes --subscription-arn <arn> \
  --attribute-name FilterPolicy --attribute-value '{"State":["Placed"]}'
```

**Tình huống thi**
Một topic nhận mọi đơn hàng, nhưng service Cancelled chỉ cần đơn bị hủy. Đáp án: **filter policy** trên subscription của service đó. Cách sai: tạo một topic riêng cho mỗi trạng thái (producer phải biết nhiều topic), hoặc để consumer tự loại bỏ (tốn tiền xử lý, tốn băng thông).

---

## Bài 109 – SNS – Dead Letter Queues

### Slide 520 · SNS – Dead Letter Queues
![Slide 520](images/slide-0520.png)

**🎙️ Theo bài giảng**
- Khi đã dùng hết delivery policy mà message vẫn chưa gửi được, message bị **bỏ**, trừ khi cấu hình DLQ.
- DLQ giống của SQS: là SQS queue, hoặc SQS FIFO queue nếu dùng SNS FIFO.
- DLQ gắn vào **subscription**, không gắn vào topic.
- Ví dụ: topic có subscription email và subscription HTTP. Server mail hoặc endpoint HTTP có thể gặp sự cố. Mỗi subscription có DLQ riêng, nhờ đó vẫn xử lý được message bị lỡ sau này.

**➕ Bổ sung**
Mẹo thi: DLQ của SQS gắn vào **queue**; DLQ của SNS gắn vào **subscription**; DLQ của Lambda chỉ cho lần gọi **async**.

**Hiểu sâu hơn**
- SNS thử lại theo **delivery policy** (số lần, khoảng cách). Hết lượt mà vẫn lỗi (endpoint HTTP down, Lambda bị throttle, email bounce) thì message bị bỏ, trừ khi có DLQ.
- Cấu hình DLQ bằng thuộc tính **RedrivePolicy** của subscription. Queue DLQ phải cho phép SNS ghi vào (queue policy).
- DLQ chỉ thu message lỗi do **không giao được**, không phải lỗi trong xử lý ở consumer sau khi đã nhận.

**Ví dụ**
```bash
aws sns set-subscription-attributes --subscription-arn <arn> \
  --attribute-name RedrivePolicy \
  --attribute-value '{"deadLetterTargetArn":"arn:aws:sqs:us-east-1:111122223333:sns-dlq"}'
```

**Tình huống thi**
Subscriber HTTP của topic hay ngừng; công ty không được mất message. Đáp án: gắn **SQS DLQ vào subscription** đó rồi xử lý lại sau. Gắn DLQ vào topic không có khái niệm đó. Chỉ tăng số lần retry không bảo vệ khi endpoint ngừng lâu.

**So sánh**
| DLQ của | Gắn vào | Kích hoạt khi |
|---|---|---|
| SQS | Queue (redrive policy) | Vượt `maxReceiveCount` |
| SNS | Subscription | Hết retry giao message |
| Lambda | Hàm (gọi async) | Hết retry async |

**Ôn nhanh**
- Step Functions: orchestration, tối đa 1 năm; Standard (exactly-once, đắt) vs Express (5 phút, at-least-once, rẻ).
- Mechanical Turk không tích hợp với Step Functions, dùng SWF.
- SQS: decouple, 1.024 KB, FIFO 300/3.000 msg/s; DLQ + redrive; Lambda ESM: visibility timeout ≈ 6× timeout hàm.
- Amazon MQ: migrate ứng dụng dùng giao thức mở, Multi-AZ failover.
- SNS: pub/sub; fan-out với SQS; FIFO topic; filter policy; DLQ theo subscription.
