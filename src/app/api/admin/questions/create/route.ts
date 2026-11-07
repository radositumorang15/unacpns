import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      subtest,
      topicId,
      bodyMd,
      options,
      explanationMd,
      shortcutMd,
      packageId,
      questionNumber,
    } = body;

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Sesi tidak ditemukan. Silakan login admin." }, { status: 401 });
    }

    // Check role in profiles
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin" && profile?.role !== "editor") {
      return NextResponse.json({ error: "Akses ditolak: Hanya Admin/Editor yang berhak menambah soal." }, { status: 403 });
    }

    // Attempt RPC call
    const { data: qId, error: rpcError } = await supabase.rpc("admin_create_question", {
      p_subtest: subtest,
      p_topic_id: topicId,
      p_body_md: bodyMd,
      p_options: options,
      p_explanation_md: explanationMd,
      p_shortcut_md: shortcutMd || null,
      p_package_id: packageId || null,
      p_question_number: questionNumber || null,
    });

    if (rpcError) {
      // If RPC is not created yet, return informative message
      return NextResponse.json(
        {
          error: "RPC admin_create_question belum dimigrasi di database. Silakan jalankan 20261107_admin_policies.sql di Supabase SQL Editor: " + rpcError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, questionId: qId });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Gagal menyimpan soal." },
      { status: 500 }
    );
  }
}

