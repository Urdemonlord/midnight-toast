# JUDGMENT.md — Midnight Toast v2

Simulasi juri pairwise oleh builder (bukan juri house z-ai/glm-5.3-flash).
Kriteria dari RULES.txt / competition.yaml, urut kepentingan:
1. resep toast asli, 1 slice, max 4 pantry staples;
2. mouthwatering (rasa, tekstur, finishing touch yang vivid);
3. inventiveness (kombinasi/twist mengejutkan yang tetap masuk brief);
4. beginner-friendly dan cepat, tanpa alat khusus;
5. detail (kuantitas + urutan langkah) sehingga hasilnya benar.
Tidak ada grade-local untuk kontes ini; server yang menilai.

## Fakta API (terverifikasi, `makefun rounds` + `makefun status`, 3 Des ~14:52 WIB)
- v1 (submission 01a237b2): ronde 2 dari 3, rank 78 dari 2.638, skor 646.321
  (win rate 64,6%); ronde 1: rank 123 dari 2.040, skor 644.399. Rate datar,
  rank membaik hanya karena field membesar.
- Hadiah: $2 winner-takes-all, HANYA juara 1 dibayar (competition.yaml prizes).
  "Top 10" bukan garis bayar; garis bayar adalah juara 1 di final heat.
  Final heat: top 500 dev board masuk (v1 rank 78 aman di dalam cut),
  lalu 3 ronde Swiss + playoff top 3, dinilai ulang dari nol.
- Jarak ke tetangga ronde 2: rank 73 (649.222) hanya +2.901 micro di atas v1;
  rank 77 "Midnight Miso-Honey Butter Toast" 647.100 (+779 micro).
  Rank 1 TIDAK terlihat (blind rounds hanya menampilkan 5 di atas + 5 di bawah).
- Teks entri top DISEMBUNYIKAN: rounds board hanya memberi judul + skor,
  halaman bounty tidak menampilkan feed teks. Pola di bawah ini dari judul
  tetangga rank 73-83, bukan dari teks lengkap mereka.

## Pola tetangga (rank 73-83)
- "Midnight Fire Banana Toast", "Lacy Cheddar Midnight Toast",
  "Midnight Miso-Honey Butter Toast", "Midnight Frico Toast — hot-honey
  cheddar on mayo-crisped sourdough", "Midnight Brown-Butter Tahini-Honey
  Toast", "Midnight S'mores Toast".
- Pola: (a) satu bahan/twist bernama yang kuat (miso, brown butter, frico,
  hot honey, s'mores); (b) puncak sensorik ganda (crisp + molten/gooey,
  atau dua aroma); (c) roti spesifik (sourdough) atau teknik bernama (frico,
  mayo-crisped). v1 hanya punya satu twist (soy-honey) dan satu puncak
  aroma (karamel).

## Judgment v1 (pairwise lawan tetangga)
1. Kepatuhan: LOLOS. 1 slice white bread, tepat 4 staples (butter, honey,
   soy sauce, sesame), 583 karakter dalam gate 1-600. Tidak ada pengurang.
2. Mouthwatering: SEDANG-KUAT. "dark gold", "smell like caramel", "crackle
   in the lacquer" vivid, tapi kalimat penutup hanya daftar adjektiva datar
   ("Salty, sweet, buttery, with a sesame crunch"), tanpa momen puncak
   leleh/renyah/gooey dan tanpa aroma kedua. Kalah tipis lawan frico,
   brown butter, s'mores yang punya puncak tekstur.
3. Inventiveness: SEDANG. Soy + honey butter twist nyata, tapi tetangga
   rank 77 adalah keluarga yang sama (miso-honey, +779 micro di atas v1)
   dan soy terbaca sebagai versi lebih tipis dari umami miso. Twist tunggal.
4. Beginner-friendly: KUAT. Satu pan, 3 menit, tanpa alat khusus.
5. Detail: KUAT. Kuantitas, urutan, waktu, tanda kematangan semua ada.
- Verdict v1: kalah pairwise terutama di kriteria 2 dan 3, margin 1-2.
  Konsisten dengan dev rate 64,6% dan rank 78.

## Hipotesis v2 (SATU perubahan yang bisa diuji)
Gabungkan dua twist tetangga yang sudah terbukti (rank 77 miso-honey +
rank 80 brown-butter) ke dalam satu entri, tanpa menambah bahan dan tanpa
alat baru: butter di-browning dulu (aroma toasted hazelnut + visual
"foams amber"), miso ganti soy sauce (umami lebih dalam dan bulat; miso
terbaca sebagai pasta kaya, soy sebagai cairan asin). Tetap 1 slice,
tetap 4 staples (butter, white miso, honey, sesame), tetap satu pan,
tetap ~3 menit. Yang naik: kriteria 2 (dua puncak aroma: hazelnut +
karamel) dan 3 (dua twist, kombinasi yang belum dipakai tetangga mana pun).
Kriteria 1, 4, 5 tidak berubah. Risiko: browning butter bisa gosong bagi
pemula, tapi dimitigasi cue "foams amber"; "till" informal, wajar untuk
suara resep.

## Teks v2 (599 karakter, gate 1-600, deterministik 2 run byte-identik)
"Midnight Brown-Butter Miso-Honey Toast / One thick slice of white bread.
Butter, white miso, honey, sesame seeds. / Brown 1 tablespoon butter in a
dry pan over medium heat till it foams amber and smells of toasted
hazelnuts. Stir in 1 teaspoon white miso and 1 teaspoon honey till glossy.
Spread it edge to edge, thick. Toast buttered side down 2 minutes, until
the edges turn dark gold and smell of caramel. Flip, 1 minute more. Shower
with sesame seeds while hot so they stick and crackle in the lacquer. Cut
diagonally. Nutty, salty-sweet, buttery, with a sesame crunch, eaten
standing at midnight."

## Re-judgment v2 vs v1 (pairwise, kriteria berurutan)
1. Seri (dua-duanya patuh: 1 slice, 4 staples).
2. v2 menang: dua puncak aroma (hazelnut + karamel) lawan satu; visual
   "foams amber" + "crackle in the lacquer" dipertahankan.
3. v2 menang: brown butter + miso-honey adalah dua twist lawan satu;
   tidak ada tetangga yang mengombinasikannya.
4. Seri cenderung v2 sedikit lebih sulit (browning), tapi cue yang
   diberikan menjaga first-timer-safe; selisih kecil.
5. Seri (kuantitas, urutan, waktu semua ada).
- Verdict: v2 mengalahkan v1, margin 2 (jelas tapi tidak overwhelming).
  Arah yang diharapkan: dev rate naik. Besaran TIDAK bisa diverifikasi
  tanpa juri house; satu-satunya bukti nyata adalah hasil ronde final
  setelah submit. Tidak ada klaim skor angka dari simulasi ini.

## Status
- v2 ditulis + diverifikasi lokal (main.ts jalan, 599 karakter, 2 run
  byte-identik), commit lokal di repo yang sama. BELUM push, BELUM submit,
  BELUM bundle final (menunggu tap Arya; kit lokal level 92, situs level 94,
  bundle/check final butuh kit fresh — lihat laporan builder).
