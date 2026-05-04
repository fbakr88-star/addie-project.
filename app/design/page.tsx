import Link from 'next/link';

export default function DesignPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* زر العودة لمرحلة التحليل */}
        <Link href="/analysis" className="text-blue-400 hover:text-white mb-10 inline-block font-bold transition-all">
          ← العودة لمرحلة التحليل
        </Link>

        {/* عنوان الصفحة - اللون الأزرق لمرحلة التصميم */}
        <header className="mb-16 border-r-8 border-blue-600 pr-6">
          <h1 className="text-5xl md:text-7xl font-black mb-6 italic text-blue-600">مرحلة التصميم</h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-4xl font-light italic">
            في هذه المرحلة، نقوم بتحويل نتائج التحليل إلى مخططات تفصيلية وسيناريوهات (Storyboards) تحدد شكل المنتج التعليمي.
          </p>
        </header>

        {/* الكارت الرئيسي للمحتوى */}
        <div className="bg-white/5 rounded-[40px] p-10 border border-white/10 shadow-2xl relative overflow-hidden mb-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* جهة النصوص والمهام */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-400">ماذا نفعل في هذه المرحلة؟</h2>
              <ul className="space-y-4">
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-blue-600 italic">
                  🔹 صياغة الأهداف التعليمية السلوكية الإجرائية.
                </li>
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-blue-600 italic">
                  🔹 تصميم واجهة المستخدم (UI) وتجربة المتعلم (UX).
                </li>
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-blue-600 italic">
                  🔹 بناء السيناريو التفصيلي (Storyboard) لكل شاشة.
                </li>
              </ul>
            </div>

            {/* جهة الصورة - تتأكدين أن الصورة في مجلد public واسمها design.png */}
            <div className="rounded-[35px] overflow-hidden shadow-2xl border-2 border-blue-600/20 transform hover:scale-105 transition-all duration-500">
              <img 
                src="/design.png" 
                alt="ADDIE Design Stage" 
                className="w-full h-auto object-cover"
              />
            </div>

          </div>
        </div>

        {/* زر الانتقال للمرحلة التالية (التطوير) */}
        <div className="text-center mt-12">
          <Link href="/development" className="bg-blue-600 hover:bg-blue-500 text-white px-12 py-5 rounded-full text-2xl font-black transition-all inline-block shadow-[0_0_40px_rgba(37,99,235,0.2)]">
            جاهز لمرحلة التطوير؟ ←
          </Link>
        </div>

      </div>
    </div>
  );
}