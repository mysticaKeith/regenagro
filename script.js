const el=id=>document.getElementById(id), menu=el('menu'), nav=el('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const fields=['source','weight','cost','output','confirmed','confirm'];
function clearResults(){el('yield').textContent='â€”';el('unit').textContent='â€”';}
el('scan').addEventListener('click',()=>{fields.forEach(id=>el(id).disabled=false);el('source').value='Sample farmer group';el('weight').value=100;el('cost').value=20000;el('output').value=25;el('confirmed').checked=false;clearResults();el('message').textContent='Sample data populated. Check the values, including the hypothetical output, then confirm.';el('source').focus();});
el('record').addEventListener('input',()=>{clearResults();el('message').textContent='Review and confirm the sample record to update the indicators.'});
el('record').addEventListener('submit',e=>{e.preventDefault();const weight=Number(el('weight').value),cost=Number(el('cost').value),output=Number(el('output').value);if(!el('confirmed').checked||weight<=0||output<0||output>weight||cost<0||!el('source').value.trim()){clearResults();el('message').textContent='Please check the values: source is required, output cannot exceed input weight, and costs must be non-negative.';return;}
el('yield').textContent=(100*output/weight).toFixed(1)+'%';el('unit').textContent=output?'UGX '+Math.round(cost/output).toLocaleString('en-UG'):'Not applicable';el('message').textContent='Sample record confirmed for this session. These are illustrative calculations, not measured outcomes.';});
el('reset').addEventListener('click',()=>{el('record').reset();fields.forEach(id=>el(id).disabled=true);clearResults();el('message').textContent='Simulate the scan to begin. No data is uploaded or permanently stored.';});
