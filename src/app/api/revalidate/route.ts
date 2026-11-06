import { NextRequest, NextResponse } from "next/server";
import { revalidateTag, revalidatePath } from "next/cache";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    const secret = process.env.REVALIDATION_SECRET || "sangsakala_revalidate_secret_2026";

    // Validasi Bearer token
    if (!authHeader || authHeader !== `Bearer ${secret}`) {
      return NextResponse.json(
        { success: false, message: "Unauthorized: invalid revalidation secret" },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const tag = body?.tag || "events";

    // Pemicu on-demand cache revalidation Next.js 16 (revalidateTag & revalidatePath)
    (revalidateTag as any)(tag);
    if (tag !== "events") {
      (revalidateTag as any)("events");
    }
    revalidatePath("/", "layout");
    revalidatePath("/events", "page");

    console.log(`[revalidate] Berhasil revalidasi cache tag: '${tag}' dan paths`);
    return NextResponse.json({
      success: true,
      message: `Revalidated tag '${tag}' successfully`,
      now: Date.now(),
    });
  } catch (err: any) {
    console.error("[revalidate] Error processing revalidation:", err);
    return NextResponse.json(
      { success: false, message: err?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
