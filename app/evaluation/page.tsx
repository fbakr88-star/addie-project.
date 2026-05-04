import Link from 'next/link';

export default function EvaluationPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* زر العودة لمرحلة التنفيذ */}
        <Link href="/implementation" className="text-amber-400 hover:text-white mb-10 inline-block font-bold transition-all">
          ← العودة لمرحلة التنفيذ
        </Link>

        {/* رأس الصفحة - تصميم ذهبي فخم */}
        <header className="mb-16 border-r-8 border-amber-500 pr-6">
          <h1 className="text-5xl md:text-7xl font-black mb-6 italic text-amber-500">مرحلة التقويم</h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-4xl font-light italic">
            المحطة الأخيرة في نموذج ADDIE: هنا نقيس الأثر، نجمع البيانات، ونتأكد من أن رحلتنا التعليمية حققت أهدافها بنجاح باهر.
          </p>
        </header>

        {/* قسم المحتوى والصورة */}
        <div className="bg-white/5 rounded-[50px] p-10 border border-white/10 shadow-2xl relative overflow-hidden mb-12">
          {/* خلفية جمالية خفيفة */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none"></div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            
            {/* تفاصيل المرحلة */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-amber-400">مخرجات التقويم النهائي:</h2>
              <ul className="space-y-4">
                <li className="bg-slate-900/60 p-5 rounded-2xl border-r-4 border-amber-500 shadow-xl transition-transform hover:translate-x-[-10px]">
                  <span className="text-amber-500 ml-2">🏆</span>
                  <strong>تحليل الأداء:</strong> قياس مدى تطور مهارات المتعلمين.
                </li>
                <li className="bg-slate-900/60 p-5 rounded-2xl border-r-4 border-amber-500 shadow-xl transition-transform hover:translate-x-[-10px]">
                  <span className="text-amber-500 ml-2">📊</span>
                  <strong>استطلاع الرضا:</strong> جمع التغذية الراجعة من المستخدمين.
                </li>
                <li className="bg-slate-900/60 p-5 rounded-2xl border-r-4 border-amber-500 shadow-xl transition-transform hover:translate-x-[-10px]">
                  <span className="text-amber-500 ml-2">🔄</span>
                  <strong>خطة التحسين:</strong> وضع رؤية لتطوير المنتج في المستقبل.
                </li>
              </ul>
            </div>

            {/* الصورة الفخمة التي قمنا بتنزيلها */}
            <div className="rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.2)] border-2 border-amber-500/30 transform hover:scale-105 transition-all duration-700">
              <img 
                src="/evaluation.png" 
                alt="ADDIE Final Evaluation" 
                className="w-full h-auto object-cover"
              />
            </div>

          </div>
        </div>

        {/* زر الانتقال للاختبار النهائي للموقع */}
        <div className="text-center mt-16">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 shadow-[0_0_30px_rgba(245,158,11,0.4)]">
            <Link href="/quiz" className="bg-[#020617] hover:bg-amber-600 hover:text-white text-amber-400 px-16 py-6 rounded-full text-3xl font-black transition-all inline-block">
              ابدأ الاختبار الشامل الآن 📝
            </Link>
          </div>
          <p className="mt-6 text-slate-500 animate-pulse italic text-lg">مستعدة لاختبار معلوماتك في نموذج ADDIE؟</p>
        </div>

      </div>
    </div>
  );
}