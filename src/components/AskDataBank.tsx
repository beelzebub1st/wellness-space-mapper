"use client";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { askDataBank, listInvestorQuestions } from "@/lib/investor.functions";

type Row = { id: string; question: string; answer: string; created_at: string };

export function AskDataBank() {
  const list = useServerFn(listInvestorQuestions);
  const ask = useServerFn(askDataBank);
  const [rows, setRows] = useState<Row[]>([]);
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { list().then(setRows).catch(() => {}); inputRef.current?.focus(); }, [list]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [rows, pending]);

  async function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const q = text.trim();
    if (!q || pending) return;
    setText(""); setPending(q); setError(null);
    const res = await ask({ data: { question: q } });
    setPending(null);
    if (res.ok) {
      setRows((r) => [...r, res.row]);
      window.__lovableEvents?.track?.("project.investor_question_asked", { result: "answered" });
    } else { setError(res.error); setText(q); window.__lovableEvents?.track?.("project.investor_question_asked", { result: "failed" }); }
    inputRef.current?.focus();
  }

  return (
    <section className="mb-8 rounded-md border-2 border-[#C9A96E]/30 bg-[#0F2A3D] p-5 sm:p-6">
      <div className="text-[0.6rem] uppercase tracking-[0.3em] text-[#C9A96E]">Ask the Data Bank</div>
      <p className="mt-1 text-xs text-[#B8D4E8]">Ask about funding, pricing, projections or returns. Answers come only from the Data Bank and are saved to your account.</p>
      <div className="mt-4 max-h-[28rem] space-y-4 overflow-y-auto pr-1">
        {rows.length === 0 && !pending && <p className="text-sm text-[#7BA8C9]">e.g. "What is the projected ROI by year 5?"</p>}
        {rows.map((r) => <Exchange key={r.id} q={r.question} a={r.answer} />)}
        {pending && <Exchange q={pending} a={null} />}
        <div ref={endRef} />
      </div>
      {error && <p className="mt-3 text-sm text-[#E8A8A8]">{error}</p>}
      <form onSubmit={submit} className="mt-4 flex items-end gap-2">
        <textarea ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} rows={2} maxLength={1000}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void submit(); } }}
          placeholder="Type your question…" aria-label="Your question"
          className="flex-1 resize-none rounded-sm border border-[#C9A96E]/30 bg-[#0A1E2C] px-3 py-2 text-sm text-[#FAFAFA] placeholder:text-[#7BA8C9]/60 focus:border-[#C9A96E] focus:outline-none" />
        <button disabled={!!pending || !text.trim()} className="shrink-0 rounded-sm bg-gradient-to-r from-[#C9A96E] to-[#B89658] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2A3D] disabled:opacity-50">
          {pending ? "…" : "Ask"}
        </button>
      </form>
    </section>
  );
}

function Exchange({ q, a }: { q: string; a: string | null }) {
  return (
    <div className="space-y-2">
      <div className="ml-auto w-fit max-w-[85%] rounded-md bg-[#C9A96E] px-3 py-2 text-sm text-[#0F2A3D]">{q}</div>
      <div className="databank-answer max-w-none text-sm leading-relaxed text-[#FAF8F4] [&_li]:ml-4 [&_ol]:list-decimal [&_p]:mb-2 [&_strong]:text-[#C9A96E] [&_table]:text-xs [&_td]:border [&_td]:border-[#C9A96E]/30 [&_td]:px-2 [&_th]:border [&_th]:border-[#C9A96E]/30 [&_th]:px-2 [&_ul]:list-disc">
        {a === null ? <span className="animate-pulse text-[#7BA8C9]">Searching the Data Bank…</span> : <ReactMarkdown>{a}</ReactMarkdown>}
      </div>
    </div>
  );
}
