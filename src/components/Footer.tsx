import React from "react";
import { siteConfig } from "../config";
import { categories } from "../data/categories";
import {
  Coffee,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Mail,
} from "lucide-react";

interface FooterProps {
  onNavigate: (tab: string, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  // عرض الرقم للمستخدم بصيغة محلية
  const displayPhone = siteConfig.phone.startsWith("966")
    ? `0${siteConfig.phone.slice(3)}`
    : siteConfig.phone;

  return (
    <footer className="bg-primary text-white border-t border-accent/20 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center font-bold text-xl shadow-md">
                <Coffee className="w-5 h-5" />
              </div>

              <span className="font-extrabold text-xl text-white">
                {siteConfig.brandName}
              </span>
            </div>

            <p className="text-white/70 text-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-base text-accent">روابط سريعة</h4>

            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="hover:text-accent transition-colors"
                >
                  الرئيسية
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("products")}
                  className="hover:text-accent transition-colors"
                >
                  جميع المنتجات
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("categories")}
                  className="hover:text-accent transition-colors"
                >
                  التصنيفات
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("about")}
                  className="hover:text-accent transition-colors"
                >
                  عن المحمصة
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="hover:text-accent transition-colors"
                >
                  تواصل معنا
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="font-bold text-base text-accent">
              التصنيفات الفاخرة
            </h4>

            <ul className="space-y-2 text-sm text-white/80">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate("category", cat.id)}
                    className="hover:text-accent transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-bold text-base text-accent">تواصل معنا</h4>

            <div className="space-y-3 text-sm text-white/80">
              {/* Google Maps */}
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-accent transition-colors"
              >
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />

                <span>
                  {siteConfig.address}

                  <span className="block text-accent text-xs mt-1">
                    📍 فتح الموقع على خرائط Google
                  </span>
                </span>
              </a>

              {/* Working Hours */}
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-1" />

                <span className="text-xs leading-relaxed">
                  {siteConfig.workingHours}
                </span>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-accent shrink-0" />

                <span>واتساب: {displayPhone}</span>
              </a>

              {/* Phone */}
              <a
                href={`tel:+${siteConfig.phone}`}
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />

                <span>اتصال: {displayPhone}</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />

                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()}{" "}
            {siteConfig.brandName}.
          </p>

          <div className="flex items-center gap-4 text-accent">
            <span className="text-white/60">محمصة ومطحنة عنوان النظيم</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
