import {test,expect,type Page,type TestInfo} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
import {thanksgivingPlan,thanksgivingWalkthrough as times} from '../tests/fixtures/thanksgiving173';
import {cookTimeline,type ExtendedMeal} from '../src/domain/cookState';
import {cookProjection} from '../src/domain/cookProjection';
import type {HistoryLibrary} from '../src/domain/cookHistory';

// Opt-in recording for owner review, never an extra release gate on every commit.
test.use({timezoneId:'America/New_York',...(process.env.HMB_RECORD_WALKTHROUGH==='1'?{video:'on' as const,trace:'on' as const}:{})});
test.setTimeout(120_000);
const readMeal=(page:Page)=>page.evaluate<ExtendedMeal>(()=>JSON.parse(localStorage.getItem('how-many-beers:meal:v1')!));
const list=(page:Page)=>page.getByRole('region',{name:'Full cook checklist',exact:true});
const guide=(page:Page)=>page.getByRole('navigation',{name:'Cooking guide'});
const summary=(page:Page)=>page.getByLabel('Dish activity status',{exact:true});
async function advance(page:Page,at:string){
 const now=await page.evaluate(()=>Date.now()),delta=Date.parse(at)-now;
 expect(delta,'walkthrough clock must advance monotonically').toBeGreaterThanOrEqual(0);
 if(delta)await page.clock.fastForward(delta);
}
function row(page:Page,id:string){
 const task=cookTimeline(thanksgivingPlan()).find(t=>t.id===id)!;
 return list(page).getByRole('listitem').filter({has:page.getByRole('checkbox',{name:`Complete ${task.title} for ${task.dishName}`,exact:true})});
}
async function complete(page:Page,id:string,at:string){
 await advance(page,at);await row(page,id).getByRole('checkbox').check();
 await expect.poll(async()=> (await readMeal(page)).completed[id]).toBe(at);
}
async function reading(page:Page,id:string,at:string,value:string){
 await advance(page,at);const target=row(page,id);
 await target.getByRole('button',{name:/^Record (another )?reading$/}).click();
 const form=target.getByRole('form');
 await form.getByLabel(/^(Equipment temperature|Food temperature)/).fill(value);
 await form.getByRole('button',{name:'Save timestamped reading',exact:true}).click();
 await expect(form).toHaveCount(0);
}
async function milestone(page:Page,info:TestInfo,name:string){
 const meal=await readMeal(page),now=await page.evaluate(()=>Date.now());
 const projection=cookProjection(meal,cookTimeline(meal),now);
 const meter=page.getByRole('region',{name:'Cook duration in beers',exact:true});
 await expect(meter.getByLabel('Cook estimated finish',{exact:true})).toHaveAttribute('datetime',projection.finish??projection.earliestFinish!);
 expect(meal.serveAt).toBe('2026-11-22T15:00');
 const expected:Record<string,[string|null,string,number|null,number]>={
  '02-roasting':['2026-11-22T20:00:00.000Z','2026-11-22T20:00:00.000Z',330,330],
  '03-holding-and-oil-ready':[null,'2026-11-22T20:18:00.000Z',null,106],
  '04-frying-and-holding':['2026-11-22T20:20:00.000Z','2026-11-22T20:20:00.000Z',106,106],
  '05-removed-and-resting':['2026-11-22T20:21:00.000Z','2026-11-22T20:21:00.000Z',30,30],
  '06-carving':['2026-11-22T20:20:00.000Z','2026-11-22T20:20:00.000Z',10,10],
 };
 expect([projection.finish,projection.earliestFinish,projection.remaining,projection.minimumRemaining]).toEqual(expected[name]);
 const minutes=projection.remaining??projection.minimumRemaining!;
 await expect(meter).toContainText(`${Math.floor(minutes/60)}h ${String(minutes%60).padStart(2,'0')}m${projection.remaining===null?'+':''}`);
 const report={name,clock:new Date(now).toISOString(),target:meal.serveAt,projection};
 const reportPath=info.outputPath(name+'-timing.json');await writeFile(reportPath,JSON.stringify(report,null,2));
 await info.attach(name+'-timing',{path:reportPath,contentType:'application/json'});
 await page.evaluate(()=>window.scrollTo(0,0));
 const path=info.outputPath(name+'.png');await page.screenshot({path,fullPage:false,scale:'css',style:'nextjs-portal{display:none}'});
 await info.attach(name,{path,contentType:'image/png'});
 return projection;
}

test('Thanksgiving complete browser walkthrough: planning, realistic intervals, guidance, completion and Past cooks',async({page},info)=>{
 await page.clock.install({time:new Date(Date.parse(times.planning)-60_000)});await page.clock.pauseAt(new Date(times.planning));
 await page.goto('/');
 // Existing sanitized recipe fixture only. No cooking events or completion seed.
 // All subsequent mutations (including every activity boundary) use the UI.
 await page.evaluate(meal=>localStorage.setItem('how-many-beers:meal:v1',JSON.stringify(meal)),thanksgivingPlan());
 await page.reload();await page.getByRole('button',{name:/Resume planning/}).click();
 await page.getByLabel('Meal name',{exact:true}).fill('Thanksgiving walkthrough');
 await page.getByLabel('Serve date and time',{exact:true}).fill('2026-11-22T15:00');
 await page.getByRole('button',{name:'Edit Oven turkey',exact:true}).click();
 const steps=page.getByRole('region',{name:'Oven turkey steps',exact:true});
 await expect(steps).toContainText('Refrigerated drying estimate 2 hr 15 min');
 await expect(steps).toContainText('Refrigerated brining estimate 14 hr');
 await steps.getByRole('article',{name:'End brine, pat dry and refrigerate uncovered',exact:true}).screenshot({path:info.outputPath('01-drying-label.png'),scale:'css'});
 await page.screenshot({path:info.outputPath('01-planning.png'),fullPage:false,scale:'css',style:'nextjs-portal{display:none}'});
 const planned=await readMeal(page);expect(planned.events).toEqual([]);expect(planned.completed).toEqual({});
 await page.getByRole('button',{name:'Save plan for later',exact:true}).click();
 await page.reload();await page.getByRole('button',{name:/Resume planning/}).click();
 expect(await readMeal(page)).toEqual(planned);
 await advance(page,times.brine);await page.getByRole('button',{name:'Start cooking',exact:true}).click();
 await page.getByRole('button',{name:'Full checklist',exact:true}).click();
 await complete(page,'oven:brine',times.brine);
 await complete(page,'oven:dry',times.dry);
 await row(page,'oven:dry').getByRole('button',{name:/^Open step:/}).click();
 const current=page.getByRole('region',{name:'Current step',exact:true});
 await expect(current).toContainText('Refrigerated drying estimate 2 hr 15 min');
 await current.screenshot({path:info.outputPath('02-drying-cooking-label.png'),scale:'css'});
 await page.getByRole('button',{name:'Full checklist',exact:true}).first().click();
 await complete(page,'oven:preheat',times.preheat);
 await complete(page,'oven:prep',times.prep);
 await complete(page,'oven:start',times.roast);
 let p=await milestone(page,info,'02-roasting');
 expect(p.phases?.find(p=>p.id==='oven:dry')).toMatchObject({actualStart:times.dry,actualEnd:times.roast,elapsed:135});
 expect(p.phases?.find(p=>p.id==='oven:brine')).toMatchObject({actualStart:times.brine,actualEnd:times.dry,elapsed:840});
 await complete(page,'oven:check',times.ovenCheck);
 // Deliberately leave the stale basting observation unchecked, the original #173 defect.
 await complete(page,'fryer:step-5',times.oilStart);
 await complete(page,'oven:finish',times.ovenFinish);
 await complete(page,'oven:rest',times.hold);
 await reading(page,'fryer:step-6',times.oilReading,'350');
 await expect(summary(page)).toContainText('Oven turkeyHolding');await expect(summary(page)).toContainText('Fried turkeyPreheating');
 await expect(guide(page)).toContainText('Verify oil is ready');
 expect((await readMeal(page)).completed['fryer:step-6']).toBeUndefined();
 p=await milestone(page,info,'03-holding-and-oil-ready');
 expect(p.phases?.find(p=>p.id==='oven:rest')).toMatchObject({active:true,actualStart:times.hold,actualEnd:null});
 await advance(page,times.oilReady);await guide(page).getByRole('checkbox').click();
 expect((await readMeal(page)).completed['fryer:step-6']).toBe(times.oilReady);
 await expect(guide(page)).toContainText('Lower turkey slowly');
 await advance(page,times.fry);await guide(page).getByRole('checkbox').click();
 expect((await readMeal(page)).completed['fryer:step-7']).toBe(times.fry);
 p=await milestone(page,info,'04-frying-and-holding');
 expect(p.phases?.find(p=>p.dishId==='fryer'&&p.stage==='preheating')).toMatchObject({actualEnd:times.oilReady,elapsed:79});
 await expect(summary(page)).toContainText('Fried turkeyCooking');
 const frying=await readMeal(page);
 await page.getByRole('button',{name:'Home',exact:true}).first().click();
 await expect(page.getByText('Check turkey temperature during frying',{exact:false}).first()).toBeVisible();
 await page.reload();await page.getByRole('button',{name:/Continue cooking/}).first().click();
 await expect(summary(page)).toContainText('Oven turkeyHolding');await expect(summary(page)).toContainText('Fried turkeyCooking');
 expect((await readMeal(page)).events).toEqual(frying.events);
 await page.getByRole('button',{name:'Full checklist',exact:true}).first().click();
 await reading(page,'fryer:step-8',times.fryReading,'145');
 await reading(page,'fryer:step-8',times.fryReadingAgain,'160');
 expect((await readMeal(page)).completed['fryer:step-8']).toBeUndefined();
 await expect(row(page,'fryer:step-8').getByRole('checkbox')).not.toBeChecked();
 await complete(page,'fryer:step-8',times.reportedRemoval);
 await complete(page,'fryer:step-9',times.reportedRemoval);
 await complete(page,'fryer:step-11',times.rest);
 p=await milestone(page,info,'05-removed-and-resting');
 expect(p.phases?.find(p=>p.dishId==='fryer'&&p.stage==='cooking')).toMatchObject({actualStart:times.fry,actualEnd:times.reportedRemoval,elapsed:76});
 await expect(summary(page)).toContainText('Fried turkeyHolding');
 await complete(page,'fryer:step-12',times.reportedCarving);
 // Carving began at 15:10; the combined carve/serve checkbox is completed at dinner,
 // not mislabeled as a recovered carving-start record. Oven hold exit is unreported.
 p=await milestone(page,info,'06-carving');
 expect(p.phases?.find(p=>p.dishId==='fryer'&&p.stage==='holding')).toMatchObject({actualStart:times.rest,actualEnd:times.reportedCarving,elapsed:19});
 expect(p.phases?.find(p=>p.id==='oven:rest')).toMatchObject({active:true,actualEnd:null});
 await complete(page,'oven:serve',times.reportedDinner);
 await complete(page,'fryer:step-13',times.reportedDinner);
 // The old basting checkbox is optional unfinished history, not a new physical event.
 await page.getByText('Cook details & tools',{exact:true}).click();
 const tools=page.getByRole('region',{name:'Cooking tools'});
 await expect(tools).not.toContainText('On the menu');await expect(tools).toContainText('Session elapsed');
 await tools.screenshot({path:info.outputPath('07-compact-tools.png'),scale:'css'});
 await page.getByRole('button',{name:'Finish cook early',exact:true}).click();
 await page.getByLabel('How did it turn out? (optional)').fill('Synthetic rehearsal: fryer removed 2:50, carving 3:10, dinner 3:15. Other times illustrative.');
 const beforeArchive=await readMeal(page);
 await page.getByRole('button',{name:'Save finished cook',exact:true}).click();
 const history=await page.evaluate<HistoryLibrary>(()=>JSON.parse(localStorage.getItem('how-many-beers:history:v1')!));
 const archive=history.cooks.find(c=>c.id===planned.id)!;
 expect(archive.archivedAt).toBe(times.reportedDinner);
 expect(archive.meal.serveAt).toBe(planned.serveAt);expect(archive.meal.dishes).toEqual(planned.dishes);
 expect(archive.meal.events).toEqual(beforeArchive.events);expect(archive.meal.completed['oven:baste']).toBeUndefined();
 expect(archive.meal.completed['fryer:step-9']).toBe(times.reportedRemoval);
 expect(archive.meal.completed['fryer:step-13']).toBe(times.reportedDinner);
 expect(archive.meal.events?.filter(e=>e.taskId==='fryer:step-8'&&e.kind==='temperature').map(e=>[e.occurredAt,e.value])).toEqual([[times.fryReading,145],[times.fryReadingAgain,160]]);
 await page.getByRole('button',{name:/Past cooks/}).click();await page.getByLabel('Find a past cook').fill('Thanksgiving walkthrough');
 await page.getByRole('button',{name:'View cook',exact:true}).click();
 const details=page.getByRole('region',{name:'Saved cook details',exact:true});
 await expect(details).toContainText('Planned serving: Nov 22, 2026, 3:00 PM');
 await expect(details.getByRole('region',{name:'Cook duration in beers'})).toContainText('22h 00m · Actual cook');
 await expect(details).toContainText('Cooking · 1h 16m actual');
 await expect(details).toContainText('Preparing · 2h 15m actual');
 await expect(details).toContainText('Holding · 19m actual');
 await details.locator('.history-tasks > li').filter({hasText:'Lower turkey slowly into oil'}).screenshot({path:info.outputPath('08-frying-actual.png'),scale:'css'});
 await page.screenshot({path:info.outputPath('08-past-cooks.png'),fullPage:false,scale:'css',style:'nextjs-portal{display:none}'});
 await page.reload();await page.getByRole('button',{name:/Past cooks/}).click();await page.getByRole('button',{name:'View cook',exact:true}).click();
 await expect(details).toContainText('Cooking · 1h 16m actual');
 const afterReload=await page.evaluate<HistoryLibrary>(()=>JSON.parse(localStorage.getItem('how-many-beers:history:v1')!));expect(afterReload).toEqual(history);
 const archivePath=info.outputPath('archived-synthetic-actuals.json');await writeFile(archivePath,JSON.stringify(archive,null,2));
 await info.attach('archived-synthetic-actuals',{path:archivePath,contentType:'application/json'});
});
