// Fictional examples only. Pure rules; no persistence, employee data or actual authorization.
export type HrmProfile = { code: string; department: "ops" | "support" | ""; position: "coordinator" | "specialist" | ""; start: boolean };
export type HrmRule = "HR-BR-01" | "HR-BR-02" | "HR-BR-03";
export type HrmState = { profile: HrmProfile; validated: boolean; active: boolean; message: string; log: string[] };
export const hrmPresets: Record<"incomplete" | "mismatch" | "ready", HrmProfile> = {
 incomplete: {code:"SIM-101",department:"ops",position:"",start:false},
 mismatch: {code:"SIM-102",department:"support",position:"coordinator",start:true},
 ready: {code:"SIM-103",department:"ops",position:"coordinator",start:true},
};
export function validateHrm(p:HrmProfile):HrmRule[] {
 const issues:HrmRule[]=[];
 if(!p.code || !p.department || !p.position) issues.push("HR-BR-01");
 if(p.department && p.position && ((p.department==="ops" && p.position!=="coordinator") || (p.department==="support" && p.position!=="specialist"))) issues.push("HR-BR-02");
 if(!p.start) issues.push("HR-BR-03");
 return issues;
}
export function createHrm(preset:keyof typeof hrmPresets="incomplete"):HrmState {
 return {profile:{...hrmPresets[preset]},validated:false,active:false,message:"loaded",log:["loaded"]};
}
type HrmAction = {type:"edit"; patch:Partial<HrmProfile>} | {type:"validate"|"activate"};
export function hrmReduce(s:HrmState,a:HrmAction):HrmState {
 const emit=(message:string,patch:Partial<HrmState>={}):HrmState=>({...s,...patch,message,log:[...s.log,message]});
 if(s.active)return emit("locked");
 if(a.type==="edit")return emit("edited",{profile:{...s.profile,...a.patch},validated:false});
 if(a.type==="validate")return emit(validateHrm(s.profile).length ? "invalid":"valid",{validated:true});
 if(!s.validated)return emit("needs-validation");
 if(validateHrm(s.profile).length)return emit("invalid");
 return emit("activated",{active:true});
}

export type WorkflowStatus="draft"|"manager"|"reviewer"|"returned"|"approved";
export type WorkflowRole="requester"|"manager"|"reviewer";
export type WorkflowState={status:WorkflowStatus;units:number;purpose:boolean;message:string;log:string[]};
export type WorkflowAction={type:"edit";units?:number;purpose?:boolean;actor:WorkflowRole}|{type:"submit"|"approve"|"return";actor:WorkflowRole};
export const SECOND_APPROVAL_THRESHOLD=5;
export function createWorkflow(units=3):WorkflowState {return {status:"draft",units,purpose:true,message:"loaded",log:["loaded"]};}
export function workflowReduce(s:WorkflowState,a:WorkflowAction):WorkflowState {
 const emit=(message:string,patch:Partial<WorkflowState>={}):WorkflowState=>({...s,...patch,message,log:[...s.log,message]});
 if(s.status==="approved")return emit("final");
 if(a.type==="edit" || a.type==="submit"){
  if(a.actor!=="requester"||!["draft","returned"].includes(s.status))return emit("blocked-role-state");
  if(a.type==="edit")return emit("edited",{units:a.units??s.units,purpose:a.purpose??s.purpose});
  if(!Number.isInteger(s.units)||s.units<1||s.units>20||!s.purpose)return emit("invalid");
  return emit("submitted",{status:"manager"});
 }
 if((s.status!=="manager" && s.status!=="reviewer")||a.actor!==s.status)return emit("blocked-role-state");
 if(a.type==="return")return emit("returned",{status:"returned"});
 if(s.status==="manager" && s.units>=SECOND_APPROVAL_THRESHOLD)return emit("escalated",{status:"reviewer"});
 return emit("approved",{status:"approved"});
}

export type OrderInput={quantity:number;stock:number;address:boolean;hold:boolean};
export type DecisionCode="OR-BR-01"|"OR-BR-02"|"OR-BR-03"|"OR-BR-04"|"OR-BR-05";
export const orderPresets:Record<"ready"|"backorder"|"review"|"invalid",OrderInput>={
 ready:{quantity:3,stock:8,address:true,hold:false},
 backorder:{quantity:9,stock:4,address:true,hold:false},
 review:{quantity:3,stock:8,address:false,hold:true},
 invalid:{quantity:0,stock:8,address:true,hold:false},
};
export function orderDecision(o:OrderInput):DecisionCode {
 if(!Number.isInteger(o.quantity)||o.quantity<1||o.quantity>100||!Number.isInteger(o.stock)||o.stock<0||o.stock>100)return "OR-BR-01";
 if(o.hold)return "OR-BR-02";
 if(!o.address)return "OR-BR-03";
 if(o.stock<o.quantity)return "OR-BR-04";
 return "OR-BR-05";
}
