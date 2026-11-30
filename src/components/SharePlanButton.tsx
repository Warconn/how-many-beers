'use client';
import {useRef,useState} from 'react';
import type {Meal,PlannedTask} from '@/domain/meal';
import {formatMealPlanForShare} from '@/domain/sharePlan';
import Icon from './Icon';

export default function SharePlanButton({meal,timeline}:{meal:Meal;timeline:PlannedTask[]}){
 const dialog=useRef<HTMLDialogElement>(null),preview=useRef<HTMLTextAreaElement>(null);
 const [notice,setNotice]=useState(''),[snapshot,setSnapshot]=useState('');
 const fallback=(text:string)=>{setSnapshot(text);setNotice('');dialog.current?.showModal();};
 const copy=async()=>{
  try{
   if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');
   await navigator.clipboard.writeText(snapshot);setNotice('Plan copied. Ready to text!');
  }catch{
   setNotice('Select and copy your plan below.');preview.current?.focus();preview.current?.select();
  }
 };
 const share=async()=>{
  const text=formatMealPlanForShare(meal,timeline,Date.now());
  if(typeof navigator.share==='function'){
   try{await navigator.share({title:meal.name||'How Many Beers? meal plan',text});return;}
   catch(error){if(error&&typeof error==='object'&&'name' in error&&error.name==='AbortError')return;}
  }
  fallback(text);
 };
 return <div className="plan-share">
  <button type="button" className="link plan-share-trigger" onClick={()=>void share()}><Icon name="share"/>Share plan</button>
  <dialog ref={dialog} className="plan-share-dialog" aria-labelledby="share-plan-title">
   <div className="plan-share-dialog-heading"><h2 id="share-plan-title">Share plan</h2><button type="button" className="link plan-share-close" aria-label="Close sharing" onClick={()=>dialog.current?.close()}><Icon name="close"/></button></div>
   <p className="muted">Copy this snapshot into a message. Your plan stays unchanged.</p>
   <textarea ref={preview} aria-label="Plan text for manual copy" readOnly rows={8} value={snapshot}/>
   <button type="button" className="button primary" onClick={()=>void copy()}>Copy plan text</button>
   {notice&&<p role="status" className="muted small">{notice}</p>}
  </dialog>
 </div>;
}
