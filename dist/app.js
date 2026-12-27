const cards = [
  { id:'normal', label:'NORMAL', name:'ノーマル', message:'世界で一番最高なクリスマスを。', color:'#d6b979' },
  { id:'rare', label:'RARE', name:'レア', message:'世界で一番最高なクリスマスを。', color:'#b7cfff' },
  { id:'super-rare', label:'SUPER RARE', name:'スーパーレア', message:'世界で一番最高なクリスマスを。', color:'#ffd36e' }
];
function pickCard(value) { return cards[value < 0.5 ? 0 : value < 0.8 ? 1 : 2]; }
const drawButton=document.querySelector('#draw'), portrait=document.querySelector('#portrait'), card=document.querySelector('#card'), save=document.querySelector('#save');
let busy=false;
async function draw(){
  if(busy)return; busy=true; drawButton.disabled=true; save.hidden=true;
  card.classList.remove('revealed'); portrait.hidden=true;
  document.querySelector('#badge').textContent='✧';
  document.querySelector('#message').textContent='あなたのカードをお届けしています…';
  document.querySelector('#error').textContent='';
  const selected=pickCard(Math.random());
  const src=`assets/${selected.id}.png`;
  try {
    const img=new Image();
    const loaded=new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;});
    img.src=src;
    await Promise.all([loaded,new Promise(resolve=>setTimeout(resolve,650))]);
    portrait.src=src;portrait.alt=`クリスマスカード：${selected.name}`;portrait.hidden=false;
    document.documentElement.style.setProperty('--accent',selected.color);
    document.querySelector('#badge').textContent=`✧ ${selected.label}`;
    document.querySelector('#message').textContent=selected.message;
    card.classList.add('revealed');
    save.href=src;save.download=`christmas-card-${selected.id}.png`;save.hidden=false;
  } catch {
    document.querySelector('#message').textContent='カードを読み込めませんでした。';
    document.querySelector('#error').textContent='通信環境をご確認のうえ、もう一度お試しください。';
  } finally { busy=false;drawButton.disabled=false; }
}
drawButton.addEventListener('click',draw);
for(let i=0;i<24;i++){const flake=document.createElement('i');flake.style.cssText=`left:${Math.random()*100}%;animation-duration:${12+Math.random()*20}s;animation-delay:-${Math.random()*32}s`;document.querySelector('.snow').append(flake);}
draw();
