import type { Locale } from "@/types/content";

type Text = [string, string];
type Rule = { id: string; condition: Text; decision: Text; requirement: Text };
type Scenario = { id: string; rule: string; given: Text; when: Text; then: Text };
type Artifact = {
  sampleTitle: Text;
  sampleDescription: Text;
  headings: [Text, Text, Text];
  rows: [Text, Text, Text][];
  rules: Rule[];
  scenarios: Scenario[];
};
const artifacts: Record<string, Artifact> = {
  "payroll-validation": {
    sampleTitle: ["Bảng quyết định kiểm tra đầu vào", "Input-validation decision table"],
    sampleDescription: ["Mẫu dữ liệu giả lập: minh họa mức độ lỗi và hành động trước khi khóa kỳ. Không chứa dữ liệu lương thật.", "Synthetic example illustrating error severity and actions before period locking. No real payroll data."],
    headings: [["Tình huống", "Condition"], ["Kết quả kiểm tra", "Validation result"], ["Hành động hệ thống", "System action"]],
    rows: [
      [["Mã NV E001 xuất hiện hai lần trong cùng tập dữ liệu ngày công", "Employee E001 appears twice in the same attendance dataset"], ["Lỗi nghiêm trọng · BR-01", "Critical · BR-01"], ["Báo dòng trùng; không ghi đè hoặc nhân đôi; chặn khóa kỳ.", "Report duplicate rows; do not overwrite or duplicate; block locking."]],
      [["Tổng ngày công chưa khớp nguồn đối soát", "Working-day total does not match reconciliation source"], ["Lỗi nghiêm trọng · BR-02", "Critical · BR-02"], ["Yêu cầu xử lý sai lệch và kiểm tra lại trước duyệt.", "Require correction and revalidation before approval."]],
      [["Dữ liệu đã hợp lệ và người có quyền xác nhận", "Inputs valid and authorized user approves"], ["Hợp lệ · BR-02", "Valid · BR-02"], ["Cho phép tính và khóa kỳ sau xác nhận.", "Allow calculation and locking after approval."]],
      [["Yêu cầu sửa khi kỳ đã khóa", "Edit requested after period lock"], ["Không được sửa trực tiếp · BR-03", "Direct edit denied · BR-03"], ["Tạo điều chỉnh có lý do, giữ lịch sử kỳ đã khóa.", "Create reasoned adjustment; preserve locked history."]],
    ],
    rules: [
      {id:"BR-01",condition:["Dữ liệu bị trùng mã NV trong phạm vi khóa nghiệp vụ đã xác định.","Duplicate employee ID within the defined business key scope."],decision:["Báo lỗi theo dòng, không nhân bản dữ liệu, chặn khóa kỳ.","Report row error, prevent duplicate record and block locking."],requirement:["Import kèm báo cáo lỗi","Import with row error reporting"]},
      {id:"BR-02",condition:["Có lỗi nghiêm trọng hoặc chưa được người có quyền phê duyệt.","Critical errors remain or authorized approval is missing."],decision:["Không khóa kỳ; đối soát và kiểm tra lại.","Block locking; reconcile and revalidate."],requirement:["Đối soát, phân quyền duyệt và khóa kỳ","Reconciliation, role-based approval and locking"]},
      {id:"BR-03",condition:["Kỳ lương đã khóa.","Payroll period is locked."],decision:["Không sửa trực tiếp; tạo điều chỉnh có lý do và lưu phiên bản.","No direct edits; create a reasoned adjustment and preserve versions."],requirement:["Lưu phiên bản dữ liệu đầu vào","Version payroll inputs"]},
      {id:"BR-04",condition:["Chưa thống nhất quy tắc làm tròn.","Rounding rules have not been agreed."],decision:["Giữ giá trị trung gian chính xác; không tự áp dụng quy tắc làm tròn.","Preserve precise intermediate values; do not apply an unapproved rounding rule."],requirement:["Đối soát các khoản lương","Reconcile pay items"]},
    ],
    scenarios:[
      {id:"AC-01",rule:"BR-01",given:["Hai dòng E001 trùng khóa nghiệp vụ được nhập.","Two E001 rows share the same business key."],when:["Người dùng nhập tập dữ liệu.","The user imports the dataset."],then:["Hệ thống chỉ ra dòng lỗi, không tạo bản ghi trùng.","The system identifies the invalid row and creates no duplicate."]},
      {id:"AC-02",rule:"BR-02",given:["Kỳ còn lỗi đối soát nghiêm trọng.","The period has unresolved critical reconciliation errors."],when:["Người có quyền yêu cầu khóa kỳ.","An authorized user requests locking."],then:["Hệ thống từ chối và hiển thị danh sách lỗi cần xử lý.","The system refuses and lists errors to resolve."]},
      {id:"AC-03",rule:"BR-03",given:["Kỳ lương đã khóa.","The payroll period is locked."],when:["Người dùng yêu cầu thay đổi đầu vào.","The user requests an input change."],then:["Từ chối chỉnh trực tiếp; hướng dẫn tạo điều chỉnh có lý do.","Direct editing is denied; guide a reasoned adjustment."]},
      {id:"AC-04",rule:"BR-04",given:["Chưa có quy tắc làm tròn giá trị trung gian.","No intermediate rounding rule is defined."],when:["Hệ thống tính toán thử.","The system performs a calculation preview."],then:["Giữ độ chính xác trung gian, không làm tròn ngoài quy tắc.","Preserve intermediate precision without unapproved rounding."]},
    ],
  },
  "bank-payment-integration": {
    sampleTitle:["Mô hình chuyển trạng thái giao dịch","Transaction state transition model"],
    sampleDescription:["Trạng thái nghiệp vụ minh họa, độc lập với mã HTTP. Không phải đặc tả API của ngân hàng thật.","Illustrative business statuses distinct from HTTP codes; not a real bank API specification."],
    headings:[["Trạng thái hiện tại","Current state"],["Sự kiện","Event"],["Trạng thái tiếp theo / xử lý","Next state / action"]],
    rows:[
      [["PENDING","PENDING"],["Timeout / chưa nhận phản hồi","Timeout / no response"],["PENDING · BR-01: truy vấn trạng thái, dùng cùng mã tham chiếu.","PENDING · BR-01: query status; reuse reference."]],
      [["PENDING","PENDING"],["Xác nhận thành công hợp lệ","Valid success confirmation"],["SUCCESS · BR-02: ghi nhận một lần.","SUCCESS · BR-02: post once."]],
      [["PENDING","PENDING"],["Xác nhận thất bại cuối hợp lệ","Valid final failure confirmation"],["FAILED · BR-02: ghi lý do; xử lý theo quy trình.","FAILED · BR-02: record reason; route for handling."]],
      [["SUCCESS / FAILED","SUCCESS / FAILED"],["Callback lặp hoặc mâu thuẫn","Duplicate or conflicting callback"],["Giữ trạng thái cuối · BR-03: bỏ lặp; chuyển mâu thuẫn sang đối soát.","Keep final state · BR-03: deduplicate; reconcile conflicts."]],
    ],
    rules:[
      {id:"BR-01",condition:["Timeout hoặc chưa biết kết quả giao dịch.","Timeout or unknown transaction result."],decision:["Giữ PENDING; truy vấn, chỉ retry với cùng mã tham chiếu và idempotency key.","Keep PENDING; query status and retry only with the same reference and idempotency key."],requirement:["Mã tham chiếu duy nhất, audit log","Unique reference and audit log"]},
      {id:"BR-02",condition:["Nhận xác nhận cuối đã xác thực.","A verified final confirmation is received."],decision:["Chỉ khi dữ liệu xác nhận phù hợp giao dịch mới cập nhật SUCCESS hoặc FAILED.","Update SUCCESS or FAILED only when confirmation matches the transaction."],requirement:["Mô hình trạng thái và xác thực callback","State model and callback verification"]},
      {id:"BR-03",condition:["Callback trùng hoặc mâu thuẫn với trạng thái cuối.","Callback duplicates or conflicts with final state."],decision:["Không ghi thanh toán lần hai; ghi audit, chuyển mâu thuẫn sang đối soát.","Do not post twice; audit and route conflicts for reconciliation."],requirement:["Chống xử lý lặp, màn hình đối soát","Event deduplication and reconciliation view"]},
    ],
    scenarios:[
      {id:"AC-01",rule:"BR-01",given:["Lệnh TX-001 đã gửi và xảy ra timeout.","Instruction TX-001 was sent and timed out."],when:["Hệ thống kiểm tra hoặc retry.","The system checks or retries."],then:["Giữ PENDING cho đến xác nhận cuối; tái sử dụng TX-001 và key.","Keep PENDING until final confirmation; reuse TX-001 and its key."]},
      {id:"AC-02",rule:"BR-02",given:["Giao dịch PENDING, callback không xác thực được.","A transaction is PENDING and callback verification fails."],when:["Hệ thống nhận callback.","The system receives the callback."],then:["Không cập nhật trạng thái cuối; ghi nhận sự kiện lỗi.","Do not finalize status; log the invalid event."]},
      {id:"AC-03",rule:"BR-03",given:["TX-001 đã ghi nhận SUCCESS.","TX-001 was already recorded as SUCCESS."],when:["Callback thành công hợp lệ được gửi lại.","The same valid success callback is received again."],then:["Không ghi nhận lần hai; giữ một giao dịch và log sự kiện lặp.","Do not post again; retain one transaction and log the repeated event."]},
    ],
  },
  "career-matching": {
    sampleTitle:["Ma trận đối chiếu bằng chứng CV–JD","CV–JD evidence matching matrix"],
    sampleDescription:["CV và JD giả lập; nội dung bên dưới không mô tả một người ứng tuyển thật và không tạo điểm tuyển dụng tự động.","Synthetic CV and JD; these rows describe no real candidate and do not provide automated hiring scores."],
    headings:[["Yêu cầu JD","JD requirement"],["Bằng chứng trong CV giả lập","Synthetic CV evidence"],["Kết quả / đề xuất","Result / suggestion"]],
    rows:[
      [["BRD · Bắt buộc","BRD · Required"],["“Viết BRD cho hệ thống quản lý kho”","“Wrote BRD for an inventory system”"],["Có bằng chứng · giữ mô tả, đề nghị làm rõ phạm vi thực tế.","Evidence found · retain statement; invite clarification of actual scope."]],
      [["SQL · Bắt buộc","SQL · Required"],["Không có thông tin SQL","No SQL evidence"],["Thiếu bằng chứng · đề nghị học hoặc xác nhận nếu có kinh nghiệm thật.","Evidence gap · suggest learning or clarification of genuine experience."]],
      [["BPMN · Ưu tiên","BPMN · Preferred"],["“Vẽ quy trình nghiệp vụ” nhưng không nêu ký pháp","“Mapped business processes” but no notation stated"],["Chưa đủ bằng chứng · hỏi người dùng có thực sự dùng BPMN không.","Uncertain · ask whether BPMN was actually used."]],
    ],
    rules:[
      {id:"BR-01",condition:["JD yêu cầu kỹ năng mà CV thiếu hoặc không rõ bằng chứng.","JD requires a skill absent or unclear in CV evidence."],decision:["Phân loại thiếu/chưa rõ, không tự tạo kinh nghiệm hoặc chứng chỉ.","Flag missing/unclear; never invent experience or credentials."],requirement:["Tách bắt buộc/ưu tiên, hiển thị bằng chứng và khoảng trống","Separate required/preferred and show evidence gaps"]},
      {id:"BR-02",condition:["AI đề xuất nội dung chỉnh sửa CV.","AI proposes CV edits."],decision:["Hiển thị đề xuất riêng; chỉ ghi phiên bản mới sau xác nhận, không tự gửi ứng tuyển.","Show suggestions separately; save a new version only with approval; never submit automatically."],requirement:["Xác nhận trước khi áp dụng gợi ý","Confirm before applying suggestions"]},
      {id:"BR-03",condition:["Người dùng yêu cầu xóa CV/JD hoặc không có quyền truy cập.","User requests CV/JD deletion or lacks access rights."],decision:["Thực thi quyền riêng tư, không cho truy cập tài liệu người khác; xử lý xóa theo yêu cầu.","Enforce privacy, deny access to others' documents and handle requested deletion."],requirement:["Lưu CV/JD với quyền truy cập riêng","Private CV/JD storage"]},
    ],
    scenarios:[
      {id:"AC-01",rule:"BR-01",given:["JD yêu cầu SQL, CV không có bằng chứng SQL.","JD requires SQL but CV has no SQL evidence."],when:["Người dùng chạy phân tích.","The user runs analysis."],then:["Đánh dấu thiếu bằng chứng; không thêm SQL vào lịch sử kinh nghiệm.","Flag evidence gap; do not add SQL to experience history."]},
      {id:"AC-02",rule:"BR-02",given:["AI đưa ra đề xuất, người dùng chưa xác nhận.","AI has proposed edits and user has not approved."],when:["Người dùng rời màn hình hoặc xem đề xuất.","The user leaves the screen or views suggestions."],then:["CV gốc không thay đổi, không tự gửi ứng tuyển.","Original CV remains unchanged; no automatic application."]},
      {id:"AC-03",rule:"BR-03",given:["Người dùng A không sở hữu tài liệu của B.","User A does not own user B's document."],when:["A yêu cầu xem tài liệu của B.","A requests B's document."],then:["Từ chối truy cập; không trả về nội dung tài liệu.","Deny access; return no document content."]},
    ],
  },
};
export function getCaseArtifact(slug: string, locale: Locale) {
  const a = artifacts[slug];
  if (!a) return null;
  const text = (v: Text) => v[locale === "vi" ? 0 : 1];
  return {
    sampleTitle: text(a.sampleTitle), sampleDescription: text(a.sampleDescription),
    headings: a.headings.map(text), rows: a.rows.map(row => row.map(text)),
    rules: a.rules.map(r => ({ id:r.id, condition:text(r.condition), decision:text(r.decision), requirement:text(r.requirement) })),
    scenarios:a.scenarios.map(s => ({ id:s.id, rule:s.rule, given:text(s.given), when:text(s.when), then:text(s.then) })),
  };
}
