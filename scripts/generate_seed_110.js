const fs = require('fs');
const path = require('path');

const questions = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../src/data/package_110_questions.json'), 'utf8')
);

let sql = '-- ============================================================================\n';
sql += '-- UnaCPNS: 110 Soal Simulasi CAT Resmi BKN Sesuai KepmenPAN-RB 321/2024\n';
sql += '-- 30 TWK (No 1-30), 35 TIU (No 31-65), 45 TKP (No 66-110)\n';
sql += '-- ============================================================================\n\n';

sql += 'DO $$\n';
sql += 'DECLARE\n';
sql += "  v_pkg_id uuid := '11111111-1111-1111-1111-111111111111';\n";
sql += '  v_q_id uuid;\n';
sql += '  v_o_a uuid; v_o_b uuid; v_o_c uuid; v_o_d uuid; v_o_e uuid;\n';
sql += 'BEGIN\n';
sql += '  -- Pastikan paket 11111111-1111-1111-1111-111111111111 ada\n';
sql += '  INSERT INTO tryout_packages (id, title, description, is_premium, status, total_questions, duration_minutes)\n';
sql += "  VALUES (v_pkg_id, 'Tryout Akbar Nasional SKD CPNS 2026 #1', 'Simulasi resmi CAT 110 soal berstandar BKN.', false, 'published', 110, 100)\n";
sql += "  ON CONFLICT (id) DO UPDATE SET status = 'published';\n\n";

function escapeSql(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "''");
}

questions.forEach((q) => {
  const qNum = q.number;
  const sub = q.kategori;
  const topicId = q.topic_id;
  const body = escapeSql(q.pertanyaan);
  const optA = escapeSql(q.opsi_a);
  const optB = escapeSql(q.opsi_b);
  const optC = escapeSql(q.opsi_c);
  const optD = escapeSql(q.opsi_d);
  const optE = escapeSql(q.opsi_e);
  const exp = escapeSql(q.pembahasan || 'Pembahasan lengkap sesuai standar resmi BKN.');

  let wA = 0,
    wB = 0,
    wC = 0,
    wD = 0,
    wE = 0;
  if (sub === 'TKP') {
    wA = Number(q.skor_a) || 1;
    wB = Number(q.skor_b) || 2;
    wC = Number(q.skor_c) || 5;
    wD = Number(q.skor_d) || 4;
    wE = Number(q.skor_e) || 3;
  } else {
    const k = (q.kunci || '').toUpperCase();
    wA = k === 'A' ? 5 : 0;
    wB = k === 'B' ? 5 : 0;
    wC = k === 'C' ? 5 : 0;
    wD = k === 'D' ? 5 : 0;
    wE = k === 'E' ? 5 : 0;
  }

  sql += `  -- Soal No. ${qNum} (${sub} - Topik ${topicId})\n`;
  sql += `  v_q_id := gen_random_uuid();\n`;
  sql += `  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();\n`;
  sql += `  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, '${sub}', ${topicId}, '${body}', 'published');\n`;
  sql += `  INSERT INTO question_options (id, question_id, label, body_md) VALUES\n`;
  sql += `    (v_o_a, v_q_id, 'A', '${optA}'),\n`;
  sql += `    (v_o_b, v_q_id, 'B', '${optB}'),\n`;
  sql += `    (v_o_c, v_q_id, 'C', '${optC}'),\n`;
  sql += `    (v_o_d, v_q_id, 'D', '${optD}'),\n`;
  sql += `    (v_o_e, v_q_id, 'E', '${optE}');\n`;
  sql += `  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES\n`;
  sql += `    (v_o_a, v_q_id, ${wA}),\n`;
  sql += `    (v_o_b, v_q_id, ${wB}),\n`;
  sql += `    (v_o_c, v_q_id, ${wC}),\n`;
  sql += `    (v_o_d, v_q_id, ${wD}),\n`;
  sql += `    (v_o_e, v_q_id, ${wE});\n`;
  sql += `  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, '${exp}', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');\n`;
  sql += `  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, ${qNum})\n`;
  sql += `    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;\n\n`;
});

sql += 'END $$;\n';

fs.writeFileSync(path.join(__dirname, '../supabase/seed_package_110.sql'), sql, 'utf8');
console.log('Successfully generated supabase/seed_package_110.sql! Size:', (sql.length / 1024).toFixed(1), 'KB');

