import type { Locale } from "@/types/content";

type Localized = { vi: string; en: string };
type ProjectExperience = {
  slug: string;
  name: string;
  domain: string;
  icon: "layers" | "document" | "briefcase" | "chart";
  scale: string;
  summary: Localized;
  scope: Localized;
  status: Localized;
  contributions: Localized[];
  deliverables: string[];
};

const projects: ProjectExperience[] = [
  {
    slug: "erp-lexora", name: "ERP / Lexora", domain: "ERP · HRM · Payroll", icon: "layers", scale: "100+",
    summary: { vi: "Phân tích 5 phân hệ ERP, từ khảo sát yêu cầu đến đặc tả, thiết kế luồng dữ liệu và UAT.", en: "Analyzed five ERP modules, from requirements elicitation to specifications, data flows and UAT." },
    scope: { vi: "Nhân sự, Tiền lương, Khách hàng, Dự án và Danh mục dùng chung.", en: "HRM, Payroll, CRM, Projects and shared catalogs." },
    status: { vi: "Đang ở giai đoạn UAT và chuẩn bị Go-live (theo CV).", en: "In UAT and preparing for Go-live (per CV)." },
    contributions: [
      { vi: "Khảo sát và phân tích yêu cầu nghiệp vụ cho 5 phân hệ; xây dựng BRD, SRS và User Manual.", en: "Elicited and analyzed requirements across five modules; produced BRD, SRS and user manuals." },
      { vi: "Phân tích luồng dữ liệu giữa Nhân sự, Tiền lương và Dự án; đặc tả vòng đời nhân viên, khách hàng và quy trình tính lương, thực hiện dự án.", en: "Analyzed data flows across HRM, Payroll and Projects; specified employee and customer lifecycles, payroll and project workflows." },
      { vi: "Phân tích yêu cầu thay đổi, xây dựng CRD và phối hợp với đội phát triển.", en: "Analyzed change requests, produced CRDs and collaborated with developers." },
      { vi: "Xây dựng quy trình BA tích hợp AI từ nghiên cứu, khảo sát đến đặc tả và prototype.", en: "Developed an AI-assisted BA workflow spanning research, elicitation, specifications and prototyping." },
    ],
    deliverables: ["BRD", "SRS", "CRD", "User Manual", "Prototype"],
  },
  {
    slug: "enterprise-lms", name: "Enterprise LMS", domain: "Education · LMS", icon: "document", scale: "200+",
    summary: { vi: "Hỗ trợ UAT, phân tích yêu cầu thay đổi hồ sơ học viên và khóa học.", en: "Supported UAT and change requirements for learner profiles and courses." },
    scope: { vi: "Quản lý hồ sơ học viên và Khóa học.", en: "Learner profile and course management." },
    status: { vi: "Tham gia giai đoạn UAT và cập nhật tài liệu trước Go-live.", en: "Contributed during UAT and updated documentation ahead of Go-live." },
    contributions: [
      { vi: "Tiếp nhận và phân tích yêu cầu nghiệp vụ cho 2 phân hệ trong giai đoạn UAT.", en: "Received and analyzed requirements for two modules during UAT." },
      { vi: "Đặc tả yêu cầu thay đổi bằng CRD; cập nhật BRD và SRS để giữ nhất quán tài liệu.", en: "Specified changes via CRDs and updated BRD and SRS for documentation consistency." },
      { vi: "Tham gia phát triển giao diện Landing Page bằng React.", en: "Contributed to landing-page development using React." },
    ],
    deliverables: ["CRD", "BRD", "SRS"],
  },
  {
    slug: "university-management", name: "University Management", domain: "Education", icon: "briefcase", scale: "1,200+",
    summary: { vi: "Khảo sát, đặc tả, mô hình dữ liệu, prototype, backlog và chuyển đổi dữ liệu phục vụ triển khai.", en: "Discovery, specifications, data modeling, prototypes, backlog and data migration for rollout." },
    scope: { vi: "Quản lý đào tạo, Khoa học công nghệ, Tài sản, Hỗ trợ, Danh mục và cổng thông tin giảng viên, sinh viên.", en: "Training, science and technology, assets, support, catalogs, and lecturer and student portals." },
    status: { vi: "Tham gia demo, đào tạo người dùng và triển khai Go-live.", en: "Contributed to demos, user training and Go-live." },
    contributions: [
      { vi: "Tham gia khảo sát, phân tích yêu cầu và thiết kế giải pháp ở giai đoạn 2.", en: "Contributed to elicitation, requirements analysis and solution design in phase two." },
      { vi: "Xây dựng SRS, Test Case, User Manual, ERD và UI Prototype.", en: "Produced SRS, test cases, user manuals, ERDs and UI prototypes." },
      { vi: "Quản lý backlog, phân rã yêu cầu và phối hợp với đội phát triển.", en: "Managed the backlog, refined requirements and collaborated with developers." },
      { vi: "Thực hiện chuyển đổi dữ liệu bằng Pentaho và Excel.", en: "Performed data migration using Pentaho and Excel." },
    ],
    deliverables: ["SRS", "ERD", "Test Case", "User Manual", "UI Prototype", "Backlog"],
  },
  {
    slug: "hospital-asset-management", name: "Hospital Asset Management", domain: "Healthcare · Assets", icon: "chart", scale: "200+",
    summary: { vi: "Khảo sát nghiệp vụ quản lý kho và tài sản, xây dựng đặc tả, ERD, prototype và Test Case.", en: "Elicited inventory and asset requirements and produced specifications, ERDs, prototypes and test cases." },
    scope: { vi: "Phân hệ quản lý tài sản bệnh viện.", en: "Hospital asset management module." },
    status: { vi: "Hệ thống đã Go-live (theo CV).", en: "System went live (per CV)." },
    contributions: [
      { vi: "Khảo sát, phân tích yêu cầu của cán bộ quản lý kho và nhân viên bệnh viện.", en: "Elicited and analyzed requirements from inventory managers and hospital staff." },
      { vi: "Xây dựng SRS, Test Case, ERD và UI Prototype để làm rõ yêu cầu.", en: "Produced SRS, test cases, ERDs and UI prototypes to clarify requirements." },
      { vi: "Quản lý backlog, phân rã yêu cầu và phối hợp với đội phát triển.", en: "Managed the backlog, refined requirements and coordinated with developers." },
    ],
    deliverables: ["SRS", "ERD", "Test Case", "UI Prototype", "Backlog"],
  },
];

export const experienceSlugs = projects.map(p => p.slug);
export function getExperience(locale: Locale) {
  return projects.map(p => ({ ...p, summary: p.summary[locale], scope: p.scope[locale], status: p.status[locale], contributions: p.contributions.map(c => c[locale]) }));
}
