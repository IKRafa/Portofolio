const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s), root=document.documentElement;
function menu(v){root.classList.toggle('menu',v);$('#drawer').inert=!v;$('#open').setAttribute('aria-expanded',v);}
$('#open').onclick=()=>menu(true);
$('#close').onclick=$('#shade').onclick=()=>menu(false);
all('#drawer a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
$('#all').onclick=e=>{e.target.textContent=$('#certs').classList.toggle('open')?'Tutup':'Lihat semua';};
const box=$('#box'),pbox=$('#pbox');
const shut=d=>{d.classList.add('bye');setTimeout(()=>{d.close();d.classList.remove('bye');},240);};
all('.cert').forEach(a=>a.onclick=e=>{e.preventDefault();const i=box.querySelector('img');i.src=a.href;i.alt=a.dataset.t;box.showModal();});
box.onclick=e=>{if(e.target.tagName!=='IMG')shut(box);};
box.addEventListener('cancel',e=>{e.preventDefault();shut(box);});

const PROJECTS={
  framix:{
    title:'Framix',
    sub:'v0.5.0 · Rust · Windows & Android',
    icon:'https://cdn.jsdelivr.net/gh/IKRafa/Portofolio@main/framix.webp',
    desc:'Studio gambar, konverter media massal, dan YouTube downloader lokal untuk Windows 10/11 dan Android. Berjalan 100% lokal tanpa unggah ke server cloud.',
    feats:['Konverter Gambar & Media','Kompresor & Resize','Editor Non-Destruktif','Hapus Latar & Enhancer 2x','Watermark & YouTube Downloader'],
    desktop:'img/preview/framix-desktop.png',
    mobile:'img/preview/framix-mobile.jpg',
    win:'https://github.com/IKRafa/Framix/releases/download/v0.5.0/Framix-Setup.exe',
    apk:'https://github.com/IKRafa/Framix/releases/download/v0.5.0/Framix-Android.apk',
    repo:'https://github.com/IKRafa/Framix'
  },
  awanku:{
    title:'Awanku',
    sub:'v0.1.1 · Rust + Tauri v2 · Windows & Android',
    icon:'https://cdn.jsdelivr.net/gh/IKRafa/Portofolio@main/awanku.webp',
    desc:'Aplikasi kirim file dan folder lokal antar perangkat Windows dan Android dalam satu jaringan Wi-Fi atau hotspot, tanpa internet dan tanpa server cloud.',
    feats:['Deteksi Otomatis Wi-Fi','OTP 6 Digit (SPAKE2)','Enkripsi ChaCha20-Poly1305','Cek Hash BLAKE3','Kirim File & Folder (~3,24 MB)'],
    desktop:'img/preview/awanku-desktop.png',
    mobile:'img/preview/awanku-mobile.jpg',
    win:'https://github.com/IKRafa/awanku/releases/download/v0.1.1/Awanku_0.1.1_x64-setup.exe',
    apk:'https://github.com/IKRafa/awanku/releases/download/v0.1.1/Awanku_0.1.1_android.apk',
    repo:'https://github.com/IKRafa/awanku'
  }
};
const WIN_ICO='<svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M0 2.3 6.5 1.4v6.2H0V2.3zm7.4-1L16 0v7.6H7.4V1.3zM0 8.5h6.5v6.2L0 13.8V8.5zm7.4 0H16V16l-8.6-1.2V8.5z"/></svg>';
const APK_ICO='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.46 11.46 0 0 0-8.94 0L5.65 5.67c-.19-.29-.55-.38-.84-.22-.3.16-.42.54-.26.85l1.84 3.18C4.02 10.75 2.41 13.09 2 15.8h20c-.41-2.71-2.02-5.05-4.4-6.32zM7 13.75a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>';
let curId=null,preloaded=false;
function preloadAll(){
  if(preloaded)return;preloaded=true;
  Object.values(PROJECTS).forEach(p=>{[p.desktop,p.mobile].forEach(src=>{const i=new Image();i.src=src;});});
}
function loadProj(id,animate){
  const p=PROJECTS[id];if(!p||id===curId&&animate)return;
  const apply=()=>{
    curId=id;
    $('#picon').src=p.icon;$('#picon').alt=`Logo ${p.title}`;
    $('#pt').textContent=p.title;$('#psub').textContent=p.sub;$('#pdesc').textContent=p.desc;
    $('#pfeats').innerHTML=p.feats.map(f=>`<li>${f}</li>`).join('');
    $('#pdesk').src=p.desktop;$('#pdesk').alt=`Preview ${p.title} tampilan desktop`;
    $('#pmob').src=p.mobile;$('#pmob').alt=`Preview ${p.title} tampilan mobile`;
    all('.ptabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===id));
    const dl=$('#pdl');
    const btn=(url,cls,ico,label)=>url
      ?`<a href="${url}" class="${cls}" target="_blank" rel="noopener">${ico}${label}</a>`
      :`<span class="${cls} is-soon" title="Link GitHub segera ditambahkan">${ico}${label}</span>`;
    dl.innerHTML=btn(p.win,'win-btn',WIN_ICO,'Unduh Windows (.exe)')+btn(p.apk,'apk-btn liquid-glass-pill',APK_ICO,'Unduh Android (.apk)');
    $('#pmeta').innerHTML=`GitHub Releases · <a href="${p.repo}" target="_blank" rel="noopener">Lihat Repositori</a> · Windows SmartScreen: klik More info → Run anyway`;
  };
  if(!animate){apply();return;}
  const body=$('.pbody');
  body.classList.add('is-swap');
  setTimeout(()=>{apply();requestAnimationFrame(()=>body.classList.remove('is-swap'));},150);
}
all('.proj[data-p]').forEach(el=>el.onclick=()=>{preloadAll();loadProj(el.dataset.p,false);pbox.showModal();});
all('.ptabs button').forEach(b=>b.onclick=()=>loadProj(b.dataset.p,true));
$('.pclose').onclick=()=>shut(pbox);
pbox.onclick=e=>{if(e.target===pbox)shut(pbox);};
pbox.addEventListener('cancel',e=>{e.preventDefault();shut(pbox);});
addEventListener('scroll',()=>{$('.bar').classList.toggle('down',scrollY>20);},{passive:true});
if('IntersectionObserver' in window){
  root.classList.add('js');
  const show=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');show.unobserve(e.target);}}),{rootMargin:'0px 0px -30px'});
  all('main section:not(.hero) h2, main section:not(.hero) p, .proj, .sk, .chips li, .cert, #all, .about, .foot>div, .copy').forEach(el=>{el.classList.add('rv');el.style.setProperty('--d',([...el.parentElement.children].indexOf(el)%6)*.07+'s');show.observe(el);});
}

// menu aktif mengikuti posisi halaman
const parts=[...all('main section, footer')];let now;
function spy(){
  let id=parts[0].id;parts.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.45)id=s.id;});
  if(scrollY+innerHeight>=root.scrollHeight-4)id=parts[parts.length-1].id;
  if(id!==now){now=id;all('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));slide();}
}
function slide(){const a=$('.desk a.on'),i=$('#ind');if(a){i.style.width=a.offsetWidth+'px';i.style.transform=`translateX(${a.offsetLeft}px)`;}}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',()=>{spy();slide();});addEventListener('load',slide);spy();
