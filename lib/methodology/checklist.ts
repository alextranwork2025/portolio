export function toggleCheck(checked:number[],index:number,count:number):number[]{
 if(!Number.isInteger(index)||index<0||index>=count)return [...checked];
 return checked.includes(index)?checked.filter(i=>i!==index):[...checked,index].sort((a,b)=>a-b);
}
export function completedCount(checked:number[],count:number):number{
 return new Set(checked.filter(i=>Number.isInteger(i)&&i>=0&&i<count)).size;
}
export function checklistText(title:string,items:string[],checked:number[]):string {
 return "# "+title+"\n\n"+items.map((text,i)=>"- ["+(checked.includes(i)?"x":" ")+"] "+text).join("\n")+"\n";
}
