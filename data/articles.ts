import "server-only";
import type { Article, Locale, LocalizedText } from "@/types/content";

const tx = (vi:string,en:string):LocalizedText => ({vi,en});
const articles: Article[] = [
  {
    slug:"payroll-input-validation", status:"published", publishedOn:"2026-12-19",
    category:tx("ERP & nghiệp vụ","ERP & business domain"),
    title:tx("Thiết kế luồng kiểm soát dữ liệu trước khi tính lương","Designing payroll input validation before calculation"),
    description:tx("Cách phân tích nguồn dữ liệu, phân loại lỗi và thiết kế điều kiện khóa kỳ lương có thể kiểm thử.","How to analyze data sources, classify validation failures and define testable payroll-period locking conditions."),
    tags:["Payroll","Business Rules","UAT"],
    relatedCase:"payroll-validation", relatedProject:"erp-lexora",
    sections:[
      {id:"problem",heading:tx("Bắt đầu từ rủi ro nghiệp vụ","Start with the business risk"),body:[
        tx("Một bảng lương đúng công thức vẫn có thể cho kết quả sai nếu dữ liệu đầu vào thiếu, trùng hoặc không cùng phiên bản. Trước khi thiết kế màn hình nhập dữ liệu, BA cần xác định mục tiêu: bảo đảm dữ liệu đủ điều kiện tính lương và người phụ trách có thể truy vết nguyên nhân sai lệch.","A payroll calculation can follow its formulas and still produce incorrect results when inputs are missing, duplicated or from incompatible versions. Before designing import screens, define the objective: eligible inputs and traceability when discrepancies arise."),
        tx("Bài viết này sử dụng tình huống giả lập, không phản ánh dữ liệu hay chính sách của một doanh nghiệp cụ thể.","This article uses a simulated scenario, not an actual organization's data or policies.")
      ]},
      {id:"sources",heading:tx("Xác định nguồn và khóa nghiệp vụ","Identify sources and business keys"),body:[
        tx("Lập danh sách nhóm dữ liệu như chấm công, phụ cấp, khấu trừ, hồ sơ nhân sự. Với mỗi nguồn, xác định chủ sở hữu, thời điểm chốt, định dạng và quy tắc xác định bản ghi duy nhất. Không giả định mã nhân viên luôn là khóa duy nhất: một nhân viên có thể có nhiều khoản lương hợp lệ.","List inputs such as attendance, allowances, deductions and employee records. For each source, identify its owner, cutoff, format and record uniqueness rule. Do not assume employee ID alone is unique: an employee may have multiple valid pay items."),
      ],checklist:[tx("Nguồn nào là dữ liệu gốc? Ai được sửa và xác nhận?","Which source is authoritative? Who may edit and approve?"),tx("Khóa nghiệp vụ bao gồm mã nhân viên, kỳ và loại khoản hay thông tin khác?","Does the business key include employee, period, pay item or other fields?"),tx("Dữ liệu đến muộn hoặc sai phiên bản được xử lý thế nào?","How are late or mismatched versions handled?")]},
      {id:"rules",heading:tx("Phân loại lỗi thành điều kiện ra quyết định","Turn failure severity into decisions"),body:[
        tx("Một cột lỗi chung không đủ để người dùng biết liệu có thể tiếp tục hay không. Hãy phân biệt lỗi chặn, cảnh báo cần xác nhận và dữ liệu hợp lệ. Mức độ phải được chốt với người sở hữu nghiệp vụ, không tự suy đoán theo giao diện.","A single error column does not tell users whether work may proceed. Distinguish blocking errors, warnings requiring acknowledgement and valid data. Agree severity with the business owner rather than inferring it from the UI."),
        tx("Ví dụ giả lập: hai dòng cùng khóa nghiệp vụ bị trùng là lỗi chặn; một khoản phụ cấp chưa có thông tin đối soát có thể phải xác minh theo quy tắc đã duyệt. Chỉ cho khóa kỳ khi điều kiện được đáp ứng và người có quyền xác nhận.","Synthetic example: duplicate rows with the same business key are a blocking error; an allowance pending reconciliation may require verification under an approved rule. Lock only when conditions are met and an authorized person approves.")
      ]},
      {id:"workflow",heading:tx("Thiết kế luồng xử lý và truy vết","Design the workflow and audit trail"),body:[
        tx("Luồng đề xuất: tiếp nhận dữ liệu → chuẩn hóa → kiểm tra và đối soát → xử lý sai lệch → phê duyệt → tính và khóa kỳ. Khi phát hiện lỗi, hệ thống cần chỉ ra bản ghi, quy tắc vi phạm và hành động khắc phục thay vì chỉ báo nhập thất bại.","Proposed flow: collect inputs → normalize → validate and reconcile → resolve discrepancies → approve → calculate and lock. When validation fails, show the record, violated rule and corrective action rather than a generic import failure."),
        tx("Sau khóa, không sửa trực tiếp dữ liệu lịch sử. Nghiệp vụ điều chỉnh cần có lý do, quyền thực hiện và lịch sử phiên bản. Quy tắc làm tròn cũng phải được chốt trước khi xây dựng công thức.","After locking, do not directly edit historical input. An adjustment needs a reason, authorization and version history. Agree rounding rules before formula implementation.")
      ]},
      {id:"acceptance",heading:tx("Chuyển quy tắc thành kịch bản UAT","Translate rules into UAT scenarios"),body:[
        tx("Given tập dữ liệu có hai dòng cùng khóa nghiệp vụ, When người dùng import, Then hệ thống chỉ ra dòng lỗi và không tạo bản ghi trùng. Given kỳ còn lỗi chặn, When yêu cầu khóa, Then hệ thống từ chối và nêu lý do.","Given a dataset contains two rows with the same business key, when importing, then report the invalid rows and prevent duplication. Given unresolved blocking errors, when locking is requested, then refuse and explain why."),
        tx("Kết luận: kiểm soát đầu vào là một năng lực nghiệp vụ độc lập, không chỉ là bước kỹ thuật trước tính toán. Một quy tắc tốt phải có nguồn dữ liệu, điều kiện, hành động và tiêu chí kiểm tra.","Conclusion: input validation is a business capability, not merely a technical step before calculation. A useful rule specifies its data source, condition, action and validation criterion.")
      ]}
    ],
  },
  {
    slug:"brd-to-uat-traceability",status:"published", publishedOn:"2026-12-19",
    category:tx("Business Analysis","Business analysis"),
    title:tx("Từ BRD đến UAT: giữ nhất quán yêu cầu xuyên suốt triển khai","From BRD to UAT: maintaining requirements traceability"),
    description:tx("Một cách tổ chức mã định danh, business rules và Acceptance Criteria để yêu cầu không thất lạc khi chuyển giao.","An approach to IDs, business rules and acceptance criteria that keeps requirements traceable through delivery."),
    tags:["BRD","Requirements","UAT"],relatedCase:"bank-payment-integration",
    sections:[
      {id:"why",heading:tx("Yêu cầu không kết thúc ở tài liệu BRD","Requirements do not end at the BRD"),body:[
        tx("BRD mô tả vấn đề, mục tiêu và nhu cầu nghiệp vụ. Khi đội phát triển phân rã thành User Story, các điều kiện ngoại lệ hoặc lý do ban đầu dễ bị bỏ sót. Việc truy vết giúp trả lời: yêu cầu này phục vụ mục tiêu nào, đã được triển khai ở đâu, kiểm tra bằng cách nào?","A BRD describes problems, goals and business needs. When delivery teams break these down into user stories, exceptions or original intent may be lost. Traceability answers: which goal does this requirement support, where is it implemented and how is it verified?")
      ]},
      {id:"ids",heading:tx("Dùng mã ổn định thay vì sao chép nội dung","Use stable IDs rather than duplicating text"),body:[
        tx("Mỗi yêu cầu nghiệp vụ có mã như REQ-01; quy tắc BR-01; User Story US-01; tiêu chí AC-01 và kịch bản UAT-01. Mã không cần phức tạp nhưng phải ổn định, có nguồn sở hữu và phiên bản. Một quy tắc có thể liên kết nhiều story và test; không bắt buộc quan hệ một-một.","Give requirements IDs such as REQ-01, rules BR-01, stories US-01, acceptance criteria AC-01 and UAT scenarios UAT-01. IDs should be stable, with an owner and version. A rule may link to multiple stories and tests; one-to-one mapping is not required."),
        tx("Duy trì bảng liên kết: mục tiêu → yêu cầu → quy tắc → story → AC → test → trạng thái. Tài liệu từng lớp chỉ chứa thông tin phù hợp với đối tượng đọc, tránh lặp lại toàn bộ BRD.","Maintain a map: goal → requirement → rule → story → AC → test → status. Each artifact contains what its audience needs, rather than copying the entire BRD.")
      ]},
      {id:"example",heading:tx("Ví dụ minh họa: xử lý callback giao dịch","Illustrative example: transaction callback handling"),body:[
        tx("Trong tình huống thanh toán giả lập, REQ-01 là không ghi nhận giao dịch hai lần. BR-01 yêu cầu xử lý callback trùng mà không ghi nhận lại khoản thanh toán. US-01 mô tả nhu cầu kế toán kiểm soát giao dịch. AC-01 kiểm tra callback lặp; UAT-01 dùng dữ liệu giao dịch giả lập và kỳ vọng chỉ có một giao dịch được ghi nhận.","In a simulated payment scenario, REQ-01 prevents duplicate recording. BR-01 requires duplicate callbacks to be processed without a second posting. US-01 expresses accounting's need to control transactions. AC-01 checks repeated callbacks; UAT-01 uses synthetic transaction data and expects a single posting."),
        tx("Nếu quy tắc thay đổi, BA truy từ BR-01 đến AC và UAT liên quan thay vì tìm thủ công qua từng tài liệu. Tình huống này chỉ minh họa khả năng truy vết, không phải đặc tả ngân hàng thật.","If the rule changes, trace BR-01 to its acceptance criteria and tests instead of searching every document manually. This illustrates traceability, not a real bank specification.")
      ]},
      {id:"change",heading:tx("Quản lý thay đổi có kiểm soát","Control changes deliberately"),body:[
        tx("Khi nhận yêu cầu mới, ghi rõ khác biệt so với baseline, tác động lên phạm vi, dữ liệu, quyền và test. Chủ sở hữu nghiệp vụ xác nhận trước khi thay đổi chuyển sang triển khai. Liên kết CRD với yêu cầu và test bị tác động; không đánh dấu Done chỉ vì đã sửa tài liệu.","When a change arrives, record the difference from baseline and impact on scope, data, permissions and tests. Obtain business-owner confirmation before implementation. Link the change request to impacted requirements and tests; a documentation edit alone does not mean Done.")
      ],checklist:[tx("Yêu cầu còn thiếu AC hoặc UAT không?","Any requirement without acceptance criteria or UAT?"),tx("Quy tắc nào đã thay đổi nhưng test chưa cập nhật?","Any changed rule with stale tests?"),tx("Ai xác nhận ngoại lệ, phạm vi và kết quả nghiệm thu?","Who approves exceptions, scope and acceptance results?")]},
      {id:"conclusion",heading:tx("Nghiệm thu là xác nhận giá trị nghiệp vụ","Acceptance confirms business value"),body:[
        tx("Bộ UAT cần phản ánh trường hợp đúng, ngoại lệ và quyền truy cập. Ghi kết quả thực tế, lỗi phát sinh và quyết định của người nghiệm thu. Mục tiêu không phải một ma trận dài, mà là biết mỗi yêu cầu quan trọng đã được kiểm tra và giải quyết như thế nào.","A UAT suite should cover happy paths, exceptions and access rights. Record observed results, defects and acceptance decisions. The goal is not a long spreadsheet but knowing how every important requirement was tested and resolved.")
      ]}
    ],
  },
  {
    slug:"ai-assisted-business-analysis",status:"published", publishedOn:"2026-12-19",
    category:tx("AI & công nghệ","AI & technology"),
    title:tx("Ứng dụng AI trong Business Analysis: từ bản nháp đến bằng chứng","AI-assisted business analysis: from drafts to evidence"),
    description:tx("Quy trình dùng AI hỗ trợ khảo sát, đặc tả và kiểm tra yêu cầu nhưng vẫn giữ quyền quyết định của BA và stakeholder.","A workflow for using AI to support discovery, specification and review while keeping decisions with the analyst and stakeholders."),
    tags:["AI","Business Analysis","Product Thinking"],relatedCase:"career-matching",
    sections:[
      {id:"role",heading:tx("AI hỗ trợ tư duy, không thay thế người chịu trách nhiệm","AI supports reasoning, not accountability"),body:[
        tx("AI có thể sắp xếp ghi chú, gợi ý câu hỏi còn thiếu, tạo bản nháp User Story hoặc đề xuất kịch bản biên. Tuy nhiên, AI không tự biết chính sách, ràng buộc và quyết định thực tế của doanh nghiệp. BA cần phân biệt nội dung được cung cấp, suy luận và điểm chưa xác minh.","AI can organize notes, suggest missing questions, draft user stories and propose edge cases. It cannot independently know an organization's actual policies, constraints and decisions. An analyst must distinguish supplied facts, inferences and unresolved questions.")
      ]},
      {id:"inputs",heading:tx("Chuẩn hóa dữ liệu đầu vào và giới hạn","Structure inputs and boundaries"),body:[
        tx("Chỉ đưa thông tin đã được phép sử dụng vào công cụ. Loại bỏ dữ liệu định danh, thông tin khách hàng và chi tiết mật không cần thiết. Cung cấp mục tiêu, thuật ngữ đã thống nhất, phạm vi, ràng buộc và các nguồn bằng chứng có thể kiểm tra.","Only provide information authorized for the tool. Remove unnecessary personal, customer and confidential details. Provide goals, agreed vocabulary, scope, constraints and verifiable evidence sources."),
        tx("Yêu cầu AI ghi riêng các câu hỏi chưa được giải đáp. Không biến giả định thành business rule đã duyệt.","Ask AI to list unresolved questions separately. Do not turn assumptions into approved business rules.")
      ]},
      {id:"workflow",heading:tx("Quy trình BA tích hợp AI","AI-assisted BA workflow"),body:[
        tx("Bước 1: tổng hợp yêu cầu từ nguồn được duyệt. Bước 2: yêu cầu AI phân nhóm nhu cầu, quy tắc và ngoại lệ. Bước 3: BA kiểm tra với tài liệu gốc và stakeholder. Bước 4: tạo bản nháp story, AC và mô hình. Bước 5: review, phê duyệt và lưu phiên bản.","Step 1: consolidate approved source requirements. Step 2: ask AI to group needs, rules and exceptions. Step 3: validate against source records and stakeholders. Step 4: draft stories, acceptance criteria and models. Step 5: review, approve and version the result.")
      ],checklist:[tx("Mỗi claim quan trọng có nguồn hoặc nhãn giả định.","Every material claim has a source or assumption label."),tx("Các ngoại lệ được kiểm tra với quy tắc đã thống nhất.","Exceptions are checked against agreed rules."),tx("Bản nháp không được xuất bản hoặc ghi đè tài liệu gốc tự động.","Drafts are not automatically published or used to overwrite source documents.")]},
      {id:"example",heading:tx("Ví dụ: AI đối chiếu CV với JD","Example: AI-assisted CV–JD matching"),body:[
        tx("Một sản phẩm tìm việc giả lập nhận JD yêu cầu SQL nhưng CV không có thông tin SQL. Kết quả đúng là đánh dấu thiếu bằng chứng và đề nghị người dùng xác nhận nếu có kinh nghiệm thật. Không tự thêm SQL vào CV để tăng mức phù hợp.","In a simulated job-search product, a job description requires SQL but the CV has no SQL evidence. The correct output flags missing evidence and invites clarification if the experience is genuine. It does not insert SQL to improve the match."),
        tx("Bước cuối cùng là người dùng xem, sửa và xác nhận đề xuất; không tự ghi đè CV hay tự gửi ứng tuyển. Đây là ví dụ thiết kế minh họa, chưa phải kết quả đo lường thực tế.","The final step is for the user to review, edit and approve the suggestion; never automatically overwrite a CV or submit an application. This is an illustrative design, not a measured result.")
      ]},
      {id:"review",heading:tx("Đánh giá chất lượng thay vì chỉ tốc độ","Assess quality, not just speed"),body:[
        tx("Một đầu ra hữu ích cần đúng nguồn, nhất quán thuật ngữ, hợp lý về quy tắc, đủ ngoại lệ và có thể kiểm thử. Khi không đủ thông tin, kết quả phải nêu điểm chưa chắc chắn. Có thể đo thời gian soạn và sửa, số lỗi phát hiện khi review và tỷ lệ yêu cầu có tiêu chí nghiệm thu, sau khi thiết lập baseline thật.","A useful output is grounded, uses consistent terms, respects rules, covers exceptions and is testable. When information is insufficient, surface uncertainty. Drafting/review time, review defects and acceptance-criteria coverage can be measured once a real baseline exists."),
        tx("Giá trị không nằm ở việc tạo nhiều tài liệu hơn, mà ở giảm thời gian làm việc lặp lại để BA tập trung vào câu hỏi, quyết định và kiểm chứng.","The value is not producing more documents. It is reducing repetitive work so analysts can focus on questions, decisions and verification.")
      ]}
    ],
  },
];

const canReviewDrafts = () => process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
export function getPublishedArticles() {
  return articles.filter(a=>a.status==="published" && Boolean(a.publishedOn));
}
export function getVisibleArticles(locale:Locale) {
  const visible=canReviewDrafts()?articles:getPublishedArticles();
  return visible.map(a=>{
    const sections=a.sections.map(s=>({id:s.id,heading:s.heading[locale],body:s.body.map(t=>t[locale]),checklist:s.checklist?.map(t=>t[locale])}));
    const text=sections.flatMap(s=>[s.heading,...s.body,...(s.checklist??[])]).join(" ");
    return {...a,title:a.title[locale],category:a.category[locale],description:a.description[locale],sections,readingMinutes:Math.max(1,Math.ceil(text.trim().split(/\s+/).length/200))};
  });
}
export function getVisibleArticle(locale:Locale,slug:string) {
  return getVisibleArticles(locale).find(a=>a.slug===slug);
}
