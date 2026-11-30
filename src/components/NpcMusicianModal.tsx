import React, { useEffect, useState } from 'react';
import {
  getDynamicMusicianDialogues,
  getDynamicMusicianGreeting,
  JUKEBOX_TRACKS,
  MUSICIAN_SHOP_ITEMS,
  MusicianShopItem,
  RING_DEFINITIONS,
  SPELL_DEFINITIONS,
} from '../game/constants';
import { InventoryState, RingId, SpellId, WorldState } from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

type MusicianTab = 'jukebox' | 'shop' | 'dialogue';

interface NpcMusicianModalProps {
  inventory: InventoryState;
  jukeboxTrack: string | null;
  worldState?: WorldState;
  onBuyGood: (itemId: MusicianShopItem['id']) => boolean;
  onSelectTrack: (trackId: string | null) => void;
  onClose: () => void;
}

export const NpcMusicianModal: React.FC<NpcMusicianModalProps> = ({
  inventory,
  jukeboxTrack,
  worldState,
  onBuyGood,
  onSelectTrack,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<MusicianTab>('jukebox');
  const [selectedDialogueIndex, setSelectedDialogueIndex] = useState<number>(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onClose]);

  const currentTrackEntry = jukeboxTrack
    ? JUKEBOX_TRACKS.find((t) => t.trackId === jukeboxTrack) ?? null
    : null;
  const dialogueEntries = getDynamicMusicianDialogues(worldState);
  const safeDialogueIndex = selectedDialogueIndex % Math.max(1, dialogueEntries.length);
  const activeDialogue = dialogueEntries[safeDialogueIndex] ?? dialogueEntries[0];
  const dynamicGreeting = getDynamicMusicianGreeting(worldState);

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#050b0d]/88"
      role="dialog"
      aria-modal="true"
      aria-label="Nhạc Sư Mạc Thanh Âm — Cổ Nhạc & Bí Thuật Thạch Cầm"
      data-testid="musician-modal"
    >
      <div className="w-full max-w-4xl max-h-[96dvh] flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-3 sm:h-4 w-[102%] -ml-[1%] border border-[#142624] relative flex items-center justify-between px-3 shrink-0">
          <span className="w-3 h-4 sm:h-5 bg-[#46b8a8] border border-[#122624]" aria-hidden="true" />
          <span className="w-3 h-4 sm:h-5 bg-[#46b8a8] border border-[#122624]" aria-hidden="true" />
        </div>

        {/* Main Jade-Bamboo Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-3.5 py-3 sm:px-5 sm:py-4 md:px-7 md:py-5 max-h-[86dvh] overflow-y-auto bronze-scroll mobile-modal-scroll">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-[#34615b] pb-2.5 sm:pb-3 mb-3 sm:mb-4">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#6ef0db]">
                THẠCH CẦM SƯ · ĐÀN ĐÁ CỔ TẠI ĐỀN TẢN VIÊN
              </div>
              <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-[0.1em] text-[#ebf7f4] mt-0.5">
                NHẠC SƯ MẠC THANH ÂM
              </h2>
              <p className="text-xs text-[#9ec4be] mt-0.5 italic">
                &ldquo;{dynamicGreeting}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 bg-[#162c2b] hover:bg-[#224240] border border-[#5ec2b3] text-xs font-semibold text-[#e8f8f5] cursor-pointer whitespace-nowrap shrink-0"
            >
              Cáo Biệt [Esc]
            </button>
          </div>

          {/* Soul Balance + Tab Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-2.5 bg-[#0c1718] border border-[#34615b]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('jukebox')}
                className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider cursor-pointer transition-colors ${
                  activeTab === 'jukebox'
                    ? 'bg-[#1a524c] border-[#78f2df] text-[#f0fffd]'
                    : 'bg-[#111f20] border-[#2e4f4b] text-[#9ec2bc] hover:text-[#e0f5f2]'
                }`}
              >
                Cổ Nhạc Quán (Tấu Khúc)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('shop')}
                className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider cursor-pointer transition-colors ${
                  activeTab === 'shop'
                    ? 'bg-[#1a524c] border-[#78f2df] text-[#f0fffd]'
                    : 'bg-[#111f20] border-[#2e4f4b] text-[#9ec2bc] hover:text-[#e0f5f2]'
                }`}
              >
                Bí Thuật &amp; Ngọc Bội
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('dialogue')}
                className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider cursor-pointer transition-colors ${
                  activeTab === 'dialogue'
                    ? 'bg-[#1a524c] border-[#78f2df] text-[#f0fffd]'
                    : 'bg-[#111f20] border-[#2e4f4b] text-[#9ec2bc] hover:text-[#e0f5f2]'
                }`}
              >
                Đàm Đạo Giai Thoại
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#9ec2bc]">Hồn Phách:</span>
              <span className="font-mono-num font-bold text-sm text-[#f5c762]">
                {inventory.honPhach}
              </span>
            </div>
          </div>

          {/* TAB 1: CỔ NHẠC (JUKEBOX) */}
          {activeTab === 'jukebox' && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#102122] border border-[#3f756e]">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7ae6d5]">
                    NHẠC NỀN ĐANG VANG
                  </div>
                  <div className="font-display font-bold text-sm text-[#f0fffd] mt-0.5">
                    {currentTrackEntry
                      ? currentTrackEntry.title
                      : 'Tự Động Theo Từng Vùng Đất (Mặc Định)'}
                  </div>
                  {currentTrackEntry && (
                    <div className="text-[11px] text-[#a7ccc6] mt-0.5">
                      {currentTrackEntry.subtitle}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  disabled={!jukeboxTrack}
                  onClick={() => onSelectTrack(null)}
                  className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                    jukeboxTrack
                      ? 'bg-[#5c3e1a] hover:bg-[#785122] border-[#e0b865] text-[#fff6e3] cursor-pointer'
                      : 'bg-[#111b1c] border-[#293d3b] text-[#5e7874] cursor-not-allowed'
                  }`}
                >
                  Trở Về Nhạc Vùng Tự Động
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {JUKEBOX_TRACKS.map((track) => {
                  const isPlaying = jukeboxTrack === track.trackId;
                  return (
                    <div
                      key={track.trackId}
                      className={`p-3 border flex items-center justify-between gap-3 transition-colors ${
                        isPlaying
                          ? 'bg-[#163634] border-[#78f2df]'
                          : 'bg-[#101c1d] border-[#2e524e] hover:border-[#4b857e]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm text-[#e8faf7] truncate">
                          {track.title}
                        </div>
                        <div className="text-[11px] text-[#9ec4be] mt-0.5 leading-snug">
                          {track.subtitle}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-[#68b8ac] mt-1">
                          Âm Hưởng: {track.mood}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectTrack(track.trackId)}
                        className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          isPlaying
                            ? 'bg-[#22665e] border-[#96fff0] text-[#ffffff]'
                            : 'bg-[#172b2b] hover:bg-[#234544] border-[#59a89d] text-[#d9f7f2]'
                        }`}
                      >
                        {isPlaying ? 'Đang Tấu' : 'Tấu Khúc'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: BÍ THUẬT & NGỌC BỘI (SHOP) */}
          {activeTab === 'shop' && (
            <div className="flex flex-col gap-3">
              {MUSICIAN_SHOP_ITEMS.map((entry) => {
                const isSpell = entry.kind === 'spell';
                const owned = isSpell
                  ? (inventory.ownedSpells ?? []).includes(entry.id as SpellId)
                  : (inventory.ownedRings ?? []).includes(entry.id as RingId);
                const canBuy = !owned && inventory.honPhach >= entry.soulCost;

                const spellDef = isSpell ? SPELL_DEFINITIONS[entry.id as SpellId] : null;
                const ringDef = !isSpell ? RING_DEFINITIONS[entry.id as RingId] : null;
                const title = spellDef ? spellDef.name : ringDef ? ringDef.name : entry.id;
                const tag = spellDef
                  ? `${spellDef.school} · Phép Thuật`
                  : 'Nhẫn & Ngọc Bội Cổ';
                const effectLine = spellDef
                  ? `Linh Lực: ${spellDef.manaCost} · Hồi: ${spellDef.cooldown}s`
                  : ringDef?.shortEffect ?? '';
                const loreText = spellDef ? spellDef.description : ringDef?.description ?? '';

                return (
                  <div
                    key={entry.id}
                    className={`p-3.5 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      owned
                        ? 'bg-[#101c1c] border-[#2e524e]'
                        : 'bg-[#132424] border-[#4f968c]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div className="p-0.5 bg-[#0a1414] border border-[#5bb8aa] shrink-0">
                        <ItemPreviewCanvas itemId={entry.id} size={58} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display font-bold text-base text-[#85f5e5]">
                            {title}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-[#173634] border border-[#4e9c91] text-[#b5fff4]">
                            {tag}
                          </span>
                        </div>
                        {effectLine && (
                          <div className="text-[11px] text-[#d6ebe7] mt-1">{effectLine}</div>
                        )}
                        <p className="text-[11px] text-[#9ebfb9] italic mt-1 leading-snug">
                          {loreText}
                        </p>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                        {owned ? 'Đã Lĩnh Hội' : `${entry.soulCost} Hồn Phách`}
                      </span>
                      {owned ? (
                        <span className="font-mono-num text-xs font-bold text-[#9ce0ad]">
                          Đã Sở Hữu
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={!canBuy}
                          onClick={() => onBuyGood(entry.id)}
                          className={`px-3.5 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                            canBuy
                              ? 'bg-[#1e5c54] hover:bg-[#2a7a70] border-[#82f0df] text-[#f0fffd] cursor-pointer'
                              : 'bg-[#111919] border-[#2b3d3b] text-[#607572] cursor-not-allowed'
                          }`}
                        >
                          Trao Đổi ({entry.soulCost})
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: ĐÀM ĐẠO GIAI THOẠI */}
          {activeTab === 'dialogue' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex flex-col gap-2">
                {dialogueEntries.map((entry, idx) => {
                  const isActive = idx === safeDialogueIndex;
                  return (
                    <button
                      key={entry.title}
                      type="button"
                      onClick={() => setSelectedDialogueIndex(idx)}
                      className={`text-left px-3 py-2.5 border text-xs font-display font-bold tracking-wide cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[#19403d] border-[#78f2df] text-[#f2fffd]'
                          : 'bg-[#101c1d] border-[#2e524e] text-[#a3c7c1] hover:border-[#4c8780]'
                      }`}
                    >
                      {entry.title}
                    </button>
                  );
                })}
              </div>
              <div className="md:col-span-2 p-4 bg-[#0e1b1c] border border-[#3e7069] flex flex-col justify-between gap-4">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#76e6d4]">
                    LỜI KỂ CỦA MẠC THANH ÂM
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#edfaf7] mt-1">
                    {activeDialogue.title}
                  </h3>
                  <p className="text-sm text-[#d4eae6] leading-relaxed mt-3 italic">
                    &ldquo;{activeDialogue.text}&rdquo;
                  </p>
                </div>
                <div className="text-[11px] text-[#7fa8a1] border-t border-[#294a45] pt-2.5">
                  Lão nhạc sư khẽ gõ nhẹ lên thanh đá ngọc, một nốt trầm ngân vang khắp gian đền.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#142624] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#46b8a8] border border-[#122624]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#46b8a8] border border-[#122624]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
