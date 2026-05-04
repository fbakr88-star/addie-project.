import Link from 'next/link';

export default function DevelopmentPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8 md:p-16 text-right" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* زر العودة لمرحلة التصميم */}
        <Link href="/design" className="text-purple-400 hover:text-white mb-10 inline-block font-bold transition-all">
          ← العودة لمرحلة التصميم
        </Link>

        {/* رأس الصفحة - لون بنفسجي يعبر عن الإبداع والتنفيذ */}
        <header className="mb-16 border-r-8 border-purple-600 pr-6">
          <h1 className="text-5xl md:text-7xl font-black mb-6 italic text-purple-600">مرحلة التطوير</h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-4xl font-light italic">
            في هذه المرحلة، نحول الخطط والسيناريوهات إلى واقع ملموس، من خلال إنتاج الفيديوهات، الصور، وبرمجة التفاعلات.
          </p>
        </header>

        {/* قسم المحتوى والتنفيذ */}
        <div className="bg-white/5 rounded-[50px] p-10 border border-white/10 shadow-2xl relative overflow-hidden mb-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-purple-400">ماذا ننتج في هذه المرحلة؟</h2>
              <ul className="space-y-4">
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-purple-600 italic">
                  🔹 إنتاج الوسائط المتعددة (فيديو، صوت، رسومات).
                </li>
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-purple-600 italic">
                  🔹 برمجة الروابط والتفاعلات داخل التطبيق التعليمي.
                </li>
                <li className="bg-slate-900/50 p-5 rounded-2xl border-r-4 border-purple-600 italic">
                  🔹 إجراء المراجعة الأولية (Alpha Test) للتأكد من خلوه من الأخطاء.
                </li>
              </ul>
            </div>

            {/* صورة تعبيرية عن الإنتاج - يمكنك تسمية صورة development.png وحطها في public */}
            <div className="rounded-[35px] overflow-hidden shadow-2xl border-2 border-purple-600/20 transform hover:scale-105 transition-all duration-500">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800" 
                alt="Development and Production Phase" 
                className="w-full h-auto object-cover"
              />
            </div>

          </div>
        </div>

        {/* زر الانتقال للمرحلة التالية (التنفيذ/التطبيق) */}
        <div className="text-center mt-12">
          <Link href="/implementation" className="bg-purple-600 hover:bg-purple-500 text-white px-12 py-5 rounded-full text-2xl font-black transition-all inline-block shadow-[0_0_40px_rgba(147,51,234,0.2)]">
            الانتقال لمرحلة التنفيذ ←
          </Link>
        </div>

      </div>
    </div>
  );
}