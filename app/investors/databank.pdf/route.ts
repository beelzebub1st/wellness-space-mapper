import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getInvestorSession } from "@/lib/auth/session";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getDataBankRaw } from "@/lib/databank";
import { demo, isDemoMode } from "@/lib/demo/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getInvestorSession();
  if (!session.unlocked || !session.accountId) {
    return NextResponse.redirect(new URL("/investors", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3080"));
  }

  if (isDemoMode()) {
    const acct = demo.getAccount(session.accountId);
    if (!acct?.active) {
      return new NextResponse("Forbidden", { status: 403 });
    }
    demo.addActivity(session.accountId, "pdf_downloaded", "Investment Data Bank.pdf");
    demo.addActivity(session.accountId, "document_downloaded", "Investment Data Bank.pdf");
  } else {
    const db = getSupabaseAdmin();
    const { data: acct } = await db
      .from("investor_accounts")
      .select("active")
      .eq("id", session.accountId)
      .maybeSingle();
    if (!acct?.active) {
      return new NextResponse("Forbidden", { status: 403 });
    }

    try {
      await db.from("investor_activity").insert([
        {
          account_id: session.accountId,
          action: "pdf_downloaded",
          detail: "Investment Data Bank.pdf",
        },
        {
          account_id: session.accountId,
          action: "document_downloaded",
          detail: "Investment Data Bank.pdf",
        },
      ]);
    } catch (e) {
      console.error("pdf download log failed", e);
    }
  }

  const raw = getDataBankRaw();
  const lines = raw.replace(/\r\n/g, "\n").split("\n");

  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.TimesRoman);
  const bold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const fontSize = 10;
  const margin = 54;
  const lineHeight = 14;
  let page = pdf.addPage();
  let { width, height } = page.getSize();
  let y = height - margin;

  const drawHeader = () => {
    page.drawText("Wellness Tech Holdings — Investment Data Bank (Confidential)", {
      x: margin,
      y: height - 36,
      size: 9,
      font: bold,
      color: rgb(0.07, 0.19, 0.28),
    });
    y = height - margin;
  };
  drawHeader();

  const wrap = (text: string, maxWidth: number, useBold = false) => {
    const f = useBold ? bold : font;
    const words = text.split(/\s+/).filter(Boolean);
    const out: string[] = [];
    let row = "";
    for (const w of words) {
      const trial = row ? `${row} ${w}` : w;
      if (f.widthOfTextAtSize(trial, fontSize) > maxWidth) {
        if (row) out.push(row);
        row = w;
      } else row = trial;
    }
    if (row) out.push(row);
    return out.length ? out : [""];
  };

  const maxWidth = width - margin * 2;
  for (const line of lines) {
    const trimmed = line.trimEnd();
    const isHeading = /^#{1,3}\s/.test(trimmed) || /^\*\*.+\*\*$/.test(trimmed);
    const text = trimmed
      .replace(/^#+\s*/, "")
      .replace(/\*\*/g, "")
      .replace(/<\/?u>/gi, "")
      .replace(/<[^>]+>/g, "");

    if (trimmed.startsWith("<table") || trimmed.startsWith("<tr") || trimmed.startsWith("<td") || trimmed.startsWith("<th") || trimmed.startsWith("</")) {
      continue;
    }

    const chunks = wrap(text || " ", maxWidth, isHeading);
    for (const chunk of chunks) {
      if (y < margin + 24) {
        page = pdf.addPage();
        ({ width, height } = page.getSize());
        drawHeader();
      }
      page.drawText(chunk.slice(0, 1200), {
        x: margin,
        y,
        size: isHeading ? 11 : fontSize,
        font: isHeading ? bold : font,
        color: rgb(0.05, 0.12, 0.18),
      });
      y -= isHeading ? 18 : lineHeight;
    }
  }

  const bytes = await pdf.save();
  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Wellness-Tech-Investment-Data-Bank.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
