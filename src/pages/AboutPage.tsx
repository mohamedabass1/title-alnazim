import React from 'react';
import { siteConfig } from '../config';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Coffee, Award, ShieldCheck, Heart, Sparkles, ArrowLeft } from 'lucide-react';

interface AboutPageProps {
  onNavigateHome: () => void;
  onNavigateProducts: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome, onNavigateProducts }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
      {/* Header */}
      <div>
        <Breadcrumbs
          items={[
            { label: 'الرئيسية', onClick: onNavigateHome },
            { label: 'عن المحمصة', active: true }
          ]}
        />
        <div className="mt-2 space-y-1">
          <h1 className="text-3xl font-black text-text">عن محمصة ومطحنة عنوان النظيم</h1>
          <p className="text-muted text-sm">
            شغف الأصالة والتألق في اختيار أجود أنواع البن والمكسرات والأعشاب.
          </p>
        </div>
      </div>

      {/* Main Content Banner */}
      <section className="bg-surface border border-border p-8 sm:p-12 rounded-3xl space-y-6 shadow-xs">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent font-bold px-3.5 py-1 rounded-full text-xs">
            <Sparkles className="w-4 h-4" />
            <span>قصتنا وفلسفتنا</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-text leading-tight">
            نكهة تبدأ من حسن الاختيار والجودة العالية
          </h2>

          <p className="text-muted text-base leading-relaxed">
            في <strong className="text-text">{siteConfig.brandName}</strong>، نؤمن أن جودة المنتج تبدأ من حسن الاختيار. نهتم بتقديم تشكيلة متنوعة فريدة من القهوة العربية والتركية، والمكسرات، والأعشاب، والبهارات المطحونة طازجة، والحلويات الشرقية، مع التركيز التام على وضوح البيانات وسهولة استلام العميل لمشترياته طازجة.
          </p>

          <p className="text-muted text-base leading-relaxed">
            تتميز محمصة عنوان النظيم بالتحميص اليومي المتقن والطحن الفوري، مما يحافظ على نكهة الزيوت العطرية الطازجة والطعم النقي الذي يبحث عنه عشاق القهوة والمكسرات والبهارات الأصيلة.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
          <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-lg text-text">الجودة والاستدامة</h3>
          <p className="text-muted text-xs leading-relaxed">
            ننتقي أفضل محاصيل البن وأجود حبات المكسرات والأعشاب النظيفة من المصادر الموثوقة.
          </p>
        </div>

        <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
          <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
            <Coffee className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-lg text-text">التحميص المتقن</h3>
          <p className="text-muted text-xs leading-relaxed">
            درجات تحميص مدروسة بعناية لإبراز إيحاءات البن العربي والتركي دون مرارة زائدة.
          </p>
        </div>

        <div className="bg-surface border border-border/80 p-6 rounded-2xl space-y-3">
          <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-lg text-text">الشفافية الكاملة</h3>
          <p className="text-muted text-xs leading-relaxed">
            أوزان محددة بدقة وأسعار واضحة بدون أية تكاليف مخفية مع الاستلام المباشر من الفرع.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white p-8 sm:p-12 rounded-3xl border border-accent/20 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold">تذوق الفرق مع عنوان النظيم</h2>
        <p className="text-white/80 text-sm max-w-xl mx-auto">
          تفضل بتصفح الكتالوج واختيار منتجاتك المفضلة لتجهيزها فوراً عبر الواتساب.
        </p>
        <button
          type="button"
          onClick={onNavigateProducts}
          className="bg-accent text-white hover:bg-accent-hover px-7 py-3.5 rounded-2xl font-bold text-sm transition-colors shadow-lg inline-flex items-center gap-2"
        >
          <span>تصفح جميع المنتجات</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
