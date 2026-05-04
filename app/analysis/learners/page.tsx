import Link from 'next/link';

export default function LearnersAnalysis() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <Link href="/analysis" className="text-amber-500 font-bold mb-10 inline-block">
          ← العودة للتحليل العام
        </Link>

        <h1 className="text-5xl font-black mb-8 border-r-8 border-amber-500 pr-6">تحليل المتعلمين</h1>
        
        <div className="bg-slate-900/50 p-10 rounded-[40px] border border-white/10">
          <ul className="space-y-6 text-xl">
            <li><strong className="text-amber-500">الخصائص الديموغرافية:</strong> طلاب الفرقة الثالثة تكنولوجيا تعليم.</li>
            <li><strong className="text-amber-500">الخصائص المعرفية:</strong> يمتلكون مهارات تقنية متقدمة.</li>
            <li><strong className="text-amber-500">الأنماط التعليمية:</strong> يفضلون المحتوى المرئي والتفاعلي.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}