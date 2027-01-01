/* Room links for every multiplayer game: Invite.share() sends a link, Invite.open() greets whoever opens one. */
window.Invite=(()=>{
const TXT={id:{hi:'Kamu diundang main!',room:'Room',name:'Nama kamu',go:'Gabung sekarang',no:'Nanti saja',copied:'Link tersalin ✓',copy:'Salin link ini:'},
 en:{hi:'You are invited!',room:'Room',name:'Your name',go:'Join now',no:'Not now',copied:'Link copied ✓',copy:'Copy this link:'}};
const el=(tag,css,text,par)=>{const e=document.createElement(tag);e.style.cssText=css;if(text)e.textContent=text;if(par)par.appendChild(e);return e};
const link=(code,param='room')=>location.origin+location.pathname+'?'+param+'='+encodeURIComponent(code);
async function share(btn,{title,text,code,param,lang='id'}){
 const url=link(code,param);
 if(navigator.share)try{await navigator.share({title,text,url});return}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text+'\n'+url);const old=btn.textContent;btn.textContent=TXT[lang].copied;setTimeout(()=>{btn.textContent=old},1800)}
 catch(e){prompt(TXT[lang].copy,url)}}
function open({title,param='room',len,name='',max=12,lang='id',join}){
 const code=(new URLSearchParams(location.search).get(param)||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==len)return false;
 const t=TXT[lang],font='font-family:system-ui,sans-serif;box-sizing:border-box;',b=font+'display:block;width:100%;margin:10px 0 0;border:0;border-radius:14px;padding:14px;font-size:17px;font-weight:800;cursor:pointer;';
 const bg=el('div',font+'position:fixed;inset:0;z-index:99;background:#06141ccc;display:flex;align-items:center;justify-content:center;padding:20px',null,document.body);bg.id='invite';bg.setAttribute('role','dialog');bg.setAttribute('aria-label',t.hi);
 const f=el('form',font+'width:100%;max-width:340px;background:#fffaf0;color:#1d2b33;border-radius:22px;padding:22px 20px;text-align:center;box-shadow:0 20px 60px #000a',null,bg);
 el('div','font-size:44px;line-height:1.1','🎟️',f);el('div',font+'font-size:22px;font-weight:900;margin-top:6px',t.hi,f);el('div',font+'font-size:15px;margin:4px 0 2px',title,f);
 el('div',font+'font-size:30px;font-weight:900;letter-spacing:6px;color:#c8481f;margin-bottom:12px',code,f);
 const n=el('input',font+'width:100%;border:2px solid #d8cfb8;border-radius:12px;padding:12px;font-size:17px;background:#fff;color:#1d2b33;text-align:center;margin:0',null,f);n.maxLength=max;n.placeholder=t.name;n.setAttribute('aria-label',t.name);n.value=name;
 const go=el('button',b+'background:#1f8f55;color:#fff;box-shadow:0 4px 0 #12613a',t.go,f);go.type='submit';const no=el('button',b+'background:none;color:#5b6870;font-size:14px;padding:8px;box-shadow:none',t.no,f);no.type='button';
 for(const ev of['keydown','keyup','pointerdown','pointerup','touchstart','touchend','mousedown','click'])bg.addEventListener(ev,e=>e.stopPropagation());
 no.onclick=()=>{bg.remove();history.replaceState(null,'',location.pathname)};
 f.onsubmit=e=>{e.preventDefault();const v=n.value.trim();if(!v){n.focus();return}n.blur();bg.remove();join(v,code)};
 return true}
return{share,open,link}})();
