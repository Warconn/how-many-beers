import {it,expect} from 'vitest';
import {stepDurationLabel} from '../src/domain/stepDurationLabel';
import {cookTimeline} from '../src/domain/cookState';
import {thanksgivingPlan} from './fixtures/thanksgiving173';

it('names refrigerated intervals without changing their duration or action text',()=>{
 const meal=thanksgivingPlan(),before=JSON.stringify(meal),tasks=cookTimeline(meal);
 for(const [id,minutes,label] of [['oven:dry',135,'Refrigerated drying estimate 2 hr 15 min'],['oven:brine',840,'Refrigerated brining estimate 14 hr']] as const){
  const task=tasks.find(t=>t.id===id)!;
  expect(stepDurationLabel(task,minutes)).toBe(label);
 }
 expect(stepDurationLabel(tasks.find(t=>t.id==='oven:prep')!,15)).toBe('Estimated 15 min');
 expect(JSON.stringify(meal)).toBe(before);
});
