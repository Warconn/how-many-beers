import {it,expect} from 'vitest';
import {thanksgivingPlan,thanksgivingCook,thanksgivingClock} from './fixtures/thanksgiving173';
import {cookTimeline} from '../src/domain/cookState';
import {cookProjection} from '../src/domain/cookProjection';
import {planningReadiness} from '../src/domain/planningReadiness';
import {guidedCookingSteps} from '../src/domain/cookingFocus';

it('preserves the production-baseline schedule and actual transitions',()=>{
 const plan=thanksgivingPlan();
 const states=[true,false].map(rest=>{const meal=thanksgivingCook(rest),tasks=cookTimeline(meal),projection=cookProjection(meal,tasks,thanksgivingClock);
 return {rest,target:meal.serveAt,tasks:tasks.map(({instructions,...t})=>t),projection,phasePlan:meal.phasePlan,events:meal.events};});
 expect({planning:planningReadiness(plan,cookTimeline(plan).map(t=>({...t,instructions:''})),Date.parse('2026-11-15T12:00:00Z')),states}).toMatchSnapshot();
});
it('prioritizes the due oil-ready intervention over an unchecked checkpoint in ended roasting',()=>{
 const meal=thanksgivingCook();delete meal.completed['oven:baste'];meal.events=meal.events?.filter(e=>e.taskId!=='oven:baste');
 const tasks=cookTimeline(meal),p=cookProjection(meal,tasks,thanksgivingClock);

 expect(guidedCookingSteps(tasks,meal.completed,null,p.forecasts,{now:thanksgivingClock,plan:meal.phasePlan,phases:p.phases}).current?.id).toBe('fryer:step-6');
});
it('keeps an unrecorded rest reachable while surfacing the active fryer intervention',()=>{
 const meal=thanksgivingCook(false),tasks=cookTimeline(meal),p=cookProjection(meal,tasks,thanksgivingClock);
 expect(guidedCookingSteps(tasks,meal.completed,null,p.forecasts,{now:thanksgivingClock,plan:meal.phasePlan,phases:p.phases}).current?.id).toBe('fryer:step-6');
 expect(tasks.some(t=>t.id==='oven:rest')).toBe(true);
});
