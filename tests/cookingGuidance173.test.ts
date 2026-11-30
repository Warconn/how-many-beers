import {describe,it,expect} from 'vitest';
import {thanksgivingCook,thanksgivingClock,thanksgivingAt} from './fixtures/thanksgiving173';
import {cookTimeline,recordEvent,startCookSession} from '../src/domain/cookState';
import {cookProjection} from '../src/domain/cookProjection';
import {guidedCookingSteps} from '../src/domain/cookingFocus';
import {dishActivityStatuses} from '../src/domain/dishActivityStatuses';
import {newMeal} from '../src/domain/meal';
import {parseRecipeText} from '../src/domain/recipe';
import {homeNextAction} from '../src/domain/homeNextAction';

function view(meal=thanksgivingCook()){
 const tasks=cookTimeline(meal),projection=cookProjection(meal,tasks,thanksgivingClock);
 const context={now:thanksgivingClock,plan:meal.phasePlan,phases:projection.phases};
 return {tasks,projection,context,guide:(selected:string|null=null)=>guidedCookingSteps(tasks,meal.completed,selected,projection.forecasts,context)};
}
describe('meal-wide manual guidance and actual status',()=>{
 it('respects oil-ready gate, even if frying is assigned an earlier forecast; readings do not open the gate',()=>{
  let meal=thanksgivingCook();meal=recordEvent(meal,'fryer:step-6','equipment',thanksgivingAt('18:35'),350,'°F');
  const v=view(meal);v.projection.forecasts['fryer:step-7'].start=thanksgivingAt('12:00');
  expect(v.guide().current?.id).toBe('fryer:step-6');
  expect(meal.completed['fryer:step-6']).toBeUndefined();
  const ready=recordEvent(meal,'fryer:step-6','completed',thanksgivingAt('18:36'));
  expect(view(ready).guide().current?.id).toBe('fryer:step-7');
  const frying=recordEvent(ready,'fryer:step-7','completed',thanksgivingAt('18:36'));
  expect(view(frying).projection.phases?.find(p=>p.id==='oven:rest')?.active).toBe(true);
 });
 it('uses stable chronology for two due actions; preview and reopen never write physical events',()=>{
  const meal=thanksgivingCook(),v=view(meal),before=JSON.stringify(meal);
  v.projection.forecasts['oven:serve']={...v.projection.forecasts['oven:serve'],start:thanksgivingAt('18:00')};
  expect(v.guide().current?.id).toBe('oven:serve');
  v.projection.forecasts['oven:serve'].start=v.projection.forecasts['fryer:step-6'].start;
  expect(v.guide().current?.id).toBe('fryer:step-6');
  expect(v.guide('oven:rest').current?.id).toBe('oven:rest');
  expect(JSON.stringify(meal)).toBe(before);
  const reopened=recordEvent(meal,'oven:baste','reopened',thanksgivingAt('18:36'));
  expect(view(reopened).guide().current?.id).toBe('fryer:step-6');
  expect(view(reopened).projection.phases?.find(p=>p.id==='oven:rest')?.actualStart).toBe(thanksgivingAt('18:17'));
 });
 it('Home and footer share the same action, without changing the original meal or forecasts',()=>{
  const meal=thanksgivingCook();delete meal.completed['oven:baste'];
  const v=view(meal),before=JSON.stringify({meal,projection:v.projection,tasks:v.tasks});
  const home=homeNextAction(meal,v.tasks,v.projection,thanksgivingClock);
  expect(home?.kind==='action'&&home.task.id).toBe(v.guide().current?.id);
  expect(JSON.stringify({meal,projection:v.projection,tasks:v.tasks})).toBe(before);
 });
 it('derives stages only from recorded actuals, retains multiple activities and counts same stages',()=>{
  const meal=thanksgivingCook(),v=view(meal),phases=v.projection.phases!;
  expect(dishActivityStatuses(meal,v.tasks,phases).map(d=>d.status)).toEqual(['Holding','Preheating']);
  const holding=phases.find(p=>p.id==='oven:rest')!;
  const extra={...holding,id:'other-hold',stage:'holding' as const};
  expect(dishActivityStatuses(meal,v.tasks,[...phases,extra])[0].status).toBe('Holding ×2');
  expect(dishActivityStatuses(meal,v.tasks,[...phases,{...extra,stage:'preheating'}])[0].status).toBe('Holding · Preheating');
  const unrecorded=view(thanksgivingCook(false));
  expect(dishActivityStatuses(thanksgivingCook(false),unrecorded.tasks,unrecorded.projection.phases)[0].status).toBe('Cooking');
 });
 it('handles duplicate names, removed dishes, unknown duration, neutral and completed states without ghost phases',()=>{
  const meal=thanksgivingCook(),v=view(meal);
  meal.dishes=meal.dishes.map(d=>({...d,name:'Turkey'}));
  expect(dishActivityStatuses(meal,v.tasks,v.projection.phases).map(d=>d.id)).toEqual(['oven','fryer']);
  meal.dishes=meal.dishes.slice(1);
  expect(dishActivityStatuses(meal,v.tasks,v.projection.phases)).toHaveLength(1);
  const phases=v.projection.phases!.filter(p=>p.dishId==='fryer').map(p=>({...p,minutes:null,actualStart:null,actualEnd:null,active:false}));
  meal.completed={};expect(dishActivityStatuses(meal,v.tasks,phases)[0].status).toBe('Not started');
  meal.completed={'fryer:step-5':thanksgivingAt('17:14')};expect(dishActivityStatuses(meal,v.tasks,phases)[0].status).toBe('Between activities');
  meal.completed=Object.fromEntries(v.tasks.filter(t=>t.dishId==='fryer').map(t=>[t.id,thanksgivingAt('20:00')]));
  expect(dishActivityStatuses(meal,v.tasks,phases)[0].status).toBe('Complete');
  expect(dishActivityStatuses(meal,v.tasks,v.projection.phases)[0].status).toBe('Preheating');
 });
});

it('allows an explicit compound roast-to-Holding handoff without waiting on itself',()=>{
 const dish={...parseRecipeText('Seeds','Prepare (5 minutes)\nRoast (15 minutes)\nRemove seeds and leave to cool (10 minutes)'),id:'seeds'};
 let meal=startCookSession({...newMeal(),id:'synthetic-seeds-173',serveAt:'2026-11-08T17:00:00Z',dishes:[dish]},'2026-11-08T15:55:00Z');
 meal=recordEvent(meal,'seeds:step-1','completed','2026-11-08T16:00:00Z');
 meal=recordEvent(meal,'seeds:step-2','completed','2026-11-08T16:00:00Z');
 const now=Date.parse('2026-11-08T16:10:00Z'),tasks=cookTimeline(meal),p=cookProjection(meal,tasks,now);
 expect(guidedCookingSteps(tasks,meal.completed,null,p.forecasts,{now,plan:meal.phasePlan,phases:p.phases}).current?.id).toBe('seeds:step-3');
 const next=recordEvent(meal,'seeds:step-3','completed','2026-11-08T16:10:00Z');
 const after=cookProjection(next,cookTimeline(next),now);
 expect(after.phases?.find(p=>p.stage==='holding')?.active).toBe(true);
 expect(after.phases?.find(p=>p.stage==='cooking')?.actualEnd).toBe('2026-11-08T16:10:00Z');
});
