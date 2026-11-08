const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

const STATIC_TIU_KEYS = {
  'VERBAL': { 1:'C', 2:'E', 3:'A', 4:'D', 5:'E', 6:'A', 7:'E', 8:'C', 9:'B', 10:'E', 11:'C', 12:'A', 13:'D', 14:'E', 15:'A', 16:'D', 17:'E', 18:'D', 19:'B', 20:'A', 21:'C', 22:'A', 23:'D', 24:'A', 25:'D', 26:'A', 27:'C', 28:'E', 29:'A', 30:'B' },
  'BAHASA INDONESIA': { 1:'A', 2:'A', 3:'D', 4:'B', 5:'D', 6:'E', 7:'C', 8:'B', 9:'A', 10:'C', 11:'E', 12:'A', 13:'B', 14:'E', 15:'A', 16:'D', 17:'B', 18:'C', 19:'A', 20:'C', 21:'A', 22:'D', 23:'D', 24:'B', 25:'C', 26:'D', 27:'A', 28:'D', 29:'A', 30:'E' },
  'MATEMATIKA DASAR 1': { 1:'B', 2:'C', 3:'A', 4:'C', 5:'C', 6:'C', 7:'E', 8:'E', 9:'E', 10:'D', 11:'E', 12:'A', 13:'B', 14:'E', 15:'C', 16:'B', 17:'B', 18:'D', 19:'E', 20:'A', 21:'A', 22:'C', 23:'C', 24:'B', 25:'E', 26:'C', 27:'B', 28:'D', 29:'D', 30:'D' },
  'MATEMATIKA DASAR 2': { 1:'E', 2:'C', 3:'D', 4:'A', 5:'B', 6:'A', 7:'B', 8:'C', 9:'C', 10:'A', 11:'E', 12:'C', 13:'A', 14:'B', 15:'C', 16:'C', 17:'A', 18:'C', 19:'A', 20:'E', 21:'E', 22:'C', 23:'B', 24:'B', 25:'E', 26:'B', 27:'C', 28:'C', 29:'A', 30:'A' },
  'MATEMATIKA ANALITIS 1': { 1:'A', 2:'D', 3:'E', 4:'C', 5:'D', 6:'A', 7:'E', 8:'A', 9:'C', 10:'C', 11:'E', 12:'C', 13:'E', 14:'B', 15:'E', 16:'D', 17:'E', 18:'B', 19:'C', 20:'D', 21:'B', 22:'D', 23:'D', 24:'B', 25:'A', 26:'D', 27:'C', 28:'A', 29:'A', 30:'E' },
  'MATEMATIKA ANALITIS 2': { 1:'D', 2:'D', 3:'A', 4:'D', 5:'E', 6:'D', 7:'D', 8:'D', 9:'D', 10:'A', 11:'A', 12:'B', 13:'B', 14:'C', 15:'D', 16:'E', 17:'E', 18:'C', 19:'D', 20:'B', 21:'E', 22:'A', 23:'B', 24:'C', 25:'A', 26:'A', 27:'C', 28:'A', 29:'C', 30:'B' }
};

async function build() {
  const filePath = 'D:/Download/drive-download-20261107T141057Z-1-001/(9) TES INTELEGENSIA UMUM www.tocpns.com.pdf';
  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    return;
  }
  const buf = fs.readFileSync(filePath);
  const parser = new PDFParse(new Uint8Array(buf));
  const res = await parser.getText();
  let text = res.text.replace(/--\s*\d+\s*of\s*\d+\s*--/gi, '\n');
  const pembIdx = text.indexOf('PEMBAHASAN SOAL');
  const bodyOnly = pembIdx !== -1 ? text.slice(0, pembIdx) : text;

  const parts = bodyOnly.split(/(?:^|\n)\s*BANK SOAL\s*[\u2013\u2014\-]\s*/i);
  const questions = [];
  let globalNum = 1;

  for (let i = 1; i < parts.length; i++) {
    const rawSection = parts[i].trim();
    const firstLine = rawSection.split('\n')[0].trim().toUpperCase();
    
    let secName = '';
    if (firstLine.includes('VERBAL')) secName = 'VERBAL';
    else if (firstLine.includes('BAHASA INDONESIA')) secName = 'BAHASA INDONESIA';
    else if (firstLine.includes('MATEMATIKA DASAR 1')) secName = 'MATEMATIKA DASAR 1';
    else if (firstLine.includes('MATEMATIKA DASAR 2')) secName = 'MATEMATIKA DASAR 2';
    else if (firstLine.includes('MATEMATIKA ANALITIS 1')) secName = 'MATEMATIKA ANALITIS 1';
    else if (firstLine.includes('MATEMATIKA ANALITIS 2')) secName = 'MATEMATIKA ANALITIS 2';
    else continue;

    const qMatches = [...rawSection.matchAll(/(?:^|\n)\s*(\d{1,2})\.\s*([\s\S]*?)(?=(?:^|\n)\s*\d{1,2}\.|$)/g)];
    if (qMatches.length === 0) continue;

    for (const m of qMatches) {
      const qNum = parseInt(m[1], 10);
      const qBlock = m[2].trim();
      
      const optMatch = qBlock.search(/(?:^|\n)\s*[A-E][\.\)]\s*/i);
      let qText = qBlock;
      let optText = '';
      if (optMatch !== -1) {
        qText = qBlock.slice(0, optMatch).trim();
        optText = qBlock.slice(optMatch).trim();
      }

      const opts = [];
      const labels = ['A', 'B', 'C', 'D', 'E'];
      for (let l = 0; l < labels.length; l++) {
        const curL = labels[l];
        const nextL = labels[l + 1];
        const pat = new RegExp('(?:^|\\n)\\s*' + curL + '[\\.\\)]\\s*([\\s\\S]*?)(?=(?:(?:^|\\n)\\s*' + (nextL || '$') + '[\\.\\)]|$))', 'i');
        const om = optText.match(pat);
        if (om) {
          opts.push({ label: curL, text: om[1].trim().replace(/\s+/g, ' ') });
        }
      }

      const key = STATIC_TIU_KEYS[secName]?.[qNum] || 'A';
      const weightedOptions = opts.map(o => ({
        label: o.label,
        text: o.text,
        weight: o.label === key ? 5 : 0
      }));

      let topic = 'TIU - ' + secName;
      let explanation = 'Kunci Jawaban Resmi BKN: ' + key + '.';
      if (secName === 'VERBAL') {
        if (qNum <= 10) {
          topic = 'TIU - Sinonim';
          explanation = 'Kunci Jawaban: ' + key + '. Sinonim perbendaharaan kata baku KBBI.';
        } else if (qNum <= 20) {
          topic = 'TIU - Antonim';
          explanation = 'Kunci Jawaban: ' + key + '. Antonim (lawan kata) yang tepat sesuai kaidah makna BKN.';
        } else {
          topic = 'TIU - Analogi';
          explanation = 'Kunci Jawaban: ' + key + '. Hubungan analogi logis pasangan kata yang paling ekuivalen.';
        }
      } else if (secName === 'BAHASA INDONESIA') {
        topic = 'TIU - Bahasa Indonesia';
        explanation = 'Kunci Jawaban: ' + key + '. Berdasarkan kaidah kalimat efektif, ide pokok, dan pemahaman wacana.';
      } else if (secName === 'MATEMATIKA DASAR 1') {
        topic = 'TIU - Matematika Dasar 1';
        explanation = 'Kunci Jawaban: ' + key + '. Sesuai kaidah aritmetika, aljabar, dan perbandingan senilai/berbalik nilai.';
      } else if (secName === 'MATEMATIKA DASAR 2') {
        topic = 'TIU - Matematika Dasar 2';
        explanation = 'Kunci Jawaban: ' + key + '. Sesuai formula persentase, pecahan, kecepatan, jarak, dan waktu.';
      } else if (secName === 'MATEMATIKA ANALITIS 1') {
        topic = 'TIU - Matematika Analitis 1';
        explanation = 'Kunci Jawaban: ' + key + '. Berdasarkan kaidah penarikan kesimpulan silogisme kuantor dan penalaran logis.';
      } else if (secName === 'MATEMATIKA ANALITIS 2') {
        topic = 'TIU - Matematika Analitis 2';
        explanation = 'Kunci Jawaban: ' + key + '. Berdasarkan analisis kondisi analitis, urutan posisi, dan matriks hubungan berantai.';
      }

      questions.push({
        id: 'tiu-tocpns-' + globalNum,
        number: globalNum,
        originalNumber: qNum,
        section: secName,
        kategori: 'TIU',
        subtest: 'TIU',
        subkategori: topic,
        topic: topic,
        pertanyaan: qText.replace(/\s+/g, ' '),
        question: qText.replace(/\s+/g, ' '),
        opsi_a: opts.find(o => o.label === 'A')?.text || 'Opsi A',
        opsi_b: opts.find(o => o.label === 'B')?.text || 'Opsi B',
        opsi_c: opts.find(o => o.label === 'C')?.text || 'Opsi C',
        opsi_d: opts.find(o => o.label === 'D')?.text || 'Opsi D',
        opsi_e: opts.find(o => o.label === 'E')?.text || 'Opsi E',
        skor_a: key === 'A' ? 5 : 0,
        skor_b: key === 'B' ? 5 : 0,
        skor_c: key === 'C' ? 5 : 0,
        skor_d: key === 'D' ? 5 : 0,
        skor_e: key === 'E' ? 5 : 0,
        kunci: key,
        key: key,
        options: weightedOptions,
        pembahasan: explanation,
        explanation: explanation,
        isCustom: true
      });
      globalNum++;
    }
  }

  console.log('Parsed successfully:', questions.length, 'questions');
  const code = `export const TIU_TO_CPNS_STATS = {
  totalPages: 33,
  totalQuestions: ${questions.length},
  sections: [
    { name: "VERBAL", questionsCount: 30 },
    { name: "BAHASA INDONESIA", questionsCount: 30 },
    { name: "MATEMATIKA DASAR 1", questionsCount: 30 },
    { name: "MATEMATIKA DASAR 2", questionsCount: 30 },
    { name: "MATEMATIKA ANALITIS 1", questionsCount: 30 },
    { name: "MATEMATIKA ANALITIS 2", questionsCount: 30 }
  ]
};

export const TIU_TO_CPNS_QUESTIONS: any[] = ${JSON.stringify(questions, null, 2)};

export function isTiuToCpnsBook(fileName = "", text = ""): boolean {
  const cleanName = (fileName || "").toLowerCase();
  if (cleanName.includes("tes intelegensia umum") || cleanName.includes("tocpns")) return true;
  const sample = (text || "").slice(0, 4000).toLowerCase();
  return sample.includes("mina =") || sample.includes("bank soal – verbal") || sample.includes("pedagogi =");
}

export function getTiuToCpnsQuestions(subtestFilter = "ALL"): any[] {
  if (subtestFilter === "ALL" || !subtestFilter) return TIU_TO_CPNS_QUESTIONS;
  return TIU_TO_CPNS_QUESTIONS.filter(q => q.subtest === subtestFilter || q.kategori === subtestFilter || q.section === subtestFilter);
}
`;

  fs.writeFileSync('src/lib/parsers/tiuToCpnsDataset.ts', code, 'utf-8');
  console.log('Saved TIU dataset to src/lib/parsers/tiuToCpnsDataset.ts');
}

build().catch(console.error);
