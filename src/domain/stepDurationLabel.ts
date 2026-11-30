import type {PlannedTask} from './meal';
import {formatDuration} from './stepTiming';
import type {LivePhase} from './phaseForecast';
/** Name the authored interval, rather than implying its start action takes hours. */
export function stepDurationLabel(task:PlannedTask,minutes:number,phase?:LivePhase){
 const start=task.templateStage?.startLabel;
 const interval=start==='Begin refrigerated drying'?'Refrigerated drying':start==='Begin refrigerated brining'?'Refrigerated brining':start==='Begin refrigerated thawing'?'Refrigerator thawing':phase?.stage==='preheating'?'Preheating':task.templateStage?.kind==='rest'||phase?.stage==='holding'?'Rest / holding':null;
 return interval?`${interval} estimate ${formatDuration(minutes)}`:`Estimated ${formatDuration(minutes)}`;
}
