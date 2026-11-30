import React, { useState } from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="pointer-events-auto inline-flex items-center gap-2 min-h-[42px] px-4 py-2 bg-[#1b1510]/94 hover:bg-[#2c2118] active:bg-[#140f0b] border border-[#c9973e] text-[#f5d892] font-display font-bold tracking-[0.08em] text-xs shadow-[0_6px_16px_rgba(0,0,0,0.85)] transition-colors cursor-pointer whitespace-nowrap"
      >
        <svg
          className="w-4 h-4 text-[#f5c259] shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V4"
          />
        </svg>
        <span>Cài Đặt Ứng Dụng</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="pointer-events-auto inline-flex items-center gap-2 min-h-[42px] px-4 py-2 bg-[#1b1510]/94 hover:bg-[#2c2118] active:bg-[#140f0b] border border-[#c9973e] text-[#f5d892] font-display font-bold tracking-[0.08em] text-xs shadow-[0_6px_16px_rgba(0,0,0,0.85)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <svg
            className="w-4 h-4 text-[#f5c259] shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 3v12m0-12l-4 4m4-4l4 4M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6"
            />
          </svg>
          <span>Cài Đặt Trên iOS</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060405]/85 p-4 pointer-events-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Hướng dẫn cài đặt trên iPhone và iPad"
          >
            <div className="w-full max-w-sm bamboo-scroll-bg pixel-frame border-2 border-[#c9973e] p-5 text-left shadow-[0_16px_40px_rgba(0,0,0,0.95)]">
              <h3 className="font-display font-bold text-base tracking-[0.1em] text-[#f5d892]">
                CÀI ĐẶT TRÊN IPHONE / IPAD
              </h3>
              <ol className="mt-3 space-y-2 text-xs sm:text-sm text-[#e8dfd1] leading-relaxed list-decimal list-inside">
                <li>
                  Chạm vào nút <strong>Chia sẻ (Share)</strong> trên thanh công
                  cụ Safari.
                </li>
                <li>
                  Cuộn xuống và chọn <strong>Thêm vào Màn hình chính</strong>.
                </li>
                <li>
                  Mở biểu tượng <strong>Huyết Lệ</strong> để chơi toàn màn hình
                  ngang.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full min-h-[42px] bg-[#7a161e] hover:bg-[#961c26] border border-[#c9973e] text-xs font-display font-bold tracking-wider text-[#f7ebd9] cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-3 left-3 z-50 pointer-events-none flex items-center gap-2 bg-[#1c130b]/94 border border-[#c9973e] px-3 py-1.5 text-[11px] font-medium text-[#f5d892] shadow-[0_6px_18px_rgba(0,0,0,0.85)]"
    >
      <span className="h-2 w-2 rounded-full bg-[#e6a23c] animate-pulse shrink-0" />
      <span>Ngoại tuyến · Đang dùng dữ liệu đã lưu</span>
    </div>
  );
};
