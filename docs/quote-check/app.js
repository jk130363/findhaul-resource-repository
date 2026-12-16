'use strict';
const byId=id=>document.getElementById(id);
const rows=Object.entries(sourceRows).flatMap(([brand,items])=>items.map(item=>({...item,brand})));
const ref=new Map(rows.map(r=>[r.item,r]));
const money=value=>(value/100).toFixed(2);
const blank=()=>({item:'',values:['','','']});
let quotes=[blank(),blank()], size=10;
const key='findhaul.quotes.v1';
try{
  const raw=JSON.parse(localStorage.getItem(key));
  if(Array.isArray(raw)&&raw.length===2&&raw.every(q=>q&&(!q.item||ref.has(q.item))&&Array.isArray(q.values)&&q.values.length===3&&q.values.every(v=>typeof v==='string'))) quotes=raw;
}catch{}
function element(name,parent,text,style){
  const el=document.createElement(name);
  if(text)el.textContent=text;
  if(style)el.className=style;
  parent.append(el);
  return el;
}
function recalculate(){
  const values=quotes.map(q=>total(q.values));
  values.forEach((t,i)=>{byId('sum'+i).textContent=t===null?'Total pending':'CNY '+money(t)});
  let message='Enter the two quotes to compare.';
  if(values.every(x=>x!==null)){
    const delta=values[0]-values[1];
    message=delta===0?'The totals match.':(delta<0?'A':'B')+' costs CNY '+money(Math.abs(delta))+' less.';
  }
  byId('answer').textContent=message;
  try{
    if(quotes.every(q=>!q.item&&q.values.every(v=>!v)))localStorage.removeItem(key);
    else localStorage.setItem(key,JSON.stringify(quotes));
  }catch{byId('local').textContent='Storage unavailable. Entries last for this visit only.'}
}
function compare(){
  byId('quotes').replaceChildren();
  quotes.forEach((q,i)=>{
    const col=element('div',byId('quotes'));
    const item=ref.get(q.item), tag='AB'[i];
    const title=element('div',col,'','slot');
    element('b',title,tag+' · '+(item?item.type:'Custom'));
    if(item){
      element('span',title,item.brand+' · ');
      const link=element('a',title,item.item);link.href=item.record;
      element('div',title,'Start CNY '+item.price.toFixed(2));
    }else element('span',title,'Select a record or enter your own figures.');
    ['Item quote','Shipping','Other fees'].forEach((name,j)=>{
      const label=element('label',col,name);
      const field=element('input',label);
      field.setAttribute('aria-label',tag+' '+name);
      field.inputMode='decimal';field.placeholder='—';field.value=q.values[j];
      field.oninput=()=>{
        q.values[j]=field.value;
        field.setAttribute('aria-invalid',String(!!field.value&&cents(field.value)===null));
        recalculate();
      };
    });
    const output=element('output',col);output.id='sum'+i;
  });
  recalculate();
}
function show(reset=true){
  if(reset){size=10;byId('list').scrollTop=0}
  const query=byId('search').value, limit=byId('limit').value, brand=byId('brand').value;
  const result=rows.filter(r=>(!brand||r.brand===brand)&&matches(r,query,limit));
  byId('count').textContent=limit.trim()&&cents(limit)===null?'Enter a non-negative price with up to two decimals.':result.length+' of 200 listings · starting prices in CNY';
  byId('list').replaceChildren();
  for(const r of result.slice(0,size)){
    const card=element('div',byId('list'),'','row');
    const info=element('div',card);
    element('strong',info,r.type+' · '+r.price.toFixed(2));
    element('span',info,r.brand+' · '+r.item);
    element('span',info,'Seller '+r.seller);
    quotes.forEach((q,i)=>{
      const select=element('button',card,'AB'[i]);
      select.setAttribute('aria-label','Use '+r.item+' for quote '+'AB'[i]);
      select.setAttribute('aria-pressed',String(q.item===r.item));
      select.onclick=()=>{
        if(q.item!==r.item){
          if(q.values.some(v=>v)&&!window.confirm('Replace quote '+'AB'[i]+' and clear its figures?'))return;
          quotes[i]={...blank(),item:r.item};
          compare();show(false);
        }
        byId('compare').scrollIntoView({block:'start'});
      };
    });
  }
  byId('more').hidden=result.length<=size;
}
['brand','search','limit'].forEach(id=>byId(id).oninput=()=>show());
byId('more').onclick=()=>{size+=10;show(false)};
byId('clear').onclick=()=>{quotes=[blank(),blank()];compare();show(false)};
compare();show();
