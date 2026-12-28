'use strict';
const $=q=>document.querySelector(q),a=$('#a'),b=$('#b'),o=$('output'),mode=o.dataset.mode;
const f=n=>String(Math.round((n+Number.EPSILON)*100)/100);
function run(){
 let x=a.value.trim(),y=b.value.trim(),v=Number(x),w=Number(y);
 if(!x||!y||!a.validity.valid||!b.validity.valid){o.textContent='Check both entries before comparing.';return}
 if(x===a.defaultValue&&y===b.defaultValue){o.textContent=o.dataset.example;return}
 if(mode==='match'){o.textContent=x===y?'Same text. Verify the seller and option.':'Text differs. Check the original selection.';return}
 if(mode==='days'){const n=(b.valueAsNumber-a.valueAsNumber)/86400000;o.textContent=n<0?'Check the order of the dates.':n+' calendar day'+(n===1?'':'s')+' apart';return}
 if(!Number.isFinite(v+w)||v<0||w<0){o.textContent='Use nonnegative numbers.';return}
 let unit=o.dataset.unit;
 if(mode==='half'){o.textContent=f(v/2)+' cm flat. Difference from your hoodie: '+f(v/2-w)+' cm'}
 if(mode==='inch'){o.textContent=f(v*2.54)+' cm flat. New minus own: '+f(w-v*2.54)+' cm'}
 if(mode==='unit'){o.textContent=w>0&&Number.isInteger(w)?f(v/w)+' CNY per unit':'Enter a whole count of at least one.'}
 if(mode==='sum')o.textContent=f(v+w)+' '+unit+' subtotal';
 if(mode==='delta')o.textContent=f(Math.abs(w-v))+' '+unit+(w===v?' difference':w>v?' higher in the second entry':' lower in the second entry');
 if(mode==='volume')o.textContent='Volume '+f(v/6000)+' kg · scale '+f(w/1000)+' kg · higher value '+f(Math.max(v/6000,w/1000))+' kg';
 if(mode==='range')o.textContent=v>w?'Check the order of the limits.':v<=57&&57<=w?'57 cm is within the range.':'57 cm is outside this range.';
}
for(let e of [a,b])e.oninput=run;
$('#reset').onclick=()=>{a.value=a.defaultValue;b.value=b.defaultValue;run()};
$('#filter').oninput=e=>{let n=0;for(let item of document.querySelectorAll('.row')){item.hidden=!item.textContent.toLowerCase().includes(e.target.value.toLowerCase().trim());n+=!item.hidden}$('#total').textContent=n+' matching '+(n===1?'row':'rows')};
run();
