import {$,id,esc,load,save,today,dateLabel,download} from './utils.js';
import {summarize,validAttendance} from './logic.js';
const key='campus-desk-v1', now=today(), later=n=>{let d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA');};
const sample={tasks:[{id:id(),title:'Data structures lab report',course:'CSE 201',due:later(3),priority:'High',done:false},{id:id(),title:'Discrete mathematics problem set',course:'MAT 205',due:later(5),priority:'Normal',done:false},{id:id(),title:'HTML layout practice',course:'Web Development',due:later(1),priority:'Low',done:true}],classes:[{id:id(),course:'Data Structures',day:'Sunday',time:'09:00',room:'Lab 302'},{id:id(),course:'Discrete Mathematics',day:'Monday',time:'11:30',room:'Room 204'},{id:id(),course:'Web Development',day:'Wednesday',time:'14:00',room:'Lab 205'}],exams:[{id:id(),title:'Data Structures · Midterm',date:later(8)},{id:id(),title:'Discrete Mathematics · Quiz',date:later(12)}],attendance:[{id:id(),course:'CSE 201',attended:9,total:10},{id:id(),course:'MAT 205',attended:7,total:9}]};
let state=load(key,sample);
if(!['tasks','classes','exams','attendance'].every(k=>Array.isArray(state[k])))state=sample;
const set=(message='Saved in this browser.')=>{$('#status').textContent=save(key,state)?message:'Browser storage unavailable. Export your data to keep changes.';render();};
const del=(group,k)=>{state[group]=state[group].filter(x=>x.id!==k);set('Record removed.');};
const btn=(group,x)=>'<button type="button" class="btn danger" data-delete="'+group+'" data-id="'+esc(x.id)+'" aria-label="Remove '+esc(x.title||x.course)+'">Remove</button>';
function render(){
 const s=summarize(state.tasks,state.attendance,state.exams,now);
 $('#pending').textContent=s.pending;$('#completion').textContent=s.completion+'%';$('#att-rate').textContent=s.attendance===null?'—':s.attendance+'%';$('#exam-count').textContent=s.exams;$('#focus-rate').textContent=s.completion+'%';$('#progress-bar').style.width=s.completion+'%';$('#focus-text').textContent=s.pending?s.pending+' assignment'+(s.pending===1?'':'s')+' remaining. Small steps add up.':'No pending work. Add an assignment to plan ahead.';
 let filter=$('#filter').value,td=state.tasks.filter(t=>filter==='all'||(filter==='done'?t.done:!t.done)).sort((a,b)=>Number(a.done)-Number(b.done)||a.due.localeCompare(b.due));
 $('#task-list').innerHTML=td.length?td.map(t=>'<article class="item task '+(t.done?'done':'')+'"><input type="checkbox" data-task="'+esc(t.id)+'" aria-label="Mark '+esc(t.title)+' completed" '+(t.done?'checked':'')+'><div class="grow"><b>'+esc(t.title)+'</b><p>'+esc(t.course)+' · '+dateLabel(t.due)+'</p></div><span class="pill '+(t.priority==='High'?'urgent':'')+'">'+esc(t.priority)+'</span>'+btn('tasks',t)+'</article>').join(''):'<div class="empty">No assignments in this view.</div>';
 const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
 $('#class-list').innerHTML=[...state.classes].sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||a.time.localeCompare(b.time)).map(c=>'<tr><td>'+esc(c.day)+'</td><td>'+esc(c.time)+'</td><td><b>'+esc(c.course)+'</b></td><td>'+esc(c.room||'—')+'</td><td>'+btn('classes',c)+'</td></tr>').join('')||'<tr><td colspan="5">No classes yet.</td></tr>';
 $('#exam-list').innerHTML=[...state.exams].sort((a,b)=>a.date.localeCompare(b.date)).map(x=>'<article class="item"><div class="date-chip"><strong>'+esc(x.date.slice(8))+'</strong><small>'+new Date(x.date+'T12:00:00').toLocaleDateString('en',{month:'short'})+'</small></div><div class="grow"><b>'+esc(x.title)+'</b><p>'+dateLabel(x.date)+(x.date<now?' · Past':'')+'</p></div>'+btn('exams',x)+'</article>').join('')||'<div class="empty">No exams scheduled.</div>';
 $('#att-list').innerHTML=state.attendance.map(x=>'<article class="att-item"><div class="section-head"><div><b>'+esc(x.course)+'</b><p>'+x.attended+' of '+x.total+' classes</p></div><strong>'+Math.round(x.attended/x.total*100)+'%</strong>'+btn('attendance',x)+'</div><div class="progress"><span style="width:'+Math.round(x.attended/x.total*100)+'%"></span></div></article>').join('')||'<div class="empty">No attendance records.</div>';
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-delete]');if(b)del(b.dataset.delete,b.dataset.id);});
document.addEventListener('change',e=>{if(e.target.dataset.task){let t=state.tasks.find(x=>x.id===e.target.dataset.task);if(t){t.done=e.target.checked;set();}}});
$('#filter').addEventListener('change',render);
function submit(q,handler){$(q).addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(handler(d)!==false){e.target.reset();set();}});}
submit('#task-form',d=>state.tasks.push({id:id(),...d,done:false}));
submit('#class-form',d=>state.classes.push({id:id(),...d}));
submit('#exam-form',d=>state.exams.push({id:id(),...d}));
submit('#att-form',d=>{let a=Number(d.attended),t=Number(d.total);if(!validAttendance(a,t)){$('#att-error').textContent='Attended must be between 0 and total classes.';return false;}$('#att-error').textContent='';let old=state.attendance.find(x=>x.course.toLowerCase()===d.course.trim().toLowerCase());if(old){old.attended=a;old.total=t;}else state.attendance.push({id:id(),course:d.course.trim(),attended:a,total:t});});
$('#clear-sample').addEventListener('click',()=>{if(confirm('Clear all planner records in this browser?')){state={tasks:[],classes:[],exams:[],attendance:[]};set('All local records cleared.');}});
$('#export').addEventListener('click',()=>download('campus-desk.json',JSON.stringify(state,null,2),'application/json'));
$('#today').textContent=new Date().toLocaleDateString('en',{weekday:'long',month:'long',day:'numeric'});render();
