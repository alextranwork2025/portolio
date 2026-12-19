// Preview review gate. Change only after explicit product-owner approval.
const approved = false;
export function showPayrollLab() {
  return approved || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
}
export function isPayrollLabPublished() { return approved; }
