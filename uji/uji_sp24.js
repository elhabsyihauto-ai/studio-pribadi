// Uji SP24-SP29 (V1.9): nama Fikri tetap, Rio ahli AI umum, Fikri cuan dari video AI, suara Fikri dikunci, Fikri vs Mia, aturan konten cuan.
const { pw, halaman, cek, ringkas, bingkai } = require('./alat');
(async () => {
  const b = await pw.chromium.launch(); const log = [];
  const page = await halaman(b, log);
  await page.waitForSelector('text=Studio konten pribadimu', { timeout: 15000 });
  const bank = await page.evaluate(() => SP._uji.bank);
  const ada = (a, j) => bank[a].some(x => x[0] === j);
  // ===== SP25 Rio =====
  await page.click('text=Akun 5 · Rio');
  const fmtRio = await page.evaluate(() => [...document.querySelectorAll('.pilih')].map(e => e.innerText.split('\n')[0]).join('|'));
  cek(['Ulasan alat AI', 'Perbandingan alat AI', 'AI untuk kerja', 'AI untuk bisnis', 'Keamanan & penipuan AI', 'Mitos vs fakta AI', 'Tips prompt sederhana', 'Kabar AI singkat', 'Kenalan geng'].every(x => fmtRio.includes(x)) && !/Pola pikir kreator|Di balik layar|Tutorial/.test(fmtRio), 'SP25 format Rio: ahli AI umum (bukan tutorial video AI)', fmtRio);
  cek(['Alat AI baru minggu ini dan gunanya buat kamu', 'ChatGPT vs Gemini vs Claude untuk kerja kantoran', 'Bikin presentasi 10 menit pakai AI', 'AI untuk balas chat pelanggan UMKM', 'Penipuan pakai AI yang lagi marak, begini cirinya', 'Mitos AI: apakah AI bakal ambil pekerjaanmu?', 'Prompt sederhana yang bikin jawaban AI jauh lebih bagus'].every(j => ada('a1', j)) && bank.a1.length >= 25, 'SP25 bank ide Rio berisi 7 ide pengguna (+ ide lain)', bank.a1.length);
  await page.click('.pilih:has-text("Perbandingan alat AI")');
  let k = await page.evaluate(() => SP._uji.konfig());
  cek(/general AI expert, NOT an AI video teacher/.test(k.konteks) && /pointed to Fikri and the Sugi Studio AI account/.test(k.konteks) && /no live stream/.test(k.konteks) && /never invent features, prices/.test(k.konteks), 'SP25 aturan Rio: AI umum, pertanyaan video AI diarahkan ke Fikri, tanpa live, fakta alat tidak dikarang');
  cek(!/MONEY CONTENT RULES/.test(k.konteks) && !/VOICE LOCK FIKRI/.test(k.konteks), 'SP29 aturan cuan dan kunci suara tidak dipakai di akun Rio');
  cek(await page.locator('.chip:has-text("Tonton live Sugi Studio AI")').count() === 1, 'SP25 ajakan Rio ke live Sugi Studio tetap ada');
  cek(await page.evaluate(() => SP._uji.saranFormat('a1', 'Hati-hati penipuan suara AI')) === 'aman', 'SP25 judul ketik sendiri tentang penipuan -> format Keamanan');
  // ===== SP26-SP29 Fikri =====
  await page.evaluate(() => SP.buka('akun', { akun: 'a4' }));
  const fmtF = await page.evaluate(() => [...document.querySelectorAll('.pilih')].map(e => e.innerText.split('\n')[0]).join('|'));
  cek(['Video AI yang bisa dimonetisasi', 'Syarat & kesalahan monetisasi', '1 ide, 3 platform', 'Affiliate tanpa tampil wajah', 'Tutorial 1 menit'].every(x => fmtF.includes(x)), 'SP26 format Fikri: monetisasi, syarat, 3 platform, affiliate tanpa wajah, tutorial tetap', fmtF);
  cek(['3 jenis video AI yang paling gampang dimonetisasi', 'Kenapa video AI kamu nggak masuk Creator Rewards', '1 ide, 3 platform: TikTok, YouTube, Facebook', 'Bikin video affiliate pakai AI tanpa tampil wajah', 'Kesalahan yang bikin akun AI kena pelanggaran', 'Dari prompt sampai upload, 10 menit pakai Sugi', '3 tanda video AI kamu kelihatan palsu'].every(j => ada('a4', j)) && ada('a4', 'Bikin video bicara dari 1 foto dalam 1 menit'), 'SP26 bank ide Fikri berisi 7 ide cuan + ide tutorial lama');
  cek(!bank.a4.concat(bank.a2).some(x => /\bpasti\b|\d+\s*(juta|jt|rb|ribu)\b/i.test(x[0])), 'SP29 bank judul Fikri dan Mia tanpa angka penghasilan dan kata "pasti"');
  cek(await page.locator('.chip.on:has-text("Follow")').count() === 1, 'SP26 ajakan bawaan akun Fikri = Follow');
  await page.click('.pilih:has-text("Video AI yang bisa dimonetisasi")');
  k = await page.evaluate(() => SP._uji.konfig());
  cek(/MONEY CONTENT RULES: never promise or show income numbers/.test(k.konteks) && /never use the word \\?"pasti\\?"/.test(k.konteks) && /never teach how to get around monetization rules/.test(k.konteks), 'SP29 aturan konten cuan di akun Fikri');
  cek(/Affiliate is mentioned briefly/.test(k.konteks) && /pointed to Mia's account/.test(k.konteks) && /never says on camera that he is an AI/.test(k.konteks), 'SP26/SP28 Fikri: affiliate singkat lalu ke Mia; tidak mengaku AI di video');
  cek(/VOICE LOCK FIKRI: in Master Voice write Fikri's voice EXACTLY as "warm young male voice, casual Jakarta-style Indonesian"/.test(k.konteks) && /warm young male voice, casual Jakarta-style Indonesian/.test(k.figur[0].en) && k.suaraKunci && k.suaraKunci[0].nama === 'Fikri', 'SP27 suara Fikri dikunci di Master Voice dan data tokoh', JSON.stringify(k.suaraKunci));
  // ===== SP27 di dalam mesin: kalimat suara Prompt Video =====
  await page.fill('#sp-ide', '3 jenis video AI yang paling gampang dimonetisasi');
  await page.click('button:has-text("Mulai buat video")');
  await page.waitForFunction(() => { const f = document.querySelector('#sp-bingkai iframe.kini'); return f && f.contentWindow.__spSiap && !document.querySelector('#sp-muat[style*="flex"]'); }, null, { timeout: 30000 });
  const fr = await bingkai(page);
  const v = await fr.evaluate(() => {
    phase1ResultText = 'Master Character\n* Fikri\n  * Identity Anchor - Fikri: 25-year-old man.\n\nMaster Voice\n- Fikri: bright, energetic young voice; [tempo: medium]';
    const raw = 'Identity Anchor - Fikri: 25-year-old man. Fikri, speaking casual Indonesian in his bright, husky voice at a fast pace, says to the camera with lip-sync: "Ini tiga jenis video AI yang paling dilirik platform." Then Fikri says: "Simak ya."\nAvoid: text.';
    const a = kFixVoice(raw);
    return { a, b: kFixVoice(a) };
  });
  cek(/speaking casual Jakarta-style Indonesian in his own warm young male voice, at a [a-z]+ conversational pace: "Ini tiga jenis/.test(v.a) && !/bright|husky|like talking to one friend/.test(v.a), 'SP27 Prompt Video: kalimat suara Fikri persis, tanpa bright/husky dan tanpa "like talking to one friend"', v.a);
  cek((v.a.match(/warm young male voice/g) || []).length === 1 && v.b === v.a, 'SP27 kalimat suara sekali saja dan tetap sama bila diproses ulang', v.b);
  // ===== SP28/SP29 Mia =====
  await page.click('#sp-tab .tab:has-text("Beranda")');
  await page.evaluate(() => SP.buka('akun', { akun: 'a2' }));
  await page.click('.pilih:has-text("Ilmu affiliate")');
  k = await page.evaluate(() => SP._uji.konfig());
  cek(/Mia covers affiliate IN DEPTH/.test(k.konteks) && /MONEY CONTENT RULES/.test(k.konteks) && !/VOICE LOCK FIKRI/.test(k.konteks), 'SP28/SP29 Mia: affiliate mendalam + aturan konten cuan');
  await page.evaluate(() => SP.buka('akun', { akun: 'a3' }));
  await page.click('.pilih:has-text("Review jujur")');
  k = await page.evaluate(() => SP._uji.konfig());
  cek(!/MONEY CONTENT RULES/.test(k.konteks), 'SP29 aturan cuan tidak ditempel di akun Nara');
  // ===== SP24 Bank Figur =====
  await page.evaluate(() => SP.buka('bank'));
  const isi = await page.innerText('#sp-isi');
  cek(/Fikri/.test(isi) && /usia sementara/.test(isi) && !/nama dan usia sementara/.test(isi) && /ahli AI/.test(isi), 'SP24/SP25 Bank Figur: nama Fikri tetap (usia sementara), Rio ahli AI umum');
  cek(!log.some(x => /PAGEERROR/.test(x)), 'Tanpa galat halaman', log.filter(x => /PAGEERROR/.test(x)).join(' | '));
  await b.close();
  process.exit(ringkas() ? 1 : 0);
})().catch(e => { console.log('GAGAL', e.message); ringkas(); process.exit(1); });
