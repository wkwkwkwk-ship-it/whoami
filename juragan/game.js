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
   else{const k=b.filter(x=>x.type=='quiz').length%2;b.push({type:'quiz',sub:k?'bangsa':'tren',name:k?'Wawasan Kebangsaan':'Tren Indonesia',icon:k?'🦅':'🔥'});}
  }}
 b.forEach((x,i)=>x.side=Math.floor(i/11));return b;})();
const VEH = [
 {name:'Jalan kaki',icon:'🚶',faces:null,cost:0},
 {name:'Sepeda',icon:'🚲',faces:[0,0,0,0,1,2],cost:100},
 {name:'Motor',icon:'🛵',faces:[0,0,0,1,2,3],cost:150},
 {name:'Jeep',icon:'🚙',faces:[0,0,1,2,3,4],cost:200},
 {name:'Helikopter',icon:'🚁',faces:[0,1,2,3,4,5],cost:300}];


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

// 5 soal per kota: 2 mudah, 2 sedang, 1 susah. "soal|benar|salah|salah|salah|penjelasan"
const CITYQ={};
`=Banda Aceh
Masjid ikonik di pusat Banda Aceh?|Baiturrahman|Istiqlal|Al-Akbar|Al-Jabbar|Masjid Raya Baiturrahman jadi lambang kota.
Mi berbumbu kari pekat khas daerah ini?|Mie Aceh|Mie Kocok|Mie Celor|Mie Koclok|Mie Aceh kaya rempah.
Bencana besar yang melanda kota ini pada 2004?|Tsunami|Letusan gunung|Banjir bandang|Kebakaran hutan|Terjadi 26 Desember 2004.
Pahlawan wanita Aceh yang diasingkan ke Sumedang?|Cut Nyak Dhien|Cut Meutia|Malahayati|Martha Tiahahu|Beliau wafat di Sumedang.
Arsitek Museum Tsunami Aceh?|Ridwan Kamil|Friedrich Silaban|Yori Antar|Andra Matin|Desainnya menang sayembara.
=Medan
Danau vulkanik terkenal di Sumatra Utara?|Toba|Maninjau|Singkarak|Ranau|Danau Toba terbentuk dari letusan supervulkan.
Kue berserat yang jadi oleh-oleh khas Medan?|Bika ambon|Lapis legit|Bolu meranti gulung|Kue lumpur|Namanya bika ambon, asalnya terkenal dari Medan.
Istana Kesultanan Deli di Medan?|Istana Maimun|Istana Siak|Istana Pagaruyung|Istana Kadriah|Dibangun akhir abad ke-19.
Bandara utama yang melayani Medan?|Kualanamu|Hang Nadim|Minangkabau|Silangit|Menggantikan Polonia pada 2013.
Penyair "Aku" yang lahir di Medan?|Chairil Anwar|W.S. Rendra|Taufiq Ismail|Amir Hamzah|Lahir di Medan tahun 1922.
=Padang
Masakan daging berbumbu khas Minang?|Rendang|Rawon|Semur|Konro|Dimasak lama sampai kering.
Legenda anak durhaka di Pantai Air Manis?|Malin Kundang|Sangkuriang|Lutung Kasarung|Joko Tarub|Ada batu yang disebut Malin Kundang.
Jembatan di Padang yang dinamai tokoh novel?|Siti Nurbaya|Sitti Zaenab|Dayang Sumbi|Hayati|Novel karya Marah Rusli.
Pelabuhan bersejarah di Kota Padang?|Teluk Bayur|Belawan|Boom Baru|Tanjung Emas|Teluk Bayur juga jadi judul lagu.
Industri di Indarung yang berdiri sejak 1910?|Semen|Pupuk|Baja|Kertas|Cikal bakal Semen Padang.
=Pekanbaru
Sungai besar yang membelah Pekanbaru?|Siak|Musi|Kampar Kiri|Rokan|Kota ini tumbuh di tepi Sungai Siak.
Sumber daya alam andalan Riau?|Minyak bumi|Intan|Nikel|Aspal|Ladang Minas sangat terkenal.
Tradisi balap perahu Riau yang mendunia 2025?|Pacu Jalur|Dayung Naga|Sandeq Race|Pacu Jawi|Berasal dari Kuantan Singingi.
Ladang minyak besar di dekat Pekanbaru?|Minas|Cepu|Arun|Bontang|Mulai produksi tahun 1950-an.
Kue khas Pekanbaru berbentuk bunga?|Bolu kemojo|Bingka|Bagea|Kue delapan jam|Kemojo berarti bunga kamboja.
=Batam
Negara tetangga terdekat Batam?|Singapura|Brunei|Filipina|Thailand|Bisa ditempuh feri sekitar satu jam.
Jembatan rangkaian yang jadi ikon Batam?|Barelang|Ampera|Suramadu|Youtefa|Menghubungkan Batam, Rempang, Galang.
Batam dikenal sebagai kawasan?|Industri dan perdagangan bebas|Tambang batu bara|Lumbung padi|Perkebunan teh|Batam berstatus kawasan perdagangan bebas.
Siput laut khas Kepulauan Riau?|Gonggong|Lola|Keong sawah|Kima|Biasa direbus dan dicocol sambal.
Tokoh yang lama memimpin Otorita Batam?|B.J. Habibie|Emil Salim|Ali Sadikin|Sutami|Habibie memimpin sejak 1978.
=Jambi
Sungai terpanjang di Sumatra yang lewat Jambi?|Batanghari|Musi|Siak|Asahan|Panjangnya sekitar 800 km.
Masakan khas berbahan durian fermentasi?|Tempoyak|Tapai|Dadiah|Cincalok|Sering dimasak bersama ikan.
Kompleks candi luas di Jambi?|Muaro Jambi|Muara Takus|Bahal|Ratu Boko|Termasuk kompleks candi terluas di Asia Tenggara.
Gunung api tertinggi di perbatasan Jambi?|Kerinci|Marapi|Dempo|Sinabung|Tingginya sekitar 3.805 meter.
Pahlawan nasional asal Jambi?|Sultan Thaha Saifuddin|Teuku Umar|Sisingamangaraja XII|Imam Bonjol|Namanya dipakai bandara Jambi.
=Bengkulu
Bunga raksasa khas Bengkulu?|Rafflesia arnoldii|Anggrek hitam|Edelweis|Kantong semar|Bengkulu dijuluki Bumi Rafflesia.
Penjahit bendera pusaka asal Bengkulu?|Fatmawati|S.K. Trimurti|Maria Ulfah|Hartini|Ibu negara pertama.
Benteng peninggalan Inggris di Bengkulu?|Marlborough|Rotterdam|Vredeburg|Belgica|Dibangun awal abad ke-18.
Pantai terkenal di Kota Bengkulu?|Pantai Panjang|Pantai Losari|Pantai Kuta|Pantai Sanur|Garis pantainya beberapa kilometer.
Festival tahunan 1-10 Muharam di Bengkulu?|Tabot|Sekaten|Erau|Kasada|Tabot digelar tiap Muharam.
=Palembang
Jembatan ikon Palembang?|Ampera|Barelang|Kahayan|Mahakam|Melintang di Sungai Musi.
Makanan ikan dan sagu dengan cuko?|Pempek|Otak-otak|Siomay|Batagor|Cuko dibuat dari gula aren.
Kerajaan maritim besar yang berpusat di sini?|Sriwijaya|Majapahit|Mataram|Kutai|Berjaya sekitar abad ke-7.
Pabrik pupuk besar di Palembang?|Pusri|Petrokimia|Kujang|Iskandar Muda|Pusri berdiri tahun 1959.
Pulau di Sungai Musi dengan pagoda?|Kemaro|Penyengat|Samosir|Kumala|Ramai saat Cap Go Meh.
=Pangkalpinang
Hasil tambang terkenal Bangka?|Timah|Emas|Nikel|Bauksit|Bangka penghasil timah sejak lama.
Novel berlatar Belitung karya Andrea Hirata?|Laskar Pelangi|Negeri 5 Menara|Ayat-Ayat Cinta|Perahu Kertas|Filmnya rilis 2008.
Sup ikan berkuah kunyit khas Bangka?|Lempah kuning|Pindang patin|Gangan asam|Palumara|Biasanya pakai nanas.
Rempah andalan Bangka yang mendunia?|Lada putih|Kayu manis|Vanili|Kapulaga|Dikenal sebagai Muntok White Pepper.
Kota di Bangka tempat Soekarno diasingkan 1949?|Muntok|Sungailiat|Toboali|Koba|Di Wisma Ranggam.
=Bandar Lampung
Gunung di Selat Sunda yang meletus 1883?|Krakatau|Tambora|Galunggung|Kelud|Letusannya terdengar sangat jauh.
Pusat latihan gajah di Lampung?|Way Kambas|Ujung Kulon|Tesso Nilo|Baluran|Taman Nasional Way Kambas.
Mahkota adat simbol Lampung?|Siger|Suntiang|Tengkuluk|Bulang|Siger ada di banyak gerbang kota.
Pelabuhan penyeberangan ke Pulau Jawa?|Bakauheni|Merak|Ketapang|Lembar|Menyeberang ke Merak.
Hidangan ikan dengan sambal dan lalapan?|Seruit|Naniura|Arsik|Pallumara|Dimakan ramai-ramai.
=Pontianak
Tugu terkenal di Pontianak?|Khatulistiwa|Muda|Pahlawan|Jogja|Kota ini dilintasi garis ekuator.
Sungai terpanjang di Indonesia yang lewat sini?|Kapuas|Barito|Mahakam|Kahayan|Panjangnya lebih dari 1.100 km.
Tanaman yang diolah jadi minuman khas Pontianak?|Lidah buaya|Rosela|Kelor|Cincau|Lahan gambut cocok untuk lidah buaya.
Istana Kesultanan Pontianak?|Kadriah|Maimun|Kutai|Sambas|Dibangun abad ke-18.
Pendiri Kota Pontianak?|Syarif Abdurrahman Alkadrie|Sultan Thaha|Sultan Adam|Pangeran Antasari|Berdiri tahun 1771.
=Palangka Raya
Primata khas hutan Kalimantan Tengah?|Orangutan|Tarsius|Yaki|Siamang|Ada pusat rehabilitasi orangutan.
Rumah panjang adat Dayak?|Betang|Gadang|Tongkonan|Joglo|Dihuni banyak keluarga.
Sungai yang membelah Palangka Raya?|Kahayan|Kapuas Hulu|Mahakam|Sesayap|Jembatan Kahayan jadi ikon.
Presiden yang meletakkan batu pertama kota ini?|Soekarno|Soeharto|B.J. Habibie|Megawati|Peletakan batu pertama 1957.
Sayur khas Dayak dari rotan muda?|Juhu singkah|Kalumpe asin|Gangan humbut|Sayur asam|Singkah artinya umbut rotan.
=Banjarmasin
Pasar khas di atas sungai?|Pasar Terapung|Pasar Klewer|Pasar Ateh|Pasar Badung|Pedagang berjualan dari perahu.
Soto berkuah bening berempah dari sini?|Soto Banjar|Soto Kudus|Soto Betawi|Coto|Disajikan dengan perkedel dan ketupat.
Kota intan tetangga Banjarmasin?|Martapura|Barabai|Amuntai|Kandangan|Terkenal dengan penggosokan intan.
Kain khas Banjar?|Sasirangan|Ulos|Gringsing|Songket Silungkang|Dibuat dengan teknik jelujur dan celup.
Pemimpin Perang Banjar?|Pangeran Antasari|Pangeran Diponegoro|Kapitan Pattimura|Sultan Nuku|Perang dimulai 1859.
=Samarinda
Sungai besar di Samarinda?|Mahakam|Barito|Kapuas|Musi|Kapal tongkang batu bara lewat sini.
Komoditas tambang utama Kalimantan Timur?|Batu bara|Timah|Aspal|Marmer|Juga kaya migas.
Lumba-lumba air tawar Sungai Mahakam?|Pesut|Dugong|Porpois|Arwana|Statusnya sangat terancam punah.
Kerupuk ikan khas Samarinda?|Amplang|Kemplang|Getas|Gendar|Biasanya dari ikan tenggiri.
Kain tenun khas dari Samarinda Seberang?|Sarung Samarinda|Tenun Sumba|Songket Pandai Sikek|Lurik|Ditenun dengan alat bukan mesin.
=Tarakan
Provinsi tempat Tarakan berada?|Kalimantan Utara|Kalimantan Timur|Kalimantan Barat|Sulawesi Utara|Provinsi ini terbentuk 2012.
Hewan berhidung panjang di hutan bakau Tarakan?|Bekantan|Anoa|Trenggiling|Tapir|Ada kawasan konservasi bekantan.
Hasil bumi yang membuat Tarakan rebutan di Perang Dunia II?|Minyak bumi|Emas|Kopra|Karet|Minyaknya bermutu tinggi.
Bandara di Kota Tarakan?|Juwata|Sepinggan|Kalimarau|Supadio|Kodenya TRK.
Tahun Jepang mendarat di Tarakan?|1942|1939|1944|1945|Termasuk pendaratan pertama di Indonesia.
=Manado
Taman laut terkenal di Manado?|Bunaken|Wakatobi|Takabonerate|Derawan|Terkenal dengan dinding karangnya.
Bubur sayur khas Manado?|Tinutuan|Papeda|Barobbo|Kapurung|Disebut juga bubur Manado.
Alat musik kayu khas Minahasa?|Kolintang|Sasando|Tifa|Angklung|Dimainkan dengan dipukul.
Jembatan ikon di Manado?|Soekarno|Merah Putih|Youtefa|Barelang|Berada dekat pelabuhan.
Pahlawan yang dikenal dengan "Si Tou Timou Tumou Tou"?|Sam Ratulangi|A.A. Maramis|Robert Monginsidi|Arie Lasut|Artinya manusia hidup memanusiakan orang lain.
=Gorontalo
Tanaman pangan andalan Gorontalo?|Jagung|Gandum|Sorgum|Talas|Gorontalo dikenal lewat program jagung.
Sup jagung khas Gorontalo?|Binte biluhuta|Kaledo|Sup konro|Barongko|Berisi jagung dan ikan.
Danau besar di Gorontalo?|Limboto|Poso|Tondano|Matano|Danaunya terus mendangkal.
Benteng bukit peninggalan lama di Gorontalo?|Otanaha|Tolukko|Duurstede|Somba Opu|Ada tiga benteng kecil di perbukitan.
Tokoh Gorontalo yang memproklamasikan kemerdekaan 1942?|Nani Wartabone|Andi Mappanyukki|La Sinrang|Abdul Kahar|Peristiwanya 23 Januari 1942.
=Palu
Sup kaki sapi khas Palu?|Kaledo|Konro|Coto|Sop buntut|Disantap dengan ubi atau nasi.
Kota Palu berada di tepi?|Teluk Palu|Danau Palu|Selat Makassar Timur|Laut Banda|Kotanya memanjang di ujung teluk.
Oleh-oleh renyah terkenal dari Palu?|Bawang goreng|Keripik apel|Dodol|Bakpia|Memakai bawang merah lokal.
Bencana susulan gempa Palu 2018 selain tsunami?|Likuefaksi|Lahar dingin|Awan panas|Kekeringan|Tanah berubah seperti lumpur.
Taman nasional berpatung batu purba di dekat Palu?|Lore Lindu|Bantimurung|Gunung Leuser|Manusela|Ada megalit di lembahnya.
=Mamuju
Mamuju adalah ibu kota provinsi?|Sulawesi Barat|Sulawesi Selatan|Sulawesi Tengah|Sulawesi Tenggara|Mekar dari Sulawesi Selatan.
Perahu layar cepat khas suku Mandar?|Sandeq|Pinisi|Kora-kora|Jukung|Sandeq berarti runcing.
Tanaman perkebunan andalan Sulawesi Barat?|Kakao|Teh|Tembakau|Apel|Banyak petani menanam kakao.
Tahun Provinsi Sulawesi Barat terbentuk?|2004|1999|2012|2022|Diresmikan lewat UU tahun 2004.
Pahlawan nasional wanita asal Mandar?|Andi Depu|Opu Daeng Risadju|Emmy Saelan|Colliq Pujie|Gelar diberikan tahun 2018.
=Kendari
Logam tambang andalan Sulawesi Tenggara?|Nikel|Timah|Tembaga|Perak|Bahan penting baterai.
Makanan khas Tolaki dari sagu?|Sinonggi|Kapurung|Papeda|Sagu lempeng|Dimakan dengan kuah ikan.
Kerajinan logam terkenal dari Kendari?|Perak|Kuningan|Besi tempa|Timah|Dikenal sebagai Kendari Werk.
Pulau penghasil aspal alam di provinsi ini?|Buton|Muna|Wawonii|Kabaena|Aspal Buton sudah lama ditambang.
Jembatan Teluk Kendari diresmikan tahun?|2020|2012|2016|2023|Diresmikan Oktober 2020.
=Makassar
Pantai ikon Makassar?|Losari|Kuta|Lovina|Manakarra|Tempat favorit melihat matahari terbenam.
Sup daging berbumbu kacang khas Makassar?|Coto|Rawon|Soto Lamongan|Tengkleng|Disantap dengan ketupat.
Sultan berjuluk Ayam Jantan dari Timur?|Hasanuddin|Baabullah|Iskandar Muda|Agung|Raja Gowa.
Benteng bersejarah di tepi laut Makassar?|Rotterdam|Marlborough|Vastenburg|Oranye|Aslinya Benteng Ujung Pandang.
Pangeran dari Jawa yang dimakamkan di Makassar?|Diponegoro|Mangkubumi|Sambernyawa|Trunojoyo|Wafat dalam pengasingan 1855.
=Ambon
Makanan pokok sagu khas Maluku?|Papeda|Tiwul|Nasi jagung|Sinonggi Jawa|Biasanya dengan ikan kuah kuning.
Pahlawan asal Maluku di uang Rp1.000?|Pattimura|Nuku|Johannes Leimena|Kapitan Jongker|Nama aslinya Thomas Matulessy.
Jembatan besar di Teluk Ambon?|Merah Putih|Siti Nurbaya|Soekarno|Kahayan|Diresmikan tahun 2016.
Julukan UNESCO untuk Ambon sejak 2019?|Kota Musik|Kota Sastra|Kota Film|Kota Desain|Masuk jaringan kota kreatif.
Pahlawan wanita muda dari Nusalaut?|Martha Christina Tiahahu|Cut Meutia|Nyi Ageng Serang|Maria Walanda Maramis|Berjuang sejak usia belasan.
=Ternate
Gunung api di Pulau Ternate?|Gamalama|Lokon|Soputan|Ibu|Pulau Ternate praktis satu gunung.
Rempah yang membuat Maluku Utara diburu Eropa?|Cengkih|Kunyit|Jahe|Serai|Dulu sangat mahal di Eropa.
Sultan yang mengusir Portugis dari Ternate?|Baabullah|Khairun Jamil|Nuku|Zainal Abidin Syah|Portugis pergi tahun 1575.
Ilmuwan yang mengirim surat soal evolusi dari Ternate?|Alfred Russel Wallace|Charles Darwin|Junghuhn|Rumphius|Dikenal sebagai Letter from Ternate.
Sajian ikan mentah khas Ternate?|Gohu ikan|Naniura|Lawar|Kinca|Dibumbui cabai dan jeruk.
=Manokwari
Manokwari adalah ibu kota provinsi?|Papua Barat|Papua|Papua Tengah|Maluku|Terletak di Teluk Doreri.
Buah panjang merah khas Papua?|Buah merah|Matoa|Salak|Kedondong|Diolah jadi minyak.
Pulau tempat penginjil pertama tiba tahun 1855?|Mansinam|Biak|Yapen|Numfor|Diperingati tiap 5 Februari.
Pegunungan di Manokwari yang kaya cenderawasih?|Arfak|Cyclops|Foja|Sudirman|Surga pengamat burung.
Burung Arfak yang menghias sarangnya?|Namdur polos|Maleo|Jalak Bali|Julang|Disebut juga burung pintar.
=Sorong
Sorong adalah gerbang menuju?|Raja Ampat|Wakatobi|Derawan|Karimunjawa|Lanjut naik kapal ke Waisai.
Provinsi dengan ibu kota Sorong?|Papua Barat Daya|Papua Selatan|Papua Pegunungan|Maluku Utara|Terbentuk tahun 2022.
Gugusan karst ikonik di Raja Ampat?|Wayag|Padar|Sianok|Rammang-Rammang|Sering muncul di foto wisata.
Ibu kota Kabupaten Raja Ampat?|Waisai|Aimas|Teminabuan|Fef|Berada di Pulau Waigeo.
Nama bandara di Sorong?|Domine Eduard Osok|Rendani|Frans Kaisiepo|Mopah|Sering disingkat DEO.
=Jayapura
Danau indah di dekat Jayapura?|Sentani|Paniai|Habema|Anggi|Ada festival tahunannya.
Tifa adalah?|Alat musik pukul|Senjata|Rumah adat|Makanan|Tifa mirip gendang.
Jembatan merah ikon Jayapura?|Youtefa|Ampera|Merah Putih|Barito|Diresmikan 2019.
Nama Jayapura di masa Belanda?|Hollandia|Batavia|Fort de Kock|Buitenzorg|Sempat juga bernama Kota Baru.
Tahun Papua menjadi tuan rumah PON XX?|2021|2016|2024|2012|Digelar Oktober 2021.
=Merauke
Kota paling timur dalam lagu nasional?|Merauke|Sabang|Miangas|Rote|Dari Sabang sampai Merauke.
Rumah semut raksasa khas Merauke?|Musamus|Honai|Lumbung|Rumah pohon|Dibangun rayap dari tanah dan rumput.
Taman nasional sabana di Merauke?|Wasur|Lorentz|Komodo|Baluran|Ada kanguru pohon dan rusa.
Suku asli utama di Merauke?|Marind|Dani|Asmat Pesisir Utara|Sentani|Sering disebut Marind-Anim.
Distrik perbatasan Merauke dengan Papua Nugini?|Sota|Skouw|Entikong|Motaain|Ada tugu kembar Sabang-Merauke.
=Timika
Perusahaan tambang besar di Mimika?|Freeport|Vale|Antam Pongkor|Newmont Batu Hijau|Menambang tembaga dan emas.
Gunung bersalju tertinggi Indonesia?|Puncak Jaya|Kerinci|Semeru|Rinjani|Sekitar 4.884 meter.
Tambang terbuka raksasa di pegunungan Mimika?|Grasberg|Batu Hijau|Soroako|Tanjung Enim|Kini banyak ditambang bawah tanah.
Dua suku utama di wilayah Mimika?|Amungme dan Kamoro|Dani dan Yali|Asmat dan Muyu|Biak dan Serui|Amungme di gunung, Kamoro di pesisir.
Taman nasional Warisan Dunia yang mencakup Puncak Jaya?|Lorentz|Wasur|Teluk Cenderawasih|Manusela|Diakui UNESCO tahun 1999.
=Wamena
Lembah terkenal tempat Wamena berada?|Baliem|Anai|Harau|Bada|Ada Festival Lembah Baliem.
Rumah bulat beratap jerami?|Honai|Betang|Musalaki|Lopo|Hangat di udara pegunungan.
Tas rajut Papua yang diakui UNESCO?|Noken|Koja|Anjat|Bakul|Diakui tahun 2012.
Cara masak tradisional dengan batu panas?|Bakar batu|Pallubasa|Bambu gila|Asar|Jadi acara kebersamaan.
Umbi makanan pokok masyarakat Baliem?|Hipere (ubi jalar)|Gembili|Suweg|Ganyong|Banyak jenisnya di lembah ini.
=Denpasar
Bali dijuluki Pulau?|Dewata|Seribu Masjid|Garam|Rempah|Juga disebut Island of Gods.
Pantai di Denpasar untuk melihat matahari terbit?|Sanur|Kuta|Losari|Senggigi|Sanur menghadap timur.
Pahlawan yang namanya dipakai bandara Bali?|I Gusti Ngurah Rai|I Gusti Ketut Jelantik|Untung Suropati|I Gusti Ketut Pudja|Gugur dalam Puputan Margarana.
Sistem irigasi Bali Warisan Dunia UNESCO?|Subak|Surjan|Tadah hujan|Mapalus|Diakui tahun 2012.
Tahun peristiwa Puputan Badung?|1906|1888|1925|1946|Perlawanan habis-habisan lawan Belanda.
=Mataram
Ayam bakar pedas khas Lombok?|Ayam Taliwang|Ayam Betutu|Ayam Pop|Ayam Goreng Kalasan|Berasal dari Karang Taliwang.
Sirkuit MotoGP di Lombok?|Mandalika|Sentul|Sepang|Buriram|MotoGP digelar sejak 2022.
Sayur pedas teman ayam Taliwang?|Plecing kangkung|Urap|Karedok|Gado-gado|Memakai sambal tomat terasi.
Suku asli Pulau Lombok?|Sasak|Sumbawa|Bima|Tengger|Desa Sade jadi wisata budaya.
Ulama Lombok yang jadi pahlawan nasional?|TGKH Zainuddin Abdul Madjid|Syekh Yusuf|Kiai Maja|Haji Agus Salim|Pendiri Nahdlatul Wathan.
=Labuan Bajo
Kadal raksasa khas daerah ini?|Komodo|Biawak air|Iguana|Soa-soa|Hanya ada alami di sekitar Flores.
Labuan Bajo ada di pulau?|Flores|Sumbawa|Sumba|Timor|Ujung barat Flores.
Pulau dengan pemandangan tiga teluk?|Padar|Rinca|Kanawa|Gili Trawangan|Favorit untuk foto matahari terbit.
KTT yang digelar di Labuan Bajo pada 2023?|ASEAN|G20|APEC|OKI|Digelar Mei 2023.
Desa adat berumah kerucut di Manggarai?|Wae Rebo|Bena|Ratenggaro|Boti|Perlu trekking untuk ke sana.
=Serang
Serang adalah ibu kota provinsi?|Banten|Jawa Barat|Lampung|Jakarta|Banten mekar tahun 2000.
Hewan langka di Ujung Kulon?|Badak Jawa|Harimau Jawa|Gajah|Anoa|Bercula satu dan sangat langka.
Sate khas Serang dari ikan?|Sate bandeng|Sate lilit|Sate klathak|Sate susu|Durinya dibuang lebih dulu.
Sultan Banten yang gigih melawan VOC?|Ageng Tirtayasa|Trenggono|Ageng Hanyakrakusuma|Iskandar Muda|Namanya dipakai universitas di Banten.
Mercusuar di Anyer menandai?|Titik nol jalan Daendels|Batas Sunda Kelapa|Letusan Galunggung|Akhir rel pertama|Jalan Raya Pos Anyer-Panarukan.
=Semarang
Gedung berpintu banyak di Semarang?|Lawang Sewu|Gedung Sate|Gedung Merdeka|Benteng Pendem|Artinya seribu pintu.
Makanan gulung berisi rebung khas Semarang?|Lumpia|Risoles|Martabak|Lemper|Perpaduan rasa Tionghoa dan Jawa.
Kelenteng yang terkait Laksamana Cheng Ho?|Sam Poo Kong|Tay Kak Sie|Boen Tek Bio|Kwan Sing Bio|Dikenal juga Gedung Batu.
Kawasan bangunan kolonial di Semarang?|Kota Lama|Kota Tua|Kayutangan|Braga|Sering disebut Little Netherland.
Tugu di Semarang untuk mengenang pertempuran 5 hari?|Tugu Muda|Tugu Pahlawan|Tugu Lilin|Tugu Proklamasi|Pertempuran Oktober 1945.
=Yogyakarta
Jalan paling terkenal di Yogyakarta?|Malioboro|Braga|Tunjungan|Slamet Riyadi|Pusat belanja dan jalan santai.
Kue isi kacang hijau oleh-oleh Jogja?|Bakpia|Moci|Wingko|Getuk goreng|Pathok terkenal dengan bakpianya.
Kawasan kerajinan perak di Jogja?|Kotagede|Kasongan|Manding|Laweyan|Bekas ibu kota Mataram Islam.
Bapak Pendidikan Nasional asal Yogyakarta?|Ki Hadjar Dewantara|K.H. Ahmad Dahlan|Dr. Sutomo|Mohammad Syafei|Lahir 2 Mei, jadi Hardiknas.
Sultan yang menjadi Wakil Presiden kedua RI?|Hamengku Buwono IX|Hamengku Buwono VIII|Hamengku Buwono X|Paku Alam VIII|Menjabat 1973-1978.
=Bandung
Gedung berpuncak tusuk sate di Bandung?|Gedung Sate|Gedung Merdeka|Villa Isola|Gedung Agung|Jadi kantor gubernur Jawa Barat.
Kereta cepat Jakarta-Bandung bernama?|Whoosh|Argo Parahyangan|Feeder|Joglosemar|Beroperasi Oktober 2023.
Jalan bersejarah penuh bangunan art deco?|Braga|Dago Atas|Cibaduyut|Cihampelas|Dulu pusat gaya hidup kota.
Konferensi besar di Bandung tahun 1955?|Asia-Afrika|Gerakan Non-Blok|ASEAN|Meja Bundar|Digelar di Gedung Merdeka.
Tokoh pendidikan perempuan asal Bandung?|Dewi Sartika|R.A. Kartini|Rasuna Said|Nyai Ahmad Dahlan|Mendirikan Sakola Istri.
=Surabaya
Jembatan yang menghubungkan Surabaya dan Madura?|Suramadu|Ampera|Barelang|Pasupati|Diresmikan 2009.
Lambang Kota Surabaya?|Ikan sura dan buaya|Harimau dan elang|Banteng|Kuda laut|Sesuai nama Sura dan Baya.
Rujak khas Surabaya memakai?|Cingur|Babat|Tunjang|Paru|Cingur adalah hidung dan bibir sapi.
Tokoh yang berpidato membakar semangat 10 November?|Bung Tomo|Gubernur Suryo|Moestopo|Sungkono|Pidatonya disiarkan lewat radio.
Nama hotel tempat insiden perobekan bendera 1945?|Yamato|Savoy Homann|Des Indes|Inna Garuda|Kini Hotel Majapahit.
=Jakarta
Monumen berpuncak lidah api emas?|Monas|Tugu Muda|Tugu Pahlawan|Jam Gadang|Tingginya 132 meter.
Jajanan Betawi dari ketan dan telur?|Kerak telor|Serabi|Kue rangi|Clorot|Ramai saat Jakarta Fair.
Seniman Betawi pemeran banyak film komedi?|Benyamin Sueb|Bing Slamet|Ateng|Gepeng|Namanya dipakai jalan di Kemayoran.
Arsitek Masjid Istiqlal?|Friedrich Silaban|Soedarsono|Ciputra|Han Awal|Seorang Kristen Protestan asal Sumatra Utara.
Tahun MRT Jakarta mulai beroperasi?|2019|2015|2017|2021|Jalur pertama Lebak Bulus-Bundaran HI.`.split('\n').reduce((c,l)=>{if(l[0]=='=')return CITYQ[l.slice(1)]=[],l.slice(1);CITYQ[c].push(l.split('|'));return c;},'');

// angka di depan = tingkat (1 mudah, 2 sedang, 3 susah)
const bank=s=>s.trim().split('\n').map(l=>{const p=l.slice(1).split('|');p.lvl=+l[0];return p;});
const Q_TREN=bank(`
1Tren catwalk remaja di Dukuh Atas tahun 2022?|Citayam Fashion Week|Jakarta Fashion Week|Blok M Runway|Sudirman Show|Berawal dari konten TikTok.
1Permainan dua bola bertali yang viral awal 2023?|Lato-lato|Yoyo|Gasing|Bekel|Bunyinya "tek-tek" di mana-mana.
1Nama kereta cepat Indonesia yang beroperasi 2023?|Whoosh|Bullet|Garuda Express|Nusantara Line|Rute Jakarta-Bandung.
1Tradisi Riau asal tren "aura farming" 2025?|Pacu Jalur|Pacu Jawi|Karapan Sapi|Lompat Batu|Bocah penari di ujung perahu jadi viral.
1Cokelat viral berisi pistachio dan kunafa?|Cokelat Dubai|Cokelat Swiss|Cokelat Turki|Cokelat Korea|Ramai di penghujung 2024.
1Olahraga raket di lapangan berdinding kaca yang booming?|Padel|Squash|Pickleball|Tenis meja|Populer 2025 sampai 2026.
1Film animasi Indonesia super laris Lebaran 2025?|Jumbo|Nussa|Si Juki|Adit Sopo Jarwo|Ditonton lebih dari 10 juta orang.
1Boneka monster bergigi runcing yang diburu 2024?|Labubu|Furby|Sonny Angel|Molly|Antreannya sempat panjang.
1Joget yang ramai saat kampanye Pilpres 2024?|Joget gemoy|Joget pargoy|Joget velocity|Joget dumang|Diiringi lagu "Oke Gas".
1Kota tuan rumah KTT G20 Indonesia 2022?|Bali|Jakarta|Labuan Bajo|Yogyakarta|Digelar di Nusa Dua.
2Penyanyi cilik "Ojo Dibandingke" di Istana 2022?|Farel Prayoga|Betrand Peto|Arsy Widianto|Tegar|Tampil saat HUT RI 2022.
2Sirkuit tempat MotoGP kembali digelar 2022?|Mandalika|Sentul|Kemayoran|Ancol|Berada di Lombok.
2Jenis roti ala Thailand yang viral awal 2024?|Milk bun|Salt bread|Croffle|Bagel|Sempat banyak dijadikan jastip.
2Ibu kota baru tempat upacara HUT RI 2024?|IKN Nusantara|Sofifi|Banjarbaru|Jonggol|Berada di Kalimantan Timur.
2Film komedi empat penjaga rumah hantu (2024)?|Agak Laen|Ngeri-Ngeri Sedap|Sekawan Limo|Cek Toko Sebelah|Sekuelnya lebih laris lagi.
2Film horor desa terlaris tahun 2022?|KKN di Desa Penari|Sewu Dino|Pengabdi Setan 2|Ivanna|Tembus 10 juta penonton.
2Atlet panjat tebing peraih emas Olimpiade Paris?|Veddriq Leonardo|Rahmad Adi|Kiromal Katibin|Rizki Juniansyah|Emas pertama RI di Paris.
2Cabang olahraga emas Rizki Juniansyah di Paris?|Angkat besi|Panahan|Judo|Menembak|Kelas 73 kg.
2Program makan untuk siswa yang dimulai 2025?|Makan Bergizi Gratis|Kartu Sembako|Susu Sekolah|Bansos Pangan|Dimulai Januari 2025.
2Blok ekonomi yang dimasuki Indonesia awal 2025?|BRICS|OPEC|Uni Eropa|NATO|Resmi jadi anggota penuh.
2Gaya edit foto AI ala studio Jepang yang viral 2025?|Ghibli|Pixar|Marvel|Toei|Ramai dibuat lewat chatbot.
2Pelatih Timnas yang menggantikan Shin Tae-yong?|Patrick Kluivert|Luis Milla|Bima Sakti|Indra Sjafri|Ditunjuk Januari 2025.
2Lagu viral Raim Laode yang meledak 2023?|Komang|Rungkad|Sial|Hati-Hati di Jalan|Ditulis untuk istrinya.
2Penyanyi lagu "Sial" yang viral 2023?|Mahalini|Tiara Andini|Lyodra|Keisya Levronka|Ciptaannya meledak di TikTok.
2Penyanyi "Hati-Hati di Jalan" (2022)?|Tulus|Pamungkas|Juicy Luicy|Fiersa Besari|Merajai tangga lagu 2022.
2Olahraga gabungan lari dan stasiun fitness yang tren 2026?|Hyrox|Parkour|Zumba|Aquathlon|Delapan kali lari diselingi latihan.
1Aplikasi video pendek tempat banyak tren lahir?|TikTok|LinkedIn|Zoom|Discord|Jadi mesin tren utama.
1Minuman hijau Jepang yang jadi tren kafe?|Matcha|Hojicha latte|Taro|Red velvet|Matcha latte ada di mana-mana.
1Kawasan Jaksel yang jadi pusat jajanan viral?|Blok M|Glodok|Cikini|Sunter|Ramai lagi sejak MRT beroperasi.
2Penyanyi lagu "Alamak" (2025) bersama Adrian Khalif?|Rizky Febian|Mahalini|Ari Lasso|Nadin Amizah|Sering jadi latar video manis.
2Istilah belanja lewat titipan orang?|Jastip|COD|Paylater|Preloved|Singkatan jasa titip.
1Gerai tumbler kopi yang dramanya viral di KRL 2025?|Tuku|Janji Jiwa|Fore|Kenangan|Drama tumbler hilang.
3Nama bocah penari Pacu Jalur yang mendunia?|Rayyan Arkan Dikha|Farel Prayoga|Abdul Rozak|Coki Alfarizi|Asal Kuantan Singingi.
3Lagu pengiring video viral "aura farming"?|Young Black & Rich|APT.|Die With A Smile|Espresso|Lagu milik Melly Mike.
3Sutradara film Jumbo?|Ryan Adriandhy|Joko Anwar|Angga Sasongko|Ernest Prakasa|Debut film panjangnya.
3Sutradara Agak Laen: Menyala Pantiku?|Muhadkly Acho|Bene Dion|Hanung Bramantyo|Awi Suryadi|Sekuel yang tayang 2025.
3Film yang memimpin daftar terlaris Indonesia pada 2026?|Agak Laen: Menyala Pantiku|Jumbo|KKN di Desa Penari|Dilan 1990|Tembus 11 juta penonton.
3Peraih perunggu bulu tangkis Olimpiade Paris?|Gregoria Mariska Tunjung|Apriyani Rahayu|Putri KW|Jonatan Christie|Tunggal putri.
3Tanggal Prabowo dilantik sebagai presiden?|20 Oktober 2024|17 Agustus 2024|14 Februari 2024|1 Januari 2025|Berpasangan dengan Gibran.
3Kabupaten asal tradisi Pacu Jalur?|Kuantan Singingi|Kampar|Siak|Indragiri Hulu|Digelar di Sungai Kuantan.
1Jajanan bola tepung kenyal isi pedas asal Sunda?|Cireng isi|Kue cubit|Onde-onde|Klepon|Cireng terus naik kelas.
2Aplikasi pembayaran dengan satu kode QR nasional?|QRIS|BI-FAST|SNAP|GPN|Kini bisa dipakai di beberapa negara.
1Tren lari pagi bersama teman-teman disebut?|Fun run komunitas|Triathlon|Orienteering|Hiking|Klub lari tumbuh di banyak kota.
2Acara pameran tahunan Jakarta di Kemayoran?|Jakarta Fair|Indofest|IIMS Surabaya|Pasar Seni|Biasa disebut PRJ.
2Festival musik jazz tahunan besar di Jakarta?|Java Jazz|Ngayogjazz|Prambanan Jazz|Jazz Gunung|Digelar sejak 2005.
3Jumlah provinsi Indonesia sejak akhir 2022?|38|34|36|40|Bertambah lewat pemekaran Papua.
2Gerakan anak muda meramaikan salat Subuh berjemaah 2026?|Men of Fajr|Subuh Squad|Dawn Club|Fajar Run|Ramai di media sosial.
1Kamera jadul yang kembali tren untuk foto estetik?|Kamera digital saku|Kamera obscura|CCTV|Drone|Disebut tren digicam.
2Aktivitas olahraga studio dengan alat reformer yang tren?|Pilates|Yoga udara|Muay Thai|Barre dance|Ramai 2024 sampai 2026.
3Tahun Jumbo tayang di bioskop?|2025|2023|2024|2026|Tayang saat Lebaran.
`);
const Q_BANGSA=bank(`
1Dasar negara Indonesia?|Pancasila|UUD 1945|GBHN|Proklamasi|Lima sila.
1Semboyan negara Indonesia?|Bhinneka Tunggal Ika|Tut Wuri Handayani|Jalesveva Jayamahe|Merdeka atau Mati|Berbeda-beda tetapi satu.
1Tanggal Proklamasi Kemerdekaan?|17 Agustus 1945|1 Juni 1945|28 Oktober 1928|10 November 1945|Dibacakan di Jakarta.
1Pencipta lagu Indonesia Raya?|W.R. Supratman|C. Simanjuntak|Ismail Marzuki|H. Mutahar|Pertama diperdengarkan 1928.
1Lambang sila pertama?|Bintang|Rantai|Pohon beringin|Padi dan kapas|Ketuhanan Yang Maha Esa.
1Lambang sila ketiga?|Pohon beringin|Kepala banteng|Rantai|Bintang|Persatuan Indonesia.
1Lambang sila kelima?|Padi dan kapas|Bintang|Banteng|Beringin|Keadilan sosial.
1Presiden pertama Indonesia?|Soekarno|Mohammad Hatta|Soeharto|Sutan Sjahrir|Menjabat sejak 1945.
1Hari Sumpah Pemuda?|28 Oktober|20 Mei|2 Mei|22 Desember|Tahun 1928.
1Lambang negara Indonesia?|Garuda Pancasila|Elang Jawa|Banteng|Komodo|Dirancang tim pimpinan Sultan Hamid II.
1Hari Pahlawan diperingati tanggal?|10 November|17 Agustus|1 Oktober|5 Oktober|Mengenang pertempuran Surabaya.
2Lambang sila kedua?|Rantai|Bintang|Banteng|Kapas|Kemanusiaan yang adil dan beradab.
2Lambang sila keempat?|Kepala banteng|Beringin|Rantai|Padi|Kerakyatan dan musyawarah.
2Hari lahir Pancasila?|1 Juni|18 Agustus|22 Juni|1 Oktober|Pidato Soekarno 1945.
2Hari Kebangkitan Nasional?|20 Mei|2 Mei|28 Oktober|10 November|Berdirinya Budi Utomo 1908.
2Wakil presiden pertama RI?|Mohammad Hatta|Adam Malik|Sri Sultan HB IX|Umar Wirahadikusumah|Juga Bapak Koperasi.
2Penjahit bendera pusaka?|Fatmawati|Kartini|Trimurti|Inggit Garnasih|Dijahit tahun 1944-1945.
2Pengetik naskah Proklamasi?|Sayuti Melik|Sukarni|Chaerul Saleh|B.M. Diah|Di rumah Laksamana Maeda.
2Lembaga yang berwenang mengubah UUD?|MPR|DPR|DPD|Mahkamah Konstitusi|Sesuai Pasal 3 dan 37.
2Lembaga penguji undang-undang terhadap UUD?|Mahkamah Konstitusi|Mahkamah Agung|Komisi Yudisial|BPK|Putusannya final.
2Masa jabatan presiden satu periode?|5 tahun|4 tahun|6 tahun|7 tahun|Maksimal dua periode.
2Lembaga pemeriksa keuangan negara?|BPK|KPK|OJK|BPKP Daerah|BPK bebas dan mandiri.
2Warna bendera Indonesia dan artinya berani serta?|Suci|Damai|Setia|Makmur|Merah berani, putih suci.
2Lagu "Padamu Negeri" diciptakan?|Kusbini|Ismail Marzuki|C. Simanjuntak|L. Manik|Lagu wajib nasional.
2ASEAN berdiri di kota?|Bangkok|Jakarta|Manila|Singapura|Tahun 1967.
2Tokoh Indonesia pendiri ASEAN?|Adam Malik|Subandrio|Mochtar Kusumaatmadja|Ali Alatas|Menandatangani Deklarasi Bangkok.
2Hari Kesaktian Pancasila?|1 Oktober|30 September|5 Oktober|1 Juni|Setelah peristiwa 1965.
2Hari ulang tahun TNI?|5 Oktober|1 Juli|10 November|19 Desember|Berawal dari TKR 1945.
2Bahasa persatuan ditegaskan dalam?|Sumpah Pemuda|Piagam Jakarta|Dekrit 1959|Supersemar|Bahasa Indonesia.
2Ibu kota sementara RI sejak Januari 1946?|Yogyakarta|Bukittinggi|Bandung|Surakarta|Pindah demi keamanan.
2Perundingan 1949 di Den Haag?|Konferensi Meja Bundar|Linggarjati|Renville|Roem-Royen|Belanda mengakui kedaulatan.
2Asas pemilu selain Luber?|Jujur dan adil|Cepat dan murah|Terbuka dan akbar|Tertib dan aman|Disingkat Luber Jurdil.
3Pasal UUD 1945 tentang bentuk negara kesatuan?|Pasal 1|Pasal 18|Pasal 27|Pasal 33|Ayat 1: kesatuan berbentuk republik.
3Pasal UUD tentang bumi dan air dikuasai negara?|Pasal 33|Pasal 31|Pasal 34|Pasal 29|Untuk kemakmuran rakyat.
3Pasal UUD tentang hak mendapat pendidikan?|Pasal 31|Pasal 28B|Pasal 32|Pasal 34|Anggaran minimal 20 persen.
3Ketua BPUPKI?|Radjiman Wedyodiningrat|Soekarno|Soepomo|Mohammad Yamin|Dibentuk 1945.
3Berapa anggota Panitia Sembilan yang diketuai Soekarno?|9|7|11|19|Menghasilkan Piagam Jakarta.
3Tanggal UUD 1945 disahkan?|18 Agustus 1945|17 Agustus 1945|1 Juni 1945|22 Juni 1945|Disahkan PPKI.
3Tahun Dekrit Presiden kembali ke UUD 1945?|1959|1955|1950|1966|Tanggal 5 Juli.
3Tahun pemilu pertama Indonesia?|1955|1950|1959|1971|Memilih DPR dan Konstituante.
3Berapa kali UUD 1945 diamendemen?|4|2|3|5|Tahun 1999 sampai 2002.
3Deklarasi yang menegaskan Indonesia negara kepulauan?|Djuanda|Bangkok|Balibo|Bogor|Tahun 1957.
3Presiden Pemerintah Darurat RI 1948?|Sjafruddin Prawiranegara|Assaat|Amir Sjarifuddin|Sutan Sjahrir|Berkedudukan di Sumatra.
3Jumlah bulu sayap Garuda Pancasila tiap sisi?|17|8|19|45|Melambangkan tanggal 17.
3Jumlah bulu ekor Garuda?|8|17|19|45|Melambangkan bulan Agustus.
3Organisasi pemuda modern pertama 1908?|Budi Utomo|Sarekat Islam|Indische Partij|Perhimpunan Indonesia|Lahir 20 Mei.
3Pencipta lagu "Hari Merdeka"?|H. Mutahar|Kusbini|W.R. Supratman|Gesang|Juga pendiri Paskibraka.
3Tahun Indonesia menjadi anggota PBB?|1950|1945|1949|1955|Anggota ke-60.
2Lagu kebangsaan pertama kali diperdengarkan pada?|Kongres Pemuda II 1928|Proklamasi 1945|Sidang BPUPKI|Asian Games 1962|Dimainkan dengan biola.
3Rumah tempat naskah Proklamasi dirumuskan milik?|Laksamana Maeda|Jenderal Imamura|Djiaw Kie Siong|Ahmad Subardjo|Di Jalan Imam Bonjol.
`);
// IPA kelas 6 SD sampai 8 SMP (untuk penjara)
const Q_IPA=bank(`
1Proses tumbuhan membuat makanan?|Fotosintesis|Respirasi|Transpirasi|Fermentasi|Butuh cahaya, air, dan CO2.
1Organ pemompa darah?|Jantung|Paru-paru|Hati|Ginjal|Memompa ke seluruh tubuh.
1Gas yang kita hirup untuk bernapas?|Oksigen|Nitrogen|Karbon dioksida|Hidrogen|Dipakai sel untuk energi.
1Rumus kimia air?|H2O|CO2|O2|NaCl|Dua hidrogen satu oksigen.
1Planet terdekat dari Matahari?|Merkurius|Venus|Mars|Bumi|Orbitnya paling kecil.
1Satuan gaya?|Newton|Joule|Watt|Pascal|Disingkat N.
1Perubahan es menjadi air?|Mencair|Menguap|Membeku|Menyublim|Padat ke cair.
1Bagian tumbuhan penyerap air?|Akar|Daun|Bunga|Buah|Lewat rambut akar.
2Rumus kimia garam dapur?|NaCl|KCl|CaCO3|NaOH|Natrium klorida.
2Bagian sel tempat respirasi?|Mitokondria|Ribosom|Vakuola|Kloroplas|Penghasil energi.
2pH larutan netral?|7|0|1|14|Air murni netral.
2Benda bermassa 2 kg dipercepat 3 m/s². Gayanya?|6 N|5 N|1,5 N|9 N|F = m × a.
2Jarak 120 m ditempuh 20 s. Kecepatannya?|6 m/s|5 m/s|8 m/s|10 m/s|v = s / t.
2Perubahan gas menjadi padat?|Mengkristal|Mengembun|Menguap|Melebur|Contohnya pembentukan salju.
2Enzim di mulut pengurai amilum?|Amilase|Pepsin|Lipase|Tripsin|Ada di air liur.
2Lapisan pelindung dari sinar UV?|Ozon|Troposfer|Nitrogen|Awan|Ada di stratosfer.
3Nomor atom karbon?|6|8|12|14|Punya 6 proton.
3Tekanan 100 N pada luas 2 m²?|50 Pa|200 Pa|102 Pa|98 Pa|P = F / A.
3Usaha gaya 10 N sejauh 5 m?|50 J|15 J|2 J|5 J|W = F × s.
3Jaringan pengangkut air pada tumbuhan?|Xilem|Floem|Epidermis|Kambium|Floem membawa hasil fotosintesis.
3Simbol kimia unsur besi?|Fe|Be|B|F|Dari kata Latin ferrum.
3Massa 500 g, volume 250 cm³. Massa jenisnya?|2 g/cm³|0,5 g/cm³|750 g/cm³|1,25 g/cm³|Massa dibagi volume.
`);
// matematika dibuat acak supaya tidak bisa dihafal
function mathQ(r){const n=(a,b)=>a+Math.floor(r()*(b-a+1));let q,a,e;
 switch(n(0,5)){
  case 0:{const x=n(2,9),y=n(3,12),z=n(5,30);q=`Berapa ${x} × ${y} + ${z}?`;a=x*y+z;e='Kalikan dulu, lalu tambah.';break;}
  case 1:{const x=n(2,12),m=n(2,9),b=n(1,20);q=`Jika ${m}x + ${b} = ${m*x+b}, maka x = ?`;a=x;e=`x = (${m*x+b} − ${b}) ÷ ${m}`;break;}
  case 2:{const p=[10,20,25,50,75][n(0,4)],v=n(2,12)*20;q=`${p}% dari ${v} adalah?`;a=v*p/100;e=`${p}/100 × ${v}`;break;}
  case 3:{const p=n(6,20),l=n(3,12);q=`Luas persegi panjang ${p} cm × ${l} cm (cm²)?`;a=p*l;e='Luas = panjang × lebar.';break;}
  case 4:{const x=n(3,12),y=n(2,9);q=`Berapa ${x}² − ${y}²?`;a=x*x-y*y;e=`${x*x} − ${y*y}`;break;}
  default:{const x=n(-15,15),y=n(2,20);q=`Berapa (${x}) − ${y}?`;a=x-y;e='Mengurangi berarti geser ke kiri.';}}
 const s=new Set([a]);while(s.size<4)s.add(a+(n(0,1)?1:-1)*n(1,9));
 const o=[q,...[...s].map(String),e];o.lvl=2;return o;}

const CHANCE_RAW=`Tiket promo tengah malam. Maju ke START.|goto|0
Nonton konser di ibu kota. Maju ke Jakarta.|city|Jakarta
Liburan dadakan. Maju ke Denpasar.|city|Denpasar
Kejar penerbangan. Maju ke bandara atau pelabuhan terdekat.|nearair
Dompet ketinggalan. Mundur 3 kotak.|back|3
Terjaring razia besar. Langsung ke penjara.|jail
Kenalan orang dalam. Simpan kartu Bebas Penjara.|card
Kontenmu viral. Terima 100.|money|100
Kena tilang. Bayar 50.|money|-50
Ulang tahunmu, kamu yang traktir. Bayar 20 ke tiap pemain.|each|-20
Kamu diundang ke acara TV. Maju ke Panggung Kuis.|goto|44
Musim renovasi. Bayar 20 per rumah dan 60 per hotel.|repair
Ikut Pacu Jalur. Maju ke Pekanbaru.|city|Pekanbaru
Kulineran pempek. Maju ke Palembang.|city|Palembang
Wisuda teman di Jogja. Maju ke Yogyakarta.|city|Yogyakarta
Diving di Bunaken. Maju ke Manado.|city|Manado
Lihat komodo. Maju ke Labuan Bajo.|city|Labuan Bajo
Proyek di Surabaya. Maju ke Surabaya.|city|Surabaya
Nonton MotoGP. Maju ke Mataram.|city|Mataram
Mudik mendadak. Maju ke Medan.|city|Medan
GPS ngaco. Mundur 2 kotak.|back|2
Jalan ditutup karnaval. Mundur 4 kotak.|back|4
Salah naik kereta. Mundur 5 kotak.|back|5
Mampir ngopi. Mundur 1 kotak.|back|1
Menang give away. Terima 60.|money|60
Jastipmu laris. Terima 80.|money|80
Jualan thrift untung. Terima 45.|money|45
Dapat endorse sambal. Terima 90.|money|90
Juara turnamen padel. Terima 70.|money|70
Nemu uang di jaket lama. Terima 20.|money|20
Ban bocor di tol. Bayar 25.|money|-25
HP jatuh ke kloset. Bayar 70.|money|-70
Checkout tengah malam. Bayar 40.|money|-40
Tiket konser kena calo. Bayar 60.|money|-60
Salah transfer. Bayar 35.|money|-35
Parkir liar diderek. Bayar 45.|money|-45
Kalah taruhan tebak skor. Traktir 15 tiap pemain.|each|-15
Patungan kado dibalikin. Terima 10 dari tiap pemain.|each|10
Kamu jadi panitia reuni. Terima 15 dari tiap pemain.|each|15
Lupa bayar makan bareng. Bayar 10 ke tiap pemain.|each|-10
Teman baik menitip kartu. Simpan Bebas Penjara.|card
Bantu pak RT, dapat surat sakti. Simpan Bebas Penjara.|card
Atap bocor semua. Bayar 15 per rumah dan 45 per hotel.|repair
Cuan dari saldo lama. Terima 55.|money|55
Kabur dari kondangan tanpa amplop? Bayar 30.|money|-30
Konten masakmu ditonton jutaan. Terima 120.|money|120
Ketinggalan kapal. Maju ke bandara atau pelabuhan terdekat.|nearair
Promo naik kapal. Maju ke bandara atau pelabuhan terdekat.|nearair
Healing ke ujung barat. Maju ke Banda Aceh.|city|Banda Aceh
Tugas ke timur. Maju ke Jayapura.|city|Jayapura`;
const FUND_RAW=`Arisanmu keluar. Terima 100.|money|100
THR cair. Terima 75.|money|75
Cashback belanja. Terima 25.|money|25
Bayar iuran keamanan 20.|money|-20
Servis AC di rumah. Bayar 40.|money|-40
Jajan kebablasan. Bayar 30.|money|-30
Menang lomba 17-an. Terima 50.|money|50
Jual kambing kurban. Terima 90.|money|90
Uang kos bulan ini. Bayar 60.|money|-60
Dapat beasiswa. Terima 110.|money|110
Sumbangan bencana. Bayar 35.|money|-35
Panen mangga. Terima 30.|money|30
Deviden koperasi. Terima 65.|money|65
Berobat flu. Bayar 25.|money|-25
Kondangan beruntun. Bayar 45.|money|-45
Lomba karaoke RT. Terima 40.|money|40
Celengan ayam dipecah. Terima 55.|money|55
Restitusi pajak cair. Terima 85.|money|85
Listrik melonjak. Bayar 50.|money|-50
Air ledeng nunggak. Bayar 20.|money|-20
Honor jadi MC. Terima 70.|money|70
Ongkos kirim nyasar. Bayar 15.|money|-15
Kembalian belanja. Terima 15.|money|15
Juara cerdas cermat. Terima 95.|money|95
Beli seragam panitia. Bayar 30.|money|-30
Warisan sepeda tua dijual. Terima 60.|money|60
Ganti kaca tetangga. Bayar 55.|money|-55
Uang lembur. Terima 80.|money|80
Ulang tahunmu. Terima 10 dari tiap pemain.|each|10
Halalbihalal, dapat 15 dari tiap pemain.|each|15
Kamu kalah suit. Traktir 10 tiap pemain.|each|-10
Syukuran rumah. Bayar 15 ke tiap pemain.|each|-15
Jual tiket nobar. Terima 20 dari tiap pemain.|each|20
Pinjam charger sampai rusak. Bayar 10 tiap pemain.|each|-10
Perbaikan jalan kampung. Bayar 20 per rumah dan 50 per hotel.|repair
Cat ulang serentak. Bayar 10 per rumah dan 40 per hotel.|repair
Surat bebas dari kelurahan. Simpan Bebas Penjara.|card
Jadi relawan teladan. Simpan Bebas Penjara.|card
Salah sangka warga. Langsung ke penjara.|jail
Gotong royong selesai, pulang lewat START.|goto|0
Acara adat di Padang. Maju ke Padang.|city|Padang
Pesta Kesenian. Maju ke Denpasar.|city|Denpasar
Festival Losari. Maju ke Makassar.|city|Makassar
Asia Afrika Festival. Maju ke Bandung.|city|Bandung
Dugderan. Maju ke Semarang.|city|Semarang
Pesta durian di Pontianak. Maju ke Pontianak.|city|Pontianak
Undangan Panggung Kuis. Maju ke sana.|goto|44
Istirahat dulu, mundur 2 kotak.|back|2
Antre sembako, mundur 3 kotak.|back|3
Rapat RT dekat terminal. Maju ke bandara atau pelabuhan terdekat.|nearair`;
const cardList=s=>s.split('\n').map(l=>{const [t,f,v]=l.split('|');return [t,f,v==null?undefined:f=='city'?v:+v];});
const CHANCE=cardList(CHANCE_RAW),FUND=cardList(FUND_RAW);

// BUNYI LUCU, disintesis langsung (tanpa file audio)
let AC=null,muted=false;try{muted=localStorage.getItem('jr_mute')=='1';}catch(e){}
function audio(){if(muted||typeof window=='undefined')return null;const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=AC||new C();if(AC.state=='suspended')AC.resume();return AC;}
document.addEventListener&&document.addEventListener('pointerdown',()=>audio());
function tone(f,to,dur,type='square',vol=.12,at=0){const a=audio();if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02);}
function noise(dur,freq,vol=.2,at=0){const a=audio();if(!a)return;const t=a.currentTime+at,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=freq;g.gain.value=vol;s.connect(f).connect(g).connect(a.destination);s.start(t);}
const seq=(notes,step,dur,type,vol)=>notes.forEach((f,i)=>f&&tone(f,f,dur,type,vol,i*step));
const SFX={
 rattle:()=>{noise(.05,1500+Math.random()*2500,.35);tone(200+Math.random()*300,120,.05,'triangle',.08);},
 thud:()=>{tone(180,45,.22,'sine',.4);noise(.12,600,.4);},
 clack:n=>{noise(.035,2600+Math.random()*1200,.55*n);tone(420+Math.random()*160,170,.05,'triangle',.22*n);},
 hop:()=>tone(260+Math.random()*60,620,.11,'sine',.14),
 bike:()=>{tone(1800,1800,.06,'sine',.08);tone(2200,2200,.08,'sine',.08,.07);},
 motor:()=>{tone(70,160,.18,'sawtooth',.1);},
 heli:()=>{for(let i=0;i<3;i++)noise(.05,220,.5,i*.07);},
 horn:()=>{tone(415,415,.14,'square',.1);tone(330,330,.14,'square',.1);tone(415,415,.3,'square',.1,.2);tone(330,330,.3,'square',.1,.2);},
 coins:()=>{for(let i=0;i<7;i++)tone(1400+Math.random()*900,2600,.07,'triangle',.11,i*.065);},
 kaching:()=>{noise(.08,3000,.3);tone(1568,1568,.35,'triangle',.16,.08);tone(2093,2093,.45,'triangle',.14,.16);},
 tada:()=>{seq([523,659,784],.09,.14,'square',.09);tone(1046,1046,.5,'square',.1,.27);},
 wahwah:()=>{[[311,293],[293,277],[277,262],[262,180]].forEach(([a,b],i)=>tone(a,b,i==3?.6:.22,'sawtooth',.11,i*.26));},
 sad:()=>{tone(400,90,.7,'sawtooth',.12);},
 siren:()=>{for(let i=0;i<4;i++){tone(600,900,.18,'square',.08,i*.36);tone(900,600,.18,'square',.08,i*.36+.18);}},
 fanfare:()=>{seq([392,392,392,523,0,466,523,659],.12,.16,'square',.09);},
 gavel:()=>{for(let i=0;i<3;i++){noise(.06,900,.7,i*.18);tone(220,80,.1,'sine',.35,i*.18);}SFX.later(SFX.kaching,600);},
 shuffle:()=>{for(let i=0;i<14;i++)noise(.04,2500+i*120,.3,i*.085);},
 flip:()=>{tone(300,1200,.18,'sine',.16);noise(.1,4000,.25);},
 ding:()=>{tone(880,880,.18,'triangle',.18);tone(1320,1320,.4,'triangle',.16,.14);},
 tick:()=>tone(1000,1000,.04,'square',.09),
 beat:n=>{const v=n<=3?.5:.32;tone(95,42,.16,'sine',v);tone(80,38,.18,'sine',v*.8,.17);tone(500+(5-n)*110,500+(5-n)*110,.09,'square',n<=3?.09:.05);},
 blip:n=>tone(400+(n||0)%24*40,700+(n||0)%24*40,.09,'square',.09),
 boing:()=>{tone(150,500,.12,'sine',.2);tone(500,200,.25,'sine',.16,.12);},
 laugh:()=>{for(let i=0;i<6;i++)tone(620-i*35,480-i*35,.09,'sawtooth',.09,i*.11);},
 scream:()=>tone(500,1700,.5,'sawtooth',.09),
 clap:()=>{for(let i=0;i<6;i++)noise(.05,1800,.55,i*.1+Math.random()*.03);},
 later:(f,ms)=>setTimeout(f,ms),
};
function sfx(name,a){if(muted||!SFX[name])return;try{SFX[name](a);}catch(e){}}
const EMOSFX={'😂':'laugh','🔥':'boing','😱':'scream','👏':'clap','💸':'coins','🙏':'ding'};

// MESIN ATURAN (dipegang host)
const FIRSTDICE=6,HAND=6; // jumlah dadu di putaran pertama, jumlah kartu pilihan
const START_CASH=50, SALARY=200, FINE=50, N=BOARD.length;
const COLORS=['#ff5a5f','#2f9bff','#22c55e','#f59e0b','#a855f7','#14b8a6'];
let RNG=Math.random;
const rint=n=>Math.floor(RNG()*n);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rint(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
function newGame(seats,opts={}){
 const G={map:MAP.id,players:seats.map((s,i)=>({name:s.name,bot:!!s.bot,color:COLORS[i],cash:START_CASH,pos:0,veh:0,jail:0,jailAsked:false,cards:0,out:false,spent:0,disc:false,lap:0})),
  props:{},turn:0,phase:'roll',seq:0,dice:null,rn:0,bonus:0,doubles:0,again:false,round:1,fest:null,festNext:rint(6),
  auction:null,quiz:null,quizRes:null,debt:null,trade:null,offered:false,log:[],mv:[],mvn:0,pop:{n:0},winner:null,
  limit:opts.minutes==null?45:opts.minutes, elapsed:0, fx:[], fxn:0};
 G._={used:{},city:{},hand:null,ans:null,exp:''};G.built=false;G.disc=null;G.pick=null;
 log(G,`Permainan dimulai. Giliran ${G.players[0].name}.`);return G;}
function log(G,t){G.log.push(t);if(G.log.length>30)G.log.shift();}
function emit(G,e){e.n=G.fxn=(G.fxn||0)+1;e.mv=G.mvn;(G.fx||(G.fx=[])).push(e);if(G.fx.length>14)G.fx.shift();}
const payFx=(G,from,to,amt)=>{if(amt>0)emit(G,{type:'pay',from,to,amt});};
function gain(G,p,amt){G.players[p].cash+=amt;payFx(G,null,p,amt);}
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
 P.cash-=amt;if(to!=null)G.players[to].cash+=amt;payFx(G,p,to==null?null:to,amt);
 if(P.cash<0){P.owes=to==null?null:to;}}
const onTile=(G,p,i)=>G.phase=='end'&&G.turn===p&&G.players[p].pos===i&&!G.built;
function mayBuild(G,p,i){const t=BOARD[i];if(t.type!='city'||owner(G,i)!==p)return false;const h=houses(G,i);
 return h<3&&(onTile(G,p,i)||(fullGroup(G,p,t.group)&&groupTiles(t.group).every(k=>houses(G,k)>=h)));}
function canBuild(G,p,i){return mayBuild(G,p,i)&&G.players[p].cash>=buildCost(i);}
const mates=(G,p,i)=>groupTiles(BOARD[i].group).filter(k=>owner(G,k)===p);
function canSellB(G,p,i){const t=BOARD[i];const h=houses(G,i);return t.type=='city'&&owner(G,i)===p&&h>0&&(!fullGroup(G,p,t.group)||groupTiles(t.group).every(k=>houses(G,k)<=h));}
function canSellP(G,p,i){const t=BOARD[i];return owner(G,i)===p&&(t.type!='city'||mates(G,p,i).every(k=>houses(G,k)==0));}
function rentAt(G,i,h){const t=BOARD[i],base=Math.round(t.price/10);let r=h?base*MULT[h]:base*(fullGroup(G,owner(G,i),t.group)?2:1);if(G.fest&&G.fest.side===t.side)r*=2;return r;}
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
 P.cash=0;P.out=true;P.veh=0;P.spent=0;log(G,`💥 ${P.name} bangkrut.`);emit(G,{type:'banner',icon:'💥',title:'Bangkrut!',sub:P.name});pop(G,'Bangkrut',`${P.name} tersingkir dari permainan.`,'💥');}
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
  if(G.round%4==0){G.fest={side:G.festNext};emit(G,{type:'banner',icon:'🎉',title:'Festival Daerah!',sub:'Sisi '+BOARD[G.festNext*11].name+': sewa dobel'});G.festNext=rint(6);log(G,`🎉 Festival Daerah di sisi ${BOARD[G.fest.side*11].name}. Sewa dobel.`);}
  else if(G.round%4==3)log(G,`📣 Ronde depan Festival di sisi ${BOARD[G.festNext*11].name}.`);}
 G.built=false;G.turn=n;G.players[n].jailAsked=false;G.disc=null;G.phase='roll';G.doubles=0;G.again=false;G.dice=null;G.bonus=0;G.offered=false;G.quizRes=null;}
function toJail(G){const P=G.players[G.turn],from=P.pos;P.pos=11;P.jail=1;P.jailAsked=false;G.again=false;G.doubles=0;
 moveEv(G,from,11,null,true);emit(G,{type:'banner',icon:'🚔',title:'Masuk Penjara!',sub:P.name});log(G,`🚔 ${P.name} masuk penjara.`);pop(G,'Masuk penjara','Keluar dengan bayar 50, kartu, dadu kembar, atau kuis.','🚔');}
function moveEv(G,from,to,dir,jump){G.mv.push({n:++G.mvn,p:G.turn,from,to,dir,jump:!!jump});if(G.mv.length>4)G.mv.shift();}
function walk(G,steps){const P=G.players[G.turn],from=P.pos,to=((from+steps)%N+N)%N;
 const passed=steps>0&&from+steps>=N;if(passed)passStart(G,P);
 P.pos=to;moveEv(G,from,to,steps>0?1:-1);arrive(G,passed);}
function passStart(G,P){P.lap++;gain(G,G.players.indexOf(P),SALARY);log(G,`${P.name} lewat START, +${SALARY}.`);}
// kendaraan hanya ditawarkan saat melewati START
function arrive(G,passed,mult){const c=upCost(G,G.turn);if(passed&&c!=null){G.pend=mult||0;G.phase='vehicle';return;}land(G,mult);}
const RANGE=[null,[20,40],[40,70],[70,120]],PCT=[0,6,9,10];
const lvlOf=(b,n)=>b.map(x=>{const p=x.slice();p.lvl=n;return p;});
const GEO=()=>[...lvlOf(MAP.easy,1),...lvlOf(MAP.hard,3)];
function draw(G,key,len){let st=G._.used[key];if(!st||!st.length)st=G._.used[key]=shuffle([...Array(len).keys()]);return st.pop();}
function ask(G,kind,row,lvl){const opts=shuffle(row.slice(1,5));G._.ans=opts.indexOf(row[1]);G._.exp=row[5]||'';
 let reward=0,penalty=0;
 if(kind!='jail'&&kind!='disc'){const [a,b]=RANGE[lvl];reward=Math.round((a+rint(b-a+1))/5)*5;if(kind=='stage')reward*=2;penalty=Math.round(reward/2);}
 G.quiz={q:row[0],opts,kind,lvl,reward,penalty,pct:kind=='disc'?PCT[lvl]:0,n:(G.quiz&&G.quiz.n||0)+1};G.quizRes=null;G.phase='quiz';}
function startQuiz(G,kind){
 if(kind=='jail'){if(RNG()<.5){const r=mathQ(RNG);return ask(G,kind,[r[0],r[1],r[2],r[3],r[4],r[5]],2);}const r=Q_IPA[draw(G,'ipa',Q_IPA.length)];return ask(G,kind,r,r.lvl);}
 if(kind=='disc'){const list=MAP.cityq[BOARD[G.disc.tile].name],lv=G.disc.step+1,pool=lv==1?[0,1]:lv==2?[2,3]:[4],used=G._.city;
  let free=pool.filter(k=>!used[G.disc.tile+':'+k]);if(!free.length){pool.forEach(k=>delete used[G.disc.tile+':'+k]);free=pool;}
  const k=free[rint(free.length)];used[G.disc.tile+':'+k]=1;return ask(G,kind,list[k],lv);}
 const b=kind=='stage'?GEO():MAP[kind],r=b[draw(G,kind,b.length)];ask(G,kind,r,r.lvl);}
const buyPrice=(G,i)=>{const t=BOARD[i];return G.disc&&G.disc.tile===i?Math.round(t.price*(100-G.disc.pct)/100):t.price;};
function desc(G,i){const t=BOARD[i],o=owner(G,i);
 if(t.type=='city'){const b=Math.round(t.price/10);return `${t.fest}. Harga ${t.price}, sewa ${b} (grup lengkap ${b*2}), rumah ${b*3}/${b*7}, hotel ${b*12}. Bangun ${buildCost(i)} per tingkat.`+(o!=null?` Milik ${G.players[o].name}, sewa sekarang ${rentOf(G,i)}.`:' Belum ada pemilik. Jawab 3 soal untuk diskon sampai 25%.');}
 if(t.type=='air')return `${t.desc||((t.icon=='⚓'?'Pelabuhan':'Bandara')+' di '+t.loc)}. Harga 150. Sewa 25, 50, 100, 200 sesuai jumlah yang dimiliki.`+(o!=null?` Milik ${G.players[o].name}.`:'');
 if(t.type=='util')return `Harga 100. Sewa 4× dadu, atau 10× kalau punya dua.`+(o!=null?` Milik ${G.players[o].name}.`:'');
 return {start:`Lewat atau berhenti di sini dapat ${SALARY} dan bisa beli kendaraan.`,jail:'Hanya lewat. Santai saja.',showroom:'Dapat voucher diskon 50% untuk beli kendaraan saat lewat START.',free:'Istirahat. Tidak terjadi apa-apa.',stage:MAP.stageDesc,gojail:'Langsung ke penjara.',chance:'Pilih 1 dari 6 kartu Kesempatan.',fund:'Pilih 1 dari 6 kartu Dana Umum.',tax:`Bayar ${t.price} ke bank.`,quiz:'Jawab soal. Makin susah, hadiahnya makin besar.'}[t.type];}
function land(G,mult){
 const p=G.turn,P=G.players[p],i=P.pos,t=BOARD[i];
 pop(G,t.name,desc(G,i),t.icon||'🏙️',t.type=='city'?GROUPS[t.group][0]:null);
 if(['city','air','util'].includes(t.type)){
  const o=owner(G,i);
  if(o==null){if(!P.lap){G.pop.text='Putaran pertama belum bisa beli. Lewati START dulu. '+(t.fest||'');return after(G);}G.disc=null;if(P.cash>=(t.type=='city'?Math.ceil(t.price*.75):t.price)){G.phase='buy';return;}startAuction(G,i);return;}
  if(o!==p){let r=rentOf(G,i,G.dice?G.dice[0]+G.dice[1]:7);if(mult)r*=mult;emit(G,{type:'rent',p,to:o,amt:P.lap?r:Math.max(0,Math.min(r,P.cash)),tile:i,h:houses(G,i),full:t.type=='city'&&fullGroup(G,o,t.group),fest:!!(G.fest&&G.fest.side===t.side)});charge(G,p,r,o);log(G,`${P.name} bayar sewa ${r} ke ${G.players[o].name} (${t.name}).`);G.pop.text=`Bayar sewa ${r} ke ${G.players[o].name}. ${t.fest||''}`;}
  return after(G);}
 if(t.type=='tax'){charge(G,p,t.price);log(G,`${P.name} bayar pajak ${t.price}.`);return after(G);}
 if(t.type=='gojail'){toJail(G);return after(G);}
 if(t.type=='quiz')return startQuiz(G,t.sub);
 if(t.type=='stage')return startQuiz(G,'stage');
 if(t.type=='showroom'){P.disc=true;return after(G);}
 if(t.type=='chance'||t.type=='fund')return drawCard(G,t.type);
 after(G);}
function drawCard(G,kind){
 const deck=kind=='chance'?MAP.chance:MAP.fund;
 const ids=new Set();while(ids.size<HAND)ids.add(draw(G,kind,deck.length));G._.hand=[...ids].map(i=>deck[i]);G.pick={kind,n:HAND};G.phase='pick';}
function pickCard(G,k){
 const kind=G.pick.kind,hand=G._.hand,[text,fx,v]=hand[k],p=G.turn,P=G.players[p],title=kind=='chance'?'Kesempatan':'Dana Umum',icon=kind=='chance'?'❓':'🎁';
 log(G,`${title}: ${text}`);emit(G,{type:'card',kind,p,k,texts:hand.map(c=>c[0])});G.pick=null;G._.hand=null;G.phase='end';
 const card=()=>pop(G,title,text,icon);
 const go=idx=>{const steps=(idx-P.pos+N)%N;walk(G,steps);G.pop.text=text+' → '+G.pop.text;};
 if(fx=='goto')return go(v);
 if(fx=='city')return go(BOARD.findIndex(t=>t.name==v));
 if(fx=='nearair'){let k=P.pos;do{k=(k+1)%N;}while(BOARD[k].type!='air');const steps=(k-P.pos+N)%N,from=P.pos;const passed=from+steps>=N;if(passed)passStart(G,P);P.pos=k;moveEv(G,from,k,1);return arrive(G,passed,2);}
 if(fx=='back'){walk(G,-v);G.pop.text=text+' → '+G.pop.text;return;}
 if(fx=='jail'){toJail(G);G.pop.text=text;return after(G);}
 card();
 if(fx=='card')P.cards++;
 else if(fx=='money'){if(v>0)gain(G,p,v);else charge(G,p,-v);}
 else if(fx=='each'){for(const i of alive(G)){if(i===p)continue;if(v<0)charge(G,p,-v,i);else charge(G,i,v,p);}}
 else if(fx=='repair'){let c=0;for(const k in G.props)if(G.props[k].o===p){const h=G.props[k].h;c+=h==3?60:h*20;}if(c)charge(G,p,c);}
 after(G);}
// buka di 60% harga; yang menolak beli tidak boleh ikut
function startAuction(G,i,excl){const open=Math.ceil(BOARD[i].price*.6);G.auction={tile:i,bid:open,high:null,passed:alive(G).filter(k=>!G.players[k].lap||G.players[k].cash<open||k===excl)};G._.amax={};G.phase='auction';log(G,`🔨 Lelang ${BOARD[i].name}, buka ${open}.`);auctionCheck(G);}
function endAuction(G){const a=G.auction;
 if(a.high!=null){G.players[a.high].cash-=a.bid;payFx(G,a.high,null,a.bid);emit(G,{type:'banner',icon:'🔨',title:'Terjual '+a.bid+'!',sub:BOARD[a.tile].name+' untuk '+G.players[a.high].name});G.props[a.tile]={o:a.high,h:0};log(G,`🔨 ${G.players[a.high].name} menang lelang ${BOARD[a.tile].name} (${a.bid}).`);}
 else log(G,`${BOARD[a.tile].name} tidak ada yang menawar.`);
 G.auction=null;after(G);}
function auctionCheck(G){const a=G.auction;const rest=alive(G).filter(i=>!a.passed.includes(i)&&i!==a.high);if(!rest.length)endAuction(G);}
function quizAnswer(G,choice){
 const p=G.turn,P=G.players[p],q=G.quiz,ok=choice===G._.ans,right=q.opts[G._.ans],exp=G._.exp;
 G.quizRes={n:G.seq,ok,choice,correct:G._.ans};
 const gainTxt=q.kind=='jail'?(ok?'Bebas dari penjara!':'Coba lagi giliran depan'):q.kind=='disc'?(ok?`Diskon +${q.pct}%`:'Tidak dapat diskon'):(ok?`+${q.reward}`:`-${q.penalty}`);
 emit(G,{type:'answer',p,ok,q:q.q,right,exp,text:gainTxt,late:choice==null});
 if(q.kind=='disc'){if(ok)G.disc.pct+=q.pct;G.disc.step++;
  if(G.disc.step<3)return startQuiz(G,'disc');
  G.quiz=null;G.phase='buy';log(G,`🎓 ${P.name} dapat diskon ${G.disc.pct}%.`);return;}
 G.quiz=null;
 if(q.kind=='jail'){if(ok){P.jail=0;log(G,`🎓 ${P.name} bebas lewat kuis.`);}G.phase='roll';return;}
 if(ok){gain(G,p,q.reward);log(G,`🎯 ${P.name} benar, +${q.reward}.`);}
 else{charge(G,p,q.penalty);log(G,`🎯 ${P.name} salah, -${q.penalty}.`);}
 after(G);}
function upCost(G,p){const P=G.players[p];if(P.veh>=4)return null;const c=VEH[P.veh+1].cost;return P.disc?c/2:c;}
function doRoll(G){
 const P=G.players[G.turn],a=1+rint(6),b=1+rint(6),v=P.veh?VEH[P.veh].faces[rint(6)]:null;
 const x=P.lap?[]:Array.from({length:FIRSTDICE-2},()=>1+rint(6)),c=x.join('+'),sum=a+b+x.reduce((s,n)=>s+n,0);G.dice=[a,b,v,...x];G.rn++;const dbl=a==b;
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
  case 'payJail': if(!mine||ph!='roll'||!P.jail||P.cash<FINE)return false; P.cash-=FINE;payFx(G,seat,null,FINE);P.jail=0;log(G,`${P.name} bayar ${FINE} dan bebas.`);break;
  case 'cardJail': if(!mine||ph!='roll'||!P.jail||!P.cards)return false; P.cards--;P.jail=0;log(G,`${P.name} pakai kartu bebas.`);break;
  case 'quizJail': if(!mine||ph!='roll'||!P.jail||P.jailAsked)return false; P.jailAsked=true;G.seq++;startQuiz(G,'jail');return true;
  case 'discQuiz': if(!mine||ph!='buy'||BOARD[P.pos].type!='city'||G.disc)return false; G.seq++;G.disc={tile:P.pos,pct:0,step:0};startQuiz(G,'disc');return true;
  case 'buy': {if(!mine||ph!='buy'||P.cash<buyPrice(G,P.pos))return false;const t=BOARD[P.pos],cost=buyPrice(G,P.pos);G.disc=null;P.cash-=cost;payFx(G,seat,null,cost);G.props[P.pos]={o:seat,h:0};log(G,`🏠 ${P.name} beli ${t.name} (${cost}).`);G.seq++;after(G);return true;}
  case 'skip': if(!mine||ph!='buy')return false; G.seq++;{const could=P.cash>=buyPrice(G,P.pos);G.disc=null;startAuction(G,P.pos,could?seat:undefined);}return true;
  case 'bid': {const a=G.auction;if(ph!='auction'||a.passed.includes(seat)||a.high===seat||!(a.high==null?[0,1,2,5]:[1,2,5]).includes(m.inc))return false;const nb=a.bid+m.inc;if(nb>P.cash)return false;a.bid=nb;a.high=seat;G.seq++;
    for(const k of alive(G))if(k!==seat&&!a.passed.includes(k)&&G.players[k].cash<nb+1)a.passed.push(k);auctionCheck(G);return true;}
  case 'pass': {const a=G.auction;if(ph!='auction'||a.passed.includes(seat)||a.high===seat)return false;a.passed.push(seat);G.seq++;auctionCheck(G);return true;}
  case 'pick': if(!mine||ph!='pick'||!Number.isInteger(m.k)||!G._.hand[m.k])return false; G.seq++;pickCard(G,m.k);return true;
  case 'answer': if(!mine||ph!='quiz'||(m.n!=null&&m.n!==G.quiz.n))return false; // n: ketukan dobel tidak menjawab soal berikutnya
    G.seq++;quizAnswer(G,m.choice);return true;
  case 'end': if(!mine||ph!='end')return false; G.seq++; if(G.again&&!P.jail){G.built=false;G.phase='roll';G.again=false;G.dice=null;log(G,`🎲 Dadu kembar! ${P.name} jalan lagi.`);emit(G,{type:'banner',icon:'🎲',title:'Dadu kembar!',sub:P.name+' jalan lagi'});}else nextTurn(G);return true;
  case 'build': if(!manage||ph=='debt'||!okTile||!canBuild(G,seat,i))return false; P.cash-=buildCost(i);payFx(G,seat,null,buildCost(i));if(P.pos===i&&G.phase=='end')G.built=true;G.props[i].h++;{const h=G.props[i].h,what=h==3?'Hotel':'Rumah ke-'+h;log(G,`🏗️ ${P.name} bangun ${what} di ${BOARD[i].name}. Sewa jadi ${rentOf(G,i)}.`);emit(G,{type:'banner',icon:h==3?'🏨':'🏠',title:what+' dibangun!',sub:BOARD[i].name+' · sewa jadi '+rentOf(G,i)});}break;
  case 'sellB': if(!manage||!okTile||!canSellB(G,seat,i))return false; sellBuilding(G,seat,i);break;
  case 'sellP': if(!manage||!okTile||!canSellP(G,seat,i))return false; sellProp(G,seat,i);log(G,`${P.name} menjual ${BOARD[i].name}.`);break;
  case 'vehNo': if(!mine||ph!='vehicle')return false; G.seq++;emit(G,{type:'veh',p:seat,level:0});land(G,G.pend);return true;
  case 'vehUp': {if(!mine||ph!='vehicle')return false;const c=upCost(G,seat);if(c==null||P.cash<c)return false;P.cash-=c;emit(G,{type:'veh',p:seat,level:P.veh+1});payFx(G,seat,null,c);P.veh++;P.spent+=VEH[P.veh].cost;P.disc=false;log(G,`${VEH[P.veh].icon} ${P.name} sekarang pakai ${VEH[P.veh].name}.`);G.seq++;land(G,G.pend);return true;}
  case 'vehDown': if(!manage||!P.veh)return false; sellVehicle(G,seat);break;
  case 'auto': if(!mine||ph!='debt')return false; autoRaise(G,seat);break;
  case 'offer': {if(!mine||(ph!='roll'&&ph!='end')||G.offered||!okTile)return false;const o=owner(G,i),amt=Math.floor(+m.amount);
    if(!P.lap||o==null||o===seat||!canSellP(G,o,i)||!(amt>0)||amt>P.cash)return false;
    G.trade={from:seat,to:o,tile:i,amount:amt,prev:ph};G.phase='trade';G.offered=true;log(G,`🤝 ${P.name} menawar ${BOARD[i].name} ${amt}.`);break;}
  case 'accept': case 'reject': {const t=G.trade;if(ph!='trade'||seat!==t.to)return false;
    if(m.type=='accept'){G.players[t.from].cash-=t.amount;P.cash+=t.amount;payFx(G,t.from,seat,t.amount);G.props[t.tile]={o:t.from,h:0};log(G,`✅ ${P.name} setuju menjual ${BOARD[t.tile].name}.`);}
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
  case 'pick': act(G,s,{type:'pick',k:rint(G._.hand.length)});break;
  case 'auction': G.seq++;endAuction(G);break;
  case 'trade': act(G,G.trade.to,{type:'reject'});break;
  case 'debt': autoRaise(G,s);G.seq++;if(G.players[s].cash<0){bankrupt(G,s);if(!checkEnd(G))nextTurn(G);}else after(G);break;
  case 'end': act(G,s,{type:'end'});break;}}
// jeda sebelum giliran ditutup otomatis: lebih lama kalau masih ada yang bisa dibangun
const canBuildAny=(G,p)=>Object.keys(G.props).some(k=>canBuild(G,p,+k));
const endMs=G=>canBuildAny(G,G.turn)?8000:1500;
function actors(G){if(G.phase=='over')return[];if(G.phase=='auction')return alive(G).filter(i=>!G.auction.passed.includes(i)&&i!==G.auction.high);if(G.phase=='trade')return[G.trade.to];return[G.turn];}
// BOT
function value(G,p,i){const t=BOARD[i];let v=t.price;
 if(t.type=='city'){const g=groupTiles(t.group),have=g.filter(k=>owner(G,k)===p).length;v*=have==g.length-1?1.8:have?1.3:1;}
 return v;}
function botAct(G,s){
 const P=G.players[s],ph=G.phase,a=m=>act(G,s,m);
 if(ph=='auction'){const x=G.auction,m=G._.amax||(G._.amax={});if(m[s]==null)m[s]=Math.min(Math.floor(value(G,s,x.tile)*(.65+RNG()*.35)),P.cash-20);
   if((x.high==null?x.bid:x.bid+1)>m[s])return a({type:'pass'});return a({type:'bid',inc:x.high==null?0:x.bid+5<=m[s]?5:x.bid+2<=m[s]?2:1});}
 if(ph=='trade'){const t=G.trade,q=BOARD[t.tile];const need=q.price*(q.type=='city'&&groupTiles(q.group).filter(k=>owner(G,k)===t.from).length==groupTiles(q.group).length-1?2.5:1.6);return a({type:t.amount>=need?'accept':'reject'});}
 if(ph=='buy'){if(!G.disc&&BOARD[P.pos].type=='city'&&RNG()<.6)return a({type:'discQuiz'});return a({type:P.cash-buyPrice(G,P.pos)>=40?'buy':'skip'});}
 if(ph=='pick')return a({type:'pick',k:rint(G._.hand.length)});
 if(ph=='bonus'){const base=G.dice[0]+G.dice[1];const score=n=>{const k=(P.pos+n)%N,t=BOARD[k],o=owner(G,k);let sc=P.pos+n>=N?SALARY:0;
   if(o!=null&&o!==s)sc-=rentOf(G,k);else if(o==null&&t.price&&t.type!='tax'&&P.cash>=t.price)sc+=30;if(t.type=='tax')sc-=t.price;if(t.type=='gojail')sc-=60;return sc;};
   return a({type:'bonus',use:score(base+G.dice[2])>=score(base)});}
 if(ph=='quiz'){return a({type:'answer',choice:RNG()<[0,.75,.55,.4][G.quiz.lvl]?G._.ans:(G._.ans+1+rint(3))%4});}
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
const S=132,R=11*S;
const V=k=>{const a=(120+60*k)*Math.PI/180;return[R*Math.cos(a),R*Math.sin(a)];};
const POS=BOARD.map((t,i)=>{const k=Math.floor(i/11),j=i%11,a=V(k),b=V((k+1)%6);return[a[0]+(b[0]-a[0])*j/11,a[1]+(b[1]-a[1])*j/11];});
const normal=k=>{const a=(150+60*k)*Math.PI/180;return[Math.cos(a),Math.sin(a)];};
// arah luar tiap kotak (sudut = gabungan dua sisi)
const OUT=BOARD.map((t,i)=>{const k=Math.floor(i/11);if(i%11)return normal(k);const a=(120+60*k)*Math.PI/180;return[Math.cos(a),Math.sin(a)];});
const ll=(lon,lat)=>[(lon-118)*45,-(lat+1.5)*45];
const ISLES=[
 [[95,5.8],[97.5,5.3],[100,3],[103.5,0.5],[106,-2.5],[106,-5.8],[104.5,-5.9],[101.5,-3.5],[98.5,0],[96,3.5]],
 [[105.2,-6.8],[106,-5.9],[108.5,-6.3],[111,-6.3],[114.5,-7.6],[114.4,-8.7],[110,-8.2],[106.5,-7.4]],
 [[109,1.8],[111,1.2],[113,1.5],[115,4],[117.5,4.2],[118.8,1],[117.5,-1],[116,-3.8],[114,-3.5],[110.2,-3],[109,-.5]],
 [[119,-5.6],[119.6,-3.8],[118.8,-2.8],[119.8,.7],[121,1.3],[125.2,1.8],[124.5,.4],[121,.4],[120.2,-.6],[123.4,-.9],[121.7,-2],[123,-4],[122.3,-5.3],[121,-2.8],[120.4,-3],[120.4,-5.5]],
 [[131,-.5],[134,-.8],[136,-2.2],[138,-1.6],[141,-2.6],[141,-9.1],[139,-7.2],[138,-5.4],[135,-4.4],[132.2,-2.8]],
 [[114.5,-8.2],[115.7,-8.4],[115.2,-8.85]],[[116,-8.3],[119,-8.3],[119,-9],[116,-8.9]],[[119.8,-8.4],[123,-8.2],[122.8,-8.8],[120,-8.9]],[[123.5,-10.3],[127,-8.4],[127,-9],[124,-10.4]],
 [[127.5,2.2],[128.7,1],[128,-.6],[127.6,.8]],[[128,-3],[130.8,-3.2],[130.5,-3.8],[128,-3.5]]];
let clouds=[],renderer,scene,camera,tileObj=[],dots={},toks=[],ownSig=[],festMesh,festSig='';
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
  const price=()=>line(o!=null?(houses(G,i)==3?'🏨 ':houses(G,i)?'🏠'.repeat(houses(G,i))+' ':'')+'sewa '+rentOf(G,i):String(t.price),206,52,o!=null?'#b00020':'#6b5433');
  if(t.type=='city'){x.fillStyle=GROUPS[t.group][0];x.fillRect(0,0,384,54);line(t.fest,29,30,'#fff');line(t.name,126,74);price();}
  else{x.font='82px system-ui';x.fillText(t.icon,192,68);
   line({chance:'Kesempatan',fund:'Dana Umum',tax:'Pajak '+t.price,quiz:t.name}[t.type]||t.name,160,56);if(t.price&&t.type!='tax')price();}
  if(o!=null){x.strokeStyle=G.players[o].color;x.lineWidth=22;x.strokeRect(11,11,362,228);}
 });}
// rumah, pohon, dan warga kecil supaya terasa seperti kota
function town(g,i){
 const roofs=['#c0472f','#a9572c','#7d8a96','#b5653a'],walls=['#f4ecd8','#e8d9b5','#d9e4ea'];
 for(let k=0;k<5;k++){const x=-50+k*25,h=13+((i*7+k*5)%14),z=-114-((i+k)%3)*5;
  box(g,19,h,17,walls[(i+k)%3],x,7+h/2,z);const r=add(g,cyl(0,15,9,4),mat(roofs[(i*3+k)%4]),x,11.5+h,z);r.rotation.y=Math.PI/4;
  box(g,4,6,1,'#5b7c99',x-4,7+h*.6,z+9);box(g,4,6,1,'#5b7c99',x+4,7+h*.6,z+9);}
 for(const [x,z] of [[-57,-20],[57,-28],[56,-86],[-56,-90]]){box(g,3,10,3,'#7a5230',x,12,z);add(g,sph(8),mat((i+x)%2?'#3f8f45':'#57a84e'),x,23,z);}
 for(const [x,z,c] of [[-42,-12,'#e0453a'],[46,-10,'#2f9bff']]){box(g,5,8,4,c,x,11,z);add(g,sph(2.8),mat('#f1c27d'),x,17.5,z);}
}
// isi kotak: landmark kota atau hiasan
function scenery(g,i){
 const t=BOARD[i],z=new THREE.Group();z.position.set(0,7,-52);g.add(z);const k=kit(z);k.g=z;
 if(t.type=='city'){z.scale.set(1.45,2.05,1.45);if(MAP.landmark[t.name])MAP.landmark[t.name](k);town(g,i);}
 else if(t.type=='air'){if(t.icon=='🚆')LM('station','#c96f4a')(k);else if(t.icon=='🚌'){k.B(84,2,52,'#8d949c');k.B(60,4,20,'#4aa3df',0,32,-12);for(const x of [-26,26])k.B(3,30,3,'#666',x,2,-12);for(const [x,c] of [[-20,'#e0453a'],[20,'#22c55e']]){k.B(32,16,16,c,x,6,8);k.B(28,5,1,'#bfe6ff',x,14,16.5);for(const d of [-10,10])k.C(4,4,18,'#222',x+d,3,8).rotation.x=Math.PI/2;}}else if(t.icon=='⚓'){k.water();k.boat(-4,3,4,48,'#c0392b');k.B(18,16,10,'#f4f1e8',-14,9,4);for(const [x,c] of [[4,'#2f9bff'],[16,'#f2c230']])k.B(11,9,10,c,x,9,4);k.C(3,3,20,'#e0453a',-14,25,4);}
  else{k.B(84,2,52,'#8d949c');k.B(56,12,20,'#e9ecef',-8,2,-12);k.C(4,5,44,'#c9ced4',30,2,-12);k.B(16,9,14,'#4aa3df',30,46,-12);const b=k.O(6,'#fff',-4,16,14,4.2,1,1);k.B(12,2,46,'#d8dee3',-6,14,14);k.B(4,14,2,'#2f9bff',-25,18,14);}}
 else if(t.type=='util'){if(t.icon=='⚡'){k.B(56,18,26,'#b8c4cc');for(const x of [-16,4]){k.C(7,10,44,'#d8dee3',x,0,-6);k.O(8,'#f4f4f4',x+3,52,-6);}k.B(4,44,4,'#666',30,0,6);k.B(20,2,2,'#666',30,40,6);}
  else{k.C(20,20,24,'#4aa3df',-6,16,0,18);k.P(22,10,'#d8dee3',-6,40,0,18);for(const x of [-18,6])for(const zz of [-10,10])k.B(3,18,3,'#777',x,0,zz);k.C(5,5,12,'#8fa8b8',28,0,8);}}
 else if(t.type=='quiz'){k.B(50,8,30,'#6d3fb0');k.B(54,42,4,'#8e5bd1',0,8,-14);for(let x=-21;x<=21;x+=7)k.O(2.4,'#ffe27a',x,48,-11);k.C(1.2,1.2,18,'#888',0,8,6);k.O(6,'#ff5a5f',0,30,6);}
 else if(i%11){k.B(84,2,52,'#8fbf6a');k.palm(-26,-6,38);k.palm(24,6,30);if(t.type=='tax'){k.B(30,22,22,'#d8d2c4');k.P(24,14,'#a9472c',0,22,0);}else{k.B(20,16,20,t.type=='chance'?'#f28c28':'#2f9bff',0,2,6);k.B(22,4,22,'#ffe27a',0,18,6);k.B(4,22,21,'#ffe27a',0,2,6);}}
 else{const c={start:'#e0453a',jail:'#56606b',showroom:'#4aa3df',free:'#4c9a62',stage:'#8e5bd1',gojail:'#2f4b7c'}[t.type];z.position.z=-40;z.scale.setScalar(1.9);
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
 if(scene)scene.traverse(o=>{if(o.material&&!Array.isArray(o.material)&&o.material.map){o.material.map.dispose();o.material.dispose();o.geometry.dispose();}else if(o.userData.merged)o.geometry.dispose();});
 scene=new THREE.Scene();scene.background=canvasTex(8,256,x=>{const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#3f8fd6');gr.addColorStop(.55,'#a9dcf0');gr.addColorStop(1,'#ffe9c4');x.fillStyle=gr;x.fillRect(0,0,8,256);});scene.fog=new THREE.Fog('#8fd0e8',2200,6500);
 camera=camera||new THREE.PerspectiveCamera(50,1,10,14000);
 scene.add(new THREE.HemisphereLight(0xdff2ff,0x5a4a30,.72));const sun=new THREE.DirectionalLight(0xffe6bd,.72);sun.position.set(600,700,350);sun.castShadow=true;sun.shadow.radius=2;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;Object.assign(sun.shadow.camera,{left:-650,right:650,top:650,bottom:-650,near:100,far:2600});scene.add(sun,sun.target);sunRef=sun;
 add(scene,cyl(5600,5600,2,48),mat('#1d7ea6'),0,-46,0);
 const hex=(r,h,c,y)=>{const m=add(scene,new THREE.CylinderGeometry(r,r,h,6),mat(c),0,y,0);m.rotation.y=Math.PI/6;return m;};
 hex(R*1.1,30,'#7a4f2a',-30);hex(R*1.085,8,'#a8743f',-11);hex(R*.9,4,'#2b9cc4',-6);
 // peta Indonesia timbul
 for(const {p,c:land} of MAP.isles){const sh=new THREE.Shape(p.map(c=>{const [x,z]=MAP.ll(...c);return new THREE.Vector2(x,-z);}));
  const m=add(scene,new THREE.ExtrudeGeometry(sh,{depth:18,bevelEnabled:false}),[mat(land||'#6fae5c'),mat('#c9a96a')],0,-4,0);m.rotation.x=-Math.PI/2;}
 const title=flat(scene,1300,420,canvasTex(930,300,x=>{x.textAlign='center';x.lineWidth=14;x.strokeStyle='#5a3a10';x.lineJoin='round';
  for(const [s,y,f,c] of [[MAP.title[0],140,150,'#ffe7a8'],[MAP.title[1],260,100,'#ffffff']]){x.font=`900 ${f}px system-ui,sans-serif`;x.strokeText(s,465,y);x.fillStyle=c;x.fillText(s,465,y);}}),2);title.position.z=-680;
 festMesh=flat(scene,1200,126,canvasTex(950,100,()=>{}),3);festMesh.position.z=580;festSig=null;
 tileObj=[];dots={};ownSig=[];
 clouds=[];for(let k=0;k<14;k++){const c=new THREE.Group(),a=k*.449,r=2300+(k%4)*260;for(let j=0;j<4;j++){const m=add(c,sph(22+(j%2)*10),mat('#ffffff',{transparent:true,opacity:.75}),j*46-70,(j%2)*12,(j%3)*14);m.scale.y=.55;}c.position.set(Math.cos(a)*r,520+(k%3)*80,Math.sin(a)*r);c.userData={a,r};scene.add(c);clouds.push(c);}
 const fixed=new THREE.Group();scene.add(fixed);
 BOARD.forEach((t,i)=>{const corner=i%11==0,[x,z]=POS[i],n=OUT[i],rot=Math.atan2(n[0],n[1]);
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;fixed.add(g);
  const w=corner?142:126;box(g,w,14,206,corner?'#d9a93c':'#cdb98c',0,0,-40);
  box(g,w-6,2,124,'#9cc474',0,6.5,-68);scenery(g,i);
  const live=new THREE.Group();live.position.copy(g.position);live.rotation.y=rot;scene.add(live);
  const top=flat(live,116,76,tileTex(i),7.6);top.position.z=24;
  const own=new THREE.Group();live.add(own);tileObj[i]={top,own};
  if(t.type=='city'){const [a,b]=MAP.ll(t.lon,t.lat);dots[i]=add(scene,cyl(8,8,12),new THREE.MeshLambertMaterial({color:'#fff'}),a,16,b);}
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
  if(o!=null){const c=G.players[o].color;add(own,cyl(2,2,80,6),mat('#eee'),56,47,-14);box(own,32,20,2,c,39,77,-14);
   const roof=(x,y,w,c)=>{add(own,cyl(0,w,14,4),mat(c),x,y,-2).rotation.y=Math.PI/4;};
   if(h==3){box(own,78,40,18,'#e0453a',-6,28,-2);box(own,84,6,22,'#fff',-6,51,-2);box(own,34,10,18,'#e0453a',-6,59,-2);for(let x=-36;x<=24;x+=15)for(const y of [20,36])box(own,7,9,1,'#ffe27a',x,y,7.5);}
   else for(let k=0;k<h;k++){const x=-34+k*36;box(own,28,22,18,'#22c55e',x,19,-2);roof(x,37,23,'#14532d');box(own,8,11,1,'#ffe27a',x,14,7.5);}}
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
let fxQ=[],fxUntil=0,seenFx=0,seenMv=0,animQ=[],anim=null,showAll=false,zoom=920,pan=[0,0],sideUntil=0,sideTile=0,lastTurn=-1,diceUntil=0;
const look={pos:null,tgt:null,up:null};
function snapCamera(){look.pos=null;pan=[0,0];zoom=920;showAll=false;lastTurn=-1;sideUntil=0;}
function frame(ts){
 requestAnimationFrame(frame);if(typeof G=='undefined'||!G||!renderer||$('game').hidden)return;
 if(!anim&&animQ.length&&Date.now()>=diceUntil&&Date.now()>=fxUntil&&!(fxQ.length&&fxQ[0].mv<animQ[0].n)){const m=animQ.shift(),path=[m.from];if(m.jump)path.push(m.to);else{let k=m.from,n=0;while(k!=m.to&&n++<BOARD.length){k=(k+m.dir+BOARD.length)%BOARD.length;path.push(k);}}
  anim={p:m.p,path,t0:ts,step:m.jump?900:Math.max(150,Math.min(320,3000/path.length))};pan=[0,0];}
 if(anim){const f=Math.max(0,(ts-anim.t0)/anim.step),k=Math.floor(f),tk=token(anim.p);
  if(k>=anim.path.length-1){const last=anim.path[anim.path.length-1];sideTile=last;sideUntil=Date.now()+900;anim=null;if(!animQ.length)render();}
  else{const a=POS[anim.path[k]],b=POS[anim.path[k+1]],u=f-k,dx=b[0]-a[0],dz=b[1]-a[1];if(anim.k!==k){anim.k=k;sfx(['hop','bike','motor','motor','heli'][G.players[anim.p].veh]);}tk.x=a[0]+dx*u;tk.z=a[1]+dz*u;tk.yaw=Math.atan2(dx,dz);
   tk.hop=anim.path.length==2&&anim.step==900?Math.sin(u*Math.PI)*160:(G.players[anim.p].veh==0?Math.abs(Math.sin(u*Math.PI))*9:0);sideTile=u<.5?anim.path[k]:anim.path[k+1];}}
 G.players.forEach((P,i)=>{const tk=token(i);tk.g.visible=!P.out;
  const moving=(anim&&anim.p==i)||animQ.some(m=>m.p==i);
  if(!moving){const same=G.players.map((q,j)=>j).filter(j=>!G.players[j].out&&G.players[j].pos==P.pos),n=same.indexOf(i),a=n/Math.max(1,same.length)*6.283,r=same.length>1?24:0;
   const o=OUT[P.pos];tk.x+=(POS[P.pos][0]+o[0]*36+Math.cos(a)*r-tk.x)*.15;tk.z+=(POS[P.pos][1]+o[1]*36+Math.sin(a)*r-tk.z)*.15;tk.hop=0;
   const next=POS[(P.pos+1)%BOARD.length];tk.yaw=Math.atan2(next[0]-POS[P.pos][0],next[1]-POS[P.pos][1]);}
  const fly=P.veh==4?(moving?110:10):0;tk.alt=(tk.alt||0)+(fly-(tk.alt||0))*.1;
  tk.g.position.set(tk.x,7.5,tk.z);tk.body.position.y=(tk.hop||0)+tk.alt;tk.body.rotation.y=tk.yaw;
  tk.g.scale.setScalar(showAll?3.6:1);tk.body.scale.setScalar(.8);
  tk.ring.scale.setScalar(i==G.turn?1.15+Math.sin(ts/180)*.12:.8);
  if(tk.body.userData.rotor)tk.body.userData.rotor.rotation.y=ts/(moving?30:200);});
 // kamera
 const cv=$('board'),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==Math.floor(w*renderer.getPixelRatio())||cv.height!==Math.floor(h*renderer.getPixelRatio())){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 if(G.turn!==lastTurn&&!anim){lastTurn=G.turn;pan=[0,0];}
 const side=!showAll&&(anim||animQ.length||Date.now()<sideUntil);let pos,tgt,up,ease;
 if(side){const who=token(anim?anim.p:G.turn),n=OUT[sideTile],tx=anim?who.x:POS[sideTile][0],tz=anim?who.z:POS[sideTile][1];
  pos=new THREE.Vector3(tx+n[0]*410,235,tz+n[1]*410);tgt=new THREE.Vector3(tx-n[0]*40,62,tz-n[1]*40);up=new THREE.Vector3(0,1,0);ease=.09;}
 else if(showAll){const d=Math.max(3700,3300/(.93*camera.aspect));pos=new THREE.Vector3(0,d,d*.22);tgt=new THREE.Vector3(0,0,0);up=new THREE.Vector3(0,0,-1);ease=.08;}
 else{const i=G.players[G.turn].pos,n=OUT[i],tx=POS[i][0]-n[0]*40+pan[0],tz=POS[i][1]-n[1]*40+pan[1];
  pos=new THREE.Vector3(tx+n[0]*zoom*.62,zoom*.82,tz+n[1]*zoom*.62);tgt=new THREE.Vector3(tx,0,tz);up=new THREE.Vector3(-n[0],0,-n[1]);ease=.08;}
 scene.fog.near=showAll?11000:2800;scene.fog.far=showAll?22000:8000;
 for(const c of clouds){const a=c.userData.a+ts/90000;c.position.x=Math.cos(a)*c.userData.r;c.position.z=Math.sin(a)*c.userData.r;c.visible=!showAll;}
 if(!look.pos){look.pos=pos.clone();look.tgt=tgt.clone();look.up=up.clone();}
 look.pos.lerp(pos,ease);look.tgt.lerp(tgt,ease);look.up.lerp(up,ease).normalize();
 camera.position.copy(look.pos);camera.up.copy(look.up);camera.lookAt(look.tgt);if(sunRef){sunRef.target.position.set(look.tgt.x,0,look.tgt.z);sunRef.position.set(look.tgt.x+600,700,look.tgt.z+350);sunRef.castShadow=!showAll;}renderer.render(scene,camera);
}
// geser & cubit untuk zoom (tampak atas)
const touches=new Map();let pinch=0;
$('board').addEventListener('pointerdown',e=>{touches.set(e.pointerId,[e.clientX,e.clientY]);try{$('board').setPointerCapture(e.pointerId)}catch(_){}pinch=0;});
$('board').addEventListener('pointermove',e=>{const p=touches.get(e.pointerId);if(!p||!G||showAll)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];touches.set(e.pointerId,[e.clientX,e.clientY]);
 if(touches.size==1){const n=OUT[G.players[G.turn].pos],k=zoom*.95/$('board').clientHeight,right=[n[1],-n[0]];pan[0]+=-right[0]*dx*k+n[0]*-dy*k;pan[1]+=-right[1]*dx*k+n[1]*-dy*k;}
 else{const [a,b]=[...touches.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=Math.max(380,Math.min(3600,zoom*pinch/d));pinch=d;}});
for(const ev of ['pointerup','pointercancel'])$('board').addEventListener(ev,e=>{touches.delete(e.pointerId);pinch=0;});
$('board').addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(380,Math.min(3600,zoom*(e.deltaY>0?1.1:.9)));},{passive:false});
requestAnimationFrame(frame);
// ---------- dadu 3D ----------
const DICEMS=1800;
let D3=null,diceGo=0;
function dice3D(){
 if(D3)return D3;
 const r=new THREE.WebGLRenderer({alpha:true,antialias:true}),s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(33,1.3,.1,60);
 r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 cam.position.set(0,9.6,4.6);cam.lookAt(0,0,.1);
 s.add(new THREE.AmbientLight(0xffffff,.62));
 const L=new THREE.DirectionalLight(0xfff4e0,.62);L.position.set(-4,9,3);L.castShadow=true;L.shadow.mapSize.set(1024,1024);L.shadow.radius=4;L.shadow.bias=-.002;
 Object.assign(L.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:25});s.add(L);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.45}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl);
 // kubus bersudut bulat: titik ditarik ke kubus dalam lalu didorong keluar sejauh RD
 const g=new THREE.BoxGeometry(1,1,1,12,12,12),p=g.attributes.position,nm=g.attributes.normal,q=new THREE.Vector3(),c=new THREE.Vector3(),h=.5-RD;
 for(let i=0;i<p.count;i++){q.fromBufferAttribute(p,i);c.copy(q).clampScalar(-h,h);q.sub(c).normalize();nm.setXYZ(i,q.x,q.y,q.z);p.setXYZ(i,c.x+q.x*RD,c.y+q.y*RD,c.z+q.z*RD);}
 return D3={r,s,cam,g,dice:[],mats:{}};}
const RD=.13,PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dieMat(v,veh){
 const d=dice3D(),k=(veh?'v':'')+v;if(d.mats[k])return d.mats[k];
 const map=canvasTex(256,256,x=>{
  x.fillStyle=veh?'#1f7fe0':'#f8f3e6';x.fillRect(0,0,256,256);
  if(veh){x.fillStyle='#fff';x.font='900 170px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(v,128,138);return;}
  for(const n of PIPS[v]){const X=62+n%3*66,Y=62+Math.floor(n/3)*66,R=v==1?38:25,a=x.createRadialGradient(X+R*.25,Y+R*.35,R*.1,X,Y,R); // cekungan: gelap di atas, terang di bawah
   if(v==1){a.addColorStop(0,'#e2473b');a.addColorStop(1,'#8e1710');}else{a.addColorStop(0,'#4a4a50');a.addColorStop(1,'#0c0c0f');}
   x.fillStyle='#fff';x.beginPath();x.arc(X+1,Y+3,R+1,0,7);x.fill();x.fillStyle=a;x.beginPath();x.arc(X,Y,R,0,7);x.fill();}});
 return d.mats[k]=new THREE.MeshPhongMaterial({map,specular:0x555555,shininess:70});}
// sisi berlawanan selalu berjumlah 7, urutan +x -x +y -y +z -z
const SIDE=[1,6,2,5,3,4],AXIS=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],UP=[0,1,0];
function setDice(vals,v,faces){
 const d=dice3D(),n=vals.length+(v!=null?1:0),rows=n<4?[n]:n==4?[2,2]:n<7?[3,n-3]:[4,n-4],R=Math.random;
 d.dice.forEach(o=>d.s.remove(o.m));d.dice=[];let i=0;
 rows.forEach((w,y)=>{for(let x=0;x<w;x++,i++){
  const veh=i==vals.length,rest=veh?faces.slice():null;if(veh)rest.splice(rest.indexOf(v),1);
  const m=new THREE.Mesh(d.g,veh?[0,1,2,3,4,5].map(k=>dieMat(k==2?v:rest.pop(),true)):SIDE.map(k=>dieMat(k)));m.castShadow=m.receiveShadow=true;
  const end=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...UP),(R()-.5)*(veh?.6:1.3));
  if(!veh)end.multiply(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...AXIS[SIDE.indexOf(vals[i])]),new THREE.Vector3(...UP)));
  d.s.add(m);d.dice.push({m,end,x:(x-(w-1)/2)*1.62+(R()-.5)*.16,z:(y-(rows.length-1)/2)*1.66+(R()-.5)*.16,ax:new THREE.Vector3(R()-.5,(R()-.5)*.5,R()-.5).normalize(),spin:9+R()*6,late:i*.03+R()*.04,ph:R()*9,hit:0});}});
 const c=d.r.domElement;$('dicebox').prepend(c);const w=c.clientWidth||300,h=c.clientHeight||240;d.r.setSize(w,h,false);d.cam.aspect=w/h;d.cam.fov=w/h<1.25?33*1.25/(w/h):33;d.cam.updateProjectionMatrix();}
const BOUNCE=[[0,.3,0],[.3,.58,1],[.58,.76,.34],[.76,.86,.08]];
function animDice(rolling){
 const id=++diceGo,t0=performance.now(),d=dice3D(),spin=new THREE.Quaternion();
 const step=()=>{if(id!==diceGo||!$('dicebox').className)return;const T=(performance.now()-t0)/1000;let hit=0;
  for(const o of d.dice){const m=o.m;
   if(rolling){ // diguncang di tangan
    m.quaternion.setFromAxisAngle(o.ax,T*o.spin*1.3+o.ph).multiply(spin.setFromAxisAngle(new THREE.Vector3(0,0,1),T*7+o.ph));
    m.position.set(o.x*.86+Math.sin(T*23+o.ph)*.16,1.1+Math.abs(Math.sin(T*15+o.ph))*.75,o.z*.86+Math.cos(T*19+o.ph*2)*.16);continue;}
   const t=Math.max(0,T-o.late),e=Math.max(0,1-t/.9),k=e*e;
   m.quaternion.copy(spin.setFromAxisAngle(o.ax,k*o.spin)).multiply(o.end);
   let y=0;if(t<.3)y=4.2*(1-(t/.3)**2);else for(const [a,b,h] of BOUNCE)if(h&&t>=a&&t<b){const u=(t-a)/(b-a);y=4*h*u*(1-u);}
   BOUNCE.forEach(([,b],n)=>{if(o.hit==n&&t>=b){o.hit++;hit=Math.max(hit,1-n*.28);}});
   const M=new THREE.Matrix4().makeRotationFromQuaternion(m.quaternion).elements,s=(.5-RD)*(Math.abs(M[1])+Math.abs(M[5])+Math.abs(M[9]))+RD; // sudut terendah tepat menyentuh meja
   m.position.set(o.x+k*2.2,s+y,o.z+k*2.6);}
  if(hit)sfx('clack',hit);
  d.r.render(d.s,d.cam);requestAnimationFrame(step);};
 step();}
let rattle=0,shaking=false,shakeTimer,diceTimer;
function startShake(){
 if(shaking)return;shaking=true;clearTimeout(diceTimer);const P=G.players[view()],fc=P.veh?VEH[P.veh].faces:null,e=$('dicebox');
 e.innerHTML='<button id="bStop">✋ STOP</button>';e.className='on';setDice(P.lap?[1,6]:Array.from({length:FIRSTDICE},(_,i)=>i%6+1),fc?fc[5]:null,fc);animDice(true);
 $('bStop').onclick=stopShake;clearInterval(rattle);rattle=setInterval(()=>shaking?sfx('rattle'):clearInterval(rattle),110);shakeTimer=setTimeout(stopShake,6000);}
function stopShake(){if(!shaking)return;shaking=false;clearTimeout(shakeTimer);$('dicebox').className='';send({type:'roll'});}
function cancelShake(){if(!shaking)return;shaking=false;clearTimeout(shakeTimer);$('dicebox').className='';}
function landDice(){
 cancelShake();const [a,b,v,...x]=G.dice,P=G.players[G.turn],fc=P.veh?VEH[P.veh].faces:null,e=$('dicebox');
 e.innerHTML=`<p>${[a,b,...x].join(' + ')} = <b>${[a,b,...x].reduce((s,n)=>s+n,0)}</b>${v!=null?` · kendaraan ${v}`:''}</p>`;e.className='on land';setDice([a,b,...x],v,fc);animDice(false);
 diceUntil=Date.now()+DICEMS;clearTimeout(diceTimer);diceTimer=setTimeout(()=>{e.className='';render();},DICEMS);}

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


// ================= VERSI PAPAN: Nusantara (asli), Jabodetabek, Dunia =================
const BASE_TILES=BOARD.map(t=>({...t}));
const BASE_MAP={id:'nusantara',label:'Nusantara',title:['JURAGAN','NUSANTARA'],around:'berkeliling Nusantara',stageDesc:'Kuis geografi dengan hadiah dobel.',
 names:{tren:'Tren Indonesia',bangsa:'Wawasan Kebangsaan',stage:'Panggung Kuis'},demo:['Medan','Padang'],
 tiles:BASE_TILES,cityq:CITYQ,landmark:LANDMARK,easy:parseQ(QUIZ_EASY),hard:parseQ(QUIZ_HARD),tren:Q_TREN,bangsa:Q_BANGSA,chance:CHANCE,fund:FUND,isles:ISLES.map(p=>({p})),ll};
// bangunan serbaguna untuk lokasi baru: LM(jenis, warna)
function LM(type,c){return k=>{const {B,C,P,O,palm,roof,water,mountain}=k,W='#f4f1e8',D='#2b2f36',glass='#bfe6ff',ground=()=>B(84,3,52,'#8fbf6a');
 const win=(x,y,w,n,z)=>{for(let i=0;i<n;i++)B(w,6,1,glass,x,y+i*11,z);};
 switch(type){
 case 'park':ground();for(const [x,z,h] of [[-30,-8,30],[-12,10,22],[24,-10,36],[34,12,20]]){C(2,3,h*.5,'#7a5230',x,3,z,6);O(h*.34,c,x,3+h*.66,z,1,1.1,1);}B(14,10,10,W,4,3,0);P(11,8,'#a9472c',4,13,0);break;
 case 'stadium':B(84,3,52,'#c9ced4');C(34,30,20,'#d8dee3',0,3,0,24);C(26,26,3,'#3f9a4a',0,23,0,24);for(let i=0;i<12;i++){const a=i*.5236;B(5,24,5,c,Math.cos(a)*34,3,Math.sin(a)*24);}for(const x of [-36,36]){B(3,50,3,'#888',x,3,-18);B(10,6,4,'#ffe27a',x,53,-18);}break;
 case 'dome':B(70,22,30,W);win(-22,6,12,1,15.5);win(0,6,12,1,15.5);win(22,6,12,1,15.5);O(20,c,0,26,0,1,.75,1);C(1,1,18,'#888',0,38,0,6);B(10,6,1,'#e0453a',5,50,0);break;
 case 'monument':B(84,3,52,'#c9c2b4');B(30,8,30,W,0,3);P(12,64,c,0,11,0);O(5,'#ffd23a',0,78,0);palm(-32,0);palm(32,0);break;
 case 'factory':B(84,3,52,'#b7b2a8');B(46,22,30,c,-12,3);for(let i=0;i<3;i++)roof(16,8,30,'#7d8a96',-27+i*15,25,0);for(const [x,h] of [[22,48],[34,38]]){C(5,6,h,'#d8d2c4',x,3,-6);C(5.5,5.5,5,'#e0453a',x,h-4,-6);O(6,'#eee',x+4,h+9,-6);}break;
 case 'arch':ground();for(const x of [-28,28]){B(12,40,14,c,x,3);P(10,12,D,x,43,0);}B(68,10,12,c,0,35);B(40,6,13,W,0,37);palm(-10,-16);palm(12,16);break;
 case 'bridge':water();B(86,4,16,'#c9ced4',0,14);for(const x of [-22,22]){B(5,42,5,c,x,0,-8);B(5,42,5,c,x,0,8);B(5,4,20,c,x,40);for(let i=1;i<=3;i++)for(const s of [-1,1])B(2,34-i*9,2,c,x+s*i*7,18,0);}break;
 case 'towers':B(84,3,52,'#9aa4ad');for(const [x,h,z,w] of [[-30,46,4,15],[-12,70,-10,16],[8,56,6,14],[28,84,-6,15]]){B(w,h,w,c,x,3,z);win(x,10,w-4,Math.floor((h-10)/11),z+w/2+.5);B(w*.5,5,w*.5,W,x,h+3,z);}break;
 case 'mall':B(80,30,32,W);B(84,7,36,c,0,30);B(26,20,2,glass,0,0,17);B(36,5,6,c,0,22,19);win(-30,6,10,2,16.5);win(30,6,10,2,16.5);for(const x of [-36,36])palm(x,20,24);break;
 case 'house':ground();for(const [x,z,cc] of [[-24,-6,c],[4,6,'#e8d9b5'],[28,-10,'#d9e4ea']]){B(22,18,20,cc,x,3,z);roof(30,13,28,'#a9472c',x,21,z);B(5,10,1,'#6b4a2a',x,3,z+10.5);}palm(-4,-18);break;
 case 'campus':ground();B(74,20,24,'#e8d9b5',0,3);for(let x=-30;x<=30;x+=10)B(3,20,2,W,x,3,13);roof(80,10,30,c,0,23,0);B(18,30,18,W,0,3,-6);roof(26,16,26,c,0,44,-6);break;
 case 'harbor':water();B(84,5,14,'#8d949c',0,3,-16);k.boat(-6,3,8,48,c);for(const [x,cc] of [[-16,'#2f9bff'],[-4,'#f2c230'],[8,'#22c55e']])B(11,9,10,cc,x,9,8);for(const x of [20,34]){B(4,46,4,'#f2a01f',x,6,-16);B(24,4,4,'#f2a01f',x-8,50,-16);}break;
 case 'wheel':B(84,3,52,'#e8c7e0');{const t=add(k.g,new THREE.TorusGeometry(32,1.8,6,30),mat(c),0,42,0);for(let i=0;i<8;i++){const a=i*.785;const s=B(64,1,1,'#eee',0,41.5,0);s.rotation.z=a;O(4.5,['#e0453a','#2f9bff','#f2c230','#22c55e'][i%4],Math.cos(a)*32,42+Math.sin(a)*32,0);}}for(const s of [-1,1]){const l=B(4,48,4,'#888',s*12,0,4);l.rotation.z=s*.45;l.position.y=21;}break;
 case 'airport':B(84,3,52,'#8d949c');B(54,14,18,W,-8,3,-12);C(4,5,44,'#c9ced4',30,3,-12);B(16,9,14,c,30,47,-12);O(6,'#fff',-4,18,14,4.2,1,1);B(12,2,46,'#d8dee3',-6,16,14);B(4,14,2,c,-25,20,14);break;
 case 'oldtown':B(84,3,52,'#c9b79a');B(70,24,24,c,0,3,-6);for(let x=-28;x<=28;x+=11){B(5,10,1,'#6b4a2a',x,8,6.5);B(5,8,1,'#6b4a2a',x,19,6.5);}roof(76,14,32,'#a9472c',0,27,-6);B(12,14,12,c,0,39,-6);roof(17,13,17,'#a9472c',0,53,-6);C(2,2,8,D,0,6,18);break;
 case 'station':B(84,3,52,'#8d949c');B(66,24,26,W,0,3,-10);roof(72,16,32,c,0,27,-10);for(let x=-24;x<=24;x+=12)B(7,14,1,D,x,3,3.5);B(70,12,11,'#d6362b',0,6,15);B(70,4,11,W,0,18,15);for(let x=-28;x<=28;x+=11)B(6,5,1,glass,x,11,21);break;
 case 'market':B(84,3,52,'#c9c2b4');for(let i=0;i<4;i++){const x=-30+i*20;B(16,12,18,'#9a6b3a',x,3);roof(24,10,24,[c,'#2f9bff','#22c55e','#e0453a'][i],x,22,0);for(const s of [-1,1])B(2,8,2,D,x+s*7,15,8);for(let j=0;j<3;j++)O(3,['#f28c28','#d9579b','#f2c230'][j],x-4+j*4,18,10);}break;
 case 'arts':ground();B(56,26,30,'#e9e4d6',0,3,-4);for(let x=-20;x<=20;x+=8)B(3,26,3,c,x,3,12);roof(64,16,38,c,0,29,-4);O(7,'#ffd23a',0,52,-4);O(4,W,-32,10,16);O(4,'#e0453a',32,10,16);break;
 case 'fair':B(84,3,52,'#c9c2b4');for(const [x,cc] of [[-24,c],[0,'#e0453a'],[24,'#2f9bff']]){C(12,12,14,W,x,3,0,8);P(16,20,cc,x,17,0,8);B(8,5,1,'#ffd23a',x,39,0);}for(let i=0;i<9;i++)O(2.4,['#ffd23a','#e0453a','#22c55e'][i%3],-36+i*9,44+(i%2)*4,18);break;
 case 'cafe':B(84,3,52,'#c9c2b4');B(44,28,24,'#f1ead8',-12,3,-8);B(46,7,26,c,-12,31,-8);for(let x=-28;x<=4;x+=16)B(10,12,1,glass,x,7,4.5);for(const x of [14,30]){C(1,1,16,'#888',x,3,12,6);P(12,8,x>20?c:'#e0453a',x,19,12,8);C(5,5,3,W,x,10,12);}palm(32,-14);break;
 case 'fountain':B(84,3,52,'#8d949c');C(34,36,7,'#c9ced4',0,3,0,24);C(28,28,2,'#4aa3df',0,10,0,24);C(6,9,42,c,0,10,0,8);C(10,10,4,'#d9b23c',0,52,0,10);for(const x of [-4,4]){C(2,3,12,'#3f6b52',x,56,0,6);O(3,'#3f6b52',x,71,0);}for(let i=0;i<8;i++){const a=i*.785;C(.5,1.5,14,glass,Math.cos(a)*19,10,Math.sin(a)*19,5);}break;
 case 'monas':ground();B(46,6,40,'#d8d2c4',0,3);B(30,8,28,'#e9e4d6',0,9);{const o=C(5,10,72,c,0,17,0,4);o.rotation.y=.785;}B(16,4,16,'#d8d2c4',0,89);P(6,16,'#f2a01f',0,93,0,7);O(4,'#ffd23a',0,100,0);break;
 case 'temple':ground();for(let i=0;i<4;i++){B(40-i*8,9,30-i*6,W,0,3+i*17);roof(58-i*11,9,46-i*9,c,0,12+i*17,0);}P(4,16,'#d9b23c',0,71,0,8);palm(-34,10);palm(34,10);break;
 case 'pagoda':ground();for(let i=0;i<5;i++){C(14-i*2,14-i*2,10,'#e9d6b0',0,3+i*15,0,8);const r=C(9-i,22-i*3,6,c,0,13+i*15,0,8);}P(3,14,'#d9b23c',0,78,0,8);palm(-32,8);break;
 case 'hanok':ground();for(const [x,z,s] of [[-20,8,1],[18,-8,1.25]]){B(30*s,16*s,20*s,'#e8d9b5',x,3,z);for(const d of [-10,0,10])B(2,16*s,1,'#6b3f22',x+d*s,3,z+10*s+.5);roof(48*s,12*s,34*s,c,x,3+16*s,z);B(22*s,3,3,'#333',x,3+28*s,z);}break;
 case 'church':ground();B(32,28,30,c,0,3);roof(40,18,36,'#8a3520',0,31,0);for(const x of [-22,22]){B(12,52,12,c,x,3,6);P(9,18,'#8a3520',x,55,6);B(5,8,1,D,x,40,12.5);}B(9,16,1,'#6b4a2a',0,3,15.5);B(3,14,2,'#d9b23c',0,49,0);B(10,3,2,'#d9b23c',0,56,0);break;
 case 'mosque':ground();B(52,24,30,c,0,3);O(16,'#2f9b8f',0,31,0,1,1.05,1);P(2,10,'#d9b23c',0,47,0,8);for(const x of [-35,35]){C(4,5,62,c,x,3,0,8);C(6,6,4,W,x,50,0,8);P(5,13,'#2f9b8f',x,65,0,8);}for(let x=-18;x<=18;x+=12)B(6,12,1,D,x,3,15.5);break;
 case 'onion':ground();B(56,24,26,c,0,3);for(const [x,h,cc] of [[-24,30,'#2f9bff'],[0,48,'#d9b23c'],[24,34,'#22c55e']]){C(7,7,h,W,x,27,0,8);O(10,cc,x,30+h,0,1,1.15,1);P(3,11,cc,x,38+h,0,8);}break;
 case 'twins':ground();for(const x of [-18,18]){let y=3;for(const [r,h] of [[12,40],[10,20],[7,14],[4,10]]){C(r,r,h,c,x,y,0,10);y+=h;}C(.6,1.5,16,'#888',x,y,0,6);}B(24,4,6,'#8fa8b8',0,44);break;
 case 'pyramid':B(84,3,52,'#e2c58a');P(34,46,c,-10,3,-6);P(22,30,'#c9a96a',22,3,4);P(12,16,'#b9955a',34,3,20);B(18,8,9,'#b9955a',-22,3,18);O(5,'#b9955a',-13,17,18);palm(38,-14);break;
 case 'savanna':B(84,3,52,'#d9b86a');for(const [x,z] of [[-30,-8],[30,-12]]){C(2,3,24,'#7a5230',x,3,z,6);O(14,'#5d8a3a',x,30,z,1.4,.4,1.2);}for(const s of [-1,1])for(const d of [-5,5])C(1.6,1.6,20,'#e8b84a',4+d*1.4,3,8+s*4,6);B(20,11,10,'#e8b84a',4,21,8);{const n=B(5,30,5,'#e8b84a',15,26,8);n.rotation.z=-.3;}B(11,7,7,'#e8b84a',21,54,8);for(const [x,y] of [[0,26],[8,28],[13,40],[17,48]])O(2,'#8a5a2e',x,y,13.5);break;
 case 'mountain':water();B(60,22,30,c,0,3,-10);B(40,6,24,'#6f9a52',0,25,-10);for(const [x,z] of [[-36,-8],[36,-8]])mountain(x,z,14,24,c);for(let i=0;i<5;i++)B(8,8+i%3*5,8,W,-24+i*12,3,14);break;
 case 'obelisk':B(84,3,52,'#c9c2b4');{const o=C(4,8,76,c,0,3,0,4);o.rotation.y=.785;}P(6,10,c,0,79,0);for(const x of [-30,30]){B(18,20,18,'#e8d9b5',x,3,-10);roof(24,8,24,'#7d8a96',x,23,-10);}palm(-20,18,24);palm(20,18,24);break;
 case 'statue':water();mountain(0,-4,34,44,'#3f7d46');C(5,7,26,c,0,42,-4,8);O(5,c,0,73,-4);B(40,5,5,c,0,61,-4);break;
 case 'needle':ground();C(4,9,70,'#c9ced4',0,3,0,8);C(14,10,10,c,0,64,0,16);C(3,3,22,'#c9ced4',0,74,0,8);C(.7,1,14,'#888',0,96,0,6);for(const [x,h] of [[-28,28],[26,36]])B(14,h,14,'#8fb4d6',x,3,-8);break;
 case 'columns':ground();B(72,6,36,'#d8d2c4',0,3);B(66,4,32,c,0,9);for(let x=-28;x<=28;x+=11.2)for(const z of [-11,11])C(2.6,3,28,c,x,13,z,8);B(68,5,32,c,0,41);{const r=P(30,14,'#d9c9a6',0,46,0);r.scale.set(1.6,1,.7);}break;
 case 'palace':ground();B(76,26,24,c,0,3,-6);for(let x=-32;x<=32;x+=8){B(4,9,1,D,x,8,6.5);B(4,7,1,D,x,20,6.5);}B(80,4,28,W,0,29,-6);for(const x of [-32,32]){B(12,14,14,c,x,33,-6);roof(17,12,19,'#4b5563',x,47,-6);}O(10,'#4b5563',0,38,-6);break;
 case 'colosseum':ground();for(let r=0;r<3;r++){const n=16-r;for(let i=0;i<n;i++){if(r==2&&i>8)continue;const a=i/16*6.283,x=Math.cos(a)*34,z=Math.sin(a)*23;const s=B(9,13,4,c,x,3+r*16,z);s.rotation.y=-a+1.571;B(11,3,6,'#b99a6a',x,16+r*16,z).rotation.y=-a+1.571;}}C(24,24,2,'#c9a96a',0,3,0,20);break;
 case 'gate':ground();for(let x=-28;x<=28;x+=14)B(6,40,12,c,x,3);B(70,10,16,c,0,43);B(30,8,12,c,0,53);for(const x of [-7,0,7])B(5,8,8,'#3f8f6a',x,61);O(4,'#3f8f6a',0,75,0);break;
 case 'windmill':B(84,3,52,'#8fbf6a');C(11,17,44,c,-10,3,-4,8);P(14,14,'#5a3a20',-10,47,-4,8);for(const a of [.6,2.17]){const s=B(6,66,2,W,-10,13,9);s.rotation.z=a;s.position.y=46;}for(let i=0;i<8;i++){C(.6,.6,7,'#2e7d46',10+i*4,3,14,4);O(3,['#e0453a','#f2c230','#d9579b'][i%3],10+i*4,12,14);}B(84,1,8,'#3fa9d8',0,3,24);break;
 case 'pearl':ground();C(2,2,82,'#c9ced4',0,3,0,8);for(const x of [-10,10]){const l=C(1.5,1.5,36,'#c9ced4',x,3,0,6);l.rotation.z=x>0?.3:-.3;}O(14,c,0,32,0);O(10,c,0,62,0);O(5,c,0,82,0);C(.6,.8,16,'#888',0,87,0,5);for(const [x,h] of [[-30,30],[30,42]])B(14,h,14,'#8fb4d6',x,3,-10);break;
 case 'opera':water();B(70,7,32,'#c9b79a',0,3);for(const [x,h,z] of [[-20,30,4],[-6,42,-2],[10,36,6],[24,24,0]]){const s=P(13,h,c,x,9,z,4);s.scale.set(1,1,.45);s.rotation.z=-.3;s.rotation.y=0;}break;
 case 'burj':B(84,3,52,'#e2c58a');{let y=3;for(const [r,h] of [[16,24],[12,22],[9,20],[6,18],[3,14]]){C(r*.85,r,h,c,0,y,0,6);y+=h;}C(.5,1.6,20,'#888',0,y,0,5);}palm(-30,8);palm(30,-8);break;
 case 'merlion':water();C(20,24,8,'#c9ced4',0,3,0,16);C(7,12,30,c,0,11,0,8);O(12,c,0,48,0);O(15,'#d8d2c4',0,48,-5,1,1,.6);for(const x of [-5,5])O(1.8,D,x,52,11);const j=B(3,3,30,glass,0,40,24);j.rotation.x=.5;break;
 case 'hills':B(84,3,52,'#c9a96a');mountain(-16,-10,34,38,c);mountain(22,-12,30,32,'#7a8a4a');for(let i=0;i<9;i++)B(4.5,9,2,W,-24+i*6,24+(i%2),10);for(const x of [-34,34])palm(x,16,40);break;
 case 'eiffel':ground();for(const sx of [-1,1])for(const sz of [-1,1]){const l=B(5,34,5,c,sx*13,3,sz*10);l.rotation.z=sx*.34;l.rotation.x=-sz*.26;}B(30,4,24,c,0,32);{const m=C(4,11,32,c,0,36,0,4);m.rotation.y=.785;}B(12,3,12,c,0,66);{const t=C(1.2,4,28,c,0,69,0,4);t.rotation.y=.785;}O(2.5,'#ffd23a',0,99,0);palm(-34,14,20);palm(34,14,20);break;
 case 'torii':ground();for(const x of [-22,22])C(3.5,4,48,c,x,3,10,8);B(62,6,8,c,0,48,10);B(50,4,6,c,0,38,10);B(66,3,9,D,0,54,10);mountain(0,-14,30,44,'#6b7fa8','#f4f8fb');for(const x of [-34,34])O(9,'#f4a6c0',x,22,-4);break;
 case 'alps':B(84,3,52,'#8fbf6a');mountain(-18,-10,30,60,'#6e7780','#f4f8fb');mountain(16,-12,34,72,'#5d666f','#f4f8fb');B(20,14,16,'#9a6b3a',8,3,14);roof(30,12,24,'#8a3520',8,17,14);break;
 case 'bigben':water();B(30,20,20,c,-22,3);for(let x=-32;x<=-12;x+=7)P(3,9,c,x,23,0);B(18,68,18,c,14,3);B(21,16,21,'#e9d6a8',14,58);O(6,W,14,66,11,1,1,.2);B(1,5,1,D,14,66,12.5);B(4,1,1,D,16,66,12.5);P(13,20,'#2e6b45',14,74,0);break;
 case 'liberty':water();C(22,26,10,'#c9b79a',0,3,0,10);B(18,20,18,'#d8d2c4',0,13);C(5,11,34,c,0,33,0,8);O(6,c,0,73,0);for(let i=0;i<5;i++){const a=(i-2)*.45,s=B(1.5,9,1.5,c,Math.sin(a)*7,75,0);s.rotation.z=-a;}{const arm=B(3.5,26,3.5,c,10,56,0);arm.rotation.z=-.3;}O(4,'#ffd23a',15,86,0);break;
 default:ground();B(40,30,30,c,0,3);
 }};}
// ---------- rakit data versi baru ----------
function parseLoc(txt){const out=[];for(const l of txt.trim().split('\n')){if(l[0]=='='){const [name,fest,lon,lat,lm]=l.slice(1).split('|'),[type,color]=lm.split(',');out.push({name,fest,lon:+lon,lat:+lat,type,color,q:[]});}else out[out.length-1].q.push(l.split('|'));}return out;}
const QICON={jkt:'🏙️',tren:'🔥',pop:'🎵',bangsa:'🦅'};
function makeMap(cfg){
 const loc=parseLoc(cfg.loc),cityq={},landmark={};let c=0,a=0,u=0,q=0;
 for(const x of loc){cityq[x.name]=x.q;landmark[x.name]=LM(x.type,x.color);}
 const tiles=BASE_TILES.map(t=>{
  if(t.type=='city'){const x=loc[c++];return {...t,name:x.name,fest:x.fest,lon:x.lon,lat:x.lat};}
  if(t.type=='air'){const [name,icon,where]=cfg.air[a++];return {...t,name,icon,loc:where,desc:(icon=='✈️'?'Bandara':icon=='⚓'?'Pelabuhan':icon=='🚆'?'Stasiun':'Terminal')+' di '+where};}
  if(t.type=='util'){return {...t,name:cfg.util[u++]};}
  if(t.type=='quiz'){const sub=cfg.quiz?cfg.quiz[q++%cfg.quiz.length]:t.sub;return {...t,sub,name:cfg.names[sub],icon:QICON[sub]};}
  return {...t};});
 const cards=list=>list.map(([text,fx,v])=>{if(fx=='nearair')return [cfg.near,fx,v];const r=fx=='city'&&cfg.swap[v];return r?[r[0],fx,r[1]]:[text,fx,v];});
 return {...cfg,tiles,cityq,landmark,chance:cards(CHANCE),fund:cards(FUND)};}
function sections(txt){const o={};let k;for(const l of txt.trim().split('\n')){if(l[0]=='#')o[k=l.slice(1)]=[];else o[k].push(l);}return o;}
const EXTRA=sections(`#JEASY
Ibu kota Provinsi Banten?|Serang|Tangerang|Cilegon|Tangerang Selatan
Ibu kota Provinsi Jawa Barat?|Bandung|Bekasi|Bogor|Depok
Jumlah kota administrasi di Jakarta?|5|4|6|3
Kabupaten administrasi di Jakarta?|Kepulauan Seribu|Bogor|Bekasi|Tangerang
Huruf "Bo" dalam Jabodetabek berasal dari?|Bogor|Bojong|Bona|Boyolali
Huruf "De" dalam Jabodetabek berasal dari?|Depok|Demak|Denpasar|Delanggu
Sungai utama yang melewati pusat Jakarta?|Ciliwung|Musi|Brantas|Kapuas
Bandara kedua di Jakarta selain Soekarno-Hatta?|Halim Perdanakusuma|Husein|Juanda|Adisutjipto
Teluk di utara Jakarta bernama?|Teluk Jakarta|Teluk Banten Utara|Teluk Bayur|Teluk Tomini
Bus jalur khusus di Jakarta bernama?|TransJakarta|TransJogja|Suroboyo Bus|Metro Mini
#JHARD
Jakarta Selatan punya pusat pemerintahan di?|Kebayoran Baru|Pasar Minggu|Cilandak|Tebet
Bendungan pemantau banjir di Bogor?|Katulampa|Jatiluhur|Gajah Mungkur|Sigura-gura
Jalur kereta Jakarta-Bogor pertama beroperasi pada abad ke?|19|18|20|17
Gunung di selatan Bogor selain Gede Pangrango?|Salak|Slamet|Ciremai|Guntur
Pintu air terkenal di Jakarta Selatan-Pusat?|Manggarai|Katulampa|Sepuluh|Jagir
Kota di Banten hasil pemekaran 2008?|Tangerang Selatan|Cilegon|Serang Raya|Depok
Depok menjadi kota pada tahun?|1999|1989|2009|1979
Kanal banjir lama Jakarta yang dirancang Van Breen?|Banjir Kanal Barat|Banjir Kanal Timur|Kali Malang|Cengkareng Drain
#WEASY
Ibu kota Jepang?|Tokyo|Kyoto|Osaka|Nagoya
Ibu kota Prancis?|Paris|Lyon|Nice|Marseille
Ibu kota Mesir?|Kairo|Alexandria|Luxor|Aswan
Benua terluas?|Asia|Afrika|Amerika|Eropa
Samudra terluas?|Pasifik|Atlantik|Hindia|Arktik
Negara dengan bentuk seperti sepatu bot?|Italia|Yunani|Chili|Norwegia
Negara berpenduduk terbanyak saat ini?|India|Tiongkok|Amerika Serikat|Indonesia
Gurun panas terluas?|Sahara|Gobi|Kalahari|Atacama
Negara terluas di dunia?|Rusia|Kanada|Tiongkok|Brasil
Sungai yang identik dengan Mesir?|Nil|Amazon|Gangga|Mekong
#WHARD
Ibu kota Kanada?|Ottawa|Toronto|Vancouver|Montreal
Ibu kota Australia?|Canberra|Sydney|Melbourne|Perth
Ibu kota Turki?|Ankara|Istanbul|Izmir|Antalya
Ibu kota Kazakhstan?|Astana|Almaty|Tashkent|Bishkek
Danau terdalam di dunia?|Baikal|Tanganyika|Superior|Toba
Pegunungan terpanjang di daratan?|Andes|Himalaya|Rocky|Alpen
Selat antara Spanyol dan Maroko?|Gibraltar|Bosporus|Hormuz|Bering
Negara tanpa pantai di Asia Tenggara?|Laos|Kamboja|Vietnam|Myanmar
Terusan yang menghubungkan Atlantik dan Pasifik?|Panama|Suez|Kiel|Korintus
Ibu kota Selandia Baru?|Wellington|Auckland|Christchurch|Dunedin
#WTREN
1Tuan rumah Piala Dunia 2022?|Qatar|Rusia|Brasil|Jerman|Digelar akhir tahun.
1Juara Piala Dunia 2022?|Argentina|Prancis|Brasil|Kroasia|Menang adu penalti.
1Tuan rumah Olimpiade 2024?|Paris|Tokyo|London|Los Angeles|Dibuka di Sungai Seine.
1Chatbot yang meledak sejak akhir 2022?|ChatGPT|Clippy|Siri|Cortana|Buatan OpenAI.
1Film boneka serba pink tahun 2023?|Barbie|Frozen|Elemental|Wish|Ramai bersama Oppenheimer.
1Girlband Korea beranggota Jennie, Lisa, Rose, Jisoo?|BLACKPINK|TWICE|NewJeans|aespa|Tur dunianya sangat laris.
1Aplikasi teks saingan X dari Meta?|Threads|Signal|Mastodon|Discord|Rilis 2023.
1Nama baru Twitter?|X|Z|Y|T|Diganti 2023.
2Film biopik Christopher Nolan tahun 2023?|Oppenheimer|Dunkirk|Tenet|Napoleon|Tentang bom atom.
2Penyanyi Eras Tour?|Taylor Swift|Adele|Dua Lipa|Beyonce|Tur berpendapatan sangat besar.
2Negara pertama mendarat dekat kutub selatan Bulan (2023)?|India|Rusia|Jepang|Amerika Serikat|Misi Chandrayaan-3.
2Lagu duet Rose dan Bruno Mars (2024)?|APT.|Espresso|Flowers|Seven|Diambil dari permainan minum Korea.
2Boneka bergigi runcing yang viral 2024?|Labubu|Furby|Molly|Sonny Angel|Dijual dalam kotak kejutan.
2Juara Euro 2024?|Spanyol|Inggris|Jerman|Prancis|Menang di final Berlin.
2Presiden AS yang dilantik Januari 2025?|Donald Trump|Joe Biden|Kamala Harris|Barack Obama|Masa jabatan kedua.
3Penyanyi "Flowers" (2023)?|Miley Cyrus|Olivia Rodrigo|SZA|Billie Eilish|Meraih Grammy.
3Penerima Nobel Sastra 2024?|Han Kang|Jon Fosse|Annie Ernaux|Haruki Murakami|Penulis Korea Selatan.
3Perusahaan chip yang nilainya melonjak karena AI?|Nvidia|Nokia|Kodak|BlackBerry|Pembuat GPU.
3Paus yang terpilih tahun 2025?|Leo XIV|Fransiskus II|Benediktus XVII|Yohanes XXIV|Asal Amerika Serikat.
3Negara anggota baru ASEAN tahun 2025?|Timor-Leste|Papua Nugini|Bangladesh|Fiji|Anggota ke-11.
#WWAWASAN
1Kepanjangan PBB?|Perserikatan Bangsa-Bangsa|Persatuan Bangsa Barat|Perhimpunan Benua Besar|Pakta Bersama Bangsa|Berdiri 1945.
1Penemu lampu pijar yang dipopulerkan?|Thomas Edison|Graham Bell|Isaac Newton|James Watt|Mengembangkan lampu praktis.
1Manusia pertama di Bulan?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin|John Glenn|Tahun 1969.
1Planet terbesar?|Jupiter|Saturnus|Bumi|Neptunus|Raksasa gas.
1Bahasa dengan penutur asli terbanyak?|Mandarin|Inggris|Hindi|Arab|Ratusan juta penutur.
2Perang Dunia II berakhir tahun?|1945|1939|1918|1950|Jepang menyerah.
2Penulis Romeo and Juliet?|Shakespeare|Dickens|Tolstoy|Homer|Dramawan Inggris.
2Pelukis Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael|Picasso|Era Renaisans.
2Markas UNESCO di kota?|Paris|Jenewa|New York|Roma|Mengurus warisan dunia.
2Penemu telepon yang umum diakui?|Graham Bell|Edison|Marconi|Tesla|Paten 1876.
2Organ terbesar tubuh manusia?|Kulit|Hati|Otak|Paru-paru|Melindungi tubuh.
2Mata uang bersama banyak negara Eropa?|Euro|Pound|Franc|Krona|Beredar 2002.
2Konferensi Asia-Afrika digelar di?|Bandung|Jakarta|New Delhi|Kairo|Tahun 1955.
3Perang Dunia I dimulai tahun?|1914|1918|1905|1939|Dipicu peristiwa Sarajevo.
3Tahun Revolusi Prancis dimulai?|1789|1776|1815|1848|Penjara Bastille diserbu.
3Penemu penisilin?|Alexander Fleming|Louis Pasteur|Edward Jenner|Robert Koch|Tahun 1928.
3Kantor pusat WHO?|Jenewa|New York|Wina|Den Haag|Organisasi kesehatan dunia.
3Negara penggagas Gerakan Non-Blok selain Indonesia?|Yugoslavia|Jepang|Australia|Kanada|Bersama India, Mesir, Ghana.
3Unsur kimia bersimbol Au?|Emas|Perak|Aluminium|Argon|Dari kata aurum.
3Dinasti yang menyelesaikan bentuk Tembok Besar yang banyak terlihat kini?|Ming|Han|Qing|Tang|Dibangun abad ke-14 sampai 17.`);
const MAPS={nusantara:BASE_MAP};
MAPS.jabodetabek=makeMap({id:'jabodetabek',quiz:['jkt','tren','pop','jkt','tren','bangsa'],label:'Jabodetabek',title:['JURAGAN','JABODETABEK'],around:'berkeliling Jakarta dan sekitarnya',stageDesc:'Kuis seputar Jabodetabek dengan hadiah dobel.',
 names:{jkt:'Jabodetabek',tren:'Tren Viral',pop:'Musik & Artis',bangsa:'Wawasan Kebangsaan',stage:'Panggung Kuis'},demo:['Sentul','Cibinong'],loc:`=Bogor|Kota Hujan|106.80|-6.60|park,#3f8f45
Julukan paling terkenal Kota Bogor?|Kota Hujan|Kota Pahlawan|Kota Kembang|Kota Udang|Curah hujannya tinggi.
Kebun raya terkenal di pusat Bogor?|Kebun Raya Bogor|Kebun Raya Cibodas|Kebun Raya Purwodadi|Kebun Raya Bedugul|Berdiri tahun 1817.
Makanan khas Bogor berkuah kuning?|Soto mi|Coto|Rawon|Tinutuan|Soto mi memakai risol.
Istana presiden di Bogor?|Istana Bogor|Istana Cipanas|Istana Merdeka|Istana Tampaksiring|Ada rusa di halamannya.
Nama Bogor pada masa Belanda?|Buitenzorg|Weltevreden|Hollandia|Fort de Kock|Artinya bebas dari kesibukan.
=Sentul|Sirkuit Sentul|106.86|-6.57|stadium,#e0453a
Sentul terkenal dengan arena apa?|Sirkuit balap|Arena pacuan kuda|Kolam ombak|Arena ski|Sirkuit Internasional Sentul.
Sentul berada di kabupaten?|Bogor|Bekasi|Tangerang|Sukabumi|Masuk Kecamatan Babakan Madang.
Jalan tol yang melewati Sentul?|Jagorawi|Cipularang|Cikampek|Merak|Jakarta-Bogor-Ciawi.
Tol Jagorawi mulai beroperasi tahun?|1978|1965|1990|2005|Tol pertama di Indonesia.
Gedung konvensi besar di Sentul bernama?|SICC|JCC|ICE|JIExpo|Sentul International Convention Center.
=Cibinong|Pusat Sains|106.85|-6.48|dome,#2f9bff
Cibinong adalah ibu kota kabupaten?|Bogor|Bekasi|Tangerang|Karawang|Pusat pemerintahan Kabupaten Bogor.
Cibinong masuk provinsi?|Jawa Barat|Banten|Jakarta|Jawa Tengah|Bagian dari Jabodetabek.
Stadion besar di Cibinong?|Pakansari|Patriot|Manahan|Si Jalak Harupat|Markas Persikabo.
Lembaga riset yang punya kompleks besar di Cibinong?|BRIN|BMKG|BPS|BPOM|Dulu dikenal sebagai kawasan LIPI.
Sungai besar yang melewati Cibinong menuju Jakarta?|Ciliwung|Citarum|Cisadane|Brantas|Berhulu di kawasan Puncak.
=Bekasi|Kota Patriot|106.99|-6.24|monument,#e0453a
Julukan Kota Bekasi?|Kota Patriot|Kota Hujan|Kota Santri|Kota Intan|Dipakai juga untuk nama stadion.
Bekasi berada di sebelah mana Jakarta?|Timur|Barat|Selatan|Utara|Berbatasan dengan Jakarta Timur.
Stadion utama Kota Bekasi?|Patriot Candrabhaga|Pakansari|Wibawa Mukti Lama|Benteng|Dipakai saat Asian Games 2018.
Sungai yang membelah Kota Bekasi?|Kali Bekasi|Kali Angke|Kali Pesanggrahan|Kali Mas|Kali Bekasi membelah kota.
Penyair "Antara Karawang dan Bekasi"?|Chairil Anwar|Taufiq Ismail|W.S. Rendra|Sapardi|Puisi tentang pejuang yang gugur.
=Cikarang|Kawasan Industri|107.14|-6.28|factory,#8d949c
Cikarang terkenal sebagai?|Kawasan industri|Kawasan wisata pantai|Kota pelajar|Sentra garam|Banyak pabrik berdiri di sini.
Cikarang berada di kabupaten?|Bekasi|Karawang|Bogor|Purwakarta|Pusat Kabupaten Bekasi.
Jalan tol utama yang melewati Cikarang?|Jakarta-Cikampek|Jagorawi|Jakarta-Tangerang|Bocimi|Ada gerbang Cikarang Barat.
Kota mandiri terkenal di Cikarang?|Jababeka|BSD|Alam Sutera|Sentul City|Jababeka berkembang sejak 1989.
Perusahaan yang merintis kawasan Jababeka bergerak di?|Pengembang kawasan|Penerbangan|Perbankan|Tambang|PT Jababeka Tbk.
=Harapan Indah|Gerbang Bekasi Barat|106.97|-6.18|arch,#f2c230
Harapan Indah berada di kota?|Bekasi|Depok|Tangerang|Bogor|Dekat perbatasan Jakarta Timur.
Harapan Indah dikenal sebagai?|Kawasan perumahan|Pelabuhan|Bandara|Tambang|Kota mandiri di Bekasi.
Wilayah Jakarta yang berbatasan dengan Harapan Indah?|Jakarta Timur|Jakarta Barat|Jakarta Selatan|Jakarta Pusat|Dekat Cakung.
Kanal pengendali banjir di sisi timur Jakarta?|Banjir Kanal Timur|Banjir Kanal Barat|Kali Mookervart|Selokan Mataram|Disingkat BKT.
Rangkaian tol lingkar luar Jakarta disingkat?|JORR|JLNT|LRT|JPO|Jakarta Outer Ring Road.
=Tangerang|Kota Benteng|106.63|-6.18|bridge,#d6362b
Sungai yang membelah Kota Tangerang?|Cisadane|Ciliwung|Citarum|Bekasi|Ada Festival Cisadane.
Tangerang berada di provinsi?|Banten|Jawa Barat|Jakarta|Lampung|Berbatasan dengan Jakarta Barat.
Julukan lama Tangerang?|Kota Benteng|Kota Hujan|Kota Angin|Kota Udang|Ada komunitas Cina Benteng.
Makanan khas Tangerang berupa mi berkuah kental?|Laksa Tangerang|Mie Aceh|Mie Celor|Lomie Semarang|Dijajakan di Kawasan Kuliner Laksa.
Bendungan tua di Sungai Cisadane?|Pintu Air Sepuluh|Katulampa|Manggarai|Jatiluhur|Dibangun masa Belanda.
=BSD City|Serpong|106.65|-6.30|towers,#8fb4d6
BSD adalah singkatan dari?|Bumi Serpong Damai|Bintaro Sektor Delapan|Banten Smart District|Bumi Sentosa Dua|Kota mandiri di Serpong.
Pusat pameran besar di BSD?|ICE|JCC|JIExpo|SICC|Indonesia Convention Exhibition.
BSD berada di wilayah kabupaten atau kota?|Tangerang dan Tangsel|Bekasi|Depok|Bogor Kota|Wilayahnya lintas dua daerah.
Stasiun KRL yang dekat kawasan BSD?|Rawa Buntu|Sudimara Lama|Manggarai|Cawang|Ada di lintas Rangkasbitung.
Pasar bergaya terbuka yang terkenal di BSD?|Pasar Modern BSD|Pasar Santa|Pasar Baru|Pasar Klewer|Terkenal dengan jajanan malam.
=Alam Sutera|Kawasan Mandiri|106.65|-6.24|mall,#d9579b
Alam Sutera berada di kota?|Tangerang|Depok|Bekasi|Bogor|Meliputi Kota Tangerang dan Tangsel.
Jalan tol yang punya akses ke Alam Sutera?|Jakarta-Tangerang|Jagorawi|Cikampek|Cipularang|Ada gerbang KM 15.
Universitas berikut yang punya kampus di Alam Sutera?|Binus|UGM|ITS|Unpad|Binus Alam Sutera.
Toko furnitur Swedia pertama di Indonesia dibuka di Alam Sutera, namanya?|IKEA|Informa|Ace|Courts|Dibuka tahun 2014.
Mal di kawasan Alam Sutera bernama?|Mall @ Alam Sutera|Summarecon Mall|AEON Sentul|Margo City|Berada di Jalur Sutera Barat.
=Bintaro|Bintaro Jaya|106.73|-6.27|house,#c96f4a
Bintaro berada di perbatasan Jakarta Selatan dan?|Tangerang Selatan|Depok|Bekasi|Bogor|Kawasannya lintas provinsi.
Pengembang Bintaro Jaya?|Jaya Real Property|Summarecon|Lippo|Sinar Mas|Berkembang sejak akhir 1970-an.
Stasiun KRL yang ada di kawasan Bintaro?|Pondok Ranji|Cawang|Tebet|Cakung|Lintas Tanah Abang-Rangkasbitung.
Bintaro Jaya terbagi dalam penamaan?|Sektor|Klaster huruf Yunani|Blok angka Romawi saja|Dusun|Warga biasa menyebut Sektor 1 sampai 9.
Perguruan tinggi kedinasan keuangan di Bintaro?|PKN STAN|IPDN|STIS|Akmil|Mencetak pegawai Kementerian Keuangan.
=Margonda|Depok|106.83|-6.38|campus,#f2c230
Margonda adalah jalan utama kota?|Depok|Bogor|Bekasi|Tangerang|Penuh mal dan tempat makan.
Universitas besar dengan kampus di Depok?|Universitas Indonesia|ITB|Unair|Undip|Jaket almamaternya kuning.
Buah yang jadi ikon Depok?|Belimbing|Salak|Durian|Mangga|Ada belimbing dewa.
Ujung utara Jalan Margonda mengarah ke?|Lenteng Agung|Cibinong|Ciputat|Cileungsi|Tersambung ke Jakarta Selatan.
Margonda diambil dari nama seorang?|Pejuang|Saudagar Belanda|Pelukis|Wali kota pertama|Margonda gugur di masa revolusi.
=Cimanggis|Gerbang Depok Timur|106.87|-6.37|house,#2e9e5b
Cimanggis adalah kecamatan di kota?|Depok|Bogor|Bekasi|Tangerang|Di sisi timur laut Depok.
Jalan raya utama yang melewati Cimanggis?|Raya Bogor|Raya Serpong|Daan Mogot|Pantura|Menghubungkan Jakarta dan Bogor.
Kereta yang melayani koridor Cibubur sejak 2023?|LRT Jabodebek|MRT|Whoosh|TransJogja|Jalur Cawang-Harjamukti.
Stasiun ujung LRT Jabodebek lintas Cibubur?|Harjamukti|Dukuh Atas|Jati Mulya|Lebak Bulus|Berada di Depok.
Jalan tol baru yang melintasi Cimanggis menuju Cibitung?|Cimanggis-Cibitung|Cisumdawu|Bocimi|Serpong-Cinere|Bagian lingkar luar kedua.
=Cakung|Kawasan Timur|106.95|-6.18|factory,#b8c4cc
Cakung berada di Jakarta?|Timur|Barat|Selatan|Pusat|Berbatasan dengan Bekasi.
Terminal bus antarkota besar di Cakung?|Pulo Gebang|Kalideres|Lebak Bulus|Blok M|Terminal Terpadu Pulo Gebang.
Kawasan industri di dekat Cakung?|Pulogadung|SCBD|Mega Kuningan|Kemang|JIEP Pulogadung.
Stasiun KRL di lintas Bekasi?|Cakung|Palmerah|Tebet|Sudimara|Ada di antara Klender Baru dan Kranji.
Kantor wali kota Jakarta Timur berada di?|Cakung|Jatinegara|Matraman|Cipayung|Di Jalan Dr. Sumarno, Pulo Gebang.
=Jatinegara|Pasar Batu Akik|106.87|-6.21|station,#c96f4a
Nama lama kawasan Jatinegara?|Meester Cornelis|Weltevreden|Molenvliet|Noordwijk|Sering disingkat Mester.
Jatinegara terkenal dengan?|Stasiun dan pasar tua|Bandara|Pelabuhan|Sirkuit|Pasar Mester masih ramai.
Jatinegara berada di Jakarta?|Timur|Barat|Utara|Selatan|Pintu gerbang timur.
Pasar hewan dan batu akik terkenal di Jatinegara?|Rawa Bening|Santa|Asemka|Cipulir|Jakarta Gems Center Rawa Bening.
Gereja tua di depan Stasiun Jatinegara bernama?|GPIB Koinonia|Katedral|Sion|Immanuel|Peninggalan masa kolonial.
=Rawamangun|Velodrome|106.89|-6.19|stadium,#22c55e
Arena balap sepeda di Rawamangun?|Jakarta International Velodrome|Istora|JIS|Patriot|Dipakai di Asian Games 2018.
Perguruan tinggi negeri di Rawamangun?|UNJ|UI|IPB|UPN|Universitas Negeri Jakarta.
Rawamangun berada di Jakarta?|Timur|Barat|Selatan|Utara|Kecamatan Pulo Gadung.
Transportasi rel ringan yang berujung di Velodrome?|LRT Jakarta|MRT|KRL Bogor|Kereta Bandara|Kelapa Gading ke Velodrome.
Olahraga yang lapangannya tua dan terkenal di Rawamangun?|Golf|Polo|Ski|Kriket salju|Jakarta Golf Club berdiri sejak 1872.
=Tanjung Priok|Pelabuhan Utama|106.88|-6.11|harbor,#c0392b
Tanjung Priok terkenal dengan?|Pelabuhan|Bandara|Pabrik teh|Candi|Pelabuhan tersibuk di Indonesia.
Tanjung Priok berada di Jakarta?|Utara|Selatan|Barat|Pusat|Di tepi Teluk Jakarta.
Pelabuhan ini mulai dibangun pada abad ke?|19|17|15|21|Dibuka tahun 1880-an.
Pelabuhan lama yang digantikan Tanjung Priok?|Sunda Kelapa|Muara Angke Baru|Merak|Cirebon|Sunda Kelapa masih dipakai pinisi.
Bangunan bergaya lama di seberang Pelabuhan Tanjung Priok?|Stasiun Tanjung Priok|Stasiun Gambir|Gedung Sate|Lawang Sewu|Stasiun megah dari era kolonial.
=Kelapa Gading|Surga Kuliner|106.91|-6.16|mall,#f28c28
Kelapa Gading terkenal dengan?|Kuliner dan mal|Sawah|Tambang|Pegunungan|Banyak restoran dan ruko.
Kelapa Gading berada di Jakarta?|Utara|Selatan|Barat|Pusat|Dekat Sunter.
Mal besar di Kelapa Gading?|Mall Kelapa Gading|Plaza Senayan|Pondok Indah Mall|Kota Kasablanka|Sering disebut MKG.
Festival tahunan di Kelapa Gading?|Jakarta Fashion and Food Festival|Jakarta Fair|Java Jazz Kemayoran|Pekan Gudeg|Disingkat JF3.
Pengembang utama kawasan Kelapa Gading?|Summarecon|Jaya Ancol|Alam Sutera|Sentul City|Mulai membangun 1970-an.
=Ancol|Dunia Fantasi|106.84|-6.12|wheel,#d9579b
Taman hiburan terkenal di Ancol?|Dunia Fantasi|Trans Studio|Jatim Park|Taman Safari|Sering disebut Dufan.
Ancol berada di Jakarta?|Utara|Selatan|Timur|Barat|Di pesisir Teluk Jakarta.
Akuarium besar di Ancol?|Sea World|Jakarta Aquarium Neo Soho|Umbul Ponggok|Seribu Air|Ada terowongan bawah air.
Stadion megah dekat Ancol?|JIS|GBK|Pakansari|Lebak Bulus Lama|Jakarta International Stadium.
Legenda terkenal dari Ancol?|Si Manis Jembatan Ancol|Malin Kundang|Sangkuriang|Timun Mas|Kisah Betawi yang sering difilmkan.
=Cengkareng|Dekat Bandara|106.73|-6.14|airport,#2f9bff
Cengkareng sering dipakai menyebut bandara?|Soekarno-Hatta|Halim|Kemayoran|Husein|Kode bandaranya CGK.
Cengkareng berada di Jakarta?|Barat|Timur|Selatan|Pusat|Berbatasan dengan Tangerang.
Bandara Soekarno-Hatta sebenarnya berada di kota?|Tangerang|Depok|Bekasi|Bogor|Secara wilayah masuk Banten.
Bandara Soekarno-Hatta mulai beroperasi tahun?|1985|1975|1995|2001|Menggantikan Kemayoran.
Arsitek terminal awal Soekarno-Hatta?|Paul Andreu|Ridwan Kamil|Renzo Piano|Norman Foster|Arsitek asal Prancis.
=Kota Tua|Batavia Lama|106.81|-6.135|oldtown,#e8d9b5
Museum bergedung balai kota lama di Kota Tua?|Museum Fatahillah|Museum Gajah|Museum Satria Mandala|Museum Geologi|Museum Sejarah Jakarta.
Nama Jakarta pada masa VOC?|Batavia|Hollandia|Buitenzorg|Fort de Kock|Kota Tua adalah pusatnya.
Kendaraan sewaan warna-warni di Kota Tua?|Sepeda onthel|Becak motor|Delman|Skuter salju|Disewa lengkap dengan topi.
Museum wayang berada di kawasan?|Kota Tua|Senayan|Menteng|TMII saja|Dekat Taman Fatahillah.
Tahun kota ini dinamai Jayakarta, yang kini jadi hari jadi Jakarta?|1527|1619|1945|1602|Diperingati tiap 22 Juni.
=Grogol|Kampus Barat|106.79|-6.165|campus,#7b5ea7
Grogol berada di Jakarta?|Barat|Timur|Utara|Selatan|Kecamatan Grogol Petamburan.
Universitas swasta terkenal di Grogol?|Trisakti|Atma Jaya|Pancasila|Gunadarma|Bersebelahan dengan Untar.
Peristiwa 1998 yang terjadi di kampus Grogol?|Tragedi Trisakti|Malari|Rengasdengklok|Bandung Lautan Api|12 Mei 1998.
Jalan besar yang melewati Grogol?|S. Parman|Sudirman|Rasuna Said|Margonda|Menuju Slipi.
Mal di Grogol dekat Untar?|Central Park dan Citraland|Blok M Square|Margo City|Cilandak Town Square|Mal Ciputra dulu bernama Citraland.
=Ragunan|Kebun Binatang|106.82|-6.31|park,#22c55e
Ragunan terkenal dengan?|Kebun binatang|Bandara|Pelabuhan|Stadion balap|Taman Margasatwa Ragunan.
Ragunan berada di Jakarta?|Selatan|Utara|Barat|Pusat|Kecamatan Pasar Minggu.
Pusat primata di Ragunan bernama?|Schmutzer|Wallacea|Raffles|Junghuhn|Pusat Primata Schmutzer.
Kebun binatang Jakarta sebelum pindah ke Ragunan ada di?|Cikini|Monas|Kemayoran|Kota Tua|Lokasinya kini Taman Ismail Marzuki.
Gelanggang olahraga sekolah atlet di Ragunan disebut?|SKO Ragunan|Pelatnas Cipayung|Istora|Kuningan Sport|Banyak atlet nasional lahir di sini.
=Kemang|Nongkrong Malam|106.815|-6.26|cafe,#8e5bd1
Kemang terkenal sebagai kawasan?|Kafe dan nongkrong|Industri berat|Pelabuhan|Pertanian|Banyak ekspatriat tinggal di sini.
Kemang berada di Jakarta?|Selatan|Utara|Timur|Barat|Kecamatan Mampang Prapatan.
Kemang juga nama buah mirip?|Mangga|Apel|Jeruk|Nanas|Mangifera kemanga.
Jalan utama di kawasan ini?|Kemang Raya|Sabang|Braga|Pecenongan|Ramai di akhir pekan.
Festival jalanan yang pernah rutin di kawasan ini?|Kemang Festival|Jakarta Fair|JF3|Pekan Raya Bogor|Menutup jalan utama untuk bazar.
=Cilandak|TB Simatupang|106.80|-6.29|towers,#4aa3df
Jalan penuh perkantoran di Cilandak?|TB Simatupang|Gajah Mada|Daan Mogot|Pramuka|Koridor bisnis Jakarta Selatan.
Cilandak berada di Jakarta?|Selatan|Timur|Utara|Pusat|Dekat Lebak Bulus.
Tempat hiburan terkenal di Cilandak?|Cilandak Town Square|Mangga Dua Square|Thamrin City|Season City|Sering disebut Citos.
Pasukan TNI yang bermarkas di Cilandak?|Marinir|Paskhas|Kopassus|Kostrad|Kesatrian Marinir Cilandak.
Stasiun MRT di sekitar kawasan ini?|Cipete Raya|Bundaran HI|Senayan|Istora|Lintas Lebak Bulus-Bundaran HI.
=Fatmawati|Koridor MRT|106.795|-6.28|station,#d9579b
Nama Fatmawati diambil dari?|Ibu negara pertama|Menteri pertama|Penyanyi Betawi|Arsitek kota|Penjahit bendera pusaka.
Rumah sakit besar di kawasan ini?|RS Fatmawati|RS Sardjito|RS Kariadi|RS Soetomo|RSUP Fatmawati.
Transportasi rel yang punya stasiun Fatmawati?|MRT Jakarta|LRT Jabodebek|KRL Bekasi|Kereta Bandara|Lintas utara-selatan.
MRT Jakarta fase pertama beroperasi tahun?|2019|2015|2022|2024|Lebak Bulus-Bundaran HI.
Bendera yang dijahit Fatmawati pertama dikibarkan di jalan?|Pegangsaan Timur|Medan Merdeka|Sudirman|Gajah Mada|Rumah Soekarno.
=Tanah Abang|Grosir Tekstil|106.815|-6.19|market,#f2c230
Tanah Abang terkenal dengan?|Grosir pakaian|Grosir ikan|Bursa saham|Kebun raya|Pasar tekstil sangat besar.
Tanah Abang berada di Jakarta?|Pusat|Utara|Timur|Selatan|Dekat Thamrin.
Musim paling ramai di Pasar Tanah Abang?|Menjelang Lebaran|Libur sekolah|Imlek saja|Tahun baru Masehi|Pembeli datang dari banyak daerah.
Stasiun Tanah Abang melayani lintas menuju?|Rangkasbitung|Cikarang Utara saja|Bandung|Merak langsung|Green Line KRL.
Pasar Tanah Abang pertama didirikan pada abad ke?|18|15|20|21|Sekitar tahun 1735.
=Pasar Baru|Belanja Tempo Dulu|106.835|-6.165|market,#e0453a
Pasar Baru terkenal sebagai?|Kawasan belanja tua|Pelabuhan ikan|Kawasan industri|Sirkuit|Sudah ada sejak 1820.
Barang yang banyak dicari di Pasar Baru?|Kain dan sepatu|Mobil bekas|Ikan hias saja|Bahan tambang|Juga toko kamera.
Gedung tua dekat Pasar Baru untuk pertunjukan?|Gedung Kesenian Jakarta|Gedung Sate|Gedung Merdeka|Sasono Budoyo|Dibangun abad ke-19.
Masjid terbesar di dekat Pasar Baru?|Istiqlal|Al-Azhar|Sunda Kelapa|Cut Mutia|Berseberangan dengan Katedral.
Kantor filateli bersejarah di Pasar Baru?|Kantor Pos Pasar Baru|Gedung Joang|Gedung Arsip|Museum Bahari|Kini kawasan Pos Bloc.
=Cikini|Taman Ismail Marzuki|106.84|-6.19|arts,#8a3520
Pusat kesenian terkenal di Cikini?|Taman Ismail Marzuki|Taman Budaya Bali|Saung Angklung|Gedung Sate|Disingkat TIM.
Ismail Marzuki dikenal sebagai?|Komponis|Pelukis|Arsitek|Petinju|Pencipta "Rayuan Pulau Kelapa".
Planetarium Jakarta berada di kompleks?|Taman Ismail Marzuki|Monas|GBK|Kemayoran|Di Cikini Raya.
Stasiun KRL di kawasan ini berada di lintas?|Bogor|Tangerang|Rangkasbitung|Tanjung Priok|Stasiun Cikini.
Pelukis yang rumahnya kini dekat rumah sakit di Cikini?|Raden Saleh|Affandi|Basuki Abdullah|S. Sudjojono|Rumahnya kini bagian RS PGI Cikini.
=Kemayoran|Jakarta Fair|106.86|-6.155|fair,#f28c28
Acara tahunan besar di Kemayoran?|Jakarta Fair|Sekaten|Erau|Dugderan|Digelar sekitar HUT Jakarta.
Kemayoran dulu terkenal sebagai lokasi?|Bandara|Pelabuhan|Tambang|Kebun teh|Bandara Kemayoran ditutup 1985.
Penyanyi Betawi kelahiran Kemayoran?|Benyamin Sueb|Iwan Fals|Didi Kempot|Ebiet G. Ade|Namanya dipakai jalan.
Kompleks atlet Asian Games 2018 ada di?|Kemayoran|Senayan|Rawamangun|Ragunan|Wisma Atlet Kemayoran.
Pengelola arena pameran Jakarta Fair?|JIExpo|JCC|ICE|SICC|JIExpo Kemayoran.
=Blok M|Jajanan Viral|106.80|-6.245|cafe,#ff5a5f
Blok M berada di kecamatan?|Kebayoran Baru|Menteng|Cakung|Cengkareng|Jakarta Selatan.
Blok M ramai lagi karena?|Kuliner dan MRT|Tambang emas|Pantai baru|Sirkuit F1|Banyak jajanan viral.
Kawasan bernuansa Jepang di Blok M disebut?|Little Tokyo|Little India|Little Netherland|Chinatown|Di sekitar Melawai.
Taman populer di dekat Blok M?|Taman Martha Tiahahu|Taman Suropati|Taman Lapangan Banteng|Taman Fatahillah|Kini terintegrasi dengan MRT.
Kebayoran Baru dirancang sebagai kota?|Satelit|Pelabuhan|Benteng|Tambang|Dirancang akhir 1940-an.
=Tebet|Tebet Eco Park|106.85|-6.23|park,#14b8a6
Taman kota populer di Tebet?|Tebet Eco Park|Taman Suropati|Hutan Kota GBK|Taman Menteng|Dibuka kembali 2022.
Tebet berada di Jakarta?|Selatan|Utara|Barat|Pusat|Dekat Pancoran.
Jembatan di Tebet Eco Park berwarna?|Jingga-merah berliku|Putih lurus|Hitam gantung|Biru terowongan|Disebut Infinity Link Bridge.
Banyak warga Tebet awal pindahan dari proyek?|Kompleks olahraga Senayan|Waduk Jatiluhur|Bandara Soekarno-Hatta|Jalan tol Cikampek|Penggusuran untuk Asian Games 1962.
Stasiun KRL di kawasan ini berada di lintas?|Bogor|Tangerang|Rangkasbitung|Tanjung Priok|Stasiun Tebet.
=Senayan|Gelora Bung Karno|106.802|-6.218|stadium,#e0453a
Stadion utama di Senayan?|Gelora Bung Karno|JIS|Patriot|Pakansari|Disingkat GBK.
Gedung wakil rakyat di Senayan?|Gedung DPR/MPR|Gedung Sate|Istana Negara|Gedung Pancasila|Atapnya khas melengkung.
Asian Games pertama di Jakarta digelar tahun?|1962|1955|1978|2018|GBK dibangun untuk itu.
Bentuk atap khas stadion GBK disebut?|Temu gelang|Joglo|Limas|Kubah bawang|Atapnya mengelilingi penuh.
Stasiun MRT bersebelahan dengan GBK?|Istora Mandiri|Cipete Raya|Haji Nawi|Lebak Bulus|Dekat Plaza Senayan juga ada stasiun Senayan.
=Kuningan|Rasuna Said|106.83|-6.225|towers,#1f7a8c
Jalan utama di kawasan Kuningan?|H.R. Rasuna Said|Margonda|Daan Mogot|Pramuka|Banyak kedutaan dan kantor.
Lembaga antikorupsi yang berkantor di Kuningan?|KPK|BPK|OJK|BI|Gedung Merah Putih.
Rasuna Said adalah pahlawan asal?|Sumatra Barat|Aceh|Maluku|Bali|Orator dan pejuang perempuan.
Kawasan superblok terkenal di Kuningan?|Mega Kuningan|Mangga Dua|Cempaka Mas|Season City|Banyak gedung tinggi.
Jalan layang Casablanca menghubungkan Kuningan dengan?|Tanah Abang dan Tebet|Bekasi|Bogor|Ancol|JLNT Kampung Melayu-Tanah Abang.
=Sudirman|Dukuh Atas|106.822|-6.205|towers,#7b5ea7
Kawasan integrasi transportasi di Sudirman?|Dukuh Atas|Harmoni|Pulo Gadung|Kalideres|Ada MRT, LRT, KRL, kereta bandara.
Kegiatan Minggu pagi di Jalan Sudirman?|Car Free Day|Pasar Terapung|Karapan|Ganjil genap|Ramai orang lari dan bersepeda.
Tren catwalk jalanan 2022 di Dukuh Atas?|Citayam Fashion Week|Jakarta Fashion Week|Braga Walk|Kemang Runway|Viral di TikTok.
Pangkat Sudirman yang dikenal luas?|Panglima Besar|Laksamana Muda|Marsekal Udara|Kapitan|Panglima TNI pertama.
Kampus di samping Jalan Sudirman dekat Semanggi?|Atma Jaya|Trisakti|UNJ|UI Depok|Kampus Semanggi.
=SCBD|Distrik Bisnis|106.808|-6.227|towers,#8fb4d6
SCBD singkatan dari?|Sudirman Central Business District|South City Bank District|Senayan Cyber Blok D|Sentra Cipta Bisnis Daerah|Kawasan bisnis elite.
Lembaga bursa yang berkantor dekat SCBD?|Bursa Efek Indonesia|Bursa Berjangka Bali|Pegadaian|Bulog|Gedung BEI di Sudirman.
Mal mewah di kawasan SCBD?|Pacific Place|Margo City|Season City|Mangga Dua|Ada di Jalan Sudirman.
Simpang susun berbentuk daun semanggi di dekat SCBD?|Semanggi|Cawang|Tomang|Grogol|Diresmikan awal 1960-an.
Perancang Simpang Susun Semanggi?|Ir. Sutami|Friedrich Silaban|Soedarsono|Ciputra|Menteri pekerjaan umum saat itu.
=Pondok Indah|Hunian Elite|106.783|-6.265|mall,#c98a2c
Pondok Indah terkenal sebagai?|Perumahan elite|Kawasan industri|Pelabuhan|Pasar ikan|Juga punya lapangan golf.
Mal besar di Pondok Indah disingkat?|PIM|PS|MKG|GI|Pondok Indah Mall.
Pondok Indah berada di Jakarta?|Selatan|Utara|Timur|Pusat|Kebayoran Lama.
Olahraga yang lapangannya ikonik di Pondok Indah?|Golf|Pacuan kuda|Selancar|Ski|Pondok Indah Golf Course.
Jalan utama yang membelah kawasan ini?|Metro Pondok Indah|Rasuna Said|Gatot Subroto|Gunung Sahari|Deretan pohon palemnya khas.
=Thamrin|Bundaran HI|106.823|-6.193|fountain,#f4f1e8
Bundaran terkenal di Jalan Thamrin?|Bundaran HI|Simpang Lima|Bundaran Waru|Tugu Muda|Ada patung Selamat Datang.
Patung di Bundaran HI bernama?|Selamat Datang|Dirgantara|Pemuda Membangun|Pembebasan|Sepasang orang melambaikan tangan.
Bundaran HI dinamai dari bangunan?|Hotel Indonesia|Hall Istora|Hutan Indonesia|Halte Induk|Hotel bintang lima pertama.
Patung Selamat Datang dibuat untuk menyambut?|Asian Games 1962|KAA 1955|G20 2022|SEA Games 1997|Gagasan Presiden Soekarno.
Pematung Patung Selamat Datang?|Edhi Sunarso|Nyoman Nuarta|Gregorius Sidharta|Dolorosa Sinaga|Sketsanya oleh Henk Ngantung.
=Menteng|Monas dan Taman|106.835|-6.185|monas,#f4f1e8
Monumen setinggi 132 meter di pusat Jakarta dekat Menteng?|Monas|Tugu Pahlawan|Tugu Muda|Jam Gadang|Puncaknya lidah api berlapis emas.
Taman dengan banyak patung di Menteng?|Taman Suropati|Taman Fatahillah|Alun-Alun Bogor|Taman Bungkul|Dikenal dengan merpatinya.
Presiden AS yang masa kecilnya pernah di Menteng?|Barack Obama|Joe Biden|Donald Trump|Bill Clinton|Pernah sekolah di SDN Menteng 01.
Teks Proklamasi dirumuskan di Menteng, di rumah?|Laksamana Maeda|Ahmad Soebardjo|Bung Hatta|Sayuti Melik|Kini museum di Jalan Imam Bonjol.
Menteng dirancang sebagai kota taman pada abad ke?|20|17|18|19|Dikembangkan tahun 1910-an.`,
 air:[['Stasiun Bogor','🚆','Bogor'],['Terminal Pulo Gebang','🚌','Cakung'],['Pelabuhan Sunda Kelapa','⚓','Jakarta Utara'],['Bandara Halim','✈️','Jakarta Timur']],util:['Listrik Jakarta','Air PAM'],
 near:'Naik transportasi umum. Maju ke stasiun, terminal, pelabuhan, atau bandara terdekat.',
 swap:{'Jakarta':['Nonton konser di GBK. Maju ke Senayan.','Senayan'],'Denpasar':['Liburan singkat ke pantai. Maju ke Ancol.','Ancol'],'Pekanbaru':['Jalan sore di taman. Maju ke Tebet.','Tebet'],'Palembang':['Kulineran malam. Maju ke Blok M.','Blok M'],'Yogyakarta':['Wisuda teman di Depok. Maju ke Margonda.','Margonda'],'Manado':['Pesan makan laut. Maju ke Tanjung Priok.','Tanjung Priok'],'Labuan Bajo':['Ajak keluarga lihat satwa. Maju ke Ragunan.','Ragunan'],'Surabaya':['Rapat proyek. Maju ke Sudirman.','Sudirman'],'Mataram':['Nonton balapan. Maju ke Sentul.','Sentul'],'Medan':['Healing ke Kota Hujan. Maju ke Bogor.','Bogor'],'Banda Aceh':['Pameran gawai di BSD. Maju ke BSD City.','BSD City'],'Jayapura':['Tugas ke timur. Maju ke Cikarang.','Cikarang'],
  'Padang':['Berburu kain. Maju ke Tanah Abang.','Tanah Abang'],'Makassar':['Foto di Fatahillah. Maju ke Kota Tua.','Kota Tua'],'Bandung':['Car free day. Maju ke Thamrin.','Thamrin'],'Semarang':['Pameran Jakarta Fair. Maju ke Kemayoran.','Kemayoran'],'Pontianak':['Nongkrong malam. Maju ke Kemang.','Kemang']},
 easy:EXTRA.JEASY.map(l=>l.split('|')),hard:EXTRA.JHARD.map(l=>l.split('|')),jkt:bank(`1Kawasan yang viral karena "Citayam Fashion Week" 2022?|Dukuh Atas|Kota Tua|Ancol|Senayan|Anak muda catwalk di zebra cross.
1Acara Minggu pagi di Sudirman-Thamrin tanpa kendaraan?|Car Free Day|Night Market|Jakarta Fair|Fashion Week|Ramai pelari dan pesepeda.
1Kawasan Jakarta Selatan yang kembali jadi tempat nongkrong hits?|Blok M|Cawang|Pluit|Cililitan|Ramai kuliner dan dekat MRT.
1Kota di Jabodetabek yang dijuluki Kota Hujan?|Bogor|Bekasi|Depok|Tangerang|Curah hujannya tinggi.
1Tugu berpuncak lidah api emas di Jakarta?|Monas|Tugu Tani|Patung Pancoran|Patung Pemuda|Berdiri di Lapangan Merdeka.
1Kebun binatang besar di Jakarta Selatan?|Ragunan|Taman Safari|Faunaland|Ocean Park|Ikon wisata keluarga.
1Bandara utama Jabodetabek berada di?|Tangerang|Bekasi|Bogor|Depok|Bandara Soekarno-Hatta.
2Moda rel Jabodebek yang mulai beroperasi Agustus 2023?|LRT Jabodebek|MRT fase 2|Monorel|Trem|Tanpa masinis.
2Stasiun ujung selatan MRT Jakarta jalur pertama?|Lebak Bulus|Fatmawati|Blok M|Cipete Raya|Ujung utaranya Bundaran HI.
2Stadion besar di Jakarta Utara yang disingkat JIS?|Jakarta International Stadium|Jakarta Indoor Sport|Jaya Indah Stadium|Jalan Inspeksi Sunter|Atapnya bisa dibuka tutup.
2Universitas dengan kampus utama di Depok?|Universitas Indonesia|ITB|UGM|Unpad|Terkenal dengan jaket kuning.
2Pusat grosir kain terkenal di Jakarta Pusat?|Tanah Abang|Glodok|Jatinegara|Cipulir|Ramai menjelang Lebaran.
2Kawasan pecinan tertua dan ramai di Jakarta?|Glodok|Menteng|Kemang|Kuningan|Dekat Kota Tua.
2Patung yang menunjuk ke arah pemuda melambai di Bundaran HI bernama?|Selamat Datang|Dirgantara|Pemuda Membangun|Arjuna Wijaya|Dibuat menyambut Asian Games 1962.
3MRT Jakarta mulai beroperasi komersial tahun?|2019|2017|2021|2023|Diresmikan bulan Maret.
3Nama sistem integrasi tarif transportasi Jakarta?|JakLingko|JakCard Ride|GoJakarta|Jakarta One Way|Menghubungkan beberapa moda.
3Pelabuhan tua Jakarta tempat kapal pinisi bersandar?|Sunda Kelapa|Muara Baru|Marunda|Tanjung Emas|Sudah ada sejak era Pajajaran.
3Nama Jakarta pada masa VOC?|Batavia|Jayakarta|Sunda Kelapa|Betawi|Dipakai ratusan tahun.
3Tanggal hari jadi Jakarta?|22 Juni|17 Agustus|21 April|10 November|Diperingati tiap tahun.`),tren:bank(`1Dalam plesetan viral 2022, huruf "C" di SCBD jadi singkatan?|Citayam|Cikini|Cakung|Cibubur|Sudirman, Citayam, Bojonggede, Depok.
1Anak Jaksel terkenal suka mencampur bahasa Indonesia dengan?|Inggris|Jepang|Korea|Arab|Which is, literally.
1Singkatan FOMO artinya takut?|Ketinggalan tren|Kehabisan uang|Kena macet|Sendirian di rumah|Fear of missing out.
1Istilah "war tiket" artinya?|Berebut beli tiket|Tiket perang|Tiket gratis|Jual tiket bekas|Sering terjadi saat konser.
1Kalau lagi "mager", artinya?|Malas gerak|Makan gerobak|Main game|Marah besar|Singkatan populer anak muda.
1Boneka bergigi runcing yang diburu sampai antre di mal?|Labubu|Furby|Barbie|Teddy|Sering jadi gantungan tas.
1Olahraga raket berdinding kaca yang menjamur di Jakarta?|Padel|Squash|Tenis meja|Bulu tangkis|Lapangannya cepat penuh.
1Camilan cokelat isi pistachio yang viral 2024 disebut cokelat?|Dubai|Swiss|Belgia|Turki|Isinya juga kunafa.
2Istilah "Rojali" viral 2025 artinya?|Rombongan jarang beli|Rombongan jago lari|Roti jala lima|Rombongan jalan liburan|Ramai soal pengunjung mal.
2Istilah "Rohana", saudaranya Rojali, artinya?|Rombongan hanya nanya|Rombongan hobi nanjak|Rombongan hanya nonton|Rombongan hemat naik angkot|Tanya-tanya tanpa beli.
2Tarian anak di ujung perahu yang mendunia pada 2025 berasal dari lomba?|Pacu Jalur|Karapan Sapi|Sandeq Race|Dayung Naga|Dari Kuantan Singingi, Riau.
2Istilah global untuk gaya keren si anak Pacu Jalur?|Aura farming|Glow up|Sigma walk|Main character|Santai tapi berkarisma.
2Meme AI "Italian brainrot" bernuansa sahur ala Indonesia?|Tung Tung Tung Sahur|Bom Bom Bedug|Tok Tok Imsak|Dung Dung Takjil|Sosok kayu membawa pentungan.
2Minuman bubuk hijau Jepang yang jadi tren kafe?|Matcha|Hojicha|Taro|Pandan|Antreannya panjang.
1Kalimat "healing dulu" di media sosial biasanya berarti?|Liburan melepas penat|Berobat ke dokter|Tidur seharian|Kerja lembur|Dipakai untuk jalan-jalan.
2Film animasi Indonesia yang meledak di bioskop 2025?|Jumbo|Nussa|Battle of Surabaya|Si Juki|Kisah anak bernama Don.
3Film komedi 2024 tentang rumah hantu pasar malam?|Agak Laen|Warkop Reborn|Cek Toko Sebelah|Imperfect|Sangat laris di bioskop.`),pop:bank(`1Grup musik Inggris yang konsernya di GBK November 2023 bikin heboh?|Coldplay|Oasis|Muse|Arctic Monkeys|War tiketnya sangat ramai.
1Grup idola asal Jakarta yang punya teater sendiri?|JKT48|SM*SH|Cherrybelle|No Na|Saudara grup AKB48 Jepang.
1Vokalis band NOAH?|Ariel|Duta|Once|Armand|Dulu bernama Peterpan.
1Vokalis Sheila On 7?|Duta|Ariel|Fadly|Giring|Band asal Yogyakarta.
1Penyanyi "Hati-Hati di Jalan"?|Tulus|Afgan|Judika|Ardhito Pramono|Dirilis 2022.
1Penyanyi lagu "Sial"?|Mahalini|Lyodra|Tiara Andini|Ziva Magnolya|Juga jebolan ajang pencarian bakat.
1Lagu duet Rose BLACKPINK dan Bruno Mars?|APT.|Espresso|Seven|Flowers|Viral akhir 2024.
2Penyanyi "Komang"?|Raim Laode|Sal Priadi|Pamungkas|Bernadya|Dikenal juga sebagai komika.
2Penyanyi "Gala Bunga Matahari"?|Sal Priadi|Hindia|Kunto Aji|Nadin Amizah|Ramai dipakai di video haru.
2Penyanyi "Satu Bulan" yang meledak 2024?|Bernadya|Idgitaf|Nadin Amizah|Salma Salsabil|Lagu tentang patah hati.
2Penyanyi "Bertaut"?|Nadin Amizah|Raisa|Isyana Sarasvati|Yura Yunita|Lagu tentang ibu.
2Lagu viral 2025 "Stecu" singkatan dari?|Stelan cuek|Setengah lucu|Seru tanpa cuan|Selalu ceria|Dipopulerkan Faris Adam.
2Lagu "Tabola Bale" yang viral 2025 dibawakan?|Silet Open Up|NDX AKA|Guyon Waton|Weird Genius|Bernuansa Indonesia timur.
2Lagu "Garam dan Madu" viral 2025 dibawakan Tenxi, Jemsii, dan?|Naykilla|Mahalini|Ghea Indrawari|Tiara Andini|Juga disebut "Sakit Dadaku".
2Julukan Didi Kempot?|Godfather of Broken Heart|Raja Dangdut|Raja Pop|Prince of Jazz|Lagunya digemari anak muda.
3Penyanyi "To the Bone"?|Pamungkas|Ardhito Pramono|Rendy Pandugo|Reality Club|Juga populer di luar negeri.
3Lagu "Lathi" dibuat grup?|Weird Genius|Diskoria|RAN|HIVI!|Memadukan unsur Jawa.
3Seniman Betawi penyanyi "Kompor Meleduk"?|Benyamin Sueb|Bing Slamet|Ateng|Mandra|Ikon budaya Betawi.`),bangsa:Q_BANGSA,
 ll:(lon,lat)=>[(lon-106.83)*1900,-(lat+6.3)*1150],
 isles:[
  {c:'#e9c46a',p:[[106.69,-6.095],[106.76,-6.105],[106.81,-6.12],[106.88,-6.095],[106.96,-6.095],[106.97,-6.17],[106.93,-6.25],[106.91,-6.34],[106.85,-6.365],[106.79,-6.36],[106.76,-6.28],[106.71,-6.2],[106.69,-6.14]]},
  {c:'#6fae5c',p:[[106.44,-6.02],[106.69,-6.095],[106.69,-6.14],[106.71,-6.2],[106.76,-6.28],[106.72,-6.37],[106.55,-6.36],[106.44,-6.2]]},
  {c:'#8abf6a',p:[[106.96,-6.095],[107.06,-5.95],[107.22,-6.1],[107.22,-6.42],[107.02,-6.42],[106.91,-6.34],[106.93,-6.25],[106.97,-6.17]]},
  {c:'#a8c97f',p:[[106.72,-6.37],[106.76,-6.28],[106.79,-6.36],[106.85,-6.365],[106.91,-6.34],[106.92,-6.43],[106.8,-6.45]]},
  {c:'#4f8a4a',p:[[106.44,-6.36],[106.72,-6.37],[106.8,-6.45],[106.92,-6.43],[107.02,-6.42],[107.22,-6.42],[107.18,-6.66],[106.9,-6.74],[106.55,-6.66]]}]});
MAPS.dunia=makeMap({id:'dunia',label:'Dunia',title:['JURAGAN','DUNIA'],around:'berkeliling dunia',stageDesc:'Kuis geografi dunia dengan hadiah dobel.',
 names:{tren:'Tren Dunia',bangsa:'Wawasan Dunia',stage:'Panggung Kuis'},demo:['Hanoi','Manila'],loc:`=Kathmandu|Dashain|85.3|27.7|temple,#a9472c
Kathmandu ibu kota negara?|Nepal|Bhutan|Tibet|Bangladesh|Terletak di lembah Himalaya.
Gunung tertinggi dunia di dekat Nepal?|Everest|K2|Kilimanjaro|Fuji|Sekitar 8.849 meter.
Bentuk bendera Nepal yang unik?|Dua segitiga|Lingkaran|Segi enam|Persegi penuh|Satu-satunya bendera nasional non-persegi panjang.
Tokoh yang lahir di Lumbini, Nepal?|Siddhartha Gautama|Konfusius|Gandhi|Lao Tzu|Pendiri ajaran Buddha.
Pemandu pendaki legendaris pertama ke puncak Everest bersama Hillary?|Tenzing Norgay|Ang Rita|Reinhold Messner|Kami Rita|Tahun 1953.
=Hanoi|Tet|105.8|21.0|temple,#c0392b
Hanoi ibu kota negara?|Vietnam|Laos|Kamboja|Myanmar|Di delta Sungai Merah.
Sup mi khas Vietnam?|Pho|Ramen|Laksa|Tom yum|Kuah kaldu dengan bihun pipih.
Tokoh yang fotonya ada di uang Vietnam?|Ho Chi Minh|Sukarno|Sihanouk|Mao|Mausoleumnya di Hanoi.
Mata uang Vietnam?|Dong|Kip|Riel|Kyat|Nominalnya besar.
Danau terkenal di pusat Hanoi?|Hoan Kiem|Tonle Sap|Inle|Toba|Artinya danau pedang yang dikembalikan.
=Manila|Sinulog|121.0|14.6|church,#e8d9b5
Manila ibu kota negara?|Filipina|Thailand|Malaysia|Brunei|Di Pulau Luzon.
Kendaraan umum khas Filipina?|Jeepney|Tuk-tuk|Bajaj|Cyclo|Berawal dari jip sisa perang.
Pahlawan nasional Filipina yang dihukum mati 1896?|Jose Rizal|Lapu-Lapu|Aguinaldo|Bonifacio|Penulis Noli Me Tangere.
Mata uang Filipina?|Peso|Baht|Ringgit|Rupee|Warisan era Spanyol.
Kawasan kota tua berbenteng di Manila?|Intramuros|Makati|Binondo|Malate|Dibangun Spanyol.
=Jakarta|Jakarta Fair|106.8|-6.2|monas,#f4f1e8
Monumen ikon Jakarta?|Monas|Menara Eiffel|Merlion|Petronas|Puncaknya lidah api emas.
Jakarta ada di pulau?|Jawa|Sumatra|Bali|Kalimantan|Pulau terpadat di Indonesia.
Sekretariat organisasi kawasan yang ada di Jakarta?|ASEAN|OPEC|APEC|NATO|Di Kebayoran Baru.
Nama Jakarta di masa Belanda?|Batavia|Hollandia|Buitenzorg|Malaka|Dipakai lebih dari 300 tahun.
Konferensi G20 yang dipimpin Indonesia digelar di Bali pada tahun?|2022|2018|2020|2024|Presidensi G20 Indonesia.
=Bangkok|Songkran|100.5|13.75|temple,#d9a93c
Bangkok ibu kota negara?|Thailand|Myanmar|Laos|Kamboja|Dilalui Sungai Chao Phraya.
Festival air tahun baru Thailand?|Songkran|Holi|Loy Krathong|Tet|Digelar pertengahan April.
Mata uang Thailand?|Baht|Dong|Kip|Peso|Bergambar raja.
Kendaraan roda tiga khas Bangkok?|Tuk-tuk|Jeepney|Gondola|Becak kayuh|Namanya dari bunyi mesinnya.
Nama lama Thailand?|Siam|Burma|Annam|Ceylon|Diganti tahun 1939.
=Kuala Lumpur|Merdeka|101.7|3.14|twins,#c9ced4
Kuala Lumpur ibu kota negara?|Malaysia|Brunei|Singapura|Thailand|Sering disingkat KL.
Menara kembar ikon Kuala Lumpur?|Petronas|Marina Bay|Burj|Taipei 101|Tingginya sekitar 452 meter.
Mata uang Malaysia?|Ringgit|Baht|Peso|Dong|Disingkat RM.
Pusat pemerintahan Malaysia berada di?|Putrajaya|Johor Bahru|Ipoh|Melaka|Dibangun tahun 1990-an.
Arti harfiah Kuala Lumpur?|Muara berlumpur|Kota emas|Bukit tinggi|Pantai putih|Di pertemuan Sungai Klang dan Gombak.
=Mumbai|Ganesh Chaturthi|72.8|19.0|arch,#c9a96a
Mumbai berada di negara?|India|Pakistan|Sri Lanka|Iran|Kota terpadat di India.
Industri film India yang berpusat di Mumbai?|Bollywood|Hollywood|Nollywood|Hallyu|Gabungan Bombay dan Hollywood.
Nama lama Mumbai?|Bombay|Calcutta|Madras|Delhi|Diganti resmi 1995.
Monumen gerbang di tepi laut Mumbai?|Gateway of India|India Gate|Charminar|Taj Mahal|Dibangun era Inggris.
Festival dewa berkepala gajah di Mumbai?|Ganesh Chaturthi|Diwali|Holi|Navratri|Patungnya dilarung ke laut.
=New Delhi|Diwali|77.2|28.6|arch,#c96f4a
New Delhi ibu kota negara?|India|Nepal|Bangladesh|Pakistan|Pusat pemerintahan.
Festival cahaya di India?|Diwali|Holi|Songkran|Hanami|Rumah dihias lampu.
Bangunan marmer terkenal di Agra dekat Delhi?|Taj Mahal|Angkor Wat|Alhambra|Borobudur|Makam Mumtaz Mahal.
Mata uang India?|Rupee|Taka|Rial|Yen|Simbolnya ₹.
Benteng merah tempat PM India berpidato tiap 15 Agustus?|Red Fort|Agra Fort|Amber Fort|Gwalior|Disebut Lal Qila.
=Kairo|Sham el-Nessim|31.2|30.0|pyramid,#d9b878
Kairo ibu kota negara?|Mesir|Sudan|Libya|Yordania|Kota terbesar di dunia Arab bersama sekitarnya.
Sungai yang melewati Kairo?|Nil|Eufrat|Kongo|Tigris|Mengalir ke utara.
Bangunan segitiga raksasa dekat Kairo?|Piramida Giza|Ziggurat Ur|Petra|Chichen Itza|Makam firaun.
Patung berbadan singa berkepala manusia?|Sphinx|Minotaur|Anubis|Griffin|Berada di Giza.
Universitas Islam tua di Kairo?|Al-Azhar|Al-Qarawiyyin|Zaitunah|Nizamiyah|Berdiri abad ke-10.
=Nairobi|Madaraka Day|36.8|-1.3|savanna,#c9a96a
Nairobi ibu kota negara?|Kenya|Tanzania|Uganda|Ethiopia|Pusat Afrika Timur.
Hewan berleher panjang yang khas di sabana Kenya?|Jerapah|Panda|Koala|Lama|Terlihat dari taman nasional dekat kota.
Cagar alam terkenal Kenya untuk migrasi satwa?|Maasai Mara|Kruger|Etosha|Ujung Kulon|Sambung dengan Serengeti.
Negara Kenya dilalui garis?|Khatulistiwa|Balik utara|Balik selatan|Tanggal internasional|Sama seperti Indonesia.
Peraih Nobel Perdamaian asal Kenya penggerak tanam pohon?|Wangari Maathai|Ellen Sirleaf|Leymah Gbowee|Desmond Tutu|Nobel 2004.
=Cape Town|Cape Town Jazz|18.4|-33.9|mountain,#7d7468
Cape Town berada di negara?|Afrika Selatan|Namibia|Zimbabwe|Angola|Ibu kota legislatif.
Gunung berpuncak datar di Cape Town?|Table Mountain|Kilimanjaro|Atlas|Fuji|Namanya artinya gunung meja.
Presiden kulit hitam pertama Afrika Selatan?|Nelson Mandela|Thabo Mbeki|Kofi Annan|Desmond Tutu|Terpilih 1994.
Pulau tempat Mandela pernah dipenjara?|Robben Island|Alcatraz|Elba|Nusakambangan|Terlihat dari Cape Town.
Tanjung terkenal di selatan Cape Town?|Tanjung Harapan|Tanjung Horn|Tanjung Verde|Tanjung Utara|Dilewati pelaut Eropa.
=Marrakesh|Festival Seni Rakyat|-8.0|31.6|mosque,#b5673a
Marrakesh berada di negara?|Maroko|Aljazair|Tunisia|Mesir|Dijuluki Kota Merah.
Alun-alun ramai di Marrakesh?|Jemaa el-Fnaa|Tahrir|Merdeka|Naqsh-e Jahan|Penuh pedagang dan penghibur.
Masakan Maroko dalam pot kerucut?|Tagine|Paella|Kebab|Fufu|Nama pot sekaligus masakannya.
Pengembara terkenal asal Maroko yang pernah ke Nusantara?|Ibnu Battutah|Marco Polo|Cheng Ho|Ibnu Sina|Singgah di Samudra Pasai.
Ibu kota Maroko sebenarnya?|Rabat|Casablanca|Fez|Tangier|Bukan Marrakesh.
=Lima|Inti Raymi|-77.0|-12.0|temple,#c9a96a
Lima ibu kota negara?|Peru|Chili|Bolivia|Ekuador|Di tepi Samudra Pasifik.
Kota Inka di pegunungan Peru?|Machu Picchu|Tikal|Petra|Teotihuacan|Dibangun abad ke-15.
Hewan berbulu khas pegunungan Andes?|Llama|Kanguru|Yak|Unta|Dipakai mengangkut barang.
Hidangan ikan mentah berbumbu jeruk khas Peru?|Ceviche|Sushi|Gohu|Poke|Jadi kebanggaan nasional.
Garis raksasa di gurun Peru?|Garis Nazca|Garis Wallace|Garis Maginot|Stonehenge|Terlihat jelas dari udara.
=Buenos Aires|Festival Tango|-58.4|-34.6|obelisk,#f4f1e8
Buenos Aires ibu kota negara?|Argentina|Uruguay|Paraguay|Chili|Di muara Rio de la Plata.
Tarian terkenal asal Buenos Aires?|Tango|Samba|Salsa|Flamenco|Lahir di kawasan pelabuhan.
Kapten Argentina juara Piala Dunia 2022?|Lionel Messi|Diego Maradona|Di Maria|Lautaro|Final di Qatar.
Monumen tinggi runcing di pusat kota?|Obelisco|Monas|Big Ben|CN Tower|Dibangun 1936.
Stadion berjuluk La Bombonera milik klub?|Boca Juniors|River Plate|Santos|Penarol|Bentuknya seperti kotak cokelat.
=Rio de Janeiro|Karnaval Rio|-43.2|-22.9|statue,#f4f1e8
Rio de Janeiro berada di negara?|Brasil|Argentina|Kolombia|Portugal|Dulu pernah jadi ibu kota.
Patung raksasa di puncak bukit Rio?|Kristus Penebus|Liberty|Spring Temple|Merlion|Berada di Corcovado.
Tarian utama Karnaval Rio?|Samba|Tango|Waltz|Rumba|Sekolah samba berlomba.
Ibu kota Brasil saat ini?|Brasilia|Sao Paulo|Rio|Salvador|Pindah tahun 1960.
Pantai terkenal berbentuk bulan sabit di Rio?|Copacabana|Bondi|Waikiki|Kuta|Ramai saat tahun baru.
=Mexico City|Hari Orang Mati|-99.1|19.4|pyramid,#b5653a
Mexico City ibu kota negara?|Meksiko|Guatemala|Kuba|Panama|Kota besar di dataran tinggi.
Makanan lipat dari tortilla khas Meksiko?|Taco|Pizza|Gyoza|Crepe|Isinya beragam.
Peradaban yang ibu kotanya dulu di sini?|Aztec|Inka|Romawi|Sumeria|Kotanya bernama Tenochtitlan.
Pelukis wanita terkenal Meksiko dengan potret diri?|Frida Kahlo|Georgia O'Keeffe|Yayoi Kusama|Artemisia|Rumah birunya jadi museum.
Tanaman asal pembuat cokelat yang dipakai bangsa Maya dan Aztec?|Kakao|Kopi|Teh|Tebu|Dulu juga jadi alat tukar.
=Havana|Karnaval Havana|-82.4|23.1|oldtown,#f2c9a0
Havana ibu kota negara?|Kuba|Jamaika|Haiti|Dominika|Negara pulau di Karibia.
Kendaraan yang jadi ikon jalanan Havana?|Mobil klasik|Trem gantung|Becak|Gondola|Buatan 1950-an.
Selain cerutu, komoditas terkenal dari Kuba?|Gula|Salju|Gandum|Timah|Kebun tebu luas.
Pemimpin revolusi Kuba 1959?|Fidel Castro|Simon Bolivar|Hugo Chavez|Juan Peron|Berkuasa puluhan tahun.
Sastrawan AS yang lama tinggal dekat Havana?|Ernest Hemingway|Mark Twain|John Steinbeck|Jack London|Menulis The Old Man and the Sea di sana.
=Toronto|Caribana|-79.4|43.7|needle,#e0453a
Toronto berada di negara?|Kanada|Amerika Serikat|Inggris|Australia|Kota terbesar Kanada.
Menara ikon Toronto?|CN Tower|Space Needle|Sky Tower|Tokyo Tower|Sekitar 553 meter.
Daun di bendera Kanada?|Maple|Ek|Zaitun|Palem|Sirupnya terkenal.
Ibu kota Kanada sebenarnya?|Ottawa|Toronto|Vancouver|Montreal|Bukan Toronto.
Air terjun besar dekat Toronto di perbatasan AS?|Niagara|Victoria|Iguazu|Angel|Bisa ditempuh sekitar dua jam.
=Athena|Festival Athena|23.7|38.0|columns,#f4f1e8
Athena ibu kota negara?|Yunani|Italia|Turki|Siprus|Kota sangat tua.
Kuil bertiang di atas Akropolis?|Parthenon|Pantheon|Colosseum|Karnak|Dipersembahkan untuk Athena.
Ajang olahraga yang berasal dari Yunani kuno?|Olimpiade|Piala Dunia|Tour de France|Wimbledon|Versi modern pertama 1896.
Guru dari Plato?|Socrates|Aristoteles|Homer|Archimedes|Tidak meninggalkan tulisan sendiri.
Lomba lari 42 km terinspirasi dari kota dekat Athena?|Marathon|Sparta|Delphi|Korintus|Kisah pembawa pesan.
=Istanbul|Festival Tulip|29.0|41.0|mosque,#8fa8c0
Istanbul berada di negara?|Turki|Yunani|Bulgaria|Iran|Kota terbesar di Turki.
Selat yang membelah Istanbul?|Bosporus|Gibraltar|Hormuz|Malaka|Memisahkan Eropa dan Asia.
Ibu kota Turki sebenarnya?|Ankara|Istanbul|Izmir|Bursa|Sejak 1923.
Nama lama Istanbul?|Konstantinopel|Antiokhia|Persepolis|Kartago|Direbut Ottoman 1453.
Penakluk Konstantinopel?|Muhammad Al-Fatih|Salahuddin|Sulaiman|Harun Ar-Rasyid|Sultan Mehmed II.
=Moskow|Maslenitsa|37.6|55.7|onion,#c0392b
Moskow ibu kota negara?|Rusia|Ukraina|Polandia|Belarus|Negara terluas di dunia.
Kompleks benteng pusat pemerintahan?|Kremlin|Versailles|Alhambra|Windsor|Di tepi Lapangan Merah.
Boneka kayu bersusun khas Rusia?|Matryoshka|Daruma|Wayang golek|Kokeshi|Ukurannya makin kecil.
Manusia pertama di luar angkasa asal Rusia?|Yuri Gagarin|Neil Armstrong|Valentina|Alexei Leonov|Tahun 1961.
Stasiun bawah tanah Moskow terkenal karena?|Interior mewah|Tanpa eskalator|Di atas laut|Terbuat dari es|Seperti istana.
=Madrid|San Isidro|-3.7|40.4|palace,#e8d9b5
Madrid ibu kota negara?|Spanyol|Portugal|Italia|Meksiko|Di tengah semenanjung.
Masakan nasi dengan safron khas Spanyol?|Paella|Risotto|Biryani|Pilaf|Asalnya Valencia.
Klub bola berjuluk Los Blancos?|Real Madrid|Atletico|Barcelona|Sevilla|Kandangnya Bernabeu.
Tarian berirama tepuk dan hentakan asal Spanyol?|Flamenco|Tango|Polka|Samba|Dari Andalusia.
Museum besar Madrid berisi lukisan Velazquez?|Prado|Louvre|Uffizi|Hermitage|Dibuka 1819.
=Roma|Natale di Roma|12.5|41.9|colosseum,#d9b98c
Roma ibu kota negara?|Italia|Yunani|Spanyol|Prancis|Dijuluki Kota Abadi.
Amfiteater kuno ikon Roma?|Colosseum|Parthenon|Pantheon Paris|Alhambra|Tempat gladiator bertarung.
Negara kecil di dalam kota Roma?|Vatikan|San Marino|Monako|Andorra|Negara terkecil di dunia.
Air mancur tempat orang melempar koin?|Trevi|Navona|Versailles|Swarovski|Konon agar kembali ke Roma.
Bulan Juli dinamai dari tokoh Romawi?|Julius Caesar|Augustus|Nero|Hadrian|Agustus dari Augustus.
=Berlin|Berlinale|13.4|52.5|gate,#d8c9a0
Berlin ibu kota negara?|Jerman|Austria|Belanda|Swiss|Kota terbesar Jerman.
Tembok yang dulu membelah Berlin runtuh tahun?|1989|1979|1995|2001|Jerman bersatu setahun kemudian.
Gerbang bertiang ikon Berlin?|Brandenburg|Arc de Triomphe|Gateway|Porta Nigra|Ada patung kereta kuda.
Merek mobil berikut yang berasal dari Jerman?|BMW|Toyota|Fiat|Volvo|Singkatan Bayerische Motoren Werke.
Ilmuwan relativitas yang pernah mengajar di Berlin?|Albert Einstein|Isaac Newton|Niels Bohr|Marie Curie|Nobel Fisika 1921.
=Amsterdam|Kings Day|4.9|52.4|windmill,#c96f4a
Amsterdam ibu kota negara?|Belanda|Belgia|Denmark|Jerman|Pemerintahannya di Den Haag.
Amsterdam terkenal dengan?|Kanal dan sepeda|Gurun|Piramida|Gunung api|Sepedanya sangat banyak.
Bunga ikon Belanda?|Tulip|Sakura|Lotus|Anggrek|Musim semi ramai wisatawan.
Pelukis "The Starry Night" asal Belanda?|Van Gogh|Rembrandt|Vermeer|Picasso|Museumnya ada di Amsterdam.
Gadis penulis buku harian yang bersembunyi di Amsterdam?|Anne Frank|Helen Keller|Malala|Joan of Arc|Rumahnya kini museum.
=Beijing|Imlek|116.4|39.9|pagoda,#c0392b
Beijing ibu kota negara?|Tiongkok|Jepang|Korea|Mongolia|Pusat pemerintahan.
Bangunan pertahanan sangat panjang di Tiongkok?|Tembok Besar|Tembok Berlin|Limes|Tembok Ratapan|Dekat Beijing ada bagian Badaling.
Kompleks istana kaisar di Beijing?|Kota Terlarang|Potala|Istana Musim Dingin|Versailles|Dulu tertutup bagi rakyat.
Hewan hitam putih ikon Tiongkok?|Panda|Beruang kutub|Zebra|Pinguin|Makan bambu.
Beijing jadi kota pertama yang menggelar Olimpiade musim panas dan?|Musim dingin|Paragames kuda|Piala Dunia|Asian Beach|2008 dan 2022.
=Shanghai|Festival Lampion|121.5|31.2|pearl,#d9579b
Shanghai berada di negara?|Tiongkok|Taiwan|Vietnam|Jepang|Kota pelabuhan besar.
Menara bola-bola ikon Shanghai?|Oriental Pearl|Canton Tower|Tokyo Skytree|N Seoul|Di kawasan Pudong.
Mata uang Tiongkok?|Yuan|Yen|Won|Baht|Disebut juga renminbi.
Sungai yang membelah Shanghai?|Huangpu|Mekong|Gangga|Han|Bermuara ke Yangtze.
Kawasan tepi sungai bergaya Eropa di Shanghai?|The Bund|Ginza|Myeongdong|Soho|Berhadapan dengan Pudong.
=Seoul|Chuseok|127.0|37.6|hanok,#2e6b45
Seoul ibu kota negara?|Korea Selatan|Korea Utara|Jepang|Tiongkok|Kota padat dan modern.
Sayur fermentasi khas Korea?|Kimchi|Acar Hokkaido|Sauerkraut|Asinan|Disajikan hampir tiap makan.
Huruf yang dipakai bahasa Korea?|Hangeul|Kanji|Hiragana|Thai|Diciptakan abad ke-15.
Sungai besar yang membelah Seoul?|Han|Yalu|Nakdong|Sumida|Tepinya ramai untuk piknik.
Raja yang memprakarsai Hangeul?|Sejong|Taejo|Gojong|Sukjong|Wajahnya ada di uang 10.000 won.
=Hong Kong|Perahu Naga|114.2|22.3|towers,#1f7a8c
Makanan kecil kukus khas Hong Kong?|Dimsum|Sushi|Tapas|Kimbap|Dinikmati bersama teh.
Negara Eropa yang dulu memerintah Hong Kong?|Inggris|Portugal|Prancis|Belanda|Diserahkan 1997.
Tempat tertinggi favorit melihat kota?|Victoria Peak|Table Mountain|Namsan|Fuji|Naik Peak Tram.
Kota tetangga Hong Kong bekas koloni Portugis?|Makau|Guangzhou|Shenzhen|Xiamen|Terkenal dengan egg tart.
Bintang laga yang patungnya ada di tepi pelabuhan?|Bruce Lee|Jackie Chan|Jet Li|Donnie Yen|Di Avenue of Stars.
=Sydney|Vivid Sydney|151.2|-33.9|opera,#f4f1e8
Sydney berada di negara?|Australia|Selandia Baru|Kanada|Inggris|Kota terbesar Australia.
Gedung beratap seperti layar di Sydney?|Opera House|Burj Al Arab|Louvre|Lotus Temple|Dibuka 1973.
Ibu kota Australia sebenarnya?|Canberra|Sydney|Melbourne|Perth|Bukan Sydney.
Hewan berkantong khas Australia?|Kanguru|Jerapah|Panda|Rusa kutub|Ada di lambang negara.
Arsitek Sydney Opera House asal?|Denmark|Italia|Jepang|Brasil|Jorn Utzon.
=Dubai|Dubai Shopping Festival|55.3|25.2|burj,#c9ced4
Dubai berada di negara?|Uni Emirat Arab|Qatar|Arab Saudi|Oman|Salah satu dari tujuh emirat.
Gedung tertinggi dunia di Dubai?|Burj Khalifa|Shanghai Tower|Petronas|Merdeka 118|Sekitar 828 meter.
Ibu kota Uni Emirat Arab?|Abu Dhabi|Dubai|Sharjah|Doha|Bukan Dubai.
Pulau buatan di Dubai berbentuk?|Pohon palem|Bintang|Ikan|Bulan|Palm Jumeirah.
Mata uang UEA?|Dirham|Riyal|Dinar|Lira|Disingkat AED.
=Singapura|National Day|103.8|1.3|merlion,#f4f1e8
Patung ikon Singapura?|Merlion|Sphinx|Little Mermaid|Garuda|Kepala singa berbadan ikan.
Bandara terkenal dengan air terjun dalam gedung?|Changi|Incheon|Haneda|Hamad|Ada Jewel Changi.
Arti nama Singapura?|Kota singa|Kota ikan|Pulau emas|Muara lumpur|Dari bahasa Sanskerta.
Hiasan taman raksasa berbentuk pohon di Singapura?|Supertree|Skytree|Baobab City|Tree of Life|Ada di Gardens by the Bay.
Tahun Singapura menjadi negara merdeka?|1965|1945|1957|1984|Berpisah dari Malaysia.
=Los Angeles|Oscar|-118.2|34.1|hills,#8a9a5a
Los Angeles berada di negara bagian?|California|Texas|Florida|Nevada|Pantai barat AS.
Kawasan industri film di Los Angeles?|Hollywood|Broadway|Bollywood|Silicon Valley|Ada tulisan besar di bukit.
Penghargaan film yang digelar di kota ini?|Oscar|Palme d'Or|Golden Bear|Citra|Academy Awards.
Pantai dengan dermaga berbianglala?|Santa Monica|Copacabana|Bondi|Waikiki|Ujung Route 66.
Tahun Los Angeles dijadwalkan menggelar Olimpiade lagi?|2028|2026|2030|2036|Setelah 1932 dan 1984.
=Paris|Bastille Day|2.35|48.85|eiffel,#8a6a4a
Paris ibu kota negara?|Prancis|Belgia|Swiss|Italia|Dijuluki Kota Cahaya.
Menara besi ikon Paris?|Eiffel|Pisa|CN Tower|Big Ben|Selesai 1889.
Museum tempat lukisan Mona Lisa?|Louvre|Prado|Orsay|British Museum|Piramida kaca di halamannya.
Sungai yang melewati Paris?|Seine|Thames|Rhine|Danube|Dipakai saat pembukaan Olimpiade 2024.
Katedral Paris yang dibuka lagi 2024 setelah kebakaran?|Notre-Dame|Sacre-Coeur|Reims|Chartres|Terbakar 2019.
=Tokyo|Hanami|139.7|35.7|torii,#d6362b
Tokyo ibu kota negara?|Jepang|Korea|Tiongkok|Taiwan|Wilayah kota sangat padat.
Bunga yang dirayakan saat Hanami?|Sakura|Tulip|Teratai|Mawar|Mekar di musim semi.
Kereta cepat Jepang?|Shinkansen|TGV|Whoosh|ICE|Beroperasi sejak 1964.
Nama lama Tokyo?|Edo|Kyoto|Nara|Osaka|Ganti nama 1868.
Penyeberangan ramai di Tokyo?|Shibuya|Ginza|Akihabara|Ueno|Ratusan orang menyeberang serentak.
=Zurich|Sechselauten|8.5|47.4|alps,#6e7780
Zurich berada di negara?|Swiss|Austria|Jerman|Liechtenstein|Kota terbesar Swiss.
Makanan Swiss dari keju leleh?|Fondue|Ratatouille|Goulash|Pierogi|Dimakan dengan roti.
Pegunungan terkenal di Swiss?|Alpen|Andes|Himalaya|Atlas|Surga ski.
Ibu kota de facto Swiss?|Bern|Zurich|Jenewa|Basel|Disebut kota federal.
Mata uang Swiss?|Franc|Euro|Krona|Pound|Kode CHF.
=London|Notting Hill Carnival|-0.12|51.5|bigben,#c9a96a
London ibu kota negara?|Inggris|Irlandia|Skotlandia|Wales|Juga ibu kota Britania Raya.
Menara jam ikon London?|Big Ben|Eiffel|Jam Gadang|Zytglogge|Nama resminya Elizabeth Tower.
Sungai yang melewati London?|Thames|Seine|Tiber|Elbe|Ada Tower Bridge.
Raja Inggris yang dimahkotai 2023?|Charles III|William V|George VII|Edward IX|Setelah Ratu Elizabeth II wafat.
Kereta bawah tanah London disebut?|The Tube|Metro|U-Bahn|Subway Line|Tertua di dunia.
=New York|Parade Thanksgiving|-74.0|40.7|liberty,#5fb3a1
New York berada di negara?|Amerika Serikat|Kanada|Inggris|Australia|Kota terbesar AS.
Patung hadiah Prancis di New York?|Liberty|Kristus Penebus|David|Merlion|Memegang obor.
Julukan New York?|The Big Apple|City of Angels|Windy City|Sin City|Populer sejak 1970-an.
Markas besar organisasi dunia di New York?|PBB|WHO|UNESCO|WTO|Di tepi East River.
Kawasan bursa saham di New York?|Wall Street|Fleet Street|Downing Street|Orchard Road|Di Manhattan.`,
 air:[['Bandara Suvarnabhumi','✈️','Bangkok'],['Pelabuhan Rotterdam','⚓','Belanda'],['Bandara Hamad','✈️','Doha'],['Pelabuhan Santos','⚓','Brasil']],util:['Listrik Dunia','Air Bersih'],
 near:'Kejar jadwal. Maju ke bandara atau pelabuhan terdekat.',
 swap:{'Jakarta':['Nonton konser. Maju ke Seoul.','Seoul'],'Denpasar':['Liburan dadakan. Maju ke Sydney.','Sydney'],'Pekanbaru':['Nonton karnaval. Maju ke Rio de Janeiro.','Rio de Janeiro'],'Palembang':['Wisata kuliner. Maju ke Bangkok.','Bangkok'],'Yogyakarta':['Wisuda teman. Maju ke London.','London'],'Manado':['Lihat sakura. Maju ke Tokyo.','Tokyo'],'Labuan Bajo':['Safari satwa. Maju ke Nairobi.','Nairobi'],'Surabaya':['Proyek kantor. Maju ke Dubai.','Dubai'],'Mataram':['Nonton balapan malam. Maju ke Singapura.','Singapura'],'Medan':['Mudik mendadak. Maju ke Jakarta.','Jakarta'],'Banda Aceh':['Umroh plus wisata. Maju ke Istanbul.','Istanbul'],'Jayapura':['Tugas ke barat jauh. Maju ke New York.','New York'],
  'Padang':['Pameran dagang. Maju ke Shanghai.','Shanghai'],'Makassar':['Lihat piramida. Maju ke Kairo.','Kairo'],'Bandung':['Konferensi. Maju ke Berlin.','Berlin'],'Semarang':['Pekan mode. Maju ke Paris.','Paris'],'Pontianak':['Belanja akhir pekan. Maju ke Hong Kong.','Hong Kong']},
 easy:EXTRA.WEASY.map(l=>l.split('|')),hard:EXTRA.WHARD.map(l=>l.split('|')),tren:bank(EXTRA.WTREN.join('\n')),bangsa:bank(EXTRA.WWAWASAN.join('\n')),
 ll:(lon,lat)=>[lon*6.2,-(lat-12)*6.4],
 isles:[
  [[-168,66],[-140,70],[-95,70],[-60,55],[-65,45],[-80,32],[-81,25],[-97,26],[-97,16],[-83,9],[-105,20],[-117,32],[-125,48],[-165,55]],
  [[-80,9],[-60,10],[-35,-6],[-40,-22],[-58,-35],[-68,-52],[-74,-45],[-71,-18],[-81,-5]],
  [[-10,36],[-9,43],[-2,48],[8,55],[10,64],[28,70],[40,66],[40,46],[28,41],[23,37],[12,44],[3,43]],
  [[-6,50],[2,52],[-2,58],[-7,57]],
  [[-17,15],[-10,32],[10,37],[32,31],[43,11],[51,11],[40,-12],[33,-27],[18,-35],[12,-17],[9,4],[-8,4]],
  [[40,46],[40,66],[70,73],[140,72],[178,66],[160,60],[142,54],[130,42],[122,31],[108,20],[100,8],[95,17],[88,22],[78,8],[68,24],[57,25],[55,17],[43,13],[35,30],[28,41]],
  [[131,32],[136,35],[141,36],[142,44],[139,39]],
  [[95,5],[106,-6],[115,-8],[126,-8],[141,-2],[141,-9],[132,-3],[119,1],[109,1]],
  [[114,-22],[130,-12],[143,-11],[153,-28],[146,-39],[132,-32],[115,-34]]].map((p,i)=>({p,c:['#e0a458','#6fae5c','#8a7bc8','#8a7bc8','#e9c46a','#d98c8c','#d98c8c','#4fa877','#c97f4f'][i]}))});
// pindah versi: isi papan diganti di tempat supaya mesin, bot, dan room tetap sama
let MAP=BASE_MAP;
function setMap(id){const m=MAPS[id]||BASE_MAP;MAP=m;m.tiles.forEach((t,i)=>{BOARD[i]={...t};});return m;}

// ANIMASI: kartu, pembayaran, garasi kendaraan, tutorial
const FXMS={rent:2400,card:4800,banner:1900,veh:2400,pay:1300,answer:2900};
let wasBusy=false,fxTimers=[];
const later=(f,ms)=>fxTimers.push(setTimeout(f,ms));
const isBusy=()=>!!anim||animQ.length>0||diceUntil>Date.now()||fxQ.length>0||fxUntil>Date.now();
function clearFx(){fxTimers.forEach(clearTimeout);fxTimers=[];$('fx').innerHTML='';$('stage').className='';$('stage').dataset.sig='';$('tip').className='';fxUntil=0;}
function el(html,parent=$('fx')){const d=document.createElement('div');d.innerHTML=html;const e=d.firstElementChild;parent.appendChild(e);return e;}
function confetti(box){for(let i=0;i<36;i++){const c=el(`<i class="conf" style="left:${Math.random()*100}%;background:${COLORS[i%6]};animation-delay:${Math.random()*.4}s"></i>`,box);later(()=>c.remove(),2400);}}
function veil(html,ms){const v=el(`<div class="veil">${html}</div>`);v.onclick=()=>v.remove();later(()=>v.remove(),ms);return v;}
function rentFx(e){const t=BOARD[e.tile],why=e.h==3?'🏨 Hotel':e.h?'🏠'.repeat(e.h)+' '+e.h+' rumah':e.full?'Grup lengkap, sewa dobel':t.type=='city'?'Tanah kosong':t.name;
 veil(`<div class="banner"><i>💸</i>Bayar sewa ${e.amt}<small>${esc(G.players[e.p].name)} → ${esc(G.players[e.to].name)}</small><small>${esc(t.name)} · ${why}${e.fest?' · 🎉 festival x2':''}</small></div>`,FXMS.rent);sfx('coins');}
function cardFx(e){
 const k=e.kind=='chance'?'#f28c28':'#2f7fe0',name=e.kind=='chance'?'Kesempatan':'Dana Umum';
 const v=veil(`<div class="ray"></div><h2>${name}</h2><p>${esc(G.players[e.p].name)} memilih kartu ${e.k+1}</p><div class="trio" style="--k:${k}">${e.texts.map((t,i)=>`<div class="rv${i==e.k?' sel':''}" style="animation-delay:${i==e.k?.2:1.1}s"><span>${esc(t)}</span></div>`).join('')}</div>`,FXMS.card);
 sfx('flip');later(()=>{if(v.isConnected)confetti(v);sfx('tada');},600);later(()=>sfx('flip'),1100);navigator.vibrate&&navigator.vibrate([40,40,120]);}
function answerFx(e){
 veil(`<div class="ans" style="--c:${e.ok?'#1f9d55':'#d6362b'}"><div class="big">${e.ok?'🥳':e.late?'😴':'🙈'}</div><h2>${e.ok?'BENAR!':e.late?'Waktu habis':'SALAH'}</h2><p>${esc(G.players[e.p].name)} · ${esc(e.q)}</p><p>Jawaban: <b>${esc(e.right)}</b></p><p class="w">${esc(e.exp)}</p><h2>${esc(e.text)}</h2></div>`,FXMS.answer);
 sfx(e.ok?'tada':'wahwah');}
function spot(i){ // posisi kartu pemain di layar; null = bank
 const g=$('game').getBoundingClientRect(),c=i==null?null:$('players').children[i];
 if(!c)return[g.width/2,g.height*.42];const r=c.getBoundingClientRect();return[Math.max(30,Math.min(g.width-30,r.left-g.left+r.width/2)),r.top-g.top+r.height/2];}
function payFxPlay(list){sfx(list.some(e=>e.amt>=100)?'kaching':'coins');
 if(list.some(e=>e.from==null||e.to==null)){const b=el('<div class="bank">🏦</div>');later(()=>b.remove(),1250);}
 for(const e of list){const a=spot(e.from),b=spot(e.to),n=Math.max(4,Math.min(12,Math.round(e.amt/20)+3));
  for(let k=0;k<n;k++){const c=el('<span class="coin">🪙</span>'),mx=(a[0]+b[0])/2+(Math.random()*140-70),my=(a[1]+b[1])/2+(Math.random()*100-20);
   const at=(x,y,s)=>`translate(${x-12}px,${y-12}px) scale(${s})`;c.style.opacity=0;
   c.animate&&c.animate([{transform:at(a[0],a[1],.6),opacity:1},{transform:at(mx,my,1.5),opacity:1},{transform:at(b[0],b[1],.8),opacity:1}],{duration:750,delay:k*40,easing:'ease-in-out'});later(()=>c.remove(),760+k*40);}
  for(const [p,i,txt,col] of [[a,e.from,'-'+e.amt,'#ff6b6b'],[b,e.to,'+'+e.amt,'#5dff9a']])if(i!=null){const t=el(`<div class="amt" style="left:${p[0]}px;top:${p[1]+14}px;color:${col}">${txt}</div>`);later(()=>t.remove(),1350);}}}
// gambar 3D kendaraan untuk garasi
let thumbR=null;const thumbs={};
function thumb(level,color){
 const key=level+color;if(thumbs[key])return thumbs[key];if(!window.THREE)return'';
 try{if(!thumbR){thumbR=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});thumbR.setSize(300,300,false);}
  const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xffffff,0x445566,.95));const l=new THREE.DirectionalLight(0xffffff,.6);l.position.set(60,90,40);s.add(l);
  const m=vehicleMesh(level,color);m.rotation.y=.9;s.add(m);const b=new THREE.Box3().setFromObject(m),c=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length()/2;
  const cam=new THREE.PerspectiveCamera(30,1,1,2000),d=r*3.5;cam.position.set(c.x+d*.3,c.y+d*.45,c.z+d*.85);cam.lookAt(c);thumbR.render(s,cam);return thumbs[key]=thumbR.domElement.toDataURL();}catch(e){return'';}}
const dice=f=>f.map(n=>`<span class="die">${n}</span>`).join('');
function renderStage(busy){
 const e=$('stage');if(!G||!['vehicle','pick'].includes(G.phase)||busy){e.className='';e.dataset.sig='';return;}
 if(G.phase=='pick'){const p=G.turn,P=G.players[p],v=view(),mine=v===p&&actors(G).includes(v)&&mode!='demo',k=G.pick.kind=='chance'?'#f28c28':'#2f7fe0',sig=['pick',p,mine,G.rn,G.pick.kind].join();
  e.className='on';if(e.dataset.sig==sig)return;e.dataset.sig=sig;sfx('shuffle');
  e.innerHTML=`<h3 style="margin-top:10%">${G.pick.kind=='chance'?'❓ Kesempatan':'🎁 Dana Umum'}</h3><p>${mine?'Pilih satu kartu. Deg-degan ya!':esc(P.name)+' sedang memilih kartu…'}</p><div class="trio" style="--k:${k}">`+Array.from({length:G.pick.n||3},(_,i)=>i).map(i=>btn(G.pick.kind=='chance'?'❓':'🎁',{type:'pick',k:i},'pc',!mine)).join('')+'</div>';return;}
 const p=G.turn,P=G.players[p],v=view(),mine=v===p&&actors(G).includes(v)&&mode!='demo',c=upCost(G,p);
 const sig=[p,P.veh,P.cash,P.disc,mine].join();e.className='on';if(e.dataset.sig==sig)return;e.dataset.sig=sig;
 e.innerHTML=`<h3>🏁 ${esc(P.name)} lewat START</h3><p>${mine?'Garasi terbuka. Pilih kendaraanmu.':esc(P.name)+' sedang memilih kendaraan…'} · uang ${P.cash}</p><div class="garage">`+
  VEH.slice(1).map((x,k)=>{const lv=k+1,st=lv<=P.veh?'own':lv==P.veh+1?'next':'lock';return `<div class="vc ${st}"><img alt="${x.name}" src="${thumb(lv,P.color)}"><b>${x.icon} ${x.name}</b>${dice(x.faces)}<div>${st=='own'?'✅ sudah punya':st=='next'?'Harga <b>'+c+'</b>':'🔒 '+x.cost}</div></div>`;}).join('')+'</div>'+
  (mine?btn(P.cash>=c?`Beli ${VEH[P.veh+1].name} (${c})`:`Uang kurang (butuh ${c})`,{type:'vehUp'},'go big',P.cash<c)+btn('Tidak beli, lanjut',{type:'vehNo'},'big'):'');}
function playFx(e){
 if(e.type=='rent')rentFx(e);else if(e.type=='card')cardFx(e);else if(e.type=='answer')answerFx(e);
 else if(e.type=='banner'){sfx({'🚔':'siren','💥':'sad','🎉':'fanfare','🔨':'gavel','🏠':'kaching','🏨':'fanfare'}[e.icon]||'tada');const v=veil(`<div class="banner"><i>${e.icon}</i>${esc(e.title)}<small>${esc(e.sub||'')}</small></div>`,FXMS.banner);if(e.icon!='🚔'&&e.icon!='💥')confetti(v);}
 else if(e.type=='veh'){const P=G.players[e.p];sfx(e.level?'horn':'sad');const v=veil(e.level?`<div class="banner">${esc(P.name)} memilih<img class="vbig" src="${thumb(e.level,P.color)}" alt="">${VEH[e.level].icon} ${VEH[e.level].name}!</div>`:`<div class="banner"><i>🙅</i>${esc(P.name)}<small>tidak beli kendaraan kali ini</small></div>`,FXMS.veh);if(e.level)confetti(v);}}
setInterval(()=>{
 if(!G)return;const now=Date.now();if(fxUntil>now||diceUntil>now||anim)return;
 const e=fxQ[0];
 if(e){if(animQ.some(m=>m.n<=e.mv))return;wasBusy=true;
  if(e.type=='pay'){const list=[];while(fxQ.length&&fxQ[0].type=='pay'&&fxQ[0].mv==e.mv)list.push(fxQ.shift());payFxPlay(list);}else{fxQ.shift();playFx(e);}
  fxUntil=now+FXMS[e.type];return;}
 if(animQ.length)return;if(popPending)showPop();if(wasBusy){wasBusy=false;render();}},80);
// ---------- coba main dipandu ----------
let seenTips={},tipKey='';
const TIPS={roll:'Tekan Kocok dadu, lalu STOP. Kamu maju sesuai jumlah dadu.',buy:'Beli langsung, atau jawab 3 soal dulu untuk diskon sampai 25%.',
 pick:'Enam kartu tertutup. Pilih satu, untung-untungan.',auction:'Lelang dibuka 60% harga. Naikkan 1, 2, atau 5. Penawar tertinggi menang.',vehicle:'Lewat START dapat 200. Kendaraan memberi 1 dadu tambahan.',quiz:'Makin susah soalnya, makin besar hadiahnya.',
 end:'Giliran selesai otomatis. Tombol 💼 untuk lihat aset dan bangun rumah, 🗺️ untuk lihat seluruh peta.',bonus:'Angka dadu kendaraan boleh dipakai atau tidak. Lihat dulu tujuannya.',debt:'Uang kurang. Jual aset untuk menutupnya.'};
function coach(busy){
 const t=$('tip');if(mode!='try'||!G||busy||G.turn!==0&&G.phase!='auction'){t.className='';return;}
 const k=G.phase;if(!TIPS[k]){t.className='';return;}
 if(tipKey!==k){if(seenTips[k]){t.className='';return;}seenTips[k]=1;tipKey=k;}
 t.textContent='💡 '+TIPS[k];t.className=k=='vehicle'?'':'on';}
function startTry(){mode='try';me=0;code='';seenTips={};tipKey='';showCode();startGame([{name:myName()},{name:'Budi',bot:true}],10);
 for(const P of G.players){P.lap=1;P.cash=300;}G.log.push('Latihan: uang 300, langsung boleh beli.');G.seq++;sync();}
// ---------- tonton cara main ----------
let demoI=0,demoTimer;
function jump(seat,tile){const P=G.players[seat],n=Math.min(4,tile);G.turn=seat;G.phase='roll';P.pos=tile-n;G.dice=[2,2,null];G.rn++;walk(G,n);}
const cityAt=n=>BOARD.findIndex(t=>t.name==n);
const answerRight=()=>act(G,G.turn,{type:'answer',choice:G._.ans});
const DEMO=[
 ['Selamat datang! Kamu juragan yang keliling kota. Semua mulai dengan uang 50.',()=>{}],
 ['Putaran pertama pakai 6 dadu dan belum bisa beli apa-apa.',()=>{G.turn=0;G.phase='roll';G.dice=[1,2,null,1,1,1,1];G.rn++;walk(G,7);}],
 ['Lewat START dapat 200, lalu mampir ke garasi. Kendaraan memberi dadu tambahan.',()=>{G.turn=0;G.phase='roll';G.players[0].pos=N-4;G.dice=[2,3,null];G.rn++;walk(G,5);}],
 ['Kamu memilih sepeda. Semua pemain melihat pilihanmu.',()=>{if(G.phase!='vehicle'){G.turn=0;G.phase='vehicle';G.pend=0;}act(G,0,{type:'vehUp'});}],
 ['Berhenti di kota kosong: beli langsung, atau jawab 3 soal tentang daerahnya.',()=>jump(0,cityAt(MAP.demo[0]))],
 ['Contoh soal diskon. Makin susah, diskonnya makin besar.',()=>{act(G,0,{type:'discQuiz'});}],
 ['Jawab benar tiga kali, harga turun 25%.',()=>{while(G.phase=='quiz')answerRight();}],
 ['Dibeli lebih murah! Kota itu sekarang berbendera warnamu.',()=>{act(G,0,{type:'buy'});}],
 ['Pemain lain berhenti di kotamu? Dia bayar sewa.',()=>{G.players[1].lap=1;jump(1,cityAt(MAP.demo[0]));}],
 ['Kesempatan dan Dana Umum: kamu pilih 1 dari 6 kartu.',()=>{G.players[0].lap=1;jump(0,BOARD.findIndex((t,i)=>t.type=='fund'&&i>6));}],
 ['Kartu lain ikut dibuka, biar tahu apa yang kamu lewatkan.',()=>{if(G.phase=='pick')act(G,G.turn,{type:'pick',k:1});}],
 ['Kalau tidak dibeli, kota dilelang mulai 60% harga. Yang menolak beli tidak boleh ikut.',()=>{G.players[1].cash=250;G.players[2].lap=1;G.players[2].cash=250;G.players[0].cash=Math.max(G.players[0].cash,200);jump(0,cityAt(MAP.demo[1]));if(G.phase=='buy')act(G,0,{type:'skip'});}],
 ['Penawaran naik 1, 2, atau 5 sampai yang lain mundur.',()=>{act(G,1,{type:'bid',inc:0});act(G,2,{type:'bid',inc:5});act(G,1,{type:'bid',inc:2});act(G,2,{type:'pass'});if(G.phase=='auction')endAuction(G);G.seq++;}],
 ['Ada juga kuis tren dan kuis wawasan.',()=>jump(0,BOARD.findIndex(t=>t.sub=='tren'))],
 ['Menang kalau lawan bangkrut, atau paling kaya saat waktu habis. Siap? Coba main dipandu!',()=>{G.phase='end';G.quiz=null;}],
];
const demoPanel=()=>`<p class="say">${DEMO[demoI][0]}</p>${G.phase=='quiz'?`<p class="q">${esc(G.quiz.q)}</p><p class="w">${G.quiz.opts.map(esc).join(' · ')}</p>`:''}<p class="w">${demoI+1} / ${DEMO.length}</p>`+(demoI<DEMO.length-1?btn('Lanjut ▶',{type:'demoNext'},'go big'):btn('Selesai',{type:'menu'},'go big'));
function demoNext(){clearTimeout(demoTimer);if(mode!='demo')return;
 if(isBusy()){demoTimer=setTimeout(demoNext,500);return;}
 if(demoI>=DEMO.length-1)return;demoI++;popPending=null;$('pop').classList.remove('on');DEMO[demoI][1]();G.seq++;sync();demoTimer=setTimeout(demoNext,8500);}
function startDemo(){mode='demo';me=0;code='';demoI=0;showCode();startGame([{name:'Kamu'},{name:'Budi',bot:true},{name:'Sari',bot:true}],0);clearTimeout(demoTimer);demoTimer=setTimeout(demoNext,5000);}

// TAMPILAN + ROOM (host jadi server)
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const CID=store.get('jr_cid')||Math.random().toString(36).slice(2,10);store.set('jr_cid',CID);
let mode=null,G=null,seats=[],me=0,code='',peer=null,conns=new Map(),hostConn=null,deadline=0,sheet=null,offerSel=null;
const isHost=()=>mode!='client';
let seenRn=0,seenBid='';
const alertBox=t=>{$('actions').innerHTML='<p>'+t+'</p>';};
let popTimer,popPending=null,seenPop=0;
function showPop(){const p=popPending;if(!p)return;popPending=null;if(p.title=='Kesempatan'||p.title=='Dana Umum')return;const e=$('pop');
 e.innerHTML=`<div class="card" style="--c:${p.color||'#b7791f'}"><div class="ic">${p.icon||''}</div><div><b>${esc(p.title)}</b><small>${esc(G.players[p.p].name)}</small><p>${esc(p.text)}</p></div></div>`;
 e.classList.add('on');clearTimeout(popTimer);popTimer=setTimeout(()=>e.classList.remove('on'),5000);}
// ---------- panel ----------
const humans=()=>G.players.map((p,i)=>i).filter(i=>!G.players[i].bot);
function view(){ // kursi yang dikendalikan HP ini
 if(mode=='local'){const a=actors(G).find(i=>!G.players[i].bot);return a!=null?a:(G.players[G.turn].bot?humans()[0]:G.turn);}return me;}
const btn=(label,m,cls='',dis=false)=>`<button class="${cls}" ${dis?'disabled':''} data-m='${JSON.stringify(m)}'>${label}</button>`;
function render(){
 if(!G)return;paintBoard();
 const v=view(),P=v>=0?G.players[v]:null,T=G.players[G.turn],busy=isBusy();
 $('players').innerHTML=G.players.map((p,i)=>`<div class="pl${i==G.turn?' cur':''}${p.out?' out':''}" style="--c:${p.color}"><b>${VEH[p.veh].icon} ${esc(p.name)}${p.jail?' 🚔':''}</b><span>💵 ${p.cash}</span><small>total ${worth(G,i)}</small></div>`).join('');
 const cur=document.querySelector('.pl.cur');if(cur)$('players').scrollLeft=cur.offsetLeft-60;
 const d=G.dice;$('dice').innerHTML=d?`<i>${d[0]}</i><i>${d[1]}</i>${d.slice(3).map(n=>`<i>${n}</i>`).join('')}${d[2]!=null?`<i class="vd">+${d[2]}</i>`:''}`:'';
 $('log').textContent=G.log[G.log.length-1]||'';
 let h='',title='';const mine=P&&!P.out&&actors(G).includes(v)&&!busy;
 if(G.phase=='over'){title=`🏆 ${esc(G.players[G.winner].name)} menang!`;h=G.players.map((p,i)=>i).sort((a,b)=>worth(G,b)-worth(G,a)).map((i,k)=>`<p>${k+1}. ${esc(G.players[i].name)}: ${worth(G,i)}</p>`).join('')+btn('Kembali ke menu',{type:'menu'},'go');}
 else if(G.phase=='auction'){const a=G.auction,t=BOARD[a.tile];title=`🔨 Lelang ${t.name} (harga ${t.price})`;
  h=`<p class="bidnow">${a.bid}</p><p>${a.high!=null?`Tertinggi: <b>${esc(G.players[a.high].name)}</b>`:'Harga buka 60%. Belum ada tawaran.'}</p>`+(mine?(a.high==null?btn('Tawar '+a.bid,{type:'bid',inc:0},'go',P.cash<a.bid):[1,2,5].map(n=>btn('+'+n,{type:'bid',inc:n},'go',P.cash<a.bid+n)).join(''))+btn('Mundur',{type:'pass'}):'<p class="w">Menunggu penawar lain…</p>');}
 else if(G.phase=='quiz'){const q=G.quiz,LV=['','mudah','sedang','susah'];
  title={jail:'🎓 Kuis penjara',stage:'🎤 Panggung Kuis (dobel)',tren:'🔥 '+MAP.names.tren,bangsa:'🦅 '+MAP.names.bangsa,jkt:'🏙️ '+MAP.names.jkt,pop:'🎵 '+MAP.names.pop,disc:`🏷️ Kuis diskon ${G.disc?G.disc.step+1:1}/3 · ${BOARD[T.pos].name}`}[q.kind];
  const info=q.kind=='disc'?`${LV[q.lvl]} · benar +${q.pct}% · terkumpul ${G.disc.pct}%`:q.kind=='jail'?'benar langsung bebas':`${LV[q.lvl]} · benar +${q.reward} · salah -${q.penalty}`;
  h=(mode=='local'&&!T.bot?`<p class="who" style="--c:${T.color}">${esc(T.name)} yang menjawab</p>`:'')+(busy?'<p class="w">Siap-siap…</p>':`<p class="w">${info}</p><p class="q">${esc(q.q)}</p><div class="opts">${q.opts.map((o,i)=>btn(esc(o),{type:'answer',choice:i,n:q.n},'',!mine)).join('')}</div>`+(mine?'':`<p class="w">${esc(T.name)} sedang menjawab</p>`));}
 else if(G.phase=='pick'){title='🃏 Pilih kartu';h='<p class="w">Pilih 1 dari 6 kartu.</p>';}
 else if(G.phase=='trade'){const t=G.trade;title='🤝 Tawaran beli';h=`<p>${esc(G.players[t.from].name)} mau beli <b>${BOARD[t.tile].name}</b> dari ${esc(G.players[t.to].name)} seharga ${t.amount}.</p>`+(mine?btn('Jual',{type:'accept'},'go')+btn('Tolak',{type:'reject'}):'<p class="w">Menunggu jawaban…</p>');}
 else{title=v===G.turn&&!(mode=='local'&&T.bot)?`Giliran ${mode=='local'?esc(T.name):'kamu'}`:`Giliran ${esc(T.name)}`;
  if(!mine)h=`<p class="w">${busy?'Bergerak…':'Sambil menunggu, pantau papan.'}</p>`;
  else if(G.phase=='roll'){h=btn(mode=='local'?`🎲 ${esc(T.name)}, kocok dadu`:'🎲 Kocok dadu',{type:'shake'},'go big');if(P.jail)h+=btn('Bayar 50',{type:'payJail'},'',P.cash<50)+(P.cards?btn('Pakai kartu',{type:'cardJail'}):'')+(P.jailAsked?'':btn('Kuis sulit',{type:'quizJail'}));}
  else if(G.phase=='bonus'){const a=d[0]+d[1];h=`<p>${VEH[P.veh].icon} Dadu kendaraan: ${d[2]}. Mau dipakai?</p>`+[[false,a],[true,a+d[2]]].filter((x,i)=>i==0||d[2]>0).map(([u,n])=>{const k=(P.pos+n)%BOARD.length,t=BOARD[k],o=owner(G,k);return btn(`Maju ${n}<small>${t.name}${o!=null&&o!=v?' · sewa '+rentOf(G,k):o==null&&t.price&&t.type!='tax'?' · harga '+t.price:''}</small>`,{type:'bonus',use:u},'go');}).join('');}
  else if(G.phase=='vehicle')h='<p class="w">Pilih di garasi.</p>';
  else if(G.phase=='buy'){const t=BOARD[P.pos],c=buyPrice(G,P.pos),d=G.disc;h=(d?`<p>🏷️ Diskon <b>${d.pct}%</b> dari ${t.price}</p>`:'')+btn(`Beli ${t.name} (${c})`,{type:'buy'},'go big',P.cash<c)+(t.type=='city'&&!d?btn('🎓 Kuis dulu, diskon s/d 25%',{type:'discQuiz'},'go big'):'')+btn('Tidak, lelang',{type:'skip'});}
  else if(G.phase=='debt'){h=`<p>Uangmu kurang ${-P.cash}. Jual aset dulu.</p>`+btn('Jual otomatis',{type:'auto'},'go');}
  else if(G.phase=='end'){const i=P.pos,t=BOARD[i];
    if(t.type=='city'&&owner(G,i)===v){const lv=houses(G,i);
     if(mayBuild(G,v,i)){const c=buildCost(i);h=btn(`${lv==2?'🏨 Bangun hotel':'🏠 Bangun rumah'} di ${t.name} (${c})<small>sewa ${rentOf(G,i)} → ${rentAt(G,i,lv+1)}${P.cash<c?' · uang kurang':''}</small>`,{type:'build',tile:i},'go big',P.cash<c);}
     else h=`<p class="w">${lv==3?'🏨 Sudah hotel.':'Sudah bangun giliran ini.'} Sewa ${t.name}: ${rentOf(G,i)}</p>`;}
    if(Object.keys(G.props).some(k=>+k!==i&&canBuild(G,v,+k)))h+=btn('🏗️ Bangun di kota lain',{type:'assets'});
    const again=G.again&&!P.jail;
    if(canBuildAny(G,v))h+=btn(`${again?'🎲 Kembar! Lempar lagi':'Lewati, selesai giliran ➜'}<small>otomatis dalam 8 detik</small>`,{type:'end'},'big');
    else h+=`<p class="w">${again?'🎲 Kembar! Kamu lempar lagi…':'Giliran lanjut otomatis…'}</p>`;}}
 if(mode=='demo'){title='🎬 Cara main';h=demoPanel();}
 $('title').innerHTML=title;$('actions').innerHTML=h;renderStage(busy);coach(busy);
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
 h+=`<h4>Properti (${mine.length})</h4>`+(mine.length?'<p class="w">Bangun rumah/hotel: saat berhenti di kotamu (1 tingkat per giliran), atau kapan saja di giliranmu kalau satu grup warna sudah lengkap.</p>':'<p class="w">Belum punya.</p>');
 for(const i of mine){const t=BOARD[i],ct=t.type=='city';
  h+=`<div class="row"><span><em style="background:${ct?GROUPS[t.group][0]:'#888'}"></em>${t.name}<small>${ct?`${groupTiles(t.group).filter(k=>owner(G,k)===v).length}/${groupTiles(t.group).length} grup · ${houses(G,i)==3?'hotel':houses(G,i)+' rumah'} · `:''}sewa ${rentOf(G,i)}</small></span>`+
  (ct&&mayBuild(G,v,i)&&manage&&G.phase!='debt'?btn((houses(G,i)==2?'🏨 ':'🏠 ')+buildCost(i)+`<small>sewa → ${rentAt(G,i,houses(G,i)+1)}</small>`,{type:'build',tile:i},'go',P.cash<buildCost(i)):'')+
  (manage&&canSellB(G,v,i)?btn('Jual rumah',{type:'sellB',tile:i}):manage&&canSellP(G,v,i)?btn('Jual '+t.price/2,{type:'sellP',tile:i}):'')+'</div>';}
 if(v===G.turn&&(G.phase=='roll'||G.phase=='end')&&!G.offered){
  const others=Object.keys(G.props).map(Number).filter(i=>owner(G,i)!==v&&canSellP(G,owner(G,i),i));
  if(others.length){h+='<h4>Tawar properti lawan (1x per giliran)</h4>';
   for(const i of others){const t=BOARD[i];h+=`<div class="row"><span><em style="background:${t.type=='city'?GROUPS[t.group][0]:'#888'}"></em>${t.name}<small>${esc(G.players[owner(G,i)].name)} · harga ${t.price}</small></span>`+[1.5,2,3].map(x=>btn(Math.round(t.price*x),{type:'offer',tile:i,amount:Math.round(t.price*x)},'',P.cash<t.price*x)).join('')+'</div>';}}}
 const top=e.scrollTop;e.innerHTML=h;e.scrollTop=top;
}
// ---------- kirim aksi ----------
function send(m){
 if(m.type=='demoNext'){demoNext();return;}
 if(mode=='demo'&&m.type!='menu'&&m.type!='close')return;
 if(m.type=='shake'){startShake();return;}
 if(m.type=='assets'){sheet='asset';renderSheet();return;}
 if(m.type=='menu'){quit();return;} if(m.type=='close'){sheet=null;renderSheet();return;}
 if(m.type=='offer')sheet=null;
 if(mode=='client'){hostConn&&hostConn.open&&hostConn.send({t:'act',m,seq:G.seq});return;}
 if(act(G,view(),m))sync();}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(b&&!b.disabled)send(JSON.parse(b.dataset.m));});
function floatEmoji(s,name){sfx(EMOSFX[s]);const e=document.createElement('div');e.className='float';e.textContent=s+' '+name;e.style.left=10+Math.random()*60+'%';$('game').appendChild(e);setTimeout(()=>e.remove(),2200);}
// ---------- terima state ----------
function apply(state,left){
 const fresh=!G||G.gid!==state.gid;G=state;
 if(fresh){setMap(G.map);buildBoard();show('game');seenMv=G.mvn;seenPop=G.pop.n;seenRn=G.rn;seenFx=G.fxn||0;fxQ=[];fxUntil=0;clearFx();animQ=[];anim=null;diceUntil=0;cancelShake();snapCamera();sheet=null;$('pop').classList.remove('on');}
 for(const m of G.mv)if(m.n>seenMv){animQ.push(m);token(m.p);seenMv=m.n;}
 for(const e of G.fx||[])if(e.n>seenFx){fxQ.push(e);seenFx=e.n;}
 if(shaking&&(G.phase!='roll'||view()!==G.turn))cancelShake();
 if(G.rn>seenRn){seenRn=G.rn;landDice();}
 const bid=G.auction?G.auction.bid+':'+G.auction.high:'';if(bid&&bid!==seenBid&&G.auction.high!=null)sfx('blip',G.auction.bid);seenBid=bid;
 if(G.pop.n>seenPop){seenPop=G.pop.n;popPending=G.pop;}
 deadline=left?Date.now()+left:0;render();}
// ---------- host ----------
let lastSeq=-1,botAt=0,lastTick=Date.now(),hostDeadline=0,seenHostMv=0,hostRn=0,hostFx=0;
function pub(){const o={...G};delete o._;return o;}
function sync(){
 if(G.seq!==lastSeq){lastSeq=G.seq;
  let wait=0;for(const m of G.mv)if(m.n>seenHostMv){wait+=m.jump?900:Math.max(600,Math.min(3200,((m.dir<0?m.from-m.to:m.to-m.from)+66)%66*320));seenHostMv=m.n;}
  if(wait>3600)wait=3600;let paid=false;for(const e of G.fx||[])if(e.n>hostFx){hostFx=e.n;if(e.type=='pay'){if(!paid)wait+=1300;paid=true;}else wait+=FXMS[e.type];}if(G.rn>hostRn){hostRn=G.rn;wait+=DICEMS;}const now=Date.now();
  const limit=G.phase=='quiz'?(G.quiz.kind=='jail'?30000:15000):G.phase=='auction'?10000:G.phase=='end'?endMs(G):(mode=='host'?(G.phase=='vehicle'?45000:G.phase=='pick'?20000:30000):0);
  hostDeadline=limit?now+wait+limit:0;botAt=now+wait+(G.phase=='quiz'?2500:G.phase=='auction'?900:G.phase=='vehicle'||G.phase=='pick'?2600:1100);
  if(mode!='client'&&mode!='demo'&&mode!='try')store.set('jr2_save_'+mode,{G,seats:seats.map(s=>({name:s.name,bot:s.bot,cid:s.cid})),code});}
 const left=hostDeadline?Math.max(0,hostDeadline-Date.now()):0;
 for(const [c,s] of conns)if(c.open)c.send({t:'s',G:pub(),me:s,left});
 apply(G,left);}
// hitung mundur besar di tengah; 5 detik terakhir jadi merah dan berdetak
let cdKey='',cdTotal=1,cdLast=null;
function showCount(left,now){
 const c=$('count');
 if(left==null||G.phase=='end'||mode=='demo'||isBusy()||shaking){if(c.className){c.className='';cdLast=null;}return;}
 const key=G.gid+':'+G.seq,ms=Math.max(0,deadline-now);
 if(key!==cdKey){cdKey=key;cdTotal=Math.max(ms,1);cdLast=null;}
 const hot=left<=5,mini=!hot&&(sheet||G.phase=='vehicle'||G.phase=='pick');
 c.className='on'+(hot?' hot':left<=10?' warm':'')+(left<=3?' last':'')+(mini?' mini':'');
 $('cdring').style.strokeDashoffset=283*(1-Math.min(1,ms/cdTotal));
 if(left===cdLast)return;cdLast=left;
 const n=$('cdnum');n.textContent=left;n.style.animation='none';void n.offsetWidth;n.style.animation='';
 $('cdtxt').textContent=!hot?'':left==0?'Waktu habis!':G.phase=='auction'&&G.auction.high!=null?(['','Tiga kali!','Dua kali…','Sekali…'][left]||'Ada yang berani lagi?'):left<=3?'Cepat!':'Waktu hampir habis!';
 if(hot&&left)sfx('beat',left);}
setInterval(()=>{
 const now=Date.now(),dt=now-lastTick;lastTick=now;
 const left=deadline&&G&&G.phase!='over'?Math.max(0,Math.ceil((deadline-now)/1000)):null;showCount(left,now);
 if(!isHost()||!G||!mode||mode=='demo'||G.phase=='over')return;
 G.elapsed+=Math.min(dt,1000);
 if(G.phase=='end'&&sheet&&view()===G.turn)hostDeadline=Math.max(hostDeadline,now+3000); // lagi buka aset, jangan ditutup dulu
 const a=actors(G),auto=i=>G.players[i].bot||(mode=='host'&&i>0&&seats[i]&&!seats[i].conn&&now-(seats[i].off||0)>15000);
 const b=a.find(auto);
 if(b!=null&&now>=botAt){if(!botAct(G,b))timeout(G);botAt=now+900;sync();}
 else if(hostDeadline&&now>hostDeadline){timeout(G);sync();}
},200);
function startGame(list,minutes){setMap(PICK);seats=list;const g=newGame(list,{minutes});g.gid=Date.now();lastSeq=-1;seenHostMv=0;hostRn=0;hostFx=0;G=g;forceFresh();sync();}
function forceFresh(){const g=G;G=null;apply(g,0);}
// ---------- jaringan ----------
// Peer comes from /games/mqnet.js: messages relay through public MQTT brokers, so any network works.
// Brokers do not report a phone that vanished, so both sides send a heartbeat and close whoever stays quiet;
// the close handlers below then reconnect the guest or let a bot take over.
const PREFIX='jrgn-nus2-',QUIET=30000;
setInterval(()=>{const now=Date.now(),beat=c=>{if(!c.open)return;c.send({t:'hb'});if(now-c.seen>QUIET)c.close();};
 if(mode=='host')[...conns.keys()].forEach(beat);else if(mode=='client'&&hostConn)beat(hostConn);},2000);
// chat dan suara room: modulnya di /games/chat.js
const seatOf=i=>({name:G&&G.players[i]?G.players[i].name:seats[i].name,color:COLORS[i]});
Chat.init({active:()=>!!(peer&&peer.open&&((mode=='host'&&seats.length)||(mode=='client'&&hostConn&&hostConn.open))),host:()=>mode=='host',peer:()=>peer,
 conns:()=>[...conns.keys()],up:()=>hostConn,who:c=>{const s=conns.get(c);return s>0&&seats[s]?seatOf(s):null;},me:()=>seatOf(0)},
 {quick:['Mantap!','Buruan dong','Wkwk','Bayar sewa!','👏','😂','🔥'],send:'Kirim',ph:'Ketik pesan…',leave:'Keluar voice',on:'Voice aktif. Tekan 🎤 untuk mute.',denied:'Mic diblokir. Izinkan lewat pengaturan browser.'});
function needPeer(){if(window.Peer)return true;msg('Modul online belum termuat. Cek internet lalu muat ulang.');return false;}
function msg(t){$('msg').textContent=t;}
function hostRoom(saved){
 if(!needPeer())return;mode='host';me=0;
 code=saved?saved.code:Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)]).join('');
 msg('Membuat room…');
 peer=new Peer(PREFIX+code);
 const t=setTimeout(()=>{if(!peer.open){quit();msg('Server room tidak bisa dihubungi. Cek internet lalu coba lagi.');}},9000);
 peer.on('open',()=>{clearTimeout(t);msg('');keepAwake();
  if(saved){seats=saved.seats.map(s=>({...s,conn:null,off:Date.now()+45000}));lastSeq=-1;const g=saved.G;seenHostMv=g.mvn;hostFx=g.fxn||0;hostRn=g.rn;G=g;forceFresh();sync();showCode();}
  else{seats=[{name:myName(),cid:CID,bot:false}];lobby();}});
 peer.on('error',e=>msg('Gangguan koneksi: '+e.type));
 peer.on('disconnected',()=>{setTimeout(()=>peer&&!peer.destroyed&&peer.reconnect(),2000);});
 peer.on('connection',c=>{
  c.on('data',d=>{c.seen=Date.now();if(!d||typeof d!='object'||d.t=='hb'||Chat.data(d,c))return;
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
  hc.on('data',d=>{hc.seen=Date.now();if(!d||d.t=='hb'||Chat.data(d))return;clearTimeout(t);msg('');
   if(d.t=='lobby'){me=d.me;showLobby(d.names,false,d.map);}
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
let PICK=MAPS[store.get('jr_map')]?store.get('jr_map'):'nusantara';
function pickMap(id){PICK=MAPS[id]?id:'nusantara';store.set('jr_map',PICK);const m=MAPS[PICK];
 for(const b of $('vers').querySelectorAll('button'))b.className=b.dataset.v==PICK?'go':'';
 document.querySelector('#home h1').innerHTML=m.title.join('<br>');document.title=m.title.join(' ').replace(/\B\w+/g,w=>w.toLowerCase());}
$('vers').onclick=e=>{const b=e.target.closest('button[data-v]');if(b)pickMap(b.dataset.v);};
$('lver').onchange=()=>{pickMap($('lver').value);if(mode=='host')lobby();};
pickMap(PICK);
const myName=()=>{const n=$('name').value.trim().slice(0,12)||'Pemain';store.set('jr_name',n);return n;};
function lobby(){const names=seats.map(s=>s.name+(s.bot?' 🤖':''));for(const [c,s] of conns)if(c.open)c.send({t:'lobby',names,me:s,map:PICK});showLobby(names,true,PICK);}
function showLobby(names,host,map){$('lname').textContent='Versi '+(MAPS[map]||BASE_MAP).label;$('lver').value=map||'nusantara';show('lobby');$('lcode').textContent=code;
 $('list').innerHTML=names.map((n,i)=>`<li style="--c:${COLORS[i]}">${esc(n)}${i==0?' (host)':''}</li>`).join('');
 $('hostctl').hidden=!host;$('wait').hidden=host;$('bStart').disabled=names.length<2;$('bBot').disabled=names.length>=6;}
function quit(){clearFx();fxQ=[];mode=null;G=null;code='';for(const [c] of conns)c.close();conns.clear();if(peer){peer.destroy();peer=null;}hostConn=null;lock&&lock.release&&lock.release().catch(()=>{});$('room').textContent='';$('sheet').classList.remove('on');sheet=null;show('home');menu();}
function menu(){const s=store.get('jr2_save_solo'),l=store.get('jr2_save_local'),h=store.get('jr2_save_host');let x='';
 for(const [k,d,lab] of [['solo',s,'Lanjutkan solo'],['local',l,'Lanjutkan satu HP'],['host',h,'Lanjutkan room '+(h&&h.code)]])if(d&&d.G&&d.G.phase!='over')x+=`<button data-resume="${k}">${lab} (${(MAPS[d.G.map]||BASE_MAP).label})</button>`;
 $('resume').innerHTML=x;}
$('resume').onclick=e=>{const k=e.target.dataset.resume;if(!k)return;const d=store.get('jr2_save_'+k);if(k=='host')return hostRoom(d);
 mode=k;me=0;seats=d.seats;code='';lastSeq=-1;seenHostMv=d.G.mvn;hostFx=d.G.fxn||0;hostRn=d.G.rn;G=d.G;forceFresh();sync();};
const solo=n=>{mode='solo';me=0;code='';showCode();startGame([{name:myName()},...['Budi','Sari','Togar','Ayu','Made'].slice(0,n).map(name=>({name,bot:true}))],+$('mins0').value);};
$('bSolo').onclick=()=>solo(3);$('bSolo5').onclick=()=>solo(5);
$('bLocal').onclick=()=>{const n=+$('localN').value;mode='local';code='';showCode();startGame(Array.from({length:n},(_,i)=>({name:i==0?($('name').value.trim()?myName():'Pemain 1'):'Pemain '+(i+1)})),+$('mins0').value);};
$('bHost').onclick=()=>hostRoom();$('bJoin').onclick=joinRoom;
$('bBot').onclick=()=>{const names=['Budi','Sari','Togar','Ayu','Made'];seats.push({name:names.find(n=>!seats.some(s=>s.name==n)),bot:true});lobby();};
$('bStart').onclick=()=>{showCode();startGame(seats,+$('mins').value);};
$('bLeave').onclick=quit;
$('bExit').onclick=()=>{const b=$('bExit');if(b.dataset.sure){b.dataset.sure='';b.textContent='☰';quit();}else{b.dataset.sure=1;b.textContent='Keluar?';setTimeout(()=>{b.dataset.sure='';b.textContent='☰';},2500);}};
$('bMap').onclick=()=>{showAll=!showAll;pan=[0,0];zoom=920;$('bMap').textContent=showAll?'🔍':'🗺️';};
$('bMute').textContent=muted?'🔇':'🔊';$('bMute').onclick=()=>{muted=!muted;try{localStorage.setItem('jr_mute',muted?'1':'0');}catch(e){}$('bMute').textContent=muted?'🔇':'🔊';sfx('boing');};
$('bAsset').onclick=()=>{sheet=sheet?null:'asset';renderSheet();};
$('emo').innerHTML=EMOJI.map(e=>`<button data-e="${e}">${e}</button>`).join('');
$('emo').onclick=e=>{const x=e.target.dataset.e;if(!x)return;if(mode=='client')hostConn&&hostConn.open&&hostConn.send({t:'emoji',e:x});else emojiAll(x,seats[0].name);};
$('pop').onclick=()=>$('pop').classList.remove('on');
$('name').value=store.get('jr_name')||'';
$('bDemo').onclick=startDemo;$('bTry').onclick=startTry;
const q=new URLSearchParams(location.search).get('room');if(q)$('code').value=q.slice(0,4);
menu();
/* opened from a room link: ask for a name and go straight in */
Invite.open({title:'Juragan Nusantara',len:4,max:12,name:$('name').value,join:(n,c)=>{$('name').value=n;$('code').value=c;joinRoom();}});
$('bShare').onclick=()=>Invite.share($('bShare'),{title:'Juragan Nusantara',text:'Main Juragan Nusantara bareng yuk! Kode room: '+code,code});
