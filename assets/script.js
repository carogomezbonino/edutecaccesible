document.addEventListener('DOMContentLoaded', function(){
  const toggle=document.querySelector('.menu-toggle');
  const menu=document.querySelector('.site-nav ul');
  if(toggle && menu){
    toggle.addEventListener('click',()=>{
      const open=menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const form=document.querySelector('[data-checklist]');
  if(form){
    const boxes=Array.from(form.querySelectorAll('input[type="checkbox"]'));
    const fill=document.querySelector('.progress-fill');
    const text=document.querySelector('.progress-text');
    const btnAll=document.querySelector('[data-check-all]');
    const btnReset=document.querySelector('[data-reset-all]');
    const update=()=>{
      const checked=boxes.filter(b=>b.checked).length;
      const total=boxes.length || 1;
      const percent=Math.round((checked/total)*100);
      if(fill) fill.style.width=percent+'%';
      if(text) text.textContent=`${checked} de ${total} completados (${percent}%)`;
    };
    boxes.forEach(b=>b.addEventListener('change',update));
    if(btnAll){
      btnAll.addEventListener('click',()=>{ boxes.forEach(b=>b.checked=true); update(); });
    }
    if(btnReset){
      btnReset.addEventListener('click',()=>{ boxes.forEach(b=>b.checked=false); update(); });
    }
    update();
  }
});
