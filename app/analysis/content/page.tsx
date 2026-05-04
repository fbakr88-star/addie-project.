import Link from 'next/link';

export default function ContentAnalysis() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <Link href="/analysis" className="text-amber-500 font-bold mb-10 inline-block">← العودة للتحليل</Link>
        <h1 className="text-5xl font-black mb-8 border-r-8 border-amber-500 pr-6">تحليل المحتوى التعليمي</h1>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-xl leading-9 text-slate-300">
              في هذه المرحلة، قمنا بتحويل المادة العلمية الجامدة إلى <span className="text-amber-500 font-bold">عناصر تعليمية نشطة</span>. تحليل المحتوى هو العملية التي تضمن تقديم المعلومة الصحيحة في الوقت الصحيح.
            </p>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h3 className="text-amber-500 font-bold mb-4">ماذا حللنا؟</h3>
              <ul className="space-y-3">
                <li>• المفاهيم الأساسية والمصطلحات.</li>
                <li>• المهارات الأدائية المطلوب إتقانها.</li>
                <li>• الحقائق العلمية المرتبطة بالموضوع.</li>
              </ul>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img src="http://googleusercontent.com/image_collection/image_retrieval/3362304311845151047" alt="Content Analysis" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}