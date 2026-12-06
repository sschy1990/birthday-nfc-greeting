'use strict';
const DEFAULT = '愿你的生活像蛋糕一样甜，像气球一样缤纷。新的一岁，被爱包围，快乐加倍！';
const $ = id => document.getElementById(id);
let data = { name: '', message: DEFAULT }, toastTimer;
function readLink() {
  const p = new URLSearchParams(location.hash.slice(1));
  data = { name: (p.get('name') || '').slice(0,20), message: (p.get('message') || DEFAULT).slice(0,160) };
  render();
}
function render() { $('recipient').textContent = data.name ? '亲爱的 ' + data.name : '致今天最特别的你'; $('message').textContent = data.message; }
function shareUrl() {
  const url = new URL(location.href); url.search = '';
  url.hash = data.name || data.message !== DEFAULT ? new URLSearchParams(data).toString() : '';
  return url.href;
}
function toast(message) { clearTimeout(toastTimer); $('toast').textContent = message; $('toast').hidden = false; toastTimer = setTimeout(() => $('toast').hidden = true, 2800); }
function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const host = $('confetti'); host.replaceChildren();
  for(let i=0;i<65;i++) { const p=document.createElement('i'); p.className='paper'; p.style.left=Math.random()*100+'%'; p.style.background=['#de6b95','#e9b857','#96cabe','#ad8ac7'][i%4];p.style.animationDelay=Math.random()*.7+'s';p.style.setProperty('--drift',(Math.random()-.5)*180+'px');host.append(p); }
  setTimeout(()=>host.replaceChildren(),4000);
}
$('open').onclick = () => { $('welcome').hidden=true; $('card').hidden=false; window.scrollTo(0,0); celebrate(); };
$('wish').onclick = () => { $('wish-status').textContent='心愿已悄悄收好，愿美好如约而至。'; $('wish').textContent='再许一个心愿'; celebrate(); };
$('edit').onclick = () => { $('name').value=data.name; $('greeting').value=data.message; $('editor').showModal(); };
$('close').onclick = () => $('editor').close();
$('edit-form').onsubmit = event => { event.preventDefault(); data={name:$('name').value.trim().slice(0,20),message:$('greeting').value.trim().slice(0,160)||DEFAULT};render();history.replaceState(null,'',shareUrl());$('editor').close();toast('专属祝福已保存到当前网址'); };
async function copyLink() {
  try { await navigator.clipboard.writeText(shareUrl()); toast('网址已复制，可以分享或写入 NFC 标签'); }
  catch { $('link-text').value=shareUrl();$('link-dialog').showModal();$('link-text').focus();$('link-text').select(); }
}
$('copy').onclick=copyLink;
$('link-close').onclick=()=>$('link-dialog').close();
$('share').onclick=async()=>{
  if(navigator.share){try{await navigator.share({title:(data.name?data.name+'，':'')+'生日快乐',url:shareUrl()});return;}catch(error){if(error.name==='AbortError')return;}}
  await copyLink();
};
window.addEventListener('hashchange',readLink);
readLink();
