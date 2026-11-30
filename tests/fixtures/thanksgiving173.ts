import {createDish,newMeal} from '../../src/domain/meal';
import {parseRecipeText} from '../../src/domain/recipe';
import {startCookSession,recordEvent,type ExtendedMeal} from '../../src/domain/cookState';

// Read-only production-derived recipe structure, not an account snapshot.
// All IDs, dates and events are synthetic. Titles are shortened to recipe actions.
// Owner reported 15:15 dinner is context, never an invented actual/forecast.
export const thanksgivingAt=(time:string)=>`2026-11-22T${time}:00.000Z`;
export function thanksgivingPlan():ExtendedMeal {
 const oven={...createDish('turkey'),id:'oven',name:'Oven turkey',weightLb:22,cookMinutes:270,restMinutes:60,
  turkeyPrep:{state:'frozen' as const,thawDays:6,brineHours:14,dryHours:2.25}};
 const fryer={...parseRecipeText('Fried turkey',[
  'Confirm turkey is fully thawed, unstuffed and dry (5 minutes)',
  'Check measured turkey weight and fryer capacity (5 minutes)',
  'Season turkey (10 minutes)',
  'Prepare electric fryer within oil-fill limits (10 minutes)',
  'Begin warming oil (60 minutes)',
  'Verify oil is ready (0 minutes)',
  'Lower turkey slowly into oil and begin frying (76 minutes)',
  'Check turkey temperature during frying (0 minutes)',
  'Remove turkey from oil (0 minutes)',
  'Drain turkey (5 minutes)',
  'Rest turkey (20 minutes)',
  'End rest (0 minutes)',
  'Carve and serve turkey (10 minutes)',
 ].join('\n')),id:'fryer',equipment:'Electric Fryer'};
 return {...newMeal(),id:'synthetic-thanksgiving-173',name:'Thanksgiving Turkey',serveAt:thanksgivingAt('20:00'),dishes:[oven,fryer],
  hiddenTaskIds:['oven:thaw',...[1,2,3,4,10].map(n=>`fryer:step-${n}`)],events:[]};
}
export function thanksgivingCook(recordRest=true):ExtendedMeal {
 let meal=startCookSession(thanksgivingPlan(),'2026-11-21T20:00:00.000Z');
 const actions:[string,string][]=[['oven:dry','12:01'],['oven:preheat','13:30'],['oven:prep','14:15'],['oven:start','14:30'],['oven:check','16:31'],['oven:baste','16:45'],['oven:finish','18:15'],['fryer:step-5','17:14']];
 if(recordRest)actions.push(['oven:rest','18:17']);
 meal=recordEvent(meal,'oven:brine','completed','2026-11-21T22:15:00.000Z');
 for(const [id,time] of actions)meal=recordEvent(meal,id,'completed',thanksgivingAt(time));
 meal.events=meal.events?.map((e,i)=>({...e,id:`synthetic-event-${i}`}));
 return meal;
}
export const thanksgivingClock=Date.parse(thanksgivingAt('18:36'));

/** Walkthrough provenance: dates/IDs and unreported event times are synthetic.
 * Only removal 14:50, carving 15:10 and dinner 15:15 are owner-reported anchors
 * (#174 and owner confirmation). No precise oven warming exit was reported.
 * These browser interactions illustrate a realistic cook, not a recovered log.
 * Keep thanksgivingCook and its production-baseline golden unchanged. */
export const thanksgivingWalkthrough = {
 planning:'2026-11-21T21:45:00.000Z',
 brine:'2026-11-21T22:15:00.000Z',
 dry:thanksgivingAt('12:15'),preheat:thanksgivingAt('13:30'),prep:thanksgivingAt('14:15'),
 roast:thanksgivingAt('14:30'),ovenCheck:thanksgivingAt('16:31'),oilStart:thanksgivingAt('17:14'),
 ovenFinish:thanksgivingAt('18:15'),hold:thanksgivingAt('18:17'),
 oilReading:thanksgivingAt('18:32'),oilReady:thanksgivingAt('18:33'),fry:thanksgivingAt('18:34'),
 fryReading:thanksgivingAt('19:12'),fryReadingAgain:thanksgivingAt('19:30'),
 reportedRemoval:thanksgivingAt('19:50'),rest:thanksgivingAt('19:51'),
 reportedCarving:thanksgivingAt('20:10'),reportedDinner:thanksgivingAt('20:15'),
} as const;
