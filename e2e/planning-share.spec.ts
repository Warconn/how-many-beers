import {newMeal,createDish} from '../src/domain/meal';
import {test,expect} from '@playwright/test';

test.beforeEach(async({page})=>{await page.clock.install({time:new Date('2026-11-21T12:00:00Z')});});

test('planner shows a natural full checklist, reachable Add to meal, and a read-only share snapshot',async({page},info)=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'share',{configurable:true,value:async(data:unknown)=>{(window as typeof window & {__sharedPlan?:unknown}).__sharedPlan=data;}});
 });
 await page.goto('/');
 await page.getByRole('button',{name:/Plan a cook/}).click();
 await page.getByLabel('Serve date and time',{exact:true}).fill('2026-11-22T18:00');
 await page.getByRole('button',{name:'Choose a template',exact:true}).click();
 await page.getByRole('button',{name:'Add grilled beer-bath brats',exact:true}).click();
 const review=page.getByRole('region',{name:'Review your method',exact:true});
 const primary=review.getByRole('button',{name:'Add to meal',exact:true});
 const [primaryBox,stepsBox]=await Promise.all([primary.boundingBox(),review.locator('.method-review-steps').boundingBox()]);
 expect(primaryBox).not.toBeNull();expect(stepsBox).not.toBeNull();
 expect(primaryBox!.y+primaryBox!.height).toBeLessThanOrEqual(stepsBox!.y);
 await primary.click();
 const preview=page.getByRole('region',{name:'Meal plan preview'});
 await expect(preview).toBeVisible();
 await expect(page.getByRole('button',{name:'Review Meal Plan',exact:true})).toHaveCount(0);
 expect(await preview.locator('.preview-task-list').evaluate(el=>getComputedStyle(el).overflowY)).toBe('visible');
 const before=await page.evaluate(()=>localStorage.getItem('how-many-beers:meal:v1'));
 const share=page.getByRole('button',{name:'Share plan',exact:true});
 await expect(page.getByRole('region',{name:'Serving plan'}).getByRole('button',{name:'Share plan',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Copy text',exact:true})).toHaveCount(0);
 await page.screenshot({path:info.outputPath('planning-share-header.png'),fullPage:true,scale:'css',style:'nextjs-portal{display:none}'});
 await expect(share).toBeVisible();
 await share.click();
 const payload=await page.evaluate(()=>(window as typeof window & {__sharedPlan?:{text:string}}).__sharedPlan);
 expect(payload?.text).toContain('🍺 THE BEEROMETER\n~');
 expect(payload?.text).toContain('Grilled beer-bath brats');
 expect(payload?.text).toContain('Dinner:');
 expect(payload?.text).toContain('🗓️ THE GAME PLAN');
 expect(await page.evaluate(()=>localStorage.getItem('how-many-beers:meal:v1'))).toBe(before);
 await page.reload();await page.getByRole('button',{name:/Resume planning/}).click();
 await expect(page.getByRole('region',{name:'Meal plan preview'})).toBeVisible();
});

async function openPlan(page:import('@playwright/test').Page){
 const meal={...newMeal(),id:'synthetic-share-plan',name:'Weekend cook',serveAt:'2026-11-22T18:00',dishes:[{...createDish('brats'),id:'brats'}]};
 await page.goto('/');await page.evaluate(m=>localStorage.setItem('how-many-beers:meal:v1',JSON.stringify(m)),meal);await page.reload();await page.getByRole('button',{name:/Resume planning/}).click();
 return page.evaluate(()=>localStorage.getItem('how-many-beers:meal:v1'));
}

test('unsupported native sharing keeps copy inside a dismissible sharing dialog',async({page},info)=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'share',{configurable:true,value:undefined});
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async(text:string)=>{(window as any).__copiedPlan=text;}}});
 });
 const before=await openPlan(page),trigger=page.getByRole('button',{name:'Share plan',exact:true});
 await expect(page.getByRole('button',{name:'Copy plan text',exact:true})).not.toBeVisible();
 await trigger.click();const dialog=page.getByRole('dialog',{name:'Share plan',exact:true});
 await expect(dialog).toBeVisible();await dialog.getByRole('button',{name:'Copy plan text',exact:true}).click();
 await expect(dialog.getByRole('status')).toHaveText('Plan copied. Ready to text!');
 expect(await page.evaluate(()=>(window as any).__copiedPlan)).toContain('Weekend cook');
 expect(await page.evaluate(()=>localStorage.getItem('how-many-beers:meal:v1'))).toBe(before);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.screenshot({path:info.outputPath('planning-share-fallback.png'),fullPage:true,scale:'css',style:'nextjs-portal{display:none}'});
 await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(trigger).toBeFocused();
});

test('native share cancellation does not copy; failed sharing offers selectable text when clipboard fails',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{throw new DOMException('Canceled','AbortError');}});
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{(window as any).__copyAttempted=true;throw Error('Denied');}}});
 });
 const before=await openPlan(page),trigger=page.getByRole('button',{name:'Share plan',exact:true});await trigger.click();
 await expect(page.getByRole('dialog')).not.toBeVisible();expect(await page.evaluate(()=>(window as any).__copyAttempted)).toBeUndefined();
 await page.evaluate(()=>Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{throw new DOMException('Denied','NotAllowedError');}}));
 await trigger.click();const dialog=page.getByRole('dialog',{name:'Share plan',exact:true});await dialog.getByRole('button',{name:'Copy plan text',exact:true}).click();
 await expect(dialog.getByRole('status')).toHaveText('Select and copy your plan below.');
 const text=dialog.getByLabel('Plan text for manual copy');await expect(text).toBeFocused();
 expect(await text.evaluate((el:HTMLTextAreaElement)=>[el.selectionStart,el.selectionEnd])).toEqual([0,(await text.inputValue()).length]);
 await dialog.getByRole('button',{name:'Close sharing',exact:true}).click();await expect(dialog).not.toBeVisible();
 expect(await page.evaluate(()=>localStorage.getItem('how-many-beers:meal:v1'))).toBe(before);
});
