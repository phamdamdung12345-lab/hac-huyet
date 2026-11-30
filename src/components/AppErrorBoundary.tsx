import React from 'react';
import { SAVE_STORAGE_KEY, TUTORIAL_STORAGE_KEY } from '../game/saveSystem';

async function clearServiceWorkerCaches(unregisterWorkers: boolean): Promise<void> {
  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const keys = await window.caches.keys();
      await Promise.all(keys.map((key) => window.caches.delete(key)));
    }
  } catch {
    // Bỏ qua lỗi khi trình duyệt chặn Cache API
  }

  if (unregisterWorkers) {
    try {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
    } catch {
      // Bỏ qua lỗi khi không có quyền quản lý Service Worker
    }
  }
}

interface BootRecoveryPanelProps {
  errorMessage?: string | null;
}

export const BootRecoveryPanel: React.FC<BootRecoveryPanelProps> = ({ errorMessage }) => {
  const [busy, setBusy] = React.useState(false);
  const [showDetails, setShowDetails] = React.useState(false);

  const handleSoftReload = async () => {
    setBusy(true);
    await clearServiceWorkerCaches(false);
    window.location.reload();
  };

  const handleResetAndRecover = async () => {
    setBusy(true);
    try {
      window.localStorage.removeItem(SAVE_STORAGE_KEY);
      window.localStorage.removeItem(TUTORIAL_STORAGE_KEY);
    } catch {
      // Bỏ qua nếu bộ nhớ cục bộ bị khóa trong chế độ ẩn danh
    }
    await clearServiceWorkerCaches(true);
    window.location.reload();
  };

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="recovery-title"
      className="fixed inset-0 z-[100] bg-[#0b090a] text-[#e8dfd1] flex items-center justify-center p-5 overflow-y-auto"
    >
      <div className="w-full max-w-lg bg-[#140e10] border-2 border-[#c9973e] shadow-[0_18px_48px_rgba(0,0,0,0.92)] p-6 sm:p-7 flex flex-col gap-4">
        <div className="flex items-center gap-3 border-b border-[#4c3420] pb-3">
          <div className="w-10 h-10 shrink-0 bg-[#2b0f13] border border-[#c9973e] flex items-center justify-center text-[#f5c762] font-display font-bold text-lg">
            !
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#c7a163] font-semibold">
              Huyết Lệ Nam Thiên
            </p>
            <h1
              id="recovery-title"
              className="font-display font-bold text-lg sm:text-xl text-[#f7ebd9] tracking-wide"
            >
              Khôi Phục Dữ Liệu Khởi Động
            </h1>
          </div>
        </div>

        <p className="text-sm text-[#e0d2be] leading-relaxed">
          Trò chơi gặp sự cố trong quá trình khởi tạo phiên bản mới hoặc đọc bộ nhớ tạm cũ của trình
          duyệt. Hãy thử tải lại bộ nhớ đệm trước; nếu lỗi vẫn lặp lại, bạn có thể đặt lại dữ liệu
          lưu bị hỏng để khởi động sạch.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleSoftReload()}
            className="flex-1 min-h-[44px] px-4 py-2.5 bg-[#7a161e] hover:bg-[#961c26] disabled:opacity-60 border border-[#c9973e] text-[#f7ebd9] font-display font-bold text-xs sm:text-sm tracking-[0.08em] transition-colors cursor-pointer"
          >
            {busy ? 'Đang Khôi Phục...' : 'Tải Lại Trò Chơi'}
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => void handleResetAndRecover()}
            className="flex-1 min-h-[44px] px-4 py-2.5 bg-[#1d1512] hover:bg-[#2a1e19] disabled:opacity-60 border border-[#8c6438] text-[#f0be5b] font-display font-bold text-xs sm:text-sm tracking-[0.06em] transition-colors cursor-pointer"
          >
            Xóa Lưu Hỏng &amp; Khởi Động Lại
          </button>
        </div>

        {errorMessage && (
          <div className="pt-2 border-t border-[#322219]">
            <button
              type="button"
              onClick={() => setShowDetails((prev) => !prev)}
              className="text-xs text-[#c7a163] hover:text-[#f5d892] underline underline-offset-4 cursor-pointer"
            >
              {showDetails ? 'Ẩn chi tiết kỹ thuật' : 'Xem chi tiết kỹ thuật'}
            </button>
            {showDetails && (
              <pre className="mt-2 p-3 bg-[#090607] border border-[#3a281d] text-[11px] font-mono text-[#d8b4a0] whitespace-pre-wrap break-words max-h-36 overflow-auto">
                {errorMessage}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

interface AppErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  AppErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: null };
  }

  static getDerivedStateFromError(error: unknown): AppErrorBoundaryState {
    const message =
      error instanceof Error
        ? `${error.name}: ${error.message}`
        : typeof error === 'string'
          ? error
          : 'Lỗi không xác định khi hiển thị giao diện.';
    return { hasError: true, errorMessage: message };
  }

  componentDidCatch(error: unknown): void {
    // Keep error visible in browser developer tools without crashing recovery UI
    if (typeof console !== 'undefined' && typeof console.error === 'function') {
      console.error('[Huyết Lệ Nam Thiên] Lỗi khởi động giao diện:', error);
    }
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return <BootRecoveryPanel errorMessage={this.state.errorMessage} />;
    }
    return this.props.children;
  }
}
