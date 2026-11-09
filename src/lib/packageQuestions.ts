import { ExamPayloadQuestion, ExamPayloadOption } from "@/types/database";
import pkg1 from "@/data/packages/package_1.json";
import pkg2 from "@/data/packages/package_2.json";
import pkg3 from "@/data/packages/package_3.json";
import pkg4 from "@/data/packages/package_4.json";
import pkg5 from "@/data/packages/package_5.json";
import pkg6 from "@/data/packages/package_6.json";
import pkg7 from "@/data/packages/package_7.json";
import pkg8 from "@/data/packages/package_8.json";
import pkg9 from "@/data/packages/package_9.json";
import pkg10 from "@/data/packages/package_10.json";
import customQuestions from "@/data/custom_questions.json";
import { TIU_TO_CPNS_QUESTIONS } from "@/lib/parsers/tiuToCpnsDataset";
import { PASTI_BISA_LOLOS_QUESTIONS } from "@/lib/parsers/pastiBisaLolosDataset";
import { PANDUAN_CPNS_QUESTIONS } from "@/lib/parsers/panduanCpnsDataset";
import { getAlFaizCpnsQuestions } from "@/lib/parsers/alFaizCpnsDataset";

export const PACKAGE_MAP: Record<string, any[]> = {
  "11111111-1111-1111-1111-111111111111": pkg1,
  "22222222-2222-2222-2222-222222222222": pkg2,
  "33333333-3333-3333-3333-333333333333": pkg3,
  "44444444-4444-4444-4444-444444444444": pkg4,
  "55555555-5555-5555-5555-555555555555": pkg5,
  "66666666-6666-6666-6666-666666666666": pkg6,
  "77777777-7777-7777-7777-777777777777": pkg7,
  "88888888-8888-8888-8888-888888888888": pkg8,
  "99999999-9999-9999-9999-999999999999": pkg9,
  "10101010-1010-1010-1010-101010101010": pkg10,
  "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa": pkg10,
  "custom-package-tiu": TIU_TO_CPNS_QUESTIONS,
  "custom-package-pasti-bisa": PASTI_BISA_LOLOS_QUESTIONS,
  "custom-package-panduan-cpns": PANDUAN_CPNS_QUESTIONS,
  "custom-package-alfaiz": getAlFaizCpnsQuestions("SEMUA"),
  "custom-package-pdf": customQuestions.length > 0 ? customQuestions : getAlFaizCpnsQuestions("SEMUA"),
};

export function getRawPackageQuestions(packageIdOrSession?: string): any[] {
  if (packageIdOrSession) {
    if (
      packageIdOrSession.includes("custom-package-alfaiz") ||
      packageIdOrSession.includes("alfaiz") ||
      packageIdOrSession.includes("al-faiz") ||
      packageIdOrSession.includes("993")
    ) {
      return getAlFaizCpnsQuestions("SEMUA");
    }
    if (packageIdOrSession.includes("custom-package-tiu") || packageIdOrSession.includes("tiu-tocpns")) {
      return TIU_TO_CPNS_QUESTIONS;
    }
    if (packageIdOrSession.includes("custom-package-pasti-bisa") || packageIdOrSession.includes("pasti-bisa")) {
      return PASTI_BISA_LOLOS_QUESTIONS;
    }
    if (packageIdOrSession.includes("custom-package-panduan-cpns") || packageIdOrSession.includes("panduan-cpns")) {
      return PANDUAN_CPNS_QUESTIONS.slice(0, 110);
    }
    if (packageIdOrSession.includes("custom")) {
      return (customQuestions && customQuestions.length > 0) ? customQuestions : getAlFaizCpnsQuestions("SEMUA");
    }
    for (const [id, list] of Object.entries(PACKAGE_MAP)) {
      if (packageIdOrSession.includes(id)) {
        return list;
      }
    }
  }
  return pkg1;
}

export function getExamPayloadQuestions(packageIdOrSession?: string): ExamPayloadQuestion[] {
  const rawList = getRawPackageQuestions(packageIdOrSession);

  return rawList.map((q: any, idx: number) => {
    const qNum = q.number || idx + 1;
    const qId = q.id || `q-${qNum}`;
    const sub = (q.kategori || q.subtest || "TIU").toUpperCase() as any;
    const topic = q.subkategori || q.topic || q.kategori || "Umum";
    const body = q.pertanyaan || q.question || "";

    let opsi_a = q.opsi_a;
    let opsi_b = q.opsi_b;
    let opsi_c = q.opsi_c;
    let opsi_d = q.opsi_d;
    let opsi_e = q.opsi_e;

    if (Array.isArray(q.options)) {
      for (const opt of q.options) {
        const l = opt.label?.toUpperCase();
        if (l === "A") opsi_a = opt.text || opt.body_md;
        if (l === "B") opsi_b = opt.text || opt.body_md;
        if (l === "C") opsi_c = opt.text || opt.body_md;
        if (l === "D") opsi_d = opt.text || opt.body_md;
        if (l === "E") opsi_e = opt.text || opt.body_md;
      }
    }

    const opts: ExamPayloadOption[] = [
      { id: `o-${qNum}-a`, label: "A", body_md: opsi_a || "Opsi A" },
      { id: `o-${qNum}-b`, label: "B", body_md: opsi_b || "Opsi B" },
      { id: `o-${qNum}-c`, label: "C", body_md: opsi_c || "Opsi C" },
      { id: `o-${qNum}-d`, label: "D", body_md: opsi_d || "Opsi D" },
    ];
    if (opsi_e) {
      opts.push({ id: `o-${qNum}-e`, label: "E", body_md: opsi_e });
    }

    return {
      id: qId,
      number: qNum,
      subtest: sub,
      topic_name: topic,
      body_md: body,
      options: opts,
    };
  });
}
