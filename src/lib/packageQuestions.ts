import { ExamPayloadQuestion } from "@/types/database";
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
};

export function getRawPackageQuestions(packageIdOrSession?: string): any[] {
  if (packageIdOrSession) {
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

  return rawList.map((q: any) => ({
    id: q.id || `q-${q.number}`,
    number: q.number,
    subtest: q.kategori as any,
    topic_name: q.subkategori || q.kategori,
    body_md: q.pertanyaan,
    options: [
      { id: `o-${q.number}-a`, label: "A", body_md: q.opsi_a },
      { id: `o-${q.number}-b`, label: "B", body_md: q.opsi_b },
      { id: `o-${q.number}-c`, label: "C", body_md: q.opsi_c },
      { id: `o-${q.number}-d`, label: "D", body_md: q.opsi_d },
      { id: `o-${q.number}-e`, label: "E", body_md: q.opsi_e },
    ],
  }));
}

