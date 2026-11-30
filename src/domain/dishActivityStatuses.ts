import type {Meal,PlannedTask} from './meal';
import type {LivePhase} from './phaseForecast';
import {activityStages,phaseStage} from './activities';

export function dishActivityStatuses(meal:Meal,tasks:PlannedTask[],phases:LivePhase[]=[]){
 return meal.dishes.map(d=>{
  const own=phases.filter(p=>p.dishId===d.id),active=own.filter(p=>p.actualStart&&!p.actualEnd);
  const counts=new Map<string,number>();
  for(const p of active){const stage=phaseStage(p),label=stage?activityStages[stage]:'Activity in progress';counts.set(label,(counts.get(label)??0)+1);}
  const labels=[...counts].map(([label,n])=>n>1?`${label} ×${n}`:label);
  const visible=tasks.filter(t=>t.dishId===d.id&&!meal.phasePlan?.suppressed.includes(t.id));
  const started=own.some(p=>!!p.actualStart)||visible.some(t=>!!meal.completed[t.id]);
  const complete=visible.length>0&&visible.every(t=>!!meal.completed[t.id])&&own.every(p=>!p.actualStart||!!p.actualEnd);
  return {id:d.id,name:d.name,status:labels.join(' · ')||(complete?'Complete':started?'Between activities':'Not started')};
 });
}
