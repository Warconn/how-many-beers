import type {Meal,PlannedTask} from '@/domain/meal';
import type {LivePhase} from '@/domain/phaseForecast';
import {dishActivityStatuses} from '@/domain/dishActivityStatuses';

/** Read-only context; checklist and shared guide remain the only action surfaces. */
export default function DishActivitySummary({meal,tasks,phases}:{meal:Meal;tasks:PlannedTask[];phases?:LivePhase[]}){
 if(meal.dishes.length<2)return null;
 return <dl className="dish-activity-summary" aria-label="Dish activity status">
  {dishActivityStatuses(meal,tasks,phases).map(d=><div key={d.id}><dt>{d.name}</dt><dd>{d.status}</dd></div>)}
 </dl>;
}
