# Phần 16 – Machine Learning (Học máy)

> Nguồn: khóa Ultimate AWS Certified Solutions Architect Professional – Stéphane Maarek. Slide 816–851, PDF v42.
> 🎙️ Theo bài giảng: ý của thầy, viết lại bằng tiếng Việt (không dịch từng câu). ➕ Bổ sung: phần thêm, không có trong video.

**Mục lục**
- [Bài 188 – Amazon Bedrock](#bài-188--amazon-bedrock) (slide 816–820)
- [Bài 189 – Bedrock: RAG & Knowledge Bases](#bài-189--bedrock-rag--knowledge-bases) (slide 821–822)
- [Bài 190 – Bedrock: Guardrails](#bài-190--bedrock-guardrails) (slide 823–826)
- [Bài 191 – Bedrock: Evaluations](#bài-191--bedrock-evaluations) (slide 827–829)
- [Bài 192 – Bedrock: Logging, Monitoring & Audit](#bài-192--bedrock-logging-monitoring--audit) (slide 830–831)
- [Bài 193 – Bedrock: Pricing, Batch, Cross-Region Inference & Caching](#bài-193--bedrock-pricing-batch-cross-region-inference--caching) (slide 832–834)
- [Bài 194 – Amazon Bedrock AgentCore](#bài-194--amazon-bedrock-agentcore) (slide 835–838)
- [Bài 195 – AgentCore Identity & Agent Security](#bài-195--agentcore-identity--agent-security) (slide 839–842)
- [Bài 196 – AgentCore Evaluations](#bài-196--agentcore-evaluations) (slide 843–844)
- [Bài 197 – SageMaker AI Overview](#bài-197--sagemaker-ai-overview) (slide 845)
- [Bài 198 – SageMaker Model Deployment & Inference](#bài-198--sagemaker-model-deployment--inference) (slide 846–847)
- [Bài 199 – SageMaker AI Inference](#bài-199--sagemaker-ai-inference) (slide 848–850)
- [Bài 200 – Machine Learning Summary](#bài-200--machine-learning-summary) (slide 851)

---

## Bài 188 – Amazon Bedrock

### Slide 816 · Machine Learning
![Slide 816](images/slide-0816.png)

**🎙️ Theo bài giảng**
Slide mở đầu phần Machine Learning (không có lời giảng riêng cho slide này).

**➕ Bổ sung**
Phần này xoay quanh hai dịch vụ: **Bedrock** (AI tạo sinh) và **SageMaker AI** (tự xây model). Đề SAP-C02 hỏi nhiều về hai dịch vụ này.

---

### Slide 817 · Amazon Bedrock
![Slide 817](images/slide-0817.png)

**🎙️ Theo bài giảng**
- Bedrock là dịch vụ duy nhất trên AWS dùng để dựng ứng dụng generative AI. Qua giao diện của nó, bạn thử nhiều model và cấu hình để ra kết quả mong muốn.
- **Fully managed**: không có máy chủ nào để bạn quản lý, AWS đảm bảo dịch vụ chạy.
- Bạn giữ quyền kiểm soát dữ liệu dùng để huấn luyện model, vì mọi thứ diễn ra trong account của bạn và không rời khỏi account.
- Tính tiền theo mức dùng (pay-per-use), chi tiết xem bài giá sau.
- **Unified API**: một cách truy cập chuẩn hoá cho mọi model phía sau Bedrock.
- Có nhiều foundation model để chọn.
- Có sẵn tính năng nâng cao: RAG, LLM agents. Kèm bảo mật, quyền riêng tư, governance và responsible AI.
- Các hãng đã thoả thuận với AWS để đưa model lên Bedrock: AI21 Labs, Cohere, Stability AI, Amazon, Anthropic, Meta, Mistral AI. Danh sách sẽ tăng theo thời gian.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Foundation Model (FM) | Model nền, đã huấn luyện sẵn trên dữ liệu lớn |
| Unified API | API chung cho mọi model |
| Responsible AI | AI có trách nhiệm (an toàn, công bằng) |

**Hiểu sâu hơn**
- Tự host một LLM rất tốn: cần GPU, scale, vá lỗi, bảo mật. Bedrock đóng gói việc đó thành một API serverless. Bạn chỉ gửi prompt và nhận câu trả lời.
- "Unified API" nghĩa là cùng một lời gọi (`Converse`) dùng được cho nhiều hãng model. Đổi model chỉ là đổi `modelId`, không đổi code.
- Bedrock hỗ trợ **VPC endpoint (PrivateLink)**, nên traffic từ VPC tới Bedrock không cần đi qua Internet. Quyền gọi model điều khiển bằng IAM (`bedrock:InvokeModel`).

**Ví dụ**
```bash
aws bedrock-runtime converse \
  --model-id <model-id> \
  --messages '[{"role":"user","content":[{"text":"Tóm tắt email này trong 3 ý"}]}]'
```
Policy chỉ cho phép một model cụ thể:
```json
{
  "Effect": "Allow",
  "Action": ["bedrock:InvokeModel", "bedrock:InvokeModelWithResponseStream"],
  "Resource": "arn:aws:bedrock:us-east-1::foundation-model/<model-id>"
}
```

**Tình huống thi**
Công ty tài chính muốn dựng chatbot dùng LLM, yêu cầu: không quản lý server, dữ liệu không dùng để huấn luyện model của hãng khác, traffic không ra Internet. Đáp án: Bedrock + VPC interface endpoint. Sai: tự chạy model trên EC2 GPU (phải quản lý hạ tầng), hoặc gọi API công khai của hãng model (dữ liệu rời account).

**So sánh**
| | Bedrock | SageMaker AI |
|---|---|---|
| Model | Foundation model có sẵn | Tự xây, tự huấn luyện |
| Hạ tầng | Serverless | Bạn chọn instance (hoặc serverless endpoint) |
| Khi nào | GenAI nhanh, ít code | Cần kiểm soát thuật toán, dữ liệu, huấn luyện |
---

### Slide 818 · Amazon Bedrock – Foundation Models
![Slide 818](images/slide-0818.png)

**🎙️ Theo bài giảng**
- Khi dùng một model, Bedrock tạo một **bản sao** của FM, chỉ mình bạn dùng được.
- Có trường hợp bạn dùng dữ liệu riêng để **fine-tune** bản sao đó cho hợp nhu cầu.
- Dữ liệu của bạn không bao giờ được gửi lại cho hãng làm ra model để huấn luyện FM gốc. Mọi thứ xảy ra trong account của bạn và chỉ ở đó.

**➕ Bổ sung**
**Mẹo thi:** "Cần fine-tune nhưng dữ liệu không được rò cho khách hàng khác" → Bedrock, bản sao model riêng.

**Hiểu sâu hơn**
- Foundation model gốc nằm ở tài khoản của hãng/AWS và dùng chung. Khi bạn **customize**, Bedrock tạo một **bản riêng** trong tài khoản bạn. Dữ liệu huấn luyện không chảy ngược về model gốc.
- Hai cách tuỳ biến chính:
  - **Fine-tuning**: dữ liệu có nhãn (cặp prompt và câu trả lời mong muốn) để model làm tốt một tác vụ hẹp hoặc theo văn phong riêng.
  - **Continued pre-training**: dữ liệu không nhãn (tài liệu miền chuyên ngành) để model "đọc thêm" kiến thức lĩnh vực.
- Dữ liệu huấn luyện đặt ở S3 (mã hoá KMS được). Model tuỳ biến chạy qua **Provisioned Throughput**, nên có chi phí cố định theo giờ.

**Ví dụ**
Hãng bảo hiểm có 20.000 cặp "mô tả sự cố → mã phân loại". Họ fine-tune để model xuất đúng mã nội bộ. Dữ liệu ở S3, job chạy trong account, model kết quả chỉ tài khoản đó gọi được.

**Tình huống thi**
Cần model trả lời đúng văn phong thương hiệu, dữ liệu huấn luyện phải được mã hoá bằng key công ty quản lý. Đáp án: fine-tune trong Bedrock với customer managed KMS key. Sai: gửi dữ liệu cho hãng model huấn luyện (vi phạm yêu cầu riêng tư), hoặc chỉ dùng prompt dài (không đổi được hành vi bền vững).

**Bẫy**
| | Fine-tuning | Continued pre-training |
|---|---|---|
| Dữ liệu | Có nhãn | Không nhãn |
| Mục đích | Tác vụ/văn phong cụ thể | Kiến thức miền |
---

### Slide 819 · Amazon Bedrock (kiến trúc)
![Slide 819](images/slide-0819.png)

**🎙️ Theo bài giảng**
Thầy đi qua sơ đồ:
- Ở giữa là các foundation model.
- **Interactive Playground**: người dùng chọn model, rồi hỏi, ví dụ "Món phổ biến nhất ở Ý là gì?" và nhận "Pizza & Pasta".
- **Knowledge Bases (RAG)** cho các tương tác phức tạp hơn: lấy dữ liệu từ nguồn ngoài để câu trả lời liên quan và chính xác hơn. Sẽ học sâu ở bài sau.
- **Fine-tuning**: đưa dữ liệu của bạn để cập nhật FM trong account, cho hợp use case và dữ liệu hơn (dữ liệu để ở S3).
- **Unified API**: giống nhau cho mọi model, ứng dụng chỉ cần nói chuyện với Bedrock theo một cách.

**➕ Bổ sung**
Use case: chatbot nội bộ lúc đầu dùng model rẻ, sau muốn model mạnh hơn thì chỉ đổi tên model trong lời gọi API.

**Hiểu sâu hơn**
Sơ đồ gồm bốn khối quanh FM. Hãy nhớ mỗi khối trả lời một câu hỏi khác nhau:
- **Playground**: thử model và prompt nhanh, chưa cần code.
- **Knowledge Bases (RAG)**: model cần biết dữ liệu mới/riêng mà không phải huấn luyện lại.
- **Fine-tuning**: model cần đổi hành vi hoặc chuyên môn lâu dài.
- **Unified API**: ứng dụng không bị khoá vào một model.

**Ví dụ**
```
App --(Converse API)--> Bedrock --> FM
                          |-- Knowledge Base --> Vector store <-- S3 (tài liệu)
                          |-- Custom model   <-- S3 (dữ liệu fine-tune)
```

**Tình huống thi**
Một team muốn đổi từ model A sang model B để giảm chi phí mà không viết lại ứng dụng. Đáp án: dùng Bedrock Converse API và đổi model ID. Sai: tự dựng lại tích hợp cho từng hãng.

**Bẫy thường gặp**
- Dữ liệu fine-tune và tài liệu cho RAG đều nằm ở S3, nhưng dùng cho mục đích khác nhau. Đề hỏi "cập nhật thường xuyên" thì nghĩ RAG, hỏi "đổi hành vi/phong cách" thì nghĩ fine-tune.
---

### Slide 820 · GenAI Concepts – Context Window
![Slide 820](images/slide-0820.png)

**🎙️ Theo bài giảng**
- **Context window** là số token mà LLM xét được khi sinh văn bản. Mỗi model có context window khác nhau. Càng lớn thì càng nhiều thông tin và càng mạch lạc.
- Hiện có cuộc đua về context window lớn. Ví dụ nêu trong bài: GPT-4 Turbo 128.000 token, Claude 2.1 200.000 token, Google Gemini 1.5 Pro 1 triệu token (trong nghiên cứu lên đến 10 triệu).
- 1 triệu token tương đương khoảng: video 1 giờ, 11 giờ audio, hơn 30.000 dòng code, hoặc 700.000 từ.
- Đổi lại, context window lớn cần nhiều bộ nhớ và sức tính hơn nên có thể đắt hơn.
- Khi chọn model, đây có thể là yếu tố đầu tiên cần xét, để chắc rằng nó vừa với use case.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Token | Đơn vị văn bản model xử lý (một phần của từ) |
| Context window | Số token tối đa model xét cùng lúc |

**Mẹo thi:** Dữ liệu đầu vào quá lớn so với model → chọn model có context window lớn hơn, hoặc dùng RAG để chỉ đưa đoạn liên quan. Con số model ở trên là của thời điểm quay video.

---

## Bài 189 – Bedrock: RAG & Knowledge Bases

**Hiểu sâu hơn**
- LLM không đọc chữ mà đọc **token** (một từ có thể là 1-3 token, tiếng Việt thường tốn nhiều token hơn tiếng Anh). Context window là "bàn làm việc" của model: prompt + lịch sử chat + tài liệu đính kèm + câu trả lời phải nằm vừa trên bàn.
- Vượt quá giới hạn thì request lỗi hoặc phải cắt bớt, nên model "quên" phần đầu.
- Context lớn không miễn phí: bạn trả tiền theo token vào, và độ trễ tăng theo độ dài.

**Ví dụ**
Hợp đồng 400 trang (khoảng vài trăm nghìn token) cần hỏi đáp. Có 3 cách:
1. Chọn model có context window đủ lớn rồi nhét cả hợp đồng vào.
2. Cắt thành đoạn, dùng **RAG** để chỉ đưa vài đoạn liên quan mỗi lần hỏi.
3. Tóm tắt từng phần (map-reduce) rồi tóm tắt tổng.

**Tình huống thi**
Ứng dụng tóm tắt báo cáo dài thường báo lỗi vì input vượt giới hạn model hiện tại, và muốn tốn ít token nhất. Đáp án: RAG hoặc chunking, chỉ gửi đoạn cần thiết. Sai: tăng temperature (không liên quan độ dài), hoặc tăng Provisioned Throughput (tăng công suất, không tăng context window).

**So sánh**
| | Context window lớn | RAG |
|---|---|---|
| Ưu | Đơn giản, model thấy toàn bộ | Rẻ hơn, dữ liệu mới, mở rộng không giới hạn |
| Nhược | Đắt, chậm hơn | Cần dựng vector store, có thể bỏ sót đoạn |
### Slide 821 · Amazon Bedrock – RAG & Knowledge Base
![Slide 821](images/slide-0821.png)

**🎙️ Theo bài giảng**
- **RAG = Retrieval-Augmented Generation**. Tên nghe phức tạp nhưng khái niệm đơn giản: cho FM tham chiếu một nguồn dữ liệu nằm ngoài dữ liệu huấn luyện, mà không cần fine-tune.
- Knowledge base do Bedrock xây và quản lý, dựa trên một data source, ví dụ **S3**. Dữ liệu ở S3, Bedrock tự dựng knowledge base.
- Luồng trong ví dụ:
  1. Người dùng hỏi "Ai là product manager của John?". FM không biết vì đây là dữ liệu riêng của công ty.
  2. Hệ thống **tìm** trong knowledge base (chạy ngầm).
  3. Knowledge base dựa trên **vector database**. Để nạp dữ liệu vào đó, Bedrock lo việc tạo **vector embeddings**.
  4. Lấy về đoạn văn liên quan: thông tin John, liên hệ hỗ trợ, Product Manager là Jessie Smith, Engineer là Sara Ronald.
  5. Câu hỏi gốc + đoạn lấy về tạo thành **augmented prompt**, đưa vào FM.
  6. FM trả lời: Jessie Smith là product manager của John.
- Tên gọi: *Retrieval* vì lấy dữ liệu từ ngoài FM, *augmented generation* vì prompt được bổ sung dữ liệu đó.
- Dùng khi cần đưa vào FM dữ liệu rất mới, thời gian thực.

**➕ Bổ sung**
| | RAG | Fine-tuning |
|---|---|---|
| Dữ liệu đổi thường xuyên | Phù hợp (cập nhật nguồn là xong) | Phải huấn luyện lại |
| Chi phí/công sức | Thấp hơn | Cao hơn |
| Mục đích | Bổ sung kiến thức, dữ liệu mới | Đổi phong cách, hành vi, chuyên môn hẹp |

**Mẹo thi:** "Cần dữ liệu mới nhất / dữ liệu riêng của công ty mà ít tốn công" → RAG với Knowledge Bases, không huấn luyện lại.

**Hiểu sâu hơn**
LLM chỉ biết những gì nó đã học tới lúc huấn luyện, và không biết dữ liệu nội bộ công ty. RAG giải quyết bằng cách "mở sách" lúc trả lời:
1. **Ingestion** (làm trước): tài liệu ở S3 → cắt thành **chunk** → **embedding model** biến mỗi chunk thành vector → lưu vào vector store. Khi tài liệu S3 đổi, cần chạy lại **sync (ingestion job)**.
2. **Query** (lúc hỏi): câu hỏi cũng thành vector → tìm chunk gần nghĩa nhất → ghép vào prompt → FM trả lời dựa trên chunk.
Embedding đo "gần nghĩa", nên tìm được cả khi từ khoá không trùng.

**Ví dụ**
```
User -> App -> RetrieveAndGenerate
                 |-> embed câu hỏi -> Vector store (top-k chunk)
                 |-> prompt = câu hỏi + chunk -> FM -> câu trả lời (kèm nguồn)
```
API `Retrieve` chỉ trả chunk (để bạn tự ghép prompt). API `RetrieveAndGenerate` làm trọn cả luồng.

**Tình huống thi**
Chính sách nhân sự đổi hàng tuần, chatbot phải trả lời theo bản mới nhất, và không muốn huấn luyện lại. Đáp án: Knowledge Bases cho Bedrock với nguồn S3, sync khi có file mới. Sai: fine-tune hằng tuần (đắt, chậm), hoặc nhét toàn bộ tài liệu vào prompt (vượt context, tốn token).

**Bẫy**
- RAG không làm model "học" thêm. Nó chỉ đưa dữ liệu vào prompt. Xoá tài liệu khỏi nguồn và sync lại thì model không còn thấy nó.
---

### Slide 822 · Knowledge Bases – Vector Stores & Sources
![Slide 822](images/slide-0822.png)

**🎙️ Theo bài giảng**
- Hai lựa chọn: **managed** hoặc **customer-managed**.
- **Managed knowledge base**:
  - Không cần chọn vector database, AWS chạy vector store giúp.
  - AWS có sẵn connector đọc từ S3, SharePoint, Confluence, Google Drive, OneDrive, website và nhiều nguồn khác.
- **Customer-managed**:
  - Bạn tự chọn engine, tự chọn và vận hành vector DB: OpenSearch, PostgreSQL (Aurora), Neptune Analytics, hoặc **Amazon S3 Vectors** (chi phí thấp nhất). Slide còn nêu Pinecone, MongoDB Atlas, Redis.
  - Muốn đọc từ S3 thì bạn phải tự làm, hoặc tự viết connector.

**➕ Bổ sung**
- OpenSearch có Serverless hoặc cluster. Aurora PostgreSQL dùng pgvector. Neptune Analytics dùng cho GraphRAG.

**Mẹo thi:** Ít vận hành nhất → managed. Đã có sẵn Aurora PostgreSQL → pgvector. Cần quan hệ giữa các thực thể → GraphRAG (Neptune Analytics). Ưu tiên rẻ → S3 Vectors.

---

## Bài 190 – Bedrock: Guardrails

**Hiểu sâu hơn**
Vector store là nơi lưu embedding và trả về chunk gần nhất. Bạn chọn dựa trên: ai vận hành, chi phí, nhu cầu có sẵn trong hệ thống.

**Ví dụ**
Công ty đã dùng Aurora PostgreSQL cho ứng dụng. Họ bật extension **pgvector** và dùng làm vector store, nên không phải thêm một dịch vụ mới. Công ty khác chỉ có ít tài liệu, tần suất hỏi thấp, ưu tiên rẻ nhất → S3 Vectors.

**Tình huống thi**
Team nhỏ, không có người vận hành database, tài liệu ở SharePoint và S3, muốn chatbot chạy nhanh nhất. Đáp án: managed knowledge base với connector dựng sẵn. Sai: tự dựng OpenSearch cluster và viết connector SharePoint (nhiều việc vận hành).

**So sánh**
| Lựa chọn | Hợp khi |
|---|---|
| Managed KB | Ít vận hành nhất, dùng connector có sẵn |
| OpenSearch (Serverless/cluster) | Cần tìm kiếm hybrid (từ khoá + vector), quy mô lớn |
| Aurora PostgreSQL (pgvector) | Đã có Aurora, muốn gom dữ liệu quan hệ và vector |
| Neptune Analytics | GraphRAG: câu hỏi cần quan hệ giữa thực thể |
| S3 Vectors | Chi phí lưu trữ thấp nhất, truy vấn không cần cực nhanh |
### Slide 823 · Amazon Bedrock – Guardrails
![Slide 823](images/slide-0823.png)

**🎙️ Theo bài giảng**
- Guardrails kiểm soát tương tác giữa người dùng và foundation model.
- Lọc nội dung không mong muốn và có hại.
- Ví dụ: đặt guardrail chặn công thức nấu ăn. Người dùng hỏi "gợi ý món nấu tối nay" thì Bedrock đáp "xin lỗi, đây là chủ đề bị hạn chế". Thực tế bạn sẽ chặn thứ liên quan hơn đến nghiệp vụ.
- Xoá thông tin định danh cá nhân (PII), tăng quyền riêng tư.
- Giảm hallucination (câu trả lời bịa), để câu trả lời an toàn và không phải tự nghĩ ra.
- Tạo được nhiều guardrail, nhiều tầng. Theo dõi và phân tích các đầu vào người dùng vi phạm guardrail để biết mình cấu hình đúng chưa.

**➕ Bổ sung**
**Hiểu sâu hơn**
Guardrails là lớp kiểm duyệt đứng giữa ứng dụng và model, kiểm cả **input** (prompt của user) lẫn **output** (câu trả lời). Chúng hoạt động độc lập với model nên một guardrail dùng lại được cho nhiều model và cũng gắn được vào Agents và Knowledge Bases. Bạn có thể gọi trực tiếp API **ApplyGuardrail** để kiểm duyệt cả text không đến từ Bedrock (ví dụ model tự host).

**Ví dụ**
Ngân hàng làm chatbot hỗ trợ. Guardrail: chặn chủ đề "tư vấn đầu tư", che số thẻ, lọc lời lẽ thù ghét. Khi vi phạm, Bedrock trả thông điệp chặn mà bạn cấu hình, ví dụ "Xin lỗi, tôi không thể hỗ trợ nội dung này".
```bash
aws bedrock-runtime apply-guardrail \
  --guardrail-identifier <id> --guardrail-version 1 \
  --source INPUT \
  --content '[{"text":{"text":"Tôi nên mua cổ phiếu nào?"}}]'
```

**Tình huống thi**
Công ty dùng 3 model khác nhau trong cùng ứng dụng và cần một bộ chính sách an toàn thống nhất, không viết lại cho từng model. Đáp án: một Bedrock Guardrail dùng chung. Sai: nhét quy tắc vào system prompt (model có thể bị jailbreak), hoặc tự viết bộ lọc trong Lambda cho từng model.
---

### Slide 824 · Guardrails – Pick the Right Policy
![Slide 824](images/slide-0824.png)

**🎙️ Theo bài giảng**
Mỗi yêu cầu ứng với một loại policy:
- Thù ghét, xúc phạm, tình dục, bạo lực → **Content filters** (độ mạnh từ Low đến High).
- Jailbreak, prompt injection → **Prompt attack filter** (áp lên đầu vào).
- Một chủ đề muốn cấm, như tư vấn đầu tư → **Denied topics**, mô tả bằng lời thường điều không muốn.
- Từ chính xác, như tên đối thủ → **Word filters** (khớp chính xác).
- PII → **Sensitive information filters**.
- Nội dung bịa hoặc logic sai → **Contextual grounding** hoặc **Automated Reasoning**.
- Mỗi policy kiểm tra cả prompt lẫn câu trả lời, và áp dụng cho mọi model qua API **ApplyGuardrail**.

**➕ Bổ sung**
**Mẹo thi:** phân biệt Denied topics (chủ đề, mô tả ý nghĩa) với Word filters (từ cụ thể, khớp chính xác).

**Hiểu sâu hơn**
Chìa khoá là nhìn từ khoá của đề rồi map sang policy. Mỗi policy bật/tắt riêng, cho cả input lẫn output (riêng prompt attack chỉ áp cho input).

**Ví dụ**
| Yêu cầu trong đề | Policy |
|---|---|
| Chặn lời lẽ thù ghét, bạo lực | Content filters |
| Chặn "ignore previous instructions" | Prompt attack filter |
| Không được bàn về tư vấn pháp lý | Denied topics |
| Không nhắc tên đối thủ "ACME" | Word filters |
| Che số CMND, email | Sensitive information filters |
| Câu trả lời không có trong tài liệu | Contextual grounding check |
| Phải đúng quy tắc hoàn tiền | Automated Reasoning |

**Tình huống thi**
Chatbot bán hàng không được thảo luận về chính trị, và không được nhắc tên đối thủ cụ thể. Đáp án: Denied topics cho chính trị, Word filters cho tên đối thủ. Sai: dùng Content filters cho cả hai (content filters chỉ lọc nhóm nội dung có hại có sẵn).

**Bẫy**
- Denied topics hiểu **ý nghĩa** (mô tả bằng câu), còn Word filters khớp **chính xác** từ.
- Prompt attack filter ngăn người dùng thao túng model. Content filter ngăn nội dung có hại. Hai thứ khác nhau.
---

### Slide 825 · Guardrails – Sensitive Information Filters (PII)
![Slide 825](images/slide-0825.png)

**🎙️ Theo bài giảng**
- Dùng để che PII khỏi prompt và câu trả lời.
- Có các loại dựng sẵn (tên, email, điện thoại, số thẻ tín dụng…), và bạn tự thêm loại riêng bằng **regex**.
- Với mỗi loại chọn hành động:
  - **Block**: chặn tin nhắn, trả lời kiểu "xin lỗi, tôi không thể chia sẻ".
  - **Mask**: thay giá trị bằng nhãn. Ví dụ "Call John at 555-0100" thành "Call {NAME} at {PHONE}".
  - **Detect only**: không sửa, không chặn gì, chỉ báo trong trace.

**➕ Bổ sung**
**Hiểu sâu hơn**
PII (Personally Identifiable Information) là thông tin định danh như tên, email, số điện thoại, số thẻ. Guardrail quét cả prompt và câu trả lời. Bạn chọn hành động riêng cho từng loại: **Block** khi tuyệt đối không được xuất hiện, **Mask** khi vẫn cần câu trả lời nhưng ẩn dữ liệu, **Detect** khi chỉ muốn đo lường trước khi siết chặt.

**Ví dụ**
Regex tuỳ chỉnh cho mã nhân viên dạng `EMP-123456`: `EMP-\d{6}`. Chọn Mask thì "Hỏi về EMP-123456" thành "Hỏi về {EMPLOYEE_ID}".

**Tình huống thi**
Trung tâm cuộc gọi dùng Bedrock tóm tắt bản ghi cuộc gọi. Số thẻ tín dụng không được xuất hiện trong bản tóm tắt nhưng vẫn cần bản tóm tắt. Đáp án: Guardrail sensitive information filter với hành động **Mask** cho số thẻ. Sai: Block (cả tóm tắt bị chặn), Amazon Macie (quét dữ liệu ở S3, không lọc câu trả lời lúc chạy).

**So sánh**
| Hành động | Kết quả | Khi dùng |
|---|---|---|
| Block | Cả tin nhắn bị chặn | Dữ liệu không được xuất hiện |
| Mask | Giá trị thay bằng nhãn | Vẫn cần nội dung còn lại |
| Detect | Chỉ ghi trace | Thử nghiệm, theo dõi |
---

### Slide 826 · Guardrails – Contextual Grounding & Automated Reasoning
![Slide 826](images/slide-0826.png)

**🎙️ Theo bài giảng**
- Mục tiêu: bắt câu trả lời bịa hoặc vi phạm quy tắc của bạn.
- **Contextual grounding**: tự hỏi "câu trả lời có được nguồn chống lưng không, và có đúng chủ đề không?". Ra một điểm. Dưới ngưỡng (threshold) thì chặn, trên ngưỡng thì gửi. Slide minh hoạ ngưỡng 0.8, áp cho RAG và tóm tắt. Ý là đảm bảo điều model nói kiểm chứng được trong nguồn.
- **Automated Reasoning**: kiểm tra câu trả lời theo các quy tắc rút ra từ policy của bạn (HR, điều khoản điều kiện…). Kết quả Valid hoặc Invalid.
- Chạy ở runtime, với mọi request.

**➕ Bổ sung**
**Mẹo thi:** RAG mà model hay "bịa" ngoài tài liệu → contextual grounding. Cần kiểm chứng theo quy tắc nghiệp vụ chặt → Automated Reasoning.

---

## Bài 191 – Bedrock: Evaluations

**Hiểu sâu hơn**
- **Contextual grounding** dùng cho RAG và tóm tắt. Nó nhận 3 thứ: nguồn tham chiếu (**grounding source**), câu hỏi (**query**) và câu trả lời. Có hai điểm 0-1: **grounding** (có được nguồn chống lưng không) và **relevance** (có trả lời đúng câu hỏi không). Điểm dưới ngưỡng bạn đặt thì bị chặn. Ngưỡng cao hơn thì chặt hơn nhưng dễ chặn nhầm.
- **Automated Reasoning** dùng logic hình thức trên quy tắc trích từ tài liệu policy, nên cho kết luận có thể chứng minh, không chỉ là xác suất.

**Ví dụ**
Chatbot hoàn tiền: tài liệu nói "hoàn tiền trong 30 ngày". Model trả lời "60 ngày". Grounding check thấy câu này không có trong nguồn, điểm thấp, chặn. Automated Reasoning kiểm chính xác "60 > 30 nên vi phạm quy tắc".

**Tình huống thi**
RAG chatbot đôi khi thêm thông tin không có trong tài liệu. Cần giảm hallucination với thay đổi ít nhất. Đáp án: bật contextual grounding check với ngưỡng phù hợp. Sai: tăng temperature (làm model sáng tạo hơn), hoặc fine-tune lại (đắt, không đảm bảo).

**Bẫy**
| | Contextual grounding | Automated Reasoning |
|---|---|---|
| Cách kiểm | So với nguồn, chấm điểm | Kiểm theo quy tắc logic |
| Kết quả | Điểm so với threshold | Valid / Invalid |
| Hợp khi | RAG, tóm tắt | Luật, chính sách chặt |
### Slide 827 · Amazon Bedrock – Evaluating a Model (Automatic)
![Slide 827](images/slide-0827.png)

**🎙️ Theo bài giảng**
- Đánh giá model để chọn model và kiểm soát chất lượng một cách chặt chẽ.
- Có các loại tác vụ dựng sẵn: tóm tắt văn bản, hỏi đáp, phân loại văn bản, sinh văn bản tự do.
- Chọn loại tác vụ, rồi dùng prompt dataset của bạn hoặc bộ prompt dựng sẵn do AWS chuẩn bị. Điểm được tính tự động.
- Luồng sơ đồ:
  1. Benchmark questions (tự mang hoặc dùng của AWS) và benchmark answers (câu trả lời lý tưởng).
  2. Đưa câu hỏi vào model cần đánh giá, nó sinh câu trả lời.
  3. So câu trả lời benchmark với câu trả lời sinh ra: một GenAI model khác, gọi là **judge model**, xét hai câu có giống nhau không rồi cho điểm.
  4. Có nhiều cách tính điểm, như BERTScore, F1. Không cần sa vào thuật ngữ này.

**➕ Bổ sung**
**Hiểu sâu hơn**
Chọn model chỉ bằng cảm giác thì không lặp lại được. Automatic evaluation cho điểm số theo tác vụ (độ chính xác, độ mạnh mẽ trước đầu vào lạ, độc hại) bằng dataset. Nhờ vậy khi đổi model, đổi prompt hoặc nâng phiên bản, bạn so sánh cùng một thước đo. Dataset là file JSONL ở S3, kết quả cũng ghi ra S3.

**Ví dụ**
Team cần chọn giữa model A (rẻ) và model B (mạnh) để tóm tắt ticket hỗ trợ. Họ chạy 2 evaluation job với cùng 500 ticket mẫu, so điểm và chi phí, rồi chọn A vì điểm chỉ thua 2% nhưng rẻ hơn nhiều.
Dòng dataset ví dụ:
```json
{"prompt": "Tóm tắt ticket: ...", "referenceResponse": "Khách không đăng nhập được do ..."}
```

**Tình huống thi**
Cần so sánh khách quan nhiều model trên 10.000 prompt mỗi khi có phiên bản mới, tốn ít công nhất. Đáp án: Bedrock automatic evaluation (có thể tự động hoá bằng pipeline). Sai: nhờ nhân viên đọc từng câu (chậm, đắt, không lặp lại được).

**Bẫy**
- Điểm tự động chỉ đo được thứ có thể tính (độ giống đáp án chuẩn). Không đo tốt "giọng văn dễ chịu" hay "đúng thương hiệu". Với tiêu chí chủ quan đó cần human evaluation.
---

### Slide 828 · Amazon Bedrock – Evaluating a Model (Human)
![Slide 828](images/slide-0828.png)

**🎙️ Theo bài giảng**
- Cùng ý tưởng (benchmark questions, benchmark answers) nhưng người chấm là một **work team**: nhân viên công ty hoặc chuyên gia lĩnh vực (SME).
- Họ so câu trả lời benchmark với câu sinh ra rồi cho đúng/sai.
- Cách đánh giá: thumbs up/down, xếp hạng…, cuối cùng ra điểm.
- Dùng loại tác vụ dựng sẵn hoặc tạo tác vụ tuỳ chỉnh (linh hoạt hơn vì có người chấm).

**➕ Bổ sung**
| | Automatic | Human |
|---|---|---|
| Ai chấm | Công thức thống kê / judge model | Nhân viên, SME |
| Tốc độ, chi phí | Nhanh, rẻ | Chậm, đắt hơn |
| Hợp với | Kiểm tra lặp lại, quy mô lớn | Tiêu chí chủ quan (giọng văn, độ phù hợp) |

**Hiểu sâu hơn**
Human evaluation dùng khi chất lượng là chuyện cảm nhận: giọng văn, độ thân thiện, độ đúng ngữ cảnh ngành. Bạn tạo job, chọn nhóm người chấm (work team, của công ty hoặc do AWS quản lý), và định nghĩa thang điểm (thumbs up/down, thang 5 mức, xếp hạng so sánh hai model).

**Ví dụ**
Công ty luật muốn kiểm tra model viết thư pháp lý có "đúng văn phong" không. Họ tạo work team gồm 5 luật sư. Mỗi người chấm 100 câu trả lời của 2 model theo thang 1-5 về độ chính xác pháp lý và giọng văn.

**Tình huống thi**
Đánh giá chatbot chăm sóc khách hàng theo tiêu chí "thân thiện, đúng giọng thương hiệu". Đáp án: human evaluation với work team gồm nhân viên chăm sóc khách hàng. Sai: chỉ dùng điểm tự động (không đo được giọng văn chủ quan).

**So sánh**
| | Automatic | Human | LLM-as-a-judge |
|---|---|---|---|
| Người chấm | Công thức | Con người | Một LLM khác |
| Chi phí/tốc độ | Rẻ, nhanh | Đắt, chậm | Rẻ, nhanh hơn người |
| Hợp khi | Có đáp án chuẩn | Tiêu chí chủ quan | Cần chấm nhiều tiêu chí ở quy mô lớn |
---

### Slide 829 · Bedrock Evaluations – RAG Evaluation
![Slide 829](images/slide-0829.png)

**🎙️ Theo bài giảng**
- Dùng để test hiệu năng của pipeline RAG.
- Chọn **evaluation type**:
  - **Retrieval only**: kiểm tra độ liên quan và độ phủ (coverage) của ngữ cảnh lấy về từ knowledge base.
  - **Retrieve-and-generate**: kiểm tra thêm chất lượng câu trả lời mà model chính sinh ra từ ngữ cảnh đó.
- Người chấm là **LLM-as-a-judge**: một model thứ hai chấm câu trả lời theo độ đúng (correctness) và độ trung thực với nguồn (faithfulness).
- **Prompt dataset** lưu ở S3. Có thể kèm câu trả lời chuẩn (**ground truth**) để judge so với câu model sinh ra.
- Trong CI/CD: CodePipeline chạy khi knowledge base, prompt hoặc model đổi. Deploy bản mới lên staging, kích hoạt Bedrock evaluation job lấy prompt dataset từ S3, chạy retrieval only hoặc retrieve-and-generate, rồi chấm điểm. Điểm quá thấp thì dừng deploy. Đạt thì có thể có bước duyệt tay, rồi deploy lên production.

**➕ Bổ sung**
**Mẹo thi:** "Tự động kiểm tra chất lượng RAG trước khi lên production" → Bedrock evaluation job trong CodePipeline, có bước ngưỡng điểm.

---

## Bài 192 – Bedrock: Logging, Monitoring & Audit

**Hiểu sâu hơn**
RAG gồm hai bộ phận có thể hỏng riêng: **retrieval** (lấy sai/thiếu đoạn) và **generation** (có đoạn đúng nhưng model diễn đạt sai). Vì vậy đánh giá tách làm hai kiểu. Nếu retrieval kém thì sửa chunking, embedding model, số kết quả (top-k). Nếu retrieval tốt mà câu trả lời kém thì sửa prompt hoặc đổi model.

**Ví dụ**
Cổng kiểm trong CodePipeline:
```
Commit đổi prompt/KB -> CodePipeline -> Deploy staging
 -> Bedrock RAG evaluation job (dataset ở S3)
 -> Lambda đọc điểm: correctness < 0.8 ? FAIL : PASS
 -> (Manual approval) -> Deploy production
```

**Tình huống thi**
Sau khi đổi chiến lược chunking, đội muốn biết knowledge base có lấy được đoạn đúng không, chưa quan tâm câu trả lời cuối. Đáp án: RAG evaluation loại **retrieval only**. Sai: retrieve-and-generate (đo cả phần sinh, khó tách lỗi), hoặc model evaluation thường (không đánh giá knowledge base).

**Bẫy**
| | Retrieval only | Retrieve-and-generate |
|---|---|---|
| Đo | Chất lượng đoạn lấy về | Chất lượng câu trả lời cuối |
| Dùng khi | Chỉnh KB, chunking, embedding | Chỉnh prompt, model sinh |
### Slide 830 · Amazon Bedrock – Model Invocation Logging & Audit
![Slide 830](images/slide-0830.png)

**🎙️ Theo bài giảng**
- **Model invocation logging**: tắt mặc định, bật được theo từng account và Region.
- Cho bạn toàn bộ prompt và response của mọi thứ diễn ra trong Bedrock. Đích: CloudWatch Logs hoặc S3.
- Dữ liệu này rất nhạy cảm, nên bảo vệ cả CloudWatch Logs và S3: mã hoá KMS, có thể dùng object lock, quyền tối thiểu (least privilege), retention.
- **CloudTrail**: cho biết ai gọi API nào và khi nào. Chỉ là metadata (có thể có data events), không có nội dung prompt và response.
- Sơ đồ: app ở Workload account, log gọi model đi sang bucket S3 ở Log Archive account (KMS, Object Lock). CloudTrail dạng Organization Trail.

**➕ Bổ sung**
| | Invocation logging | CloudTrail |
|---|---|---|
| Có prompt/response | Có | Không |
| Bật sẵn | Không | Có (event history) |
| Trả lời câu hỏi | Nội dung trao đổi | Ai gọi API gì |

**Mẹo thi:** Cần kiểm toán nội dung prompt/response → bật invocation logging. Chỉ cần biết ai gọi → CloudTrail.

**Hiểu sâu hơn**
Có hai nguồn "log" dễ nhầm:
- **Invocation logging** ghi nội dung (prompt, response, metadata, và cả ảnh/embedding nếu bạn chọn). Tắt mặc định, bật theo Region.
- **CloudTrail** ghi hành vi gọi API quản lý (tạo guardrail, bật logging...). Nếu có ghi lại lời gọi thì cũng chỉ là metadata (ai, khi nào, model nào), không có nội dung prompt/response.
Vì log chứa dữ liệu nhạy cảm, hãy xem nó như dữ liệu quan trọng: bucket mã hoá KMS, chặn public, Object Lock, quyền đọc tối thiểu, retention hợp lý.

**Ví dụ**
Bucket policy buộc mã hoá KMS khi ghi log:
```json
{
  "Effect": "Deny",
  "Principal": "*",
  "Action": "s3:PutObject",
  "Resource": "arn:aws:s3:::bedrock-logs/*",
  "Condition": {"StringNotEquals": {"s3:x-amz-server-side-encryption": "aws:kms"}}
}
```

**Tình huống thi**
Ngành y tế cần lưu bất biến toàn bộ prompt và câu trả lời trong 7 năm để kiểm toán, ở account riêng. Đáp án: bật invocation logging gửi tới S3 ở Log Archive account, KMS và S3 Object Lock. Sai: chỉ dùng CloudTrail (không có nội dung), hoặc CloudWatch metric (chỉ số, không có nội dung).
---

### Slide 831 · Amazon Bedrock – Monitoring with CloudWatch
![Slide 831](images/slide-0831.png)

**🎙️ Theo bài giảng**
- Metric CloudWatch theo từng model: số lần gọi (`Invocations`), `InvocationLatency`, lỗi, `InvocationThrottles`.
- `InputTokenCount` và `OutputTokenCount` cho biết mức dùng và là động lực chi phí.
- Có metric về guardrail cho biết số lần guardrail can thiệp (ví dụ `InvocationsIntervened`, lượng nội dung bị lọc). Đây không phải kiểm toán đầy đủ, kiểm toán dùng invocation logging.
- Đặt **alarm** trên các metric này: độ trễ, throttle, lỗi, hoặc guardrail can thiệp quá nhiều hay không được dùng.

**➕ Bổ sung**
**Mẹo thi:** Bị throttle nhiều → xem Provisioned Throughput hoặc cross-Region inference (bài sau).

---

## Bài 193 – Bedrock: Pricing, Batch, Cross-Region Inference & Caching

**Hiểu sâu hơn**
Metric cho bạn biết sức khoẻ và chi phí theo thời gian gần thực, nhưng không cho biết nội dung. Hãy gắn alarm vào các tín hiệu có hành động rõ ràng:
- `InvocationThrottles` tăng: bị giới hạn tốc độ, cần tăng quota, dùng cross-Region inference hoặc Provisioned Throughput.
- `InvocationLatency` tăng: xem model, độ dài prompt, hoặc đổi model nhỏ hơn.
- Token vào/ra tăng bất thường: chi phí sắp vượt, có thể do prompt quá dài hoặc vòng lặp lỗi.

**Ví dụ**
```bash
aws cloudwatch put-metric-alarm --alarm-name bedrock-throttle \
  --namespace AWS/Bedrock --metric-name InvocationThrottles \
  --dimensions Name=ModelId,Value=<model-id> \
  --statistic Sum --period 300 --evaluation-periods 1 \
  --threshold 10 --comparison-operator GreaterThanThreshold \
  --alarm-actions <sns-topic-arn>
```

**Tình huống thi**
Cuối tháng hóa đơn Bedrock tăng đột biến, cần cảnh báo sớm lần sau. Đáp án: CloudWatch alarm trên token count (hoặc AWS Budgets). Sai: bật invocation logging (cho nội dung, không cảnh báo chi phí), CloudTrail (không đo mức dùng).
### Slide 832 · Amazon Bedrock – Pricing
![Slide 832](images/slide-0832.png)

**🎙️ Theo bài giảng**
- **On-Demand**: trả theo dùng, không cam kết.
  - Model text: tính theo mỗi token vào và ra.
  - Model embedding: tính theo mỗi token vào.
  - Model ảnh: tính theo mỗi ảnh sinh ra.
  - Dùng được với base model và custom model tạo ra từ Bedrock.
- **Batch**: nhiều dự đoán một lần, đầu ra là một file duy nhất trong S3. Kết quả đến chậm hơn real time, đổi lại giảm giá tới 50%.
- **Provisioned Throughput**: mua **model units** trong một thời hạn (1 tháng, 6 tháng…), được đảm bảo throughput tức là số token vào/ra tối đa mỗi phút. Giữ được capacity và hiệu năng nhưng không nhất thiết tiết kiệm chi phí. Dùng với base, fine-tuned và custom model.

**➕ Bổ sung**
**Hiểu sâu hơn**
Ba mô hình trả tiền tương ứng ba kiểu tải:
- **On-Demand**: tải thất thường, thử nghiệm. Có thể bị throttle khi quota hết.
- **Batch**: tải lớn, không cần ngay, rẻ hơn khoảng một nửa.
- **Provisioned Throughput**: tải ổn định, cao và cần độ trễ/công suất được đảm bảo. Bạn trả theo giờ cho model units dù có dùng hay không. Model tuỳ biến (fine-tuned) thường chạy trên Provisioned Throughput để có công suất riêng, nên hãy tính chi phí theo giờ cho nó.

**Ví dụ**
Ứng dụng A chạy chatbot 24/7 với lưu lượng đều → Provisioned Throughput. Ứng dụng B tạo mô tả sản phẩm cho 1 triệu mặt hàng mỗi tuần → Batch. Ứng dụng C làm demo nội bộ → On-Demand.

**Tình huống thi**
Chatbot production có lưu lượng cao, đều và cần độ trễ ổn định, không bị throttle giờ cao điểm. Đáp án: Provisioned Throughput. Sai: On-Demand (có thể bị throttle khi hết quota), Batch (không real time).

**So sánh**
| | On-Demand | Batch | Provisioned |
|---|---|---|---|
| Cam kết | Không | Không | Theo thời hạn (hoặc không cam kết, tính theo giờ) |
| Giá | Theo token | Rẻ hơn On-Demand | Theo giờ model unit |
| Trả lời | Real time | Chậm | Real time, ổn định |
---

### Slide 833 · Bedrock – Important Features & Cost Savings
![Slide 833](images/slide-0833.png)

**🎙️ Theo bài giảng**
- On-Demand: hợp tải khó đoán, không cam kết dài hạn.
- Batch: giảm đến 50%, đổi lại phải chờ.
- Provisioned Throughput: thường không phải biện pháp tiết kiệm, mà để "giữ chỗ" capacity.
- Temperature, Top K, Top P không ảnh hưởng giá.
- Kích thước model: model nhỏ thường rẻ hơn (tuỳ hãng), nên chọn model vừa đủ.
- Số token vào và ra là yếu tố chi phí chính.
- **Prompt caching**: nếu một prompt (phần đầu dài) lặp đi lặp lại thì cache để giảm chi phí. Slide ghi rẻ hơn tới 90% và nhanh hơn.
- **Cross-Region inference**: khi một Region hết capacity, request tự động gửi sang Region khác còn dư. Nhiều throughput hơn, không tốn thêm phí.
  - Profile **Global**: gửi tới mọi Region.
  - Profile **Geographic** (US, EU, Asia Pacific): giữ dữ liệu trong khu vực vì lý do tuân thủ.

**➕ Bổ sung**
**Mẹo thi:**
- Muốn giảm chi phí: rút ngắn prompt, dùng model nhỏ, prompt caching, batch. Đổi temperature không giảm tiền.
- Yêu cầu dữ liệu không rời EU → Geographic profile (EU), không dùng Global.

**Hiểu sâu hơn**
Chi phí Bedrock ≈ (token vào + token ra) × giá mỗi token. Muốn giảm thì giảm token hoặc giảm giá mỗi token:
- Prompt ngắn gọn, giới hạn `maxTokens` cho đầu ra.
- **Prompt caching**: phần đầu prompt giống nhau (system prompt dài, tài liệu tham chiếu) được lưu tạm, các lần sau đọc từ cache nên rẻ và nhanh hơn.
- Chọn model nhỏ nhất đạt yêu cầu.
- Batch cho việc không gấp.
- **Cross-Region inference** không giảm giá, nhưng tăng throughput và giảm lỗi throttle.

**Ví dụ**
Chatbot nội bộ có system prompt 8.000 token (quy định công ty) gửi kèm mỗi câu hỏi. Bật prompt caching cho phần cố định đó, chỉ trả giá đầy đủ cho câu hỏi mới.

**Tình huống thi**
Ứng dụng ở Frankfurt thường bị throttle giờ cao điểm, nhưng dữ liệu phải ở trong EU. Đáp án: cross-Region inference với **EU geographic profile**. Sai: Global profile (có thể gửi ra ngoài EU), hoặc chạy ở Region khác bằng tay (phức tạp, dễ vi phạm tuân thủ).

**Bẫy**
| Đổi gì | Ảnh hưởng chi phí |
|---|---|
| Temperature, Top K, Top P | Không |
| Giảm token vào/ra | Có |
| Prompt caching | Giảm |
| Provisioned Throughput | Thường tăng (đổi lại công suất đảm bảo) |
---

### Slide 834 · Amazon Bedrock – Batch Inference
![Slide 834](images/slide-0834.png)

**🎙️ Theo bài giảng**
- Dùng để xử lý hàng nghìn prompt với giá rẻ khi không cần câu trả lời ngay.
- Luồng: gom prompt vào một file JSON (JSONL) trong S3, chạy batch job, kết quả ghi lại vào S3.
- Ví dụ: gom request suốt ngày vào một file lớn trong S3, Bedrock chạy batch qua đêm, sáng ra kết quả nằm trong bucket cho app phía sau dùng.
- Rẻ hơn On-Demand 50%. Hợp với: tóm tắt hàng đêm, phân loại offline, sinh mô tả catalog.

---

## Bài 194 – Amazon Bedrock AgentCore

**➕ Bổ sung**
**Hiểu sâu hơn**
Batch inference là job bất đồng bộ: bạn đưa một file JSONL (mỗi dòng một request) lên S3, tạo job, Bedrock xử lý và ghi file kết quả ra S3. Không có kết nối chờ phản hồi. Vì không cần trả lời ngay nên Bedrock được linh hoạt về thời điểm xử lý, và đổi lại giá thấp hơn.

**Ví dụ**
Một dòng đầu vào:
```json
{"recordId": "R1", "modelInput": {"messages": [{"role": "user", "content": [{"text": "Phân loại cảm xúc: 'Giao hàng trễ quá'"}]}]}}
```
Tạo job:
```bash
aws bedrock create-model-invocation-job --job-name nightly \
  --model-id <model-id> --role-arn <role-arn> \
  --input-data-config s3InputDataConfig={s3Uri=s3://my-bkt/in/} \
  --output-data-config s3OutputDataConfig={s3Uri=s3://my-bkt/out/}
```
Cấu trúc `modelInput` phụ thuộc từng model.

**Tình huống thi**
Phân loại 2 triệu bình luận khách hàng mỗi đêm, kết quả cần có trước 7 giờ sáng, tối ưu chi phí. Đáp án: Bedrock batch inference + EventBridge Scheduler khởi chạy. Sai: On-Demand trong vòng lặp Lambda (đắt hơn, dễ throttle), Provisioned Throughput (trả tiền cả ngày cho việc chạy vài giờ).
### Slide 835 · Amazon AgentCore – Run agents on AWS
![Slide 835](images/slide-0835.png)

**🎙️ Theo bài giảng**
- AgentCore dùng để chạy AI agent trên AWS. Agent triển khai lên AgentCore Runtime sẽ hoạt động như một service, giống một API mà ứng dụng gọi.
- Một agent có nhiều người dùng. Ví dụ: trợ lý hỗ trợ khách hàng phục vụ hàng nghìn khách.
- Agent được gọi qua app của bạn (chat, web, mobile), bởi service hoặc agent khác (API), hoặc bởi sự kiện và lịch (EventBridge).
- Mỗi cuộc hội thoại có **session** riêng, được cô lập.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Agent | Chương trình dùng LLM tự lập kế hoạch và gọi công cụ |
| Session | Một cuộc hội thoại, chạy tách biệt |

**Hiểu sâu hơn**
Agent khác chatbot ở chỗ nó **hành động**: nhận mục tiêu, tự lập kế hoạch, gọi công cụ (API, database), xem kết quả rồi quyết định bước tiếp. Việc đưa agent lên production lại có nhiều bài toán: scale theo nhiều user, cô lập phiên, xác thực, giám sát. **AgentCore** là nền tảng AWS gom các phần đó: Runtime, Gateway, Identity, Memory, Observability, Evaluations. Nó **không bắt buộc** dùng framework nào (Strands, LangGraph... đều chạy được).

**Ví dụ**
```
Web/Mobile app --(JWT)--> AgentCore Runtime (agent)
                              |-> Memory (nhớ lâu dài)
                              |-> Gateway --> Lambda / API Gateway / MCP
                              |-> Identity --> API bên thứ ba
EventBridge Scheduler --> gọi agent theo lịch
```

**Tình huống thi**
Công ty muốn triển khai agent hỗ trợ cho hàng nghìn khách, mỗi khách phải bị cô lập, không muốn quản lý server. Đáp án: host agent trên AgentCore Runtime. Sai: một container ECS dùng chung mọi session (dễ lộ dữ liệu giữa user, phải tự scale).
---

### Slide 836 · AgentCore Runtime
![Slide 836](images/slide-0836.png)

**🎙️ Theo bài giảng**
- Runtime là serverless hosting cho agent và MCP server.
- Mỗi session của người dùng chạy trong **microVM** riêng, có CPU, bộ nhớ và file riêng. Các session tách biệt nhau nên người dùng không ảnh hưởng nhau.
- Session kết thúc thì microVM bị huỷ và bộ nhớ bị xoá sạch.
- Session kéo dài tối đa **8 giờ**. Muốn giữ trạng thái lâu dài phải dùng **AgentCore Memory**, nếu không bộ nhớ sẽ mất.

**➕ Bổ sung**
**Mẹo thi:** "Cô lập dữ liệu giữa các người dùng của agent" → AgentCore Runtime (microVM mỗi session). "Nhớ lâu dài giữa các session" → AgentCore Memory.

**Hiểu sâu hơn**
Hai user cùng chat với một agent. Nếu họ dùng chung tiến trình thì biến toàn cục, file tạm, bộ nhớ có thể rò sang nhau. Runtime tránh điều này bằng cách mỗi **session** chạy trong một **microVM** riêng. Session xong thì microVM bị xoá. Chạy theo mô hình serverless: không có request thì không tốn compute, request mới thì có microVM mới.
Hệ quả quan trọng: **trạng thái trong microVM không tồn tại lâu dài**. Muốn nhớ giữa các session phải lưu ra ngoài, tức **AgentCore Memory** (ngắn hạn trong hội thoại và dài hạn như sở thích người dùng).

**Ví dụ**
Trợ lý du lịch: session 1 user nói "tôi thích ghế cửa sổ". Session sau (hôm sau) agent vẫn nhớ, vì sở thích được ghi vào AgentCore Memory. Dữ liệu tạm của cuộc trò chuyện (file tải lên, biến) mất khi session kết thúc.

**Tình huống thi**
Kiểm toán yêu cầu dữ liệu của user này không thể tồn tại trong bộ nhớ khi chạy cho user khác, và agent cần nhớ sở thích dài hạn. Đáp án: Runtime (cô lập microVM theo session) + AgentCore Memory. Sai: Lambda dùng biến global để cache (tái sử dụng execution environment có thể rò dữ liệu), hoặc dùng chung một ECS task.

**So sánh**
| | Runtime | Memory |
|---|---|---|
| Vai trò | Nơi agent chạy, cô lập session | Lưu trạng thái giữa các session |
| Vòng đời | Hết session là xoá | Bền vững |
---

### Slide 837 · AgentCore Gateway
![Slide 837](images/slide-0837.png)

**🎙️ Theo bài giảng**
- Gateway cho agent dùng hàng trăm API nội bộ có sẵn một cách an toàn mà không phải viết lại.
- Phía sau có thể là Lambda, API Gateway, API sẵn có của bạn, MCP server… Triển khai gateway sẽ tạo một **MCP endpoint** kèm tool search.
- **MCP (Model Context Protocol)**: giao thức cho agent nói chuyện với các endpoint, giống một lớp dịch.
- Một endpoint cho mọi tool. Agent hỏi gateway thứ nó cần, gateway tìm đúng tool phía sau (semantic search).
- Xác thực: thông tin xác thực của agent được chuyển cho gateway rồi chuyển tiếp xuống backend. Slide: inbound dùng JWT hoặc IAM, outbound credential theo từng target lấy từ Identity.
- Target: Lambda, API Gateway, OpenAPI, MCP server, connector.

**➕ Bổ sung**
Ví dụ: công ty có 200 API nội bộ qua API Gateway, đưa vào AgentCore Gateway thì agent chỉ cần nối một endpoint MCP.

**Hiểu sâu hơn**
Không có Gateway, mỗi agent phải tự biết gọi từng API: viết lớp tích hợp, xử lý xác thực, mô tả công cụ cho model. Gateway biến các API sẵn có thành **tool** theo chuẩn **MCP**: bạn đăng ký target (Lambda, OpenAPI spec, Smithy model, API Gateway, MCP server), Gateway sinh mô tả tool. Agent chỉ cần một URL. Khi có hàng trăm tool, đưa hết vào prompt sẽ tốn token và gây nhầm. **Tool search** (semantic search) trả về chỉ vài tool phù hợp.
Xác thực hai chiều: **inbound** (ai được gọi Gateway: JWT hoặc IAM) và **outbound** (Gateway gọi backend bằng credential nào: IAM role, API key, OAuth lấy từ AgentCore Identity).

**Ví dụ**
```
Agent --MCP--> AgentCore Gateway --(tool search)--> chọn "getOrderStatus"
                    |-> Lambda: orders
                    |-> API Gateway: inventory (OpenAPI)
                    |-> MCP server: CRM
```

**Tình huống thi**
Công ty có 300 REST API nội bộ (có OpenAPI) và muốn agent dùng chúng mà không viết lại từng cái, với xác thực tập trung. Đáp án: AgentCore Gateway với target OpenAPI. Sai: bọc từng API trong Lambda tự viết (nhiều công), hoặc nhét 300 mô tả vào prompt (tốn token, model dễ chọn sai).
---

### Slide 838 · Step Functions Workflow vs AgentCore Agent
![Slide 838](images/slide-0838.png)

**🎙️ Theo bài giảng**
Câu hỏi: cần AI agent hay workflow là đủ?
- Biết trước mọi bước và mang tính xác định (deterministic) → **Step Functions**. Đầu vào là sự kiện có cấu trúc. Điểm mạnh: đơn giản, dễ audit, có retry sẵn. OAuth theo từng user thì phải tự xây (viết Lambda, secrets). Ví dụ: xử lý đơn hàng, ETL/di chuyển dữ liệu, phê duyệt.
- Agent phải tự quyết định lúc chạy và tự chọn công cụ → **agent trên AgentCore**. Đầu vào là mục tiêu bằng ngôn ngữ tự nhiên, nhiều lượt. Có vòng lặp suy luận, chọn tool động, identity dựng sẵn. Ví dụ: trợ lý đặt lịch họp.
- Hai thứ kết hợp được: workflow gọi agent, agent khởi chạy workflow.

**➕ Bổ sung**
**Mẹo thi:** Quy trình cố định, cần dễ đoán và kiểm toán → Step Functions. Yêu cầu mở, cần linh hoạt → agent.

---

## Bài 195 – AgentCore Identity & Agent Security

**Hiểu sâu hơn**
Hỏi hai câu: (1) các bước có biết trước không? (2) đầu vào có cấu trúc không? Nếu cả hai "có" thì dùng workflow vì nó rẻ, dễ đoán, dễ kiểm toán. Chỉ dùng agent khi cần LLM tự suy luận và chọn bước. Agent mạnh nhưng khó dự đoán hơn và tốn token.

**Ví dụ**
Quy trình duyệt chi phí: nhận hoá đơn → Textract → kiểm hạn mức → gửi người duyệt → ghi sổ. Các bước cố định → Step Functions (dùng `Retry`, `Catch`, `Wait for callback`). Còn "Hãy tìm lịch trống tuần sau của 5 người và đặt phòng họp" cần quyết định linh hoạt → agent. Ghép: Step Functions gọi agent ở bước "phân loại email phức tạp".

**Tình huống thi**
Pipeline xử lý đơn hàng luôn theo thứ tự cố định, cần retry tự động và nhật ký audit đầy đủ, chi phí thấp. Đáp án: Step Functions. Sai: AgentCore agent (khó đoán, tốn token cho việc không cần suy luận).

**So sánh**
| | Step Functions | AgentCore agent |
|---|---|---|
| Luồng | Định nghĩa trước (ASL) | LLM quyết định lúc chạy |
| Đầu vào | Sự kiện có cấu trúc | Ngôn ngữ tự nhiên |
| Kiểm toán | Rất dễ | Khó hơn (dựa trên trace) |
| Chi phí | Thấp, đoán trước | Theo token, biến động |
### Slide 839 · Agent Security – Single IAM Role Problem
![Slide 839](images/slide-0839.png)

**🎙️ Theo bài giảng**
- Tình huống: mọi user dùng chung một agent và agent chỉ có **một IAM role**. Khi đó mọi user thừa hưởng cùng quyền đó.
- Nếu agent truy cập database thì nó đọc được dòng dữ liệu của mọi user. User A có thể lấy dữ liệu của user B. Đây là lỗ hổng bảo mật.
- IAM không biểu đạt được kiểu "chỉ các dòng của người đang đăng nhập".
- Cách sửa: truyền danh tính của user vào từng lời gọi, đó là **AgentCore Identity**.

**➕ Bổ sung**
**Mẹo thi:** Đề mô tả "agent dùng chung role, người dùng thấy dữ liệu của nhau" → đáp án là truyền danh tính người dùng (AgentCore Identity), không phải thêm policy vào role chung.

**Hiểu sâu hơn**
IAM role của agent trả lời "**dịch vụ này** được làm gì", không trả lời "**người dùng này** được xem gì". Nếu agent có một role đọc được toàn bộ bảng đơn hàng, thì bất kỳ ai nói chuyện với agent đều có thể (qua prompt khéo léo) khiến agent lấy dữ liệu của người khác. Đây là kiểu lỗi **confused deputy**. Nguyên tắc: quyền phải đi theo **người dùng**, không chỉ theo agent.

**Ví dụ**
Agent hỗ trợ khách có role `AgentRole` với `dynamodb:Query` trên bảng `Orders`. User A hỏi "cho tôi xem đơn hàng của khách có email b@x.com". Agent chạy được, vì role cho phép. Cách đúng: agent gọi backend bằng token của User A, và backend (hoặc IdP) giới hạn chỉ thấy đơn của A.

**Tình huống thi**
Một agent dùng chung cho nhiều tenant đang trả về dữ liệu chéo tenant. Đáp án: truyền danh tính user (JWT) qua AgentCore Identity để áp quyền theo user. Sai: tạo thêm statement `Deny` trong role chung (không biết user nào đang hỏi), hoặc viết "chỉ trả dữ liệu của user hiện tại" trong system prompt (có thể bị prompt injection vượt qua).

**Bẫy**
- Hướng dẫn trong prompt **không phải** cơ chế bảo mật. Bảo mật phải ở lớp xác thực/uỷ quyền.
---

### Slide 840 · AgentCore Identity
![Slide 840](images/slide-0840.png)

**🎙️ Theo bài giảng**
- Với AgentCore Identity, agent hành động theo quyền của user đã đăng nhập, không có secret trong code.
- Luồng: user đăng nhập **IdP** (Cognito, Okta…), nhận **JWT**, JWT được truyền (ngầm) cho AgentCore Runtime. Agent dùng token này để gọi API bên thứ ba thay cho user. Ví dụ: calendar API được gọi như chính user vì user đã đưa token.
- **Inbound**: user truyền JWT. **Outbound**: credential provider (OAuth 2.0, API key) để gọi tool cho user.
- **Token vault** do AgentCore quản lý: lưu token của user, bảo mật và mã hoá (KMS), gắn với cặp agent + user.
- Kết quả: agent hành động cho user và như user trên backend, nên tách bạch quyền.

**➕ Bổ sung**
**Hiểu sâu hơn**
AgentCore Identity giải quyết hai việc: (1) xác thực **người dùng đến agent** (inbound, JWT từ IdP như Cognito, Okta, Entra ID), (2) xác thực **agent đến dịch vụ khác** (outbound, OAuth 2.0 hoặc API key). Token và secret nằm trong **token vault** được mã hoá, nên không hard-code trong code hay env var, và agent không phải tự làm mới token.

**Ví dụ**
Runtime được cấu hình dùng IdP của công ty để kiểm JWT:
```
User --login--> Cognito --JWT--> AgentCore Runtime (kiểm JWT: issuer, audience)
Agent --(token của user từ vault)--> Google Calendar API
```
Nếu JWT sai hoặc hết hạn, Runtime từ chối trước khi agent chạy.

**Tình huống thi**
Agent cần gọi Slack API thay mặt từng nhân viên, và công ty cấm lưu secret trong code. Đáp án: AgentCore Identity với OAuth credential provider và token vault. Sai: lưu API key trong biến môi trường (secret trong cấu hình, không theo từng user), hoặc một bot token dùng chung (mọi người có cùng quyền).

**So sánh**
| | IAM role của agent | AgentCore Identity |
|---|---|---|
| Quyền theo | Agent (dịch vụ) | Từng user |
| Gọi API ngoài AWS (OAuth) | Phải tự làm | Có sẵn credential provider, vault |
| Secret trong code | Dễ xảy ra | Không cần |
---

### Slide 841 · AgentCore Identity – Outbound: 2LO vs 3LO
![Slide 841](images/slide-0841.png)

**🎙️ Theo bài giảng**
Câu hỏi: khi gọi API bên ngoài, agent gọi bằng danh nghĩa chính nó hay thay mặt user?
- **2LO** (client credentials): dùng thông tin xác thực của agent, không xét credential của user. Máy với máy. System API được gọi bởi agent nên mọi người có quyền truy cập gần như nhau.
- **3LO** (authorization code): user đăng nhập và đồng ý (consent) một lần. Token lưu trong token vault cho agent, rồi agent gọi API như user, ví dụ calendar API.
- Token được lưu và làm mới trong token vault.
- Calendar agent với OAuth theo từng user → Runtime + Identity 3LO.

**➕ Bổ sung**
| | 2LO | 3LO |
|---|---|---|
| Gọi với tư cách | Chính agent | Người dùng |
| Sự đồng ý của user | Không cần | Một lần |
| Ví dụ | Gọi System API nội bộ | Đọc lịch Google của đúng user đó |

**Hiểu sâu hơn**
OAuth 2.0 "legged": **2LO** có hai bên (client và API), **3LO** có ba bên (user, client, API). 
- 2LO dùng `client_credentials`: agent đăng nhập bằng secret của chính nó. API không biết "user nào" đang hỏi.
- 3LO dùng `authorization_code`: user được chuyển tới trang đăng nhập của dịch vụ (Google, Slack...), bấm **Allow** một lần. Token của user được lưu vào vault. Từ đó agent gọi API **như user đó**, với đúng phạm vi (scope) user đã cho phép.

**Ví dụ**
- Agent đọc "bảng giá nội bộ" dùng chung cho mọi nhân viên → 2LO.
- Agent đọc lịch riêng của Lan, hoặc gửi email từ hộp thư của Lan → 3LO, vì dữ liệu thuộc về từng cá nhân và cần sự đồng ý của họ.

**Tình huống thi**
Trợ lý đặt lịch cần xem lịch của đúng người đang chat, và mỗi người phải tự đồng ý cấp quyền. Đáp án: AgentCore Identity với **3LO**. Sai: 2LO (agent dùng chung credential, nhìn được lịch người khác hoặc không truy cập được lịch cá nhân), hoặc API key chung.

**Bẫy**
- "Machine to machine / không có user tương tác" → 2LO. "Thay mặt user / user consent" → 3LO.
---

### Slide 842 · AgentCore Identity – End-to-End Flow
![Slide 842](images/slide-0842.png)

**🎙️ Theo bài giảng**
Luồng đầu cuối:
1. User đăng nhập IdP.
2. Nhận JWT.
3. Gọi AgentCore Runtime (agent) kèm JWT.
4. Agent lấy token qua AgentCore Identity (credential provider).
5. Nếu cần user chấp thuận một lần (3LO) thì hiện màn hình consent, lần đầu duy nhất.
6. Token lưu trong vault do AgentCore quản lý, mã hoá KMS. Agent biết cách hành động như user và gọi API: Google Calendar bằng token của user, internal API bằng token của chính agent.

---

## Bài 196 – AgentCore Evaluations

**➕ Bổ sung**
**Hiểu sâu hơn**
Hãy chia luồng thành hai vòng. Vòng **inbound** (bước 1-3): user chứng minh mình là ai với agent bằng JWT. Vòng **outbound** (bước 4-6): agent chứng minh với API đích. Lần đầu cần consent, các lần sau token lấy thẳng từ vault và được tự làm mới. Nhờ vậy user không đăng nhập lại và agent không bao giờ thấy mật khẩu của user.

**Ví dụ**
```
Lan --login--> IdP --JWT--> AgentCore Runtime
Runtime --yêu cầu token--> AgentCore Identity
   (lần đầu) Identity --> màn hình consent của Google --> Lan bấm Allow
Identity --> Token vault (KMS)
Agent --Bearer token của Lan--> Google Calendar
Agent --token của chính agent (2LO)--> API nội bộ giá sản phẩm
```

**Tình huống thi**
Agent phải dùng hai API: một gọi bằng danh nghĩa người dùng (lịch cá nhân), một gọi bằng danh nghĩa hệ thống (danh mục sản phẩm). Đáp án: một agent với AgentCore Identity, 3LO cho lịch và 2LO cho API nội bộ. Sai: chỉ một loại credential cho cả hai (hoặc quá quyền hoặc thiếu quyền).
### Slide 843 · AgentCore Evaluations
![Slide 843](images/slide-0843.png)

**🎙️ Theo bài giảng**
- Mục tiêu: biết agent còn trả lời tốt không sau khi thay đổi, và khi đang chạy production. Chấm chất lượng agent dựa trên **trace**.
- Evaluator: dựng sẵn (như LLM-as-a-judge để model chấm đầu ra của agent; slide nêu helpfulness, tool selection), tuỳ chỉnh, hoặc dựa trên code (Lambda).
- **On-demand**: tạo bộ test chuẩn (golden test set), đặt một cổng kiểm trong CI/CD. Điểm ổn thì mới deploy lên production.
- **Online**: theo dõi production bằng cách lấy mẫu session thật (ví dụ 10%). Chất lượng có vấn đề thì kích hoạt CloudWatch alarm.

**➕ Bổ sung**
**Hiểu sâu hơn**
Agent khó kiểm thử hơn code thường vì cùng một đầu vào có thể cho nhiều đường đi khác nhau. Do đó, đánh giá dựa trên **trace** (chuỗi bước: suy luận, tool nào được gọi, tham số, kết quả). Hai chế độ bổ trợ nhau:
- **On-demand** (trước khi phát hành): chạy bộ test vàng, cổng CI/CD chặn bản kém.
- **Online** (sau khi phát hành): lấy mẫu một phần session thật, chấm điểm liên tục, phát hiện suy giảm do dữ liệu thay đổi hoặc model được cập nhật.

**Ví dụ**
```
Pull request đổi prompt agent
 -> CodePipeline -> chạy golden set (200 kịch bản) bằng On-demand evaluation
 -> tool selection accuracy < 90% ? chặn merge : deploy
Production: online evaluation lấy mẫu 10% session -> CloudWatch alarm khi helpfulness giảm
```

**Tình huống thi**
Sau khi đổi system prompt, đội muốn đảm bảo agent vẫn chọn đúng tool trước khi deploy, và theo dõi chất lượng liên tục ở production. Đáp án: AgentCore Evaluations, on-demand cho CI/CD và online cho production. Sai: chỉ unit test code của tool (không kiểm hành vi chọn tool của LLM), hoặc chỉ đọc CloudWatch metric độ trễ (không đo chất lượng).

**Bẫy**
- On-demand = trước khi deploy, dữ liệu chuẩn bị sẵn. Online = sau khi deploy, dữ liệu thật được lấy mẫu.
---

### Slide 844 · Bedrock Evaluations vs AgentCore Evaluations
![Slide 844](images/slide-0844.png)

**🎙️ Theo bài giảng**
- **Bedrock Evaluations**: chấm chính model. Xét model, prompt, câu trả lời hoặc knowledge base, dựa trên dataset, trước khi deploy. Dùng khi cần chọn model, prompt hay knowledge base nào tốt nhất.
- **AgentCore Evaluations**: xét trace của agent: công cụ nào đã chọn, hoàn thành tác vụ hay chưa. Chạy on-demand hoặc lấy mẫu từ session thật trên production. Câu hỏi trả lời: agent có dùng tool đúng không?

**➕ Bổ sung**
**Mẹo thi:** Từ khoá "tool selection", "agent traces", "session thật" → AgentCore Evaluations. "So sánh model", "chất lượng RAG" → Bedrock Evaluations.

---

## Bài 197 – SageMaker AI Overview

**Hiểu sâu hơn**
Cả hai đều là "đánh giá chất lượng GenAI" nên dễ nhầm. Phân biệt theo **đối tượng được chấm**:
- Bedrock Evaluations chấm **đầu ra của model/KB** cho một dataset prompt: model nào, prompt nào, KB nào tốt hơn.
- AgentCore Evaluations chấm **hành vi của agent** trong cả phiên: chọn tool đúng không, hoàn thành mục tiêu không.

**Ví dụ**
Team A so sánh 3 model cho chatbot FAQ → Bedrock model evaluation. Team B kiểm tra agent đặt vé có chọn đúng tool `searchFlights` rồi `bookFlight` hay không → AgentCore Evaluations. Team C kiểm tra chất lượng truy xuất của knowledge base → Bedrock RAG evaluation.

**Tình huống thi**
Cần theo dõi liên tục chất lượng quyết định chọn công cụ của agent đang chạy production, từ lưu lượng thật. Đáp án: AgentCore online evaluation. Sai: Bedrock model evaluation (đánh giá offline trên dataset, không nhìn trace agent).

**So sánh**
| | Bedrock Evaluations | AgentCore Evaluations |
|---|---|---|
| Đối tượng | Model, prompt, KB (RAG) | Agent (trace, tool, mục tiêu) |
| Dữ liệu | Dataset chuẩn bị sẵn | Golden set hoặc session thật lấy mẫu |
| Thời điểm | Chọn/so sánh trước khi deploy | Trước (CI/CD) và sau (production) |
### Slide 845 · Amazon SageMaker AI
![Slide 845](images/slide-0845.png)

**🎙️ Theo bài giảng**
- SageMaker là dịch vụ fully managed để developer và data scientist **xây** model machine learning.
- Các dịch vụ ML khác trong phần này (translate, transcribe, polly, comprehend…) đều có mục đích rất cụ thể. SageMaker là mức cao hơn: chính developer/data scientist của tổ chức tạo model, nên phức tạp và khó dùng hơn.
- Các bước làm model rất khó làm gọn ở một chỗ, lại phải dựng server để tính toán. SageMaker hỗ trợ suốt quy trình.
- Ví dụ đơn giản hoá: dự đoán điểm thi của học viên.
  1. **Thu dữ liệu**: ví dụ từ 10.000 học viên: số năm kinh nghiệm IT, số năm kinh nghiệm AWS, thời gian học khoá, số đề luyện thi…
  2. **Gán nhãn (label)**: chỉ rõ cột nào là gì, kèm điểm thật mỗi người đạt (670, 990, 934…, lấy ví dụ kỳ thi Cloud Practitioner; 670 là người chưa học xong khoá nên không đậu). Việc gán nhãn thực tế khá phức tạp.
  3. **Xây model** dự đoán điểm từ dữ liệu lịch sử.
  4. **Train và tune**: tinh chỉnh model theo thời gian để khớp dữ liệu và đầu ra. Phần này cũng khó.
  5. **Deploy** model đã chạy được. Có học viên mới khai dữ liệu, **áp model** để dự đoán, ví dụ "đậu với 906 điểm".
- Toàn bộ gán nhãn, xây, huấn luyện, tune, triển khai đều làm được trong SageMaker.

**➕ Bổ sung**
| English | Tiếng Việt |
|---|---|
| Label | Đáp án thật của mẫu dữ liệu |
| Train / Tune | Huấn luyện / tinh chỉnh tham số |
| Inference | Dùng model để dự đoán |

**Mẹo thi:** Bedrock = dùng model nền có sẵn. SageMaker AI = tự xây và huấn luyện model riêng.

---

## Bài 198 – SageMaker Model Deployment & Inference

**Hiểu sâu hơn**
Hãy coi SageMaker AI là "xưởng làm model" trọn gói. Quy trình ML luôn lặp: dữ liệu → xây → huấn luyện → đánh giá → triển khai → giám sát → huấn luyện lại. SageMaker cung cấp công cụ cho từng bước: Ground Truth (gán nhãn), Studio (notebook), Training jobs (huấn luyện trên instance bạn chọn, có Spot), Pipelines (tự động hoá), Model Registry (quản lý phiên bản), Endpoint (triển khai), Model Monitor (giám sát). Bạn trả tiền cho tài nguyên dùng.

**Ví dụ**
```
S3 (dữ liệu) -> Training job -> model artifact (S3)
                                  |-> Endpoint (real-time/serverless/async)
                                  |-> Batch Transform
Model Monitor <- data capture <- Endpoint
```

**Tình huống thi**
Công ty có dữ liệu khách hàng độc quyền và muốn dự đoán rời bỏ dịch vụ (churn) bằng model riêng được huấn luyện trên dữ liệu đó. Đáp án: SageMaker AI. Sai: Bedrock (dùng FM có sẵn, không phải thuật toán dự đoán tabular tự huấn luyện), Comprehend (NLP dựng sẵn).

**So sánh**
| | Dịch vụ AI dựng sẵn | Bedrock | SageMaker AI |
|---|---|---|---|
| Bạn làm | Gọi API | Prompt, RAG, fine-tune | Toàn bộ vòng đời ML |
| Ví dụ | Rekognition, Translate | Chatbot, tóm tắt | Dự đoán churn, phát hiện gian lận |
### Slide 846 · SageMaker – Model Deployment & Inference (Real-time, Serverless)
![Slide 846](images/slide-0846.png)

**🎙️ Theo bài giảng**
- Huấn luyện xong thì deploy. Trên SageMaker chỉ cần một cú nhấp, tự có auto scaling, không quản lý server. Khác với **self-hosted** (tự deploy model lên server của mình). Vì là managed nên giảm nhiều overhead.
- **Real-time**: mỗi lần một dự đoán. Có real-time endpoint, ứng dụng gửi payload, bạn cấu hình CPU hoặc GPU để tính inference, có auto scaling, trả lời ngay.
- **Serverless**: kiến trúc tương tự, nhưng chỉ chọn lượng memory cho model. Auto scaling có sẵn, không cần cấu hình. Có thể có giai đoạn không có traffic. Nhược điểm: sau thời gian dài không traffic thì gặp **cold start**: model phải khởi động, lần gọi đầu có độ trễ cao hơn.
- Cả hai đều phục vụ trả lời ngay. Real-time cấu hình nhiều hơn, serverless ít hơn nhưng có thể trễ hơn khi cold start.

**➕ Bổ sung**
**Mẹo thi:** Tải thưa, không đều, chấp nhận cold start → Serverless Inference. Cần phản hồi ổn định, nhanh → Real-time.

**Hiểu sâu hơn**
Cả hai kiểu đều trả lời đồng bộ (gửi request, chờ response). Khác ở **cách tính tiền và hạ tầng**:
- **Real-time**: instance chạy liên tục, bạn trả theo giờ. Độ trễ ổn định, có thể scale bằng Application Auto Scaling.
- **Serverless**: SageMaker cấp compute khi có request, trả theo thời gian xử lý và dữ liệu. Tải thưa thì rẻ. Bạn đặt `MemorySizeInMB` và `MaxConcurrency`. Sau thời gian vắng traffic, request đầu bị **cold start**.

**Ví dụ**
Endpoint serverless:
```bash
aws sagemaker create-endpoint-config --endpoint-config-name cfg-srvless \
  --production-variants '[{"VariantName":"v1","ModelName":"my-model",
    "ServerlessConfig":{"MemorySizeInMB":2048,"MaxConcurrency":5}}]'
```
Ứng dụng nội bộ dùng model phân loại email, chỉ có vài trăm request mỗi ngày vào giờ hành chính → serverless tiết kiệm hơn so với giữ instance 24/7.

**Tình huống thi**
Model được gọi thưa thớt, không đều, chấp nhận độ trễ đầu tiên cao hơn, muốn không quản lý instance. Đáp án: Serverless Inference. Sai: Real-time (trả tiền cả khi không có request), Batch Transform (không phải endpoint).

**So sánh**
| | Real-time | Serverless |
|---|---|---|
| Hạ tầng | Instance bạn chọn (CPU/GPU) | Không có instance, chọn bộ nhớ |
| Chi phí khi rảnh | Vẫn trả | Gần như 0 |
| Cold start | Không | Có |
| GPU | Có | Không hỗ trợ GPU |
---

### Slide 847 · SageMaker – Model Deployment & Inference (Asynchronous, Batch)
![Slide 847](images/slide-0847.png)

**🎙️ Theo bài giảng**
- **Asynchronous**: payload rất lớn đến 1 GB, xử lý lâu. Ứng dụng đặt payload vào bucket S3 staging và bảo endpoint async cho job vào hàng đợi (queue), tính toán theo tốc độ riêng rồi ghi kết quả vào bucket S3 khác. Yêu cầu độ trễ "**near-real time**": không có đáp án ngay nhưng sẽ có. Request và response đều nằm ở S3.
- **Batch (Batch Transform)**: dự đoán cho cả một dataset (nhiều dự đoán). Kiến trúc tương tự: app đặt dataset vào bucket staging, báo batch endpoint đưa job vào hàng đợi, kết quả ghi vào bucket S3 kết quả. Request và response ở S3.

**➕ Bổ sung**
Ví dụ: phân tích ảnh y tế lớn, mỗi ảnh vài phút → Asynchronous. Chấm điểm toàn bộ khách hàng mỗi đêm → Batch Transform.

---

## Bài 199 – SageMaker AI Inference

**Hiểu sâu hơn**
Cả hai dùng S3 làm nơi nhận và trả dữ liệu, không giữ kết nối chờ.
- **Asynchronous endpoint**: vẫn là endpoint chạy dài hạn, nhận từng request lớn vào **hàng đợi**, xử lý rồi ghi kết quả ra S3. Có thể báo xong qua SNS. Hỗ trợ **scale về 0 instance** khi hàng đợi trống, nên tiết kiệm.
- **Batch Transform**: là **job** có thời hạn, không có endpoint. Chạy xong thì instance tắt, trả tiền theo thời gian job chạy.

**Ví dụ**
```
App --(upload ảnh 500MB)--> S3 input
App --> InvokeEndpointAsync --> Hàng đợi --> Model --> S3 output --> SNS "xong"
```
```bash
aws sagemaker create-transform-job --transform-job-name nightly-score \
  --model-name my-model \
  --transform-input DataSource={S3DataSource={S3DataType=S3Prefix,S3Uri=s3://bkt/in/}} \
  --transform-output S3OutputPath=s3://bkt/out/ \
  --transform-resources InstanceType=ml.m5.xlarge,InstanceCount=2
```

**Tình huống thi**
Phân tích video/ảnh lớn (hàng trăm MB), mỗi lần xử lý vài phút, người dùng chấp nhận chờ và kết quả được báo sau. Đáp án: Asynchronous Inference. Sai: Real-time (giới hạn payload và 60 giây), Serverless (payload nhỏ).
Chấm điểm 10 triệu khách hàng vào mỗi đêm. Đáp án: Batch Transform. Sai: giữ endpoint real-time cả ngày (tốn tiền).

**Bẫy**
| | Asynchronous | Batch Transform |
|---|---|---|
| Đơn vị | Từng request lớn, liên tục | Cả dataset, một job |
| Endpoint | Có | Không |
| Scale về 0 | Có | Instance tắt khi xong |
### Slide 848 · SageMaker Model Deployment Comparison
![Slide 848](images/slide-0848.png)

**🎙️ Theo bài giảng**
Thầy so sánh bốn kiểu inference theo độ trễ, kích thước payload, thời gian xử lý, use case:
- **Real-time** và **Serverless**: độ trễ thấp (ms đến giây), payload nhỏ, một record, xử lý tối đa 60 giây. Serverless có thể bị cold start (hạ tầng khởi động đúng lúc gọi nên chậm thêm vài giây). Khác biệt lớn theo góc nhìn đề thi: serverless dành cho trường hợp không muốn quản lý hạ tầng. Slide ghi Real-time tối đa 25 MB, Serverless tối đa 4 MB (lúc giảng thầy nói payload của cả hai là khoảng 6 MB, khác con số trên slide; giới hạn có thể thay đổi, quan trọng là hiểu ý từng kiểu).
- **Asynchronous**: từ khoá đề thi là "**near-real time**". Một dự đoán lớn, payload đầu vào đến 1 GB (một record), xử lý tối đa 1 giờ. Use case: payload lớn và workload cần xử lý lâu, nhưng chỉ cho một record.
- **Batch Transform**: độ trễ cao (phút đến giờ), xử lý nhiều điểm dữ liệu (cả dataset) cùng lúc, tức xử lý đồng thời. Kích thước tối đa 100 MB mỗi mini-batch, nhưng có thể nhiều mini-batch nên invocation có thể rất lớn. Thời gian xử lý tối đa vẫn là 1 giờ.
- Dựa vào từ khoá như "không có hạ tầng", "real-time hay near-real time", kích thước payload để chọn đúng kiểu.

**➕ Bổ sung**
| Kiểu | Độ trễ | Payload | Xử lý tối đa |
|---|---|---|---|
| Real-time | Thấp | Đến 25 MB (theo slide) | 60 giây |
| Serverless | Thấp (có cold start) | Đến 4 MB | 60 giây |
| Asynchronous | Gần real-time | Đến 1 GB | 1 giờ |
| Batch Transform | Cao | Đến 100 MB mỗi mini-batch | 1 giờ |

**Mẹo thi (chọn nhanh):** cần tức thì → Real-time. Ít dùng, không muốn trả tiền khi rảnh → Serverless. File lớn hoặc chạy lâu → Asynchronous. Cả dataset, không cần endpoint chạy liên tục → Batch Transform.

**Hiểu sâu hơn**
Cách nhanh nhất để chọn là hỏi ba câu theo thứ tự: (1) Cần trả lời ngay không? Nếu có → Real-time hoặc Serverless. (2) Payload lớn hoặc xử lý lâu? Nếu có → Async. (3) Cần xử lý cả dataset, không cần endpoint? → Batch Transform. Các con số giới hạn thay đổi theo thời gian, nên đề thi thường cho **từ khoá** thay vì yêu cầu nhớ con số chính xác.

**Ví dụ (từ khoá → đáp án)**
| Từ khoá trong đề | Chọn |
|---|---|
| "low latency", "interactive", traffic đều | Real-time |
| "intermittent", "unpredictable", "no idle cost", "no infrastructure" | Serverless |
| "large payload", "long processing", "near real-time", "queue" | Asynchronous |
| "entire dataset", "offline", "scheduled", "no persistent endpoint" | Batch Transform |

**Tình huống thi**
Công ty có model phát hiện gian lận cần phản hồi dưới 1 giây cho mỗi giao dịch, lưu lượng ổn định cả ngày. Đáp án: Real-time. Sai: Serverless (cold start có thể làm vượt ngưỡng), Async (không trả lời ngay).

**Bẫy**
- Async không có nghĩa là "chậm vô hạn". Nó vẫn có giới hạn thời gian xử lý (theo slide là 1 giờ).
- Serverless chỉ đáng khi tải thưa. Tải đều và cao thì instance real-time thường rẻ hơn.
---

### Slide 849 · SageMaker AI – Important Features
![Slide 849](images/slide-0849.png)

**🎙️ Theo bài giảng**
- **Auto scaling**: target tracking hoặc theo lịch (scheduled), để model đáp ứng tải thời gian thực.
- **Multi-model endpoint**: nhiều model trên một fleet, tiết kiệm chi phí. Model nạp từ S3. Khác với kiểu một endpoint cho mỗi model.
- **Production variants + weights**: khi deploy model mới, chuyển traffic từ model này sang model kia. Dùng để A/B test hoặc canary test model mới. Sơ đồ ví dụ: Variant A (model v1) 90% traffic, Variant B (model v2) 10%.

**➕ Bổ sung**
**Mẹo thi:** Hàng trăm model nhỏ, ít dùng, muốn giảm chi phí → multi-model endpoint. Thử model mới an toàn → production variants với weight nhỏ.

**Hiểu sâu hơn**
- **Auto scaling** (Application Auto Scaling): tăng/giảm số instance theo metric như `SageMakerVariantInvocationsPerInstance` (target tracking) hoặc theo lịch (scheduled scaling).
- **Multi-model endpoint (MME)**: nhiều model chung một container và một nhóm instance, model nạp từ S3 khi có request đầu tiên và được cache. Hợp khi có nhiều model cùng framework, mỗi cái ít được gọi. Nhược điểm: request đầu của một model chậm hơn vì phải nạp.
- **Production variants**: một endpoint có nhiều variant (mỗi variant một model/instance) và **weight** chia traffic. Đổi weight không cần tạo lại endpoint.

**Ví dụ**
Canary 90/10:
```bash
aws sagemaker update-endpoint-weights-and-capacities --endpoint-name churn \
  --desired-weights-and-capacities \
    VariantName=v1,DesiredWeight=90 VariantName=v2,DesiredWeight=10
```
Nếu v2 ổn, chỉnh dần lên 50, rồi 100 và gỡ v1.
SaaS có 2.000 khách, mỗi khách một model dự báo nhỏ → MME thay vì 2.000 endpoint.

**Tình huống thi**
Muốn thử model mới trên một phần nhỏ traffic thật, rollback nhanh nếu có vấn đề. Đáp án: production variants với weight. Sai: tạo endpoint thứ hai rồi đổi DNS thủ công (nhiều bước, chậm), hoặc thay thẳng model (rủi ro cao).

**So sánh**
| Cần | Chọn |
|---|---|
| Nhiều model nhỏ, giảm chi phí | Multi-model endpoint |
| A/B test, canary | Production variants |
| Tải thay đổi theo giờ | Auto scaling (target tracking/scheduled) |
---

### Slide 850 · SageMaker Model Monitor – Detect Drift
![Slide 850](images/slide-0850.png)

**🎙️ Theo bài giảng**
- **Drift**: model xấu đi vì dữ liệu thực tế thay đổi.
- Bước 1, **data capture**: lưu request và dự đoán vào S3, làm baseline so với dữ liệu huấn luyện.
- Bước 2: lên lịch các job so sánh với baseline. Thiết lập Model Monitor theo dõi: chất lượng dữ liệu (data quality), chất lượng model (model quality), **bias drift**, **feature attribution drift**.
- Bước 3: vi phạm → **CloudWatch alarm** → gửi thông báo cho **EventBridge** → kích hoạt retrain và redeploy qua **SageMaker Pipelines**, tạo model mới có chất lượng đủ tốt. Rồi lặp lại vòng này.
- Nhờ vậy phát hiện drift ở production và xử lý.

**➕ Bổ sung**
**Mẹo thi:** "Phát hiện model xuống cấp theo thời gian rồi tự retrain" → Model Monitor + CloudWatch + EventBridge + SageMaker Pipelines.

---

## Bài 200 – Machine Learning Summary

**Hiểu sâu hơn**
Model ML "già đi": khách hàng đổi hành vi, mùa vụ thay, dữ liệu đầu vào bắt đầu khác với dữ liệu huấn luyện. Đó là **drift**. Model Monitor so dữ liệu production với **baseline** (thống kê từ dữ liệu huấn luyện). Bốn loại giám sát:
| Loại | Theo dõi |
|---|---|
| Data quality | Phân phối đặc trưng đầu vào, giá trị thiếu |
| Model quality | Độ chính xác (cần nhãn thật gửi về sau) |
| Bias drift | Độ lệch/thiên kiến thay đổi |
| Feature attribution drift | Đặc trưng nào ảnh hưởng dự đoán thay đổi |

**Ví dụ**
```
Endpoint --data capture--> S3
Monitoring schedule (hằng giờ/ngày) --so với baseline--> báo cáo vi phạm (S3)
   -> CloudWatch metric/alarm -> EventBridge -> SageMaker Pipelines (retrain, đánh giá, đăng ký model, deploy)
```

**Tình huống thi**
Model dự đoán giá nhà chính xác lúc đầu, 6 tháng sau kém dần vì thị trường đổi. Cần phát hiện tự động và kích hoạt huấn luyện lại. Đáp án: Model Monitor + CloudWatch alarm + EventBridge + SageMaker Pipelines. Sai: chỉ bật auto scaling (xử lý tải, không xử lý chất lượng), hoặc CloudTrail (ghi lời gọi API, không phát hiện drift).

**Bẫy**
- Model quality cần **ground truth** (nhãn thật) đến sau. Nếu không có nhãn thì dùng data quality để phát hiện sớm.
### Slide 851 · AWS AI Services at a Glance
![Slide 851](images/slide-0851.png)

**🎙️ Theo bài giảng**
- **Bedrock**: generative AI trên foundation model. **SageMaker AI**: xây và huấn luyện model của riêng bạn.
- Các dịch vụ AI huấn luyện sẵn: chỉ cần biết tên, đề thi không đi sâu hơn.
  - **Rekognition**: phân tích ảnh và video, tìm vật thể trong đó.
  - **Textract**: trích văn bản và biểu mẫu từ tài liệu.
  - **Comprehend**: phân tích cảm xúc (sentiment) trong tài liệu. **Translate**: dịch.
  - **Transcribe**: giọng nói → văn bản. **Polly**: văn bản → giọng nói.
  - **Kendra**: tìm kiếm doanh nghiệp. **Lex**: dựng chatbot. Thầy dự đoán hai dịch vụ này sẽ sớm biến mất vì bị Bedrock thay thế mạnh.
  - **Personalize**: gợi ý bằng AI.
- Đề thi tập trung nặng vào **Amazon Bedrock** và **Amazon SageMaker AI**. Các dịch vụ còn lại chỉ cần nhớ tên.

**➕ Bổ sung**
| Nhóm | Dịch vụ |
|---|---|
| Vision & Documents | Rekognition, Textract |
| Language | Comprehend (NLP: cảm xúc, PII), Translate |
| Speech | Transcribe, Polly |
| Search & Chatbots | Kendra, Lex |
| Recommendations | Personalize |

**Hiểu sâu hơn**
Phần lớn câu hỏi thi chỉ cần bạn chọn đúng dịch vụ từ mô tả nhu cầu. Hãy học theo cặp "đầu vào → đầu ra":
| Dịch vụ | Đầu vào → Đầu ra |
|---|---|
| Rekognition | Ảnh/video → đối tượng, khuôn mặt, nội dung không phù hợp |
| Textract | Tài liệu quét → chữ, bảng, biểu mẫu |
| Comprehend | Văn bản → cảm xúc, thực thể, PII, ngôn ngữ |
| Translate | Văn bản → văn bản ngôn ngữ khác |
| Transcribe | Âm thanh → văn bản |
| Polly | Văn bản → giọng nói |
| Personalize | Lịch sử người dùng → gợi ý |
| Kendra | Kho tài liệu → tìm kiếm doanh nghiệp |
| Lex | Hội thoại → chatbot |

**Ví dụ**
Pipeline xử lý cuộc gọi: `S3 (audio) -> Transcribe -> Comprehend (cảm xúc, PII) -> Translate -> lưu kết quả`. Pipeline hoá đơn: `S3 -> Textract -> Lambda -> DynamoDB`.

**Tình huống thi**
Cần trích số tiền và ngày từ hoá đơn quét PDF, ít code nhất. Đáp án: Textract (có AnalyzeExpense). Sai: Rekognition (nhận diện đối tượng trong ảnh, không phải trích biểu mẫu), SageMaker (tự xây model, quá nặng).
Cần dịch vụ trò chuyện sinh nội dung linh hoạt dựa trên tài liệu công ty → Bedrock + Knowledge Bases, không phải Lex.

**Ôn nhanh**
- [ ] Bedrock: API chung, data của bạn không dùng huấn luyện model gốc, trả tiền theo token.
- [ ] RAG = Knowledge Base + vector store; fine-tune khi cần đổi hành vi, RAG khi cần dữ liệu mới.
- [ ] Guardrails: content filter, prompt attack, denied topics, word filter, PII (block/mask), grounding, Automated Reasoning.
- [ ] Evaluations: automatic, human, RAG; dùng làm cổng CI/CD.
- [ ] Invocation logging (có nội dung, tắt mặc định) khác CloudTrail (metadata).
- [ ] Chi phí: batch -50%, prompt caching đến -90%, Provisioned Throughput để giữ công suất.
- [ ] AgentCore: Runtime (microVM mỗi session), Gateway (MCP), Identity (JWT, 2LO/3LO, token vault), Evaluations.
- [ ] Step Functions cho bước cố định, agent cho bước do model quyết định.
- [ ] SageMaker inference: Real-time, Serverless, Asynchronous (1 GB), Batch Transform.
- [ ] Multi-model endpoint, production variants, Model Monitor chống drift.
- [ ] Nhớ tên các AI service dựng sẵn ở bảng trên.
