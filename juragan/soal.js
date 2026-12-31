// Kuis daerah: 3 soal per kota, tiap jawaban benar = diskon 10% saat membeli kota itu.
// Format: # Nama kota (sama persis dengan di game.js), lalu "soal|jawaban benar|salah|salah|salah"
const QUIZ_CITY = (()=>{const o={};let k;for(const l of `
# Banda Aceh
Masjid raya bersejarah kebanggaan Banda Aceh?|Baiturrahman|Istiqlal|Al-Akbar|Al-Mashun
Museum di Banda Aceh dibangun untuk mengenang bencana apa?|Tsunami|Letusan gunung|Banjir bandang|Kebakaran hutan
Tari dari Aceh yang dijuluki tari seribu tangan?|Saman|Piring|Kecak|Tor-tor
# Medan
Istana Kesultanan Deli di Medan?|Istana Maimun|Istana Siak|Istana Pagaruyung|Istana Kadriah
Kain tradisional suku Batak?|Ulos|Songket|Tapis|Sasirangan
Pulau di tengah Danau Toba?|Samosir|Nias|Siberut|Weh
# Padang
Legenda anak durhaka di Pantai Air Manis?|Malin Kundang|Sangkuriang|Lutung Kasarung|Timun Mas
Masakan daging khas Minang yang mendunia?|Rendang|Rawon|Gudeg|Pempek
Jembatan terkenal di atas Batang Arau, Padang?|Siti Nurbaya|Ampera|Barelang|Suramadu
# Pekanbaru
Sungai yang membelah kota Pekanbaru?|Siak|Musi|Batanghari|Kapuas
Pacu Jalur dari Riau adalah lomba apa?|Perahu panjang|Layang-layang|Balap sapi|Panjat pinang
Candi Buddha yang ada di Riau?|Muara Takus|Borobudur|Prambanan|Penataran
# Batam
Jembatan yang menjadi ikon kota Batam?|Barelang|Ampera|Suramadu|Siti Nurbaya
Negara tetangga yang paling dekat dengan Batam?|Singapura|Filipina|Brunei|Thailand
Pulau dekat Batam bekas kamp pengungsi Vietnam?|Galang|Penyengat|Natuna|Weh
# Jambi
Sungai besar yang melewati kota Jambi?|Batanghari|Musi|Siak|Kapuas
Kompleks candi Buddha yang luas di Jambi?|Muaro Jambi|Muara Takus|Penataran|Dieng
Suku yang hidup di pedalaman hutan Jambi?|Suku Anak Dalam|Suku Baduy|Suku Dayak|Suku Asmat
# Bengkulu
Benteng peninggalan Inggris di Bengkulu?|Marlborough|Rotterdam|Vredeburg|Speelwijk
Bunga raksasa yang menjadi ikon Bengkulu?|Rafflesia arnoldii|Anggrek bulan|Melati|Edelweis
Penjahit bendera pusaka yang lahir di Bengkulu?|Fatmawati|R.A. Kartini|Cut Nyak Dien|Dewi Sartika
# Palembang
Kerajaan maritim besar yang berpusat di Palembang?|Sriwijaya|Majapahit|Kutai|Singasari
Kain tenun benang emas khas Palembang?|Songket|Ulos|Sasirangan|Gringsing
Pulau legenda di tengah Sungai Musi?|Kemaro|Samosir|Galang|Bunaken
# Pangkalpinang
Pangkalpinang berada di pulau?|Bangka|Belitung|Batam|Bintan
Hasil tambang yang membuat Bangka Belitung terkenal?|Timah|Emas|Nikel|Batu bara
Novel Andrea Hirata yang berlatar Belitung?|Laskar Pelangi|Ayat-Ayat Cinta|Negeri 5 Menara|Bumi Manusia
# Bandar Lampung
Taman nasional di Lampung yang terkenal dengan gajah?|Way Kambas|Ujung Kulon|Komodo|Baluran
Kain tradisional khas Lampung?|Tapis|Ulos|Sasirangan|Gringsing
Pelabuhan di Lampung untuk menyeberang ke Merak?|Bakauheni|Gilimanuk|Padangbai|Lembar
# Pontianak
Sungai besar yang melewati Pontianak?|Kapuas|Mahakam|Barito|Musi
Tugu terkenal di Pontianak menandai garis apa?|Khatulistiwa|Wallace|Weber|Balik utara
Kota di Kalimantan Barat yang terkenal dengan Cap Go Meh?|Singkawang|Sambas|Ketapang|Sintang
# Palangka Raya
Taman nasional orang utan di Kalimantan Tengah?|Tanjung Puting|Way Kambas|Ujung Kulon|Bunaken
Suku asli Kalimantan Tengah?|Dayak|Batak|Toraja|Asmat
Presiden yang meresmikan pembangunan Palangka Raya tahun 1957?|Soekarno|Soeharto|B.J. Habibie|Abdurrahman Wahid
# Banjarmasin
Julukan kota Banjarmasin?|Kota Seribu Sungai|Kota Hujan|Kota Pahlawan|Kota Kembang
Kain tradisional khas suku Banjar?|Sasirangan|Ulos|Tapis|Songket
Soto khas Kalimantan Selatan?|Soto Banjar|Soto Betawi|Soto Lamongan|Soto Kudus
# Samarinda
Sungai besar yang melewati Samarinda?|Mahakam|Kapuas|Barito|Musi
Kerajaan Hindu tertua di Indonesia, di Kalimantan Timur?|Kutai|Majapahit|Sriwijaya|Singasari
Mamalia air langka yang hidup di Sungai Mahakam?|Pesut|Anoa|Tarsius|Bekantan
# Tarakan
Tarakan berada di provinsi?|Kalimantan Utara|Kalimantan Timur|Kalimantan Barat|Kalimantan Selatan
Sejak zaman Belanda Tarakan terkenal sebagai penghasil?|Minyak bumi|Timah|Emas|Aspal
Kalimantan Utara berbatasan darat dengan negara?|Malaysia|Filipina|Papua Nugini|Timor Leste
# Manado
Taman laut terkenal di dekat Manado?|Bunaken|Wakatobi|Raja Ampat|Derawan
Nama lain bubur Manado?|Tinutuan|Papeda|Kapurung|Sinonggi
Primata mungil bermata besar dari Sulawesi Utara?|Tarsius|Orang utan|Bekantan|Lutung
# Gorontalo
Tumbilotohe adalah tradisi memasang apa menjelang Idulfitri?|Lampu|Janur|Bendera|Payung
Sup jagung khas Gorontalo?|Binte biluhuta|Papeda|Rawon|Coto
Danau yang terkenal di Gorontalo?|Limboto|Toba|Sentani|Maninjau
# Palu
Jembatan kuning di Palu yang runtuh saat tsunami 2018?|Ponulele|Ampera|Barelang|Suramadu
Sup tulang kaki sapi khas Palu?|Kaledo|Rawon|Konro|Pallubasa
Taman nasional di Sulawesi Tengah dengan peninggalan megalit?|Lore Lindu|Bunaken|Baluran|Komodo
# Mamuju
Suku terbesar di Sulawesi Barat?|Mandar|Minahasa|Buton|Batak
Sandeq dari Sulawesi Barat adalah?|Perahu layar|Rumah adat|Tarian|Kain tenun
Sulawesi Barat adalah pemekaran dari provinsi?|Sulawesi Selatan|Sulawesi Utara|Sulawesi Tengah|Sulawesi Tenggara
# Kendari
Kerajinan logam khas Kendari terbuat dari?|Perak|Timah|Besi|Kuningan
Makanan sagu khas suku Tolaki di Kendari?|Sinonggi|Tinutuan|Gudeg|Lontong
Taman nasional laut di Sulawesi Tenggara?|Wakatobi|Bunaken|Karimunjawa|Komodo
# Makassar
Benteng peninggalan Belanda di Makassar?|Rotterdam|Marlborough|Vredeburg|Van den Bosch
Pantai yang menjadi ikon kota Makassar?|Losari|Kuta|Parangtritis|Senggigi
Kapal layar kayu yang terkenal dari Sulawesi Selatan?|Pinisi|Jukung|Kora-kora|Gondola
# Ambon
UNESCO menetapkan Ambon sebagai kota kreatif bidang?|Musik|Kuliner|Film|Desain
Pahlawan nasional dari Maluku?|Pattimura|Diponegoro|Imam Bonjol|Sultan Hasanuddin
Makanan pokok dari sagu khas Maluku?|Papeda|Gudeg|Lemang|Ketupat
# Ternate
Gunung api yang ada di Ternate?|Gamalama|Rinjani|Agung|Merapi
Rempah asli Ternate yang diburu bangsa Eropa?|Cengkih|Vanili|Jahe|Kayu manis
Sultan Baabullah dari Ternate mengusir bangsa?|Portugis|Inggris|Jepang|Prancis
# Manokwari
Manokwari adalah ibu kota provinsi?|Papua Barat|Papua Selatan|Papua Tengah|Papua Pegunungan
Pegunungan yang terkenal di dekat Manokwari?|Arfak|Meratus|Bukit Barisan|Schwaner
Burung khas Papua yang dijuluki burung surga?|Cenderawasih|Jalak bali|Maleo|Enggang
# Sorong
Kepulauan wisata yang biasa dituju lewat Sorong?|Raja Ampat|Wakatobi|Karimunjawa|Kepulauan Seribu
Sorong adalah ibu kota provinsi?|Papua Barat Daya|Papua Selatan|Papua Tengah|Papua Pegunungan
Sorong berada di semenanjung yang berbentuk?|Kepala burung|Kaki kuda|Ekor ikan|Tanduk rusa
# Jayapura
Danau yang terkenal di dekat Jayapura?|Sentani|Toba|Poso|Limboto
Negara tetangga yang berbatasan darat dekat Jayapura?|Papua Nugini|Australia|Timor Leste|Filipina
Alat musik pukul khas Papua?|Tifa|Angklung|Sasando|Kolintang
# Merauke
Merauke adalah wilayah ibu kota provinsi?|Papua Selatan|Papua Barat|Papua Tengah|Papua Pegunungan
Taman nasional di Merauke?|Wasur|Baluran|Komodo|Way Kambas
Rumah semut raksasa di Merauke disebut?|Musamus|Honai|Tongkonan|Joglo
# Timika
Timika berada di kabupaten?|Mimika|Jayawijaya|Nabire|Merauke
Gunung tertinggi di Indonesia, di Papua Tengah?|Puncak Jaya|Semeru|Kerinci|Rinjani
Hasil tambang utama di dekat Timika?|Tembaga dan emas|Timah dan nikel|Batu bara|Aspal
# Wamena
Lembah terkenal tempat kota Wamena berada?|Baliem|Harau|Anai|Bada
Rumah adat bulat beratap jerami di Wamena?|Honai|Joglo|Tongkonan|Gadang
Suku asli di sekitar Wamena?|Dani|Sasak|Mandar|Baduy
# Denpasar
Tari Bali yang diiringi seruan "cak"?|Kecak|Saman|Piring|Jaipong
Sistem pengairan sawah tradisional Bali?|Subak|Sasi|Ngaben|Gotong royong
Hari raya di Bali saat semua orang berdiam diri?|Nyepi|Galungan|Kuningan|Saraswati
# Mataram
Suku asli Pulau Lombok?|Sasak|Bugis|Dani|Mandar
Masakan ayam pedas khas Lombok?|Ayam taliwang|Ayam betutu|Ayam pop|Ayam lodho
Sirkuit MotoGP di Lombok?|Mandalika|Sentul|Sepang|Ancol
# Labuan Bajo
Pulau dekat Labuan Bajo yang terkenal dengan pemandangan bukitnya?|Padar|Samosir|Weh|Kemaro
Warna pasir pantai yang terkenal di Pulau Komodo?|Merah muda|Hitam|Hijau|Ungu
Kampung adat berumah kerucut di Manggarai, Flores?|Wae Rebo|Kampung Naga|Trunyan|Penglipuran
# Serang
Suku di Banten yang menjaga hidup tanpa teknologi modern?|Baduy|Tengger|Sasak|Dani
Sultan Ageng Tirtayasa memimpin kesultanan?|Banten|Demak|Cirebon|Gowa
Sate ikan khas Serang?|Sate bandeng|Sate lilit|Sate padang|Sate maranggi
# Semarang
Bangunan bersejarah Semarang yang berarti seribu pintu?|Lawang Sewu|Gedung Sate|Tugu Muda|Kota Lama
Camilan gulung isi rebung khas Semarang?|Lumpia|Pempek|Batagor|Bakpia
Kelenteng di Semarang yang terkait Laksamana Cheng Ho?|Sam Poo Kong|Kim Tek Ie|Tjoe Hwie Kiong|Hok Tek Bio
# Yogyakarta
Kompleks candi Hindu terbesar di Indonesia, dekat Yogyakarta?|Prambanan|Borobudur|Mendut|Muara Takus
Jalan belanja paling terkenal di Yogyakarta?|Malioboro|Braga|Tunjungan|Thamrin
Gunung api aktif di utara Yogyakarta?|Merapi|Semeru|Bromo|Slamet
# Bandung
Konferensi internasional di Bandung tahun 1955?|Asia-Afrika|Gerakan Non-Blok|ASEAN|Meja Bundar
Gunung dalam legenda Sangkuriang?|Tangkuban Parahu|Bromo|Merapi|Rinjani
Gedung ikon Bandung dengan ornamen mirip tusuk sate?|Gedung Sate|Gedung Merdeka|Lawang Sewu|Gedung Kesenian
# Surabaya
Jembatan yang menghubungkan Surabaya dan Madura?|Suramadu|Ampera|Barelang|Ponulele
Pertempuran Surabaya diperingati sebagai Hari Pahlawan tanggal?|10 November|17 Agustus|28 Oktober|1 Juni
Sup daging berkuah hitam khas Jawa Timur?|Rawon|Soto Betawi|Gudeg|Coto
# Jakarta
Nama Jakarta pada masa Belanda?|Batavia|Buitenzorg|Oosthaven|Fort de Kock
Masjid terbesar di Jakarta?|Istiqlal|Baiturrahman|Al-Akbar|Al-Mashun
Boneka raksasa khas Betawi?|Ondel-ondel|Ogoh-ogoh|Wayang golek|Sigale-gale
`.trim().split('\n')){if(l[0]=='#')o[k=l.slice(2)]=[];else o[k].push(l);}return o;})();
