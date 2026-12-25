export function summarize(tasks, attendance, exams, day){
  const done=tasks.filter(x=>x.done).length;
  const total=attendance.reduce((n,x)=>n+x.total,0),attended=attendance.reduce((n,x)=>n+x.attended,0);
  return {pending:tasks.length-done, completion:tasks.length?Math.round(done/tasks.length*100):0, attendance:total?Math.round(attended/total*100):null, exams:exams.filter(x=>x.date>=day).length};
}
export function validAttendance(attended,total){return Number.isInteger(attended)&&Number.isInteger(total)&&attended>=0&&total>0&&attended<=total&&total<=999;}
