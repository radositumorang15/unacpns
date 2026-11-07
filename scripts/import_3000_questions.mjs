import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://vphjjtnngnafggcclnng.supabase.co';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_OUJjp4txZ9fLwBvVLwunSA_D57ImsqB';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function getTopicId(subtest, subkategori) {
  const s = (subkategori || '').toLowerCase();
  if (subtest === 'TWK') {
    if (s.includes('nasionalisme')) return 1;
    if (s.includes('integritas')) return 2;
    if (s.includes('bela negara')) return 3;
    if (s.includes('pilar') || s.includes('pancasila') || s.includes('uud') || s.includes('bhinneka') || s.includes('nkri')) return 4;
    if (s.includes('bahasa')) return 5;
    return 4;
  } else if (subtest === 'TIU') {
    if (s.includes('verbal') || s.includes('analogi') || s.includes('silogisme') || s.includes('analitis')) return 6;
    if (s.includes('deret') || s.includes('numerik') || s.includes('perbandingan kuantitatif')) return 7;
    if (s.includes('aritmatika') || s.includes('persen') || s.includes('kecepatan') || s.includes('aljabar') || s.includes('untung')) return 8;
    if (s.includes('figural')) return 9;
    return 7;
  } else if (subtest === 'TKP') {
    if (s.includes('pelayanan')) return 10;
    if (s.includes('jejaring')) return 11;
    if (s.includes('sosial') || s.includes('budaya')) return 12;
    if (s.includes('tik') || s.includes('teknologi')) return 13;
    if (s.includes('profesional')) return 14;
    if (s.includes('radikalisme')) return 15;
    return 10;
  }
  return 1;
}

async function run() {
  const filePath = 'c:\\Users\\tamu\\Downloads\\bank_soal_cpns_3000_lengkap.json';
  if (!fs.existsSync(filePath)) {
    console.error('File tidak ditemukan:', filePath);
    process.exit(1);
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const allData = JSON.parse(raw);
  console.log(`Memuat ${allData.length} soal dari ${filePath}...`);

  // Transform data
  const transformed = allData.map((item, idx) => {
    const sub = item.kategori;
    const topicId = getTopicId(sub, item.subkategori);
    const k = (item.kunci || '').toUpperCase();

    const options = [
      {
        label: 'A',
        body_md: String(item.opsi_a || ''),
        weight: sub === 'TKP' ? (Number(item.skor_a) || 1) : (k === 'A' ? 5 : 0),
      },
      {
        label: 'B',
        body_md: String(item.opsi_b || ''),
        weight: sub === 'TKP' ? (Number(item.skor_b) || 2) : (k === 'B' ? 5 : 0),
      },
      {
        label: 'C',
        body_md: String(item.opsi_c || ''),
        weight: sub === 'TKP' ? (Number(item.skor_c) || 5) : (k === 'C' ? 5 : 0),
      },
      {
        label: 'D',
        body_md: String(item.opsi_d || ''),
        weight: sub === 'TKP' ? (Number(item.skor_d) || 4) : (k === 'D' ? 5 : 0),
      },
      {
        label: 'E',
        body_md: String(item.opsi_e || ''),
        weight: sub === 'TKP' ? (Number(item.skor_e) || 3) : (k === 'E' ? 5 : 0),
      },
    ];

    // Untuk 110 soal pertama, tautkan ke Package #1
    let packageId = null;
    let questionNumber = null;
    if (idx < 110) {
      packageId = '11111111-1111-1111-1111-111111111111';
      questionNumber = idx + 1;
    }

    return {
      subtest: sub,
      topic_id: topicId,
      body_md: String(item.pertanyaan || ''),
      options,
      explanation_md: String(item.pembahasan || 'Pembahasan mendalam sesuai standar BKN.'),
      shortcut_md: 'Trik Cepat: Pahami kata kunci kalimat inti dan eliminasi opsi yang menyimpang.',
      package_id: packageId,
      question_number: questionNumber,
    };
  });

  const BATCH_SIZE = 100;
  let totalInserted = 0;

  for (let i = 0; i < transformed.length; i += BATCH_SIZE) {
    const batch = transformed.slice(i, i + BATCH_SIZE);
    console.log(`Mengimpor batch ${i / BATCH_SIZE + 1} (${batch.length} soal)...`);

    const { data, error } = await supabase.rpc('import_questions_batch', {
      p_items: batch,
    });

    if (error) {
      console.error(`Gagal pada batch ${i / BATCH_SIZE + 1}:`, error.message);
      console.log('Pastikan fungsi import_questions_batch sudah dibuat via SQL Editor (supabase/migrations/20261107_import_rpc.sql).');
      break;
    }

    totalInserted += (data || batch.length);
    console.log(`✓ Berhasil mengimpor ${totalInserted} / ${transformed.length} soal`);
  }

  console.log(`Selesai! Total soal berhasil diimpor: ${totalInserted}`);
}

run();

