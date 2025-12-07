(function(){
  'use strict';
  const STORAGE_KEY = 'aciertosSummary';
  const OPS = ['suma','resta','multiplicacion','division'];

  function getObj(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      OPS.forEach(k=>{ if(!(k in obj)) obj[k]=0 });
      return obj;
    }catch(e){ return {suma:0,resta:0,multiplicacion:0,division:0}; }
  }
  function saveObj(o){ localStorage.setItem(STORAGE_KEY, JSON.stringify(o)); }
  function getTotal(){ const o = getObj(); return OPS.reduce((s,k)=>s + (Number(o[k])||0),0); }

  function renderPanel(){ const panel = document.getElementById('aciertosPanel'); if(!panel) return; const o=getObj(); panel.querySelector('#aci_suma').textContent = o.suma; panel.querySelector('#aci_resta').textContent = o.resta; panel.querySelector('#aci_mul').textContent = o.multiplicacion; panel.querySelector('#aci_div').textContent = o.division; panel.querySelector('#aci_total').textContent = getTotal(); }

  function addAcierto(op){ const o = getObj(); if(!OPS.includes(op)) return; o[op] = (Number(o[op])||0) + 1; saveObj(o); renderPanel(); }
  function resetAciertos(){ localStorage.removeItem(STORAGE_KEY); renderPanel(); }

  function createPanel(){ if(document.getElementById('aciertosPanel')) return; const panel = document.createElement('div'); panel.id='aciertosPanel'; panel.className='aciertos-panel'; panel.innerHTML = `
    <div class="ap-head">📊 Aciertos</div>
    <div class="ap-body">
      <div class="chip ap-item">Suma: <span id="aci_suma">0</span></div>
      <div class="chip ap-item">Resta: <span id="aci_resta">0</span></div>
      <div class="chip ap-item">Mult.: <span id="aci_mul">0</span></div>
      <div class="chip ap-item">Div.: <span id="aci_div">0</span></div>
    </div>
    <div class="ap-footer">
      <strong>Total: <span id="aci_total">0</span></strong>
      <button id="resetAci" class="btn secondary" style="margin-left:auto;padding:6px 8px;font-size:12px">Reset</button>
    </div>
  `;
  // Detectar página: si es index.html, poner dentro del container; si no, poner en fixed
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const container = document.querySelector('.container');
  if(page === 'index.html' && container){
    container.appendChild(panel);
    panel.classList.add('aciertos-panel-inline');
  } else {
    document.body.appendChild(panel);
    panel.classList.add('aciertos-panel-fixed');
  }
  document.getElementById('resetAci').addEventListener('click', function(){ if(confirm('¿Borrar aciertos de todas las operaciones?')) resetAciertos(); });
 }

  // Public init: crea y renderiza el panel. currentOp es opcional.
  window.initAciertosPanel = function(currentOp){ try{ createPanel(); renderPanel(); }catch(e){ console.error(e); } };
  window.addAcierto = function(op){ try{ addAcierto(op); }catch(e){ console.error(e); } };
  window.resetAciertos = resetAciertos;

})();
