import {levels,lessons,domains,exercises} from "./content";
import {categories,interview} from "./interview";
import type {LearningItem,LearningCategory,LearningSection} from "./model";
import type {Locale} from "@/types/content";
export const learningTotal=lessons.length+domains.length+exercises.length+interview.length;
export const learningIds=[...lessons.map(x=>"lesson-"+x.id),...domains.map(x=>"domain-"+x.id),...exercises.map(x=>"practice-"+x.id),...interview.map(x=>"interview-"+x.id)];
export function overview(locale:Locale){
 const t=(vi:string,en:string)=>locale==="vi"?vi:en;
 return [
  {id:"roadmap",title:t("Lộ trình học","Learning roadmap"),description:t("4 cấp độ, mục tiêu và kết quả cần đạt.","Four levels, goals and expected outputs."),count:levels.length},
  {id:"lessons",title:t("Kiến thức BA","Knowledge base"),description:t("Khái niệm, cách làm, ví dụ và đầu ra.","Concepts, actions, examples and outputs."),count:lessons.length},
  {id:"domains",title:t("Kiến thức nghiệp vụ","Domain knowledge"),description:t("Luồng, dữ liệu, câu hỏi và sản phẩm bàn giao.","Processes, entities, questions and deliverables."),count:domains.length},
  {id:"practice",title:t("Thực hành & Quiz","Practice & quiz"),description:t("Giải quyết tình huống, nhận giải thích và tự luyện.","Solve scenarios, get explanations and practice."),count:exercises.length},
  {id:"interview",title:t("Luyện phỏng vấn","Interview preparation"),description:t("Câu hỏi và gợi ý trả lời theo nhóm chủ đề.","Questions and answer guidance by topic."),count:interview.length},
 ] as const;
}
export function getCatalog(section:Exclude<LearningSection,"roadmap">,locale:Locale):{items:LearningItem[];categories:LearningCategory[]}{
 const t=(vi:string,en:string)=>locale==="vi"?vi:en;
 switch(section){
 case "lessons":return {categories:levels.map(x=>({id:x.id,title:x.title[locale]})),items:lessons.map(x=>({id:"lesson-"+x.id,title:x.title[locale],category:x.level,fields:[{label:t("Khái niệm","Concept"),value:x.concept[locale]},{label:t("Cách thực hiện","How to apply"),value:x.action[locale]},{label:t("Ví dụ minh họa","Illustrative example"),value:x.example[locale]},{label:t("Đầu ra","Output"),value:x.output[locale]}],link:x.link}))};
 case "domains":return {categories:[],items:domains.map(x=>({id:"domain-"+x.id,title:x.title[locale],category:"domain",fields:[{label:t("Luồng nghiệp vụ","Business flow"),value:x.flow[locale]},{label:t("Đối tượng dữ liệu","Data entities"),value:x.entities[locale]},{label:t("Câu hỏi khám phá","Discovery questions"),value:x.questions[locale]},{label:t("Đầu ra","Outputs"),value:x.output[locale]}],link:x.link}))};
 case "practice":return {categories:[],items:exercises.map(x=>({id:"practice-"+x.id,title:x.title[locale],category:"practice",fields:[{label:t("Tình huống giả lập","Simulated scenario"),value:x.scenario[locale]},{label:t("Bài tập mở rộng","Extended exercise"),value:x.deliverable[locale]}],quiz:{options:x.options.map(y=>y[locale]),correct:x.correct,explanation:x.explanation[locale]},link:x.link}))};
 case "interview":return {categories:categories.map(x=>({id:x.id,title:x.title[locale]})),items:interview.map(x=>({id:"interview-"+x.id,title:x.question[locale],category:x.category,fields:[],answer:x.answer[locale]}))};
 }
}
