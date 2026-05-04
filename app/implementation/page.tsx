import Link from 'next/link';

export default function ImplementationPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* زر العودة */}
        <Link href="/development" className="text-emerald-400 mb-10 inline-block font-bold">
          ← العودة لمرحلة التطوير
        </Link>

        {/* العنوان */}
        <header className="mb-16 border-r-8 border-emerald-500 pr-6">
          <h1 className="text-5xl md:text-7xl font-black mb-6 text-emerald-500">مرحلة التنفيذ</h1>
          <p className="text-slate-400 text-xl leading-relaxed italic font-light">
            في هذه المرحلة، يتم إطلاق المنتج التعليمي للمتعلمين وبدء التجربة الفعلية.
          </p>
        </header>

        {/* كارت المحتوى */}
        <div className="bg-white/5 rounded-[40px] p-10 border border-white/10 shadow-2xl mb-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-emerald-400">خطوات التنفيذ:</h2>
              <ul className="space-y-4">
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-emerald-500">
                   تدريب المستخدمين على المنصة.
                </li>
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-emerald-500">
                   تجهيز بيئة التعلم (سواء أونلاين أو واقعية).
                </li>
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-emerald-500">
                   إطلاق المحتوى ومراقبة تفاعل المتعلمين.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-500/20">
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800" 
                alt="Implementation Phase" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        {/* الزر القادم */}
        <div className="text-center mt-10">
          <Link href="/evaluation" className="bg-emerald-600 text-white px-12 py-5 rounded-full text-2xl font-black inline-block">
            إلى مرحلة التقويم ←
          </Link>
        </div>

      </div>
    </div>
  );
}