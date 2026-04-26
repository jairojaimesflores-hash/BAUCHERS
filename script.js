const MONTHS=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const MONTHS_S=['ene.','feb.','mar.','abr.','may.','jun.','jul.','ago.','sep.','oct.','nov.','dic.'];
const MONTHS_P=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
let cur='lemon';

function setStyle(s){
  cur=s;
  document.getElementById('tab-l').className='tab'+(s==='lemon'?' t-lemon':'');
  document.getElementById('tab-y').className='tab'+(s==='yape'?' t-yape':'');
  document.getElementById('tab-p').className='tab'+(s==='plin'?' t-plin':'');
  document.getElementById('preview-lemon').classList.toggle('hidden',s!=='lemon');
  document.getElementById('preview-yape').classList.toggle('hidden',s!=='yape');
  document.getElementById('preview-plin').classList.toggle('hidden',s!=='plin');
  document.getElementById('ex-lmsg').classList.toggle('hidden',s!=='lemon');
  document.getElementById('ex-ymsg').classList.toggle('hidden',s!=='yape');
  document.getElementById('ex-ysec').classList.toggle('hidden',s!=='yape');
  document.getElementById('ex-pmsg').classList.toggle('hidden',s!=='plin');
  document.getElementById('ex-pcuenta').classList.toggle('hidden',s!=='plin');
  const btn=document.getElementById('btn-main');
  btn.className='btn-gen '+(s==='lemon'?'btn-lemon':s==='yape'?'btn-yape':'btn-plin');
}

function gen(){
  const name  =document.getElementById('f-name').value||'Destinatario';
  const amountNum=parseFloat(document.getElementById('f-amount').value||0);
  const amount=amountNum.toFixed(2);
  const dest  =document.getElementById('f-dest').value;
  const phone =document.getElementById('f-phone').value||'000';
  const op    =document.getElementById('f-op').value||'—';
  const date  =document.getElementById('f-date').value;
  const time  =document.getElementById('f-time').value||'00:00';

  if(cur==='lemon'){
    document.getElementById('lv-msg').textContent=document.getElementById('f-lmsg').value||'¡Lemoneaste!';
    document.getElementById('lv-num').textContent=amount;
    document.getElementById('lv-name').textContent=name;
    document.getElementById('lv-date').textContent=date + ' - ' + time;
    document.getElementById('lv-phone').textContent='*'+phone.slice(-3);
    document.getElementById('lv-dest').textContent=dest;
    document.getElementById('lv-op').textContent=op;
    anim('lemon-anim');
  } else if(cur==='yape'){
    document.getElementById('yv-msg').textContent=document.getElementById('f-ymsg').value||'¡Yapeaste!';
    const amountYape=amountNum%1===0?amountNum.toString():amount;
    document.getElementById('yv-num').textContent=amountYape;
    document.getElementById('yv-name').textContent=name;
    document.getElementById('yv-date').textContent=date;
    document.getElementById('yv-time').textContent=time;
    document.getElementById('yv-phone').textContent='*** *** '+phone.slice(-3);
    document.getElementById('yv-dest').textContent=dest;
    document.getElementById('yv-op').textContent=op;
    const sec=document.getElementById('f-ysec').value||'000';
    document.getElementById('yv-d1').textContent=sec[0]||'0';
    document.getElementById('yv-d2').textContent=sec[1]||'0';
    document.getElementById('yv-d3').textContent=sec[2]||'0';
    anim('yape-anim');
  } else {
    document.getElementById('pv-num').textContent=amount;
    document.getElementById('pv-name').textContent=name;
    document.getElementById('pv-dest').textContent=dest;
    document.getElementById('pv-date').textContent=date + ' - ' + time;
    document.getElementById('pv-op').textContent=op;
    anim('plin-anim');
  }
}

function anim(id){
  const el=document.getElementById(id);
  el.classList.remove('popped');void el.offsetWidth;el.classList.add('popped');
}

function download(){
  const ids={lemon:'lemon-capture',yape:'yape-capture',plin:'plin-capture'};
  const animIds={lemon:'lemon-anim',yape:'yape-anim',plin:'plin-anim'};
  const bgs={lemon:'#000000',yape:'#742284',plin:'#F4F4F4'};

  // Quitamos la animación para que no se mueva el texto durante la foto
  const currentAnimEl = document.getElementById(animIds[cur]);
  currentAnimEl.classList.remove('popped');

  setTimeout(() => {
    html2canvas(document.getElementById(ids[cur]),{
      backgroundColor:bgs[cur],scale:3,useCORS:true,logging:false
    }).then(c=>{
      const a=document.createElement('a');
      a.download='baucher_'+cur+'.png';
      a.href=c.toDataURL('image/png');a.click();
      currentAnimEl.classList.add('popped'); // Regresamos la animación
    });
  }, 50);
}

function copyTxt(btn){
  const txt=`✅ COMPROBANTE GENERADO`;
  navigator.clipboard.writeText(txt).then(()=>{
    btn.textContent='✓ ¡Copiado!';
    setTimeout(()=>btn.textContent='Copiar datos',2000);
  });
}

// init
document.getElementById('f-date').value=new Date().toISOString().split('T')[0];
gen();