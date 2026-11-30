import React, { useEffect, useRef } from 'react';
import { TutorialId } from '../game/types';

interface TutorialCardModalProps {
  tutorialId: TutorialId;
  onDismiss: () => void;
}

interface TutorialMeta {
  eyebrow: string;
  title: string;
  subtitle: string;
  controls: { key: string; desc: string }[];
  tip: string;
}

const TUTORIAL_CONTENT: Record<TutorialId, TutorialMeta> = {
  movement: {
    eyebrow: 'BÍ KÍP THÂN PHÁP',
    title: 'Di Chuyển & Nhảy Đôi',
    subtitle: 'Vượt qua vực sâu và bậc đá vỡ nơi Vong Xuyên',
    controls: [
      { key: 'A / D', desc: 'Di chuyển trái và phải' },
      { key: 'Space (x2)', desc: 'Nhảy cao và Nhảy Đôi Lộn Nhào giữa không trung' },
      { key: 'Shift / L', desc: 'Lướt nhanh né tránh đòn hiểm' },
    ],
    tip: 'Nhảy Đôi tự động hồi lại mỗi khi chạm nền đá hoặc đu dây qua Đèn Hồn.',
  },
  combat: {
    eyebrow: 'BÍ KÍP CHIẾN ĐẤU',
    title: 'Kiếm Pháp, Đỡ Đòn & Phá Thế',
    subtitle: 'Giữ nhịp kiếm vững vàng khi đối mặt oan hồn đầu tiên nơi Vong Xuyên',
    controls: [
      { key: 'J', desc: 'Chém Thường' },
      { key: 'U', desc: 'Đánh Mạnh Phá Thế' },
      { key: 'K / Chuột Phải', desc: 'Đỡ Đòn Đúng Nhịp' },
      { key: 'Shift', desc: 'Né Hoàn Hảo' },
      { key: 'R', desc: 'Uống Rượu Hồ Lô' },
    ],
    tip: 'Đỡ đúng nhịp [K / Chuột Phải] khiến kẻ địch Loạng Choạng; tung [U] để phá vỡ phòng thủ và chém phản kích.',
  },
  grapple: {
    eyebrow: 'BÍ KÍP MÓC CÂU',
    title: 'Móc Câu Âm Hồn',
    subtitle: 'Bám vào ánh lửa Đèn Hồn để băng qua vực thẳm',
    controls: [
      { key: 'F', desc: 'Phóng xích móc vào Đèn Hồn phát sáng trong tầm nhìn' },
      { key: 'Space', desc: 'Kết hợp Nhảy Đôi sau khi bật vọt lên cao' },
    ],
    tip: 'Đèn Hồn Ma sẽ tan biến thoáng chốc sau khi bám — hãy tính nhịp vung thật gọn.',
  },
  flintlock: {
    eyebrow: 'BÍ KÍP HỎA KHÍ',
    title: 'Hỏa Mai Phản Đòn',
    subtitle: 'Khẩu Súng Hỏa Mai của vị Kỵ Sĩ Vô Danh đã thuộc về ngươi',
    controls: [
      { key: 'Ctrl + Chuột Phải / Q', desc: 'Bắn Súng Hỏa Mai tiêu hao Linh Lực' },
      { key: 'Phản Súng', desc: 'Bắn đúng khoảnh khắc địch vung đòn để phá tan thế thủ' },
    ],
    tip: 'Khi kẻ địch khựng lại và Loạng Choạng, hãy lập tức áp sát tung Đánh Mạnh.',
  },
  spell: {
    eyebrow: 'BÍ KÍP ĐẠO THUẬT',
    title: 'Đạo Thuật & Ô Ký Ức Phép Thuật',
    subtitle: 'Ngọn lửa địa ngục ẩn trong lá Bùa Hỏa Ngục đã khai ấn',
    controls: [
      { key: '3 / C', desc: 'Thi triển phép thuật đang chọn' },
      { key: '4', desc: 'Đổi nhanh phép thuật giữa các Ô Phép đang gắn' },
      { key: 'Trí Tuệ (INT)', desc: 'Tăng Linh Lực, uy lực phép & mở thêm Ô Phép (14→2 · 18→3 · 22→4)' },
    ],
    tip: 'Gắn nhiều phép trong Hành Trang [I] hoặc Lư Hương [E], rồi nhấn [4] để chuyển đổi tức thì giữa chiến trận.',
  },
};

function drawTutorialScene(
  ctx: CanvasRenderingContext2D,
  tutorialId: TutorialId,
  t: number,
) {
  const W = 160;
  const H = 96;
  ctx.imageSmoothingEnabled = false;

  // Deep dark-ink backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0e0b10');
  bg.addColorStop(0.65, '#191216');
  bg.addColorStop(1, '#241614');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle falling ash specks
  ctx.fillStyle = '#52444a';
  for (let i = 0; i < 12; i++) {
    const ax = ((i * 29 + t * 8) % (W + 8)) - 4;
    const ay = ((i * 19 + t * (9 + (i % 3) * 4)) % (H + 8)) - 4;
    ctx.fillRect(Math.floor(ax), Math.floor(ay), 1, 1);
  }

  if (tutorialId === 'movement') {
    // Left & right abyssal stone ledges
    ctx.fillStyle = '#2d262b';
    ctx.fillRect(0, 68, 44, 28);
    ctx.fillRect(114, 58, 46, 38);
    ctx.fillStyle = '#4e444a';
    ctx.fillRect(0, 68, 44, 3);
    ctx.fillRect(114, 58, 46, 3);

    // Chasm crimson mist
    ctx.fillStyle = 'rgba(130, 32, 42, 0.35)';
    ctx.fillRect(44, 80, 70, 16);

    // Animated double-jump arc
    const phase = (t * 0.72) % 1;
    const px = 28 + phase * 102;
    let py: number;
    let spin = 0;
    if (phase < 0.45) {
      const u = phase / 0.45;
      py = 56 - Math.sin(u * Math.PI) * 24;
    } else {
      const u = (phase - 0.45) / 0.55;
      py = 54 - Math.sin(u * Math.PI) * 32 - u * 8;
      spin = u * Math.PI * 2;
    }

    // Wind ring at double-jump apex trigger
    if (phase >= 0.42 && phase <= 0.78) {
      const rProg = (phase - 0.42) / 0.36;
      const rx = Math.round(6 + rProg * 16);
      ctx.strokeStyle = `rgba(245, 212, 128, ${1 - rProg})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(74, 62, rx, 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Warrior silhouette (somersaulting on second jump)
    ctx.save();
    ctx.translate(Math.round(px), Math.round(py));
    ctx.rotate(spin);
    ctx.fillStyle = '#1b1a22';
    ctx.fillRect(-4, -8, 8, 12);
    ctx.fillStyle = '#a81e2a';
    ctx.fillRect(-7, -6, 6, 8);
    ctx.fillStyle = '#e5cfa6';
    ctx.fillRect(-2, -12, 5, 4);
    ctx.fillStyle = '#d93842';
    ctx.fillRect(3, -10, 12, 2);
    ctx.restore();
  } else if (tutorialId === 'combat') {
    // Stone floor
    ctx.fillStyle = '#292226';
    ctx.fillRect(0, 72, W, 24);
    ctx.fillStyle = '#4f4347';
    ctx.fillRect(0, 72, W, 2);

    // 2-beat cycle: [0..0.52] Sword Parry clash -> [0.52..1.0] Crimson Counter-Slash
    const cycle = (t * 0.78) % 1;
    const isCounter = cycle >= 0.52;
    const counterProg = isCounter ? (cycle - 0.52) / 0.48 : 0;
    const lunge = isCounter ? Math.round(Math.sin(counterProg * Math.PI) * 14) : 0;
    const recoil = isCounter ? Math.round(Math.min(1, counterProg * 2.2) * 10) : 0;

    // Warrior on left with Huyết Linh Đao
    const wx = 38 + lunge;
    ctx.fillStyle = '#232028';
    ctx.fillRect(wx, 48, 10, 24);
    ctx.fillStyle = '#a81e2a';
    ctx.fillRect(wx - 5, 50, 7, 14);
    ctx.fillStyle = '#e8d4b0';
    ctx.fillRect(wx + 2, 42, 6, 6);

    // Demon opponent on right
    const ex = 104 + recoil;
    ctx.fillStyle = '#2e1d26';
    ctx.fillRect(ex, 42, 13, 30);
    ctx.fillStyle = '#6e2330';
    ctx.fillRect(ex - 2, 34, 15, 9);
    ctx.fillStyle = '#ffd27d';
    ctx.fillRect(ex + 1, 37, 2, 2);

    if (!isCounter) {
      // Phase 1: Crisp Parry Clash ([K])
      ctx.strokeStyle = '#ff444f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wx + 9, 56);
      ctx.lineTo(78, 42);
      ctx.stroke();

      ctx.strokeStyle = '#a6b0ba';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ex + 2, 56);
      ctx.lineTo(80, 42);
      ctx.stroke();

      const clash = Math.sin((cycle / 0.52) * Math.PI);
      const cx = 79;
      const cy = 42;
      const r = 6 + clash * 12;
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + t * 2.5;
        ctx.strokeStyle = i % 2 === 0 ? '#ffe680' : '#ff4d4d';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        ctx.stroke();
      }
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(cx - 2, cy - 2, 4, 4);
    } else {
      // Phase 2: Sweeping Crimson Counter-Slash ([J] / [U])
      ctx.strokeStyle = '#ff3848';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(wx + 9, 55);
      ctx.lineTo(wx + 42, 48);
      ctx.stroke();

      // Glowing crimson crescent slash arc across staggered demon
      ctx.strokeStyle = `rgba(255, 76, 88, ${(1 - counterProg * 0.75).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(wx + 24, 52, 24, -Math.PI * 0.42, Math.PI * 0.25);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 232, 148, ${(1 - counterProg * 0.85).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(wx + 26, 52, 21, -Math.PI * 0.38, Math.PI * 0.2);
      ctx.stroke();

      // Stagger stars over recoiling enemy
      ctx.fillStyle = '#d699ff';
      ctx.fillRect(ex + 1, 27, 3, 2);
      ctx.fillRect(ex + 8, 25, 3, 2);
    }
  } else if (tutorialId === 'grapple') {
    // High red Đèn Hồn lantern
    const lx = 112;
    const ly = 24;
    const sway = Math.sin(t * 2.4) * 3;
    ctx.fillStyle = '#47362e';
    ctx.fillRect(lx + sway - 1, 0, 2, ly - 5);
    // Glow halo
    const glow = ctx.createRadialGradient(lx + sway, ly, 2, lx + sway, ly, 20);
    glow.addColorStop(0, 'rgba(255, 96, 58, 0.7)');
    glow.addColorStop(1, 'rgba(255, 96, 58, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx + sway - 20, ly - 20, 40, 40);
    ctx.fillStyle = '#d9322c';
    ctx.fillRect(lx + sway - 4, ly - 5, 8, 10);
    ctx.fillStyle = '#ffe58f';
    ctx.fillRect(lx + sway - 2, ly - 3, 4, 6);

    // Lower stone cliff
    ctx.fillStyle = '#2b2428';
    ctx.fillRect(0, 74, 52, 22);
    ctx.fillStyle = '#52464c';
    ctx.fillRect(0, 74, 52, 2);

    // Warrior swinging up along chain
    const pProg = (t * 0.65) % 1;
    const wx = 34 + pProg * 68;
    const wy = 66 - Math.sin(pProg * Math.PI * 0.85) * 34;

    // Spectral crimson-gold grapple chain
    ctx.strokeStyle = '#f5c762';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    ctx.moveTo(wx + 3, wy - 4);
    ctx.lineTo(lx + sway, ly + 4);
    ctx.stroke();
    ctx.setLineDash([]);

    // Warrior silhouette
    ctx.fillStyle = '#1f1c24';
    ctx.fillRect(Math.round(wx) - 4, Math.round(wy) - 8, 8, 14);
    ctx.fillStyle = '#b8202c';
    ctx.fillRect(Math.round(wx) - 7, Math.round(wy) - 6, 5, 9);
    ctx.fillStyle = '#e8d4b0';
    ctx.fillRect(Math.round(wx) - 2, Math.round(wy) - 12, 5, 4);
  } else if (tutorialId === 'flintlock') {
    // Stone floor
    ctx.fillStyle = '#292226';
    ctx.fillRect(0, 74, W, 22);
    ctx.fillStyle = '#4f4347';
    ctx.fillRect(0, 74, W, 2);

    // Warrior aiming flintlock
    ctx.fillStyle = '#221f28';
    ctx.fillRect(26, 50, 9, 24);
    ctx.fillStyle = '#a81e2a';
    ctx.fillRect(21, 52, 6, 13);
    ctx.fillStyle = '#e8d4b0';
    ctx.fillRect(28, 44, 5, 5);
    ctx.fillStyle = '#9e7d47';
    ctx.fillRect(35, 54, 12, 3);

    const shotCycle = (t * 1.1) % 1;
    // Muzzle flash
    if (shotCycle < 0.25) {
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(47, 51, 8, 9);
      ctx.fillStyle = '#ff8a30';
      ctx.fillRect(54, 53, 6, 5);
    }

    // Bullet tracer & impact shockwave on horned demon
    const bx = 50 + shotCycle * 66;
    if (bx < 110) {
      ctx.fillStyle = '#ffe58f';
      ctx.fillRect(Math.round(bx), 54, 8, 2);
    }

    const recoil = shotCycle > 0.72 ? 5 : 0;
    ctx.fillStyle = '#331d28';
    ctx.fillRect(112 + recoil, 42, 14, 32);
    ctx.fillStyle = '#802330';
    ctx.fillRect(110 + recoil, 34, 16, 9);
    // Horns
    ctx.fillStyle = '#d9cbb8';
    ctx.fillRect(111 + recoil, 29, 2, 5);
    ctx.fillRect(123 + recoil, 29, 2, 5);

    if (shotCycle > 0.68) {
      const sProg = (shotCycle - 0.68) / 0.32;
      ctx.strokeStyle = `rgba(255, 210, 125, ${1 - sProg})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(114, 54, 4 + sProg * 16, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // 'spell' — Bùa Hỏa Ngục flying talisman trailing hellfire
    ctx.fillStyle = '#261816';
    ctx.fillRect(0, 76, W, 20);
    ctx.fillStyle = '#5c3124';
    ctx.fillRect(0, 76, W, 2);

    // Caster warrior on left
    ctx.fillStyle = '#221e26';
    ctx.fillRect(20, 52, 9, 24);
    ctx.fillStyle = '#a81e2a';
    ctx.fillRect(16, 54, 6, 13);
    ctx.fillStyle = '#e8d4b0';
    ctx.fillRect(22, 46, 5, 5);

    const fly = (t * 0.85) % 1;
    const tx = 40 + fly * 96;
    const ty = 52 + Math.sin(t * 10) * 3;

    // Hellfire trail
    for (let i = 1; i <= 7; i++) {
      const ex = tx - i * 8;
      const ey = ty + Math.sin(t * 12 + i) * 3;
      ctx.fillStyle = i % 2 === 0 ? '#ff6a24' : '#ffd257';
      ctx.fillRect(Math.round(ex), Math.round(ey), 4, 3);
    }

    // Glowing aura + Crimson paper talisman
    const aura = ctx.createRadialGradient(tx + 5, ty + 2, 2, tx + 5, ty + 2, 16);
    aura.addColorStop(0, 'rgba(255, 110, 40, 0.75)');
    aura.addColorStop(1, 'rgba(255, 110, 40, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(tx - 11, ty - 14, 32, 32);

    ctx.fillStyle = '#e8c468';
    ctx.fillRect(Math.round(tx), Math.round(ty) - 4, 11, 13);
    ctx.fillStyle = '#c41e24';
    ctx.fillRect(Math.round(tx) + 3, Math.round(ty) - 2, 5, 2);
    ctx.fillRect(Math.round(tx) + 4, Math.round(ty) + 1, 3, 5);
  }
}

export const TutorialCardModal: React.FC<TutorialCardModalProps> = ({
  tutorialId,
  onDismiss,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const meta = TUTORIAL_CONTENT[tutorialId];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      drawTutorialScene(ctx, tutorialId, (now - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [tutorialId]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-4 bg-[#070506]/80"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      data-testid="tutorial-card-modal"
    >
      <div className="w-full max-w-md max-h-[94dvh] flex flex-col">
        {/* Top Bronze-Wood Scroll Roller */}
        <div className="bamboo-roller h-3.5 w-[103%] -ml-[1.5%] border border-[#24160b] flex items-center justify-between px-3 shrink-0">
          <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
          <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
        </div>

        <div className="bamboo-scroll-bg pixel-frame px-4 py-4 sm:px-5 sm:py-5 max-h-[86dvh] overflow-y-auto bronze-scroll mobile-modal-scroll bg-[#120d0b]/96 border border-[#8f6a38]">
          <div className="text-center border-b border-[#59432d] pb-2.5 sm:pb-3 mb-3">
            <div className="text-[10px] font-display font-bold tracking-[0.24em] text-[#c7a163] uppercase">
              {meta.eyebrow}
            </div>
            <h2 className="font-display font-extrabold text-lg sm:text-xl tracking-[0.1em] text-[#f7e3bd] mt-0.5">
              {meta.title}
            </h2>
            <p className="text-xs text-[#baa588] mt-0.5">{meta.subtitle}</p>
          </div>

          {/* Animated Pixel-Art Illustration Frame */}
          <div className="mb-3.5 p-1 bg-[#0b080a] border-2 border-[#7d5c35] shadow-[inset_0_0_20px_rgba(0,0,0,0.85)]">
            <canvas
              ref={canvasRef}
              width={160}
              height={96}
              className="w-full h-32 sm:h-40 object-contain block"
              style={{ imageRendering: 'pixelated' }}
              aria-hidden="true"
            />
          </div>

          {/* Concise Control List */}
          <div className="flex flex-col gap-1.5 sm:gap-2 mb-3">
            {meta.controls.map((row) => (
              <div
                key={row.key}
                className="flex items-center justify-between gap-3 px-3 py-1.5 bg-[#19120f] border border-[#4a3727] text-xs"
              >
                <span className="font-mono-num font-bold text-[#ffd27d] whitespace-nowrap">
                  [{row.key}]
                </span>
                <span className="text-[#e8d9c3] text-right">{row.desc}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#c2ae92] italic text-center leading-relaxed mb-3.5">
            {meta.tip}
          </p>

          <button
            type="button"
            onClick={onDismiss}
            className="w-full min-h-[44px] py-2.5 bg-[#7a161e] hover:bg-[#961c26] border border-[#d4a64a] text-sm font-display font-bold tracking-[0.12em] text-[#fff2dc] cursor-pointer transition-colors"
          >
            [ESC] ĐÃ HIỂU
          </button>
        </div>

        {/* Bottom Bronze-Wood Scroll Roller */}
        <div className="bamboo-roller h-3.5 w-[103%] -ml-[1.5%] border border-[#24160b] flex items-center justify-between px-3">
          <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
          <span className="w-2.5 h-4 bg-[#d4a446] border border-[#24160b]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
