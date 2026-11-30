import React from 'react';
import { NAM_THIEN_STATUE_POEM } from '../game/constants';
import { HudSnapshot } from '../game/types';

interface GuideModalProps {
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ onClose }) => {
  const rows: [string, string][] = [
    ['A / D hoặc ← / →', 'Di chuyển trái / phải'],
    ['W hoặc Space (x2)', 'Nhảy cao & Nhảy Đôi Lộn Nhào 360° trên không (hồi lại khi chạm đất hoặc Móc Câu)'],
    ['F', 'Móc Câu Âm Hồn (tầm 340px — tự bắt Đèn Hồn cao/phía trước & bật vọt lên trên)'],
    ['Shift hoặc L', 'Lướt / Né Hoàn Hảo (180ms: -35% Nội Lực, +15 Thể Lực; Quá Tải sẽ Lăn Nặng)'],
    ['J hoặc Chuột Trái', 'Chém Huyết Linh Đao (combo 3 nhát · Nhảy Đôi Space x2 + J để PHẢN LÔI CHÍ MẠNG)'],
    ['U hoặc Giữ J', 'Đánh Mạnh (gồng 0.65s, tốn 35 Thể Lực: 250% HP & 200% Nội Lực)'],
    ['K / Chuột Phải', 'Đỡ Đòn / Phản Đòn (200ms Đỡ Hoàn Hảo — bật ngược tên lửa Cung Thủ)'],
    ['Ctrl + Chuột Phải / Q', 'Bắn Súng Hỏa Mai (15 Linh Lực · 15 DMG · Bắn trong 100ms trước đòn địch Phản Súng phá 100% Nội Lực)'],
    ['3 hoặc C', 'Thi Triển Phép Thuật đang chọn (tăng uy lực & mở thêm Ô Phép theo Trí Tuệ INT)'],
    ['4', 'Đổi Phép Thuật giữa các Ô Phép đang trang bị (INT 14→2 · 18→3 · 22→4 Ô)'],
    ['R', 'Uống Rượu Hồ Lô (1.0s, hồi máu & kích hoạt dược liệu ngâm 15–20s)'],
    ['1 / 2', 'Dùng nhanh [1] & Đổi [2] Đan Dược Bỏ Túi (Đan Hoàn, Bột Tro, Huyết Đan, Linh Tức Đan)'],
    ['E', 'Tương tác: Nhặt vật phẩm, trò chuyện NPC, mở Cổng, kéo Cần Gạt, dâng nhang Lư Hương'],
    ['I / Tab / B', 'Mở Cuộn Hành Trang & Trang Bị'],
    ['Esc hoặc P', 'Tạm dừng trò chơi / Đóng bảng hiện tại'],
  ];

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-2.5 sm:p-4 bg-[#080607]/82"
      role="dialog"
      aria-modal="true"
      aria-label="Hướng dẫn điều khiển và chiến đấu"
    >
      <div className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto bronze-scroll mobile-modal-scroll bamboo-scroll-bg pixel-frame p-4 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#59432d] pb-3 mb-4 gap-2">
          <h2 className="font-display font-bold text-lg sm:text-xl tracking-[0.1em] text-[#f2e2c9]">
            BÍ KÍP CHIẾN ĐẤU &amp; PHÍM TẮT
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-3.5 py-2 bg-[#3d171a] hover:bg-[#572024] border border-[#9e733b] text-xs font-semibold text-[#f5e7d0] cursor-pointer shrink-0"
          >
            Đóng [Esc]
          </button>
        </div>

        <div className="divide-y divide-[#3b2c20] text-xs md:text-sm">
          {rows.map(([keys, desc]) => (
            <div key={keys} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="font-mono-num font-bold text-[#f5c762]">{keys}</span>
              <span className="text-[#ded0bc]">{desc}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-[#59432d] text-xs text-[#c7b397] leading-relaxed">
          <strong className="text-[#d28cff]">Mẹo phá thế &amp; xả sát thương:</strong> Đỡ đúng nhịp <strong className="text-[#f5c762]">[K / Chuột Phải]</strong> để đẩy đầy Nội Lực kẻ địch, khiến chúng <strong className="text-[#d28cff]">Loạng Choạng trong 2.8 giây</strong> — thời cơ vàng để tung đòn <strong className="text-[#ff7878]">Đánh Mạnh [U / Giữ J]</strong>! Khi Nội Lực bản thân cao, hãy <strong className="text-[#b8dcff]">Né Hoàn Hảo [Shift]</strong> trong 180ms để giải tỏa 35% Nội Lực và hồi +15 Thể Lực.
        </div>
      </div>
    </div>
  );
};

interface PauseModalProps {
  isMemoryRematch?: boolean;
  memoryBossName?: string | null;
  onResume: () => void;
  onRetryMemoryRematch?: () => void;
  onExitMemoryRematch?: () => void;
  onRestart: () => void;
  onTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  isMemoryRematch = false,
  memoryBossName,
  onResume,
  onRetryMemoryRematch,
  onExitMemoryRematch,
  onRestart,
  onTitle,
}) => (
  <div
    className="fixed inset-0 z-30 flex items-center justify-center p-3 sm:p-4 bg-[#080607]/80"
    role="dialog"
    aria-modal="true"
    aria-label="Tạm dừng"
  >
    <div className="w-full max-w-sm max-h-[92dvh] overflow-y-auto mobile-modal-scroll bamboo-scroll-bg pixel-frame p-5 sm:p-6 text-center">
      <h2 className="font-display font-bold text-2xl tracking-[0.14em] text-[#f2e2c9] mb-1">
        TẠM DỪNG
      </h2>
      <p className="text-xs text-[#b5a289] mb-5 sm:mb-6">
        {isMemoryRematch
          ? `Ký Ức Chiến · ${memoryBossName ?? 'Tái Đấu Trùm'}`
          : 'Huyết Lệ Nam Thiên'}
      </p>
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onResume}
          className="w-full min-h-[44px] py-2.5 bg-[#7a161e] hover:bg-[#961c26] border border-[#c9973e] text-sm font-display font-bold tracking-wider text-[#fff2dc] cursor-pointer"
        >
          Tiếp Tục Chiến Đấu
        </button>
        {isMemoryRematch ? (
          <>
            {onRetryMemoryRematch && (
              <button
                type="button"
                onClick={onRetryMemoryRematch}
                className="w-full min-h-[44px] py-2.5 bg-[#261a12] hover:bg-[#382519] border border-[#a87e44] text-sm font-semibold text-[#f5dfb3] cursor-pointer"
              >
                Tái Chiến Ngay
              </button>
            )}
            {onExitMemoryRematch && (
              <button
                type="button"
                onClick={onExitMemoryRematch}
                className="w-full min-h-[44px] py-2.5 bg-[#1a1310] hover:bg-[#291e18] border border-[#6e5236] text-xs font-display font-bold tracking-wider text-[#e8d9c3] cursor-pointer"
              >
                Thoát Ký Ức (Trở Về Lư Hương)
              </button>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onRestart}
              className="w-full min-h-[44px] py-2.5 bg-[#211a14] hover:bg-[#30251c] border border-[#6e5236] text-sm font-semibold text-[#e8d9c3] cursor-pointer"
            >
              Chơi Lại Từ Đầu
            </button>
            <button
              type="button"
              onClick={onTitle}
              className="w-full min-h-[44px] py-2.5 bg-[#17120e] hover:bg-[#241c16] border border-[#4a392c] text-xs font-semibold text-[#bda88d] cursor-pointer"
            >
              Về Màn Hình Chính
            </button>
          </>
        )}
      </div>
    </div>
  </div>
);

interface MemoryOutcomeModalProps {
  kind: 'memory_victory' | 'memory_defeat';
  bossName: string;
  onRetry: () => void;
  onReturnToShrine: () => void;
}

export const MemoryOutcomeModal: React.FC<MemoryOutcomeModalProps> = ({
  kind,
  bossName,
  onRetry,
  onReturnToShrine,
}) => {
  const isVictory = kind === 'memory_victory';
  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#070406]/86"
      role="dialog"
      aria-modal="true"
      data-testid={isVictory ? 'memory-victory-modal' : 'memory-defeat-modal'}
      aria-label={isVictory ? 'Chiến Thắng Ký Ức' : 'Ký Ức Tan Vỡ'}
    >
      <div className="w-full max-w-md max-h-[92dvh] overflow-y-auto mobile-modal-scroll bamboo-scroll-bg pixel-frame p-6 sm:p-7 text-center border-2 border-[#a87e44]">
        <div className="text-[11px] font-display font-bold tracking-[0.26em] uppercase text-[#c7a879] mb-2">
          KÝ ỨC CHIẾN · TÁI ĐẤU TRÙM
        </div>
        <h2
          className={`font-display font-extrabold text-2xl sm:text-3xl tracking-[0.14em] mb-2 ${
            isVictory ? 'text-[#f5c762]' : 'text-[#e03540]'
          }`}
          style={{ textShadow: '0 3px 0 #120608' }}
        >
          {isVictory ? 'CHIẾN THẮNG KÝ ỨC' : 'KÝ ỨC TAN VỠ'}
        </h2>
        <div className="font-display font-bold text-sm tracking-[0.08em] text-[#f5e7d0] mb-3">
          {bossName}
        </div>
        <p className="text-xs text-[#c7b397] mb-6 leading-relaxed">
          {isVictory
            ? 'Tâm ma trong hồi ức đã bị khuất phục hoàn toàn. Mọi Hồn Phách, vật phẩm và tiến độ hành trình chính vẫn nguyên vẹn bên Lư Hương.'
            : 'Ảo ảnh ký ức tạm thời khép lại. Bạn không mất Hồn Phách và mọi trang bị, đan dược vẫn được giữ nguyên vẹn.'}
        </p>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onRetry}
            className="w-full min-h-[44px] py-2.5 bg-[#7a161e] hover:bg-[#961c26] border border-[#e0b865] text-sm font-display font-bold tracking-wider text-[#fff2dc] cursor-pointer"
          >
            Tái Chiến
          </button>
          <button
            type="button"
            onClick={onReturnToShrine}
            className="w-full min-h-[44px] py-2.5 bg-[#1c1510] hover:bg-[#2b2018] border border-[#7c5b34] text-sm font-display font-semibold tracking-wider text-[#f0dec2] cursor-pointer"
          >
            Trở Về Lư Hương
          </button>
        </div>
      </div>
    </div>
  );
};

interface OutcomeModalProps {
  kind: 'gameover' | 'victory';
  hud: HudSnapshot;
  onPrimary: () => void;
  onSecondary: () => void;
  onResetAct1?: () => void;
}

export const OutcomeModal: React.FC<OutcomeModalProps> = ({
  kind,
  hud,
  onPrimary,
  onSecondary,
  onResetAct1,
}) => {
  const isVictory = kind === 'victory';
  const mins = Math.floor(hud.stats.elapsedSec / 60);
  const secs = hud.stats.elapsedSec % 60;
  const timeText = `${mins}:${secs.toString().padStart(2, '0')}`;

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-[#080405]/86"
      role="dialog"
      aria-modal="true"
      aria-label={
        isVictory
          ? 'HỒI 1 HOÀN TẤT — Cánh Cổng Dẫn Lên Đỉnh Tản Viên (Hồi 2 Đang Phát Triển)'
          : 'Hồn phách tan biến'
      }
    >
      <div className="w-full max-w-md max-h-[92dvh] overflow-y-auto mobile-modal-scroll bamboo-scroll-bg pixel-frame p-5 sm:p-7 text-center">
        <h2
          className={`font-display font-extrabold text-2xl md:text-3xl tracking-[0.12em] mb-2 ${
            isVictory ? 'text-[#f5c762]' : 'text-[#d92632]'
          }`}
          style={{ textShadow: '0 3px 0 #120608' }}
        >
          {isVictory ? 'HỒI 1 HOÀN TẤT' : 'HỒN PHÁCH TAN BIẾN'}
        </h2>
        {isVictory && (
          <div className="font-display font-bold text-xs md:text-sm tracking-[0.12em] text-[#ffe4a0] mb-3 leading-snug">
            Cánh Cổng Dẫn Lên Đỉnh Tản Viên (Hồi 2 Đang Phát Triển)
          </div>
        )}
        <p className="text-xs text-[#c7b397] mb-6 leading-relaxed">
          {isVictory
            ? 'Song Trùm Ngưu Đầu & Mã Diện (Hắc Hóa) đã gục ngã trước cổng ngọc vàng Nam Thiên Môn. Dấu ấn thiên giới đã khai mở — lối lên Đỉnh Tản Viên đang chờ đón ở Hồi 2.'
            : 'Chấp niệm chưa dứt, Huyết Linh Đao vẫn gọi tên người cầm đao trở lại từ tro tàn.'}
        </p>

        {/* 3 Tabular Stat Tiles */}
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          <div className="p-2.5 bg-[#17120e] border border-[#54402d]">
            <div className="text-[10px] text-[#a8957e] uppercase tracking-wider">Tiến độ</div>
            <div className="font-mono-num font-bold text-base text-[#f2e2c9] mt-0.5">
              {hud.stats.distancePercent}%
            </div>
          </div>
          <div className="p-2.5 bg-[#17120e] border border-[#54402d]">
            <div className="text-[10px] text-[#a8957e] uppercase tracking-wider">Đỡ Hoàn Hảo</div>
            <div className="font-mono-num font-bold text-base text-[#f5c762] mt-0.5">
              {hud.stats.perfectDeflects}
            </div>
          </div>
          <div className="p-2.5 bg-[#17120e] border border-[#54402d]">
            <div className="text-[10px] text-[#a8957e] uppercase tracking-wider">Thời gian</div>
            <div className="font-mono-num font-bold text-base text-[#f2e2c9] mt-0.5">
              {timeText}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            data-start="true"
            onClick={isVictory && onResetAct1 ? onResetAct1 : onPrimary}
            className="w-full py-3 bg-[#7a161e] hover:bg-[#961c26] border border-[#c9973e] text-sm font-display font-bold tracking-wider text-[#fff2dc] cursor-pointer"
          >
            {isVictory ? 'Đặt Lại Hồi 1 (Giữ Cấp & Trang Bị)' : 'Hồi Sinh [Respawn]'}
          </button>
          <button
            type="button"
            onClick={onSecondary}
            className="w-full py-2.5 bg-[#1c1510] hover:bg-[#292019] border border-[#5c4632] text-xs font-semibold text-[#d6c6b2] cursor-pointer"
          >
            {isVictory ? 'Ở Lại Khám Phá Nam Thiên Môn' : 'Chơi Lại Từ Đầu'}
          </button>
        </div>
      </div>
    </div>
  );
};

interface DeathBannerOverlayProps {
  alpha: number;
  droppedSoulsAmount: number;
}

export const DeathBannerOverlay: React.FC<DeathBannerOverlayProps> = ({
  alpha,
  droppedSoulsAmount,
}) => {
  const clamped = Math.max(0, Math.min(1, alpha));
  return (
    <div
      data-testid="death-banner"
      aria-live="assertive"
      className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center"
      style={{
        background: `radial-gradient(ellipse at center, rgba(14, 4, 6, ${0.42 * clamped}) 0%, rgba(5, 2, 3, ${0.88 * clamped}) 100%)`,
      }}
    >
      <div
        className="w-full py-10 px-6 flex flex-col items-center justify-center text-center border-y border-[#7d151d]/75"
        style={{
          opacity: clamped,
          background:
            'linear-gradient(180deg, rgba(8, 3, 4, 0) 0%, rgba(16, 4, 6, 0.92) 22%, rgba(18, 4, 7, 0.95) 50%, rgba(16, 4, 6, 0.92) 78%, rgba(8, 3, 4, 0) 100%)',
          transform: `scale(${0.96 + clamped * 0.04})`,
        }}
      >
        <div className="w-64 sm:w-96 h-[1px] bg-gradient-to-r from-transparent via-[#c92834] to-transparent mb-4" />
        <h2
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-[0.22em] text-[#cf2330] uppercase select-none"
          style={{
            textShadow: '0 0 28px rgba(190, 20, 32, 0.65), 0 4px 0 #1a0406',
          }}
        >
          BẠN ĐÃ CHẾT
        </h2>
        <div className="mt-1.5 text-xs sm:text-sm font-display tracking-[0.28em] text-[#e8a8a8]/90 uppercase">
          NGÃ XUỐNG DƯỚI VONG XUYÊN
        </div>
        <div className="w-64 sm:w-96 h-[1px] bg-gradient-to-r from-transparent via-[#c92834] to-transparent mt-4" />
        <p className="mt-4 text-xs sm:text-sm tracking-[0.16em] text-[#d6bdb3] uppercase">
          {droppedSoulsAmount > 0
            ? `Đã rơi ${droppedSoulsAmount} Hồn Phách · Đang tái sinh tại Lư Hương gần nhất...`
            : 'Đang tái sinh tại Lư Hương gần nhất...'}
        </p>
      </div>
    </div>
  );
};

interface PoetryStatueModalProps {
  onClose: () => void;
}

export const PoetryStatueModal: React.FC<PoetryStatueModalProps> = ({ onClose }) => (
  <div
    className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#05060a]/84"
    role="dialog"
    aria-modal="true"
    aria-label="Bia Tượng Đá Cổ"
    data-testid="poetry-statue-modal"
  >
    <div className="w-full max-w-xl flex flex-col">
      {/* Top Stone-Carved Scroll Roller */}
      <div className="bamboo-roller h-3.5 w-[103%] -ml-[1.5%] border border-[#1d222e] flex items-center justify-between px-3">
        <span className="w-2.5 h-4 bg-[#89a9cc] border border-[#1a2230]" aria-hidden="true" />
        <span className="w-2.5 h-4 bg-[#89a9cc] border border-[#1a2230]" aria-hidden="true" />
      </div>

      <div className="bamboo-scroll-bg pixel-frame px-5 py-5 sm:px-7 sm:py-7 max-h-[84dvh] overflow-y-auto mobile-modal-scroll bg-[#0d1017]/96 border border-[#5a7391] text-center shadow-[0_14px_42px_rgba(0,0,0,0.92)]">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-10 bg-[#5d7a9e]" aria-hidden="true" />
          <span className="text-[10px] font-display font-bold tracking-[0.28em] text-[#9ec4eb] uppercase">
            VĂN BIA CỔ TRƯỚC NAM THIÊN MÔN
          </span>
          <span className="h-[1px] w-10 bg-[#5d7a9e]" aria-hidden="true" />
        </div>

        <h2 className="font-display font-extrabold text-xl md:text-2xl tracking-[0.16em] text-[#e8eef7] mb-5">
          BIA TƯỢNG ĐÁ CỔ
        </h2>

        {/* Strictly the 4 Hán Việt lines only — zero translation or mechanic hints */}
        <div className="py-5 px-4 bg-[#090c12]/90 border-y border-[#3d526b] flex flex-col gap-3">
          {NAM_THIEN_STATUE_POEM.map((line) => (
            <p
              key={line}
              className="font-display text-sm sm:text-base md:text-lg tracking-[0.06em] text-[#d9e8fa] leading-relaxed italic"
              style={{ textShadow: '0 0 12px rgba(120, 178, 240, 0.25)' }}
            >
              “{line}”
            </p>
          ))}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-[#161f2c] hover:bg-[#1f2d40] border border-[#6e8db3] text-xs font-display font-bold tracking-[0.14em] text-[#dbe9f9] cursor-pointer transition-colors"
          >
            Rời Khỏi Văn Bia [Esc]
          </button>
        </div>
      </div>

      {/* Bottom Stone-Carved Scroll Roller */}
      <div className="bamboo-roller h-3.5 w-[103%] -ml-[1.5%] border border-[#1d222e] flex items-center justify-between px-3">
        <span className="w-2.5 h-4 bg-[#89a9cc] border border-[#1a2230]" aria-hidden="true" />
        <span className="w-2.5 h-4 bg-[#89a9cc] border border-[#1a2230]" aria-hidden="true" />
      </div>
    </div>
  </div>
);

