const $=id=>document.getElementById(id);
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const SPEED=location.hash==='#fast'?.12:1;
const wait=ms=>new Promise(r=>setTimeout(r,ms*SPEED));
const rp=v=>(v<0?'-':'')+(Math.abs(v)>=1000?'Rp'+(Math.abs(v)/1000).toFixed(2).replace('.',',')+' M':'Rp'+Math.abs(Math.round(v))+' jt');
const BIRTH=[
 ['👑','Anak Sultan','Kolam renang ada, waktu papa nggak ada',500,8],
 ['🗂️','Anak PNS','Hidup tertata, cicilan juga',80,11],
 ['🏪','Anak Warung','Dari kecil jago ngitung kembalian',30,11],
 ['🌾','Anak Petani','Sawah luas, sinyal tipis',20,12],
 ['💪','Sulung Tulang Punggung','Umur 7 udah disuruh ngalah',0,13],
 ['🏗️','Anak Kontraktor','Rezeki ikut musim proyek',200,9],
 ['👩‍🏫','Anak Guru','PR diperiksa dua kali',50,12],
 ['⚓','Anak Pelaut','Oleh-oleh banyak, ketemu jarang',150,9],
 ['🛵','Anak Ojol','Hafal semua jalan tikus',10,12]];
const CIRCLE=[
 ['📚','Si Ambis','ambis'],['☕','Si Nongkrong','nongkrong'],['🤝','Anak Orang Dalam','relasi'],['💸','Si Tukang Ngutang','ngutang'],['📦','Si MLM','mlm'],['🎮','Si Mabar','mabar'],['🎤','Si Eksis','eksis'],['🧾','Si Perhitungan','hemat'],['🙏','Si Alim','alim']];
const EVENTS=[
 ['💌 Nikahan mantan','Datang, amplop, senyum. Kuat.',-3,-2],['🎁 THR cair','Habis di H-3 Lebaran, tapi sempat bahagia.',15,1],['🌊 Banjir','Kasur ngambang, sofa jadi perahu.',-20,-1],
 ['📱 Konten FYP','Video kamu marahin kucing ditonton 3 juta orang.',40,2],['🛵 Motor mogok','Pas mau interview. Tentu saja.',-5,-1],['🍚 Traktiran mendadak','Ulang tahun, satu kantor ikut.',-8,1],
 ['🏆 Lomba 17-an','Juara makan kerupuk tingkat RT.',0,2],['📢 Grup keluarga','Kamu koreksi hoaks dari om. Suasana dingin.',0,-1],['🎟️ Tiket konser','War tiket menang!',-10,3],
 ['🥘 Masakan ibu','Pulang kampung, naik 3 kilo.',0,3],['📦 Paylater','Checkout jam 2 pagi terasa ide bagus.',-25,0],['🤧 Sakit','Sok kuat lembur. Tipes.',-15,-2],
 ['🐟 Arisan cair','Giliran kamu keluar juga.',30,1],['🧧 Proyekan sampingan','Desain spanduk pecel lele.',20,0],['🏞️ Healing','Ke Puncak, macet 6 jam.',-6,1]];
const RISK=[
 ['🤝 Teman pinjam duit','“Bulan depan gue balikin, serius.”','Pinjamin Rp30 jt',.35,30,3,-30,-1],
 ['🍗 Franchise teman','“Balik modal 3 bulan, bro.”','Ikut Rp80 jt',.4,120,2,-80,-2],
 ['📈 Investasi pasti cuan','Grup WA-nya ramai testimoni.','Setor Rp50 jt',.2,60,1,-50,-3],
 ['🎰 Link slot gacor','“Modal kecil, jackpot gede!”','Klik link',0,0,0,-60,-4],
 ['🗺️ Tanah warisan','Kabarnya mau dilewati tol.','Beli Rp60 jt',.45,180,2,-30,0],
 ['🖊️ Jadi penjamin','Sepupu butuh tanda tanganmu.','Tanda tangan',.3,0,4,-90,-3]];
let scene,cam,ren,pawn,car,sun,world,curve,L,samples=[],S=4,overview=false,heading=new THREE.Vector3(0,0,-1),movers=[],built=[],trail=[];
const COL={gaji:0x2f9e5b,event:0xf2b134,risk:0xd9480f,baby:0xf28ab2,raise:0x4a78c4,fire:0x7a4444,stop:0x7b5ea7,road:0xfff3d6,ladder:0x8d6e3f,snake:0x2b8a3e,mini:0x15aabf,pinjam:0x9b8f5e,good:0x63d471,bad:0xff8787,cinta:0xff6fa5,arisan:0x1098ad,bonus:0x63d471,hukum:0xff8787,amplop:0xff922b,tetangga:0x3bc9db,quiz:0x9775fa};
const ICON={gaji:'💵',event:'❓',risk:'🎲',baby:'👶',raise:'⭐',fire:'📄',stop:'✋',road:'👣',ladder:'🪜',snake:'🐍',mini:'🎮',pinjam:'💸',good:'🎁',bad:'⚠️',cinta:'💘',arisan:'🐟',bonus:'🎁',hukum:'⚠️',amplop:'✉️',tetangga:'🗣️',quiz:'🧠'};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const MATS={};const mat=(c,o)=>{const k=c+(o||'');return MATS[k]||(MATS[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:o==='gloss'?.3:.85,metalness:o==='gloss'?.25:0,emissive:o==='glow'?new THREE.Color(c).convertSRGBToLinear():0x000000,emissiveIntensity:.5}))};
function mesh(g,c,x,y,z,parent,o){const m=new THREE.Mesh(g,mat(c,o));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;(parent||world).add(m);return m}
const box=(w,h,d,c,x,y,z,p,o)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,p,o);
const cyl=(a,b,h,c,x,y,z,p,n,o)=>mesh(new THREE.CylinderGeometry(a,b,h,n||12),c,x,y,z,p,o);
const ball=(r,c,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,14,12),c,x,y,z,p);
function textTex(t,w,h,size,bg,fg){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}g.font='bold '+size+'px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg||'#23303a';g.fillText(t,w/2,h/2,w-10);const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=4;return x}
function sign(t,w,h,bg,fg,x,y,z,p){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:textTex(t,512,Math.round(512*h/w),Math.round(300*h/w),bg,fg),side:THREE.DoubleSide}));m.position.set(x,y,z);(p||world).add(m);return m}
function label(t,p){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:textTex(t,384,80,40,'#fffdf6'),depthTest:false}));s.position.set(p.x,2.4,p.z);s.scale.set(2.6,.55,1);world.add(s);return s}
function frame(s){const u=Math.min(.999,Math.max(0,s/L)),p=curve.getPointAt(u),t=curve.getTangentAt(u);return{p,t,n:V(-t.z,0,t.x)}}
function initCurve(){const a=[];for(let x=-4;x<=920;x+=12)a.push(V(x,0,x<10?0:Math.sin((x-10)/19)*4.5));curve=new THREE.CatmullRomCurve3(a,false,'centripetal');curve.arcLengthDivisions=2500;L=curve.getLength();samples=curve.getSpacedPoints(1500)}
const free=(x,z,r)=>samples.every(q=>(q.x-x)**2+(q.z-z)**2>r*r)&&built.every(q=>(q.x-x)**2+(q.z-z)**2>5);
function tree(g){cyl(.12,.2,.9,0x8a5a33,0,.45,0,g,7);[[0,1.35,0,.7],[.35,1.1,.2,.45],[-.35,1.15,-.1,.5]].forEach(a=>mesh(new THREE.IcosahedronGeometry(a[3],1),rnd([0x3f8f46,0x57a84e,0x2f7d4a]),a[0],a[1],a[2],g))}
function palm(g){for(let i=0;i<5;i++)cyl(.1,.12,.45,0xa0744a,i*.04,.22+i*.42,0,g,7);for(let i=0;i<6;i++){const a=i*Math.PI/3,l=box(1.1,.05,.3,0x3f9a4a,.2+Math.cos(a)*.5,2.15,Math.sin(a)*.5,g);l.rotation.set(0,-a,-.3)}ball(.14,0x7a5a2a,.2,2,.1,g)}
function hut(g){const w=rnd([0xf4e1c1,0xaed9c8,0xf6c6b0,0xfffaf0]),roof=rnd([0xb5533c,0x9c3f30,0x7a5a44]);box(2,1.2,1.6,w,0,.6,0,g);[-1,1].forEach(d=>{const r=box(2.3,.12,1.15,roof,0,1.5,d*.45,g);r.rotation.x=d*.6});box(.45,.75,.06,0x6b4a32,-.4,.38,.82,g);box(.55,.45,.06,0x9fd8ef,.45,.72,.82,g,'gloss');box(2.2,.1,.6,0xcfc6b0,0,.05,1.05,g)}
function shop(g){box(2,1,1,0x2e86ab,0,.5,0,g);box(2.4,.1,1.6,0xe4572e,0,1.65,.2,g).rotation.x=.12;[-1,1].forEach(d=>cyl(.05,.05,1.6,0x555555,d*1,.8,.8,g,6));sign(rnd(['WARTEG BAHARI','PECEL LELE','FOTOKOPI','BAKSO PAK KUMIS','ES TEH JUMBO','PULSA & TOKEN']),1.7,.36,'#fff','#c0392b',0,.55,.52,g);[-.6,0,.6].forEach(x=>ball(.13,rnd([0xf2b134,0xe4572e,0x57a84e]),x,1.12,.3,g))}
function school(g){box(3.4,1.3,1.4,0xfff3d6,0,.65,0,g);box(3.7,.35,1.7,0xb5533c,0,1.5,0,g);for(let x=-1.2;x<=1.2;x+=.6)box(.35,.5,.05,0x4a78c4,x,.75,.72,g,'gloss');sign('SD NEGERI 62',1.8,.32,'#c0392b','#fff',0,1.2,.73,g);cyl(.04,.04,2.6,0xbbbbbb,2,1.3,.9,g,6);box(.6,.2,.03,0xd62828,2.32,2.45,.9,g);box(.6,.2,.03,0xffffff,2.32,2.25,.9,g)}
function campus(g){box(3.4,.3,2,0xd8d2c4,0,.15,0,g);box(3,1.5,1.3,0xf5efe0,0,1.05,-.2,g);for(let x=-1.3;x<=1.3;x+=.52)cyl(.1,.12,1.5,0xffffff,x,1.05,.65,g,10);const r=mesh(new THREE.ConeGeometry(2.3,.8,4),0x2f5d8a,0,2.2,0,g);r.rotation.y=Math.PI/4;r.scale.z=.55;sign('UNIVERSITAS +62',2.2,.3,'#2f5d8a','#fff',0,1.65,.8,g)}
function tower(g){const h=2.5+Math.random()*4,c=rnd([0x6c8fb0,0xd9d4ea,0x52737f,0xe0b9a0]);box(1.5,h,1.5,c,0,h/2,0,g,'gloss');for(let y=.6;y<h-.2;y+=.5){box(1.53,.16,1.2,0xfff1b8,0,y,0,g,'glow');box(1.2,.16,1.53,0x35566e,0,y,0,g)}box(.6,.3,.6,0x555f66,0,h+.15,0,g)}
function tenda(g){[[-1,-.7],[1,-.7],[-1,.7],[1,.7]].forEach(a=>cyl(.05,.05,1.5,0xffffff,a[0],.75,a[1],g,6));const r=mesh(new THREE.ConeGeometry(1.7,.6,4),0x1f9e8f,0,1.8,0,g);r.rotation.y=Math.PI/4;r.scale.z=.75;sign('HAPPY WEDDING',1.9,.3,'#f28ab2','#fff',0,1.35,.72,g);for(let x=-.8;x<=.8;x+=.4){box(.25,.3,.25,0xffffff,x,.15,.2,g);ball(.1,rnd([0xe4572e,0xf2b134,0xf28ab2]),x,.7,-.6,g)}}
function sawah(g){for(let i=0;i<4;i++){box(2.6,.08,.55,i%2?0x8fbf4d:0xb5d15a,0,.05,i*.6-.9,g);for(let x=-1.1;x<1.2;x+=.35)cyl(0,.07,.25,0x6a9a2f,x,.2,i*.6-.9,g,5)}if(Math.random()<.5){ball(.16,0xc68b59,.3,.75,0,g);const h=mesh(new THREE.ConeGeometry(.35,.2,10),0xd9b45a,.3,.95,0,g);cyl(.14,.18,.5,0x3b6ea5,.3,.38,0,g,8)}}
function gunung(x,z,h){const g=new THREE.Group();g.position.set(x,0,z);world.add(g);mesh(new THREE.ConeGeometry(h*1.3,h,9),0x6f8f86,0,h/2,0,g).castShadow=false;mesh(new THREE.ConeGeometry(h*.34,h*.26,9),0xdfe9e6,0,h*.875,0,g).castShadow=false}
const THEMES={kampung:[hut,hut,shop,tree,palm,sawah],sekolah:[school,tree,tree,hut,shop,palm],kampus:[campus,tree,tree,shop,palm,campus],kota:[tower,tower,tower,shop,tree,tower],keluarga:[hut,hut,tenda,shop,tree,palm],desa:[sawah,sawah,palm,hut,tree,shop]};
function decorate(a,b,half,theme){for(let s=a;s<b;s+=1.7){const f=frame(s);[-1,1].forEach(side=>{const front=f.n.z*side>0;[[half+2.8,.9],[half+6.5,.7]].forEach(r=>{if(Math.random()>r[1]*.75)return;const d=r[0]+Math.random()*1.4,x=f.p.x+f.n.x*d*side,z=f.p.z+f.n.z*d*side;if(!free(x,z,half+2.2))return;
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=(Math.random()-.5)*.5;world.add(g);if(front){rnd([sawah,sawah,bush])(g);g.scale.set(.8,.6,.8)}else rnd(THEMES[theme])(g);built.push({x,z})})})}}
function bush(g){for(let i=0;i<3;i++)mesh(new THREE.IcosahedronGeometry(.3,1),0x3f8f46,i*.35-.35,.2,Math.random()*.3,g)}
function vehicle(){const g=new THREE.Group();world.add(g);const c=rnd([0x2f9e5b,0xe4572e,0x4a78c4,0xf2b134]);box(.8,.55,1.5,c,0,.55,0,g,'gloss');box(.74,.35,1,0xbfe3ef,0,.98,-.1,g,'gloss');box(.8,.08,1.1,c,0,1.2,-.1,g);[[-.4,.5],[.4,.5],[-.4,-.5],[.4,-.5]].forEach(a=>{cyl(.2,.2,.14,0x222222,a[0],.22,a[1],g,12).rotation.z=Math.PI/2});return g}
/* soft mottled grass, and flowers drawn in one go per colour */
function grassTex(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#6fb648';g.fillRect(0,0,256,256);
 for(let i=0;i<46;i++){const x=Math.random()*256,y=Math.random()*256,r=18+Math.random()*34;for(const dx of[-256,0,256])for(const dy of[-256,0,256]){const q=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);q.addColorStop(0,i%2?'#8fca6288':'#68a74888');q.addColorStop(1,'#7cb95500');g.fillStyle=q;g.fillRect(x+dx-r,y+dy-r,r*2,r*2)}}
 for(let i=0;i<900;i++){g.fillStyle=i%3?'#5f9c4155':'#b4e08055';g.fillRect(Math.random()*256,Math.random()*256,1.5,4)}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1300/9,400/9);t.anisotropy=4;return t}
function meadow(){const m=new THREE.Matrix4(),q=new THREE.Quaternion(),spots=n=>Array.from({length:n},()=>{const s=Math.random()*L,f=frame(s),o=(Math.random()-.5)*44;return[f.p.x,f.p.z+o]});
 const put=(geo,c,n,y,lo,hi)=>{const I=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:new THREE.Color(c).convertSRGBToLinear()}),n);spots(n).forEach(([x,z],i)=>{const k=lo+Math.random()*(hi-lo);q.setFromAxisAngle(V(0,1,0),Math.random()*6);m.compose(V(x,y*k,z),q,V(k,k,k));I.setMatrixAt(i,m)});I.frustumCulled=false;world.add(I)};
 put(new THREE.ConeGeometry(.07,.34,4),0x4f9440,2600,.17,.7,1.5);for(const c of[0xffffff,0xffd84d,0xff8fb3,0xb79cf5])put(new THREE.IcosahedronGeometry(.085,0),c,420,.16,.8,1.4)}
function initWorld(){world=new THREE.Group();scene.add(world);built=[];movers=[];trail=[];
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(1300,400),new THREE.MeshStandardMaterial({map:grassTex(),roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.set(400,-.02,-60);ground.receiveShadow=true;world.add(ground);
 for(let x=-40;x<950;x+=34)gunung(x+Math.random()*14,-72-Math.random()*25,12+Math.random()*12);
 for(let i=0;i<60;i++){const g=new THREE.Group();g.position.set(Math.random()*560-30,9+Math.random()*6,-25-Math.random()*40);world.add(g);[[0,0,1.2],[1.1,-.2,.8],[-1.1,-.2,.9]].forEach(a=>{ball(a[2],0xffffff,a[0],a[1],0,g).castShadow=false});movers.push(t=>{g.position.x+=.004})}
 for(let i=0;i<1150;i++){const x=Math.random()*900-30,z=-20-Math.random()*40;if(z<-19&&z>-33)continue;const g=new THREE.Group();g.position.set(x,0,z);world.add(g);rnd([tree,tree,tree,palm,sawah,hut])(g)}
 meadow();box(1400,.02,6,0x3fb4e6,250,.01,-22,world,'gloss').castShadow=false;box(1400,.03,.7,0xf3e2b3,250,.01,-18.8).castShadow=false;box(1400,.03,.7,0xf3e2b3,250,.01,-25.2).castShadow=false;
 box(1400,.12,.3,0x666666,250,.07,-28.5);box(1400,.12,.3,0x666666,250,.07,-29.5);
 const train=new THREE.Group();world.add(train);for(let i=0;i<5;i++){box(3.6,1.3,1.5,0xe8ecef,i*3.8,.9,-29,train,'gloss');box(3.62,.3,1.53,0xd62828,i*3.8,.55,-29,train);box(3,.4,1.55,0x35566e,i*3.8,1.15,-29,train)}movers.push(t=>{train.position.x=cam.position.x-65+(t*9%130)})}
const TG={};function tileParts(type){if(!TG.base){TG.base=new THREE.LatheGeometry([[0,-.17],[.9,-.17],[.97,-.1],[.95,.04],[.86,.14],[.8,.17],[0,.17]].map(q=>new THREE.Vector2(...q)),28);TG.top=new THREE.PlaneGeometry(.95,.95)}return TG[type]||(TG[type]=[new THREE.MeshStandardMaterial({color:new THREE.Color(COL[type]).convertSRGBToLinear(),roughness:.38,metalness:.05}),new THREE.MeshBasicMaterial({map:textTex(ICON[type],128,128,90),transparent:true})])}
function tile(type,s,off){const f=frame(s),g=new THREE.Group();g.position.set(f.p.x+f.n.x*off,0,f.p.z+f.n.z*off);g.rotation.y=Math.atan2(f.t.x,f.t.z);world.add(g);const m=tileParts(type);
 const base=new THREE.Mesh(TG.base,m[0]);base.position.y=.17;base.rotation.y=Math.PI/8;base.receiveShadow=true;g.add(base);
 const top=new THREE.Mesh(TG.top,m[1]);top.rotation.set(-Math.PI/2,0,-g.rotation.y);top.position.y=.35;g.add(top);
 trail.push({x:g.position.x,z:g.position.z});return{t:type,x:g.position.x,z:g.position.z,s,g}}
function link(a,b){const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),m=box(.5,.1,d,0xe9d8ae,(a.x+b.x)/2,.05,(a.z+b.z)/2);m.rotation.y=Math.atan2(dx,dz);m.castShadow=false}
function ladder3d(a,b){const g=new THREE.Group();world.add(g);const A=V(a.x,.4,a.z),B=V(b.x,.4,b.z),mid=A.clone().add(B).multiplyScalar(.5);mid.y=2.3;const c=new THREE.QuadraticBezierCurve3(A,mid,B),side=B.clone().sub(A).normalize(),n=V(-side.z,0,side.x).multiplyScalar(.32);
 [1,-1].forEach(k=>{const pts=c.getPoints(20).map(p=>p.add(n.clone().multiplyScalar(k)));mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.06,6),0xb5833f,0,0,0,g)});
 for(let i=1;i<10;i++){const p=c.getPoint(i/10),r=box(.7,.07,.1,0xd9a860,p.x,p.y,p.z,g);r.rotation.y=Math.atan2(n.x,n.z)+Math.PI/2}return c}
function snake3d(a,b){const g=new THREE.Group();world.add(g);const A=V(a.x,.9,a.z),B=V(b.x,.55,b.z),d=B.clone().sub(A),n=V(-d.z,0,d.x).normalize();const pts=[0,.2,.4,.6,.8,1].map((k,i)=>A.clone().add(d.clone().multiplyScalar(k)).add(n.clone().multiplyScalar(i&&i<5?(i%2?.55:-.55):0)).add(V(0,i&&i<5?.25:0,0)));const c=new THREE.CatmullRomCurve3(pts);
 mesh(new THREE.TubeGeometry(c,50,.17,10),0x46b04a,0,0,0,g,'gloss');for(let i=1;i<10;i++){const p=c.getPoint(i/10);ball(.15,0xffd24a,p.x,p.y+.07,p.z,g).scale.set(1,.75,1)}
 const h=ball(.3,0x2f7d2f,A.x,1.05,A.z,g);[-.18,.18].forEach(k=>{ball(.1,0xffffff,A.x+k,1.36,A.z+.2,g);ball(.05,0x111111,A.x+k,1.38,A.z+.29,g)});box(.1,.04,.6,0xd62828,A.x,.95,A.z+.55,g);const w=Math.random()*6;movers.push(t=>{h.position.y=1.05+Math.sin(t*3+w)*.1});return c}
let die;const DOTS=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
function makeDie(){const face=n=>{const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');g.fillStyle='#fffdf6';g.fillRect(0,0,192,192);g.strokeStyle='#d9cfb8';g.lineWidth=10;g.strokeRect(5,5,182,182);g.fillStyle=n===1?'#d62828':'#23303a';DOTS[n].forEach(i=>{g.beginPath();g.arc(48+(i%3)*48,48+Math.floor(i/3)*48,n===1?30:19,0,7);g.fill()});const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return new THREE.MeshStandardMaterial({map:t,roughness:.35})};
 die=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.35,1.35),[2,5,1,6,3,4].map(face));die.castShadow=true;die.visible=false;scene.add(die)}
async function throwDie(d){const up=V(0,1,0),normal={1:V(0,1,0),2:V(1,0,0),3:V(0,0,1),4:V(0,0,-1),5:V(-1,0,0),6:V(0,-1,0)}[d];
 const end=new THREE.Quaternion().setFromAxisAngle(up,(Math.random()-.5)*.7).multiply(new THREE.Quaternion().setFromUnitVectors(normal,up)),axis=V(Math.random()-.5,Math.random()-.5,1).normalize(),spin=new THREE.Quaternion();
 const P=cur.av.root.position,tx=P.x+1.8,tz=P.z+2.6;die.visible=true;let n=0;
 await move(k=>{const h=k<.45?6*(1-(k/.45)**2):k<.75?1.7*Math.sin((k-.45)/.3*Math.PI):k<.92?.5*Math.sin((k-.75)/.17*Math.PI):0;die.position.set(tx-3*(1-k)**2,.7+h,tz);spin.setFromAxisAngle(axis,(1-k)**2*14);die.quaternion.copy(spin).multiply(end);
  const b=k<.45?0:k<.75?1:k<.92?2:3;if(b>n){n=b;beep(220-b*30,.06)}},1300);
 await wait(650);die.visible=false}
function init3d(){
 ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.75));ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.outputEncoding=THREE.sRGBEncoding;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.78;
 scene=new THREE.Scene();scene.background=textTex('',4,256,1);{const c=scene.background.image,g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#3f9be0');gr.addColorStop(.45,'#a9dcf5');gr.addColorStop(.75,'#fff0d2');gr.addColorStop(1,'#ffd9a8');g.fillStyle=gr;g.fillRect(0,0,4,256)}
 scene.fog=new THREE.Fog(0xd5e9ee,35,95);cam=new THREE.PerspectiveCamera(50,1,.1,500);
 scene.add(new THREE.HemisphereLight(0xe3f3ff,0x7a9a52,.72));
 sun=new THREE.DirectionalLight(0xffdfa6,1.25);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;const c=sun.shadow.camera;c.left=c.bottom=-22;c.right=c.top=22;scene.add(sun,sun.target);
 const halo=new THREE.Mesh(new THREE.RingGeometry(.62,.98,40),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true,depthWrite:false}));halo.rotation.x=-Math.PI/2;halo.visible=false;scene.add(halo);
 initCurve();initWorld();movers.push(cheer);movers.push(t=>{for(const q of players)if(q.av){const on=q===cur,w=Math.sin(t*(on?5:2.2)+q.i*1.7);q.av.body.scale.y=1+w*(on?.045:.018);q.av.body.rotation.z=on?Math.sin(t*2.5)*.05:0}
  halo.visible=!!(cur&&cur.av)&&!podium&&!home;if(halo.visible){const p=cur.av.root.position,k=1+Math.sin(t*4)*.1;halo.position.set(p.x,.375,p.z);halo.scale.set(k,k,1);halo.material.opacity=Math.max(0,.75-(p.y-.35)*.8)}});pawn=new THREE.Group();scene.add(pawn);makeDie();
 const size=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
 const look=V(0,0,0),want=V(0,0,0),goal=V(0,0,0);
 (function loop(now){requestAnimationFrame(loop);const t=(now||0)/1000;movers.forEach(f=>f(t));fxStep();cull();const P=podium||home?V((podium||home).x,0,0):cur&&cur.av?cur.av.root.position:pawn.position,k=cam.aspect<.8?1.2:1;
  if(overview){const h=34*Math.max(1,.8/cam.aspect);want.set(P.x+4,h,P.z+h*.45);goal.set(P.x+4,0,P.z);scene.fog.far=300;scene.fog.near=150}else{const q=Math.max(1,Math.min(1.75,.95/cam.aspect));want.set(P.x+1.5,7.6*q,P.z+10.5*q);const open=($('sheet').style.display==='block'||Watch.shown)&&innerWidth<innerHeight;goal.set(P.x+(open?3.5:2),-.6*q,P.z+(open?3.6*q:-.4));if(open)want.x+=1.5;scene.fog.far=95;scene.fog.near=35}
  if(home){const w=innerWidth>innerHeight,a=Math.sin(t*.35)*.45,r=w?13:Math.min(26,8.6/cam.aspect);want.set(home.x+Math.sin(a)*r,w?5:r*.34,home.z+Math.cos(a)*r);goal.set(home.x,w?-1.6:-r*.19,home.z);scene.fog.far=200;scene.fog.near=100}
  if(podium){const w=innerWidth>innerHeight,r=w?12:Math.min(26,8.6/cam.aspect);want.set(podium.x+(w?2.6:0)+Math.sin(t*.4)*1.6,w?5:r*.42,podium.z+r);goal.set(podium.x+(w?2.6:0),w?1:-r*.13,podium.z);scene.fog.far=200;scene.fog.near=100}const dt=Math.min(.5,t-(loop.last||t));loop.last=t;cam.position.lerp(want,1-Math.exp(-4*dt));look.lerp(goal,1-Math.exp(-5*dt));cam.lookAt(look);const wide=innerWidth>innerHeight,sh=$('sheet'),side=wide&&!podium&&sh.style.display==='block'?sh.offsetWidth/2:0;frameX+=(side-frameX)*Math.min(1,dt*6);if(Math.abs(frameX)>.5)cam.setViewOffset(innerWidth,innerHeight,frameX,0,innerWidth,innerHeight);else if(cam.view)cam.clearViewOffset();
  sun.position.set(P.x-8,18,P.z+10);sun.target.position.set(P.x,0,P.z);ren.render(scene,cam)})();
}
let ac;function beep(f,d=.08){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function sheet(html){const s=$('sheet');s.innerHTML=html;s.style.display='block';s.scrollTop=0;return s}
const hide=()=>$('sheet').style.display='none';
function uiAsk(p,title,text,opts){
 return new Promise(res=>{const s=sheet(`<h2>${title}</h2><p>${text}</p>`);opts.forEach((o,i)=>{const b=document.createElement('button');if(i)b.className='alt';b.innerHTML=o[0]+(o[1]?`<span class="d">${o[1]}</span>`:'');b.disabled=!!o[2];b.onclick=()=>{hide();beep(500);res(i)};s.appendChild(b)})})}
const tell=(p,t,x,btn)=>p.bot?Promise.resolve():uiAsk(p,t,x,[[btn||'Lanjut']]);
function uiCards(p,title,text,items,n){
 if(p.bot)return Promise.resolve(Math.floor(Math.random()*items.length));
 return new Promise(res=>{const s=sheet(`<h2>${title}</h2><p>${text}</p><div class="grid"></div><p id="hint" style="text-align:center">Buka ${n} kartu</p>`),g=s.querySelector('.grid');let opened=0,done=false;
  items.forEach((it,i)=>{const c=document.createElement('div');c.className='card';c.textContent='?';c.onclick=async()=>{
   if(done)return;
   if(!c.classList.contains('open')){if(opened>=n)return;opened++;c.classList.add('open');c.innerHTML=`<i>${it[0]}</i>${it[1]}<em>${it[2]||''}</em>`;beep(300+opened*120);
    if(n>1){$('hint').textContent=opened<n?`Buka ${n-opened} lagi`:'Sekarang ketuk satu yang kamu pilih';return}}
   else if(opened<n)return;
   done=true;c.classList.add('pick');beep(800,.2);await wait(n>1?600:1300);hide();res(i)};g.appendChild(c)})})}
function uiWheel(p,title,text,segs){
 const k=Math.floor(Math.random()*segs.length);
 if(p.bot)return Promise.resolve(k);
 return new Promise(res=>{const a=360/segs.length;
  sheet(`<h2>${title}</h2><p>${text}</p><div id="pin"></div><div id="wheel" style="background:conic-gradient(${segs.map((s,i)=>`${s[1]} ${i*a}deg ${(i+1)*a}deg`).join()})"></div><div id="legend">${segs.map(s=>`<div style="--c:${s[1]}">${s[0]}</div>`).join('')}</div><button id="spin">Putar wheel</button>`);
  $('spin').onclick=async()=>{$('spin').disabled=true;$('wheel').style.transform=`rotate(${360*5-(k+.5)*a}deg)`;for(let i=0;i<14;i++){beep(600,.03);await wait(80+i*12)}await wait(600);$('spin').textContent=`${segs[k][0]} — lanjut`;$('spin').disabled=false;$('spin').onclick=()=>{hide();res(k)}}})}
const R=n=>Math.floor(Math.random()*n);
function uiTiming(p,title,text){if(p.bot)return Promise.resolve(R(4));return new Promise(res=>{let hit=0,round=0,x=0,dir=1,raf,last;
 const sh=sheet(`<h2>${title}</h2><p>${text}</p><div class="meter"><b></b><i></i></div><p id="tm" style="text-align:center">Kesempatan 1/3</p><button id="stop">Stop!</button>`);
 const zone=sh.querySelector('.meter b'),nd=sh.querySelector('.meter i');let z0,w;const place=()=>{w=24-round*5;z0=10+Math.random()*(80-w);zone.style.left=z0+'%';zone.style.width=w+'%'};place();
 const run=t=>{const dt=last?Math.min(40,t-last):16;last=t;x+=dir*dt*(.075+round*.025);if(x>100){x=100;dir=-1}if(x<0){x=0;dir=1}nd.style.left=x+'%';raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run);
 $('stop').onclick=()=>{const ok=x>=z0&&x<=z0+w;if(ok){hit++;beep(850,.15)}else beep(160,.2);round++;if(round===3){cancelAnimationFrame(raf);$('stop').disabled=true;$('tm').textContent=`Kena ${hit} dari 3`;setTimeout(()=>{hide();res(hit)},900)}else{place();$('tm').textContent=(ok?'Kena! ':'Meleset. ')+`Kesempatan ${round+1}/3`}}})}
function uiMemory(p){if(p.bot)return Promise.resolve(R(5));return new Promise(async res=>{await tell(p,'💘 Misi PDKT','Cocokkan 4 pasang dalam 25 detik. Minimal 3 pasang supaya lanjut ke pelaminan.','Mulai PDKT');
 const sh=sheet(`<h2>💘 Cari yang cocok</h2><div class="timer"><i style="animation-duration:25s"></i></div><div class="grid four"></div>`);let open=[],found=0,done=false;const end=()=>{if(done)return;done=true;clearTimeout(to);setTimeout(()=>{hide();res(found)},600)};const to=setTimeout(end,25000);
 shuf(['🌹','🍜','🎬','💌','🌹','🍜','🎬','💌']).forEach(e=>{const c=document.createElement('div');c.className='card mc';c.textContent='?';c.onclick=()=>{if(done||open.length>1||c.classList.contains('open'))return;c.classList.add('open');c.innerHTML=`<i>${e}</i>`;beep(400);open.push([c,e]);
  if(open.length===2){if(open[0][1]===open[1][1]){found++;open=[];beep(850,.15);if(found===4)end()}else setTimeout(()=>{open.forEach(o=>{o[0].classList.remove('open');o[0].textContent='?'});open=[]},650)}};sh.querySelector('.grid').appendChild(c)})})}
function uiMash(p){if(p.bot)return Promise.resolve(Math.random()<.5);return new Promise(async res=>{await tell(p,'📄 Surat PHK datang','Ketuk tombol 30 kali dalam 6 detik untuk mempertahankan kerjaanmu.','Siap melawan');
 let n=0,done=false;sheet(`<h2>💪 Lawan!</h2><div class="timer"><i style="animation-duration:6s"></i></div><p class="big" id="mn">0 / 30</p><button id="mash" style="height:110px;font-size:22px">KETUK!</button>`);
 const end=()=>{if(done)return;done=true;clearTimeout(to);hide();res(n>=30)};const to=setTimeout(end,6000);$('mash').onpointerdown=$('mash').onclick=e=>{if(e.type==='click'&&e.detail)return;$('mn').textContent=++n+' / 30';beep(200+n*20,.03);if(n>=30)end()}})}
function uiCatch(p){if(p.bot)return Promise.resolve(R(12)*5-10);return new Promise(async res=>{await tell(p,'🧧 Hujan THR','Ketuk 💵 (+Rp5 jt). Hindari 📦 paylater (−Rp10 jt). 10 detik.','Gas');
 const sh=sheet(`<h2>Tangkap THR-nya</h2><div class="timer"><i style="animation-duration:10s"></i></div><div id="rain"></div><p class="big" id="cn">Rp0 jt</p>`),a=sh.querySelector('#rain');let v=0;
 const add1=()=>{const bad=Math.random()<.3,e=document.createElement('span');e.textContent=bad?'📦':'💵';e.style.left=R(85)+'%';e.onpointerdown=()=>{v+=bad?-10:5;$('cn').textContent=rp(v);beep(bad?150:800);e.remove()};e.onanimationend=()=>e.remove();a.appendChild(e)};
 const iv=setInterval(add1,420);setTimeout(()=>{clearInterval(iv);hide();res(v)},10000)})}
function uiMarket(p,name,vol){if(p.bot)return Promise.resolve(Math.round((.3+Math.random()*1.9)*10)/10);return new Promise(async res=>{await tell(p,name,'Grafiknya bergerak 12 detik. Tekan Cairkan kapan saja. Bisa terbang, bisa anjlok.','Buka pasar');
 sheet(`<h2>${name}</h2><p class="big" id="mv">1.00x</p><canvas id="ch" width="600" height="240" style="width:100%"></canvas><button id="cash">Cairkan sekarang</button>`);const g=$('ch').getContext('2d'),h=[1];let v=1,done=false,drift=.02;
 const end=()=>{if(done)return;done=true;clearInterval(iv);$('cash').disabled=true;$('mv').textContent='Cair di '+v.toFixed(2)+'x';setTimeout(()=>{hide();res(v)},1200)};
 const iv=setInterval(()=>{if(Math.random()<.04)drift=-drift;v*=1+drift+(Math.random()-.5)*vol;if(Math.random()<.012)v*=.55;v=Math.min(3,Math.max(.1,v));h.push(v);$('mv').textContent=v.toFixed(2)+'x';g.clearRect(0,0,600,240);g.strokeStyle=v>=1?'#2f9e5b':'#c0392b';g.lineWidth=5;g.beginPath();h.forEach((y,i)=>g[i?'lineTo':'moveTo'](i*5,230-y*72));g.stroke();if(h.length>=120)end()},100);$('cash').onclick=end})}
const AMPLOP=[['✉️ Amplop Takdir','Salah transfer yang menguntungkan? Bukan, ini honor lama.',15,0,0],['✉️ Amplop Takdir','Ketemu orang dalam di warung kopi. Maju 3 petak.',0,1,3],['✉️ Amplop Takdir','Dompet ketinggalan, balik lagi. Mundur 2 petak.',0,0,-2],['✉️ Amplop Takdir','Menang undian kulkas, langsung dijual.',20,1,0],['✉️ Amplop Takdir','Jalan ditutup hajatan. Mundur 3 petak.',0,-1,-3],['✉️ Amplop Takdir','Dapat tumpangan gratis. Maju 2 petak.',0,0,2]];
const TETANGGA=[['🗣️ Kata Tetangga','“Anaknya rajin ya.” Semangatmu naik, maju 2 petak.',0,1,2],['🗣️ Kata Tetangga','Digosipin satu gang. Mundur 2 petak.',0,-1,-2],['🗣️ Kata Tetangga','Iuran 17-an ditagih tiga kali.',-5,0,0],['🗣️ Kata Tetangga','Dikirimi rantang opor.',0,2,0],['🗣️ Kata Tetangga','Parkirmu dipakai tenda hajatan.',-3,-1,0]];
function move(fn,ms){return new Promise(res=>{const t0=performance.now();(function f(){const k=Math.min(1,(performance.now()-t0)/(ms*SPEED));fn(k);if(k<1)requestAnimationFrame(f);else res()})()})}
let ask,cards,wheel,timingGame,memoryGame,mashGame,catchGame,marketGame;
let frameX=0;
/* ---------- LIFE CONTENT (by age) ---------- */
/* perk per keluarga */
const PERK={'Anak Sultan':'Jaring pengaman: semua kerugian uang dipotong setengah','Anak PNS':'Hidup stabil: PHK jauh lebih jarang','Anak Warung':'Jiwa dagang: peluang untung saat ambil risiko naik','Anak Petani':'Badan sehat: tiap ubin bonus +1 poin','Sulung Tulang Punggung':'Tahan banting: hukuman tidak mengurangi poin','Anak Kontraktor':'Darah proyek: gaji +15%','Anak Guru':'Rajin baca: kuis cuma 2 pilihan','Anak Pelaut':'Anak rantau: gaji +Rp15 jt tiap gajian','Anak Ojol':'Gesit: dadu minimal 2'};
const FRIEND={ambis:'+3 Otak',nongkrong:'+3 Relasi',relasi:'Interview lebih gampang, +2 Relasi',ngutang:'Kadang pinjam uang pas gajian, tapi +2 Relasi',mlm:'Sering datang tawaran risiko',mabar:'Hasil mini game dobel',eksis:'Jalur konten terbuka, +1 poin',hemat:'Tiap gajian +Rp10 jt',alim:'Hukuman jadi setengah, +1 poin'};
/* judul, teks, uang, poin */
const GOOD={bayi:[['🍼 Susu lancar','Tidur nyenyak, orang tua ikut bahagia.',0,2],['👣 Langkah pertama','Divideoin satu keluarga.',0,2],['🧧 Amplop aqiqah','Ditabung ibu (katanya).',5,1]],
sd:[['🏆 Juara kelas','Rapor dipajang di status ibu.',5,2],['🧧 Angpau Lebaran','Disimpan ibu “biar aman”.',3,2],['🥇 Juara balap karung','Legenda tingkat RT.',0,2]],
smp:[['🚩 Pasukan pengibar','Barisanmu paling lurus.',0,3],['🎸 Bikin band','Latihan di garasi tetangga.',0,2],['🍬 Jualan di kelas','Permen laku sebelum istirahat.',5,1]],
sma:[['📜 Olimpiade sains','Sekolah pasang spandukmu.',10,2],['💃 Pensi sukses','Satu sekolah hafal namamu.',0,3],['🛵 SIM pertama','Resmi boleh nganterin ibu.',0,2]],
kuliah:[['📜 Beasiswa','UKT aman semester ini.',30,1],['🍱 Seminar gratis','Ilmunya lupa, snacknya ingat.',0,2],['💻 Proyek dosen','Dibayar tepat waktu. Ajaib.',20,1]],
kerja:[['🎉 Bonus tahunan','Ternyata kantor untung.',60,1],['✈️ Dinas ke Bali','Kerja, tapi dekat pantai.',5,3],['🧧 THR cair','Sempat bahagia tiga hari.',30,1],['🛵 Doorprize 17-an','Dapat kipas angin.',5,2]],
tua:[['🎂 Cucu dan keponakan kumpul','Rumah berisik, hati penuh.',0,3],['🌿 Panen cabai','Halaman belakang menghasilkan.',10,1],['🏸 Juara badminton lansia','Lawannya encok duluan.',0,3]]};
const BAD={bayi:[['🤒 Demam tumbuh gigi','Satu rumah begadang.',0,-1],['🖍️ Coret tembok','Tembok baru dicat kemarin.',0,-1]],
sd:[['📏 Lupa topi upacara','Berdiri di barisan khusus.',0,-1],['💸 Uang jajan hilang','Puasa dadakan.',-2,0],['✏️ PR ketinggalan','Alasan lama tidak mempan.',0,-1]],
smp:[['📱 HP disita','Kembali pas pembagian rapor.',0,-2],['🚲 Ban sepeda bocor','Telat, dihukum nyapu.',-1,-1],['💔 Cinta monyet kandas','Lagu galau diputar seharian.',0,-2]],
sma:[['😴 Ketiduran di kelas','Ketahuan pas ngiler.',0,-1],['🏍️ Kena tilang','Helm ketinggalan.',-3,-1],['📝 Remedial','Liburan jadi lebih pendek.',0,-2]],
kuliah:[['🖨️ Revisi','Balik ke versi pertama.',0,-2],['🍜 Akhir bulan','Mi instan tiga kali sehari.',-5,-1],['💾 Laptop rusak','File belum disimpan.',-10,-1]],
kerja:[['⏰ Telat absen','Potong uang makan.',-5,0],['🌙 Lembur dadakan','Jumat sore, tentu saja.',0,-2],['🛠️ Atap bocor','Tukang bilang sekalian ganti.',-25,0],['💌 Kondangan borongan','Lima undangan sebulan.',-10,0]],
tua:[['🦵 Encok','Salah gerak angkat galon.',-5,-1],['📞 Penipu nelpon','Hampir transfer.',-15,0],['👓 Kacamata hilang','Ternyata di kepala.',0,-1]]};
const ASK={bayi:[['Bayi nangis biasanya minta?','Susu atau digendong','Saham','Cuti tahunan'],['Warna bendera Indonesia?','Merah putih','Biru putih','Hijau kuning']],
sd:[['7 × 8 = ?','56','54','64'],['Upacara bendera biasanya hari?','Senin','Rabu','Jumat'],['Ibu kota Jawa Barat?','Bandung','Bogor','Semarang'],['Jumlah sila Pancasila?','Lima','Empat','Tujuh']],
smp:[['Sumpah Pemuda tanggal?','28 Oktober','17 Agustus','10 November'],['OSIS singkatan dari?','Organisasi Siswa Intra Sekolah','Organisasi Siswa Indonesia Sejahtera','Obrolan Santai Istirahat Siang'],['Akar kuadrat 144?','12','14','16']],
sma:[['Rumus luas lingkaran?','π r²','2 π r','π d'],['Proklamator selain Soekarno?','Mohammad Hatta','Sutan Sjahrir','Ki Hajar Dewantara'],['Simbol kimia emas?','Au','Ag','Em']],
kuliah:[['SKS singkatan dari?','Satuan Kredit Semester','Sistem Kebut Semalam','Surat Keterangan Studi'],['IPK tertinggi umumnya?','4,00','5,00','10,00'],['KKN singkatan kegiatan kampus?','Kuliah Kerja Nyata','Kuliah Kerja Nasional','Kumpul Kumpul Nongkrong']],
kerja:[['THR keagamaan paling lambat dibayar?','H-7 hari raya','H-1 hari raya','Setelah Lebaran'],['Gaji yang benar-benar diterima?','Take home pay','Gross salary','Cash back'],['Paylater pada dasarnya?','Utang','Diskon','Tabungan'],['KPR singkatan dari?','Kredit Pemilikan Rumah','Kartu Penghuni Rumah','Kredit Pembangunan Rakyat'],['Dana darurat untuk?','Kejadian tak terduga','Flash sale','Tiket konser']],
tua:[['SBN diterbitkan oleh?','Pemerintah','Bank swasta','Koperasi RT'],['JHT singkatan dari?','Jaminan Hari Tua','Jatah Hari Tenang','Jaminan Harta Tetap'],['Janji untung pasti dan besar sebaiknya?','Dicurigai','Langsung diikuti','Diajak sekeluarga']]};

/* ---------- THE 9 BRANCHES ---------- */
const br=(icon,name,short,desc,o)=>Object.assign({icon,name,short,desc},o);
const SDS=[br('🏫','SD Negeri Favorit','Favorit','Otak +3',{otak:3}),br('🚌','SD Negeri Biasa','Negeri','Relasi +2, Otak +1',{otak:1,rel:2}),br('🌾','SD Inpres di Desa','Inpres','Poin +2, Relasi +1',{poin:2,rel:1,otak:1}),br('💎','SD Internasional','Intl','Otak +3, bayar Rp60 jt',{otak:3,uang:-60}),br('⛪','SD Yayasan','Yayasan','Otak +2, bayar Rp25 jt',{otak:2,uang:-25,rel:1}),br('🎨','Sekolah Alam','Alam','Poin +3, bayar Rp25 jt',{poin:3,uang:-25,otak:1}),br('🕌','Madrasah Ibtidaiyah','MI','Poin +2, Otak +2',{poin:2,otak:2}),br('📿','SD Islam Terpadu','SDIT','Otak +2, bayar Rp15 jt',{otak:2,poin:1,uang:-15}),br('🛖','Sekolah Kampung','Kampung','Relasi +3',{rel:3})];
const SMPS=[br('🏫','SMP Negeri 1','SMPN1','Otak +3',{otak:3}),br('🚏','SMP Negeri Pinggiran','Pinggir','Relasi +2',{rel:2,otak:1}),br('💎','SMP Swasta Elite','Elite','Otak +2, Relasi +2, Rp50 jt',{otak:2,rel:2,uang:-50}),br('🕌','MTs Negeri','MTs','Otak +2, Poin +2',{otak:2,poin:2}),br('🕋','Pondok Pesantren','Pondok','Poin +4',{poin:4,otak:1}),br('⚽','SMP Olahraga','Olahraga','Poin +3, Relasi +1',{poin:3,rel:1}),br('🎼','SMP Seni','Seni','Poin +2, Relasi +2',{poin:2,rel:2}),br('📚','SMP Akselerasi','Aksel','Otak +4, Poin -1',{otak:4,poin:-1}),br('🌄','SMP Terbuka','Terbuka','Bantu orang tua, +Rp10 jt',{uang:10,rel:1})];
const SMAS=[br('🔬','SMA IPA','IPA','Membuka Teknik dan Dokter',{kind:'sma',tag:'ipa',otak:3}),br('📊','SMA IPS','IPS','Membuka Ekonomi dan Hukum',{kind:'sma',tag:'ips',otak:1,rel:2}),br('📖','SMA Bahasa','Bahasa','Membuka Komunikasi dan Seni',{kind:'sma',tag:'bhs',otak:2,poin:1}),br('🔧','SMK Teknik','SMK-T','Siap kerja teknik',{kind:'smk',tag:'ipa',otak:1,skill:'teknik'}),br('💻','SMK Komputer','SMK-K','Siap jadi programmer',{kind:'smk',tag:'ipa',otak:2,skill:'kom'}),br('🍳','SMK Boga','SMK-B','Siap buka usaha',{kind:'smk',tag:'ips',rel:1,skill:'usaha'}),br('🕌','Madrasah Aliyah','MA','Poin +3, semua jurusan umum',{kind:'sma',tag:'ips',otak:2,poin:3}),br('🏪','Kerja: jaga toko','Toko','Gajian dari sekarang',{kind:'kerja',job:['Jaga Toko','🏪',40,1,.3]}),br('🛠️','Kerja: bengkel','Bengkel','Gajian dari sekarang',{kind:'kerja',job:['Montir','🛠️',50,0,.25],skill:'teknik'})];
/* jurusan: butuh otak minimal dan asal SMA */
const MAJORS=[br('⚙️','Kuliah Teknik','Teknik','Butuh IPA, Otak 8',{kuliah:1,need:'ipa',min:8,cost:-60}),br('🩺','Kuliah Kedokteran','Dokter','Butuh IPA, Otak 13',{kuliah:1,need:'ipa',min:13,cost:-150}),br('📈','Kuliah Ekonomi','Ekonomi','Otak 6',{kuliah:1,min:6,cost:-50}),br('⚖️','Kuliah Hukum','Hukum','Butuh IPS atau Bahasa, Otak 8',{kuliah:1,need:'ips bhs',min:8,cost:-60}),br('🎬','Kuliah Komunikasi','Komunikasi','Otak 5',{kuliah:1,min:5,cost:-45}),br('🎓','Kuliah Keguruan','Keguruan','Otak 4, murah',{kuliah:1,min:4,cost:-25}),br('👮','Sekolah Kedinasan','Dinas','Otak 11, gratis',{kuliah:1,min:11,cost:0}),br('💼','Langsung kerja kantoran','Magang','Tanpa biaya, gajian kecil dulu',{kuliah:0,job:['Staf Magang','💼',60,0,.4]}),br('🛵','Langsung narik ojol','Ojol','Tanpa biaya, waktu fleksibel',{kuliah:0,job:['Driver Ojol','🛵',55,1,.15]})];
/* karier: nama, ikon, gaji, poin, risiko PHK; req(p) = syarat */
const has=(p,...m)=>m.includes(p.major);
const CAREERS=[
 br('🗂️','ASN','ASN','Gaji sedang, nyaris aman',{job:['ASN','🗂️',85,1,.03],look:'asn',req:p=>p.otak>=7&&p.edu}),
 br('🏢','Pegawai BUMN','BUMN','Mapan',{job:['Pegawai BUMN','🏢',130,0,.1],look:'jas',req:p=>p.edu&&p.otak>=10}),
 br('🚀','Staf Startup','Startup','Gaji besar, rawan PHK',{job:['Staf Startup','🚀',150,0,.6],look:'hoodie',req:p=>p.edu||p.skill==='kom'}),
 br('⛏️','Insinyur Tambang','Tambang','Gaji jumbo, jauh dari rumah',{job:['Insinyur Tambang','⛏️',190,-1,.25],look:'helm',req:p=>has(p,'Teknik')}),
 br('🩺','Dokter','Dokter','Terhormat, sibuk',{job:['Dokter','🩺',170,0,.03],look:'dokter',req:p=>has(p,'Dokter')}),
 br('⚖️','Pengacara','Hukum','Jam terbang mahal',{job:['Pengacara','⚖️',160,0,.3],look:'jas',req:p=>has(p,'Hukum')}),
 br('👩‍🏫','Guru','Guru','Gaji kecil, hati besar',{job:['Guru','👩‍🏫',50,3,.1],look:'batik',req:p=>p.edu}),
 br('🎬','Konten Kreator','Konten','Bisa viral, bisa sepi',{job:['Konten Kreator','🎬',120,1,.55],look:'kreator',req:p=>p.rel>=5||p.friend==='eksis'}),
 br('✈️','Pilot','Pilot','Butuh otak encer',{job:['Pilot','✈️',210,-1,.15],look:'pilot',req:p=>p.otak>=15}),
 br('🏗️','Kontraktor','Proyek','Butuh relasi',{job:['Kontraktor','🏗️',150,0,.35],look:'helm',req:p=>p.rel>=8||p.skill==='teknik'}),
 br('🍜','Juragan Warung','Warung','Bos diri sendiri',{job:['Juragan Warung','🍜',95,1,.12],look:'masak',req:p=>true}),
 br('🛵','Driver Ojol','Ojol','Fleksibel',{job:['Driver Ojol','🛵',60,1,.15],look:'ojol',req:p=>true}),
 br('💼','Sales','Sales','Komisi menentukan',{job:['Sales','💼',90,0,.4],look:'jas',req:p=>true}),
 br('🚢','Pelaut','Pelaut','Pulang bawa oleh-oleh',{job:['Pelaut','🚢',160,-1,.2],look:'pelaut',req:p=>p.skill==='teknik'||p.otak>=6}),
 br('🌾','Petani Modern','Tani','Hidup tenang',{job:['Petani Modern','🌾',70,2,.08],look:'tani',req:p=>true})];

const MID=[
 br('🚀','Kejar jabatan','Karier','Gaji +Rp40 jt, -3 poin',{raise:40,poin:-3,mix:'gaji raise good gaji fire bad raise gaji risk ladder gaji quiz raise snake gaji pinjam amplop gaji fire good gaji'}),
 br('🏭','Buka usaha sendiri','Usaha','Butuh uang Rp500 jt',{req:p=>p.uang>=500,why:'Tabungan belum Rp500 jt',uang:-500,job:['Pengusaha','🏭',260,1,.35],mix:'gaji risk good gaji pinjam ladder risk gaji snake amplop gaji bad risk gaji arisan good risk gaji tetangga quiz'}),
 br('🌾','Pindah ke desa','Desa','Gaji -Rp30 jt, +8 poin',{raise:-30,poin:8,mix:'gaji good arisan gaji good tetangga gaji baby good gaji amplop ladder gaji bad arisan gaji good quiz snake gaji'}),
 br('✈️','Kerja di luar negeri','Rantau','Butuh Otak 12, gaji +Rp70 jt, -4 poin',{req:p=>p.otak>=12,why:'Otak belum 12',raise:70,poin:-4,mix:'gaji quiz good gaji bad amplop gaji ladder quiz gaji snake risk gaji good bad gaji mini raise gaji'}),
 br('👨‍👩‍👧','Fokus keluarga','Keluarga','Butuh menikah, +10 poin, gaji -Rp15 jt',{req:p=>p.married,why:'Belum menikah',raise:-15,poin:10,mix:'gaji baby good gaji baby amplop gaji good tetangga gaji baby bad gaji ladder good gaji arisan baby gaji'}),
 br('🗳️','Nyaleg','Nyaleg','Butuh Relasi 9 dan Rp300 jt. Menang atau boncos',{req:p=>p.rel>=9&&p.uang>=300,why:'Butuh Relasi 9 dan Rp300 jt',uang:-300,vote:true,mix:'gaji pinjam tetangga gaji risk amplop gaji bad tetangga gaji ladder snake gaji risk good gaji pinjam quiz gaji'}),
 br('🎓','Kuliah lagi S2','S2','-Rp150 jt, Otak +6, gaji +Rp25 jt',{uang:-150,otak:6,raise:25,mix:'gaji quiz good gaji quiz ladder gaji quiz bad gaji raise amplop gaji quiz snake gaji good quiz gaji'}),
 br('🤲','Aktif kegiatan sosial','Sosial','+8 poin, Relasi +3',{poin:8,rel:3,mix:'gaji good arisan gaji tetangga good gaji pinjam amplop gaji ladder good gaji arisan bad gaji quiz good gaji'}),
 br('📱','Nyambi jualan online','Sampingan','+Rp150 jt, Relasi +2, -2 poin',{uang:150,rel:2,poin:-2,mix:'gaji mini risk gaji amplop mini gaji bad good gaji ladder risk gaji snake mini gaji tetangga good gaji'})];
const OLD=[
 br('👶','Momong cucu','Cucu','Butuh anak, +4 poin per anak',{req:p=>p.anak>0,why:'Belum punya anak',perKid:4,mix:'good quiz good amplop ladder good tetangga snake arisan good quiz'}),
 br('🌱','Berkebun di kampung','Kebun','+6 poin',{poin:6,mix:'good amplop good ladder good bad arisan snake good tetangga good'}),
 br('🕌','Perbanyak ibadah','Ibadah','+8 poin',{poin:8,mix:'good quiz good arisan ladder good quiz good amplop bad good'}),
 br('🧳','Keliling Indonesia','Jalan','Butuh Rp500 jt, -Rp400 jt, +20 poin',{req:p=>p.uang>=500,why:'Uang belum Rp500 jt',uang:-400,poin:20,mix:'good amplop mini ladder good bad amplop snake good tetangga bad'}),
 br('🧠','Jadi konsultan','Konsultan','Butuh Otak 12, +Rp300 jt',{req:p=>p.otak>=12,why:'Otak belum 12',uang:300,poin:2,mix:'quiz amplop quiz ladder good bad quiz snake amplop good quiz'}),
 br('☕','Buka warung kopi','Warkop','+Rp100 jt, Relasi +3, +4 poin',{uang:100,rel:3,poin:4,mix:'tetangga good pinjam amplop ladder arisan tetangga snake good mini bad'}),
 br('🚴','Komunitas jalan pagi','Sehat','+6 poin, badan lebih sehat',{poin:6,sehat:true,mix:'good good arisan ladder quiz good tetangga snake good amplop arisan'}),
 br('💝','Jadi dermawan','Dermawan','Butuh Rp1 M, -Rp700 jt, +35 poin',{req:p=>p.uang>=1000,why:'Uang belum Rp1 M',uang:-700,poin:35,mix:'good arisan good amplop ladder good pinjam good arisan bad good'}),
 br('✍️','Menulis kisah hidup','Memoar','+7 poin, Otak +3',{poin:7,otak:3,mix:'quiz good amplop ladder quiz good tetangga snake quiz good bad'})];

/* ---------- STAGES ---------- */
const MIX={bayi:'good quiz bad good amplop',
 sd:'good quiz ladder bad amplop good tetangga quiz snake good bad mini amplop good',
 smp:'quiz good ladder bad tetangga snake good quiz amplop pinjam mini ladder good snake',
 sma:'good quiz bad ladder amplop snake good tetangga pinjam quiz good ladder amplop bad',
 lanjut:'good quiz bad amplop ladder mini good tetangga snake quiz pinjam good ladder amplop bad quiz',
 karier:'gaji good cinta quiz gaji ladder risk cinta gaji amplop raise bad gaji baby pinjam fire gaji arisan cinta good gaji tetangga baby mini gaji ladder risk snake gaji amplop baby raise gaji good',
 paruh:'gaji baby good ladder risk gaji fire bad arisan gaji snake amplop raise gaji baby pinjam gaji good tetangga gaji',
 tua:'good quiz amplop ladder tetangga good snake arisan bad pinjam good'};
const mix=(k,shift)=>{const a=MIX[k].split(' '),s=shift%a.length;return[...a.slice(s),...a.slice(0,s),'stop']};
const STAGES=[
 {id:'bayi',phase:'bayi',theme:'kampung',mix:'bayi',lanes:[br('👶','Bayi','Bayi','')]},
 {id:'sd',phase:'sd',theme:'sekolah',mix:'sd',lanes:SDS},
 {id:'smp',phase:'smp',theme:'sekolah',mix:'smp',lanes:SMPS},
 {id:'sma',phase:'sma',theme:'kampung',mix:'sma',lanes:SMAS},
 {id:'lanjut',phase:'kuliah',theme:'kampus',mix:'lanjut',lanes:MAJORS},
 {id:'karier',phase:'kerja',theme:'kota',mix:'karier',lanes:CAREERS.slice(0,9)},
 {id:'paruh',phase:'kerja',theme:'keluarga',mix:'paruh',lanes:MID},
 {id:'tua',phase:'tua',theme:'desa',mix:'tua',lanes:OLD}];

/* ---------- BOARD ---------- */
function buildBoard(){
 STAGES.forEach(st=>{const n=st.lanes.length,gap=n>1?3.1:0,half=(n-1)/2*gap,base=mix(st.mix,0),len=base.length*2.15+(n>1?6:0);
  /* karier lanes are filled per career later; the board has nine slots */
  st.tiles=st.lanes.map((lane,i)=>{const list=lane.mix?[...lane.mix.split(' '),'stop']:mix(st.mix,n>1?i*5:0),m=list.length,k=i-(n-1)/2;
   const tiles=list.map((t,j)=>{const u=(j+.5)/m,open=Math.min(1,Math.sin(Math.PI*u)*3.2);return tile(t,S+(n>1?3:0)+j*2.15,n>1?k*gap*open:Math.sin(j*1.1)*.9)});
   for(let j=1;j<m;j++)link(tiles[j-1],tiles[j]);
   tiles.forEach((t,j)=>{if(t.t==='ladder'){t.to=Math.min(m-1,j+3);t.path=ladder3d(t,tiles[t.to])}if(t.t==='snake'){t.to=Math.max(0,j-3);t.path=snake3d(t,tiles[t.to])}});
   if(n>1&&i<n-1)for(let j=4;j<m-3;j+=4){const a=tiles[j],g=new THREE.Group();g.position.set(a.x+Math.random()-.5,0,a.z+gap/2);world.add(g);const r=Math.random();if(r<.3){hut(g);g.scale.setScalar(.55)}else if(r<.45){shop(g);g.scale.setScalar(.55)}else if(r<.8){tree(g);g.scale.setScalar(.8)}else bush(g)}
   return tiles});
  decorate(S,S+len,half,st.theme);
  const f=frame(S);const g=new THREE.Group();g.position.set(f.p.x,0,f.p.z-half-2.6);world.add(g);
  cyl(.12,.12,3,0x8a5a33,-1.6,1.5,0,g);cyl(.12,.12,3,0x8a5a33,1.6,1.5,0,g);
  sign({bayi:'MASA BAYI',sd:'SEKOLAH DASAR',smp:'SMP',sma:'SMA / SMK / KERJA',lanjut:'KULIAH / KERJA',karier:'DUNIA KERJA',paruh:'PARUH BAYA',tua:'PENSIUN'}[st.id],3.6,.8,'#fffdf6','#23303a',0,2.9,.02,g);
  st.labels=n>1?st.tiles.map((t,i)=>{const l=label('',{x:t[0].x,z:t[0].z});l.visible=false;return l}):[];
  S+=len+2})}
function setLabel(st,i,text){const l=st.labels[i];if(!l)return;l.material.map=textTex(text,384,80,40,'#fffdf6');l.material.needsUpdate=true;const t=st.tiles[i][1];l.position.set(t.x,1.6+(i%3)*.7,t.z);l.scale.set(2,.44,1);l.visible=true}

/* ---------- AVATARS ---------- */
const SKIN=0xe0a878;
function person(g,shirt,pants,o){o=o||{};[-.12,.12].forEach(x=>{box(.17,.42,.19,pants,x,.27,0,g);box(.18,.1,.28,0x222222,x,.05,.04,g)});box(.46,.52,.3,shirt,0,.74,0,g);[-.31,.31].forEach(x=>{box(.12,.22,.15,shirt,x,.9,0,g);box(.1,.26,.12,SKIN,x,.66,0,g)});
 ball(.26,SKIN,0,1.25,0,g);[-.09,.09].forEach(x=>ball(.035,0x1c1c1c,x,1.28,.24,g));mesh(new THREE.SphereGeometry(.28,16,10,0,Math.PI*2,0,Math.PI*.42),o.hair||0x2a1d14,0,1.29,-.02,g);
 if(o.cap){mesh(new THREE.SphereGeometry(.3,16,10,0,Math.PI*2,0,Math.PI*.46),o.cap,0,1.3,0,g);box(.3,.05,.22,o.cap,0,1.36,.28,g)}
 if(o.tie)box(.08,.34,.03,o.tie,0,.76,.16,g);if(o.bag)box(.38,.42,.18,o.bag,0,.76,-.24,g)}
const LOOKS={
 bayi:g=>{box(.42,.34,.5,0xffffff,0,.28,-.05,g);box(.44,.3,.34,0x9fd8ef,0,.45,.14,g);ball(.3,SKIN,0,.82,.26,g);[-.1,.1].forEach(x=>ball(.04,0x1c1c1c,x,.86,.54,g));ball(.08,0xf28ab2,0,.72,.55,g);ball(.07,0x2a1d14,0,1.12,.28,g);[-.24,.24].forEach(x=>{box(.12,.12,.35,SKIN,x,.1,.3,g);box(.13,.13,.32,SKIN,x,.1,-.35,g)})},
 sd:g=>person(g,0xffffff,0xc81d25,{cap:0xc81d25,tie:0xc81d25,bag:0xf2b134}),
 smp:g=>person(g,0xffffff,0x1d3f8a,{cap:0x1d3f8a,tie:0x1d3f8a,bag:0x2f9e5b}),
 sma:g=>person(g,0xffffff,0x8a949c,{cap:0x8a949c,tie:0x8a949c,bag:0x23303a}),
 kuliah:g=>person(g,0xf2b134,0x2b3a55,{bag:0x23303a}),
 asn:g=>person(g,0xb59a63,0x8a7445,{}),
 jas:g=>person(g,0x2b3a55,0x1f2a40,{tie:0xc81d25}),
 hoodie:g=>{person(g,0x4a4e69,0x3b6ea5,{});box(.5,.36,.06,0x23303a,0,.72,.26,g)},
 helm:g=>{person(g,0xf2711c,0x2b3a55,{cap:0xffd60a});box(.48,.08,.32,0xf1f1f1,0,.72,0,g)},
 dokter:g=>{person(g,0xffffff,0x52737f,{tie:0x4a78c4});const t=mesh(new THREE.TorusGeometry(.14,.025,6,16),0x23303a,0,.88,.17,g);t.rotation.x=.2},
 batik:g=>{person(g,0x7a4a24,0x23303a,{});for(let i=0;i<8;i++)ball(.035,0xf2b134,(i%3-1)*.14,.56+Math.floor(i/3)*.16,.16,g)},
 kreator:g=>{person(g,0xf28ab2,0x23303a,{cap:0x23303a});box(.2,.14,.12,0x111111,.42,.86,.18,g);ball(.05,0x4a78c4,.42,.86,.26,g)},
 pilot:g=>{person(g,0xffffff,0x14213d,{cap:0x14213d,tie:0x14213d});box(.3,.06,.05,0xf2b134,0,.95,.16,g)},
 masak:g=>{person(g,0xe4572e,0x23303a,{});cyl(.2,.18,.3,0xffffff,0,1.6,0,g);box(.34,.42,.04,0xfffaf0,0,.6,.17,g)},
 ojol:g=>person(g,0x39a845,0x2b3a55,{cap:0x1f7a34,bag:0x1f7a34}),
 pelaut:g=>{person(g,0xffffff,0x14213d,{cap:0xffffff});[.62,.74,.86].forEach(y=>box(.47,.04,.31,0x1d3f8a,0,y,0,g))},
 tani:g=>{person(g,0x3b6ea5,0x5a4a32,{});mesh(new THREE.ConeGeometry(.5,.24,14),0xd9b45a,0,1.56,0,g)},
 tua:g=>{person(g,0x6b8f71,0x4a4a4a,{hair:0xd9d9d9});cyl(.03,.03,.8,0x6b4a32,.42,.4,.12,g,6);[-.11,.11].forEach(x=>mesh(new THREE.TorusGeometry(.08,.012,6,14),0x222222,x,1.28,.25,g))}};
const WEARS={'Jaga Toko':'kreator','Montir':'helm','Staf Magang':'jas','Driver Ojol':'ojol'};
function makeAvatar(color){const root=new THREE.Group(),body=new THREE.Group(),ride=new THREE.Group();scene.add(root);root.add(body,ride);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,8,24),new THREE.MeshBasicMaterial({color}));ring.rotation.x=Math.PI/2;ring.position.y=.06;root.add(ring);return{root,body,ride,color,key:''}}
function dress(p){if(!p.av)return;const look=p.age==='work'?p.look:p.age,adult=p.age==='work'||p.age==='tua',v=adult?p.veh:'',kids=adult?Math.min(p.anak,v==='car'?3:2):0,mate=adult&&p.married,key=[look,v,mate,kids,p.gold].join(),a=p.av;if(a.key===key)return;a.key=key;
 [a.body,a.ride].forEach(g=>{while(g.children.length)g.remove(g.children[0])});
 const who=(build,x,y,z,k)=>{const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(k);build(g);a.body.add(g)};
 const me=LOOKS[look]||LOOKS.jas,wife=g=>{person(g,0xd94f8a,0x4a2c5a,{hair:p.age==='tua'?0xd9d9d9:0x2a1d14});ball(.15,p.age==='tua'?0xd9d9d9:0x2a1d14,0,1.28,-.24,g)},kid=i=>g=>person(g,[0xffd60a,0x2ec4b6,0xff7b54][i],0x3b3b58,{});
 const wheel3=(x,y,z,r)=>{const t=mesh(new THREE.TorusGeometry(r,.08,8,16),0x1c1c1c,x,y,z,a.ride);t.rotation.y=Math.PI/2};
 if(v==='car'){box(1.25,.4,2,p.gold?0xffc300:a.color,0,.45,0,a.ride,'gloss');box(1.1,.32,.08,0xbfe3ef,0,.8,.62,a.ride,'gloss');box(1.25,.22,.5,p.gold?0xffc300:a.color,0,.72,-.9,a.ride,'gloss');[[-.62,.65],[.62,.65],[-.62,-.65],[.62,-.65]].forEach(w=>wheel3(w[0],.26,w[1],.2));
  who(me,.28,.3,.15,.85);if(mate)who(wife,-.28,.3,.15,.85);for(let i=0;i<kids;i++)who(kid(i),kids===1?0:(i-(kids-1)/2)*.4,.42,-.48,.58)}
 else if(v==='motor'){wheel3(0,.26,.7,.2);wheel3(0,.26,-.7,.2);box(.3,.24,1.3,a.color,0,.42,0,a.ride,'gloss');box(.6,.06,.06,0x333333,0,.95,.55,a.ride);box(.1,.5,.1,0x333333,0,.7,.58,a.ride);
  who(me,0,.28,.06,.9);if(mate)who(wife,0,.3,-.48,.85);if(kids>0)who(kid(0),0,.55,.42,.5);if(kids>1)who(kid(1),0,.62,-.22,.5)}
 else{who(me,0,0,0,1);if(mate)who(wife,.52,0,-.1,.9);for(let i=0;i<kids;i++)who(kid(i),i?.45:-.45,0,-.5,.55)}
 if(p.shown&&!p.silent)fx(a.root.position,'✨',10);p.shown=true}

let culled=null;
function cull(){if(!culled){const b=new THREE.Box3(),v=new THREE.Vector3();world.updateMatrixWorld(true);culled=[];world.children.forEach(o=>{b.setFromObject(o);if(b.isEmpty())return;b.getSize(v);if(v.x<40)culled.push([o,(b.min.x+b.max.x)/2,v.x/2])})}
 const x=cur&&cur.av?cur.av.root.position.x:0,r=overview?48:24;for(const c of culled)c[0].visible=Math.abs(c[1]-x)<r+c[2]}
/* ---------- SEEDED LUCK: every phone runs the same game from one seed ---------- */
let G=Math.random;const seeded=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const grnd=a=>a[Math.floor(G()*a.length)];
const gshuf=a=>a.map(x=>[G(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);

/* ---------- MQTT ROOM ---------- */
const BROKERS=window.UT_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(16).padStart(2,'0')).join('');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clean=s=>String(s||'').replace(/[<>&"]/g,'').trim().slice(0,10);
const Net={on:false,id:uid(),m:null,topic:'',log:new Map(),waiters:new Map(),handler:null,
 open(url){return new Promise(res=>{let m,done=false;try{m=window.mqtt.connect(url,{clientId:'ut_'+Net.id,clean:false,connectTimeout:5000,reconnectPeriod:2000,keepalive:30})}catch(e){return res(null)}
  const end=ok=>{if(done)return;done=true;clearTimeout(t);if(!ok)m.end(true);res(ok?m:null)};const t=setTimeout(()=>end(false),6000);
  m.once('connect',()=>m.subscribe(Net.topic,{qos:1},err=>end(!err)));m.on('error',()=>end(false))})},
 use(m){Net.m=m;m.on('message',(_,b)=>{let x;try{x=JSON.parse(b.toString())}catch(e){return}if(!x)return;
   if(x.t==='chat')return Talk.add(x);if(x.t==='w')return Watch.recv(x);if(x.t==='react')return Watch.react(x);if(String(x.t).startsWith('v-'))return void Talk.signal(x);
   if(x.t==='d'){if(Net.log.has(x.k))return;Net.log.set(x.k,x);const w=Net.waiters.get(x.k);if(w){Net.waiters.delete(x.k);w(x)}}
   else if(x.t==='need'){const p=players[+String(x.k).split(':')[0]];if(p&&p.local&&Net.log.has(x.k))Net.send(Net.log.get(x.k))}
   else if(Net.handler)Net.handler(x)})},
 send(o){if(Net.m)Net.m.publish(Net.topic,JSON.stringify(o),{qos:1})},
 recv(k){return Net.log.has(k)?Promise.resolve(Net.log.get(k)):new Promise(r=>Net.waiters.set(k,r))}};

/* pass-and-play: several people share this phone, so ask for a hand-over first */
let HOT=false,holder=null;
async function hand(p){if(!HOT||p.bot||holder===p)return;holder=p;$('bar').style.display='none';hud();
 await uiAsk(p,`📱 Oper HP ke ${esc(p.name)}`,'Yang lain jangan ngintip dulu.',[['Aku '+esc(p.name)+', lanjut']])}

/* one choice by one player: decided on their phone, replayed on everyone else's */
async function decide(p,botFn,uiFn,opts){
 if(p.bot)return botFn();
 if(!Net.on){await hand(p);return uiFn()}
 const k=p.i+':'+(p.n++),got=Net.recv(k);let open=true;
 if(p.local&&!Net.log.has(k)){uiFn().then(v=>{if(open)Net.send({t:'d',k,v})});Watch.cast(k)}
 const stop=p.local?null:waiting(p,k);if(stop)Watch.begin(k);
 const r=await got;open=false;Watch.stop();if(stop){stop();if(opts&&!r.bot&&opts[r.v])await Watch.pick(p,String(opts[r.v][0]).replace(/<[^>]*>/g,''),r.v);Watch.end()}
 if(r.bot){p.bot=true;if(p.local){hide();$('bar').style.display='none'}toast(`🤖 ${p.name} sekarang dimainkan bot`);return botFn()}
 return r.v}
function waiting(p,k){const el=$('wait');let sec=0;el.style.display='flex';el.innerHTML='';Watch.bar(el,p);
 const iv=setInterval(()=>{sec++;if(sec%8===0)Net.send({t:'need',k});if(sec===90){const b=document.createElement('button');b.textContent='Ganti bot';b.onclick=()=>Net.send({t:'d',k,bot:true});el.appendChild(b)}},1000);
 return()=>{clearInterval(iv);el.style.display='none';el.innerHTML=''}}

const uiRoll=()=>new Promise(res=>{$('bar').style.display='block';$('roll').textContent=HOT&&holder?`🎲 ${holder.name}, kocok!`:rollText;$('roll').onclick=()=>{$('bar').style.display='none';res(1)}});
ask=(p,title,text,opts)=>decide(p,()=>{const open=opts.map((o,i)=>o[2]?-1:i).filter(i=>i>=0);return grnd(open)},()=>uiAsk(p,title,text,opts),opts);
cards=(p,title,text,items,n)=>decide(p,()=>Math.floor(G()*items.length),()=>uiCards(p,title,text,items,n));
wheel=(p,title,text,segs)=>decide(p,()=>Math.floor(G()*segs.length),()=>uiWheel(p,title,text,segs));
timingGame=(p,title,text)=>decide(p,()=>Math.floor(G()*4),()=>uiTiming(p,title,text));
memoryGame=p=>decide(p,()=>Math.floor(G()*5),()=>uiMemory(p));
mashGame=p=>decide(p,()=>G()<.5,()=>uiMash(p));
catchGame=p=>decide(p,()=>Math.floor(G()*12)*5-10,()=>uiCatch(p));
marketGame=(p,name,vol)=>decide(p,()=>Math.round((.3+G()*1.9)*10)/10,()=>uiMarket(p,name,vol));
async function rollBtn(p,d){if(p.bot){toast(`${p.name} dapat ${d}`);await wait(250);return}
 await decide(p,()=>1,uiRoll);if(p.local)await throwDie(d);else{toast(`${p.name} dapat ${d}`);await throwDie(d)}}

/* ---------- LOBBY ---------- */
const NAMES=['Bima','Sari','Ucok','Dewi'];
let rollText;
/* one phone, 2 to 4 people taking turns */
function hotSetup(){const s=sheet(`<h2>👥 Gantian di 1 HP</h2><p>Isi nama pemain (2 sampai 4). HP-nya dioper tiap giliran.</p>${[0,1,2,3].map(i=>`<input id="hn${i}" maxlength="10" placeholder="Pemain ${i+1}${i>1?' (boleh kosong)':''}">`).join('')}<button id="hb" class="alt">Isi kursi kosong dengan bot: TIDAK</button><button id="hg">Mulai</button><button id="hx" class="alt">Kembali</button>`);let bots=false;
 $('hb').onclick=()=>{bots=!bots;$('hb').textContent='Isi kursi kosong dengan bot: '+(bots?'YA':'TIDAK')};$('hx').onclick=()=>menu();
 $('hg').onclick=()=>{const list=[];[0,1,2,3].forEach(i=>{let n=clean($('hn'+i).value)||(i<2?'Pemain '+(i+1):'');if(!n)return;while(list.some(q=>q.name===n))n=n.slice(0,8)+'2';list.push({name:n})});
  if(bots)for(const n of NAMES){if(list.length>=4)break;if(!list.some(q=>q.name===n))list.push({name:n,bot:true})}run({seed:Math.random()*2**31|0,hot:true,players:list})}}
function menu(msg){const saved=(()=>{try{return localStorage.getItem('ut-name')||''}catch(e){return''}})();
 const s=sheet(`<h2>🎲 Ular Tangga Kehidupan</h2><p>Dari bayi sampai pensiun. Sendiri lawan bot, atau bareng teman (maks. 4 orang).</p>
 <input id="nm" maxlength="10" placeholder="Nama kamu" value="${esc(saved)}"><button id="solo">🤖 Main sendiri</button><button id="hot" class="alt">👥 Gantian di 1 HP</button><button id="mk" class="alt">🏠 Buat room</button>
 <input id="code" maxlength="5" placeholder="Kode room" autocapitalize="characters"><button id="jn" class="alt">🚪 Gabung room</button><p id="err">${msg||''}</p><a href="/games" style="display:block;text-align:center;color:inherit;font-size:14px;font-weight:700;padding:10px">← Game lain</a>`);
 const name=()=>{const n=clean($('nm').value)||'Kamu';try{localStorage.setItem('ut-name',n)}catch(e){}return n};
 const busy=t=>{$('err').textContent=t;['solo','hot','mk','jn'].forEach(i=>$(i).disabled=true)};
 rollText=rollText||$('roll').textContent;$('hot').onclick=hotSetup;
 $('solo').onclick=async()=>{const me=name();hide();const i=await uiAsk({},'🤖 Lawan berapa bot?','',[['3 bot','Paling rame'],['2 bot'],['1 bot','Lebih cepat']]),n=[3,2,1][i];
  run({seed:Math.random()*2**31|0,players:[{id:Net.id,name:me},...NAMES.filter(x=>x!==me).slice(0,n).map(x=>({name:x,bot:true}))]})};
 $('mk').onclick=async()=>{const me=name();busy('Membuat room…');const code=Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random()*31|0]).join('');Net.topic='ulartanggakehidupan/v4/'+code;
  for(const url of BROKERS){const m=await Net.open(url);if(m){Net.use(m);Talk.show(me);return hostLobby(code,me)}}menu(NOBROKER)};
 $('jn').onclick=async()=>{const me=name(),code=$('code').value.toUpperCase().trim();if(code.length!==5){$('err').textContent='Kode room 5 huruf/angka.';return}
  busy('Mencari room…');Net.topic='ulartanggakehidupan/v4/'+code;let reached=false;
  for(const url of BROKERS){const m=await Net.open(url);if(!m)continue;reached=true;Net.use(m);
   const r=await new Promise(res=>{const t=setTimeout(()=>res(null),3500);Net.handler=x=>{if((x.t==='lobby'&&x.players.some(q=>q.id===Net.id))||((x.t==='full'||x.t==='busy')&&x.id===Net.id)){clearTimeout(t);res(x)}};Net.send({t:'hi',id:Net.id,name:me})});
   if(r&&r.t==='lobby'){Talk.show(me);return guestLobby(code,r.players)}if(r){m.end(true);return menu(r.t==='full'?'Room sudah penuh.':'Permainan di room itu sudah mulai.')}m.end(true)}
  menu(reached?'Room tidak ditemukan. Cek kodenya.':NOBROKER)}}
const NOBROKER='Tidak bisa tersambung ke server room. Cek internet. Kalau dibuka dari link claude.ai, room memang diblokir: pakai file yang di-upload ke Vercel.';
const roster=list=>`<div id="roster">${list.map((q,i)=>`<div style="--c:#${COLORS[i].toString(16).padStart(6,'0')}">${esc(q.name)}${q.id===Net.id?' (kamu)':''}${q.bot?' 🤖':''}</div>`).join('')}</div>`;
const shareRoom=code=>Invite.share($('sh'),{title:'Ular Tangga Kehidupan',text:'Main Ular Tangga Kehidupan bareng yuk! Kode room: '+code,code});
function hostLobby(code,me){const list=[{id:Net.id,name:me}];let bots=false,started=false;
 const draw=()=>{const s=sheet(`<h2>🏠 Room <span class="code">${code}</span></h2><p>Kirim link-nya, teman tinggal buka dan gabung. Bisa juga pakai kode di atas.</p>${roster(list)}
  <button id="sh" style="background:#1f8f55;box-shadow:0 4px 0 #12613a">📤 Bagikan link room</button><button id="bt" class="alt">Isi kursi kosong dengan bot: ${bots?'YA':'TIDAK'}</button><button id="go">Mulai (${list.length} pemain)</button>`);
  $('sh').onclick=()=>shareRoom(code);$('bt').onclick=()=>{bots=!bots;draw()};
  $('go').onclick=()=>{const all=list.slice();if(bots||all.length<2)for(const n of NAMES){if(all.length>=4)break;if(!all.some(q=>q.name===n))all.push({name:n,bot:true})}started=true;Net.send({t:'start',seed:Math.random()*2**31|0,players:all})}};
 Net.handler=x=>{if(x.t==='hi'){if(list.some(q=>q.id===x.id))return Net.send({t:'lobby',players:list});if(started)return Net.send({t:'busy',id:x.id});if(list.length>=4)return Net.send({t:'full',id:x.id});
   let n=clean(x.name)||'Teman';while(list.some(q=>q.name===n))n=n.slice(0,8)+'2';list.push({id:x.id,name:n});Net.send({t:'lobby',players:list});draw()}
  else if(x.t==='start')begin(x)};draw()}
function guestLobby(code,list){const draw=l=>{sheet(`<h2>🚪 Room <span class="code">${code}</span></h2><p>Menunggu tuan rumah menekan Mulai…</p>${roster(l)}<button id="sh" class="alt">📤 Ajak teman lain</button>`);$('sh').onclick=()=>shareRoom(code)};
 Net.handler=x=>{if(x.t==='lobby')draw(x.players);else if(x.t==='start'&&x.players.some(q=>q.id===Net.id))begin(x)};draw(list)}
function begin(cfg){if(Net.on)return;Net.on=true;run(cfg)}

/* ---------- ENDING: every card gets its own moment ---------- */
async function reveal(me){const shelf=$('shelf'),box_=document.createElement('div');box_.id='reveal';$('end').appendChild(box_);let skip=false,next=null;
 box_.innerHTML='<div id="rstage"></div><button id="skip" class="alt">Lewati animasi</button>';$('skip').onclick=()=>{skip=true;if(next)next()};
 const slots=me.items.map(it=>{const d=document.createElement('div');d.className='thing';d.style.visibility='hidden';d.innerHTML=`<i>${it[0]}</i>${it[1]}`;shelf.appendChild(d);return d});
 for(let n=0;n<me.items.length&&!skip;n++){const[icon,name,age,note]=me.items[n],c=document.createElement('div');
  c.className='rcard a'+n%4;c.innerHTML=`<small>${age} · ${n+1}/${me.items.length}</small><i>${icon}</i><h3>${name}</h3><p>${note||''}</p>`;$('rstage').appendChild(c);
  confetti([icon,'✨']);beep(380+n*22,.08);setTimeout(()=>beep(620+n*22,.12),130);
  await new Promise(r=>{next=r;c.onclick=r;setTimeout(r,1700*SPEED)});
  if(!skip){slots[n].scrollIntoView({block:'nearest'});const a=c.getBoundingClientRect(),b=slots[n].getBoundingClientRect();
   await new Promise(r=>{const an=c.animate([{transform:'none',opacity:1},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(.22)`,opacity:.6}],{duration:420*SPEED,easing:'ease-in',fill:'forwards'});an.onfinish=r;setTimeout(r,800)})}
  c.remove();slots[n].style.visibility='visible'}
 slots.forEach(d=>d.style.visibility='visible');box_.remove()}
/* ---------- CHAT AND VOICE (rooms only, voice is off until switched on) ---------- */
const Talk={stream:null,pcs:new Map(),unread:0,name:'',
 show(name){Talk.name=name;$('talkbtn').style.display='block'},
 badge(){$('talkbtn').innerHTML='💬'+(Talk.unread?`<em>${Talk.unread}</em>`:'')+(Talk.stream?'<s>🎙️</s>':'')},
 say(text){text=String(text).trim().slice(0,120);if(text)Net.send({t:'chat',from:Net.id,name:Talk.name,text})},
 add(x){const d=document.createElement('div'),b=document.createElement('b');b.textContent=x.from===Net.id?'Kamu':String(x.name).slice(0,10);d.append(b,' '+String(x.text).slice(0,120));if(x.from===Net.id)d.className='me';const l=$('msgs');l.appendChild(d);l.scrollTop=1e6;while(l.children.length>40)l.firstChild.remove();
   if(x.from!==Net.id&&$('talk').style.display!=='flex'){Talk.unread++;Talk.badge();toast(`💬 ${String(x.name).slice(0,10)}: ${String(x.text).slice(0,40)}`);beep(900,.05)}},
 note(t){$('vnote').textContent=t},
 drop(id){const c=Talk.pcs.get(id);if(c){Talk.pcs.delete(id);c.pc.close();c.audio.remove()}Talk.count()},
 count(){if(Talk.stream)Talk.note(`Mikrofon aktif · tersambung ke ${[...Talk.pcs.values()].filter(c=>c.pc.connectionState==='connected').length} orang`)},
 peer(id){Talk.drop(id);const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),audio=document.createElement('audio');audio.autoplay=true;audio.setAttribute('playsinline','');document.body.appendChild(audio);
   Talk.stream.getTracks().forEach(t=>pc.addTrack(t,Talk.stream));pc.ontrack=e=>{audio.srcObject=e.streams[0];audio.play().catch(()=>{})};pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed')Talk.note('Suara gagal tersambung ke satu teman. Coba pakai WiFi yang sama.');else Talk.count()};Talk.pcs.set(id,{pc,audio});return pc},
 async sdp(id,pc,d){await pc.setLocalDescription(d);if(pc.iceGatheringState!=='complete')await new Promise(r=>{const t=setTimeout(r,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}})});
   Net.send({t:'v-sdp',from:Net.id,to:id,d:pc.localDescription})},
 async signal(x){if(x.from===Net.id||typeof x.from!=='string')return;
  if(x.t==='v-off')return Talk.drop(x.from);
  if(!Talk.stream||(x.to&&x.to!==Net.id))return;
  try{if(x.t==='v-join'||x.t==='v-here'){if(x.t==='v-join')Talk.drop(x.from);
     if(Net.id<x.from){if(!Talk.pcs.has(x.from)){const pc=Talk.peer(x.from);await Talk.sdp(x.from,pc,await pc.createOffer())}}else if(x.t==='v-join')Net.send({t:'v-here',from:Net.id,to:x.from})}
   else if(x.t==='v-sdp'){if(x.d.type==='offer'){const pc=Talk.peer(x.from);await pc.setRemoteDescription(x.d);await Talk.sdp(x.from,pc,await pc.createAnswer())}else{const c=Talk.pcs.get(x.from);if(c&&c.pc.signalingState==='have-local-offer')await c.pc.setRemoteDescription(x.d)}}}catch(e){console.warn('voice',e)}},
 async voice(){if(Talk.stream){Net.send({t:'v-off',from:Net.id});Talk.stream.getTracks().forEach(t=>t.stop());Talk.stream=null;[...Talk.pcs.keys()].forEach(id=>Talk.drop(id));$('mic').textContent='🎙️ Aktifkan suara';Talk.note('Suara mati.');return Talk.badge()}
   $('mic').disabled=true;try{Talk.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});$('mic').textContent='🔇 Matikan suara';Talk.count();Net.send({t:'v-join',from:Net.id})}
   catch(e){Talk.note('Mikrofon tidak bisa dipakai. Izinkan mic di browser, dan buka lewat link https.')}$('mic').disabled=false;Talk.badge()},
 init(){$('talkbtn').onclick=()=>{const t=$('talk'),o=t.style.display==='flex';t.style.display=o?'none':'flex';if(!o){Talk.unread=0;Talk.badge();$('msgs').scrollTop=1e6}};
  $('tclose').onclick=()=>$('talk').style.display='none';$('mic').onclick=Talk.voice;
  $('tform').onsubmit=e=>{e.preventDefault();Talk.say($('tin').value);$('tin').value=''};
  ['😂','🔥','😭','👏','Giliranmu!','Wkwk'].forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>Talk.say(q);$('quick').appendChild(b)});
  addEventListener('pagehide',()=>{if(Talk.stream)Net.send({t:'v-off',from:Net.id})})}};
/* ---------- WATCHING: while someone else decides, their sheet is mirrored here live ---------- */
/* The player's phone sends its sheet as plain data. This side rebuilds it from a short list of tags and styles,
   never from HTML, because anyone could publish to the public brokers. It lives in a shadow root so its ids stay apart. */
const Watch={key:null,last:null,shown:false,hidden:false,timer:0,ids:new WeakMap(),seq:0,root:null,hist:[],lastReact:0,
 TAGS:new Set(['div','span','b','i','em','p','h2','small','button','canvas','br']),CSS:['left','top','width','height','background','animationDuration','transform','fontSize','textAlign'],EMO:['😂','🔥','👏','😱'],
 snap(e,depth=0){if(e.nodeType===3)return e.data.trim()?e.data.slice(0,300):null;const tag=e.nodeType===1?e.tagName.toLowerCase():'';if(!Watch.TAGS.has(tag)||depth>6)return null;
  if(!Watch.ids.has(e))Watch.ids.set(e,++Watch.seq);const st={};for(const k of Watch.CSS)if(e.style[k])st[k]=e.style[k];const c=e.style.getPropertyValue('--c');if(c)st['--c']=c;
  return[Watch.ids.get(e),tag,e.id,e.className,st,e.disabled?1:0,[...e.childNodes].map(n=>Watch.snap(n,depth+1)).filter(x=>x!==null)]},
 /* sending side */
 cast(k){Watch.stop();if(!players.some(q=>!q.local&&!q.bot))return;let prev='',at=0;
  const push=()=>{const sh=$('sheet');let s=null;if(sh.style.display==='block'){const h=sh.querySelector('h2');s=h&&h.textContent.startsWith('🤫')?[[-1,'h2','','',{},0,['🤫 Lagi menulis cita-cita rahasia…']]]:[...sh.childNodes].map(n=>Watch.snap(n)).filter(x=>x!==null)}
   const j=JSON.stringify(s),now=Date.now();if(j===prev&&(!s||now-at<2500))return;prev=j;at=now;if(Net.m)Net.m.publish(Net.topic,JSON.stringify({t:'w',k,s}),{qos:0})};
  Watch.timer=setInterval(push,280);setTimeout(push,30)},
 stop(){clearInterval(Watch.timer);Watch.timer=0},
 /* receiving side */
 recv(x){if(typeof x.k!=='string'||(x.s!==null&&!Array.isArray(x.s)))return;Watch.last=x;if(x.k===Watch.key)Watch.paint()},
 begin(k){Watch.key=k;Watch.hist=[];Watch.root.replaceChildren();Watch.root.keep=new Map();Watch.paint()},
 end(){Watch.key=null;Watch.show(false)},
 show(on){Watch.shown=on&&!Watch.hidden;$('watch').style.display=Watch.shown?'block':'none'},
 paint(){const x=Watch.last;if(!x||x.k!==Watch.key||!x.s||!x.s.length)return Watch.show(false);let left=260;
  const fill=(node,list,depth)=>{const keep=node.keep||(node.keep=new Map()),want=[],used=new Set();
   for(const c of list){if(left--<=0)break;if(typeof c==='string'){const t=document.createTextNode(c.slice(0,300));want.push(t);continue}
    if(!Array.isArray(c)||!Watch.TAGS.has(c[1])||depth>6||used.has(c[0]))continue;const[id,tag,eid,cls,st,off,kids]=c;let e=keep.get(id);if(!e||e.localName!==tag){e=document.createElement(tag);keep.set(id,e);if(tag==='canvas'){e.width=600;e.height=240;e.style.width='100%'}}used.add(id);
    const safe=/^[\w-]{1,20}$/.test(eid)?eid:'';if(e.id!==safe)e.id=safe;const cn=/^[\w -]{0,60}$/.test(cls)?cls:'';if(e.className!==cn)e.className=cn;if(tag==='button')e.disabled=!!off;
    for(const k of[...Watch.CSS,'--c']){let v=st&&typeof st[k]==='string'?st[k]:'';if(v.length>900||/url|image|[;{}]/i.test(v))v='';if(k==='--c')e.style.setProperty(k,v);else if(tag!=='canvas'&&e.style[k]!==v)e.style[k]=v}
    if(Array.isArray(kids))fill(e,kids,depth+1);want.push(e)}
   for(const[id]of keep)if(!used.has(id))keep.delete(id);
   const same=new Set(want);[...node.childNodes].forEach(n=>{if(!same.has(n))n.remove()});want.forEach((n,i)=>{if(node.childNodes[i]!==n)node.insertBefore(n,node.childNodes[i]||null)})};
  fill(Watch.root,x.s,0);Watch.chart();Watch.show(true)},
 /* the market game draws on a canvas, so redraw it from the numbers */
 chart(){const c=Watch.root.querySelector('canvas'),v=c&&parseFloat((Watch.root.querySelector('#mv')||{}).textContent);if(!c||!(v>=0))return;const h=Watch.hist;h.push(v);if(h.length>60)h.shift();
  const g=c.getContext('2d');g.clearRect(0,0,600,240);g.strokeStyle=v>=1?'#2f9e5b':'#c0392b';g.lineWidth=6;g.lineJoin='round';g.beginPath();h.forEach((y,i)=>g[i?'lineTo':'moveTo'](i*10,230-Math.min(3,y)*72));g.stroke()},
 async pick(p,label,i){const b=Watch.shown&&Watch.root.querySelectorAll('button')[i];if(b){b.classList.add('picked');b.scrollIntoView({block:'nearest'});await wait(750)}else toast(`${p.name}: ${label}`)},
 /* a short card for what just happened to someone else */
 card(p,icon,title,text,kind){const c=$('wcard'),big=document.createElement('i'),d=document.createElement('div'),s=document.createElement('small');big.textContent=icon;s.textContent=p.name;const b=document.createElement('b');b.textContent=title;const t=document.createElement('p');t.innerHTML=text;d.append(s,b,t);
  c.replaceChildren(big,d);c.className='';void c.offsetWidth;c.className='on '+(kind||'info');c.style.setProperty('--c','#'+p.av.color.toString(16).padStart(6,'0'));clearTimeout(Watch.ct);Watch.ct=setTimeout(()=>{c.className=''},2600)},
 react(x){const now=Date.now();if(!Watch.EMO.includes(x.e)||!cur||!cur.av||now-Watch.lastReact<120)return;Watch.lastReact=now;fx(cur.av.root.position,x.e,5);beep(720,.04)},
 bar(el,p){const n=document.createElement('span');n.textContent=`👀 ${p.name}`;el.appendChild(n);
  for(const e of Watch.EMO){const b=document.createElement('button');b.className='re';b.textContent=e;b.setAttribute('aria-label','Kirim '+e);b.onclick=()=>{b.disabled=true;setTimeout(()=>{b.disabled=false},500);Net.send({t:'react',e})};el.appendChild(b)}
  const h=document.createElement('button');h.className='re eye';const look=()=>{h.textContent=Watch.hidden?'🙈':'👁️';h.setAttribute('aria-label',Watch.hidden?'Tampilkan layar teman':'Sembunyikan layar teman')};look();h.onclick=()=>{Watch.hidden=!Watch.hidden;look();Watch.paint()};el.appendChild(h)},
 init(){const w=document.createElement('div');w.id='watch';w.setAttribute('aria-hidden','true');const box_=document.createElement('div');box_.inert=true;w.appendChild(box_);const c=document.createElement('div');c.id='wcard';document.body.append(w,c);
  const sh=box_.attachShadow({mode:'open'}),st=document.createElement('style');st.textContent=document.querySelector('style').textContent+`#sheet{position:static!important;display:block!important;width:auto!important;max-width:none!important;max-height:none!important;box-shadow:none!important;border-radius:0!important;padding:14px 16px 18px!important;animation:none!important;zoom:.66}
   .meter i,#road span{transition:left .3s linear,top .3s linear}
   .grid:not(.four) .card{aspect-ratio:1.35}.picked{outline:5px solid #2f9e5b;outline-offset:2px;transform:scale(1.03)}`;Watch.root=document.createElement('div');Watch.root.id='sheet';sh.append(st,Watch.root)}};
/* ---------- choices that come back later ---------- */
const decks={};const draw=(k,a)=>{if(!decks[k]||!decks[k].length)decks[k]=gshuf(a);return decks[k].pop()};
const others=p=>players.filter(q=>q!==p);
const say=(p,title,text,kind)=>announce(p,title,text,kind||'info');
const choose=(p,title,text,opts)=>ask(p,title,text,opts);

async function garage(p){if(p.veh==='car')return;
 const o=[['🚗 Mobil keluarga','-Rp250 jt, +5 poin'],['🛵 Motor','-Rp20 jt, +2 poin'],['🚶 Nanti dulu','Uang aman']];if(p.veh==='motor')o[1]=['🛵 Motormu masih kuat','Tidak beli apa-apa'];
 const i=await choose(p,'🏬 Mampir showroom','Keluarga ikut kelihatan di kendaraanmu.',o);
 if(i===0){p.veh='car';add(p,-250,5);item(p,'🚗','Beli mobil','Akhirnya nggak kehujanan');await say(p,'🚗 Mobil baru!','Selamat menikmati cicilan. <b>+5 poin</b>','good')}
 else if(i===1&&!p.veh){p.veh='motor';add(p,-20,2);item(p,'🛵','Beli motor','Siap boncengan')}dress(p)}

const FRIEND_BACK={
 ngutang:['Teman SD yang suka ngutang muncul. “Bro, modalin usahaku Rp100 jt.”','Modalin','Tolak halus',-100,450,.35],
 ambis:['Teman ambismu dari SD sekarang direktur. Ia ngajak gabung proyek besar.','Gabung','Masih betah',-30,260,.6],
 relasi:['Anak orang dalam nawarin proyek “pasti cair”.','Ambil proyek','Takut diperiksa',0,300,.5],
 mlm:['Teman SD-mu: “Aku nggak jualan kok, cuma mau sharing peluang.”','Ikut gabung','Pura-pura ada rapat',-80,240,.2],
 nongkrong:['Si Nongkrong mau buka warkop bareng.','Patungan','Jadi pelanggan aja',-80,220,.55],
 mabar:['Teman mabarmu bikin tim esports dan cari sponsor.','Sponsori','Main aja',-60,240,.4],
 eksis:['Teman eksismu ngajak kolab bikin brand skincare.','Kolab','Lewat dulu',-100,350,.45],
 hemat:['Teman hematmu ngajak nabung emas bareng, jangka panjang.','Ikut','Tidak',-100,190,.95],
 alim:['Teman alimmu ngajak patungan warung wakaf.','Ikut','Lain kali',-50,90,.9]};

const STORY={
 sd:async p=>{const i=await choose(p,'🐔 Celengan ayam','Nenek kasih uang. Mau diapakan?',[['Masukin celengan','Sabar… suatu hari dibuka'],['Jajan cilok sekampung','+2 poin sekarang']]);if(i===0){p.fl.nabung=true;p.otak+=1;hud()}else{p.rel+=1;add(p,0,2)}},
 smp:async p=>{const i=await choose(p,'😠 Teman sekelas dibully','Dia pendiam, duduk paling belakang.',[['Bela dia','Bisa ikut kena, Relasi +2'],['Pura-pura nggak lihat','Aman']]);if(i===0){p.fl.bela=true;p.rel+=2;add(p,0,-1)}},
 sma:async p=>{if(p.fl.nabung){add(p,40,2);await say(p,'🐔 Celengan dipecah','Ingat waktu SD kamu nabung? Isinya <b>+Rp40 jt</b>.','good')}
  const i=await choose(p,'📱 HP baru','Semua teman sudah ganti. Paylater menggoda.',[['Gas paylater','+4 poin sekarang'],['HP lama masih bisa','Nggak terjadi apa-apa… kan?']]);if(i===0){p.fl.paylater=true;add(p,0,4)}},
 lanjut:async p=>{const i=await choose(p,'🌙 Anak muda, banyak tenaga','Malam-malammu dipakai buat apa?',[['Ambil kerja sampingan','+Rp80 jt, begadang terus'],['Ikut organisasi','Relasi +4'],['Tidur cukup','+2 poin']]);if(i===0){p.fl.begadang=true;add(p,80,0)}else if(i===1){p.rel+=4;hud()}else add(p,0,2)},
 karier:async p=>{
  if(p.fl.bela){p.raise+=30;await say(p,'🤝 HRD-nya kenal kamu','Anak pendiam yang dulu kamu bela waktu SMP sekarang kepala HRD. <b>Gaji +Rp30 jt</b>','good');item(p,'🤝','Dibalas teman SMP','Kebaikan lama kembali')}
  if(p.fl.paylater){add(p,-90,-2);p.fl.blacklist=true;await say(p,'📵 Tagihan paylater SMA','HP waktu SMA itu bunganya beranak. <b>-Rp90 jt</b><br>Skor kreditmu merah: rumah di kota tertutup.','bad');item(p,'📵','Utang paylater','Warisan HP SMA')}
  const f=FRIEND_BACK[p.friend];if(f){const i=await choose(p,'📞 Teman lama menelepon',f[0],[[f[1],f[3]?`Modal ${rp(-f[3])}, hasilnya nanti`:'Hasilnya nanti'],[f[2],'+1 poin']]);if(i===0){p.fl.deal=f;add(p,f[3],0);item(p,'📞','Deal teman SD',p.teman)}else{add(p,0,1)}}
  await garage(p)},
 paruh:async p=>{const f=p.fl.deal;if(f){if(G()<f[5]){add(p,f[4],4);p.fl.dealWin=true;await say(p,'💰 Teman SD-mu menepati janji',`${p.teman} datang bawa hasil. <b>+${rp(f[4])}</b>`,'good')}else{add(p,0,-5);p.fl.dealLost=true;await say(p,'🕳️ Gara-gara teman SD',`${p.teman} menghilang, modalmu ikut. <b>-5 poin</b>`,'bad')}}
  const i=await choose(p,'🏥 Orang tua sakit','Telepon dari kampung jam 2 pagi.',[['Pulang dan rawat','-Rp120 jt, +8 poin'],['Kirim uang saja','-Rp60 jt, +1 poin'],['Lagi sibuk banget','Uang utuh']]);
  if(i===0){p.fl.ortu=true;add(p,-120,8);item(p,'🫂','Merawat orang tua','Tidak ada yang disesali')}else if(i===1)add(p,-60,1);else{p.fl.sibuk=true;add(p,0,-4)}
  await garage(p)},
 tua:async p=>{if(p.fl.begadang){add(p,-150,-4);await say(p,'🏥 Badan menagih','Begadang waktu muda ada nota-nya. <b>-Rp150 jt · -4 poin</b>','bad')}else{add(p,0,4);await say(p,'🚶 Lutut masih juara','Dulu kamu jaga badan. <b>+4 poin</b>','good')}
  if(p.fl.ortu&&p.anak){add(p,0,8);await say(p,'🫶 Anakmu meniru','Mereka lihat caramu merawat orang tua. Sekarang kamu yang dirawat. <b>+8 poin</b>','good')}
  await settle(p)}};
async function story(p){const id=STAGES[p.stage].id,tiles=STAGES[p.stage].tiles[p.lane];if(!STORY[id]||p.seen[id]||p.at<Math.floor(tiles.length*.4))return;p.seen[id]=true;await STORY[id](p);hud()}
const regret=p=>p.fl.sibuk?'Terlalu sibuk waktu orang tua sakit':p.fl.dealLost?'Percaya sama '+p.teman:p.fl.paylater?'HP paylater waktu SMA':p.fl.begadang?'Begadang sampai badan protes':!p.married?'Nggak sempat bilang suka':'Hampir nggak ada';

/* ---------- players meddle with each other ---------- */
async function kondangan(p){const amt=[5,20,50,0];let total=0;
 for(const q of others(p)){const i=await choose(q,`💌 Undangan dari ${esc(p.name)}`,`${esc(p.name)} menikah. Amplopmu berapa?`,[['Rp5 jt','Standar tetangga'],['Rp20 jt','Sahabat, +2 poin'],['Rp50 jt','Sultan, +4 poin'],['Pura-pura sibuk','-2 poin']]);
  add(q,-amt[i],[0,2,4,-2][i]);total+=amt[i];toast(amt[i]?`💌 ${q.name} ngamplop ${rp(amt[i])}`:`🙈 ${q.name} nggak datang`);await wait(600)}
 if(total)add(p,total,1);await say(p,'💌 Hitung amplop',`Terkumpul <b>${rp(total)}</b> dari teman-teman.`,'good')}
async function tikung(p){const rivals=others(p).filter(q=>!q.married&&q.age==='work');if(!rivals.length||G()>.6)return false;const q=grnd(rivals);
 const i=await choose(q,'😏 Kesempatan menikung',`${esc(p.name)} lagi PDKT sama orang yang juga kamu taksir.`,[['Tikung!','-Rp10 jt, peluang naik sesuai Relasi'],['Restui saja','+2 poin']]);
 if(i===1){add(q,0,2);return false}add(q,-10,0);
 if(G()<Math.max(.15,Math.min(.8,.4+(q.rel-p.rel)*.04))){q.married=true;add(q,0,4);item(q,'💍','Menikah hasil nikung',`Direbut dari ${p.name}`);add(p,0,-3);toast(`💔 ${q.name} menikung ${p.name}!`);await say(p,'💔 Ditikung teman sendiri',`${esc(q.name)} gerak lebih cepat. <b>-3 poin</b>`,'bad');await say(q,'😏 Berhasil nikung','Dia pilih kamu.','good');await kondangan(q);return true}
 add(q,0,-2);toast(`🙅 Tikungan ${q.name} gagal`);await wait(600);return false}
async function promotion(p){const rivals=others(p).filter(q=>q.job&&q.age==='work');
 const opts=[['Main bersih','Gaji +Rp20 jt, +1 poin']].concat(rivals.map(q=>[`Sikut ${esc(q.name)}`,'Gaji +Rp45 jt, dia -Rp15 jt, kamu -3 poin']));
 const i=await choose(p,'⭐ Lowongan naik jabatan','Cara mainmu bagaimana?',opts);
 if(i===0){p.raise+=20;add(p,0,1)}else{const q=rivals[i-1];p.raise+=45;q.raise-=15;add(p,0,-3);toast(`🗡️ ${p.name} menyikut ${q.name}!`);await say(q,'🗡️ Kamu disikut',`${esc(p.name)} ambil jabatanmu. Gaji <b>-Rp15 jt</b>.`,'bad')}item(p,'📈','Naik jabatan',i?'Lewat jalur sikut':'Jalur bersih')}
async function borrow(p){const list=others(p),i=await choose(p,'💸 Lagi kepepet','Pinjam Rp50 jt ke siapa? Ditagih lagi di masa tua.',list.map(q=>[esc(q.name),`Uangnya ${rp(q.uang)}`]).concat([['Nggak usah','+1 poin']]));
 if(i===list.length){add(p,0,1);return}const q=list[i],j=await choose(q,`💸 ${esc(p.name)} mau pinjam`,'Rp50 jt. Katanya “minggu depan diganti”.',[['Pinjami','+2 poin, semoga dibayar'],['Maaf, lagi seret','Dompet aman']]);
 if(j===0){add(q,-50,2);add(p,50,0);p.debts.push(q.i);toast(`🤝 ${q.name} meminjami ${p.name}`);await say(p,'💸 Cair','Jangan lupa bayar.','good')}else{add(p,0,-1);toast(`🙅 ${q.name} menolak`);await say(p,'🙅 Ditolak',`${esc(q.name)} juga lagi seret, katanya.`,'bad')}}
async function settle(p){for(const k of p.debts.splice(0)){const q=players[k],i=await choose(p,'🧾 Utang lama',`${esc(q.name)} masih ingat Rp50 jt itu.`,[['Bayar Rp60 jt','+3 poin'],['Pura-pura lupa','-5 poin, dia kecewa']]);
  if(i===0){add(p,-60,3);add(q,60,0);toast(`🤝 ${p.name} lunas ke ${q.name}`)}else{add(p,0,-5);add(q,0,-1);toast(`🙈 ${p.name} nggak bayar ${q.name}`)}await wait(600)}}

/* ---------- the life you built: house, vehicle and the whole family ---------- */
function houseOf(p,g){const r=p.rumah||0;
 if(r>=1300||(r>=500&&r<1000&&r!==350)){ // rumah mewah dari plot twist
  box(4.4,2,2.2,0xfff7e6,0,1,0,g);box(3.2,1.5,2,0xfffdf6,0,2.75,0,g);box(4.8,.16,2.6,0xd9a441,0,2.06,0,g,'gloss');box(3.6,.16,2.4,0xd9a441,0,3.56,0,g,'gloss');
  [-1.5,-.7,.7,1.5].forEach(x=>cyl(.11,.13,2,0xffffff,x,1,1.35,g,12));box(3.6,.14,.8,0xffffff,0,2.05,1.4,g);box(.8,1.3,.06,0x7a4a24,0,.65,1.12,g,'gloss');[-1.5,1.5].forEach(x=>box(.7,.8,.06,0x8fd6f2,x,1.1,1.12,g,'gloss'));[-.9,0,.9].forEach(x=>box(.55,.8,.06,0xfff1b8,x,2.8,1.02,g,'glow'));
  box(1.7,.06,1.1,0xffffff,-3.4,.04,1.3,g);box(1.5,.08,.9,0x3fc1f0,-3.4,.05,1.3,g,'gloss')}
 else if(r>=1000){ // rumah di kota
  box(3.2,1.5,2,0xf2f4f5,0,.75,0,g);box(2.4,1.3,1.9,0x4b6577,.4,2.15,0,g);box(2.7,.12,2.2,0x2c3e4a,.4,2.86,0,g);box(3.5,.12,2.3,0x2c3e4a,0,1.53,0,g);box(.6,1.05,.06,0xb5651d,-.9,.55,1.02,g,'gloss');box(1.3,.75,.06,0x8fd6f2,.6,.85,1.02,g,'gloss');[-.2,.9].forEach(x=>box(.7,.7,.06,0xfff1b8,x,2.15,.97,g,'glow'));box(1.6,.06,.5,0xffffff,.4,1.62,1.2,g)}
 else if(r>0){box(2.6,1.3,1.8,0xfff0cf,0,.65,0,g);[-1,1].forEach(d=>{const t=box(3,.14,1.35,0xc4553b,0,1.72,d*.55,g);t.rotation.x=d*.62});box(2.5,.7,1,0xfff0cf,0,1.5,0,g);box(.5,.95,.06,0x6b4a32,-.55,.48,.92,g);box(.8,.55,.06,0x8fd6f2,.55,.8,.92,g,'gloss');box(3,.08,.7,0xd8cdb4,0,.04,1.25,g)}
 else{box(2.2,1.1,1.6,0xaed9c8,0,.55,0,g);[-1,1].forEach(d=>{const t=box(2.5,.12,1.15,0x8a6a4a,0,1.42,d*.45,g);t.rotation.x=d*.6});box(.45,.8,.06,0x6b4a32,-.45,.4,.82,g);box(.5,.42,.06,0x8fd6f2,.45,.68,.82,g,'gloss');sign('PONDOK MERTUA',2,.34,'#fffdf6','#b5533c',0,1.15,1.05,g)}}
const houseName=p=>{const r=p.rumah||0;return r>=1300||(r>=500&&r<1000)?'🏰 Rumah mewah':r>=1000?'🏙️ Rumah di kota':r>0?'🏠 Rumah subsidi':'🏡 Pondok mertua'};
function parked(p,g){if(!p.veh)return;const a={root:g,body:new THREE.Group(),ride:new THREE.Group(),color:p.av.color,key:''};g.add(a.ride);dress({...p,av:a,age:p.age==='tua'?'tua':'work',married:false,anak:0,shown:false,silent:true})}
/* everyone on foot, side by side; returns the groups so they can hop */
function familyOf(p,g){const old=p.age==='tua',out=[],put=(b,x,z,k)=>{const q=new THREE.Group();q.position.set(x,0,z);q.scale.setScalar(k);b(q);g.add(q);out.push(q)};
 put(LOOKS[old?'tua':p.look]||LOOKS[p.age]||LOOKS.jas,p.married?-.38:0,0,1);if(p.married)put(q=>{person(q,0xd94f8a,0x4a2c5a,{hair:old?0xd9d9d9:0x2a1d14});ball(.15,old?0xd9d9d9:0x2a1d14,0,1.28,-.24,q)},.38,0,.95);
 const n=Math.min(4,p.anak);for(let i=0;i<n;i++)put(q=>person(q,[0xffd60a,0x2ec4b6,0xff7b54,0x9b5de5][i],0x3b3b58,{}),(i-(n-1)/2)*.62,.62,.62);return out}
let home=null;
function showHome(p){clearHome();const g=new THREE.Group(),x=-70,z=0;g.position.set(x,0,z);scene.add(g);const part=(px,pz,k,ry)=>{const q=new THREE.Group();q.position.set(px,0,pz);q.scale.setScalar(k);q.rotation.y=ry||0;g.add(q);return q};
 cyl(5.4,5.7,.16,0x8fd06a,0,.02,0,g,48);box(1.1,.05,3.4,0xe9d8ae,-.7,.12,2.6,g);houseOf(p,part(-.5,-1.9,1.15));parked(p,part(2.9,.9,1,-.7));const fam=familyOf(p,part(-.3,1.7,1.05));
 tree(part(-4.1,-1.6,1.2));palm(part(3.7,-2.4,1.2));bush(part(-3.3,1.3,.9));bush(part(2.1,-.9,.8));for(let i=0;i<9;i++){const a=2.5+i*.47;box(.12,.5,.12,0xffffff,Math.cos(a)*5,.3,Math.sin(a)*5,g)}
 const l=new THREE.Sprite(new THREE.SpriteMaterial({map:textTex('Keluarga '+p.name,384,80,44,'#fffdf6'),depthTest:false}));l.position.set(-.3,3.1,1.9);l.scale.set(2.5,.52,1);g.add(l);home={g,x,z,fam};$('map').style.display='none'}
function clearHome(){if(home){scene.remove(home.g);home=null;$('map').style.display=''}}
/* ---------- a real podium with the whole family ---------- */
let podium=null;
async function showPodium(ranked){clearHome();const g=new THREE.Group(),x=-26,z=0;scene.add(g);g.position.set(x,0,z);const slot=[[-.95,1.9],[-2.75,1.3],[.95,.9],[2.75,.45]],TOP=[0xffcf3f,0xd5dde3,0xd98f52,0x9fb3bf];
 die.visible=false;$('map').style.display='none';
 cyl(6.2,6.5,.2,0xc8452b,0,.04,0,g,56);cyl(6.3,6.3,.06,0xffcf3f,0,.02,0,g,56);box(9.4,1.1,2.4,0x7fc45f,0,.55,-3.6,g);box(9.4,.16,2.5,0xfff3d6,0,1.12,-3.6,g);
 const cols=ranked.map((r,i)=>{const p=r.p,[dx,h]=slot[i],q=new THREE.Group();q.position.set(dx,-h-.1,0);g.add(q);box(1.72,h,1.72,p.av.color,0,h/2,0,q,'gloss');box(1.8,.12,1.8,TOP[i],0,h-.02,0,q,'gloss');
  const n=new THREE.Sprite(new THREE.SpriteMaterial({map:textTex(String(i+1),96,96,70,'#fffdf6')}));const ns=h<.6?.36:.6;n.position.set(0,h/2,.95);n.scale.set(ns,ns,1);q.add(n);
  const f=new THREE.Group();f.position.set(0,h+.04,-.1);f.scale.setScalar(.82);q.add(f);const fam=familyOf(p,f);
  const t=new THREE.Sprite(new THREE.SpriteMaterial({map:textTex(p.name+' · '+r.s.total,256,72,38,'#fffdf6'),depthTest:false}));t.position.set(0,h+1.75,0);t.scale.set(1.5,.42,1);q.add(t);
  const hg=new THREE.Group();hg.position.set(dx*1.28,1.2,-3.7);hg.scale.setScalar(.52);g.add(hg);houseOf(p,hg);const vg=new THREE.Group();vg.position.set(dx*1.02,.14,2.3);vg.scale.setScalar(.6);vg.rotation.y=.9;g.add(vg);parked(p,vg);p.av.root.visible=false;return{q,h,fam}});
 const cup=new THREE.Group();cup.visible=false;g.add(cup);cyl(.3,.12,.42,0xffcf3f,0,.5,0,cup,20,'gloss');cyl(.05,.05,.25,0xffcf3f,0,.2,0,cup,10,'gloss');cyl(.2,.24,.12,0x5a3b1c,0,.06,0,cup,16);[-.32,.32].forEach(k=>{const t=mesh(new THREE.TorusGeometry(.13,.035,8,18),0xffcf3f,k,.52,0,cup,'gloss')});
 podium={g,x,z,cols,cup,up:0};const mine=podium;
 for(let i=cols.length-1;i>=0;i--){const c=cols[i];for(let b=0;b<3;b++)setTimeout(()=>beep(170+b*25,.06),b*90*SPEED);await move(k=>{const e=1-Math.pow(1-k,3);c.q.position.y=(-c.h-2.2)*(1-e)+.1*e},i?650:1100);if(podium!==mine)return;beep(i?520:880,.15);podium.up=cols.length-i;await wait(i?250:0)}
 cup.visible=true;confetti(['🏆','🎉','✨','👑']);fx(V(x+slot[0][0],0,z),'🌟',16);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*130))}
function clearPodium(){if(podium){scene.remove(podium.g);podium=null;$('map').style.display=''}}
const cheer=t=>{if(home)home.fam.forEach((f,i)=>{f.position.y=Math.max(0,Math.sin(t*3.4+i*1.3))*.12;f.rotation.y=Math.sin(t*1.5+i)*.15});
 if(podium){podium.cols.forEach((c,r)=>c.fam.forEach((f,i)=>{f.position.y=Math.max(0,Math.sin(t*(r?3:6)+i*1.3))*(r?.07:.24)}));podium.cup.position.set(-.95,1.9+.1+2.35+Math.sin(t*2.4)*.08,0);podium.cup.rotation.y=t*1.6}};
/* ---------- PLOT TWIST: hard games, life-changing rewards, nothing lost by failing ---------- */
const bar_=s=>`<div class="timer"><i style="animation-duration:${s}s"></i></div>`;
const finish=(res,ok,ms)=>{const t=document.createElement('p');t.className='big';t.textContent=ok?'BERHASIL! 🌟':'Nyaris…';$('sheet').appendChild(t);beep(ok?880:180,.25);setTimeout(()=>{hide();res(ok)},ms||900)};
const GAMES={
 /* dodge traffic for 15 seconds */
 nyetir:{rule:'Geser mobil kiri-kanan. Bertahan 15 detik, maksimal 1 tabrakan.',play:ease=>new Promise(res=>{const sh=sheet(`<h2>🚘 Antar sampai tujuan</h2>${bar_(15)}<p id="lv"></p><div id="road"><span id="me_">🚘</span></div><div class="pad"><button id="lf">◀</button><button id="rt">▶</button></div>`),road=$('road'),me=$('me_');let lane=1,life=2+ease,done=false,ob=[],last=performance.now(),spawn=0,t0=last,raf;
  const put=()=>{me.style.left=(lane*33.3+8)+'%'},lv=()=>$('lv').textContent='❤️'.repeat(Math.max(0,life));put();lv();$('lf').onpointerdown=()=>{lane=Math.max(0,lane-1);put()};$('rt').onpointerdown=()=>{lane=Math.min(2,lane+1);put()};
  const end=ok=>{if(done)return;done=true;cancelAnimationFrame(raf);finish(res,ok)};
  const loop=now=>{const dt=Math.min(50,now-last);last=now;spawn-=dt;const el=now-t0;if(spawn<0){spawn=620-el*.014;const l=Math.random()*3|0,e=document.createElement('span');e.textContent=['🛵','🚚','🐓','🛺','🕳️'][Math.random()*5|0];e.style.left=(l*33.3+8)+'%';road.appendChild(e);ob.push({e,l,y:-40})}
    for(let i=ob.length-1;i>=0;i--){const o=ob[i];o.y+=dt*(.22+el*.000012);o.e.style.top=o.y+'px';if(!o.hit&&o.l===lane&&o.y>150&&o.y<205){o.hit=true;life--;lv();beep(120,.15);o.e.textContent='💥';if(life<=0)return end(false)}if(o.y>240){o.e.remove();ob.splice(i,1)}}
    if(el>=15000)return end(true);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)})},
 /* remember a growing sequence */
 ramuan:{rule:'Hafalkan urutan bahan ramuan lalu ulangi. Sampai 6 bahan, salah sekali gagal.',play:ease=>new Promise(res=>{const H=['🌿','🫚','🍯','🧄'];const sh=sheet(`<h2>🌿 Racik ramuannya</h2><p id="st" style="text-align:center"></p><div class="herbs">${H.map((h,i)=>`<button data-i="${i}">${h}</button>`).join('')}</div>`),bt=[...sh.querySelectorAll('.herbs button')];let seq=[],pos=0,len=3,lives=1+ease,lock=true,done=false;
  const lit=i=>{bt[i].classList.add('lit');beep(300+i*150,.18);setTimeout(()=>bt[i].classList.remove('lit'),320)};
  const round=()=>{lock=true;pos=0;while(seq.length<len)seq.push(Math.random()*4|0);$('st').textContent=`Perhatikan… ${len} bahan`;seq.forEach((v,k)=>setTimeout(()=>lit(v),700+k*500));setTimeout(()=>{lock=false;$('st').textContent='Giliranmu'},700+seq.length*500)};
  bt.forEach(b=>b.onclick=()=>{if(lock||done)return;const i=+b.dataset.i;lit(i);if(i!==seq[pos]){lock=true;if(--lives>0){$('st').textContent='Salah, ulangi lagi';return setTimeout(round,900)}done=true;return finish(res,false)}if(++pos===seq.length){if(len===6){done=true;return finish(res,true)}len++;lock=true;setTimeout(round,600)}});round()})},
 /* fast arithmetic */
 hitung:{rule:'Investor menguji hitunganmu. 6 soal, 6 detik per soal, benar minimal 5.',play:ease=>new Promise(res=>{let n=0,ok=0,to,done=false;const sh=sheet(`<h2>📊 Uji hitungan cepat</h2><p id="qn" style="text-align:center"></p><div id="tb"></div><p class="big" id="qq"></p><div class="herbs" id="ans"></div>`);
  const next=()=>{clearTimeout(to);if(n===6){done=true;return finish(res,ok>=5-ease)}n++;const a=12+(Math.random()*38|0),b=3+(Math.random()*7|0),c=5+(Math.random()*45|0),v=a*b-c,o=shuf([v,v+b,v-10,v+(Math.random()<.5?2:-2)]);$('qn').textContent=`Soal ${n}/6 · benar ${ok}`;$('qq').textContent=`${a} × ${b} − ${c}`;$('tb').innerHTML=bar_(6+ease);$('ans').innerHTML='';o.forEach(x=>{const e=document.createElement('button');e.textContent=x;e.onclick=()=>{if(done)return;if(x===v){ok++;beep(850)}else beep(160);next()};$('ans').appendChild(e)});to=setTimeout(next,(6+ease)*1000)};next()})},
 /* find the odd one */
 jeli:{rule:'Cari satu gambar yang beda. 5 putaran dalam 22 detik.',play:ease=>new Promise(res=>{const P=[['😀','😃'],['🕐','🕑'],['🐶','🐕'],['🌕','🌖'],['📁','📂'],['🍎','🍅']];let r=0,done=false;const secs=22+ease*6,sh=sheet(`<h2>🔎 Mata jeli</h2>${bar_(secs)}<p id="rn" style="text-align:center"></p><div id="find"></div>`),to=setTimeout(()=>{done=true;finish(res,false)},secs*1000);
  const next=()=>{if(r===5){done=true;clearTimeout(to);return finish(res,true)}const[a,b]=P[(Math.random()*P.length)|0],k=Math.random()*36|0;$('rn').textContent=`Putaran ${r+1}/5`;const g=$('find');g.innerHTML='';for(let i=0;i<36;i++){const e=document.createElement('button');e.textContent=i===k?b:a;e.onclick=()=>{if(done)return;if(i===k){r++;beep(700+r*60);next()}else beep(150)};g.appendChild(e)}};next()})},
 /* crack a narrow lock three times */
 brankas:{rule:'Hentikan jarum di zona hijau yang sempit, 3 kali. Makin lama makin cepat.',play:ease=>new Promise(res=>{let hit=0,miss=1+ease,x=0,dir=1,raf,last,z0,w;const sh=sheet(`<h2>🔐 Buka pintunya</h2><div class="meter"><b></b><i></i></div><p id="tm" style="text-align:center"></p><button id="stop">Stop!</button>`),zone=sh.querySelector('.meter b'),nd=sh.querySelector('.meter i');
  const place=()=>{w=14-hit*2.5;z0=10+Math.random()*(80-w);zone.style.left=z0+'%';zone.style.width=w+'%';$('tm').textContent=`Kunci ${hit+1}/3 · boleh meleset ${miss}×`};place();
  const run=t=>{const dt=last?Math.min(40,t-last):16;last=t;x+=dir*dt*(.1+hit*.035);if(x>100){x=100;dir=-1}if(x<0){x=0;dir=1}nd.style.left=x+'%';raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run);
  const end=ok=>{cancelAnimationFrame(raf);$('stop').disabled=true;finish(res,ok)};$('stop').onclick=()=>{if(x>=z0&&x<=z0+w){hit++;beep(850,.15);if(hit===3)return end(true)}else{beep(160,.2);if(miss--<=0)return end(false)}place()}})}};

/* setup, game, and the twist: [icon,setup,game,twistTitle,twistText,uang,poin,extra] */
const TWISTS={muda:[
 ['🌧️','Hujan deras. Seorang bapak bersandal jepit minta diantar ke rapat.','nyetir','Ternyata beliau konglomerat!','“Anak ini yang saya cari.” Kuliah dan modalmu ditanggung.',800,8,'otak'],
 ['🎥','Ada lomba konten nasional. Juaranya cuma satu.','jeli','Videomu ditonton 30 juta orang!','Brand antre, rekeningmu kaget.',900,10,'rel'],
 ['🧮','Olimpiade dadakan, hadiahnya beasiswa penuh.','hitung','Jurinya rektor kampus luar negeri!','Kamu pulang bawa beasiswa dan tabungan.',600,12,'otak']],
 dewasa:[
 ['🚘','Seorang kakek berbaju lusuh minta diantar ke bandara, dompetnya ketinggalan.','nyetir','Dia pemilik maskapainya!','Seminggu kemudian datang mobil emas dan kursi direktur.',1800,12,'boss'],
 ['🌿','Tetangga baru pingsan. Kamu ingat resep ramuan nenek.','ramuan','Yang kamu tolong ibunya miliarder!','“Nyawa ibu saya tidak ternilai.” Ternyata ada nilainya.',1500,16,'rumah'],
 ['🤝','Teman seminar yang kelihatannya biasa saja mengajak bisnis. Tapi ia mengujimu dulu.','hitung','Bisnisnya meledak jadi unicorn!','Saham kecilmu sekarang bernilai miliaran.',2200,10,'boss'],
 ['💼','Kamu menemukan koper berisi dokumen di warteg.','jeli','Pemiliknya menteri, dan kamu jujur!','Namamu masuk berita. Tawaran komisaris datang.',1200,18,'boss'],
 ['🏺','Warisan kakek: peti tua terkunci di gudang.','brankas','Isinya sertifikat tanah di pusat kota!','Tanah “nggak laku” itu sekarang jadi jalan tol.',2000,8,'rumah']],
 tua:[
 ['📖','Iseng menulis buku resep dan cerita hidup. Penerbit minta diuji dulu.','jeli','Bukumu jadi film!','Seluruh Indonesia menangis menonton kisahmu.',1500,20,''],
 ['🌱','Bibit tanaman aneh di halaman. Perlu diracik pupuknya.','ramuan','Ternyata tanaman langka bernilai ekspor!','Kebun belakang jadi sumber devisa.',1200,18,''],
 ['🔐','Brankas lama yang kamu lupa kodenya.','brankas','Isinya saham yang kamu beli puluhan tahun lalu!','Harganya sudah naik seratus kali.',1800,14,'']]};

const uiTwist=async(p,tw,ease)=>{const g=GAMES[tw[2]];const i=await uiAsk(p,`🌟 Kesempatan emas ${tw[0]}`,`${tw[1]}<br><br><b>${g.rule}</b>${ease?'<br>🍀 Nasib lagi berpihak: kamu dapat kelonggaran.':''}<br><small>Gagal pun tidak rugi apa-apa.</small>`,[['Ambil kesempatan ini'],['Lewatkan']]);return i===0?g.play(ease):false};
async function curtain(){if(SPEED<1)return;const d=document.createElement('div');d.id='curtain';d.innerHTML='<h2>Ternyata…</h2><p>PLOT TWIST</p>';document.body.appendChild(d);[0,300,600,900,1200].forEach((t,i)=>setTimeout(()=>beep(180+i*90,.15),t));await wait(2000);d.remove()}
async function twist(p){const pool=p.age==='tua'?'tua':p.age==='work'?'dewasa':'muda',tw=draw('tw'+p.i+pool,TWISTS[pool]);
 /* whoever is behind gets an easier game */
 const low=Math.min(...players.map(q=>score(q).total)),ease=score(p).total<=low?1:0;
 if(!p.local)toast(`🌟 ${p.name} dapat kesempatan emas!`);
 const ok=await decide(p,()=>G()<(ease?.3:.17),()=>uiTwist(p,tw,ease));
 if(!ok){if(p.local)await say(p,'🌤️ Belum rezeki','Santai, kesempatan emas masih akan datang lagi.');else toast(`🌤️ ${p.name} belum berhasil`);return}
 if(p.local)await curtain();const[icon,,,title,text,big,poin,extra]=tw,uang=Math.round(big*.6);add(p,uang,poin);let more='';
 if(extra==='otak'){p.otak+=5;more='<br>Otak +5'}if(extra==='rel'){p.rel+=5;more='<br>Relasi +5'}
 if(extra==='boss'&&p.job){p.job=['Direktur Utama','👑',260,2,0];p.look='jas';p.gold=true;p.veh='car';more='<br>👑 Jadi Direktur Utama, mobil emas, anti PHK'}
 if(extra==='rumah'){p.rumah=(p.rumah||0)+500;more='<br>🏰 Dapat rumah mewah (cair Rp500 jt saat pensiun)'}
 item(p,icon,title,'Plot twist yang kamu perjuangkan');dress(p);hud();fx(p.av.root.position,'🌟',24);confetti(['🌟','💰','🎉','👑']);
 await say(p,`🤯 ${title}`,`${text}<br><b>${delta(uang,poin)}</b>${more}`,'good')}
/* chances arrive for everyone, even in old age */
const CHANCE={sma:[.7],karier:[.25,.75],paruh:[.65],tua:[.6]};
async function chances(p){const id=STAGES[p.stage].id,n=STAGES[p.stage].tiles[p.lane].length;for(const f of CHANCE[id]||[]){const k=id+f;if(p.at>=Math.floor(n*f)&&!p.tw[k]){p.tw[k]=true;await twist(p)}}}
/* every setback fills the comeback meter; three of them buy a golden chance */
async function setback(p){p.hope++;if(p.hope<3){if(p.local)toast(`🌱 Meteran bangkit ${p.hope}/3`);return}p.hope=0;if(p.local)await say(p,'🌈 Habis gelap terbit terang','Tiga kali jatuh, sekarang giliranmu bangkit.','good');await twist(p)}
/* ---------- EFFECTS ---------- */
BAD.tua.push(['📱 Share hoaks di grup','Dikoreksi cucu.',0,-2]);
BAD.tua.push(['🧓 Lupa taruh dompet','Ada di kulkas.',-5,-1]);
GOOD.tua.push(['📸 Reuni SD','Yang dulu ingusan sekarang punya cucu.',0,4]);
GOOD.tua.push(['🎣 Mancing dapat besar','Difoto dari tiga sudut.',0,3]);
BAD.kerja.push(['🖥️ Salah kirim ke grup kantor','Dihapus, sudah keburu dibaca.',0,-3]);
BAD.kerja.push(['🚗 Macet tiga jam','Sampai rumah anak sudah tidur.',0,-2]);
BAD.kerja.push(['🎫 Tiket mudik melonjak','Tetap dibeli.',-25,0]);
BAD.kerja.push(['🪙 Pinjol pakai nomormu','Penagihnya galak.',-10,-2]);
BAD.kerja.push(['📊 Rapat yang bisa jadi chat','Dua jam hilang.',0,-2]);
GOOD.kerja.push(['📣 Dipuji bos','Di depan semua orang, lagi.',20,2]);
GOOD.kerja.push(['🏝️ Cuti disetujui','Tanpa ditelepon. Ajaib.',0,4]);
GOOD.kerja.push(['💡 Ide kamu dipakai','Kali ini namamu disebut.',50,2]);
GOOD.kerja.push(['🎁 Parsel Lebaran','Sirup tiga botol.',5,2]);
GOOD.kerja.push(['🧾 Reimburse cair','Setelah dua bulan.',15,1]);
BAD.kuliah.push(['🧾 UKT naik','Surat edaran tengah malam.',-30,-1]);
BAD.kuliah.push(['😵 Dosen pembimbing menghilang','Centang satu sejak Maret.',0,-3]);
BAD.kuliah.push(['🛵 Motor mogok','Dorong sampai kampus.',-8,-1]);
GOOD.kuliah.push(['🏆 Lomba nasional','Juara dua, hadiahnya lumayan.',40,3]);
GOOD.kuliah.push(['🌏 Magang impian','Kartu aksesnya difoto terus.',25,3]);
GOOD.kuliah.push(['🍕 Traktiran teman wisuda','Makan gratis seminggu.',0,2]);
BAD.sma.push(['✂️ Rambut dicukur guru','Razia mendadak.',0,-2]);
BAD.sma.push(['💔 Diputusin via chat','Centang biru saja.',0,-3]);
BAD.sma.push(['🌀 Salah jurusan les','Tiga bulan baru sadar.',-8,0]);
GOOD.sma.push(['🎤 Viral nyanyi di kelas','Sejuta tayangan.',15,2]);
GOOD.sma.push(['🏕️ Kemah Pramuka','Api unggun dan cerita hantu.',0,3]);
GOOD.sma.push(['🚌 Study tour','Pulang bawa oleh-oleh seadanya.',-3,4]);
BAD.smp.push(['📵 Kuota habis','Pas lagi seru-serunya.',0,-1]);
BAD.smp.push(['🗣️ Salah panggil guru “Bu” jadi “Mak”','Satu kelas ingat selamanya.',0,-2]);
BAD.smp.push(['👟 Sepatu jebol','Upacara pakai lem.',-3,-1]);
GOOD.smp.push(['🎮 Rank naik','Semalam suntuk tidak sia-sia.',0,2]);
GOOD.smp.push(['💌 Surat kaleng','Ada yang naksir diam-diam.',0,3]);
GOOD.smp.push(['🥋 Sabuk baru','Latihanmu berbuah.',0,3]);
BAD.sd.push(['🦷 Sakit gigi','Kebanyakan permen.',-2,-1]);
BAD.sd.push(['😭 Ditinggal di sekolah','Jemputan lupa.',0,-2]);
BAD.sd.push(['⚽ Kaca tetangga pecah','Bolamu, jelas.',-5,-1]);
GOOD.sd.push(['🪁 Layangan putus dapat','Kejar sampai kampung sebelah.',0,2]);
GOOD.sd.push(['📺 Kartun Minggu pagi','Remote sepenuhnya milikmu.',0,2]);
GOOD.sd.push(['🏅 Ketua kelas','Tugasmu mencatat yang ribut.',0,3]);
GOOD.sd.push(['🍜 Ditraktir mi ayam','Rapormu bikin ayah senang.',3,1]);
BAD.bayi.push(['🌧️ Rewel tengah malam','Nggak ada yang tahu kenapa.',0,-1]);
GOOD.bayi.push(['🥣 MPASI pertama','Bubur habis, baju kotor.',0,2]);
const texCache={};const emo=e=>texCache[e]||(texCache[e]=textTex(e,128,128,92));
const fxs=[];
function fx(pos,e,n){if(SPEED<1)return;for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:emo(e),transparent:true,depthTest:false}));s.position.set(pos.x,1.2,pos.z);s.scale.setScalar(.45+Math.random()*.35);scene.add(s);fxs.push({s,v:V((Math.random()-.5)*.09,.08+Math.random()*.09,(Math.random()-.5)*.09),life:70})}}
function fxStep(){for(let i=fxs.length-1;i>=0;i--){const f=fxs[i];f.s.position.add(f.v);f.v.y-=.0042;f.s.material.opacity=Math.min(1,f.life/30);if(--f.life<0){scene.remove(f.s);f.s.material.dispose();fxs.splice(i,1)}}}
function popTile(t){move(k=>{const b=1+Math.sin(k*Math.PI*3)*(1-k)*.55;t.g.scale.set(b,1+Math.sin(k*Math.PI)*.8,b)},600)}
function confetti(e){const box_=document.createElement('div');box_.className='confetti';for(let i=0;i<26;i++){const s=document.createElement('span');s.textContent=e[i%e.length];s.style.left=Math.random()*96+'%';s.style.animationDelay=Math.random()*.5+'s';s.style.fontSize=14+Math.random()*18+'px';box_.appendChild(s)}document.body.appendChild(box_);setTimeout(()=>box_.remove(),2600)}
/* big announcement card */
function announce(p,title,text,kind){const icon=title.split(' ')[0],rest=title.slice(icon.length+1);
 if(p.bot||!p.local){Watch.card(p,icon,rest,text,kind);return wait(p.bot?700:1100)}
 return hand(p).then(()=>new Promise(res=>{const d=$('pop');d.className='show '+(kind||'info');d.innerHTML=`<div class="card2"><div class="ico">${icon}</div><h2>${rest}</h2><p>${text}</p><button>Lanjut</button></div>`;
  if(kind==='good'){confetti(['🎉','✨','💛']);beep(660,.1);setTimeout(()=>beep(880,.18),110)}else if(kind==='bad'){confetti(['💧','🌧️']);beep(220,.2);setTimeout(()=>beep(160,.3),180)}else beep(520,.1);
  let auto;const close=()=>{clearTimeout(auto);d.className='';res()};d.querySelector('button').onclick=close;if(Net.on)auto=setTimeout(close,7000)}))}
let tT;function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(tT);tT=setTimeout(()=>e.style.display='none',1800)}

/* ---------- RULES ---------- */
let players=[],cur;
const statSeen={};
function hud(){if(!players.length||!players[0].av)return;const cell=(q,k,v,txt)=>{const id=q.i+k,old=statSeen[id];statSeen[id]=v;return`<td class="${old===undefined||old===v?'':v>old?'up':'dn'}">${txt===undefined?v:txt}</td>`},own=(HOT&&holder)||players.find(q=>q.local);
 $('hud').innerHTML='<table><tr><th></th><th>💰</th><th>💛</th><th>🧠</th><th>🤝</th><th>👶</th><th>🏆</th></tr>'+players.map(q=>`<tr style="--c:#${q.av.color.toString(16).padStart(6,'0')}" class="${q===cur?'on':''}${q===own?' me':''}"><td>${esc(q.name)}${q.done?' 🏁':''}<s>${q.married?'💍':''}${q.veh==='car'?'🚗':q.veh==='motor'?'🛵':''}${q.rumah?'🏠':''}</s></td>${cell(q,'u',q.uang,rp(q.uang))+cell(q,'p',q.poin)+cell(q,'o',q.otak)+cell(q,'r',q.rel)+cell(q,'a',q.anak)+cell(q,'t',q.birth?score(q).total:0)}</tr>`).join('')+'</table>';
 document.documentElement.style.setProperty('--hh',$('hud').offsetHeight+'px')}
function add(p,u,pt){if(u<0&&p.birth&&p.birth[1]==='Anak Sultan')u=Math.round(u/2);p.uang+=u;p.poin=Math.max(0,p.poin+pt);hud();dress(p)}
const delta=(u,pt)=>[u?(u>0?'+':'')+rp(u):'',pt?(pt>0?'+':'')+pt+' poin':''].filter(Boolean).join(' · ')||'Tidak ada perubahan';
const AGE={bayi:'Masa bayi',sd:'Masa SD',smp:'Masa SMP',sma:'Masa SMA/SMK',kuliah:'Masa kuliah',work:'Dunia kerja',tua:'Masa tua'};
const item=(p,i,t,note)=>p.items.push([i,t,AGE[p.age],note||'']);
const is=(p,n)=>p.birth[1]===n;
function apply(p,b){p.otak+=b.otak||0;p.rel+=b.rel||0;add(p,b.uang||0,b.poin||0)}
async function payday(p){if(!p.job)return;
 if(p.skip>0){p.skip--;toast(`📄 ${p.name} masih nganggur`);return}
 let v=p.job[2]+p.raise+Math.round(p.otak*1.5);if(is(p,'Anak Kontraktor'))v=Math.round(v*1.15);if(is(p,'Anak Pelaut'))v+=15;if(p.friend==='hemat')v+=10;if(p.age!=='work')v=p.job[2];v=Math.round(v*.8)-14*p.anak;
 add(p,v,p.job[3]>0?1:p.job[3]);fx(p.av.root.position,v>0?'💵':'💸',7);toast(`💵 ${p.name} gajian ${v>=0?'+':''}${rp(v)}`);beep(700,.06);await wait(250);
 if(p.friend==='ngutang'&&G()<.18){add(p,-15,0);toast(`💸 Teman SD ${p.name} minjem Rp15 jt`);await wait(500)}}

async function land(p,t){const ph=p.phase,pos=p.av.root.position;
 if(t.t==='good'){const e=draw('g'+ph,GOOD[ph]),pt=e[3]+(is(p,'Anak Petani')?1:0);add(p,e[2],pt);fx(pos,'⭐',12);p.notes.push(e[0]);await announce(p,e[0],`${e[1]}<br><b>${delta(e[2],pt)}</b>`,'good')}
 else if(t.t==='bad'){const e=draw('b'+ph,BAD[ph]);let pt=e[3],u=e[2],why='';if(is(p,'Sulung Tulang Punggung')){pt=0;why='<br>✨ Kamu anak sulung, sudah biasa.'}else if(p.friend==='alim'){pt=Math.ceil(pt/2);u=Math.ceil(u/2);why='<br>✨ Teman alim bikin kamu lebih sabar.'}add(p,u,pt);fx(pos,'💧',10);p.notes.push(e[0]);await announce(p,e[0],`${e[1]}<br><b>${delta(u,pt)}</b>${why}`,'bad');await setback(p)}
 else if(t.t==='amplop'||t.t==='tetangga'){const e=draw(t.t,t.t==='amplop'?AMPLOP:TETANGGA);const u=ph==='bayi'||ph==='sd'?Math.round(e[2]/5):e[2];add(p,u,e[3]);fx(pos,t.t==='amplop'?'✉️':'🗣️',10);await announce(p,e[0],`${e[1]}<br><b>${delta(u,e[3])}</b>`,e[4]>0||u>0?'good':e[4]<0||u<0?'bad':'info');return e[4]}
 else if(t.t==='quiz'){const q=draw('q'+ph,ASK[ph]);let ok;
  if(p.bot){ok=G()<.35+Math.min(.45,p.otak*.03);toast(`${p.name} ${ok?'jawab kuis dengan benar':'salah jawab kuis'}`);await wait(500)}
  else{const opts=gshuf(is(p,'Anak Guru')?[q[1],grnd(q.slice(2))]:q.slice(1)),i=await ask(p,'🧠 Kuis kehidupan',q[0],opts.map(o=>[o]));ok=opts[i]===q[1]}
  if(ok){p.otak+=2;add(p,0,1);p.quiz++;fx(pos,'🧠',9)}else add(p,0,-1);if(!p.bot)await announce(p,ok?'✅ Betul!':'❌ Kurang tepat',`Jawabannya <b>${q[1]}</b><br>${ok?'Otak +2 · +1 poin':'-1 poin'}`,ok?'good':'bad')}
 else if(t.t==='mini'){let v=await catchGame(p);if(p.friend==='mabar'&&v>0)v*=2;add(p,v,0);fx(pos,'💵',14);await announce(p,'🧧 Hasil tangkapan',delta(v,0),v>0?'good':'bad')}
 else if(t.t==='cinta'){
  if(p.married){add(p,-5,2);fx(pos,'💞',12);await announce(p,'💞 Anniversary','Makan malam berdua.<br><b>-Rp5 jt · +2 poin</b>','good');return}
  const i=await ask(p,'💘 Ada yang naksir','Nikah itu opsional. Mau coba PDKT?',[['Gas PDKT','Menang mini game dulu'],['Belum dulu','+1 poin untuk diri sendiri']]);
  if(i===1){add(p,0,1);return}
  if(await tikung(p))return;
  if(await memoryGame(p)+(p.bot?1:0)>=(p.rel>=8?2:3)){const w=await ask(p,'💒 Lamaran diterima','Pestanya mau bagaimana?',[['Gedung RW, prasmanan','-Rp50 jt, +5 poin'],['Ballroom, 1.000 undangan','-Rp200 jt, +9 poin'],['KUA lalu makan bakso','-Rp2 jt, +4 poin']]),v=[[-50,5],[-200,9],[-2,4]][w];p.married=true;add(p,v[0],v[1]);item(p,'💍','Menikah');fx(pos,'❤️',24);await announce(p,'💒 SAH!',`${p.name} resmi menikah.<br><b>${delta(v[0],v[1])}</b>`,'good');await kondangan(p)}
  else{add(p,0,-1);await announce(p,'💔 Ditikung','Dia sebar undangan sama orang lain.','bad')}}
 else if(t.t==='baby'){if(!p.married){add(p,-3,1);await announce(p,'🧸 Jagain keponakan','Capek tapi gemas. <b>+1 poin</b>','info');return}
  if(p.anak>=4){add(p,0,1);return}
  const i=await ask(p,'👶 Rezeki anak?','Tiap anak memotong gajian, dan bernilai 3 poin plus 2 poin kebahagiaan.',[['Alhamdulillah, tambah anak'],['Tunda dulu']]);if(i===0){p.anak++;add(p,-10,2);item(p,'👶','Anak ke-'+p.anak);fx(pos,'👶',14);await announce(p,'👶 Selamat!',`Anak ke-${p.anak} lahir.`,'good')}}
 else if(t.t==='raise'){fx(pos,'📈',12);await promotion(p)}
 else if(t.t==='pinjam')await borrow(p);
 else if(t.t==='fire'){if(!p.job)return;let risk=p.job[4]+.15-p.rel*.015;if(is(p,'Anak PNS'))risk*=.3;
  if(G()>risk){add(p,0,1);await announce(p,'😮‍💨 Nyaris di-PHK',`Relasimu ${p.rel} menolong. <b>+1 poin</b>`,'info');return}
  if(await mashGame(p)){item(p,'💪','Menolak PHK');await announce(p,'💪 Selamat!','Bos luluh. Kerjaanmu aman.','good')}else{p.skip=2;p.phk++;add(p,0,-2);fx(pos,'📄',14);await announce(p,'📄 Kena PHK','Kehilangan 2 gajian. <b>-2 poin</b>','bad');p.hope=2;await setback(p)}}
 else if(t.t==='risk'){const r=grnd(RISK),i=await ask(p,r[0],r[1],[[r[2],'Berani ambil risiko'],['Skip, main aman']]);if(i!==0)return;
  const win=G()<(r[3]?r[3]+(is(p,'Anak Warung')?.2:0):0),cost=r[2].includes('jt')?+r[2].match(/\d+/)[0]:0,u=win?r[4]-cost:r[6],pt=win?r[5]:r[7];add(p,u,pt);fx(pos,win?'💰':'🐍',14);await announce(p,win?'🪜 Ternyata untung':'🐍 Boncos',delta(u,pt),win?'good':'bad')}
 else if(t.t==='arisan'){const others=players.filter(q=>q!==p);others.forEach(q=>add(q,-10,0));add(p,10*others.length,1);item(p,'🐟','Menang arisan');fx(pos,'🐟',14);await announce(p,'🐟 Arisan cair',`${p.name} dapat ${rp(10*others.length)} dari teman-teman.`,p.bot?'info':'good')}}

/* ---------- moving on the shared board ---------- */
const SPOT=[[-.38,-.32],[.38,.32],[-.38,.32],[.38,-.32]];
function spot(p,t){const s=SPOT[p.i];return V(t.x+s[0],.35,t.z+s[1])}
async function hop(p,t){const a=p.av.root.position.clone(),b=spot(p,t),face=Math.atan2(b.x-a.x,b.z-a.z);p.av.root.rotation.y=face;
 await move(k=>p.av.root.position.set(a.x+(b.x-a.x)*k,.35+Math.sin(k*Math.PI)*.9,a.z+(b.z-a.z)*k),p.bot?110:230);if(!p.bot)beep(440,.04)}
async function ride(p,from,to){const c=from.path;await move(k=>{const q=c.getPoint(k);p.av.root.position.set(q.x,q.y+.2,q.z);if(from.t==='snake')p.av.root.rotation.y+=.3},p.bot?600:1300);p.av.root.position.copy(spot(p,to))}
async function turn(p){cur=p;hud();const st=STAGES[p.stage],tiles=st.tiles[p.lane],end=tiles.length-1;
 let d=1+Math.floor(G()*6);if(is(p,'Anak Ojol'))d=Math.max(2,d);
 await rollBtn(p,d);
 const passed=async j=>{if(tiles[j].t==='gaji'&&!p.paid.has(j)){p.paid.add(j);await payday(p)}else if(tiles[j].t==='cinta'&&j<tiles.length-1&&!p.married&&(p.met||0)<2&&!p.paid.has(j)){p.paid.add(j);p.met=(p.met||0)+1;await land(p,tiles[j])}};
 while(d-->0&&p.at<end){p.at++;await hop(p,tiles[p.at]);await passed(p.at)}
 let t=tiles[p.at];
 if(p.at<end){popTile(t);
  if(t.t==='ladder'||t.t==='snake'){const up=t.t==='ladder';add(p,0,up?1:-1);await announce(p,up?'🪜 Dapat tangga!':'🐍 Digigit ular!',up?grnd(['Ketemu mentor baik.','Dibantu orang dalam.','Belajarmu membuahkan hasil.'])+' Maju 3 petak.':grnd(['Ikut drama tongkrongan.','Ketiduran pas hari penting.','Kena tipu online.'])+' Mundur 3 petak.',up?'good':'bad');await ride(p,t,tiles[t.to]);p.at=t.to}
  else if(!['gaji','road','stop'].includes(t.t)&&!(t.t==='cinta'&&p.paid.has(p.at)&&!p.married)){const n=await land(p,t)||0;if(n){const to=Math.max(0,Math.min(end,p.at+n));while(p.at!==to){p.at+=Math.sign(to-p.at);await hop(p,tiles[p.at]);await passed(p.at)}}}}
 await story(p);await chances(p);
 if(p.at>=end)await gate(p)}
async function enter(p,stage,lane){p.stage=stage;p.lane=lane;p.at=0;p.paid=new Set();const st=STAGES[stage];p.phase=st.phase;dress(p);await hop(p,st.tiles[lane][0])}

/* end of a stage: graduation, then the next fork */
async function gate(p){const st=STAGES[p.stage],id=st.id;hud();
 if(id==='bayi'){await announce(p,'🎒 Umur 7 tahun','Saatnya masuk sekolah. SD diundi lewat kartu.','info');
  const nine=gshuf(SDS),b=nine[await cards(p,'🏫 Undian SD','9 SD. Buka 3, pilih 1.',nine.map(x=>[x.icon,x.name,x.desc]),3)];p.age='sd';p.sd=b.name;item(p,b.icon,b.name,b.desc);await enter(p,1,SDS.indexOf(b));apply(p,b);setLabel(STAGES[1],p.lane,p.name+' · '+b.short);
  const cd=gshuf(CIRCLE),c=cd[await cards(p,'🧑‍🤝‍🧑 Teman sebangku','Teman ini ngaruh sampai tua. Pilih satu.',cd.map(x=>[x[0],x[1]]),1)];p.friend=c[2];p.teman=c[1];item(p,c[0],c[1],FRIEND[c[2]]);
  if(c[2]==='ambis')p.otak+=3;if(c[2]==='nongkrong')p.rel+=3;if(c[2]==='relasi'||c[2]==='ngutang')p.rel+=2;if(c[2]==='eksis'||c[2]==='alim')add(p,0,1);hud();await announce(p,`${c[0]} ${c[1]}`,'Efek: <b>'+FRIEND[c[2]]+'</b>','info');
  const goals=gshuf(GOALS).slice(0,3);p.goal=goals[await ask(p,'🤫 Cita-cita rahasia','Ditulis di buku harian. Tercapai di akhir: +10 poin.',goals.map(g=>[g[0]+' '+g[1],g[2]]))];return}
 if(id==='sd'){await photo(p,'SD');
  let k;if(p.bot)k=Math.floor(G()*9);else k=await wheel(p,'🎯 Undian zonasi SMP',p.otak>=8?'Otakmu encer, tapi zonasi tetap zonasi.':'Nasib ditentukan jarak rumah.',SMPS.map((s,i)=>[s.short,['#e4572e','#f2b134','#1f6f78','#3a9d5d','#7b5ea7','#4a78c4','#d9480f','#2b8a3e','#f28ab2'][i]]));
  const b=SMPS[k];p.age='smp';p.school=b.name;item(p,b.icon,b.name,b.desc);await enter(p,2,k);apply(p,b);setLabel(STAGES[2],k,p.name+' · '+b.short);await announce(p,`${b.icon} ${b.name}`,b.desc,'info');return}
 if(id==='smp'){await photo(p,'SMP');
  const i=p.bot?Math.floor(G()*SMAS.length):await ask(p,'🎒 Lulus SMP','9 jalan: SMA, SMK, atau kerja. Ini menentukan jurusan kuliah yang terbuka.',SMAS.map(s=>[s.icon+' '+s.name,s.desc]));
  const b=SMAS[i];p.track=b.kind;p.sma=b;p.skill=b.skill||'';item(p,b.icon,b.name,b.desc);
  if(b.kind==='kerja'){p.job=b.job;p.age='work';p.look=WEARS[b.job[0]];await enter(p,3,i)}else{p.age='sma';p.school=b.name;await enter(p,3,i)}
  apply(p,b);setLabel(STAGES[3],i,p.name+' · '+b.short);return}
 if(id==='sma'){if(p.track!=='kerja')await photo(p,p.track==='smk'?'SMK':'SMA');
  const tag=p.sma.tag||'',why=m=>p.track==='kerja'&&m.kuliah?'Butuh ijazah SMA':m.need&&!m.need.split(' ').includes(tag)?'Jurusan SMA tidak cocok':m.min&&p.otak<m.min?`Otakmu ${p.otak}, butuh ${m.min}`:'';
  let i;if(p.bot)i=grnd(MAJORS.map((m,i)=>why(m)?-1:i).filter(i=>i>=0));else i=await ask(p,'🎓 Kuliah atau kerja?',`Otakmu <b>${p.otak}</b>. Yang terkunci gara-gara pilihan sebelumnya.`,MAJORS.map(m=>[m.icon+' '+m.name,why(m)?'🔒 '+why(m):m.desc,!!why(m)]));
  const b=MAJORS[i];item(p,b.icon,b.name,b.desc);
  if(b.kuliah){p.age='kuliah';p.major=b.short;p.edu=true;p.job=null;await enter(p,4,i);add(p,b.cost,2)}else{p.age='work';p.job=b.job;p.look=WEARS[b.job[0]];await enter(p,4,i)}
  setLabel(STAGES[4],i,p.name+' · '+b.short);return}
 if(id==='lanjut'){if(p.edu){await photo(p,'KULIAH');item(p,'🎓','Sarjana '+p.major)}
  const open=CAREERS.filter(c=>c.req(p)),mine=gshuf(open).map(c=>[c.job[2]*G(),c]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,9);
  while(mine.length<9)mine.push(grnd(CAREERS.slice(10)));
  let h=1;if(!p.bot)h=await timingGame(p,'🤵 Interview kerja','Stop jarum di zona hijau. Makin banyak kena, makin banyak kartu yang boleh dibuka.');
  const n=Math.min(9,2+h+Math.floor(p.rel/6)+(p.friend==='relasi'?2:0));
  const k=await cards(p,'💼 Undian karier',`${open.length} profesi terbuka berkat perjalananmu. Relasi ${p.rel} dan interview memberi jatah <b>buka ${n}</b>, pilih 1.`,mine.map(c=>[c.icon,c.name,rp(Math.round(c.job[2]*.8))+' /gajian']),n);
  const c=mine[k],lane=k;p.job=c.job;p.look=c.look;p.age='work';item(p,c.icon,c.name,c.desc);await enter(p,5,lane);setLabel(STAGES[5],lane,p.name+' · '+c.short);await announce(p,`${c.icon} Resmi jadi ${c.name}`,c.desc,'good');return}
 if(id==='karier'){
  const i=await ask(p,'🏠 Tempat tinggal','Mau tinggal di mana?',[['Rumah subsidi Rp200 jt','Jadi Rp350 jt saat pensiun, +4 poin'],['Rumah di kota Rp600 jt',p.fl.blacklist?'🔒 Skor kredit merah gara-gara paylater':'Jadi Rp1 M saat pensiun, +7 poin',!!p.fl.blacklist],['Pondok Mertua Indah','Gratis, -3 poin']]);
  if(i===2){add(p,0,-3);item(p,'🏡','Numpang mertua')}else{const h=i?[600,1000,7]:[200,350,4];add(p,-h[0],h[2]);p.rumah=h[1];item(p,i?'🏙️':'🏠',i?'Rumah di kota':'Rumah subsidi')}
  await midFork(p);return}
 if(id==='paruh'){await announce(p,'🎟️ Undian sebelum pensiun','Acara perpisahan kantor. Putar sekali.','info');
  const L_=[['Pesangon +Rp200 jt','#3a9d5d',200,0,'💰'],['Paket ibadah atau liburan','#7b5ea7',0,9,'🧳'],['Motor baru','#4a78c4',30,2,'🛵'],['Kulkas dua pintu','#f2b134',10,2,'🧊'],['Zonk, dapat payung','#8a949c',0,0,'☂️'],['Mobil doorprize','#e4572e',150,3,'🚗'],['Sepeda lipat','#1f6f78',5,3,'🚲'],['Ditipu koperasi bodong','#c0392b',-100,-3,'🕳️']];
  const k=await wheel(p,'🎟️ Lottery pensiun','Rezeki atau zonk?',L_),w=L_[k];add(p,w[2],w[3]);item(p,w[4],w[0],delta(w[2],w[3]));await announce(p,`${w[4]} ${w[0]}`,delta(w[2],w[3]),w[2]+w[3]>0?'good':'bad');
  await retire(p);p.age='tua';await oldFork(p);return}
 if(id==='tua'){p.done=true;fx(p.av.root.position,'🏁',14);if(!p.bot)await announce(p,'🏁 Garis akhir','Kamu sampai di ujung perjalanan. Tunggu yang lain selesai.','good');hud()}}

/* the two late forks: what is open depends on the life so far */
async function fork(p,stage,list,title,text){const lock=b=>b.req&&!b.req(p);
 const i=await ask(p,title,text,list.map(b=>[b.icon+' '+b.name,lock(b)?'🔒 '+b.why:b.desc,lock(b)]));
 const b=list[i];item(p,b.icon,b.name,b.desc);await enter(p,stage,i);
 if(b.job){p.job=b.job;p.look='jas'}if(b.raise)p.raise+=b.raise;if(b.sehat)p.fl.begadang=false;
 p.otak+=b.otak||0;p.rel+=b.rel||0;add(p,b.uang||0,(b.poin||0)+(b.perKid||0)*p.anak);setLabel(STAGES[stage],i,p.name+' · '+b.short);
 if(b.vote){const win=G()<Math.min(.7,.2+p.rel*.025);add(p,win?1500:0,win?5:-4);if(win)item(p,'🏛️','Terpilih jadi anggota dewan','Baliho tidak sia-sia');await announce(p,win?'🏛️ Terpilih!':'🪧 Belum terpilih',win?'Baliho tidak sia-sia. <b>+Rp1,50 M · +5 poin</b>':'Balihonya jadi atap warung. <b>-4 poin</b>',win?'good':'bad')}}
const midFork=p=>fork(p,6,MID,'🧭 Persimpangan paruh baya','Separuh hidup sudah lewat. Mau ke mana?');
const oldFork=p=>fork(p,7,OLD,'🌅 Mau pensiun seperti apa?','Pilihan yang terkunci ditentukan oleh hidupmu sejauh ini.');

async function retire(p){
 if(p.rumah)add(p,p.rumah,0);const half=Math.max(0,Math.round(p.uang/2));
 const R=[['🏦 Deposito / SBN','Aman, naik 10%'],['🏘️ Kos-kosan','Naik 30% atau tetap'],['☕ Bisnis','Mini game pasar'],['📈 Saham / kripto','Mini game pasar, lebih liar'],['👵 Momong cucu','+2 poin per anak'],['🌱 Simpan di bawah bantal','Tetap, +1 poin']];
 const i=await ask(p,'🌅 Pensiun',`Uangmu ${rp(p.uang)}. Maksimal separuh (<b>${rp(half)}</b>) boleh diputar.`,R);
 let g=0;if(i===0)g=Math.round(half*.1);if(i===1)g=G()<.5?Math.round(half*.3):0;if(i===2||i===3){const x=await marketGame(p,R[i][0],i===2?.07:.15);g=Math.round(half*(x-1))}
 add(p,g,i===4?2*p.anak:i===5?1:0);item(p,R[i][0].split(' ')[0],R[i][0].slice(R[i][0].indexOf(' ')+1),delta(g,0));await announce(p,R[i][0],delta(g,0),g>=0?'good':'bad')}
const GOALS=[['🕋','Berangkatkan orang tua ibadah','Poin 60 atau lebih',p=>p.poin>=60],['🏠','Punya rumah sendiri','Beli rumah',p=>p.rumah],['💰','Jadi miliarder','Uang akhir Rp2 M',p=>p.uang>=2000],['👨‍👩‍👧','Keluarga rame','Punya 2 anak atau lebih',p=>p.anak>=2],['🧘','Hidup tenang','Tidak pernah kena PHK',p=>p.phk===0],['🧠','Paling pintar','Otak 25 atau lebih',p=>p.otak>=25]];
function score(p){const u=Math.floor(p.uang/50),a=p.anak*3,g=p.goal&&p.goal[3](p)?10:0;return{u,a,g,total:u+p.poin+a+g}}
function title(p){const f=p.birth[1];if(p.phk>=2)return f+' Langganan PHK';if(p.uang<0)return f+' Sultan Paylater';if(p.uang>=4000)return f+' Jadi Crazy Rich';if(p.anak>=3)return f+' Juragan Anak';if(p.poin>=70)return f+' Paling Bahagia';if(p.otak>=30)return f+' Profesor Kampung';if(!p.married)return f+' Jomblo Berprestasi';return f+' Pejuang Cicilan'}

/* money and everything else turn into Poin Hidup, one line at a time */
async function convert(p){const s=score(p),box_=$('conv');
 box_.innerHTML='<div class="total"><small>💛 Poin Hidup akhir</small><b id="tot">0</b></div>';let tot=0;
 const rows=[['💛','Poin dari pengalaman hidup','',p.poin],['💰','Uang '+rp(p.uang)+' ditukar','Rp50 jt = 1 poin',s.u],['👶',p.anak+' anak','1 anak = 3 poin',s.a],['🤫','Cita-cita: '+(p.goal?p.goal[1]:'-'),s.g?'Tercapai':'Belum tercapai',s.g]];
 for(const[icon,name,hint,v]of rows){const d=document.createElement('div');d.className='crow';d.innerHTML=`<i>${icon}</i><span>${name}<small>${hint}</small></span><b>${v<0?'':'+'}${v}</b>`;box_.appendChild(d);d.scrollIntoView({block:'nearest'});
  if(icon==='💰'&&v>0)confetti(['💵','🪙','💛']);beep(icon==='💰'?900:600,.1);const from=tot;tot+=v;await move(k=>$('tot').textContent=Math.round(from+v*k),icon==='💰'?1500:700);await wait(250)}
 confetti(['💛','🏆','🎉'])}

/* graduation photo with the school record */
async function photo(p,what){const notes=[...new Set(p.notes)].slice(-5);p.notes=[];if(what!=='KULIAH')item(p,'📸','Lulus '+what,'Foto wisuda tersimpan di album');if(p.bot||!p.local){toast(`🎓 ${p.name} lulus ${what}`);return}
 await hand(p);
 const c=document.createElement('canvas');c.width=600;c.height=800;const g=c.getContext('2d');g.fillStyle='#fffdf6';g.fillRect(0,0,600,800);g.fillStyle={SD:'#b0382c',SMP:'#1d4e89',SMA:'#5c6b73',SMK:'#2f7d5a',KULIAH:'#24476b'}[what];g.fillRect(30,30,540,430);
 const man=(x,y,k,shirt)=>{g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=shirt;g.beginPath();g.moveTo(-85,170);g.quadraticCurveTo(-75,40,0,40);g.quadraticCurveTo(75,40,85,170);g.fill();g.fillStyle='#e0a878';g.beginPath();g.arc(0,-8,48,0,7);g.fill();g.fillStyle='#23303a';[-17,17].forEach(a=>{g.beginPath();g.arc(a,-12,5,0,7);g.fill()});g.strokeStyle='#23303a';g.lineWidth=4;g.beginPath();g.arc(0,4,20,.3,2.8);g.stroke();g.fillRect(-42,-62,84,22);g.beginPath();g.moveTo(-72,-64);g.lineTo(0,-90);g.lineTo(72,-64);g.lineTo(0,-40);g.fill();g.restore()};
 man(150,310,.85,'#3d4b5c');man(450,310,.85,'#4b3d5c');man(300,262,1.15,'#1c1c24');
 g.textAlign='center';g.fillStyle='#fff';g.font='bold 30px system-ui';g.fillText('WISUDA '+what+' +62',300,80);g.font='22px system-ui';g.fillText(what==='KULIAH'?'Jurusan '+p.major:what==='SD'?p.sd:p.school,300,115,500);
 g.fillStyle='#23303a';g.font='bold 24px system-ui';g.fillText(p.birth[1]+' · teman '+p.teman,300,505,540);g.fillText(`Otak ${p.otak} · Relasi ${p.rel} · Poin ${p.poin}`,300,540);g.font='20px system-ui';(notes.length?notes:['Lurus-lurus aja']).forEach((n,i)=>g.fillText(n,300,590+i*34,540));
 confetti(['🎓','🎉','✨']);await uiAsk(p,'📸 Foto wisuda',`<img src="${c.toDataURL('image/png')}" style="width:100%;border-radius:12px" alt="Foto wisuda"><br>Tahan gambarnya untuk menyimpan.`,[['Lanjut hidup']])}

/* ---------- ENDING ---------- */
async function finale(){const humans=players.filter(q=>q.local),me=humans[0]||players[0];$('hud').style.display=$('toast').style.display='none';$('wcard').className='';hide();const e=$('end');e.style.display='block';
 for(const h of HOT?humans:[me]){const me=h;if(HOT){e.style.display='none';holder=null;await hand(h);e.style.display='block';e.scrollTop=0}
 e.innerHTML=`<h2>Koper hidupmu</h2><p>${me.birth[0]} ${title(me)}</p><p class="own"><span>${houseName(me)}</span><span>${me.veh==='car'?(me.gold?'🚘 Mobil emas':'🚗 Mobil keluarga'):me.veh==='motor'?'🛵 Motor':'🚶 Jalan kaki'}</span><span>${me.married?'💍 Menikah':'🙋 Single'}</span><span>👶 ${me.anak} anak</span></p><div id="shelf"></div><div id="conv"></div><button id="next" style="display:none">${HOT&&h!==humans[humans.length-1]?'Giliran koper berikutnya':'Adu dengan teman'}</button>`;
 e.className='koper';showHome(me);await reveal(me);
 await convert(me);
 await new Promise(r=>{$('next').style.display='block';$('next').onclick=r});}
 const all=players.map(p=>({p,s:score(p)})).sort((a,b)=>b.s.total-a.s.total),max=Math.max(1,all[0].s.total),medal=['🥇','🥈','🥉','🎖️'];
 showPodium(all);e.className='pod';setTimeout(()=>e.scrollTop=0);e.innerHTML=`<h2>Reuni tongkrongan</h2><div id="podspace"></div><div hidden>${[1,0,2,3].filter(i=>all[i]).map(i=>{const r=all[i];return`<div class="col" style="--d:${(3-i)*.6}s"><i>${medal[i]}</i><small>${esc(r.p.name)}</small><div class="bar" style="height:${Math.max(30,r.s.total/max*170)}px;background:#${r.p.av.color.toString(16).padStart(6,'0')}">${r.s.total}</div></div>`}).join('')}</div>
 <table>${all.map(r=>`<tr><td><b>${esc(r.p.name)}${!HOT&&r.p===me?' (kamu)':''}</b> · ${title(r.p)}<br><small>${r.p.job?r.p.job[0]:''} · ${rp(r.p.uang)}<br>Hidup ${r.p.poin} + uang ${r.s.u} + anak ${r.s.a} + cita-cita ${r.s.g}<br>😔 ${esc(regret(r.p))}</small></td><td>${r.s.total}</td></tr>`).join('')}</table>
 <p style="font-size:12px">Angka di kanan = Poin Hidup akhir. Uang ditukar Rp50 jt = 1 poin.</p><button id="share">Salin recap buat grup WA</button><button id="again" class="alt">Hidup lagi</button>`;
  $('share').onclick=async()=>{const s2=score(me);try{await navigator.clipboard.writeText(`${me.birth[0]} Hidupku: ${title(me)}\nPoin Hidup ${s2.total} · ${rp(me.uang)} · ${me.anak} anak\nKamu lahir jadi apa?`);$('share').textContent='Tersalin ✅'}catch(_){$('share').textContent='Gagal salin, screenshot aja ya'}};
 $('again').onclick=()=>{if(Net.on)return location.href=location.pathname;e.style.display='none';e.className='';clearPodium();clearHome();restart()}}

/* ---------- START ---------- */
const COLORS=[0xe4572e,0x4a78c4,0x9b5de5,0x00a896];
async function run(cfg){
 hide();HOT=!!cfg.hot;holder=null;G=seeded(cfg.seed);for(const k in decks)delete decks[k];
 players=cfg.players.map((q,i)=>({name:q.name,i,bot:!!q.bot,local:cfg.hot?!q.bot:q.id===Net.id,n:0,av:makeAvatar(COLORS[i]),uang:0,poin:0,otak:0,rel:0,anak:0,raise:0,skip:0,phk:0,quiz:0,rumah:0,veh:'',hope:0,tw:{},gold:false,fl:{},seen:{},debts:[],notes:[],items:[],job:null,age:'bayi',phase:'bayi',stage:0,lane:0,at:0,paid:new Set(),done:false,married:false,major:'',teman:'-'}));
 for(const k in statSeen)delete statSeen[k];cur=players[0];players.forEach(p=>{const t=STAGES[0].tiles[0][0];p.av.root.position.copy(spot(p,t));p.av.root.rotation.y=Math.PI/2;dress(p);const l=new THREE.Sprite(new THREE.SpriteMaterial({map:textTex(p.name,192,64,40,'#fffdf6'),depthTest:false}));l.position.y=2.25;l.scale.set(1.1,.37,1);p.av.root.add(l)});
 const deck=gshuf(BIRTH),me=players.find(q=>q.local);
 for(const p of players){const k=await cards(p,'👶 Undian lahir','Pilih satu kartu. Ini bukan pilihan, ini takdir.',deck.map(x=>[x[0],x[1],PERK[x[1]]]),1);p.birth=deck.splice(k%deck.length,1)[0];p.uang=p.birth[3];p.poin=p.birth[4];p.rel=p.birth[1]==='Anak Sultan'?4:1;p.otak=p.birth[1]==='Anak Guru'?3:0;item(p,p.birth[0],p.birth[1],PERK[p.birth[1]])}
 $('hud').style.display='block';hud();
 for(const q of players.filter(q=>q.local))await announce(q,`${q.birth[0]} ${q.birth[1]}`,(HOT?esc(q.name)+': ':'')+PERK[q.birth[1]]+'<br><b>Modal '+rp(q.uang)+'</b>','info');
 while(players.some(p=>!p.done))for(const p of players)if(!p.done)await turn(p);
 await finale()}
function restart(){players.forEach(p=>scene.remove(p.av.root));players=[];hide();menu()}

/* laptop keys: space or enter rolls the die, arrows steer */
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if((e.key===' '||e.key==='Enter')&&$('bar').style.display==='block'){e.preventDefault();$('roll').click()}const k={ArrowLeft:'lf',ArrowRight:'rt'}[e.key];if(k&&$(k))$(k).onpointerdown()});
if(window.THREE){try{init3d();S=4;buildBoard();cam.position.set(2,12,16);$('map').onclick=()=>{overview=!overview;$('map').textContent=overview?'🛵':'🗺️'};Talk.init();Watch.init();menu();
 Invite.open({title:'Ular Tangga Kehidupan',len:5,max:10,name:$('nm').value,join:(n,c)=>{$('nm').value=n;$('code').value=c;$('jn').click()}})}catch(e){console.error(e);sheet('<h2>3D tidak bisa jalan</h2><p>Coba buka di browser lain.</p>')}}
else sheet('<h2>Gagal memuat 3D</h2><p>Cek koneksi lalu muat ulang.</p>');
