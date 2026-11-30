import {it,expect} from 'vitest';
import {stepDurationLabel} from '../src/domain/stepDurationLabel';
import {cookTimeline} from '../src/domain/cookState';
import {thanksgivingPlan,thanksgivingCook,thanksgivingClock} from './fixtures/thanksgiving173';
import {cookProjection} from '../src/domain/cookProjection';

it('names refrigerated intervals without changing their duration or action text',()=>{
 const meal=thanksgivingPlan(),before=JSON.stringify(meal),tasks=cookTimeline(meal);
 for(const [id,minutes,label] of [['oven:dry',135,'Refrigerated drying estimate 2 hr 15 min'],['oven:brine',840,'Refrigerated brining estimate 14 hr']] as const){
  const task=tasks.find(t=>t.id===id)!;
  expect(stepDurationLabel(task,minutes)).toBe(label);
 }
 expect(stepDurationLabel(tasks.find(t=>t.id==='oven:prep')!,15)).toBe('Estimated 15 min');
 expect(JSON.stringify(meal)).toBe(before);
});

it('names an interval only on its start action, not on its readiness or end action',()=>{
 const meal=thanksgivingCook(),tasks=cookTimeline(meal),projection=cookProjection(meal,tasks,thanksgivingClock);
 for(const [stage,label,end] of [['preheating','Preheating estimate 1 hr','fryer:step-6'],['holding','Rest / holding estimate 20 min','fryer:step-12']] as const){
  const phase=projection.phases!.find(p=>p.dishId==='fryer'&&p.stage===stage)!;
  expect(stepDurationLabel(tasks.find(t=>t.id===phase.startTaskId)!,phase.minutes!,phase)).toBe(label);
  expect(stepDurationLabel(tasks.find(t=>t.id===end)!,0,phase)).toBe('Estimated 0 min');
 }
});
