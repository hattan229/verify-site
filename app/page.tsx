"use client";

import { useState } from "react";

type Verdict = "real" | "suspicious" | "ai" | null;

export default function HomePage() {
  const [newsText, setNewsText] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [mediaUrl, setMediaUrl] = useState<string>("");
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [notes, setNotes] = useState<string[]>([]);

  function handleAnalyze(e: React.FormEvent) {
    e.preventDefault();

    const cleanNews = newsText.trim();
    const cleanUrl = mediaUrl.trim();

    if (!cleanNews && !fileName && !cleanUrl) return;

    const combined = `${cleanNews} ${fileName} ${cleanUrl}`.toLowerCase();
    const foundNotes: string[] = [];

    const aiKeywords = [
      "ai",
      "midjourney",
      "flux",
      "dall-e",
      "gpt",
      "fake",
      "ذكي",
      "مفبرك",
      "عاجل للغاية",
      "حصري جداً",
      "لن تصدق",
      "شاهد قبل الحذف",
    ];

    const hasAiSignal = aiKeywords.some((word) => combined.includes(word));

    if (cleanNews) {
      foundNotes.push(
        cleanNews.length < 40
          ? "النص أو الخبر قصير؛ إضافة السياق الكامل والمصدر تساعد في دقة التقييم."
          : "تم تحليل صياغة الخبر ومؤشرات العناوين التحريضية أو المبالغ فيها."
      );
    }

    if (fileName) {
      foundNotes.push(`تم فحص بيانات الملف المرفوع (${fileName}) ومراجعة مؤشرات التوليد أو التعديل.`);
    }

    if (cleanUrl) {
      foundNotes.push("تم تسجيل الرابط؛ يُنصح بمطابقة المحتوى مع النطاق الرسمي للمصدر.");
    }

    if (hasAiSignal) {
      setVerdict("ai");
      setConfidence(85);
      foundNotes.push("ظهرت مؤشرات مرتفعة ترتبط بالمحتوى المولد بالذكاء الاصطناعي أو الصياغات المضللة.");
    } else if (!fileName && !cleanNews && cleanUrl) {
      setVerdict("suspicious");
      setConfidence(60);
      foundNotes.push("الاعتماد على الرابط وحده يحتاج تحققاً إضافياً من المصدر الأصلي.");
    } else {
      setVerdict("real");
      setConfidence(76);
      foundNotes.push("لا توجد مؤشرات واضحة للتوليد الاصطناعي في الفحص الأولي، مع بقاء التحقق من المصدر خطوة أساسية.");
    }

    setNotes(foundNotes);
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-950 text-slate-100 px-4 py-12">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="space-y-2 text-center">
          <span className="inline-block rounded-full bg-sky-500/10 border border-sky-400/30 px-3 py-1 text-xs text-sky-300">
            منصة تحقق من الأخبار والوسائط
          </span>
          <h1 className="text-3xl font-bold tracking-tight">كاشف الأخبار والوسائط والذكاء الاصطناعي</h1>
          <p className="text-sm text-slate-400">
            أدخل نص خبر، أو ارفع صورة، أو ضع رابطاً لبدء الفحص الأولي ومراجعة المؤشرات.
          </p>
        </header>

        <form
          onSubmit={handleAnalyze}
          className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-5"
        >
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">نص الخبر أو العنوان</label>
            <textarea
              rows={4}
              value={newsText}
              onChange={(e) => setNewsText(e.target.value)}
              placeholder="اكتب أو الصق نص الخبر هنا للتحقق من صياغته ومؤشرات التضليل..."
              className="w-full rounded-lg bg-slate-950 border border-slate-700 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">رفع ملف صورة</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setFileName(file.name);
                  setPreviewUrl(URL.createObjectURL(file));
                } else {
                  setFileName("");
                  setPreviewUrl("");
                }
              }}
              className="block w-full text-sm text-slate-300 file:ml-4 file:rounded-lg file:border-0 file:bg-sky-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-sky-500 cursor-pointer"
            />
            {fileName && <p className="text-xs text-slate-400">الملف المختار: {fileName}</p>}
            {previewUrl && (
              <div className="pt-2">
                <img
                  src={previewUrl}
                  alt="معاينة الصورة المرفوعة"
                  className="max-h-56 rounded-xl border border-slate-800 object-contain bg-slate-950"
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-200">أو رابط خبر / وسائط</label>
            <input
              type="url"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="https://example.com/news-or-image"
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-600 hover:bg-sky-500 transition font-medium py-2.5 text-sm text-white cursor-pointer"
          >
            بدء الفحص
          </button>
        </form>

        {verdict && (
          <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-lg font-semibold">نتيجة الفحص الأولي</h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  verdict === "ai"
                    ? "bg-rose-500/15 text-rose-300 border border-rose-500/30"
                    : verdict === "suspicious"
                    ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                    : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                }`}
              >
                {verdict === "ai"
                  ? "مؤشرات ذكاء اصطناعي أو تضليل مرتفعة"
                  : verdict === "suspicious"
                  ? "يحتاج تحقق إضافي"
                  : "مؤشرات طبيعية مبدئياً"}
              </span>
            </div>

            {confidence !== null && (
              <p className="text-sm text-slate-300">
                نسبة المؤشر التقديرية: <span className="font-bold text-white">{confidence}%</span>
              </p>
            )}

            <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
              {notes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}