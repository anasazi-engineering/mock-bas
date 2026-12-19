'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const url = window.FORTEVIQ_CONFIG?.adminUrl;
  if (url) document.querySelectorAll('[data-admin]').forEach(a => { a.href = url; });
  document.getElementById('year').textContent = new Date().getFullYear();
  const data = {
    all: { title:'Portfolio overview', equipment:128, online:125, alerts:3, chart:'Average zone temperature', unit:'°F · Last 24h', scale:[76,72,68], values:[70,71,70.5,71,72,73,73.4,72,72.8,74,73.2,72], rows:[['AHU-03','High supply temp','warn'],['Walk-in 02','Normal','good'],['North Campus RTU-07','Online','good']] },
    office: { title:'North Campus', equipment:48, online:47, alerts:1, chart:'Zone temperature', unit:'°F · Last 24h', scale:[78,74,70], values:[71,72,72,72.4,73,74,74.7,73.5,75,76,74.9,74], rows:[['AHU-03','High supply temp','warn'],['RTU-07','Online','good'],['Zone 214','Review','warn']] },
    retail: { title:'Retail Center', equipment:42, online:41, alerts:1, chart:'Sales floor temperature', unit:'°F · Last 24h', scale:[76,72,68], values:[69,70,71,72,72,74,73,72,72,73,72,71], rows:[['RTU-01','Online','good'],['Case 08','Sensor stale','warn'],['Walk-in 02','Normal','good']] },
    cold: { title:'Cold Storage', equipment:38, online:37, alerts:1, chart:'Walk-in temperature', unit:'°F · Last 24h', scale:[48,40,32], values:[35,36,35,36,37,41,45,42,38,37,36,35], rows:[['Walk-in 01','Temp excursion','warn'],['Walk-in 02','Normal','good'],['Door 03','Closed','good']] }
  };
  const el = id => document.getElementById(id);
  function draw(values,scale){
    const c = el('trend-canvas'), ctx = c.getContext('2d'), w=c.width,h=c.height;
    const pts=values.map((v,i)=>[i*w/(values.length-1),h-(v-scale[2])/(scale[0]-scale[2])*h]);
    ctx.clearRect(0,0,w,h);
    ctx.beginPath();ctx.moveTo(0,h);pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.lineTo(w,h);ctx.closePath();ctx.fillStyle='rgba(37,99,235,.11)';ctx.fill();
    ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle='#2563EB';ctx.lineWidth=3;ctx.lineJoin='round';ctx.stroke();
  }
  function render(){
    const d=data[el('site-selector').value];
    el('site-title').textContent=d.title;
    ['equipment','online','alerts'].forEach(k=>{el('metric-'+k).textContent=d[k]});
    el('chart-title').textContent=d.chart;el('chart-unit').textContent=d.unit;
    ['high','mid','low'].forEach((k,i)=>{el('chart-'+k).textContent=d.scale[i]+'°'});
    el('trend-summary').textContent='Simulated temperature ranges from '+Math.min(...d.values)+' to '+Math.max(...d.values)+' degrees Fahrenheit over 24 hours.';
    const rows=el('equipment-list');rows.replaceChildren();
    d.rows.forEach(([label,status,color])=>{const row=document.createElement('div');row.className='equip-row';const a=document.createElement('span'),b=document.createElement('span');a.textContent=label;b.textContent=status;b.className=color;row.append(a,b);rows.append(row)});
    draw(d.values,d.scale);
  }
  el('site-selector').addEventListener('change',render);render();
  document.querySelectorAll('#site-nav a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const drawer=document.getElementById('site-nav');if(drawer.classList.contains('show')&&window.bootstrap?.Offcanvas) window.bootstrap.Offcanvas.getInstance(drawer)?.hide();}));
});
