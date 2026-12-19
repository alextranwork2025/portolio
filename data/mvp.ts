import type { Locale } from "@/types/content";
const examples = [
  {
    "slug": "payroll-validation",
    "vi": {
      "title": "Kiểm soát dữ liệu trước tính lương",
      "domain": "ERP / Payroll",
      "summary": "Thiết kế luồng kiểm tra dữ liệu chấm công, phụ cấp và khấu trừ trước khi khóa bảng lương.",
      "context": "Doanh nghiệp giả lập có nhiều nguồn dữ liệu đầu vào và cần kiểm soát kỳ lương.",
      "problem": "Dữ liệu thiếu hoặc trùng khiến kết quả tính lương có thể sai và khó truy vết.",
      "role": "Phân tích yêu cầu, thiết kế quy tắc và tiêu chí nghiệm thu.",
      "stakeholders": [
        "HR",
        "Kế toán tiền lương",
        "Quản lý",
        "Nhân viên"
      ],
      "asIs": [
        "Nhập dữ liệu từ nhiều nguồn",
        "Kiểm tra thủ công",
        "Tính lương",
        "Điều chỉnh sau khi phát hiện sai lệch"
      ],
      "toBe": [
        "Chuẩn hóa đầu vào",
        "Kiểm tra lỗi và đối soát",
        "Phê duyệt dữ liệu hợp lệ",
        "Tính và khóa kỳ lương"
      ],
      "requirements": [
        "Import kèm báo cáo lỗi theo dòng",
        "Đối soát tổng ngày công và khoản lương",
        "Lưu phiên bản đầu vào",
        "Phân quyền xác nhận và khóa kỳ"
      ],
      "rules": [
        "Không khóa khi tồn tại lỗi nghiêm trọng",
        "Điều chỉnh sau khóa phải tạo bản ghi có lý do",
        "Không làm tròn dữ liệu trung gian nếu chưa có quy tắc"
      ],
      "ac": [
        "Given có mã nhân viên trùng, when import, then báo lỗi và không nhân đôi dữ liệu.",
        "Given kỳ đã khóa, when người dùng sửa, then hệ thống từ chối và hướng dẫn tạo điều chỉnh."
      ],
      "deliverables": [
        "AS-IS / TO-BE",
        "Business Rules",
        "UAT scenarios"
      ],
      "impact": "Kỳ vọng giảm sai lệch, tăng khả năng đối soát và truy vết; chưa đo lường thực tế.",
      "lesson": "Chốt nguồn dữ liệu, quy tắc làm tròn và quyền duyệt trước khi thiết kế công thức."
    },
    "en": {
      "title": "Payroll input validation",
      "domain": "ERP / Payroll",
      "summary": "Design a validation flow for attendance, allowances and deductions before payroll finalization.",
      "context": "A simulated organization receives payroll inputs from multiple sources.",
      "problem": "Missing or duplicate data may create incorrect payroll and weak auditability.",
      "role": "Requirements analysis, rule design and acceptance criteria.",
      "stakeholders": [
        "HR",
        "Payroll accounting",
        "Managers",
        "Employees"
      ],
      "asIs": [
        "Collect inputs from multiple sources",
        "Manual validation",
        "Calculate payroll",
        "Correct discovered discrepancies"
      ],
      "toBe": [
        "Normalize inputs",
        "Validate and reconcile",
        "Approve valid inputs",
        "Calculate and lock period"
      ],
      "requirements": [
        "Import with row-level error report",
        "Reconcile working days and pay items",
        "Version payroll inputs",
        "Role-based approval and locking"
      ],
      "rules": [
        "Block locking on critical errors",
        "Post-lock adjustments require an audit reason",
        "Do not round intermediate values without an agreed rule"
      ],
      "ac": [
        "Given a duplicate employee ID, when importing, then report the error without duplicating records.",
        "Given a locked period, when editing, then reject the edit and guide an adjustment."
      ],
      "deliverables": [
        "AS-IS / TO-BE",
        "Business Rules",
        "UAT scenarios"
      ],
      "impact": "Expected: fewer discrepancies and better traceability; not measured in production.",
      "lesson": "Agree on source data, rounding and approval rights before formula design."
    }
  },
  {
    "slug": "bank-payment-integration",
    "vi": {
      "title": "Tích hợp thanh toán qua API ngân hàng",
      "domain": "Banking / API",
      "summary": "Mô hình hóa giao dịch giữa hệ thống chi trả và ngân hàng, xử lý trạng thái bất đồng bộ.",
      "context": "Bài toán giả lập: hệ thống doanh nghiệp gửi lệnh thanh toán tới ngân hàng qua API.",
      "problem": "Timeout hoặc callback đến muộn có thể khiến giao dịch bị gửi lại hoặc hiển thị sai trạng thái.",
      "role": "Thiết kế contract nghiệp vụ, trạng thái, ngoại lệ và AC.",
      "stakeholders": [
        "Kế toán",
        "Ngân hàng",
        "Vận hành",
        "Đội kỹ thuật"
      ],
      "asIs": [
        "Tạo lệnh",
        "Gửi yêu cầu",
        "Chờ phản hồi",
        "Đối soát thủ công"
      ],
      "toBe": [
        "Tạo mã giao dịch duy nhất",
        "Gửi yêu cầu có idempotency key",
        "Nhận callback hoặc truy vấn trạng thái",
        "Đối soát và ghi kết quả"
      ],
      "requirements": [
        "Mã tham chiếu duy nhất và audit log",
        "Trạng thái pending/success/failed",
        "Xác thực callback và chống xử lý lặp",
        "Màn hình đối soát giao dịch"
      ],
      "rules": [
        "Timeout không đồng nghĩa thất bại",
        "Không tạo lệnh mới chỉ vì chưa có phản hồi",
        "Chỉ cập nhật trạng thái cuối khi có xác nhận hợp lệ"
      ],
      "ac": [
        "Given yêu cầu bị timeout, when hệ thống retry, then dùng cùng mã tham chiếu.",
        "Given callback trùng, when nhận lại, then không ghi nhận thanh toán hai lần."
      ],
      "deliverables": [
        "Sequence flow",
        "State model",
        "API contract outline",
        "Acceptance criteria"
      ],
      "impact": "Kỳ vọng giảm giao dịch trùng và cải thiện đối soát; không kết nối ngân hàng thật.",
      "lesson": "Phân biệt lỗi vận chuyển và trạng thái nghiệp vụ; thiết kế idempotency ngay từ đầu."
    },
    "en": {
      "title": "Bank payment API integration",
      "domain": "Banking / API",
      "summary": "Model payment integration between an enterprise system and a bank, including asynchronous status handling.",
      "context": "Simulated scenario: an enterprise system sends payment instructions to a bank via API.",
      "problem": "Timeouts or delayed callbacks can cause duplicate requests or misleading statuses.",
      "role": "Business contract, state transitions, exceptions and acceptance criteria.",
      "stakeholders": [
        "Accounting",
        "Bank",
        "Operations",
        "Engineering"
      ],
      "asIs": [
        "Create instruction",
        "Send request",
        "Wait for response",
        "Reconcile manually"
      ],
      "toBe": [
        "Create unique transaction reference",
        "Send request with an idempotency key",
        "Receive callback or query status",
        "Reconcile and record outcome"
      ],
      "requirements": [
        "Unique reference and audit log",
        "Pending/success/failed status model",
        "Verify callbacks and deduplicate events",
        "Transaction reconciliation view"
      ],
      "rules": [
        "Timeout does not mean failure",
        "Do not create a new instruction solely because a response is missing",
        "Only finalize status using valid confirmation"
      ],
      "ac": [
        "Given a timeout, when retrying, then reuse the same reference.",
        "Given a duplicate callback, when received again, then do not record a second payment."
      ],
      "deliverables": [
        "Sequence flow",
        "State model",
        "API contract outline",
        "Acceptance criteria"
      ],
      "impact": "Expected: fewer duplicate transactions and stronger reconciliation; no live bank integration.",
      "lesson": "Distinguish transport errors from business status; design idempotency upfront."
    }
  },
  {
    "slug": "career-matching",
    "vi": {
      "title": "AI hỗ trợ đối chiếu CV và JD",
      "domain": "AI / Product",
      "summary": "Xác định MVP hỗ trợ người tìm việc so sánh yêu cầu JD với bằng chứng trong CV.",
      "context": "Bài toán sản phẩm cá nhân mô phỏng quy trình tìm việc, không phải hệ thống tuyển dụng.",
      "problem": "Người dùng khó xác định yêu cầu còn thiếu và có thể nhận gợi ý AI thiếu căn cứ.",
      "role": "Định nghĩa MVP, user story, luồng và nguyên tắc kiểm soát kết quả AI.",
      "stakeholders": [
        "Người tìm việc",
        "Product Owner",
        "Đội kỹ thuật"
      ],
      "asIs": [
        "Đọc JD",
        "So sánh CV thủ công",
        "Chỉnh CV",
        "Theo dõi ứng tuyển riêng"
      ],
      "toBe": [
        "Nhập CV và JD",
        "Trích xuất yêu cầu",
        "Đối chiếu bằng chứng",
        "Xem đề xuất và xác nhận chỉnh sửa"
      ],
      "requirements": [
        "Lưu CV/JD có quyền truy cập riêng",
        "Tách yêu cầu bắt buộc và ưu tiên",
        "Hiển thị bằng chứng và khoảng trống",
        "Người dùng xác nhận trước khi áp dụng gợi ý"
      ],
      "rules": [
        "Không tự tạo kinh nghiệm hoặc chứng chỉ",
        "Không tự gửi hồ sơ ứng tuyển",
        "Xóa dữ liệu theo yêu cầu người dùng"
      ],
      "ac": [
        "Given JD có kỹ năng không có trong CV, when phân tích, then đánh dấu thiếu và không bịa kinh nghiệm.",
        "Given đề xuất chỉnh sửa, when người dùng chưa xác nhận, then không ghi đè bản CV."
      ],
      "deliverables": [
        "MVP scope",
        "User stories",
        "Data flow",
        "AI quality checklist"
      ],
      "impact": "Kỳ vọng giúp người dùng ra quyết định chỉnh CV có căn cứ; chưa đo lường.",
      "lesson": "AI phải minh bạch về bằng chứng và để người dùng kiểm soát thay đổi."
    },
    "en": {
      "title": "AI-assisted CV–JD matching",
      "domain": "AI / Product",
      "summary": "Define an MVP helping job seekers compare job requirements with evidence in their CV.",
      "context": "A simulated personal job-search product, not a recruitment platform.",
      "problem": "Users struggle to identify gaps and may receive unsupported AI suggestions.",
      "role": "MVP definition, user stories, workflow and AI output controls.",
      "stakeholders": [
        "Job seekers",
        "Product owner",
        "Engineering"
      ],
      "asIs": [
        "Read job description",
        "Manually compare CV",
        "Edit CV",
        "Track applications separately"
      ],
      "toBe": [
        "Enter CV and JD",
        "Extract requirements",
        "Match evidence",
        "Review and approve suggestions"
      ],
      "requirements": [
        "Private CV/JD storage",
        "Separate mandatory and preferred requirements",
        "Show evidence and gaps",
        "Confirm before applying suggestions"
      ],
      "rules": [
        "Never invent experience or credentials",
        "Never submit an application automatically",
        "Delete data when requested"
      ],
      "ac": [
        "Given a JD skill absent from CV, when analyzed, then flag the gap without inventing experience.",
        "Given an edit suggestion, when not approved, then do not overwrite the CV."
      ],
      "deliverables": [
        "MVP scope",
        "User stories",
        "Data flow",
        "AI quality checklist"
      ],
      "impact": "Expected: more evidence-based CV decisions; no measured outcome yet.",
      "lesson": "AI should surface evidence and keep the user in control of edits."
    }
  }
];
export function getExamples(locale: Locale) { return examples.map(({slug,vi,en}) => ({slug,...(locale==="vi"?vi:en)})); }
export const exampleSlugs = examples.map(x => x.slug);
export const label = (locale: Locale, vi: string, en: string) => locale==="vi"?vi:en;
