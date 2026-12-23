import React, { useEffect, useState } from 'react';
import { ShoppingBag, ExternalLink, Clock, Coffee, CheckCircle2, Sparkles } from 'lucide-react';
import { getSiteConfig, DEFAULT_ORDER_URL, openOrderOnlineWeb } from '../data/siteConfig';
import { trackClick } from '../lib/tracker';

export default function OrderPage() {
  const [siteConfig, setSiteConfig] = useState(getSiteConfig);

  useEffect(() => {
    const handleConfigUpdate = () => setSiteConfig(getSiteConfig());
    window.addEventListener('site-config-updated', handleConfigUpdate);
    window.addEventListener('storage', handleConfigUpdate);
    return () => {
      window.removeEventListener('site-config-updated', handleConfigUpdate);
      window.removeEventListener('storage', handleConfigUpdate);
    };
  }, []);

  const orderOnline = siteConfig.orderOnline || {};
  const mainOrderUrl = orderOnline.url || DEFAULT_ORDER_URL;

  const handleOpenOrder = () => {
    try {
      trackClick('Đặt món iPOS (Trang Đặt Hàng)', 'order');
    } catch (_) {}
    openOrderOnlineWeb(mainOrderUrl);
  };

  return (
    <div className="text-[#2b170e] pb-24 font-sans">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-14">
        <section className="relative overflow-hidden rounded-[36px] bg-white/75 backdrop-blur-3xl border border-white/90 p-8 sm:p-12 text-center shadow-[0_24px_60px_rgba(43,23,14,0.10)] space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 text-xs font-black uppercase tracking-wider">
            <ShoppingBag className="w-4 h-4 text-emerald-600" />
            <span>Hệ Thống Đặt Món Trực Tuyến iPOS</span>
          </div>

          <div className="w-20 h-20 mx-auto rounded-3xl overflow-hidden bg-[#2b170e] p-1 shadow-xl ring-4 ring-amber-400/30">
            <img
              src={siteConfig.logo || '/images/optimized/general_logo_cloud.webp'}
              alt={siteConfig.brandName || 'COFFEE 24/24'}
              className="w-full h-full object-cover rounded-[20px]"
            />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black text-[#2b170e] tracking-tight uppercase">
              Đặt Món <span className="text-[#8c5932]">COFFEE 24/24</span>
            </h1>
            <p className="text-sm sm:text-base text-[#5c3d2e] max-w-xl mx-auto leading-relaxed">
              Thực đơn đầy đủ đồ uống &amp; món ăn nóng được đồng bộ trực tiếp trên <strong>iPOS</strong>. Bạn có thể chọn chi nhánh mong muốn ngay trên trang đặt hàng mà không cần chọn lại ở website.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-[#704f38]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              Phục vụ xuyên đêm 24/7
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-stone-200">
              <Coffee className="w-3.5 h-3.5 text-[#8c5932]" />
              Chọn chi nhánh trực tiếp trên iPOS
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-800">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Cập nhật giá &amp; ưu đãi tức thì
            </span>
          </div>

          <div className="pt-2 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleOpenOrder}
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-[#2b170e] via-[#4a2818] to-[#2b170e] text-white font-black text-sm sm:text-base tracking-wide flex items-center justify-center gap-3 shadow-[0_12px_30px_rgba(43,23,14,0.35)] hover:shadow-[0_16px_36px_rgba(43,23,14,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-amber-300" />
              <span>MỞ WEB ĐẶT HÀNG iPOS</span>
              <ExternalLink className="w-4 h-4 text-amber-300" />
            </button>

            <div className="text-xs text-[#7a5843] font-medium flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 stroke-[2.5]" />
              <span className="break-all">{mainOrderUrl}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
