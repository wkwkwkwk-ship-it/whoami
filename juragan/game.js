// DATA: papan 66 kotak, kartu, soal
const $=id=>document.getElementById(id);
const GROUPS = [
 ['#8d5a3b',60],['#6fc3df',80],['#d9579b',100],['#f28c28',120],['#d7362f',140],['#f2c230',160],
 ['#2e9e5b',180],['#1f7a8c',200],['#7b5ea7',240],['#8aa62f',280],['#c2607a',320],['#1d3f8f',400]];
// [kota, grup, festival, lon, lat]
const CITY = [
 ['Banda Aceh',0,'Pekan Kebudayaan Aceh',95.3,5.5],['Medan',0,'Festival Danau Toba',98.7,3.6],['Padang',0,'Festival Tabuik',100.4,-0.9],
 ['Pekanbaru',1,'Pacu Jalur',101.4,0.5],['Batam',1,'Festival Bahari Kepri',104,1.1],['Jambi',1,'Festival Candi Muaro Jambi',103.6,-1.6],
 ['Bengkulu',2,'Festival Tabut',102.3,-3.8],['Palembang',2,'Festival Sriwijaya',104.7,-3],['Pangkalpinang',2,'Festival Tanjung Kelayang',106.1,-2.1],['Bandar Lampung',2,'Festival Krakatau',105.3,-5.4],
 ['Pontianak',3,'Cap Go Meh Singkawang',109.3,0],['Palangka Raya',3,'Festival Isen Mulang',113.9,-2.2],
 ['Banjarmasin',4,'Festival Pasar Terapung',114.6,-3.3],['Samarinda',4,'Festival Erau',117.1,-0.5],['Tarakan',4,'Iraw Tengkayu',117.6,3.3],
 ['Manado',5,'Festival Bunga Tomohon',124.8,1.5],['Gorontalo',5,'Tumbilotohe',123,0.5],['Palu',5,'Festival Danau Poso',119.9,-0.9],
 ['Mamuju',6,'Sandeq Race',118.9,-2.7],['Kendari',6,'Wakatobi Wave',122.5,-4],['Makassar',6,'Makassar F8',119.4,-5.1],
 ['Ambon',7,'Festival Teluk Ambon',128.2,-3.7],['Ternate',7,'Festival Teluk Jailolo',127.4,0.8],['Manokwari',7,'Festival Pegunungan Arfak',134,-0.9],['Sorong',7,'Festival Raja Ampat',131.3,-0.9],
 ['Jayapura',8,'Festival Danau Sentani',140.7,-2.5],['Merauke',8,'Pesta Budaya Asmat',140.4,-8.5],['Timika',8,'Kamoro Kakuru',136.9,-4.5],['Wamena',8,'Festival Lembah Baliem',138.9,-4.1],
 ['Denpasar',9,'Pesta Kesenian Bali',115.2,-8.7],['Mataram',9,'Bau Nyale',116.1,-8.6],['Labuan Bajo',9,'Festival Komodo',119.9,-8.5],
 ['Serang',10,'Seba Baduy',106.2,-6.1],['Semarang',10,'Dugderan',110.4,-7],['Yogyakarta',10,'Sekaten',110.4,-7.8],
 ['Bandung',11,'Asia Africa Festival',107.6,-6.9],['Surabaya',11,'Festival Rujak Uleg',112.7,-7.3],['Jakarta',11,'Jakarta Fair',106.8,-6.2]];
const CORNERS = [
 ['start','START','🏁'],['jail','PENJARA','🚔'],['showroom','SHOWROOM','🏬'],
 ['free','PARKIR BEBAS','🅿️'],['stage','PANGGUNG KUIS','🎤'],['gojail','MASUK PENJARA','👮']];
const SIDES = ['CCDCQCCTCC','CCACKCQCCC','CUCCDQCACC','CCKCQCACDC','CUCKCQCCAC','CCKQCTCDCC'];
// urut sesuai papan, masing-masing di sebelah kotanya: [nama, ikon, kota]
const AIR = [['Bandara Depati Amir','✈️','Pangkalpinang'],['Pelabuhan Pantoloan','⚓','Palu'],['Pelabuhan Sorong','⚓','Sorong'],['Bandara Komodo','✈️','Labuan Bajo']];
const UTIL = [['Listrik Nusantara','⚡'],['Air Bersih','💧']];
const BOARD = (()=>{const b=[];let c=0,a=0,u=0,t=0;
 for(let s=0;s<6;s++){const k=CORNERS[s];b.push({type:k[0],name:k[1],icon:k[2]});
  for(const ch of SIDES[s]){
   if(ch=='C'){const x=CITY[c++];b.push({type:'city',name:x[0],group:x[1],price:GROUPS[x[1]][1],fest:x[2],lon:x[3],lat:x[4]});}
   else if(ch=='A'){const x=AIR[a++];b.push({type:'air',name:x[0],icon:x[1],loc:x[2],price:150});}
   else if(ch=='U'){const x=UTIL[u++];b.push({type:'util',name:x[0],icon:x[1],price:100});}
   else if(ch=='K')b.push({type:'chance',name:'Kesempatan',icon:'❓'});
   else if(ch=='D')b.push({type:'fund',name:'Dana Umum',icon:'🎁'});
   else if(ch=='T'){const v=t++?100:50;b.push({type:'tax',name:v==50?'Pajak Penghasilan':'Pajak Barang Mewah',icon:'🧾',price:v});}
   else b.push({type:'quiz',name:'Kuis Geografi',icon:'🎯'});
  }}
 b.forEach((x,i)=>x.side=Math.floor(i/11));return b;})();
const VEH = [
 {name:'Jalan kaki',icon:'🚶',faces:null,cost:0},
 {name:'Sepeda',icon:'🚲',faces:[0,0,0,0,1,2],cost:100},
 {name:'Motor',icon:'🛵',faces:[0,0,0,1,2,3],cost:150},
 {name:'Jeep',icon:'🚙',faces:[0,0,1,2,3,4],cost:200},
 {name:'Helikopter',icon:'🚁',faces:[0,1,2,3,4,5],cost:300}];
// kartu: [teks, efek, nilai]
const CHANCE = [
 ['Tiket promo tengah malam. Maju ke START.','goto',0],
 ['Nonton konser di ibu kota. Maju ke Jakarta.','city','Jakarta'],
 ['Liburan dadakan. Maju ke Denpasar.','city','Denpasar'],
 ['Kejar penerbangan. Maju ke bandara atau pelabuhan terdekat.','nearair'],
 ['Dompet ketinggalan. Mundur 3 kotak.','back',3],
 ['Terjaring razia besar. Langsung ke penjara.','jail'],
 ['Kenalan orang dalam. Simpan kartu Bebas Penjara.','card'],
 ['Kontenmu viral. Terima 100.','money',100],
 ['Kena tilang. Bayar 50.','money',-50],
 ['Ulang tahunmu, kamu yang traktir. Bayar 20 ke tiap pemain.','each',-20],
 ['Kamu diundang ke acara TV. Maju ke Panggung Kuis.','goto',44],
 ['Musim renovasi. Bayar 20 per rumah dan 60 per hotel.','repair']];
const FUND = [
 ['Arisanmu keluar. Terima 100.','money',100],
 ['THR cair. Terima 75.','money',75],
 ['Cashback belanja. Terima 25.','money',25],
 ['Menang lomba 17-an. Terima 50.','money',50],
 ['Iuran RT dan kebersihan. Bayar 25.','money',-25],
 ['Servis mendadak. Bayar 50.','money',-50],
 ['Patungan kado. Tiap pemain memberimu 20.','each',20],
 ['Pulang kampung. Maju ke START.','goto',0],
 ['Surat keterangan baik. Simpan kartu Bebas Penjara.','card'],
 ['Jajan kebablasan. Bayar 30.','money',-30]];

// Kuis geografi Indonesia. Format: "soal|jawaban benar|salah|salah|salah"
const QUIZ_EASY = `
Ibu kota provinsi Jawa Barat?|Bandung|Bogor|Cirebon|Bekasi
Ibu kota provinsi Jawa Tengah?|Semarang|Surakarta|Magelang|Purwokerto
Ibu kota provinsi Jawa Timur?|Surabaya|Malang|Madiun|Kediri
Ibu kota provinsi Banten?|Serang|Tangerang|Cilegon|Pandeglang
Ibu kota provinsi Sumatra Utara?|Medan|Binjai|Pematangsiantar|Sibolga
Ibu kota provinsi Sumatra Barat?|Padang|Bukittinggi|Payakumbuh|Solok
Ibu kota provinsi Sumatra Selatan?|Palembang|Prabumulih|Lubuklinggau|Lahat
Ibu kota provinsi Riau?|Pekanbaru|Dumai|Tanjungpinang|Batam
Ibu kota provinsi Lampung?|Bandar Lampung|Metro|Kotabumi|Liwa
Ibu kota provinsi Aceh?|Banda Aceh|Lhokseumawe|Sabang|Langsa
Ibu kota provinsi Bali?|Denpasar|Singaraja|Gianyar|Tabanan
Ibu kota provinsi Nusa Tenggara Barat?|Mataram|Bima|Praya|Kupang
Ibu kota provinsi Nusa Tenggara Timur?|Kupang|Ende|Maumere|Mataram
Ibu kota provinsi Kalimantan Barat?|Pontianak|Singkawang|Sintang|Ketapang
Ibu kota provinsi Kalimantan Timur?|Samarinda|Balikpapan|Bontang|Tenggarong
Ibu kota provinsi Sulawesi Selatan?|Makassar|Parepare|Palopo|Maros
Ibu kota provinsi Sulawesi Utara?|Manado|Bitung|Tomohon|Kotamobagu
Ibu kota provinsi Maluku?|Ambon|Tual|Ternate|Masohi
Ibu kota provinsi Papua?|Jayapura|Sorong|Merauke|Biak
Danau Toba berada di provinsi?|Sumatra Utara|Sumatra Barat|Aceh|Riau
Candi Borobudur berada di kabupaten?|Magelang|Sleman|Klaten|Boyolali
Daerah yang terkenal dengan Jam Gadang?|Bukittinggi|Padang|Medan|Jambi
Kota yang terkenal dengan pempek?|Palembang|Jambi|Bengkulu|Pangkalpinang
Daerah asal gudeg?|Yogyakarta|Semarang|Madiun|Cirebon
Kota yang dijuluki Kota Hujan?|Bogor|Bandung|Malang|Salatiga
Kota yang dijuluki Kota Pahlawan?|Surabaya|Semarang|Bandung|Medan
Kota yang dijuluki Kota Khatulistiwa?|Pontianak|Samarinda|Palu|Ternate
Daerah yang terkenal dengan komodo?|Labuan Bajo|Lombok|Sumbawa|Alor
Raja Ampat berada di provinsi?|Papua Barat Daya|Papua Selatan|Maluku|Maluku Utara
Gunung Bromo berada di provinsi?|Jawa Timur|Jawa Tengah|Jawa Barat|Bali
Jembatan Ampera melintasi sungai?|Musi|Batanghari|Kapuas|Mahakam
Kota yang terkenal dengan pasar terapung?|Banjarmasin|Samarinda|Pontianak|Palangka Raya
Daerah yang terkenal dengan rumah Tongkonan?|Toraja|Minahasa|Nias|Sumba
Rumah Gadang adalah rumah adat dari?|Sumatra Barat|Sumatra Utara|Riau|Jambi
Angklung berasal dari daerah?|Jawa Barat|Jawa Timur|Bali|Lampung
Sasando adalah alat musik dari pulau?|Rote|Lombok|Flores|Nias
Reog adalah kesenian khas?|Ponorogo|Banyuwangi|Solo|Tuban
Kota yang terkenal dengan apel?|Malang|Garut|Wonosobo|Brastagi
Kota yang terkenal dengan dodol?|Garut|Kudus|Brebes|Sumedang
Daerah yang terkenal dengan telur asin?|Brebes|Tegal|Pekalongan|Indramayu
Kota yang terkenal sebagai Kota Batik di pesisir Jawa Tengah?|Pekalongan|Rembang|Cilacap|Purworejo
Daerah penghasil tahu yang terkenal di Jawa Barat?|Sumedang|Subang|Kuningan|Ciamis
Pulau penghasil timah yang terkenal?|Bangka|Nias|Madura|Lombok
`.trim().split('\n');
const QUIZ_HARD = `
Ibu kota provinsi Kalimantan Selatan menurut UU 2022?|Banjarbaru|Banjarmasin|Martapura|Barabai
Ibu kota provinsi Kalimantan Utara?|Tanjung Selor|Tarakan|Nunukan|Malinau
Ibu kota provinsi Kalimantan Tengah?|Palangka Raya|Sampit|Pangkalan Bun|Muara Teweh
Ibu kota provinsi Maluku Utara?|Sofifi|Ternate|Tidore|Tobelo
Ibu kota provinsi Sulawesi Barat?|Mamuju|Majene|Polewali|Pasangkayu
Ibu kota provinsi Sulawesi Tengah?|Palu|Poso|Luwuk|Donggala
Ibu kota provinsi Sulawesi Tenggara?|Kendari|Baubau|Kolaka|Raha
Ibu kota provinsi Kepulauan Riau?|Tanjungpinang|Batam|Karimun|Ranai
Ibu kota provinsi Bangka Belitung?|Pangkalpinang|Tanjung Pandan|Sungailiat|Muntok
Ibu kota provinsi Papua Barat?|Manokwari|Sorong|Fakfak|Kaimana
Ibu kota provinsi Papua Tengah?|Nabire|Timika|Enarotali|Mulia
Ibu kota provinsi Papua Pegunungan berada di kabupaten?|Jayawijaya|Mimika|Nabire|Asmat
Ibu kota provinsi Papua Barat Daya?|Sorong|Manokwari|Fakfak|Waisai
Provinsi yang ibu kotanya Gorontalo?|Gorontalo|Sulawesi Utara|Sulawesi Tengah|Maluku Utara
Danau Kelimutu yang berwarna-warni ada di pulau?|Flores|Sumba|Timor|Sumbawa
Gunung tertinggi di Sumatra?|Kerinci|Leuser|Dempo|Marapi
Sungai terpanjang di Indonesia?|Kapuas|Mahakam|Musi|Barito
Gunung Rinjani berada di pulau?|Lombok|Sumbawa|Bali|Flores
Gunung Tambora berada di pulau?|Sumbawa|Lombok|Flores|Timor
Danau Poso berada di provinsi?|Sulawesi Tengah|Sulawesi Selatan|Gorontalo|Sulawesi Barat
Danau Sentani berada dekat kota?|Jayapura|Manokwari|Sorong|Merauke
Taman Nasional Ujung Kulon berada di provinsi?|Banten|Jawa Barat|Lampung|Jawa Tengah
Daerah yang terkenal dengan lompat batu?|Nias|Mentawai|Sumba|Alor
Daerah yang terkenal dengan tradisi Pasola?|Sumba|Flores|Rote|Sabu
Kota yang terkenal dengan tambang batu bara Ombilin?|Sawahlunto|Tanjung Enim|Samarinda|Sangatta
Daerah yang terkenal dengan aspal alam?|Buton|Muna|Selayar|Banggai
Pulau yang sejak dulu terkenal sebagai penghasil pala?|Banda|Kei|Aru|Morotai
Wakatobi berada di provinsi?|Sulawesi Tenggara|Sulawesi Selatan|Maluku|Sulawesi Tengah
Pulau Derawan berada di provinsi?|Kalimantan Timur|Kalimantan Utara|Sulawesi Barat|Kalimantan Barat
Titik paling barat Indonesia yang terkenal dengan Tugu Nol Kilometer?|Sabang|Meulaboh|Simeulue|Nias
`.trim().split('\n');
const parseQ=a=>a.map(l=>l.split('|'));

// MESIN ATURAN (dipegang host)
const START_CASH=50, SALARY=200, FINE=50, N=BOARD.length;
const COLORS=['#ff5a5f','#2f9bff','#22c55e','#f59e0b','#a855f7','#14b8a6'];
let RNG=Math.random;
const rint=n=>Math.floor(RNG()*n);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rint(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
function newGame(seats,opts={}){
 const G={players:seats.map((s,i)=>({name:s.name,bot:!!s.bot,color:COLORS[i],cash:START_CASH,pos:0,veh:0,jail:0,jailAsked:false,cards:0,out:false,spent:0,disc:false,lap:0})),
  props:{},turn:0,phase:'roll',seq:0,dice:null,rn:0,bonus:0,doubles:0,again:false,round:1,fest:null,festNext:rint(6),
  auction:null,quiz:null,quizRes:null,debt:null,trade:null,offered:false,log:[],mv:[],mvn:0,pop:{n:0},winner:null,
  limit:opts.minutes==null?45:opts.minutes, elapsed:0};
 G._={chance:shuffle([...CHANCE.keys()]),fund:shuffle([...FUND.keys()]),easy:[],hard:[],ans:null};
 log(G,`Permainan dimulai. Giliran ${G.players[0].name}.`);return G;}
function log(G,t){G.log.push(t);if(G.log.length>30)G.log.shift();}
function pop(G,title,text,icon,color){G.pop={n:G.pop.n+1,title,text,icon,color,p:G.turn};}
const owner=(G,i)=>G.props[i]?G.props[i].o:null;
const houses=(G,i)=>G.props[i]?G.props[i].h:0;
const groupTiles=g=>BOARD.map((t,i)=>i).filter(i=>BOARD[i].group===g);
const fullGroup=(G,p,g)=>groupTiles(g).every(i=>owner(G,i)===p);
const buildCost=i=>BOARD[i].price/2;
const MULT=[1,3,7,12];
function rentOf(G,i,diceSum=7){
 const t=BOARD[i],o=owner(G,i);if(o==null)return 0;let r=0;
 if(t.type=='city'){const h=houses(G,i),base=Math.round(t.price/10);r=h?base*MULT[h]:base*(fullGroup(G,o,t.group)?2:1);}
 else if(t.type=='air'){const n=BOARD.filter((x,k)=>x.type=='air'&&owner(G,k)===o).length;r=[0,25,50,100,200][n];}
 else if(t.type=='util'){const n=BOARD.filter((x,k)=>x.type=='util'&&owner(G,k)===o).length;r=diceSum*(n>1?10:4);}
 if(G.fest&&G.fest.side===t.side)r*=2;
 return r;}
function sellValue(G,p){let v=0;for(const k in G.props){const q=G.props[k];if(q.o===p)v+=BOARD[k].price/2+q.h*buildCost(+k)/2;}
 return v+Math.floor(G.players[p].spent/2);}
function worth(G,p){let v=G.players[p].cash;for(const k in G.props){const q=G.props[k];if(q.o===p)v+=BOARD[k].price+q.h*buildCost(+k);}
 return Math.round(v+G.players[p].spent/2);}
const alive=G=>G.players.map((p,i)=>i).filter(i=>!G.players[i].out);
// bayar: penerima dibayar penuh, pengirim yang minus harus menutupnya
function charge(G,p,amt,to){const P=G.players[p];if(!P.lap)amt=Math.max(0,Math.min(amt,P.cash)); // putaran pertama tidak bisa berutang
 P.cash-=amt;if(to!=null)G.players[to].cash+=amt;
 if(P.cash<0){P.owes=to==null?null:to;}}
function canBuild(G,p,i){const t=BOARD[i];if(t.type!='city'||owner(G,i)!==p||!fullGroup(G,p,t.group))return false;
 const h=houses(G,i);return h<3&&G.players[p].cash>=buildCost(i)&&groupTiles(t.group).every(k=>houses(G,k)>=h);}
function canSellB(G,p,i){const t=BOARD[i];const h=houses(G,i);return t.type=='city'&&owner(G,i)===p&&h>0&&groupTiles(t.group).every(k=>houses(G,k)<=h);}
function canSellP(G,p,i){const t=BOARD[i];return owner(G,i)===p&&(t.type!='city'||groupTiles(t.group).every(k=>houses(G,k)==0));}
function sellBuilding(G,p,i){G.props[i].h--;G.players[p].cash+=buildCost(i)/2;}
function sellProp(G,p,i){delete G.props[i];G.players[p].cash+=BOARD[i].price/2;}
function sellVehicle(G,p){const P=G.players[p];if(!P.veh)return;const c=VEH[P.veh].cost;P.veh--;P.spent-=c;P.cash+=c/2;}
function autoRaise(G,p){const P=G.players[p];let guard=200;
 while(P.cash<0&&guard--){
  if(P.veh){sellVehicle(G,p);continue;}
  const mine=Object.keys(G.props).map(Number).filter(i=>owner(G,i)===p);
  const loose=mine.filter(i=>BOARD[i].type!='city'||!fullGroup(G,p,BOARD[i].group)).sort((a,b)=>BOARD[a].price-BOARD[b].price);
  if(loose.length){const i=loose.find(i=>canSellP(G,p,i));if(i!=null){sellProp(G,p,i);continue;}}
  const b=mine.find(i=>canSellB(G,p,i));if(b!=null){sellBuilding(G,p,b);continue;}
  const s=mine.find(i=>canSellP(G,p,i));if(s!=null){sellProp(G,p,s);continue;}
  break;}}
function bankrupt(G,p){const P=G.players[p],to=P.owes;
 for(const k in G.props){if(G.props[k].o!==p)continue;
  if(to!=null&&!G.players[to].out){G.players[to].cash+=G.props[k].h*buildCost(+k)/2;G.props[k]={o:to,h:0};}else delete G.props[k];}
 if(to!=null)G.players[to].cash=Math.max(0,G.players[to].cash+P.cash);
 P.cash=0;P.out=true;P.veh=0;P.spent=0;log(G,`💥 ${P.name} bangkrut.`);pop(G,'Bangkrut',`${P.name} tersingkir dari permainan.`,'💥');}
// pemain minus selain yang sedang jalan dibereskan otomatis
function settle(G){
 for(const i of alive(G)){const P=G.players[i];if(P.cash<0&&i!==G.turn){autoRaise(G,i);if(P.cash<0)bankrupt(G,i);}}
 const P=G.players[G.turn];
 if(P.cash<0){if(P.cash+sellValue(G,G.turn)<0){bankrupt(G,G.turn);}else{G.phase='debt';return false;}}
 return true;}
function checkEnd(G){const a=alive(G);if(a.length<=1){finish(G,a[0]);return true;}return false;}
function finish(G,w){if(w==null){w=alive(G).sort((a,b)=>worth(G,b)-worth(G,a))[0];}G.winner=w;G.phase='over';log(G,`🏆 ${G.players[w].name} menang!`);}
function after(G){ // selesai efek kotak
 if(!settle(G))return; if(checkEnd(G))return;
 if(G.players[G.turn].out){nextTurn(G);return;}
 G.phase='end';}
function nextTurn(G){
 if(checkEnd(G))return;
 if(G.limit&&G.elapsed>=G.limit*60000){finish(G);return;}
 let n=G.turn;do{n=(n+1)%G.players.length;}while(G.players[n].out);
 if(n<=G.turn){G.round++;
  if(G.fest){G.fest=null;}
  if(G.round%4==0){G.fest={side:G.festNext};G.festNext=rint(6);log(G,`🎉 Festival Daerah di sisi ${BOARD[G.fest.side*11].name}. Sewa dobel.`);}
  else if(G.round%4==3)log(G,`📣 Ronde depan Festival di sisi ${BOARD[G.festNext*11].name}.`);}
 G.turn=n;G.phase='roll';G.doubles=0;G.again=false;G.dice=null;G.bonus=0;G.offered=false;G.quizRes=null;}
function toJail(G){const P=G.players[G.turn],from=P.pos;P.pos=11;P.jail=1;P.jailAsked=false;G.again=false;G.doubles=0;
 moveEv(G,from,11,null,true);log(G,`🚔 ${P.name} masuk penjara.`);pop(G,'Masuk penjara','Keluar dengan bayar 50, kartu, dadu kembar, atau kuis.','🚔');}
function moveEv(G,from,to,dir,jump){G.mv.push({n:++G.mvn,p:G.turn,from,to,dir,jump:!!jump});if(G.mv.length>4)G.mv.shift();}
function walk(G,steps){const P=G.players[G.turn],from=P.pos,to=((from+steps)%N+N)%N;
 const passed=steps>0&&from+steps>=N;if(passed)passStart(G,P);
 P.pos=to;moveEv(G,from,to,steps>0?1:-1);arrive(G,passed);}
function passStart(G,P){P.lap++;P.cash+=SALARY;log(G,`${P.name} lewat START, +${SALARY}.`);}
// kendaraan hanya ditawarkan saat melewati START
function arrive(G,passed,mult){const c=upCost(G,G.turn);if(passed&&c!=null&&G.players[G.turn].cash>=c){G.pend=mult||0;G.phase='vehicle';return;}land(G,mult);}
// kuis daerah: 3 soal tentang kota yang mau dibeli, tiap jawaban benar memotong harga 10%
const DISC=10,ASK=3;
const buyPrice=(G,i=G.players[G.turn].pos)=>Math.round(BOARD[i].price*(100-DISC*(G.dq&&G.dq.tile===i?G.dq.right:0))/100);
function askCity(G){const q=QUIZ_CITY[BOARD[G.dq.tile].name][G.dq.order[G.dq.step]].split('|'),opts=shuffle(q.slice(1));G._.ans=opts.indexOf(q[1]);
 G.quiz={q:q[0],opts,kind:'city',step:G.dq.step};G.quizRes=null;G.phase='quiz';}
function startQuiz(G,kind){
 const hard=kind=='jail',key=hard?'hard':'easy',bank=parseQ(hard?QUIZ_HARD:QUIZ_EASY);
 if(!G._[key].length)G._[key]=shuffle([...bank.keys()]);
 const q=bank[G._[key].pop()],opts=shuffle(q.slice(1));G._.ans=opts.indexOf(q[1]);
 const reward=kind=='stage'?100:50,penalty=kind=='stage'?50:25;
 G.quiz={q:q[0],opts,kind,reward,penalty};G.quizRes=null;G.phase='quiz';}
function desc(G,i){const t=BOARD[i],o=owner(G,i);
 if(t.type=='city'){const b=Math.round(t.price/10);return `${t.fest}. Harga ${t.price}, sewa ${b} (grup lengkap ${b*2}), rumah ${b*3}/${b*7}, hotel ${b*12}.`+(o!=null?` Milik ${G.players[o].name}, sewa sekarang ${rentOf(G,i)}.`:' Belum ada pemilik.');}
 if(t.type=='air')return `${t.icon=='⚓'?'Pelabuhan':'Bandara'} di ${t.loc}. Harga 150. Sewa 25, 50, 100, 200 sesuai jumlah yang dimiliki.`+(o!=null?` Milik ${G.players[o].name}.`:'');
 if(t.type=='util')return `Harga 100. Sewa 4× dadu, atau 10× kalau punya dua.`+(o!=null?` Milik ${G.players[o].name}.`:'');
 return {start:`Lewat atau berhenti di sini dapat ${SALARY} dan bisa beli kendaraan.`,jail:'Hanya lewat. Santai saja.',showroom:'Dapat voucher diskon 50% untuk beli kendaraan saat lewat START.',free:'Istirahat. Tidak terjadi apa-apa.',stage:'Kuis hadiah dobel: benar +100, salah -50.',gojail:'Langsung ke penjara.',chance:'Ambil kartu Kesempatan.',fund:'Ambil kartu Dana Umum.',tax:`Bayar ${t.price} ke bank.`,quiz:'10 detik. Benar +50, salah atau telat -25.'}[t.type];}
function land(G,mult){
 const p=G.turn,P=G.players[p],i=P.pos,t=BOARD[i];
 pop(G,t.name,desc(G,i),t.icon||'🏙️',t.type=='city'?GROUPS[t.group][0]:null);
 if(['city','air','util'].includes(t.type)){
  const o=owner(G,i);
  if(o==null){if(!P.lap){G.pop.text='Putaran pertama belum bisa beli. Lewati START dulu. '+(t.fest||'');return after(G);}G.dq=t.type=='city'?{tile:i,step:0,right:0,order:shuffle([0,1,2])}:null;if(P.cash>=t.price*(100-(G.dq?DISC*ASK:0))/100){G.phase='buy';return;}startAuction(G,i);return;}
  if(o!==p){let r=rentOf(G,i,G.dice?G.dice[0]+G.dice[1]:7);if(mult)r*=mult;charge(G,p,r,o);log(G,`${P.name} bayar sewa ${r} ke ${G.players[o].name} (${t.name}).`);G.pop.text=`Bayar sewa ${r} ke ${G.players[o].name}. ${t.fest||''}`;}
  return after(G);}
 if(t.type=='tax'){charge(G,p,t.price);log(G,`${P.name} bayar pajak ${t.price}.`);return after(G);}
 if(t.type=='gojail'){toJail(G);return after(G);}
 if(t.type=='quiz')return startQuiz(G,'tile');
 if(t.type=='stage')return startQuiz(G,'stage');
 if(t.type=='showroom'){P.disc=true;return after(G);}
 if(t.type=='chance'||t.type=='fund')return drawCard(G,t.type);
 after(G);}
function drawCard(G,kind){
 const deck=kind=='chance'?CHANCE:FUND;if(!G._[kind].length)G._[kind]=shuffle([...deck.keys()]);
 const [text,fx,v]=deck[G._[kind].pop()],p=G.turn,P=G.players[p],title=kind=='chance'?'Kesempatan':'Dana Umum',icon=kind=='chance'?'❓':'🎁';
 log(G,`${title}: ${text}`);
 const card=()=>pop(G,title,text,icon);
 const go=idx=>{const steps=(idx-P.pos+N)%N;walk(G,steps);G.pop.text=text+' → '+G.pop.text;};
 if(fx=='goto')return go(v);
 if(fx=='city')return go(BOARD.findIndex(t=>t.name==v));
 if(fx=='nearair'){let k=P.pos;do{k=(k+1)%N;}while(BOARD[k].type!='air');const steps=(k-P.pos+N)%N,from=P.pos;const passed=from+steps>=N;if(passed)passStart(G,P);P.pos=k;moveEv(G,from,k,1);return arrive(G,passed,2);}
 if(fx=='back'){walk(G,-v);G.pop.text=text+' → '+G.pop.text;return;}
 if(fx=='jail'){toJail(G);G.pop.text=text;return after(G);}
 card();
 if(fx=='card')P.cards++;
 else if(fx=='money'){if(v>0)P.cash+=v;else charge(G,p,-v);}
 else if(fx=='each'){for(const i of alive(G)){if(i===p)continue;if(v<0)charge(G,p,-v,i);else charge(G,i,v,p);}}
 else if(fx=='repair'){let c=0;for(const k in G.props)if(G.props[k].o===p){const h=G.props[k].h;c+=h==3?60:h*20;}if(c)charge(G,p,c);}
 after(G);}
function startAuction(G,i){G.auction={tile:i,bid:0,high:null,passed:alive(G).filter(k=>!G.players[k].lap)};G.phase='auction';log(G,`🔨 Lelang ${BOARD[i].name}.`);}
function endAuction(G){const a=G.auction;
 if(a.high!=null){G.players[a.high].cash-=a.bid;G.props[a.tile]={o:a.high,h:0};log(G,`🔨 ${G.players[a.high].name} menang lelang ${BOARD[a.tile].name} (${a.bid}).`);}
 else log(G,`${BOARD[a.tile].name} tidak ada yang menawar.`);
 G.auction=null;after(G);}
function auctionCheck(G){const a=G.auction;const rest=alive(G).filter(i=>!a.passed.includes(i)&&i!==a.high);if(!rest.length)endAuction(G);}
function quizAnswer(G,choice){
 const p=G.turn,P=G.players[p],q=G.quiz,ok=choice===G._.ans,right=q.opts[G._.ans];
 G.quizRes={n:G.seq,ok,choice,correct:G._.ans};G.quiz=null;
 if(q.kind=='city'){const d=G.dq;d.step++;if(ok)d.right++;
  if(ok)pop(G,'Benar!',`Diskon jadi ${d.right*DISC}%.`,'🎉');else pop(G,choice==null?'Waktu habis':'Salah',`Jawaban: ${right}.`,'😅');
  if(d.step<ASK)askCity(G);else{log(G,`🎓 ${P.name} benar ${d.right} dari ${ASK}, diskon ${d.right*DISC}%.`);G.phase='buy';}return;}
 if(q.kind=='jail'){if(ok){P.jail=0;log(G,`🎓 ${P.name} bebas lewat kuis.`);pop(G,'Bebas!','Jawaban benar. Silakan lempar dadu.','🎉');}else pop(G,'Belum beruntung',`Jawaban benar: ${right}.`,'😅');G.phase='roll';return;}
 if(ok){P.cash+=q.reward;log(G,`🎯 ${P.name} benar, +${q.reward}.`);pop(G,'Benar!',`+${q.reward}`,'🎉');}
 else{charge(G,p,q.penalty);log(G,`🎯 ${P.name} salah, -${q.penalty}.`);pop(G,choice==null?'Waktu habis':'Salah',`-${q.penalty}. Jawaban: ${right}.`,'😅');}
 after(G);}
function upCost(G,p){const P=G.players[p];if(P.veh>=4)return null;const c=VEH[P.veh+1].cost;return P.disc?c/2:c;}
function doRoll(G){
 const P=G.players[G.turn],a=1+rint(6),b=1+rint(6),v=P.veh?VEH[P.veh].faces[rint(6)]:null;
 const x=P.lap?[]:[1+rint(6),1+rint(6)],c=x.join('+'),sum=a+b+x.reduce((s,n)=>s+n,0);G.dice=[a,b,v,...x];G.rn++;const dbl=a==b;
 if(P.jail){
  if(dbl){P.jail=0;log(G,`${P.name} dapat kembar dan bebas.`);}
  else if(P.jail>=3){P.jail=0;charge(G,G.turn,FINE);log(G,`${P.name} bayar ${FINE} dan keluar.`);}
  else{P.jail++;log(G,`${P.name} lempar ${a}+${b}${c?'+'+c:''}, masih di penjara.`);G.phase='end';return;}
  G.again=false;}
 else{if(dbl){G.doubles++;if(G.doubles>=3){toJail(G);return after(G);}G.again=true;}else G.again=false;}
 log(G,`${P.name} lempar ${a}+${b}${c?'+'+c:''}${v!=null?` (kendaraan ${v})`:''}.`);
 if(v){G.phase='bonus';return;}
 walk(G,sum);}
// satu-satunya pintu masuk aksi pemain
function act(G,seat,m){
 const P=G.players[seat];if(!P||P.out||G.phase=='over'||!m)return false;
 const mine=seat===G.turn,ph=G.phase,i=m.tile,okTile=Number.isInteger(i)&&i>=0&&i<N;
 const manage=mine&&(ph=='roll'||ph=='end'||ph=='debt');
 switch(m.type){
  case 'roll': if(!mine||ph!='roll')return false; G.seq++;doRoll(G);return true;
  case 'bonus': if(!mine||ph!='bonus')return false; G.seq++;walk(G,G.dice[0]+G.dice[1]+(m.use?G.dice[2]:0));return true;
  case 'payJail': if(!mine||ph!='roll'||!P.jail||P.cash<FINE)return false; P.cash-=FINE;P.jail=0;log(G,`${P.name} bayar ${FINE} dan bebas.`);break;
  case 'cardJail': if(!mine||ph!='roll'||!P.jail||!P.cards)return false; P.cards--;P.jail=0;log(G,`${P.name} pakai kartu bebas.`);break;
  case 'quizJail': if(!mine||ph!='roll'||!P.jail||P.jailAsked)return false; P.jailAsked=true;G.seq++;startQuiz(G,'jail');return true;
  case 'buy': {const c=buyPrice(G);if(!mine||ph!='buy'||P.cash<c)return false;const t=BOARD[P.pos];P.cash-=c;G.props[P.pos]={o:seat,h:0};log(G,`🏠 ${P.name} beli ${t.name} (${c}${c<t.price?', diskon '+G.dq.right*DISC+'%':''}).`);G.seq++;after(G);return true;}
  case 'quizCity': if(!mine||ph!='buy'||!G.dq||G.dq.step)return false; G.seq++;askCity(G);return true;
  case 'skip': if(!mine||ph!='buy')return false; G.seq++;startAuction(G,P.pos);return true;
  case 'bid': {const a=G.auction;if(ph!='auction'||a.passed.includes(seat)||a.high===seat||![10,50].includes(m.inc))return false;const nb=a.bid+m.inc;if(nb>P.cash)return false;a.bid=nb;a.high=seat;G.seq++;auctionCheck(G);return true;}
  case 'pass': {const a=G.auction;if(ph!='auction'||a.passed.includes(seat)||a.high===seat)return false;a.passed.push(seat);G.seq++;auctionCheck(G);return true;}
  case 'answer': if(!mine||ph!='quiz'||(G.quiz.kind=='city'&&m.choice!=null&&m.s!==G.quiz.step))return false; // s: ketukan dobel tidak menjawab soal berikutnya
    G.seq++;quizAnswer(G,m.choice);return true;
  case 'end': if(!mine||ph!='end')return false; G.seq++; if(G.again&&!P.jail){G.phase='roll';G.again=false;G.dice=null;}else nextTurn(G);return true;
  case 'build': if(!manage||ph=='debt'||!okTile||!canBuild(G,seat,i))return false; P.cash-=buildCost(i);G.props[i].h++;log(G,`🏗️ ${P.name} bangun di ${BOARD[i].name}.`);break;
  case 'sellB': if(!manage||!okTile||!canSellB(G,seat,i))return false; sellBuilding(G,seat,i);break;
  case 'sellP': if(!manage||!okTile||!canSellP(G,seat,i))return false; sellProp(G,seat,i);log(G,`${P.name} menjual ${BOARD[i].name}.`);break;
  case 'vehNo': if(!mine||ph!='vehicle')return false; G.seq++;land(G,G.pend);return true;
  case 'vehUp': {if(!mine||ph!='vehicle')return false;const c=upCost(G,seat);if(c==null||P.cash<c)return false;P.cash-=c;P.veh++;P.spent+=VEH[P.veh].cost;P.disc=false;log(G,`${VEH[P.veh].icon} ${P.name} sekarang pakai ${VEH[P.veh].name}.`);G.seq++;land(G,G.pend);return true;}
  case 'vehDown': if(!manage||!P.veh)return false; sellVehicle(G,seat);break;
  case 'auto': if(!mine||ph!='debt')return false; autoRaise(G,seat);break;
  case 'offer': {if(!mine||(ph!='roll'&&ph!='end')||G.offered||!okTile)return false;const o=owner(G,i),amt=Math.floor(+m.amount);
    if(!P.lap||o==null||o===seat||!canSellP(G,o,i)||!(amt>0)||amt>P.cash)return false;
    G.trade={from:seat,to:o,tile:i,amount:amt,prev:ph};G.phase='trade';G.offered=true;log(G,`🤝 ${P.name} menawar ${BOARD[i].name} ${amt}.`);break;}
  case 'accept': case 'reject': {const t=G.trade;if(ph!='trade'||seat!==t.to)return false;
    if(m.type=='accept'){G.players[t.from].cash-=t.amount;P.cash+=t.amount;G.props[t.tile]={o:t.from,h:0};log(G,`✅ ${P.name} setuju menjual ${BOARD[t.tile].name}.`);}
    else log(G,`❌ ${P.name} menolak tawaran.`);
    G.phase=t.prev;G.trade=null;break;}
  default: return false;}
 G.seq++;
 if(G.phase=='debt'&&G.players[G.turn].cash>=0){after(G);}
 return true;}
// siapa yang ditunggu dan aksi bawaan kalau waktu habis
function timeout(G){
 const s=G.turn;
 switch(G.phase){
  case 'roll': act(G,s,{type:'roll'});break;
  case 'bonus': act(G,s,{type:'bonus',use:false});break;
  case 'vehicle': act(G,s,{type:'vehNo'});break;
  case 'buy': act(G,s,{type:'skip'});break;
  case 'quiz': act(G,s,{type:'answer',choice:null});break;
  case 'auction': G.seq++;endAuction(G);break;
  case 'trade': act(G,G.trade.to,{type:'reject'});break;
  case 'debt': autoRaise(G,s);G.seq++;if(G.players[s].cash<0){bankrupt(G,s);if(!checkEnd(G))nextTurn(G);}else after(G);break;
  case 'end': act(G,s,{type:'end'});break;}}
function actors(G){if(G.phase=='over')return[];if(G.phase=='auction')return alive(G).filter(i=>!G.auction.passed.includes(i)&&i!==G.auction.high);if(G.phase=='trade')return[G.trade.to];return[G.turn];}
// BOT
function value(G,p,i){const t=BOARD[i];let v=t.price;
 if(t.type=='city'){const g=groupTiles(t.group),have=g.filter(k=>owner(G,k)===p).length;v*=have==g.length-1?1.8:have?1.3:1;}
 return v;}
function botAct(G,s){
 const P=G.players[s],ph=G.phase,a=m=>act(G,s,m);
 if(ph=='auction'){const i=G.auction.tile,max=Math.min(value(G,s,i),P.cash-60);const inc=G.auction.bid+50<=max*0.8?50:10;return G.auction.bid+inc<=max?a({type:'bid',inc}):a({type:'pass'});}
 if(ph=='trade'){const t=G.trade,q=BOARD[t.tile];const need=q.price*(q.type=='city'&&groupTiles(q.group).filter(k=>owner(G,k)===t.from).length==groupTiles(q.group).length-1?2.5:1.6);return a({type:t.amount>=need?'accept':'reject'});}
 if(ph=='buy'){if(G.dq&&!G.dq.step){G.dq.step=ASK;for(let k=0;k<ASK;k++)if(RNG()<0.55)G.dq.right++;} // bot menjawab sekaligus supaya cepat
  return a({type:P.cash-buyPrice(G)>=40?'buy':'skip'});}
 if(ph=='bonus'){const base=G.dice[0]+G.dice[1];const score=n=>{const k=(P.pos+n)%N,t=BOARD[k],o=owner(G,k);let sc=P.pos+n>=N?SALARY:0;
   if(o!=null&&o!==s)sc-=rentOf(G,k);else if(o==null&&t.price&&t.type!='tax'&&P.cash>=t.price)sc+=30;if(t.type=='tax')sc-=t.price;if(t.type=='gojail')sc-=60;return sc;};
   return a({type:'bonus',use:score(base+G.dice[2])>=score(base)});}
 if(ph=='quiz'){return a({type:'answer',s:G.quiz.step,choice:RNG()<0.55?G._.ans:(G._.ans+1+rint(3))%4});}
 if(ph=='debt')return a({type:'auto'});
 if(ph=='vehicle')return a({type:P.cash-upCost(G,s)>=80?'vehUp':'vehNo'});
 if(ph=='roll'&&P.jail){if(P.cards&&a({type:'cardJail'}))return true;if(!P.jailAsked)return a({type:'quizJail'});if(P.cash>300&&a({type:'payJail'}))return true;}
 if(ph=='roll'||ph=='end'){
  const b=Object.keys(G.props).map(Number).find(i=>canBuild(G,s,i)&&P.cash-buildCost(i)>150);if(b!=null)return a({type:'build',tile:b});
  if(!G.offered&&G.round%2==0){for(let g=0;g<12;g++){const ts=groupTiles(g),miss=ts.filter(k=>owner(G,k)!==s);
    if(miss.length==1&&owner(G,miss[0])!=null){const amt=Math.ceil(BOARD[miss[0]].price*2.5);if(P.cash-amt>150&&a({type:'offer',tile:miss[0],amount:amt}))return true;}}}}
 if(ph=='roll')return a({type:'roll'});
 if(ph=='end')return a({type:'end'});
 return false;}

let sunRef=null;
// PAPAN 3D (three.js): atas saat menunggu, samping saat berjalan
const S=100,R=11*S;
const V=k=>{const a=(120+60*k)*Math.PI/180;return[R*Math.cos(a),R*Math.sin(a)];};
const POS=BOARD.map((t,i)=>{const k=Math.floor(i/11),j=i%11,a=V(k),b=V((k+1)%6);return[a[0]+(b[0]-a[0])*j/11,a[1]+(b[1]-a[1])*j/11];});
const normal=k=>{const a=(150+60*k)*Math.PI/180;return[Math.cos(a),Math.sin(a)];};
// arah luar tiap kotak (sudut = gabungan dua sisi)
const OUT=BOARD.map((t,i)=>{const k=Math.floor(i/11);if(i%11)return normal(k);const a=(120+60*k)*Math.PI/180;return[Math.cos(a),Math.sin(a)];});
const ll=(lon,lat)=>[(lon-118)*34,-(lat+1.5)*34];
const ISLES=[
 [[95,5.8],[97.5,5.3],[100,3],[103.5,0.5],[106,-2.5],[106,-5.8],[104.5,-5.9],[101.5,-3.5],[98.5,0],[96,3.5]],
 [[105.2,-6.8],[106,-5.9],[108.5,-6.3],[111,-6.3],[114.5,-7.6],[114.4,-8.7],[110,-8.2],[106.5,-7.4]],
 [[109,1.8],[111,1.2],[113,1.5],[115,4],[117.5,4.2],[118.8,1],[117.5,-1],[116,-3.8],[114,-3.5],[110.2,-3],[109,-.5]],
 [[119,-5.6],[119.6,-3.8],[118.8,-2.8],[119.8,.7],[121,1.3],[125.2,1.8],[124.5,.4],[121,.4],[120.2,-.6],[123.4,-.9],[121.7,-2],[123,-4],[122.3,-5.3],[121,-2.8],[120.4,-3],[120.4,-5.5]],
 [[131,-.5],[134,-.8],[136,-2.2],[138,-1.6],[141,-2.6],[141,-9.1],[139,-7.2],[138,-5.4],[135,-4.4],[132.2,-2.8]],
 [[114.5,-8.2],[115.7,-8.4],[115.2,-8.85]],[[116,-8.3],[119,-8.3],[119,-9],[116,-8.9]],[[119.8,-8.4],[123,-8.2],[122.8,-8.8],[120,-8.9]],[[123.5,-10.3],[127,-8.4],[127,-9],[124,-10.4]],
 [[127.5,2.2],[128.7,1],[128,-.6],[127.6,.8]],[[128,-3],[130.8,-3.2],[130.5,-3.8],[128,-3.5]]];
let renderer,scene,camera,tileObj=[],dots={},toks=[],ownSig=[],festMesh,festSig='';
const mats={},geos={};
const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mats[k]||(mats[k]=new THREE.MeshLambertMaterial(Object.assign({color:new THREE.Color(c)},o)));};
const bg=(w,h,d)=>{const k=`b${w},${h},${d}`;return geos[k]||(geos[k]=new THREE.BoxGeometry(w,h,d));};
const cyl=(a,b,h,n=12)=>{const k=`c${a},${b},${h},${n}`;return geos[k]||(geos[k]=new THREE.CylinderGeometry(a,b,h,n));};
const sph=r=>geos['s'+r]||(geos['s'+r]=new THREE.SphereGeometry(r,12,10));
function add(p,g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o;}
const box=(p,w,h,d,c,x=0,y=0,z=0)=>add(p,bg(w,h,d),mat(c),x,y,z);
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
function flat(p,w,h,tex,y){const m=add(p,new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true}),0,y,0);m.rotation.x=-Math.PI/2;return m;}
function tileTex(i){
 const t=BOARD[i],corner=i%11==0,o=G?owner(G,i):null;
 return canvasTex(384,250,x=>{
  x.fillStyle=corner?'#ffd76a':'#fbf3df';x.fillRect(0,0,384,250);x.textAlign='center';x.textBaseline='middle';
  const line=(s,y,size,color='#2b2118')=>{x.fillStyle=color;x.font=`800 ${size}px system-ui,sans-serif`;while(x.measureText(s).width>360&&size>18){size-=2;x.font=`800 ${size}px system-ui,sans-serif`;}x.fillText(s,192,y);};
  const price=()=>line(o!=null?'sewa '+rentOf(G,i):String(t.price),206,52,o!=null?'#b00020':'#6b5433');
  if(t.type=='city'){x.fillStyle=GROUPS[t.group][0];x.fillRect(0,0,384,54);line(t.fest,29,30,'#fff');line(t.name,126,74);price();}
  else{x.font='82px system-ui';x.fillText(t.icon,192,68);
   line({chance:'Kesempatan',fund:'Dana Umum',tax:'Pajak '+t.price,quiz:'Kuis Geografi'}[t.type]||t.name,160,56);if(t.price&&t.type!='tax')price();}
  if(o!=null){x.strokeStyle=G.players[o].color;x.lineWidth=22;x.strokeRect(11,11,362,228);}
 });}
// isi kotak: landmark kota atau hiasan
function scenery(g,i){
 const t=BOARD[i],z=new THREE.Group();z.position.set(0,7,-42);g.add(z);const k=kit(z);k.g=z;
 if(t.type=='city'){z.scale.set(1.14,1.45,1.14);if(LANDMARK[t.name])LANDMARK[t.name](k);}
 else if(t.type=='air'){if(t.icon=='⚓'){k.water();k.boat(-4,3,4,48,'#c0392b');k.B(18,16,10,'#f4f1e8',-14,9,4);for(const [x,c] of [[4,'#2f9bff'],[16,'#f2c230']])k.B(11,9,10,c,x,9,4);k.C(3,3,20,'#e0453a',-14,25,4);}
  else{k.B(84,2,52,'#8d949c');k.B(56,12,20,'#e9ecef',-8,2,-12);k.C(4,5,44,'#c9ced4',30,2,-12);k.B(16,9,14,'#4aa3df',30,46,-12);const b=k.O(6,'#fff',-4,16,14,4.2,1,1);k.B(12,2,46,'#d8dee3',-6,14,14);k.B(4,14,2,'#2f9bff',-25,18,14);}}
 else if(t.type=='util'){if(t.icon=='⚡'){k.B(56,18,26,'#b8c4cc');for(const x of [-16,4]){k.C(7,10,44,'#d8dee3',x,0,-6);k.O(8,'#f4f4f4',x+3,52,-6);}k.B(4,44,4,'#666',30,0,6);k.B(20,2,2,'#666',30,40,6);}
  else{k.C(20,20,24,'#4aa3df',-6,16,0,18);k.P(22,10,'#d8dee3',-6,40,0,18);for(const x of [-18,6])for(const zz of [-10,10])k.B(3,18,3,'#777',x,0,zz);k.C(5,5,12,'#8fa8b8',28,0,8);}}
 else if(t.type=='quiz'){k.B(50,8,30,'#6d3fb0');k.B(54,42,4,'#8e5bd1',0,8,-14);for(let x=-21;x<=21;x+=7)k.O(2.4,'#ffe27a',x,48,-11);k.C(1.2,1.2,18,'#888',0,8,6);k.O(6,'#ff5a5f',0,30,6);}
 else if(i%11){k.B(84,2,52,'#8fbf6a');k.palm(-26,-6,38);k.palm(24,6,30);if(t.type=='tax'){k.B(30,22,22,'#d8d2c4');k.P(24,14,'#a9472c',0,22,0);}else{k.B(20,16,20,t.type=='chance'?'#f28c28':'#2f9bff',0,2,6);k.B(22,4,22,'#ffe27a',0,18,6);k.B(4,22,21,'#ffe27a',0,2,6);}}
 else{const c={start:'#e0453a',jail:'#56606b',showroom:'#4aa3df',free:'#4c9a62',stage:'#8e5bd1',gojail:'#2f4b7c'}[t.type];z.position.z=-30;z.scale.setScalar(1.3);
  if(t.type=='jail'){for(let x=-24;x<=24;x+=8)k.B(2.5,40,2.5,c,x);k.B(56,5,8,c,0,40);k.B(56,34,4,'#8d949c',0,0,-20);}
  else if(t.type=='start'){k.B(7,54,7,c,-34);k.B(7,54,7,c,34);k.B(76,13,8,c,0,54);for(let x=-30;x<=30;x+=12)k.B(6,7,1,'#fff',x,57,4.5);}
  else if(t.type=='free'){k.B(70,2,44,'#666');for(const [x,cc] of [[-18,'#e0453a'],[14,'#f2c230']]){k.B(18,8,30,cc,x,6);k.B(15,7,15,'#bfe6ff',x,14);for(const d of [-8,8])for(const zz of [-9,9])k.C(4,4,4,'#222',x+d,2,zz);}}
  else{k.B(64,30,24,c);k.B(70,5,30,'#fff3d0',0,30);for(let x=-20;x<=20;x+=20)k.B(12,18,1,'#bfe6ff',x,4,12.5);if(t.type=='gojail'){k.O(5,'#e0453a',-8,40,0);k.O(5,'#2f9bff',8,40,0);}}}
}
function buildBoard(){
 const cv=$('board');
 if(!renderer){
  if(!window.THREE){$('log').textContent='';alertBox('Mesin 3D belum termuat. Cek internet lalu muat ulang.');return;}
  renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 }
 if(scene)scene.traverse(o=>{if(o.material&&o.material.map){o.material.map.dispose();o.material.dispose();o.geometry.dispose();}else if(o.userData.merged)o.geometry.dispose();});
 scene=new THREE.Scene();scene.background=new THREE.Color('#8fd0e8');scene.fog=new THREE.Fog('#8fd0e8',2200,6500);
 camera=camera||new THREE.PerspectiveCamera(50,1,10,14000);
 scene.add(new THREE.HemisphereLight(0xdff2ff,0x5a4a30,.72));const sun=new THREE.DirectionalLight(0xffe6bd,.72);sun.position.set(600,700,350);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;Object.assign(sun.shadow.camera,{left:-520,right:520,top:520,bottom:-520,near:100,far:2400});scene.add(sun,sun.target);sunRef=sun;
 add(scene,cyl(4200,4200,2,48),mat('#1d7ea6'),0,-46,0);
 const hex=(r,h,c,y)=>{const m=add(scene,new THREE.CylinderGeometry(r,r,h,6),mat(c),0,y,0);m.rotation.y=Math.PI/6;return m;};
 hex(R*1.1,30,'#7a4f2a',-30);hex(R*1.085,8,'#a8743f',-11);hex(R*.9,4,'#2b9cc4',-6);
 // peta Indonesia timbul
 for(const p of ISLES){const sh=new THREE.Shape(p.map(c=>{const [x,z]=ll(...c);return new THREE.Vector2(x,-z);}));
  const m=add(scene,new THREE.ExtrudeGeometry(sh,{depth:18,bevelEnabled:false}),[mat('#6fae5c'),mat('#c9a96a')],0,-4,0);m.rotation.x=-Math.PI/2;}
 const title=flat(scene,1000,322,canvasTex(930,300,x=>{x.textAlign='center';x.lineWidth=14;x.strokeStyle='#5a3a10';x.lineJoin='round';
  for(const [s,y,f,c] of [['JURAGAN',140,150,'#ffe7a8'],['NUSANTARA',260,100,'#ffffff']]){x.font=`900 ${f}px system-ui,sans-serif`;x.strokeText(s,465,y);x.fillStyle=c;x.fillText(s,465,y);}}),2);title.position.z=-520;
 festMesh=flat(scene,1200,126,canvasTex(950,100,()=>{}),3);festMesh.position.z=440;festSig=null;
 tileObj=[];dots={};ownSig=[];
 const fixed=new THREE.Group();scene.add(fixed);
 BOARD.forEach((t,i)=>{const corner=i%11==0,[x,z]=POS[i],n=OUT[i],rot=Math.atan2(n[0],n[1]);
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;fixed.add(g);
  const w=corner?108:94;box(g,w,14,132,corner?'#d9a93c':'#cdb98c',0,0,-10);
  box(g,w-6,2,68,'#9cc474',0,6.5,-42);scenery(g,i);
  const live=new THREE.Group();live.position.copy(g.position);live.rotation.y=rot;scene.add(live);
  const top=flat(live,88,57,tileTex(i),7.6);top.position.z=27;
  const own=new THREE.Group();live.add(own);tileObj[i]={top,own};
  if(t.type=='city'){const [a,b]=ll(t.lon,t.lat);dots[i]=add(scene,cyl(8,8,12),new THREE.MeshLambertMaterial({color:'#fff'}),a,16,b);}
 });
 mergeStatic(fixed);
 toks=[];
}
function paintBoard(){
 if(!renderer)return;
 BOARD.forEach((t,i)=>{
  if(!['city','air','util'].includes(t.type))return;
  const o=owner(G,i),h=houses(G,i),sig=o+':'+h+':'+(o!=null?rentOf(G,i):'');if(ownSig[i]===sig)return;ownSig[i]=sig;
  const {top,own}=tileObj[i];top.material.map.dispose();top.material.map=tileTex(i);
  while(own.children.length)own.remove(own.children[0]);
  if(o!=null){const c=G.players[o].color;add(own,cyl(1.6,1.6,52,6),mat('#eee'),40,33,-8);box(own,22,14,2,c,28,52,-8);
   if(h==3){box(own,48,24,16,'#e0453a',-10,19,-9);box(own,52,5,20,'#fff',-10,33,-9);}
   else for(let k=0;k<h;k++){box(own,17,13,15,'#2e9e5b',-28+k*24,14,-9);add(own,cyl(0,14,12,4),mat('#1d6b3c'),-28+k*24,26.5,-9).rotation.y=Math.PI/4;}}
  if(dots[i]){dots[i].material.color.set(o!=null?G.players[o].color:'#ffffff');dots[i].scale.set(o!=null?1.7:1,o!=null?1+h:1,o!=null?1.7:1);}
 });
 const f=G.fest?`🎉 Festival: sisi ${BOARD[G.fest.side*11].name} sewa dobel`:(G.round%4==3?`📣 Ronde depan festival di sisi ${BOARD[G.festNext*11].name}`:'');
 if(f!==festSig){festSig=f;festMesh.material.map.dispose();festMesh.material.map=canvasTex(950,100,x=>{x.textAlign='center';x.font='800 44px system-ui,sans-serif';x.lineWidth=8;x.strokeStyle='#123';x.strokeText(f,475,65);x.fillStyle='#ffe7a8';x.fillText(f,475,65);});}
}
// ---------- kendaraan 3D ----------
function vehicleMesh(level,color){
 const g=new THREE.Group(),dark='#222831';
 const wheel=(x,z,r,w=4)=>{const m=add(g,cyl(r,r,w,14),mat(dark),x,r,z);m.rotation.z=Math.PI/2;};
 const rider=(y,z=0)=>{add(g,cyl(4,6,13),mat(color),0,y+6,z);add(g,sph(5),mat('#f1c27d'),0,y+18,z);};
 if(level==0){box(g,4,11,4,dark,-4,6,0);box(g,4,11,4,dark,4,6,0);add(g,cyl(6,8,17),mat(color),0,20,0);add(g,sph(7),mat('#f1c27d'),0,35,0);box(g,9,9,5,'#6b4a2a',0,21,-8);}
 else if(level==1){wheel(0,12,8,2);wheel(0,-12,8,2);box(g,3,3,24,color,0,12,0);box(g,3,10,3,color,0,15,11);box(g,14,2,2,dark,0,21,11);rider(13,-4);}
 else if(level==2){wheel(0,14,7,5);wheel(0,-14,7,5);box(g,10,9,26,color,0,13,0);box(g,8,3,14,dark,0,19,-5);box(g,16,2,2,dark,0,24,11);box(g,6,9,5,color,0,18,11);rider(18,-5);}
 else if(level==3){for(const x of [-13,13])for(const z of [-13,13])wheel(x,z,8,6);box(g,24,11,40,color,0,15,0);box(g,22,11,20,color,0,25,-6);box(g,20,8,2,'#bfe6ff',0,26,5);box(g,4,4,3,'#ffe27a',-8,17,21);box(g,4,4,3,'#ffe27a',8,17,21);add(g,cyl(7,7,5),mat(dark),0,18,-23).rotation.x=Math.PI/2;}
 else{const b=add(g,sph(15),mat(color),0,24,4);b.scale.set(1,.9,1.3);const w=add(g,sph(10),mat('#bfe6ff'),0,26,17);w.scale.set(1,.8,.8);box(g,5,5,30,color,0,26,-26);box(g,2,16,8,color,0,32,-40);
  box(g,2,2,40,dark,-11,4,2);box(g,2,2,40,dark,11,4,2);box(g,2,14,2,dark,-9,11,2);box(g,2,14,2,dark,9,11,2);add(g,cyl(2,2,8,6),mat(dark),0,40,3);
  const rotor=new THREE.Group();rotor.position.set(0,45,3);box(rotor,76,1.5,5,dark);box(rotor,5,1.5,76,dark);g.add(rotor);g.userData.rotor=rotor;}
 return g;}
function token(i){
 let t=toks[i];const P=G.players[i];
 if(!t){const g=new THREE.Group();scene.add(g);
  const ring=add(g,new THREE.RingGeometry(14,20,24),new THREE.MeshBasicMaterial({color:P.color,side:THREE.DoubleSide}),0,1,0);ring.rotation.x=-Math.PI/2;
  t=toks[i]={g,ring,veh:-1,body:null,x:POS[P.pos][0],z:POS[P.pos][1],yaw:0};}
 if(t.veh!==P.veh){if(t.body)t.g.remove(t.body);t.body=vehicleMesh(P.veh,P.color);t.g.add(t.body);t.veh=P.veh;}
 return t;}
// ---------- gerak & kamera ----------
let seenMv=0,animQ=[],anim=null,showAll=false,zoom=760,pan=[0,0],sideUntil=0,sideTile=0,lastTurn=-1,diceUntil=0;
const look={pos:null,tgt:null,up:null};
function snapCamera(){look.pos=null;pan=[0,0];zoom=760;showAll=false;lastTurn=-1;sideUntil=0;}
function frame(ts){
 requestAnimationFrame(frame);if(typeof G=='undefined'||!G||!renderer||$('game').hidden)return;
 if(!anim&&animQ.length&&Date.now()>=diceUntil){const m=animQ.shift(),path=[m.from];if(m.jump)path.push(m.to);else{let k=m.from,n=0;while(k!=m.to&&n++<BOARD.length){k=(k+m.dir+BOARD.length)%BOARD.length;path.push(k);}}
  anim={p:m.p,path,t0:ts,step:m.jump?900:Math.max(150,Math.min(320,3000/path.length))};pan=[0,0];}
 if(anim){const f=Math.max(0,(ts-anim.t0)/anim.step),k=Math.floor(f),tk=token(anim.p);
  if(k>=anim.path.length-1){const last=anim.path[anim.path.length-1];sideTile=last;sideUntil=Date.now()+900;anim=null;if(!animQ.length){showPop();render();}}
  else{const a=POS[anim.path[k]],b=POS[anim.path[k+1]],u=f-k,dx=b[0]-a[0],dz=b[1]-a[1];tk.x=a[0]+dx*u;tk.z=a[1]+dz*u;tk.yaw=Math.atan2(dx,dz);
   tk.hop=anim.path.length==2&&anim.step==900?Math.sin(u*Math.PI)*160:(G.players[anim.p].veh==0?Math.abs(Math.sin(u*Math.PI))*9:0);sideTile=u<.5?anim.path[k]:anim.path[k+1];}}
 G.players.forEach((P,i)=>{const tk=token(i);tk.g.visible=!P.out;
  const moving=(anim&&anim.p==i)||animQ.some(m=>m.p==i);
  if(!moving){const same=G.players.map((q,j)=>j).filter(j=>!G.players[j].out&&G.players[j].pos==P.pos),n=same.indexOf(i),a=n/Math.max(1,same.length)*6.283,r=same.length>1?27:0;
   const o=OUT[P.pos];tk.x+=(POS[P.pos][0]+o[0]*32+Math.cos(a)*r-tk.x)*.15;tk.z+=(POS[P.pos][1]+o[1]*32+Math.sin(a)*r-tk.z)*.15;tk.hop=0;
   const next=POS[(P.pos+1)%BOARD.length];tk.yaw=Math.atan2(next[0]-POS[P.pos][0],next[1]-POS[P.pos][1]);}
  const fly=P.veh==4?(moving?60:8):0;tk.alt=(tk.alt||0)+(fly-(tk.alt||0))*.1;
  tk.g.position.set(tk.x,7.5,tk.z);tk.body.position.y=(tk.hop||0)+tk.alt;tk.body.rotation.y=tk.yaw;
  tk.g.scale.setScalar(showAll?3:1.3);tk.ring.scale.setScalar(i==G.turn?1.15+Math.sin(ts/180)*.12:.8);
  if(tk.body.userData.rotor)tk.body.userData.rotor.rotation.y=ts/(moving?30:200);});
 // kamera
 const cv=$('board'),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==Math.floor(w*renderer.getPixelRatio())||cv.height!==Math.floor(h*renderer.getPixelRatio())){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 if(G.turn!==lastTurn&&!anim){lastTurn=G.turn;pan=[0,0];}
 const side=!showAll&&(anim||animQ.length||Date.now()<sideUntil);let pos,tgt,up,ease;
 if(side){const who=token(anim?anim.p:G.turn),n=OUT[sideTile],tx=anim?who.x:POS[sideTile][0],tz=anim?who.z:POS[sideTile][1];
  pos=new THREE.Vector3(tx+n[0]*330,215,tz+n[1]*330);tgt=new THREE.Vector3(tx-n[0]*30,40,tz-n[1]*30);up=new THREE.Vector3(0,1,0);ease=.09;}
 else if(showAll){const d=Math.max(2800,2500/(.93*camera.aspect));pos=new THREE.Vector3(0,d,d*.22);tgt=new THREE.Vector3(0,0,0);up=new THREE.Vector3(0,0,-1);ease=.08;}
 else{const i=G.players[G.turn].pos,n=OUT[i],tx=POS[i][0]-n[0]*40+pan[0],tz=POS[i][1]-n[1]*40+pan[1];
  pos=new THREE.Vector3(tx+n[0]*zoom*.62,zoom*.82,tz+n[1]*zoom*.62);tgt=new THREE.Vector3(tx,0,tz);up=new THREE.Vector3(-n[0],0,-n[1]);ease=.08;}
 scene.fog.near=showAll?9000:2200;scene.fog.far=showAll?18000:6500;
 if(!look.pos){look.pos=pos.clone();look.tgt=tgt.clone();look.up=up.clone();}
 look.pos.lerp(pos,ease);look.tgt.lerp(tgt,ease);look.up.lerp(up,ease).normalize();
 camera.position.copy(look.pos);camera.up.copy(look.up);camera.lookAt(look.tgt);if(sunRef){sunRef.target.position.set(look.tgt.x,0,look.tgt.z);sunRef.position.set(look.tgt.x+600,700,look.tgt.z+350);sunRef.castShadow=!showAll;}renderer.render(scene,camera);
}
// geser & cubit untuk zoom (tampak atas)
const touches=new Map();let pinch=0;
$('board').addEventListener('pointerdown',e=>{touches.set(e.pointerId,[e.clientX,e.clientY]);try{$('board').setPointerCapture(e.pointerId)}catch(_){}pinch=0;});
$('board').addEventListener('pointermove',e=>{const p=touches.get(e.pointerId);if(!p||!G||showAll)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];touches.set(e.pointerId,[e.clientX,e.clientY]);
 if(touches.size==1){const n=OUT[G.players[G.turn].pos],k=zoom*.95/$('board').clientHeight,right=[n[1],-n[0]];pan[0]+=-right[0]*dx*k+n[0]*-dy*k;pan[1]+=-right[1]*dx*k+n[1]*-dy*k;}
 else{const [a,b]=[...touches.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.max(380,Math.min(3000,zoom*pinch/d));pinch=d;}});
for(const ev of ['pointerup','pointercancel'])$('board').addEventListener(ev,e=>{touches.delete(e.pointerId);pinch=0;});
$('board').addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(380,Math.min(3000,zoom*(e.deltaY>0?1.1:.9)));},{passive:false});
requestAnimationFrame(frame);
// ---------- dadu ----------
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const face=(v,veh)=>veh?`<b>${v}</b>`:[0,1,2,3,4,5,6,7,8].map(k=>`<s${PIPS[v].includes(k)?' class="on"':''}></s>`).join('');
function cube(v,veh,faces){const set=veh?faces:[1,2,3,4,5,6];return `<div class="cube${veh?' vd':''}">${['f','b','r','l','t','u'].map((c,k)=>`<div class="fc ${c}">${face(k==0?v:set[k],veh)}</div>`).join('')}</div>`;}
let shaking=false,shakeTimer,diceTimer;
function diceHTML(a,b,v,faces,x=[]){return `<div class="cubes">${cube(a)}${cube(b)}${x.map(n=>cube(n)).join('')}${v!=null?cube(v,true,faces):''}</div>`;}
function startShake(){
 if(shaking)return;shaking=true;const P=G.players[view()],fc=P.veh?VEH[P.veh].faces:null,e=$('dicebox');
 e.innerHTML=diceHTML(1,6,fc?fc[5]:null,fc,P.lap?[]:[3,4])+'<button id="bStop">✋ STOP</button>';e.className='on spin';
 $('bStop').onclick=stopShake;shakeTimer=setTimeout(stopShake,6000);}
function stopShake(){if(!shaking)return;shaking=false;clearTimeout(shakeTimer);$('dicebox').className='';send({type:'roll'});}
function cancelShake(){if(!shaking)return;shaking=false;clearTimeout(shakeTimer);$('dicebox').className='';}
function landDice(){
 cancelShake();const [a,b,v,...x]=G.dice,P=G.players[G.turn],fc=P.veh?VEH[P.veh].faces:null,e=$('dicebox');
 e.innerHTML=diceHTML(a,b,v,fc,x)+`<p>${[a,b,...x].join(' + ')}${v!=null?` · kendaraan ${v}`:''}</p>`;e.className='';void e.offsetWidth;e.className='on land';
 diceUntil=Date.now()+1500;clearTimeout(diceTimer);diceTimer=setTimeout(()=>{e.className='';render();},1500);}

// Landmark khas tiap kota, dibuat dari bentuk sederhana. y=0 = permukaan kotak.
function kit(g){
 const B=(w,h,d,c,x=0,y=0,z=0)=>box(g,w,h,d,c,x,y+h/2,z);
 const C=(rt,rb,h,c,x=0,y=0,z=0,n=12)=>add(g,cyl(rt,rb,h,n),mat(c),x,y+h/2,z);
 const P=(r,h,c,x=0,y=0,z=0,n=4)=>{const m=C(0,r,h,c,x,y,z,n);if(n==4)m.rotation.y=Math.PI/4;return m;};
 const O=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=add(g,sph(r),mat(c),x,y,z);m.scale.set(sx,sy,sz);return m;};
 const palm=(x,z,h=30)=>{C(1.6,2.4,h,'#8a6238',x,0,z,6);for(let k=0;k<5;k++){const a=k*1.256,l=O(7,'#2f9a4a',x+Math.cos(a)*7,h,z+Math.sin(a)*7,1.5,.22,.55);l.rotation.y=-a;l.rotation.z=-.25;}};
 const roof=(w,h,d,c,x,y,z)=>{const m=C(0,.707,1,c,x,y,z,4);m.rotation.y=Math.PI/4;m.scale.set(w,h,d);m.position.y=y+h/2;return m;};
 const boat=(x,y,z,len,c)=>{B(len,6,12,c,x,y,z);for(const s of [-1,1]){const m=P(6,12,c,x+s*(len/2+5),y+3,z);m.rotation.set(0,0,-s*Math.PI/2);m.position.y=y+3;}};
 const water=()=>B(84,2,52,'#3fa9d8');
 const mountain=(x,z,r,h,c,snow)=>{C(0,r,h,c,x,0,z,7);if(snow)C(0,r*.38,h*.38,snow,x,h*.625,z,7);};
 return {B,C,P,O,palm,roof,boat,water,mountain};}
const LANDMARK={
 'Banda Aceh':k=>{k.B(56,20,30,'#f4f1e8');for(const x of [-18,0,18]){k.O(x?8:12,'#20242b',x,22+(x?0:2),0,1,1.1,1);k.P(2,8,'#d9b23c',x,x?30:36,0,8);}for(const x of [-34,34]){k.C(3,4,48,'#f4f1e8',x);k.O(5,'#20242b',x,50,0);}},
 'Medan':k=>{k.B(68,20,28,'#f2c53d');k.B(70,4,30,'#3c8f5a',0,20);for(let x=-28;x<=28;x+=11)k.B(5,13,2,'#7a4a1c',x,1,15);k.B(22,12,20,'#f2c53d',0,24);k.O(10,'#2b2f36',0,40,0,1,1.2,1);for(const x of [-28,28])k.roof(18,12,26,'#2e6b45',x,24,0);},
 'Padang':k=>{for(const x of [-22,22])k.B(3,8,3,'#4a2a18',x,0,12);k.B(58,18,24,'#7a3b22',0,6);k.B(58,3,26,'#e8c25a',0,14);k.roof(44,14,28,'#23252b',0,24,0);for(const s of [-1,1]){const a=k.P(8,30,'#23252b',s*25,24,0);a.rotation.z=-s*.75;const b=k.P(5,22,'#23252b',s*12,30,0);b.rotation.z=-s*.4;}},
 'Pekanbaru':k=>{k.water();k.boat(0,5,4,56,'#8a4b23');for(let x=-20;x<=20;x+=10){k.C(2,3,8,x%20?'#e0453a':'#f2c230',x,11,4,6);k.O(2.8,'#e0ac7c',x,22,4);}k.C(1,1,26,'#6b4a2a',28,8,4,5);k.B(10,8,1,'#f2c230',33,26,4);k.palm(-32,-18);},
 'Batam':k=>{k.water();k.B(84,4,12,'#c9ced4',0,16);for(const x of [-18,18]){k.B(5,54,6,'#e9ecef',x,0);for(let i=1;i<=3;i++)for(const s of [-1,1]){const m=k.B(1,Math.hypot(i*9,36-i*3),1,'#aab3bb',x+s*i*4.5,18);m.rotation.z=s*Math.atan2(i*9,36-i*3);m.position.y=18+(36-i*3)/2;}}},
 'Jambi':k=>{for(const [w,y] of [[56,0],[42,10],[28,20]])k.B(w,10,w*.6,'#a9472c',0,y);k.B(16,14,14,'#b9573a',0,30);k.P(11,10,'#8a3520',0,44);k.B(12,30,2,'#7a2e1c',0,0,18);k.palm(-34,10);k.palm(34,-10,36);},
 'Bengkulu':k=>{k.B(70,14,36,'#b9ad95');k.B(56,6,24,'#6f9a52',0,14);for(const x of [-35,35])for(const z of [-18,18]){k.C(9,11,19,'#a89b82',x,0,z,6);}k.B(14,18,4,'#8a7d66',0,0,19);k.B(8,12,1,'#3a2e22',0,0,21.5);k.C(.8,.8,28,'#666',0,20,0,5);k.B(12,4,1,'#e0453a',6,44);k.B(12,4,1,'#fff',6,40);},
 'Palembang':k=>{k.water();for(const x of [-24,24]){for(const z of [-7,7])k.B(5,52,4,'#d6362b',x,0,z);for(const y of [30,48])k.B(5,3,16,'#d6362b',x,y);}k.B(86,5,18,'#8c2a22',0,16);for(const s of [-1,1]){const m=k.B(28,2,2,'#d6362b',s*34,0);m.rotation.z=-s*1.0;m.position.y=34;}k.B(44,2,2,'#d6362b',0,44);},
 'Pangkalpinang':k=>{k.B(84,3,52,'#f0dca0');for(const [x,z,r] of [[-24,6,14],[-8,12,9],[-30,-10,10],[26,14,8]])k.O(r,'#9a948a',x,r*.55,z,1,.75,1);for(let i=0;i<5;i++)k.C(7-i*.6,7.6-i*.6,10,i%2?'#e0453a':'#fff',16,3+i*10,-10);k.O(4.5,'#ffe27a',16,57,-10);k.P(6,6,'#333',16,60,-10,8);},
 'Bandar Lampung':k=>{for(const x of [-24,24])k.B(10,28,12,'#8a2f22',x);k.B(62,7,12,'#c23a2a',0,28);for(let i=-4;i<=4;i++)k.P(3.6,20-Math.abs(i)*1.2+Math.abs(i)*Math.abs(i)*.7,'#f2c230',i*7.6,35,0,4);},
 'Pontianak':k=>{for(const x of [-14,14])for(const z of [-10,10])k.C(2.6,2.6,34,'#7a5a36',x,0,z,8);k.B(36,4,28,'#7a5a36',0,34);for(const r of [0,1,2]){const t=add(k.g,new THREE.TorusGeometry(13,1.3,6,24),mat('#d9b23c'),0,54,0);t.rotation.y=r*1.047;}k.C(1,1,34,'#d9b23c',0,37,0,6);k.O(4,'#d9b23c',0,73,0);k.palm(-34,8);k.palm(34,8);},
 'Palangka Raya':k=>{for(let x=-32;x<=32;x+=16)for(const z of [-10,10])k.B(3,16,3,'#5a3a20',x,0,z);k.B(76,16,26,'#9a6b3a',0,16);k.roof(100,20,40,'#6b3f22',0,32,0);for(let x=-28;x<=28;x+=14)k.B(5,9,1,'#3a2412',x,17,13.5);const s=k.B(8,26,2,'#8a5a2e',0,0,18);s.rotation.x=-.6;s.position.y=9;},
 'Banjarmasin':k=>{k.water();for(const [x,z,c] of [[-22,10,'#8a5a2e'],[14,-4,'#6b3f22'],[24,18,'#9a6b3a']]){k.boat(x,3,z,24,c);for(let i=0;i<5;i++)k.O(3,['#f28c28','#e0453a','#7cc043','#f2c230'][i%4],x-8+i*4,11,z+(i%2?3:-3));k.C(2.5,3.5,9,'#4aa3df',x+9,9,z,6);k.P(6,4,'#e8c25a',x+9,21,z,10);}},
 'Samarinda':k=>{k.B(50,18,30,'#efe6d0');k.O(15,'#c98a2c',0,24,0,1,1,1);k.P(2,12,'#c98a2c',0,38,0,8);for(const x of [-34,34])for(const z of [-14,14]){k.C(2.4,3.2,54,'#efe6d0',x,0,z,8);k.P(4,9,'#c98a2c',x,54,z,8);}for(const x of [-18,18])k.O(7,'#c98a2c',x,20,12);},
 'Tarakan':k=>{k.water();for(const [x,z] of [[-28,-6],[-14,12],[26,-10],[32,14]]){k.C(1.5,2.5,16,'#6b4a2a',x,0,z,5);k.O(11,'#2e7d46',x,22,z,1,.8,1);}k.C(3,4,30,'#8a6238',4,0,4,6);k.O(8,'#c96f2c',4,36,4,1,1.2,.9);k.O(6,'#c96f2c',4,50,4);k.O(3.4,'#e59a7a',4,48,10,1,1.5,1);const t=k.C(1.5,1.5,22,'#d9c9a6',12,16,2,5);t.rotation.z=.2;},
 'Manado':k=>{k.water();k.B(84,4,10,'#e9ecef',0,14,-8);const a=add(k.g,new THREE.TorusGeometry(26,2.4,8,24,Math.PI),mat('#f2c230'),0,16,-8);a.scale.y=1.25;for(let x=-18;x<=18;x+=9)k.B(1,26-Math.abs(x)*.5,1,'#999',x,18,-8);for(let i=0;i<14;i++){const x=-34+i*5.2,z=14+(i%3)*5;k.C(.6,.6,8,'#2e7d46',x,2,z,4);k.O(3,['#e0453a','#f2c230','#d9579b','#fff'][i%4],x,12,z);}},
 'Gorontalo':k=>{k.B(84,4,52,'#7fb069');for(const [x,z] of [[-20,4],[20,-6],[4,16]]){k.C(12,13,22,'#b7ab93',x,4,z,14);k.C(13,13,4,'#8d826c',x,26,z,14);k.B(5,9,1,'#3a2e22',x,4,z+12.6);}k.palm(-36,-16);k.palm(36,14);},
 'Palu':k=>{k.B(84,4,52,'#8fbf6a');for(const [x,z,s] of [[-18,0,1.2],[16,8,.8],[28,-14,.65]]){k.C(9*s,12*s,34*s,'#8b8b86',x,4,z,9);k.O(9*s,'#8b8b86',x,4+34*s,z);for(const d of [-1,1])k.O(2*s,'#3d3d3a',x+d*3.4*s,4+33*s,z+8.6*s);k.B(2*s,9*s,2,'#55554f',x,4+21*s,z+9.6*s);}},
 'Mamuju':k=>{k.water();k.boat(0,3,2,38,'#f4f1e8');k.C(1,1,58,'#6b4a2a',2,8,2,6);const s=k.P(26,50,'#fff',-10,14,2,3);s.scale.set(1,1,.06);const f=k.P(13,34,'#e0453a',16,14,2,3);f.scale.set(1,1,.06);for(const z of [-16,20]){k.B(48,2,2,'#e0453a',0,6,z);}k.B(2,2,38,'#6b4a2a',-6,9,2);},
 'Kendari':k=>{k.water();k.B(46,6,28,'#f4f1e8',0,3,-8);k.B(32,18,22,'#f4f1e8',0,9,-8);k.O(14,'#2f9b8f',0,30,-8);for(const x of [-28,28]){k.C(2.4,3,48,'#f4f1e8',x,0,-8,8);k.P(4,8,'#2f9b8f',x,48,-8,8);}for(const [x,c] of [[-24,'#f28c28'],[0,'#d9579b'],[22,'#f2c230']]){k.P(4,11,c,x,2,18,6);k.P(3,8,c,x+6,2,21,6);}},
 'Makassar':k=>{k.water();k.boat(0,3,2,50,'#7a4a24');k.B(20,9,10,'#f4f1e8',-16,9,2);for(const [x,h] of [[-4,58],[16,50]]){k.C(1,1,h,'#5a3a20',x,9,2,6);const a=k.B(18,h*.45,1,'#fff',x,9+h*.45,2);a.rotation.y=.35;const b=k.B(13,h*.28,1,'#fff',x,9+h*.12,2);b.rotation.y=.35;}for(const x of [28,37]){const j=k.P(8,30,'#fff',x,14,2,3);j.scale.set(1,1,.06);}},
 'Ambon':k=>{k.B(84,4,52,'#8fbf6a');k.B(40,8,18,'#d8d2c4',0,4);const d=k.C(27,27,7,'#c98a2c',0,0,0,28);d.rotation.x=Math.PI/2;d.position.set(0,39,0);const r=add(k.g,new THREE.TorusGeometry(25,2.5,8,28),mat('#8a5a1c'),0,39,4);k.O(8,'#f2d06b',0,39,4,1,1,.5);for(let i=0;i<10;i++){const a=i*.628;k.O(3,['#e0453a','#2f9bff','#22c55e','#fff','#a855f7'][i%5],Math.cos(a)*18,39+Math.sin(a)*18,4.5,1,1,.4);}k.palm(-35,8);},
 'Ternate':k=>{k.water();k.mountain(4,-6,36,56,'#4f7d46','#8b6a55');for(const [y,r,x] of [[62,6,4],[70,8,9],[80,9,13]])k.O(r,'#e8e8e8',x,y,-6);for(const x of [-32,32]){k.C(1.5,2,10,'#7a5230',x,2,14,5);k.O(9,'#2e7d46',x,18,14,1,1.3,1);for(let i=0;i<4;i++)k.O(1.8,'#c0392b',x-5+i*3.4,16+(i%2)*6,22);}},
 'Manokwari':k=>{k.B(84,4,52,'#5d9a4e');k.mountain(-22,-8,26,42,'#2f6e45');k.mountain(10,-14,30,56,'#3a7d4f');k.mountain(30,6,20,32,'#4a8f55');k.O(5,'#111',-4,16,20,1.3,1,1);k.O(3,'#1f7a5a',2,21,20);for(const s of [-1,1]){const w=k.O(6,'#f2c230',-10,17,20+s*4,1.6,.2,.5);w.rotation.z=.4;}k.C(1,1.5,12,'#7a5230',-4,4,20,5);},
 'Sorong':k=>{k.water();for(const [x,z,r,h] of [[-26,-4,14,34],[-6,-14,10,24],[14,4,16,42],[32,-10,9,22],[-8,16,7,12]]){k.C(r*.75,r,h,'#8f9a8a',x,0,z,9);k.O(r*.85,'#2f8f4f',x,h,z,1,.6,1);}k.boat(2,3,22,16,'#f4f1e8');},
 'Jayapura':k=>{k.water();k.B(86,4,14,'#d8dee3',0,14);for(const x of [-18,18]){const a=add(k.g,new THREE.TorusGeometry(19,2.4,8,20,Math.PI),mat('#d6362b'),x,17,7);a.scale.y=1.4;for(let i=-10;i<=10;i+=10)k.B(1,24-Math.abs(i)*.6,1,'#999',x+i,18,7);}k.mountain(-28,-18,18,28,'#4f8a4a');k.mountain(28,-18,22,34,'#3f7a45');},
 'Merauke':k=>{k.B(84,4,52,'#c9a96a');for(const [x,z,s] of [[-6,-6,1],[-28,10,.55],[24,6,.7]]){k.C(3*s,17*s,58*s,'#b5673a',x,4,z,7);for(const [dx,dy,h] of [[-10,0,34],[10,0,28],[0,0,22]])k.C(1,7*s,h*s,'#a35a30',x+dx*s,4+dy,z+5*s,6);}k.palm(34,-14,34);},
 'Timika':k=>{k.B(84,4,52,'#5d8a5a');k.mountain(-8,-8,34,66,'#6e7780','#f4f8fb');k.mountain(22,-2,26,48,'#5d666f','#f4f8fb');k.mountain(-30,10,16,26,'#4f7d46');},
 'Wamena':k=>{k.B(84,4,52,'#8fbf6a');for(const [x,z,r] of [[-24,6,15],[8,-8,19],[30,14,11]]){k.C(r,r,r,'#9a6b3a',x,4,z,14);k.C(r*.55,r*1.2,r*.7,'#c2a35a',x,4+r,z,14);k.O(r*.56,'#c2a35a',x,4+r*1.7,z,1,.7,1);k.B(6,9,2,'#2b1a0e',x,4,z+r);}},
 'Denpasar':k=>{for(const s of [-1,1]){let y=0;for(const [w,h] of [[18,20],[14,14],[10,12],[6,10]]){k.B(w,h,14,'#b5553a',s*(6+w/2),y,8);k.B(w+3,3,16,'#8d826c',s*(6+w/2),y+h-2,8);y+=h;}}k.C(4,4,30,'#8a5a2e',-30,0,-14,8);for(let i=0;i<4;i++)k.roof(30-i*5,8,30-i*5,'#2b2b2b',-30,30+i*10,-14);k.palm(34,-12,36);},
 'Mataram':k=>{k.B(84,4,52,'#e8d5a0');for(const x of [-22,20]){for(const dx of [-9,9])k.B(3,18,3,'#6b4a2a',x+dx,4,0);k.B(24,4,20,'#8a5a2e',x,20);k.B(20,10,16,'#b98a4e',x,24);k.roof(34,12,28,'#8d7a45',x,34,0);k.O(12,'#8d7a45',x,44,0,1,1,.8);}k.palm(0,-18,38);},
 'Labuan Bajo':k=>{k.B(84,4,52,'#e9d294');const body=k.O(11,'#5f6b4a',-2,16,6,2,.9,1);k.O(7,'#5f6b4a',24,22,6,1.4,.85,.9);k.B(9,2,2,'#e0453a',37,19,6);const t=k.P(8,38,'#5f6b4a',-36,8,6,6);t.rotation.z=Math.PI/2;t.position.y=14;for(const x of [-16,12])for(const z of [-4,16])k.C(2.5,3.5,11,'#4d5740',x,4,z,6);for(const z of [2.5,9.5])k.O(1.4,'#111',29,26,z);k.mountain(-20,-20,20,30,'#b9a35a');k.mountain(24,-22,16,24,'#a8934e');},
 'Serang':k=>{k.B(84,4,52,'#8fbf6a');k.C(10,14,48,'#f4f1e8',18,4,0,8);k.C(13,13,3,'#c9bfa8',18,36,0,8);k.C(7,9,12,'#f4f1e8',18,52,0,8);k.P(9,10,'#8a3520',18,64,0,8);k.B(36,14,26,'#f4f1e8',-18,4);for(let i=0;i<4;i++)k.roof(46-i*9,8,36-i*7,'#8a3520',-18,18+i*7,0);},
 'Semarang':k=>{k.B(72,28,24,'#f1ead8');for(let y of [3,17])for(let x=-30;x<=30;x+=10){k.B(5,9,1,'#6b4a2a',x,y,12.5);k.O(2.5,'#6b4a2a',x,y+9,12.4,1,1,.2);}k.B(76,3,28,'#c96f4a',0,28);for(const x of [-12,12]){k.B(12,20,14,'#f1ead8',x,28,4);k.roof(17,16,19,'#a9472c',x,48,4);}k.roof(40,14,30,'#c96f4a',-26,31,0);k.roof(40,14,30,'#c96f4a',26,31,0);},
 'Yogyakarta':k=>{k.B(84,3,52,'#c9c2b4');k.B(26,8,26,'#f4f1e8',0,3);k.B(18,12,18,'#f4f1e8',0,11);k.B(20,3,20,'#d9b23c',0,23);k.C(5,7,32,'#f4f1e8',0,26,0,8);for(let y=30;y<56;y+=7)k.C(7,7,1.5,'#d9b23c',0,y,0,8);k.P(8,10,'#d9b23c',0,58,0,8);k.O(3,'#d9b23c',0,70,0);for(const x of [-32,32]){k.C(1,1,18,'#555',x,3,10,5);k.O(3,'#ffe27a',x,23,10);}},
 'Bandung':k=>{k.B(80,18,24,'#f4f1e8');for(let x=-34;x<=34;x+=9)k.B(4,11,1,'#5a6a7a',x,3,12.5);for(const x of [-26,26])k.roof(34,12,32,'#a9472c',x,18,0);k.B(22,14,22,'#f4f1e8',0,18);for(let i=0;i<3;i++)k.roof(32-i*7,9,32-i*7,'#a9472c',0,32+i*8,0);k.C(.8,.8,16,'#666',0,56,0,5);for(let i=0;i<6;i++)k.O(2.6-i*.15,'#d9b23c',0,62+i*3.6,0);},
 'Surabaya':k=>{k.water();k.C(26,30,7,'#c9ced4',0,0,0,18);const s=k.O(9,'#8fa8c0',-9,34,0,.9,2.4,.8);s.rotation.z=.45;const f=k.P(6,14,'#8fa8c0',-22,34,0,3);f.rotation.z=1.2;for(const d of [-1,1]){const t=k.P(5,13,'#8fa8c0',-22+d*5,4,0,3);t.rotation.z=d*.5;}const c=k.O(8,'#4f7d46',12,32,0,.9,2.5,.8);c.rotation.z=-.45;const h=k.B(16,6,8,'#4f7d46',7,54);h.rotation.z=-.1;for(let i=0;i<4;i++)k.P(2,5,'#3a5f35',17-i*3,44-i*8,6,4);},
 'Jakarta':k=>{k.B(84,3,52,'#7fb069');k.B(46,6,40,'#d8d2c4',0,3);k.B(30,8,28,'#e9e4d6',0,9);const o=k.C(5,10,72,'#f4f1e8',0,17,0,4);o.rotation.y=Math.PI/4;k.B(16,4,16,'#d8d2c4',0,89);k.P(6,16,'#f2a01f',0,93,0,7);k.O(4,'#ffd23a',0,100,0);for(const [x,h] of [[-34,46],[34,58]]){k.B(12,h,12,'#8fb4d6',x,3,-12);}},
};
// gabungkan semua mesh diam per warna supaya ringan
function mergeStatic(root){
 root.updateMatrixWorld(true);const by=new Map(),old=[];
 root.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)&&!o.material.map){old.push(o);let a=by.get(o.material);if(!a)by.set(o.material,a=[]);a.push(o);}});
 for(const [m,list] of by){const pos=[],nor=[];
  for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
   for(const v of g.attributes.position.array)pos.push(v);for(const v of g.attributes.normal.array)nor.push(v);g.dispose();}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  const mesh=new THREE.Mesh(g,m);mesh.userData.merged=true;mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);}
 for(const o of old)o.parent.remove(o);}

// TAMPILAN + ROOM (host jadi server)
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const CID=store.get('jr_cid')||Math.random().toString(36).slice(2,10);store.set('jr_cid',CID);
let mode=null,G=null,seats=[],me=0,code='',peer=null,conns=new Map(),hostConn=null,deadline=0,sheet=null,offerSel=null;
const isHost=()=>mode!='client';
let seenRn=0;
const alertBox=t=>{$('actions').innerHTML='<p>'+t+'</p>';};
let popTimer,popPending=null,seenPop=0;
function showPop(){const p=popPending;if(!p)return;popPending=null;const e=$('pop');
 e.innerHTML=`<div class="card" style="--c:${p.color||'#b7791f'}"><div class="ic">${p.icon||''}</div><div><b>${esc(p.title)}</b><small>${esc(G.players[p.p].name)}</small><p>${esc(p.text)}</p></div></div>`;
 e.classList.add('on');clearTimeout(popTimer);popTimer=setTimeout(()=>e.classList.remove('on'),5000);}
// ---------- panel ----------
const humans=()=>G.players.map((p,i)=>i).filter(i=>!G.players[i].bot);
function view(){ // kursi yang dikendalikan HP ini
 if(mode=='local'){const a=actors(G).find(i=>!G.players[i].bot);return a!=null?a:(G.players[G.turn].bot?humans()[0]:G.turn);}return me;}
const btn=(label,m,cls='',dis=false)=>`<button class="${cls}" ${dis?'disabled':''} data-m='${JSON.stringify(m)}'>${label}</button>`;
function render(){
 if(!G)return;paintBoard();
 const v=view(),P=v>=0?G.players[v]:null,T=G.players[G.turn],busy=!!anim||animQ.length>0||diceUntil>Date.now();
 $('players').innerHTML=G.players.map((p,i)=>`<div class="pl${i==G.turn?' cur':''}${p.out?' out':''}" style="--c:${p.color}"><b>${VEH[p.veh].icon} ${esc(p.name)}${p.jail?' 🚔':''}</b><span>💵 ${p.cash}</span><small>total ${worth(G,i)}</small></div>`).join('');
 const cur=document.querySelector('.pl.cur');if(cur)$('players').scrollLeft=cur.offsetLeft-60;
 const d=G.dice;$('dice').innerHTML=d?`<i>${d[0]}</i><i>${d[1]}</i>${d.slice(3).map(n=>`<i>${n}</i>`).join('')}${d[2]!=null?`<i class="vd">+${d[2]}</i>`:''}`:'';
 $('log').textContent=G.log[G.log.length-1]||'';
 let h='',title='';const mine=P&&!P.out&&actors(G).includes(v)&&!busy;
 if(G.phase=='over'){title=`🏆 ${esc(G.players[G.winner].name)} menang!`;h=G.players.map((p,i)=>i).sort((a,b)=>worth(G,b)-worth(G,a)).map((i,k)=>`<p>${k+1}. ${esc(G.players[i].name)}: ${worth(G,i)}</p>`).join('')+btn('Kembali ke menu',{type:'menu'},'go');}
 else if(G.phase=='auction'){const a=G.auction,t=BOARD[a.tile];title=`🔨 Lelang ${t.name} (harga ${t.price})`;
  h=`<p>${a.high!=null?`Tawaran tertinggi ${a.bid} oleh ${esc(G.players[a.high].name)}`:'Belum ada tawaran'}</p>`+(mine?btn('+10',{type:'bid',inc:10},'go',P.cash<a.bid+10)+btn('+50',{type:'bid',inc:50},'go',P.cash<a.bid+50)+btn('Mundur',{type:'pass'}):'<p class="w">Menunggu penawar lain…</p>');}
 else if(G.phase=='quiz'){const q=G.quiz;title=(q.kind=='city'?`🎓 Kuis ${BOARD[G.dq.tile].name} (${q.step+1}/${ASK}) · diskon ${G.dq.right*DISC}%`:q.kind=='jail'?'🎓 Kuis penjara':q.kind=='stage'?'🎤 Panggung Kuis (dobel)':'🎯 Kuis Geografi');
  h=busy?'<p class="w">Siap-siap…</p>':`<p class="q">${esc(q.q)}</p><div class="opts">${q.opts.map((o,i)=>btn(esc(o),{type:'answer',choice:i,s:q.step},'',!mine)).join('')}</div>`+(mine?'':`<p class="w">${esc(T.name)} sedang menjawab</p>`);}
 else if(G.phase=='trade'){const t=G.trade;title='🤝 Tawaran beli';h=`<p>${esc(G.players[t.from].name)} mau beli <b>${BOARD[t.tile].name}</b> dari ${esc(G.players[t.to].name)} seharga ${t.amount}.</p>`+(mine?btn('Jual',{type:'accept'},'go')+btn('Tolak',{type:'reject'}):'<p class="w">Menunggu jawaban…</p>');}
 else{title=v===G.turn&&!(mode=='local'&&T.bot)?`Giliran ${mode=='local'?esc(T.name):'kamu'}`:`Giliran ${esc(T.name)}`;
  if(!mine)h=`<p class="w">${busy?'Bergerak…':'Sambil menunggu, pantau papan.'}</p>`;
  else if(G.phase=='roll'){h=btn('🎲 Kocok dadu',{type:'shake'},'go big');if(P.jail)h+=btn('Bayar 50',{type:'payJail'},'',P.cash<50)+(P.cards?btn('Pakai kartu',{type:'cardJail'}):'')+(P.jailAsked?'':btn('Kuis sulit',{type:'quizJail'}));}
  else if(G.phase=='bonus'){const a=d[0]+d[1];h=`<p>${VEH[P.veh].icon} Dadu kendaraan: ${d[2]}. Mau dipakai?</p>`+[[false,a],[true,a+d[2]]].filter((x,i)=>i==0||d[2]>0).map(([u,n])=>{const k=(P.pos+n)%BOARD.length,t=BOARD[k],o=owner(G,k);return btn(`Maju ${n}<small>${t.name}${o!=null&&o!=v?' · sewa '+rentOf(G,k):o==null&&t.price&&t.type!='tax'?' · harga '+t.price:''}</small>`,{type:'bonus',use:u},'go');}).join('');}
  else if(G.phase=='vehicle'){const n=VEH[P.veh+1],c=upCost(G,v);h=`<p>Kamu lewat START. Mau ${P.veh?'upgrade ke':'beli'} ${n.icon} ${n.name}?</p><p class="w">Dadu bonus: ${n.faces.join(' ')}</p>`+btn(`Beli (${c})`,{type:'vehUp'},'go big')+btn('Nanti saja',{type:'vehNo'});}
  else if(G.phase=='buy'){const t=BOARD[P.pos];const c=buyPrice(G),q=G.dq;
   h=(q&&q.step?`<p>Benar ${q.right} dari ${ASK}. ${q.right?`Diskon ${q.right*DISC}%, harga ${t.price} jadi <b>${c}</b>.`:'Belum dapat diskon.'}</p>`:'')+(q&&!q.step?`<p>${P.cash<c?`Uangmu belum cukup. `:''}Jawab ${ASK} soal tentang ${t.name}, tiap benar diskon ${DISC}%.</p>`:'')
   +btn(`Beli ${t.name} (${c})`,{type:'buy'},'go big',P.cash<c)+(q&&!q.step?btn(`🎓 Kuis daerah (diskon s.d. ${DISC*ASK}%)`,{type:'quizCity'},'go'):'')+btn('Tidak, lelang',{type:'skip'});}
  else if(G.phase=='debt'){h=`<p>Uangmu kurang ${-P.cash}. Jual aset dulu.</p>`+btn('Jual otomatis',{type:'auto'},'go');}
  else if(G.phase=='end')h=btn(G.again&&!P.jail?'🎲 Kembar! Lempar lagi':'Selesai giliran ➜',{type:'end'},'go big');}
 $('title').innerHTML=title;$('actions').innerHTML=h;
 $('bAsset').style.display=P&&!P.out&&G.phase!='over'?'':'none';
 renderSheet();
}
function renderSheet(){
 const e=$('sheet');if(!sheet||!G){e.classList.remove('on');return;}e.classList.add('on');
 const v=view(),P=G.players[v],manage=v===G.turn&&['roll','end','debt'].includes(G.phase);
 let h=`<header><b>Aset ${esc(P.name)}</b><button data-m='{"type":"close"}'>Tutup</button></header><p>Uang ${P.cash} · total ${worth(G,v)}</p>`;
  h+=`<h4>Kendaraan: ${VEH[P.veh].icon} ${VEH[P.veh].name}</h4><p class="w">${P.veh?'Dadu bonus: '+VEH[P.veh].faces.join(' '):'Belum punya dadu bonus.'}</p>`;
 h+=`<p class="w">Beli atau upgrade hanya saat lewat START.${P.disc?' Kamu punya voucher diskon 50%.':''}</p>`;
 if(P.veh)h+=btn(`Jual, turun level (+${VEH[P.veh].cost/2})`,{type:'vehDown'},'',!manage);
 const mine=Object.keys(G.props).map(Number).filter(i=>owner(G,i)===v);
 h+=`<h4>Properti (${mine.length})</h4>`+(mine.length?'':'<p class="w">Belum punya.</p>');
 for(const i of mine){const t=BOARD[i],ct=t.type=='city';
  h+=`<div class="row"><span><em style="background:${ct?GROUPS[t.group][0]:'#888'}"></em>${t.name}<small>${ct?`${groupTiles(t.group).filter(k=>owner(G,k)===v).length}/${groupTiles(t.group).length} grup · ${houses(G,i)==3?'hotel':houses(G,i)+' rumah'} · `:''}sewa ${rentOf(G,i)}</small></span>`+
  (ct&&canBuild(G,v,i)&&manage&&G.phase!='debt'?btn('🏠 '+buildCost(i),{type:'build',tile:i},'go'):'')+
  (manage&&canSellB(G,v,i)?btn('Jual rumah',{type:'sellB',tile:i}):manage&&canSellP(G,v,i)?btn('Jual '+t.price/2,{type:'sellP',tile:i}):'')+'</div>';}
 if(v===G.turn&&(G.phase=='roll'||G.phase=='end')&&!G.offered){
  const others=Object.keys(G.props).map(Number).filter(i=>owner(G,i)!==v&&canSellP(G,owner(G,i),i));
  if(others.length){h+='<h4>Tawar properti lawan (1x per giliran)</h4>';
   for(const i of others){const t=BOARD[i];h+=`<div class="row"><span><em style="background:${t.type=='city'?GROUPS[t.group][0]:'#888'}"></em>${t.name}<small>${esc(G.players[owner(G,i)].name)} · harga ${t.price}</small></span>`+[1.5,2,3].map(x=>btn(Math.round(t.price*x),{type:'offer',tile:i,amount:Math.round(t.price*x)},'',P.cash<t.price*x)).join('')+'</div>';}}}
 const top=e.scrollTop;e.innerHTML=h;e.scrollTop=top;
}
// ---------- kirim aksi ----------
function send(m){
 if(m.type=='shake'){startShake();return;}
 if(m.type=='menu'){quit();return;} if(m.type=='close'){sheet=null;renderSheet();return;}
 if(m.type=='offer')sheet=null;
 if(mode=='client'){hostConn&&hostConn.open&&hostConn.send({t:'act',m,seq:G.seq});return;}
 if(act(G,view(),m))sync();}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(b&&!b.disabled)send(JSON.parse(b.dataset.m));});
function floatEmoji(s,name){const e=document.createElement('div');e.className='float';e.textContent=s+' '+name;e.style.left=10+Math.random()*60+'%';$('game').appendChild(e);setTimeout(()=>e.remove(),2200);}
// ---------- terima state ----------
function apply(state,left){
 const fresh=!G||G.gid!==state.gid;G=state;
 if(fresh){buildBoard();show('game');seenMv=G.mvn;seenPop=G.pop.n;seenRn=G.rn;animQ=[];anim=null;diceUntil=0;cancelShake();snapCamera();sheet=null;$('pop').classList.remove('on');}
 for(const m of G.mv)if(m.n>seenMv){animQ.push(m);token(m.p);seenMv=m.n;}
 if(shaking&&(G.phase!='roll'||view()!==G.turn))cancelShake();
 if(G.rn>seenRn){seenRn=G.rn;landDice();}
 if(G.pop.n>seenPop){seenPop=G.pop.n;popPending=G.pop;if(!animQ.length&&!anim)showPop();}
 deadline=left?Date.now()+left:0;render();}
// ---------- host ----------
let lastSeq=-1,botAt=0,lastTick=Date.now(),hostDeadline=0,seenHostMv=0,hostRn=0;
function pub(){const o={...G};delete o._;return o;}
function sync(){
 if(G.seq!==lastSeq){lastSeq=G.seq;
  let wait=0;for(const m of G.mv)if(m.n>seenHostMv){wait+=m.jump?900:Math.max(600,Math.min(3200,((m.dir<0?m.from-m.to:m.to-m.from)+66)%66*320));seenHostMv=m.n;}
  if(wait>3600)wait=3600;if(G.rn>hostRn){hostRn=G.rn;wait+=1500;}const now=Date.now();
  const limit=G.phase=='quiz'||G.phase=='auction'?10000:(mode=='host'?30000:0);
  hostDeadline=limit?now+wait+limit:0;botAt=now+wait+(G.phase=='quiz'?2500:G.phase=='auction'?900:1100);
  if(mode!='client')store.set('jr_save_'+mode,{G,seats:seats.map(s=>({name:s.name,bot:s.bot,cid:s.cid})),code});}
 const left=hostDeadline?Math.max(0,hostDeadline-Date.now()):0;
 for(const [c,s] of conns)if(c.open)c.send({t:'s',G:pub(),me:s,left});
 apply(G,left);}
setInterval(()=>{
 const now=Date.now(),dt=now-lastTick;lastTick=now;
 $('timer').textContent=deadline&&G&&G.phase!='over'?'⏱ '+Math.max(0,Math.ceil((deadline-now)/1000)):'';
 if(!isHost()||!G||!mode||G.phase=='over')return;
 G.elapsed+=Math.min(dt,1000);
 const a=actors(G),auto=i=>G.players[i].bot||(mode=='host'&&i>0&&seats[i]&&!seats[i].conn&&now-(seats[i].off||0)>15000);
 const b=a.find(auto);
 if(b!=null&&now>=botAt){if(!botAct(G,b))timeout(G);botAt=now+900;sync();}
 else if(hostDeadline&&now>hostDeadline){timeout(G);sync();}
},200);
function startGame(list,minutes){seats=list;const g=newGame(list,{minutes});g.gid=Date.now();lastSeq=-1;seenHostMv=0;hostRn=0;G=g;forceFresh();sync();}
function forceFresh(){const g=G;G=null;apply(g,0);}
// ---------- jaringan ----------
// Peer comes from /games/mqnet.js: messages relay through public MQTT brokers, so any network works.
// Brokers do not report a phone that vanished, so both sides send a heartbeat and close whoever stays quiet;
// the close handlers below then reconnect the guest or let a bot take over.
const PREFIX='jrgn-nus1-',QUIET=30000;
setInterval(()=>{const now=Date.now(),beat=c=>{if(!c.open)return;c.send({t:'hb'});if(now-c.seen>QUIET)c.close();};
 if(mode=='host')[...conns.keys()].forEach(beat);else if(mode=='client'&&hostConn)beat(hostConn);},2000);
function needPeer(){if(window.Peer)return true;msg('Modul online belum termuat. Cek internet lalu muat ulang.');return false;}
function msg(t){$('msg').textContent=t;}
function hostRoom(saved){
 if(!needPeer())return;mode='host';me=0;
 code=saved?saved.code:Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');
 msg('Membuat room…');
 peer=new Peer(PREFIX+code);
 const t=setTimeout(()=>{if(!peer.open){quit();msg('Server room tidak bisa dihubungi. Cek internet lalu coba lagi.');}},9000);
 peer.on('open',()=>{clearTimeout(t);msg('');keepAwake();
  if(saved){seats=saved.seats.map(s=>({...s,conn:null,off:Date.now()+45000}));lastSeq=-1;const g=saved.G;seenHostMv=g.mvn;G=g;forceFresh();sync();showCode();}
  else{seats=[{name:myName(),cid:CID,bot:false}];lobby();}});
 peer.on('error',e=>msg('Gangguan koneksi: '+e.type));
 peer.on('disconnected',()=>{setTimeout(()=>peer&&!peer.destroyed&&peer.reconnect(),2000);});
 peer.on('connection',c=>{
  c.on('data',d=>{c.seen=Date.now();if(!d||typeof d!='object'||d.t=='hb')return;
   if(d.t=='join'){const cid=String(d.cid).slice(0,20);let k=seats.findIndex(s=>s.cid===cid&&!s.bot);
    if(k<0&&!G&&seats.length<6){k=seats.push({name:String(d.name||'Pemain').slice(0,12),cid,bot:false})-1;}
    if(k>0)seats[k].conn=c;conns.set(c,k>0?k:-1);
    if(G){c.send({t:'s',G:pub(),me:conns.get(c),left:hostDeadline?Math.max(0,hostDeadline-Date.now()):0});}else lobby();}
   const s=conns.get(c);if(s==null)return;
   if(d.t=='act'&&G&&s>0&&d.m&&typeof d.m.type=='string'){if(act(G,s,d.m))sync();}
   if(d.t=='emoji'&&EMOJI.includes(d.e))emojiAll(d.e,s>=0?seats[s].name:'Penonton');});
  c.on('close',()=>{const s=conns.get(c);conns.delete(c);if(s>0&&seats[s]&&seats[s].conn===c){seats[s].conn=null;seats[s].off=Date.now();if(!G){seats.splice(s,1);for(const [cc,k] of conns)if(k>s)conns.set(cc,k-1);lobby();}}});
 });
}
function joinRoom(){
 if(!needPeer())return;const c=$('code').value.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(c))return msg('Kode room 4 huruf.');
 mode='client';code=c;msg('Menyambung…');peer=new Peer();
 const t=setTimeout(()=>{if(!G&&$('lobby').hidden){quit();msg('Room tidak ditemukan. Cek kodenya dan pastikan host masih membuka game.');}},12000);
 const connect=()=>{if(!peer||peer.destroyed)return;hostConn=peer.connect(PREFIX+code,{reliable:true});const hc=hostConn;
  hc.on('open',()=>{hc.seen=Date.now();hc.send({t:'join',cid:CID,name:myName()});});
  hc.on('data',d=>{hc.seen=Date.now();if(!d||d.t=='hb')return;clearTimeout(t);msg('');
   if(d.t=='lobby'){me=d.me;showLobby(d.names,false);}
   if(d.t=='s'){me=d.me;apply(d.G,d.left);showCode();}
   if(d.t=='emoji')floatEmoji(d.e,d.name);});
  hc.on('close',()=>{if(mode=='client'&&hostConn===hc){floatEmoji('📡','menyambung ulang…');setTimeout(connect,2000);}});};
 peer.on('open',connect);
 peer.on('error',e=>{if(e.type=='peer-unavailable'){if(!G){quit();msg('Room tidak ditemukan.');}else setTimeout(connect,3000);}else msg('Gangguan koneksi: '+e.type);});
}
let lock=null;async function keepAwake(){try{lock=await navigator.wakeLock.request('screen');}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode=='host')keepAwake();});
const EMOJI=['😂','🔥','😱','👏','💸','🙏'];
function emojiAll(e,name){floatEmoji(e,name);for(const [c] of conns)c.open&&c.send({t:'emoji',e,name});}
// ---------- menu ----------
function show(id){for(const s of ['home','lobby','game'])$(s).hidden=s!=id;$('emo').hidden=!(mode=='host'||mode=='client');}
function showCode(){$('room').textContent=code?'Room '+code:'';}
const myName=()=>{const n=$('name').value.trim().slice(0,12)||'Pemain';store.set('jr_name',n);return n;};
function lobby(){const names=seats.map(s=>s.name+(s.bot?' 🤖':''));for(const [c,s] of conns)if(c.open)c.send({t:'lobby',names,me:s});showLobby(names,true);}
function showLobby(names,host){show('lobby');$('lcode').textContent=code;
 $('list').innerHTML=names.map((n,i)=>`<li style="--c:${COLORS[i]}">${esc(n)}${i==0?' (host)':''}</li>`).join('');
 $('hostctl').hidden=!host;$('wait').hidden=host;$('bStart').disabled=names.length<2;$('bBot').disabled=names.length>=6;}
function quit(){mode=null;G=null;code='';for(const [c] of conns)c.close();conns.clear();if(peer){peer.destroy();peer=null;}hostConn=null;lock&&lock.release&&lock.release().catch(()=>{});$('room').textContent='';$('sheet').classList.remove('on');sheet=null;show('home');menu();}
function menu(){const s=store.get('jr_save_solo'),l=store.get('jr_save_local'),h=store.get('jr_save_host');let x='';
 for(const [k,d,lab] of [['solo',s,'Lanjutkan solo'],['local',l,'Lanjutkan satu HP'],['host',h,'Lanjutkan room '+(h&&h.code)]])if(d&&d.G&&d.G.phase!='over')x+=`<button data-resume="${k}">${lab}</button>`;
 $('resume').innerHTML=x;}
$('resume').onclick=e=>{const k=e.target.dataset.resume;if(!k)return;const d=store.get('jr_save_'+k);if(k=='host')return hostRoom(d);
 mode=k;me=0;seats=d.seats;code='';lastSeq=-1;seenHostMv=d.G.mvn;G=d.G;forceFresh();sync();};
const solo=n=>{mode='solo';me=0;code='';showCode();startGame([{name:myName()},...['Budi','Sari','Togar','Ayu','Made'].slice(0,n).map(name=>({name,bot:true}))],+$('mins0').value);};
$('bSolo').onclick=()=>solo(3);$('bSolo5').onclick=()=>solo(5);
$('bLocal').onclick=()=>{const n=+$('localN').value;mode='local';code='';showCode();startGame(Array.from({length:n},(_,i)=>({name:i==0?myName():'Pemain '+(i+1)})),+$('mins0').value);};
$('bHost').onclick=()=>hostRoom();$('bJoin').onclick=joinRoom;
$('bBot').onclick=()=>{const names=['Budi','Sari','Togar','Ayu','Made'];seats.push({name:names.find(n=>!seats.some(s=>s.name==n)),bot:true});lobby();};
$('bStart').onclick=()=>{showCode();startGame(seats,+$('mins').value);};
$('bLeave').onclick=quit;
$('bExit').onclick=()=>{const b=$('bExit');if(b.dataset.sure){b.dataset.sure='';b.textContent='☰';quit();}else{b.dataset.sure=1;b.textContent='Keluar?';setTimeout(()=>{b.dataset.sure='';b.textContent='☰';},2500);}};
$('bMap').onclick=()=>{showAll=!showAll;pan=[0,0];zoom=760;$('bMap').textContent=showAll?'🔍':'🗺️';};
$('bAsset').onclick=()=>{sheet=sheet?null:'asset';renderSheet();};
$('emo').innerHTML=EMOJI.map(e=>`<button data-e="${e}">${e}</button>`).join('');
$('emo').onclick=e=>{const x=e.target.dataset.e;if(!x)return;if(mode=='client')hostConn&&hostConn.open&&hostConn.send({t:'emoji',e:x});else emojiAll(x,seats[0].name);};
$('pop').onclick=()=>$('pop').classList.remove('on');
$('name').value=store.get('jr_name')||'';
const q=new URLSearchParams(location.search).get('room');if(q)$('code').value=q.slice(0,4);
menu();

