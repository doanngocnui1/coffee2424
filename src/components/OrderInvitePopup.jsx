import React, { useEffect } from 'react';
import { X, ShoppingBag, ExternalLink, Clock, Sparkles, Coffee } from 'lucide-react';
import { DEFAULT_ORDER_URL, getSiteConfig } from '../data/siteConfig';
import { trackClick } from '../lib/tracker';

export default function OrderInvitePopup({ isOpen, onClose, siteConfig }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cfg = siteConfig || getSiteConfig();
  const orderOnline = cfg.orderOnline || {};
  const targetUrl = orderOnline.url || DEFAULT_ORDER_URL;
  const openMode = orderOnline.openMode || 'new_tab';
  const logoSrc = cfg.logo || '/images/optimized/general_logo_cloud.webp';

  const handleOrderNow = () => {
    try {
      trackClick('Popup Mời Đặt Hàng iPOS', 'order');
    } catch (_) {}
    if (openMode === 'same_tab') {
      window.location.href = targetUrl;
    } else {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-invite-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1a0d07]/70 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Popup Card */}
      <div className="relative w-full max-w-md rounded-[32px] overflow-hidden bg-[#f8f3ec] border border-white/80 shadow-[0_30px_80px_rgba(20,10,5,0.45)] animate-in zoom-in-95 fade-in duration-300">
        {/* Close X Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo đặt hàng"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-sm border border-white/25 transition-all hover:scale-110 active:scale-95 cursor-pointer"
        >
          <X className="w-4.5 h-4.5 stroke-[2.5]" />
        </button>

        {/* Top Banner Image */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#2b170e]">
          <img
            src="/images/optimized/promos_1792406324015_rce3jj8.webp"
            alt="COFFEE 24/24 - Đặt món online"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2b170e] via-[#2b170e]/40 to-transparent" />

          {/* Badge */}
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#2b170e] text-[11px] font-black uppercase tracking-wider shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Đặt Món Online 24/7</span>
          </div>

          {/* Brand Logo + Tagline */}
          <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white p-0.5 shadow-lg ring-2 ring-amber-400/60 shrink-0">
              <img
                src={logoSrc}
                alt={cfg.brandName || 'COFFEE 24/24'}
                className="w-full h-full object-cover rounded-[14px]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-white font-black text-base tracking-tight leading-tight uppercase">
                {cfg.brandName || 'COFFEE 24/24'}
              </p>
              <p className="text-amber-200 text-xs font-medium flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3" />
                <span>Mở cửa xuyên đêm · Giao nhanh tận nơi</span>
              </p>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 text-center space-y-4">
          <div className="space-y-2">
            <h2
              id="order-invite-title"
              className="text-2xl font-black text-[#2b170e] tracking-tight leading-snug"
            >
              Mời Bạn Đặt Món Ngay!
            </h2>
            <p className="text-sm text-[#5c3d2e] leading-relaxed">
              Thưởng thức cà phê rang mộc, matcha, trà trái cây &amp; món nóng bếp đêm. Chọn chi nhánh trực tiếp ngay trên trang đặt hàng <strong>iPOS</strong>.
            </p>
          </div>

          {/* Highlight chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-[#704f38]">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30">
              <Coffee className="w-3 h-3 text-amber-700" />
              Menu đầy đủ 24/7
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-800">
              Chọn chi nhánh trên iPOS
            </span>
          </div>

          {/* Primary CTA */}
          <div className="pt-1 space-y-2.5">
            <button
              type="button"
              onClick={handleOrderNow}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#2b170e] via-[#4a2818] to-[#2b170e] hover:from-[#3d2115] hover:to-[#3d2115] text-white font-black text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-[0_10px_28px_rgba(43,23,14,0.32)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4.5 h-4.5 text-amber-300" />
              <span>ĐẶT MÓN NGAY</span>
              <ExternalLink className="w-4 h-4 text-amber-300" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-full text-xs font-bold text-[#7a5843] hover:text-[#2b170e] hover:bg-black/5 transition-colors cursor-pointer"
            >
              Để sau, tôi muốn xem website trước
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
