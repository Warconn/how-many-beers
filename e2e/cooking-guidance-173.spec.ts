import {test,expect,type Page} from '@playwright/test';
import {thanksgivingCook,thanksgivingClock,thanksgivingAt} from '../tests/fixtures/thanksgiving173';
import {createDish,newMeal} from '../src/domain/meal';
import {startCookSession,recordEvent,type ExtendedMeal} from '../src/domain/cookState';

test.use({timezoneId:'America/New_York'});
test.setTimeout(60_000);
async function open(page:Page,meal:ExtendedMeal){
 await page.clock.install({time:new Date(thanksgivingClock)});
 await page.goto('/');
 await page.evaluate(meal=>localStorage.setItem('how-many-beers:meal:v1',JSON.stringify(meal)),meal);
 await page.reload();await page.getByRole('button',{name:/Continue cooking/}).first().click();
}
const guide=(page:Page)=>page.getByRole('navigation',{name:'Cooking guide'});

test('Thanksgiving guidance and compact actual statuses preserve independent holding across readiness, frying and reload',async({page},info)=>{
 const meal=thanksgivingCook();delete meal.completed['oven:baste'];meal.events=meal.events?.filter(e=>e.taskId!=='oven:baste');
 await open(page,meal);
 await page.evaluate(()=>window.scrollTo(0,0));
 await page.screenshot({path:info.outputPath('thanksgiving-guidance.png'),fullPage:true,scale:'css',style:'nextjs-portal{display:none}'});
 const summary=page.getByLabel('Dish activity status',{exact:true});
 await expect(summary).toContainText('Oven turkeyHolding');await expect(summary).toContainText('Fried turkeyPreheating');
 await expect(guide(page)).toContainText('Verify oil is ready');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await guide(page).getByRole('checkbox').click();
 await expect(guide(page)).toContainText('Lower turkey slowly');
 await guide(page).getByRole('checkbox').click();
 await expect(summary).toContainText('Fried turkeyCooking');await expect(summary).toContainText('Oven turkeyHolding');
 await page.reload();await page.getByRole('button',{name:/Continue cooking/}).first().click();
 await expect(summary).toContainText('Oven turkeyHolding');await expect(summary).toContainText('Fried turkeyCooking');
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('how-many-beers:meal:v1')!));
 expect(saved.events.slice(0,meal.events!.length)).toEqual(meal.events);
 expect(saved.serveAt).toBe(meal.serveAt);
 expect(saved.events.flatMap((e:any)=>e.phaseObservations??[]).filter((o:any)=>o.phaseId==='oven:rest'&&o.boundary==='end')).toHaveLength(0);
 await page.getByRole('button',{name:'Home',exact:true}).first().click();
 await expect(page.getByText('Check turkey temperature during frying', {exact:false}).first()).toBeVisible();
});

test('unrecorded rest remains an action without fabricated Holding or oil readiness',async({page})=>{
 const meal=thanksgivingCook(false);await open(page,meal);
 const summary=page.getByLabel('Dish activity status',{exact:true});
 await expect(summary).not.toContainText('Holding');
 await page.getByRole('button',{name:'Full checklist',exact:true}).first().click();
 const list=page.getByRole('region',{name:'Full cook checklist'});
 await expect(list.getByRole('checkbox',{name:'Complete Rest before carving for Oven turkey',exact:true})).not.toBeChecked();
 await expect(guide(page)).toContainText('Verify oil is ready');
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('how-many-beers:meal:v1')!));
 expect(saved.events).toEqual(meal.events);
});

test('single dish stays quiet; multi-dish wings show simultaneous activities with long names on narrow phones',async({page},info)=>{
 const wings={...createDish('wings'),id:'wings',name:'Smoked and fried wings with a very long recipe name'};
 let meal=startCookSession({...newMeal(),id:'synthetic-wings-173',name:'Wings and brats',serveAt:thanksgivingAt('20:00'),dishes:[wings]},thanksgivingAt('12:00'));
 meal=recordEvent(meal,'wings:start','completed',thanksgivingAt('17:30'));
 meal=recordEvent(meal,'wings:oil','completed',thanksgivingAt('18:30'));
 await open(page,meal);await expect(page.getByLabel('Dish activity status',{exact:true})).toHaveCount(0);
 // Same recorded wings, now alongside two independent, identically named dishes.
 const brats={...createDish('brats'),id:'brats',name:'Brats'},second={...createDish('brats'),id:'second-brats',name:'Brats'};
 const {addDishToMeal}=await import('../src/domain/cookState');
 meal=addDishToMeal(addDishToMeal(meal,brats,thanksgivingAt('18:35')),second,thanksgivingAt('18:35'));
 await page.evaluate(meal=>localStorage.setItem('how-many-beers:meal:v1',JSON.stringify(meal)),meal);await page.reload();await page.getByRole('button',{name:/Continue cooking/}).first().click();
 const summary=page.getByLabel('Dish activity status',{exact:true});
 await expect(summary).toContainText('Cooking · Preheating');await expect(summary.locator('dt')).toHaveCount(3);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.screenshot({path:info.outputPath('wings-multiple-activities.png'),fullPage:true,scale:'css',style:'nextjs-portal{display:none}'});
});
