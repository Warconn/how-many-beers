import type {PlannedTask} from './meal';
import {chronologicalTasks} from './stepTiming';
import type {StepForecast} from './cookForecast';
import type {PhasePlan} from './cookingPhases';
import type {LivePhase} from './phaseForecast';

export type GuidanceContext={now:number;plan?:PhasePlan;phases?:LivePhase[]};

/** Actual starts satisfy their start instruction even after the interval ends.
 * This display status never creates a checklist completion or a physical fact. */
export const actionRecorded=(f:StepForecast|undefined)=>!!f?.phaseId&&f.template?.basis==='actual'&&f.template.kind!=='checkpoint';

/** Planned clock groups only: no dependency solver or automatic completion. */
export function cookingFocus(tasks:PlannedTask[],completed:Record<string,string>,now:number){
  const groups={now:[] as PlannedTask[],next:[] as PlannedTask[],later:[] as PlannedTask[],untimed:[] as PlannedTask[],completed:[] as PlannedTask[]};
  for(const task of chronologicalTasks(tasks)){
    if(completed[task.id]){groups.completed.push(task);continue;}
    const at=task.scheduledAt?Date.parse(task.scheduledAt):NaN;
    if(!Number.isFinite(at))groups.untimed.push(task);
    else if(at<=now)groups.now.push(task);
    else if(at<=now+30*60_000)groups.next.push(task);
    else groups.later.push(task);
  }
  return groups;
}

/** Selection is view state. Previewing a step never changes completion or events. */
export function guidedCookingSteps(tasks:PlannedTask[],completed:Record<string,string>,selectedId:string|null=null,forecasts?:Record<string,StepForecast>,context?:GuidanceContext){
  const instant=(task:PlannedTask)=>{const at=task.scheduledAt?Date.parse(task.scheduledAt):NaN;return Number.isFinite(at)?at:Infinity;};
  const byId=new Map(tasks.map(t=>[t.id,t]));
  // The full checklist must not jump beneath the user's finger as forecasts or
  // completions change. Only the global primary/next-action priority is live.
  const ordered=chronologicalTasks(tasks);
  const priority=forecasts?chronologicalTasks(tasks.map(t=>({...t,scheduledAt:forecasts[t.id]?.start??t.scheduledAt}))).map(t=>byId.get(t.id)!):ordered;
  const eligible=(t:PlannedTask)=>{
    if(!context?.plan)return forecasts?.[t.id]?.status!=='blocked';
    const action=context.plan.actions[t.id],phases=context.phases??[];
    const state=(id:string)=>phases.find(p=>p.id===id);
    // Explicit authored dependencies/readiness require observations, never a timer.
    // A compound action may end its running predecessor while starting the next.
    if(action?.starts?.some(id=>{const p=context.plan!.phases.find(p=>p.id===id);return p?.after&&!state(p.after)?.actualEnd&&!action.ends?.includes(p.after);}))return false;
    if(action?.ends?.some(id=>!state(id)?.actualStart))return false;
    if(action?.checkpoint&&!state(action.checkpoint.phaseId)?.actualStart)return false;
    const order=context.plan.order[t.dishId]??[],previous=order[order.indexOf(t.id)-1];
    if(previous&&!completed[previous]&&context.plan.actions[previous]?.ends?.some(id=>!state(id)?.actualEnd))return false;
    return forecasts?.[t.id]?.status!=='blocked';
  };
  const tier=(t:PlannedTask)=>{
    const f=forecasts?.[t.id];
    if(!context||!f)return 1;
    const p=context.phases?.find(p=>p.id===f.phaseId);
    if(f.template?.kind==='checkpoint'&&p?.actualEnd)return 2;
    const at=f.start?Date.parse(f.start):NaN;
    const reliable=!f.lowerBound&&!['unknown','blocked'].includes(f.status);
    // An active conditional intervention can be checked now even when its
    // duration overran. This supplies no promise that the condition is ready.
    const intervention=f.template?.kind==='checkpoint'&&p?.active;
    return Number.isFinite(at)&&at<=context.now&&(reliable||intervention)?0:1;
  };
  if(context)priority.sort((a,b)=>tier(a)-tier(b));
  const unfinished=priority.filter(t=>{
    const f=forecasts?.[t.id];
    return !completed[t.id]&&!actionRecorded(f)&&eligible(t);
  });
  let first=unfinished[0]??null;
  // An imported recipe may have only a serving time. Review its untimed work first.
  if(first?.id.endsWith(':serve'))first=unfinished.find(t=>instant(t)===Infinity)??first;
  const current=ordered.find(t=>t.id===selectedId)??first;
  const index=current?ordered.findIndex(t=>t.id===current.id):-1;
  const candidates=forecasts?priority.filter(t=>t.id!==current?.id):index<0?[]:[...ordered.slice(index+1),...ordered.slice(0,index)];
  const next=candidates.find(t=>!completed[t.id]&&!actionRecorded(forecasts?.[t.id]) && eligible(t) && t.id!==current?.id)??null;
  return {current,next,ordered,index,remaining:unfinished.length};
}
