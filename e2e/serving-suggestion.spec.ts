import {test,expect} from '@playwright/test';
test.use({timezoneId:'UTC'});
for(const delay of [0,250])test(`accept suggested serving time with ${delay}ms clock advance`,async({page})=>{
 await page.clock.install({time:new Date('2026-11-22T11:59:59.900Z')});await page.clock.pauseAt(new Date('2026-11-22T12:00:59.900Z'));
 await page.goto('/');await page.getByRole('button',{name:/Plan a cook/}).click();await page.getByLabel('Serve date and time',{exact:true}).fill('2026-11-22T11:00');
 await page.getByRole('button',{name:'Choose a template',exact:true}).click();await page.getByRole('button',{name:'Add grilled beer-bath brats',exact:true}).click();await page.getByRole('button',{name:'Add to meal',exact:true}).click();
 const serving=page.getByRole('region',{name:'Serving plan'});await expect(serving).toContainText('Estimated meal ready');
 if(delay)await page.clock.fastForward(delay);
 await serving.getByRole('button',{name:/^Use /}).click();
 await expect(serving).not.toContainText('Estimated meal ready');await expect(serving.getByRole('button',{name:/^Use /})).toHaveCount(0);
 const accepted=delay?'2026-11-22T14:47':'2026-11-22T14:46';
 expect(await page.getByLabel('Serve date and time',{exact:true}).inputValue()).toBe(accepted);
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('how-many-beers:meal:v1')!));expect(saved.events??[]).toEqual([]);expect(saved.completed).toEqual({});
 await page.reload();await page.getByRole('button',{name:/Resume planning/}).click();await expect(serving).not.toContainText('Estimated meal ready');expect(await page.getByLabel('Serve date and time',{exact:true}).inputValue()).toBe(accepted);
});
