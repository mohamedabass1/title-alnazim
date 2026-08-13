import React from "react";
import { siteConfig } from "../config";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { openWhatsApp } from "../utils/whatsapp";
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Twitter,
  ExternalLink,
} from "lucide-react";

interface ContactPageProps {
  onNavigateHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigateHome }) => {
  const handleDirectWhatsAppQuery = () => {
    openWhatsApp(
      `السلام عليكم، يرجى إفادتي باستفسار حول منتجات ${siteConfig.brandName}.`,
    );
  };

  // عرض الرقم بصيغة محلية للمستخدم
  const displayPhone = siteConfig.phone.startsWith("966")
    ? `0${siteConfig.phone.slice(3)}`
    : siteConfig.phone;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div>
        <Breadcrumbs
          items={[
            {
              label: "الرئيسية",
              onClick: onNavigateHome,
            },
            {
              label: "تواصل معنا",
              active: true,
            },
          ]}
        />

        <div className="mt-2 space-y-1">
          <h1 className="text-3xl font-black text-text">تواصل معنا</h1>

          <p className="text-muted text-sm">
            نحن هنا لخدمتك ومساعدتك في اختيار طلباتك والاستفسار عن منتجات الفرع.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Contact Info Cards */}
        <div className="space-y-4">
          {/* WhatsApp */}
          <div className="bg-surface border border-border p-6 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-base text-text">
                الواتساب المباشر
              </h3>

              <p className="text-muted text-xs">
                لإرسال الطلبات والاستفسار عن المنتجات طوال اليوم
              </p>

              <button
                type="button"
                onClick={handleDirectWhatsAppQuery}
                className="text-emerald-600 font-bold text-sm hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>محادثة واتساب مباشرة ({displayPhone})</span>

                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="bg-surface border border-border p-6 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-base text-text">رقم الهاتف</h3>

              <p className="text-muted text-xs">للاتصال واستفسارات المحل</p>

              <a
                href={`tel:+${siteConfig.phone}`}
                className="font-bold text-sm text-accent hover:underline inline-flex items-center gap-1 pt-1"
              >
                {displayPhone}
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Google Maps */}
          <div className="bg-surface border border-border p-6 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-base text-text">
                موقع المحمصة والاستلام
              </h3>

              <p className="text-muted text-xs leading-relaxed">
                {siteConfig.address}
              </p>

              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-bold text-xs hover:underline inline-flex items-center gap-1 pt-1"
              >
                <MapPin className="w-3.5 h-3.5" />
                فتح الموقع على خرائط Google
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

             
            </div>
          </div>

          {/* Working Hours */}
          <div className="bg-surface border border-border p-6 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-base text-text">أوقات العمل</h3>

              <p className="text-muted text-xs leading-relaxed">
                {siteConfig.workingHours}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="bg-surface border border-border p-6 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-base text-text">
                البريد الإلكتروني
              </h3>

              <p className="text-muted text-xs">للاستفسارات والمراسلات</p>

              <a
                href={`mailto:${siteConfig.email}`}
                className="font-bold text-sm text-accent hover:underline inline-flex items-center gap-1 pt-1"
              >
                {siteConfig.email}
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Quick Query Form Box */}
        <div className="bg-surface border border-border p-8 rounded-3xl space-y-6 shadow-xs">
          <div className="space-y-2">
            <h3 className="font-extrabold text-2xl text-text">
              استفسار سريع عبر الواتساب
            </h3>

            <p className="text-muted text-sm leading-relaxed">
              انقر على الزر أدناه للانتقال الفوري إلى الواتساب وطرح استفساراتك
              حول البن والخلطات الخاصة أو توفر المكسرات والحلويات.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDirectWhatsAppQuery}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-6 rounded-2xl font-bold text-base transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            <span>فتح محادثة واتساب الآن</span>
          </button>

          <div className="pt-4 border-t border-border/80 space-y-3">
            <span className="text-xs font-bold text-text block">
              تابعنا على وسائل التواصل:
            </span>

            <div className="flex items-center gap-3">
              <a
                href={`https://instagram.com/${siteConfig.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-background border border-border px-3 py-2 rounded-xl text-xs font-bold text-muted hover:text-accent transition-colors"
              >
                <Instagram className="w-4 h-4 text-accent" />
                <span>@{siteConfig.instagram}</span>
              </a>

              <a
                href={`https://twitter.com/${siteConfig.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-background border border-border px-3 py-2 rounded-xl text-xs font-bold text-muted hover:text-accent transition-colors"
              >
                <Twitter className="w-4 h-4 text-accent" />
                <span>@{siteConfig.twitter}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
