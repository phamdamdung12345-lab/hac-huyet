import React, { useState } from 'react';
import { HudSnapshot } from '../game/types';
import { PWAInstallButton } from './PWAInstallButton';

interface TitleScreenProps {
  saveSummary: HudSnapshot['saveSummary'];
  isMobileDevice?: boolean;
  onContinue: () => void;
  onStartNew: () => void;
  onResetAct1: () => void;
  onHardReset: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  saveSummary,
  isMobileDevice = false,
  onContinue,
  onStartNew,
  onResetAct1,
  onHardReset,
}) => {
  const [confirmAction, setConfirmAction] = useState<null | 'act1' | 'hard'>(null);
  const hasSave = Boolean(saveSummary?.exists);

  return (
    <div
      className="fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-6 md:p-10 pointer-events-none overflow-y-auto mobile-modal-scroll"
      style={{
        background:
          'linear-gradient(180deg, rgba(10,7,9,0.72) 0%, rgba(10,7,9,0.28) 48%, rgba(10,7,9,0.86) 100%)',
      }}
    >
      {/* Top negative-space title crest & lockup */}
      <div className="flex flex-col items-center pt-1 sm:pt-4 md:pt-8 text-center shrink-0">
        {/* Custom inline SVG underworld blood-seal & crossed blade emblem */}
        <svg
          viewBox="0 0 120 44"
          className="w-24 h-8 sm:w-28 sm:h-10 mb-2 sm:mb-3 drop-shadow-[0_3px_6px_rgba(0,0,0,0.9)]"
          aria-hidden="true"
        >
          <path d="M12 22 L46 22 M74 22 L108 22" stroke="#8a5e32" strokeWidth="1.5" />
          <rect x="48" y="8" width="24" height="28" fill="#4d1117" stroke="#c9973e" strokeWidth="2" />
          <rect x="51" y="11" width="18" height="22" fill="none" stroke="#8c232b" strokeWidth="1" />
          {/* Stylized vertical crimson blade glyph inside seal */}
          <path d="M60 13 L63 23 L60 31 L57 23 Z" fill="#f2d6a2" />
          <path d="M55 24 L65 24" stroke="#c9973e" strokeWidth="2" />
        </svg>

        <h1
          className="font-display font-extrabold tracking-[0.14em] text-[#f2e6d5] text-3xl sm:text-5xl md:text-6xl leading-tight"
          style={{
            textShadow: '0 4px 0 #1c0b0e, 0 0 24px rgba(176, 28, 36, 0.55)',
            textWrap: 'balance',
          }}
        >
          HUYẾT LỆ NAM THIÊN
        </h1>

        <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase text-[#c9a97c] hud-text-shadow">
          Hồi I · Điện Phán Xét &amp; Chân Cổng Nam Thiên Môn
        </p>
      </div>

      {/* Center-lower primary CTA anchored cleanly over dark stone floor */}
      <div className="flex flex-col items-center gap-3 sm:gap-4 pb-1 sm:pb-2 shrink-0">
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pointer-events-auto">
          {hasSave && saveSummary ? (
            <>
              <button
                type="button"
                data-start="true"
                data-continue="true"
                onClick={onContinue}
                className="group relative inline-flex items-center gap-2.5 sm:gap-3 min-h-[48px] px-6 sm:px-8 py-3 sm:py-3.5 bg-[#7a161e] hover:bg-[#961c26] active:bg-[#5e1017] text-[#f7ebd9] font-display font-bold tracking-[0.12em] text-sm sm:text-base md:text-lg border-2 border-[#c9973e] shadow-[0_6px_0_#1a090b,0_12px_28px_rgba(0,0,0,0.85)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c259] whitespace-nowrap shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-[#f5c259]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M4 20 L9 15 M9 15 L19 5 L20 4 L19 9 L11 17 Z" />
                  <path d="M7 13 L11 17" />
                </svg>
                <span>TIẾP TỤC HÀNH TRÌNH (Cấp {saveSummary.level})</span>
              </button>

              <button
                type="button"
                data-new-game="true"
                onClick={onStartNew}
                className="inline-flex items-center gap-2 min-h-[48px] px-5 sm:px-6 py-3 sm:py-3.5 bg-[#1b1411]/95 hover:bg-[#2a1f1a] active:bg-[#140f0c] text-[#ecdcc4] font-display font-bold tracking-[0.12em] text-sm md:text-base border-2 border-[#7d5e37] shadow-[0_6px_0_#120b09,0_10px_22px_rgba(0,0,0,0.8)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                KHỞI ĐẦU MỚI
              </button>
            </>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={onStartNew}
              className="group relative inline-flex items-center gap-3 min-h-[48px] px-7 sm:px-8 py-3.5 bg-[#7a161e] hover:bg-[#961c26] active:bg-[#5e1017] text-[#f7ebd9] font-display font-bold tracking-[0.12em] text-base md:text-lg border-2 border-[#c9973e] shadow-[0_6px_0_#1a090b,0_12px_28px_rgba(0,0,0,0.85)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c259] whitespace-nowrap shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-[#f5c259]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M4 20 L9 15 M9 15 L19 5 L20 4 L19 9 L11 17 Z" />
                <path d="M7 13 L11 17" />
              </svg>
              <span>BẮT ĐẦU HÀNH TRÌNH</span>
            </button>
          )}
        </div>

        {/* Save Data Management Row (Act 1 Reset & Hard Reset with Inline Confirmation) */}
        {hasSave && (
          <div className="pointer-events-auto flex flex-col items-center gap-2 max-w-xl w-full">
            {confirmAction === null ? (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmAction('act1')}
                  className="min-h-[40px] px-3.5 py-2 bg-[#1b1510]/92 hover:bg-[#2b2017] border border-[#8f6a3b] text-xs font-semibold text-[#f0d8a8] tracking-wide cursor-pointer transition-colors whitespace-nowrap"
                >
                  Đặt Lại Hồi 1 (Reset Act 1)
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmAction('hard')}
                  className="min-h-[40px] px-3.5 py-2 bg-[#1a1010]/92 hover:bg-[#331618] border border-[#7d2f33] text-xs font-semibold text-[#f0b4b4] tracking-wide cursor-pointer transition-colors whitespace-nowrap"
                >
                  Xóa Toàn Bộ Dữ Liệu (Hard Reset)
                </button>
              </div>
            ) : (
              <div className="w-full max-w-lg px-4 py-3 bg-[#150f0d]/96 border border-[#a8783e] shadow-[0_10px_28px_rgba(0,0,0,0.9)] text-center">
                <p className="text-xs text-[#f0dec4] leading-relaxed mb-2.5">
                  {confirmAction === 'act1'
                    ? 'Đặt lại toàn bộ Trùm, Rương, Cổng và Nhiệm Vụ Hồi 1 về Đài Phán Xét — GIỮ NGUYÊN Cấp độ, 5 Chỉ số, Hồn Phách, Trang bị, Súng Hỏa Mai và Bùa Hỏa Ngục?'
                    : 'Xóa vĩnh viễn toàn bộ dữ liệu đã lưu trong trình duyệt và trở về khởi đầu mới tinh?'}
                </p>
                <div className="flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const action = confirmAction;
                      setConfirmAction(null);
                      if (action === 'act1') {
                        onResetAct1();
                      } else {
                        onHardReset();
                      }
                    }}
                    className={`min-h-[42px] px-4 py-2 border text-xs font-display font-bold tracking-wider cursor-pointer ${
                      confirmAction === 'act1'
                        ? 'bg-[#7a161e] hover:bg-[#961c26] border-[#d4a64a] text-[#fff2dc]'
                        : 'bg-[#6b141a] hover:bg-[#8a1a22] border-[#e05252] text-[#ffe8e8]'
                    }`}
                  >
                    {confirmAction === 'act1' ? 'Xác Nhận Đặt Lại Hồi 1' : 'Xác Nhận Xóa Dữ Liệu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmAction(null)}
                    className="min-h-[42px] px-4 py-2 bg-[#1e1713] hover:bg-[#2c221c] border border-[#5c4734] text-xs font-semibold text-[#d6c6b2] cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5 pointer-events-auto">
          <PWAInstallButton />
        </div>

        {/* Flat borderless inline control hint in bottom safe margin */}
        <p className="text-xs md:text-sm text-[#bfb2a1] tracking-wide hud-text-shadow text-center">
          {isMobileDevice
            ? 'Chế Độ Cảm Ứng Di Động · Cần Trái Di Chuyển & Xuống Bệ · Nút Phải Đánh, Đỡ, Né, Nhảy & Móc Câu · Chạm Thanh Trái Dùng Hồ Lô & Phép'
            : 'A / D Di chuyển · Space (x2) Nhảy Đôi Lộn Nhào · Shift Né · J Chém · U Đánh Mạnh · K Đỡ Đòn · Q Phản Súng · C Bùa Hỏa Ngục · R Hồ Lô · E Tương tác · I Túi Đồ'}
        </p>
      </div>
    </div>
  );
};
