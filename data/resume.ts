import type { Locale } from "@/types/content";

type Copy = { vi: string; en: string };
const t = (vi: string, en: string): Copy => ({vi, en});
type Job = { company: string; role: string; period: Copy; contributions: Copy[]; tags: string[]; projects: string[] };

// Facts summarized from the approved public CV; no new employer or outcome claims.
export const workHistory: Job[] = [
  { company:"LLA Technology", role:"Business Analyst", period:t("05/2026 – Hiện tại (theo CV)", "05/2026 – Present (per CV)"),
    contributions:[
      t("Khảo sát, phân tích yêu cầu cho 5 phân hệ ERP; xây dựng BRD, SRS và User Manual.", "Elicited and analyzed requirements across five ERP modules; produced BRD, SRS and user manuals."),
      t("Phân tích luồng dữ liệu HRM – Payroll – Dự án, đặc tả quy trình và yêu cầu thay đổi (CRD).", "Analyzed HRM–payroll–project data flows, specified processes and change requests (CRDs)."),
      t("Hỗ trợ UAT hai phân hệ LMS, cập nhật tài liệu; xây dựng quy trình BA tích hợp AI.", "Supported UAT for two LMS modules, updated documentation and developed an AI-assisted BA workflow.")
    ], tags:["ERP","HRM","Payroll","LMS"], projects:["erp-lexora","enterprise-lms"] },
  { company:"BMSTECH", role:"Business Analyst", period:t("05/2025 – 04/2026","05/2025 – 04/2026"),
    contributions:[
      t("Khảo sát và thiết kế giải pháp quản lý trường đại học và tài sản bệnh viện.", "Elicited requirements and designed university-management and hospital-asset solutions."),
      t("Xây dựng SRS, ERD, Test Case, UI Prototype; quản lý backlog và phối hợp phát triển.", "Produced SRS, ERDs, test cases and UI prototypes; managed backlog and collaborated with developers."),
      t("Chuyển đổi dữ liệu bằng Pentaho và Excel; tham gia demo, đào tạo và Go-live.", "Migrated data with Pentaho and Excel; contributed to demos, training and go-live.")
    ], tags:["Education","Asset Management","Data Migration"], projects:["university-management","hospital-asset-management"] },
  { company:"BLUEOC", role:"Automation Tester", period:t("01/2025 – 04/2025","01/2025 – 04/2025"),
    contributions:[
      t("Xây dựng Test Plan, Test Case, Test Scenario và phối hợp kiểm thử với manual tester.", "Created test plans, test cases and scenarios; collaborated with manual testers."),
      t("Phát triển automation test bằng JavaScript/TypeScript, Cypress, Playwright và Reflect.", "Developed automated tests using JavaScript/TypeScript, Cypress, Playwright and Reflect.")
    ],tags:["Automation Testing","Cypress","Playwright"],projects:[] },
  { company:"GREENWICH", role:"Business Analyst", period:t("01/2024 – 12/2024","01/2024 – 12/2024"),
    contributions:[
      t("Khảo sát nghiệp vụ đào tạo và tuyển sinh; xây dựng backlog và phân tích yêu cầu cho 4 phân hệ.", "Elicited training and admissions requirements; built the backlog and analyzed four modules."),
      t("Thiết kế SRS, ERD, User Manual và UI Prototype cho đăng ký tuyển sinh trực tuyến.", "Produced SRS, ERDs, user manuals and UI prototypes for online admissions.")
    ],tags:["Education","SRS","ERD"],projects:[] },
  { company:"ALPHAWAY TECHNOLOGY", role:"Frontend Developer", period:t("11/2021 – 05/2022","11/2021 – 05/2022"),
    contributions:[
      t("Phối hợp BA làm rõ yêu cầu và phát triển giao diện phân hệ quản lý chữ ký ngân hàng bằng Angular, TypeScript, SASS.", "Collaborated with BAs to clarify requirements and built banking signature-management interfaces using Angular, TypeScript and SASS.")
    ],tags:["Angular","TypeScript","Figma"],projects:[] },
];

export const education = { school:"University of Greenwich", field:"Information Technology", period:"2019 – 2024", honors:["First Class Honours","Best Student – Fall 2023"] };

export const competencies = [
  {title:t("Phân tích nghiệp vụ","Business Analysis"),icon:"briefcase", tags:["Requirements Elicitation","Stakeholder Communication","User Stories","Backlog","Change Requests","UAT"]},
  {title:t("Đặc tả & mô hình hóa","Documentation & Modeling"),icon:"document",tags:["BRD","SRS","CRD","ERD","Flow Diagram","UI Prototype","Test Case","User Manual"]},
  {title:t("Kiến thức nghiệp vụ","Domain Knowledge"),icon:"layers",tags:["ERP","HRM","Payroll","CRM","Project Management","Education","Asset Management"]},
  {title:t("Kỹ thuật & AI","Technical & AI"),icon:"chart",tags:["Angular","React","TypeScript","Cypress","Playwright","Pentaho","Excel","Figma","Visily","AI-assisted BA"]},
] as const;

export function getWorkHistory(locale:Locale) {
  return workHistory.map(job=>({...job,period:job.period[locale],contributions:job.contributions.map(c=>c[locale])}));
}
