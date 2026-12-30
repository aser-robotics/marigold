
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const toggle=$('.toggle');
toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',$('.links').classList.toggle('open')));
all('.filters button').forEach(b=>b.addEventListener('click',()=>{
  all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  all('.item').forEach(i=>i.hidden=b.dataset.f!=='all'&&i.dataset.c!==b.dataset.f);
}));
// Open/closed badge. Hours: [open, close] by day, Sunday first; null = closed.
const status=$('#status');
if(status){
  const hours=[[8,14],null,[7,15],[7,15],[7,15],[7,15],[8,14]];
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
  const h=hours[['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(parts.weekday)],now=+parts.hour + parts.minute/60;
  status.textContent=h&&now>=h[0]&&now<h[1]?'We’re open now':'We’re closed right now';
}
const form=$('#order');
if(form){
  const d=new Date();d.setDate(d.getDate()+2);
  form.date.min=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(new Date(form.date.value+'T12:00').getDay()===1){$('#msg').textContent='We’re closed Mondays. Please choose another pickup day.';return}
    const body=`Name: ${form.who.value}\nPhone: ${form.phone.value}\nPickup: ${form.date.value}\n\n${form.details.value}`;
    location.href=`mailto:hello@marigoldandcrumb.example?subject=${encodeURIComponent('Pre-order request')}&body=${encodeURIComponent(body)}`;
    $('#msg').textContent='Your email app should open. Press send there to finish your request.';
  });
}
