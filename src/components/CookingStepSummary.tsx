import type {PlannedTask} from '@/domain/meal';
import type {StepForecast} from '@/domain/cookForecast';
import {physicalPhase} from '@/domain/physicalPhase';
import {stepDurationLabel} from '@/domain/stepDurationLabel';
import {stepTimingCue} from '@/domain/stepTimingCue';
import StepForecastTime from './StepForecastTime';
import type {LivePhase} from '@/domain/phaseForecast';
import {activityStatus} from '@/domain/activities';
/** Display-only shortening; remaining authored instructions stay available in Step details. */
export function cookingTitle(title:string):string{
 const first=title.match(/^.*?[.!?](?:\s|$)/)?.[0].trim()??title;
 return first.replace(/\s*\([^)]*\b(?:minutes?|mins?|hours?|hrs?)\)\.?/ig,'').replace(/\.$/,'');
}
export function cookingInstructions(task:PlannedTask):string{
 const first=task.title.match(/^.*?[.!?](?:\s|$)/)?.[0].trim()??task.title;
 return task.instructions===task.title?task.title.slice(first.length).trim():task.instructions.startsWith(task.title)?task.instructions.slice(task.title.length).trim():task.instructions;
}
export function cookingInstruction(task:PlannedTask,rest:boolean):string{
 const instructions=cookingInstructions(task);
 if(!instructions||instructions==='Imported recipe step. Confirm instructions and timing.')return '';
 if(rest){
  const safety=instructions.match(/[^.!?]*(?:140°F|safe holding)[^.!?]*[.!?]?/i)?.[0].trim();
  if(safety)return safety;
 }
 const safety=instructions.match(/[^.!?]*(?:keep refrigerated|140°F|at least 165°F|never thaw|avoid washing|raw poultry separate)[^.!?]*[.!?]?/i)?.[0].trim();
 const excerpt=task.recipeOrder!==undefined?instructions:instructions.match(/^.*?[.!?](?:\s|$)/)?.[0].trim()??instructions;
 const concise=excerpt.length>200?excerpt.slice(0,197).replace(/\s+\S*$/,'')+'…':excerpt;
 return safety&&!concise.includes(safety)?concise+' '+safety:concise;
}
export default function CookingStepSummary({task,forecast,activePhase,now=Date.now(),onEditTime,completedAt}:{completedAt?:string;onEditTime?:()=>void;now?:number;task:PlannedTask;forecast?:StepForecast;activePhase?:LivePhase}){
 const phase=forecast?.template?.kind,rest=phase==='rest',condition=task.isCondition&&!physicalPhase(task);
 const minutes=forecast?.template?.minutes??task.durationMinutes;
 const instruction=cookingInstruction(task,rest);
 const timing:StepForecast=forecast??{start:task.scheduledAt,finish:null,status:"planned"};
 return <>
  <div className="between"><strong>{cookingTitle(task.title)}</strong></div>
  <p className="task-dish">{task.dishName}</p>
  {activePhase?.startTaskId===task.id&&activityStatus(activePhase)&&<p className="inline-activity-status">{activityStatus(activePhase)}</p>}
  <p className="cooking-step-when">{onEditTime&&stepTimingCue(task,forecast,now).label==='Planned start'?<button type="button" className="link planned-time-button" aria-label={'Change planned time: '+task.title} onClick={onEditTime}><StepForecastTime task={task} completedAt={completedAt} now={now} forecast={timing} part="start" simple/></button>:<><StepForecastTime task={task} completedAt={completedAt} now={now} forecast={timing} part="start" simple/>{onEditTime&&<button type="button" className="link edit-planned-time" onClick={onEditTime}>Change planned time</button>}</>}</p>
  {!condition&&instruction&&<p className="muted small">{instruction}</p>}
  {!condition&&task.title!=='Hold until serving'&&<p className="cooking-step-timing">
    {minutes!=null&&<span>{stepDurationLabel(task,minutes,activePhase)}</span>}
    {forecast?.finish&&forecast.status!=='overdue'?<StepForecastTime forecast={forecast} part="finish" simple/>:forecast?.status==='overdue'?<span>Estimate elapsed. Check progress.</span>:forecast?.status==='blocked'?<span>Waiting for the previous action</span>:minutes==null?<span>{task.id.endsWith(':serve')?'Serve when ready':'Time not estimated'}</span>:<span>Finish time not available</span>}
  </p>}
 </>;
}
