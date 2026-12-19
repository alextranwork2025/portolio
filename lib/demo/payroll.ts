// Synthetic demonstration only; no payroll calculation, personal data or persistence.
export type Scenario = "mixed" | "warning" | "clean";
export type InputRow = { id: string; employee: string; reported: number; expected: number; reconciliation: boolean };
export type Issue = { row: string; rule: "BR-01" | "BR-02" | "LAB-W01"; severity: "error" | "warning" };
export type EventCode = "loaded" | "validated" | "corrected" | "acknowledged" | "approved" | "locked" | "blocked-validation" | "blocked-errors" | "blocked-warnings" | "blocked-approval" | "blocked-locked";
export type State = { scenario: Scenario; rows: InputRow[]; validated: boolean; acknowledged: boolean; approved: boolean; locked: boolean; log: EventCode[] };
export type Action = { type: "load"; scenario: Scenario } | { type: "correct"; issue: Issue } | { type: "validate" | "acknowledge" | "approve" | "lock" | "attempt-edit" };
export function createState(scenario: Scenario = "mixed"): State {
  const rows: InputRow[] = [
    {id:"01",employee:"SIM-001",reported:22,expected:22,reconciliation:true},
    {id:"02",employee:"SIM-002",reported:scenario==="mixed"?20:22,expected:22,reconciliation:true},
    {id:"03",employee:"SIM-003",reported:21,expected:21,reconciliation:scenario==="clean"},
  ];
  if(scenario==="mixed") rows.splice(1,0,{...rows[0],id:"04"});
  return {scenario,rows,validated:false,acknowledged:false,approved:false,locked:false,log:["loaded"]};
}
export function validate(rows: InputRow[]): Issue[] {
  const seen=new Set<string>(); const issues:Issue[]=[];
  for(const r of rows){
    if(seen.has(r.employee)) issues.push({row:r.id,rule:"BR-01",severity:"error"});
    seen.add(r.employee);
    if(r.reported!==r.expected) issues.push({row:r.id,rule:"BR-02",severity:"error"});
    if(!r.reconciliation) issues.push({row:r.id,rule:"LAB-W01",severity:"warning"});
  }
  return issues;
}
function event(s:State,code:EventCode,patch:Partial<State>={}):State {return {...s,...patch,log:[...s.log,code]};}
export function gate(s:State):EventCode|null {
  if(!s.validated) return "blocked-validation";
  const issues=validate(s.rows);
  if(issues.some(i=>i.severity==="error")) return "blocked-errors";
  if(issues.some(i=>i.severity==="warning")&&!s.acknowledged) return "blocked-warnings";
  return null;
}
export function reduce(s:State,a:Action):State {
  if(a.type==="load") return createState(a.scenario);
  if(s.locked) return event(s,"blocked-locked");
  switch(a.type){
    case "validate": return event(s,"validated",{validated:true,approved:false,acknowledged:false});
    case "correct":{
      if(!s.validated) return event(s,"blocked-validation");
      const i=validate(s.rows).find(i=>i.row===a.issue.row&&i.rule===a.issue.rule&&i.severity==="error");
      if(!i) return s;
      const rows=i.rule==="BR-01"?s.rows.filter(r=>r.id!==i.row):s.rows.map(r=>r.id===i.row?{...r,reported:r.expected}:r);
      return event(s,"corrected",{rows,validated:false,approved:false,acknowledged:false});
    }
    case "acknowledge":
      if(!s.validated)return event(s,"blocked-validation");
      if(!validate(s.rows).some(i=>i.severity==="warning"))return s;
      return event(s,"acknowledged",{acknowledged:true,approved:false});
    case "approve": {const blocked=gate(s);return blocked?event(s,blocked):event(s,"approved",{approved:true});}
    case "lock": {const blocked=gate(s);return blocked?event(s,blocked):!s.approved?event(s,"blocked-approval"):event(s,"locked",{locked:true});}
    case "attempt-edit": return s;
  }
}
