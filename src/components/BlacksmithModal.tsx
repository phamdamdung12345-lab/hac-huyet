import React, { useEffect, useState } from 'react';
import {
  ARMOR_DEFINITIONS,
  ARMOR_ORDER,
  ARMOR_UPGRADE_TIERS,
  BLACKSMITH_MAX_UPGRADE_LEVEL,
  BOSS_ASH_DEFINITIONS,
  BOSS_ASH_ORDER,
  BOSS_ASH_TRANSMUTATIONS,
  SPELL_DEFINITIONS,
  UPGRADE_MATERIAL_DEFINITIONS,
  WEAPON_DEFINITIONS,
  WEAPON_ORDER,
  WEAPON_UPGRADE_TIERS,
} from '../game/constants';
import { getItemUpgradeLevel } from '../game/rules';
import {
  ArmorId,
  BossAshId,
  InventoryState,
  SpellId,
  UpgradeMaterialId,
  WeaponId,
} from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface BlacksmithModalProps {
  inventory: InventoryState;
  onForgeWeapon: (weaponId: WeaponId) => boolean;
  onForgeArmor: (armorId: ArmorId) => boolean;
  onTransmuteBossAsh: (ashId: BossAshId, targetKind: 'weapon' | 'spell') => boolean;
  onEquipWeapon: (weaponId: WeaponId) => boolean;
  onEquipSpell: (spellId: SpellId) => boolean;
  onClose: () => void;
}

type BlacksmithTab = 'ren_trang_bi' | 'duc_tan_tro';

export const BlacksmithModal: React.FC<BlacksmithModalProps> = ({
  inventory,
  onForgeWeapon,
  onForgeArmor,
  onTransmuteBossAsh,
  onEquipWeapon,
  onEquipSpell,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<BlacksmithTab>('ren_trang_bi');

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

  const getOwnedMat = (matId: UpgradeMaterialId | null): number => {
    if (!matId) return 0;
    if (inventory.upgradeMaterials) {
      return inventory.upgradeMaterials[matId] ?? 0;
    }
    return matId === 'than_thiet' ? inventory.thanThiet : 0;
  };

  const ownedWeaponsList = WEAPON_ORDER.filter((id) =>
    (inventory.ownedWeapons ?? ['huyet_linh_dao']).includes(id),
  );
  const ownedArmorsList = ARMOR_ORDER.filter((id) => inventory.ownedArmors.includes(id));
  const ownedSpellsList =
    inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : []);
  const equippedWeaponId: WeaponId = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedSpellId: SpellId | null = inventory.equippedSpell ?? null;

  const shardCount = getOwnedMat('than_thiet');
  const largeIronCount = getOwnedMat('khoi_than_thiet_lon');

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 md:p-6 bg-[#080607]/84"
      role="dialog"
      aria-modal="true"
      aria-label="Lò Rèn Lão Tượng Thần — Đền Tản Viên"
      data-testid="blacksmith-modal"
    >
      <div className="w-full max-w-5xl flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#24160b] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
        </div>

        {/* Main Forge Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-5 py-4 md:px-7 md:py-5 max-h-[84vh] overflow-y-auto bronze-scroll">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#59432d] pb-3 mb-4">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#e6b355]">
                THÁNH ĐỊA ĐỀN TẢN VIÊN · BẾP LỬA TỨ BẤT TỬ
              </div>
              <h2 className="font-display font-bold text-xl md:text-2xl tracking-[0.1em] text-[#f7e5c6] mt-0.5">
                LÒ RÈN LÃO TƯỢNG THẦN
              </h2>
              <p className="text-xs text-[#bfa98c] mt-0.5 italic">
                &ldquo;Thần thiết chạm búa rèn mới tỉnh giấc, tàn tro yêu ma vào lò lửa mới hóa thần binh.&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#3d171a] hover:bg-[#572024] border border-[#9e733b] text-xs font-semibold text-[#f5e7d0] cursor-pointer whitespace-nowrap shrink-0"
            >
              Rời Lò Rèn [Esc]
            </button>
          </div>

          {/* Resource Ledger Bar */}
          <div className="grid grid-cols-3 gap-2.5 mb-4 p-2.5 bg-[#16100d] border border-[#59432d] text-xs">
            <div className="flex items-center justify-between px-2 border-r border-[#3d2e21]">
              <span className="text-[#bfa98c]">Hồn Phách</span>
              <span className="font-mono-num font-bold text-[#f5c762]">{inventory.honPhach}</span>
            </div>
            <div className="flex items-center justify-between px-2 border-r border-[#3d2e21]">
              <span className="text-[#bfa98c]">Mảnh Vỡ Thần Thiết</span>
              <span className="font-mono-num font-bold text-[#f0be7a]">{shardCount}</span>
            </div>
            <div className="flex items-center justify-between px-2">
              <span className="text-[#bfa98c]">Khối Thần Thiết Lớn</span>
              <span className="font-mono-num font-bold text-[#ffaa6b]">{largeIronCount}</span>
            </div>
          </div>

          {/* 2 Tabs */}
          <div
            className="flex flex-wrap gap-2 border-b border-[#473628] pb-3 mb-4"
            role="tablist"
            aria-label="Chức năng Lò Rèn"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ren_trang_bi'}
              onClick={() => setActiveTab('ren_trang_bi')}
              className={`px-4 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'ren_trang_bi'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Rèn Binh Khí &amp; Giáp (+{BLACKSMITH_MAX_UPGRADE_LEVEL})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'duc_tan_tro'}
              onClick={() => setActiveTab('duc_tan_tro')}
              className={`px-4 py-2 text-xs font-display font-bold tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'duc_tan_tro'
                  ? 'bg-[#6e1a21] border-[#e0b865] text-[#fff4db]'
                  : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#8c6943]'
              }`}
            >
              Đúc Tàn Tro Linh Hồn
            </button>
          </div>

          {/* TAB 1: RÈN BINH KHÍ & GIÁP (UP TO +6) */}
          {activeTab === 'ren_trang_bi' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Weapons Column */}
              <section className="flex flex-col gap-2.5">
                <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#e6bc70] pb-1 border-b border-[#473628]">
                  Cường Hóa Binh Khí (Tối Đa +{BLACKSMITH_MAX_UPGRADE_LEVEL})
                </h3>
                {ownedWeaponsList.map((wid) => {
                  const wdef = WEAPON_DEFINITIONS[wid];
                  const lv = getItemUpgradeLevel(inventory, wid);
                  const isMax = lv >= BLACKSMITH_MAX_UPGRADE_LEVEL;
                  const nextTier = !isMax ? WEAPON_UPGRADE_TIERS[lv + 1] : null;
                  const matOwned = nextTier ? getOwnedMat(nextTier.materialId) : 0;
                  const matDef =
                    nextTier && nextTier.materialId
                      ? UPGRADE_MATERIAL_DEFINITIONS[nextTier.materialId]
                      : null;
                  const canForge =
                    nextTier !== null &&
                    inventory.honPhach >= nextTier.soulCost &&
                    (nextTier.materialCost === 0 || matOwned >= nextTier.materialCost);

                  return (
                    <div
                      key={wid}
                      className="p-3 bg-[#18120f] border border-[#634832] flex items-center gap-3"
                    >
                      <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                        <ItemPreviewCanvas itemId={wid} size={52} itemLevel={lv} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display font-bold text-sm truncate"
                            style={{ color: wdef.accent }}
                          >
                            {wdef.name}
                            {lv > 0 ? ` +${lv}` : ''}
                          </span>
                          {equippedWeaponId === wid && (
                            <span className="font-mono-num text-[10px] font-bold text-[#9ce0ad] shrink-0">
                              Đang Cầm
                            </span>
                          )}
                        </div>
                        {nextTier ? (
                          <div className="text-[11px] text-[#cbb89e] mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                            <span className="font-mono-num text-[#f5c762]">
                              {nextTier.soulCost} Hồn
                            </span>
                            {matDef && nextTier.materialCost > 0 && (
                              <span
                                className={`font-mono-num ${
                                  matOwned >= nextTier.materialCost
                                    ? 'text-[#f0be7a]'
                                    : 'text-[#ff8a8a]'
                                }`}
                              >
                                {matDef.name}: {matOwned}/{nextTier.materialCost}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] text-[#9ce0ad] mt-1">
                            Đã đạt đỉnh phong lò rèn Hồi II (+{BLACKSMITH_MAX_UPGRADE_LEVEL})
                          </div>
                        )}
                      </div>
                      <div className="shrink-0">
                        {nextTier ? (
                          <button
                            type="button"
                            disabled={!canForge}
                            onClick={() => onForgeWeapon(wid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                              canForge
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Cường Hóa +{lv + 1}
                          </button>
                        ) : (
                          <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                            Tối Đa
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Armors Column */}
              <section className="flex flex-col gap-2.5">
                <h3 className="font-display font-bold text-xs tracking-[0.16em] uppercase text-[#e6bc70] pb-1 border-b border-[#473628]">
                  Cường Hóa Giáp Trụ (Tối Đa +{BLACKSMITH_MAX_UPGRADE_LEVEL})
                </h3>
                {ownedArmorsList.map((aid) => {
                  const adef = ARMOR_DEFINITIONS[aid];
                  const lv = getItemUpgradeLevel(inventory, aid);
                  const isMax = lv >= BLACKSMITH_MAX_UPGRADE_LEVEL;
                  const nextTier = !isMax ? ARMOR_UPGRADE_TIERS[lv + 1] : null;
                  const matOwned = nextTier ? getOwnedMat(nextTier.materialId) : 0;
                  const matDef =
                    nextTier && nextTier.materialId
                      ? UPGRADE_MATERIAL_DEFINITIONS[nextTier.materialId]
                      : null;
                  const canForge =
                    nextTier !== null &&
                    inventory.honPhach >= nextTier.soulCost &&
                    (nextTier.materialCost === 0 || matOwned >= nextTier.materialCost);

                  return (
                    <div
                      key={aid}
                      className="p-3 bg-[#18120f] border border-[#634832] flex items-center gap-3"
                    >
                      <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                        <ItemPreviewCanvas itemId={aid} size={52} itemLevel={lv} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-[#f2e2c9] truncate">
                            {adef.name}
                            {lv > 0 ? ` +${lv}` : ''}
                          </span>
                          {inventory.equippedArmor === aid && (
                            <span className="font-mono-num text-[10px] font-bold text-[#9ce0ad] shrink-0">
                              Đang Mặc
                            </span>
                          )}
                        </div>
                        {nextTier ? (
                          <div className="text-[11px] text-[#cbb89e] mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                            <span className="font-mono-num text-[#f5c762]">
                              {nextTier.soulCost} Hồn
                            </span>
                            {matDef && nextTier.materialCost > 0 && (
                              <span
                                className={`font-mono-num ${
                                  matOwned >= nextTier.materialCost
                                    ? 'text-[#f0be7a]'
                                    : 'text-[#ff8a8a]'
                                }`}
                              >
                                {matDef.name}: {matOwned}/{nextTier.materialCost}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] text-[#9ce0ad] mt-1">
                            Đã đạt đỉnh phong lò rèn Hồi II (+{BLACKSMITH_MAX_UPGRADE_LEVEL})
                          </div>
                        )}
                      </div>
                      <div className="shrink-0">
                        {nextTier ? (
                          <button
                            type="button"
                            disabled={!canForge}
                            onClick={() => onForgeArmor(aid)}
                            className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap transition-colors ${
                              canForge
                                ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                            }`}
                          >
                            Cường Hóa +{lv + 1}
                          </button>
                        ) : (
                          <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                            Tối Đa
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            </div>
          )}

          {/* TAB 2: ĐÚC TÀN TRO LINH HỒN TRÙM */}
          {activeTab === 'duc_tan_tro' && (
            <div className="flex flex-col gap-3.5">
              <p className="text-xs text-[#cbb89e] leading-relaxed">
                Đưa <strong className="text-[#f5c762]">Tàn Tro Linh Hồn Trùm</strong> từ Hồi I vào lò
                bát quái của Lão Tượng Thần để rèn thành <strong className="text-[#ff9c9c]">Thần Binh</strong>{' '}
                hoặc luyện hóa thành <strong className="text-[#ffaa5c]">Bí Thuật Trấn Áp</strong>.
              </p>

              {BOSS_ASH_ORDER.map((ashKey) => {
                const recipe = BOSS_ASH_TRANSMUTATIONS[ashKey];
                const ashDef = BOSS_ASH_DEFINITIONS[recipe.ashId];
                const ashOwned = inventory.bossAshes?.[recipe.ashId] ?? 0;
                const wdef = WEAPON_DEFINITIONS[recipe.weaponId];
                const sdef = SPELL_DEFINITIONS[recipe.spellId];
                const ownsWeapon = ownedWeaponsList.includes(recipe.weaponId);
                const ownsSpell = ownedSpellsList.includes(recipe.spellId);
                const canAffordAshAndSouls = ashOwned > 0 && inventory.honPhach >= recipe.soulCost;

                return (
                  <div
                    key={recipe.ashId}
                    className="p-3.5 bg-[#16100e] border border-[#6e5234] flex flex-col gap-3"
                  >
                    {/* Ash Header */}
                    <div className="flex items-center justify-between gap-3 border-b border-[#3d2d20] pb-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-0.5 bg-[#100b0a] border border-[#9e733b] shrink-0">
                          <ItemPreviewCanvas itemId={recipe.ashId} size={48} />
                        </div>
                        <div className="min-w-0">
                          <div
                            className="font-display font-bold text-sm truncate"
                            style={{ color: ashDef.flameColor }}
                          >
                            {ashDef.name}
                          </div>
                          <div className="text-[11px] text-[#bfa98c] truncate">
                            Di vật của {ashDef.bossName} · {ashDef.flameLabel}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`font-mono-num text-xs font-bold ${
                            ashOwned > 0 ? 'text-[#9ce0ad]' : 'text-[#8c7a69]'
                          }`}
                        >
                          Tàn Tro: x{ashOwned}
                        </div>
                        <div className="font-mono-num text-[11px] text-[#f5c762]">
                          Lệ phí: {recipe.soulCost} Hồn Phách
                        </div>
                      </div>
                    </div>

                    {/* Side-by-side Weapon vs Spell Choices */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Weapon Option */}
                      <div className="p-3 bg-[#1d1411] border border-[#59402e] flex flex-col justify-between gap-2.5">
                        <div className="flex items-start gap-3">
                          <div className="p-0.5 bg-[#120c0b] border border-[#8f6835] shrink-0">
                            <ItemPreviewCanvas
                              itemId={recipe.weaponId}
                              size={52}
                              itemLevel={getItemUpgradeLevel(inventory, recipe.weaponId)}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[10px] uppercase tracking-[0.14em] text-[#c7a46b]">
                              Binh Khí · {wdef.weaponClass}
                            </div>
                            <div
                              className="font-display font-bold text-sm mt-0.5"
                              style={{ color: wdef.accent }}
                            >
                              {wdef.name}
                            </div>
                            <p className="text-[11px] text-[#d6c2ab] mt-1 leading-snug">
                              {wdef.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                          <p className="text-[11px] text-[#b09d86] italic truncate flex-1">
                            {wdef.lore}
                          </p>
                          {ownsWeapon ? (
                            equippedWeaponId === recipe.weaponId ? (
                              <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                                Đang Trang Bị
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onEquipWeapon(recipe.weaponId)}
                                className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                              >
                                Trang Bị
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              disabled={!canAffordAshAndSouls}
                              onClick={() => onTransmuteBossAsh(recipe.ashId, 'weapon')}
                              className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                                canAffordAshAndSouls
                                  ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                  : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                              }`}
                            >
                              Đúc Binh Khí
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Spell Option */}
                      <div className="p-3 bg-[#1d1411] border border-[#59402e] flex flex-col justify-between gap-2.5">
                        <div className="flex items-start gap-3">
                          <div className="p-0.5 bg-[#120c0b] border border-[#8f6835] shrink-0">
                            <ItemPreviewCanvas itemId={recipe.spellId} size={52} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[10px] uppercase tracking-[0.14em] text-[#c7a46b]">
                              Phép Thuật · {sdef.school}
                            </div>
                            <div
                              className="font-display font-bold text-sm mt-0.5"
                              style={{ color: sdef.accent }}
                            >
                              {sdef.name}
                            </div>
                            <p className="text-[11px] text-[#d6c2ab] mt-1 leading-snug">
                              {sdef.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#3b2c20]">
                          <p className="text-[11px] text-[#b09d86] italic truncate flex-1">
                            {sdef.lore}
                          </p>
                          {ownsSpell ? (
                            equippedSpellId === recipe.spellId ? (
                              <span className="font-mono-num text-xs font-bold text-[#9ce0ad] shrink-0">
                                Đang Trang Bị
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onEquipSpell(recipe.spellId)}
                                className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] cursor-pointer shrink-0"
                              >
                                Trang Bị
                              </button>
                            )
                          ) : (
                            <button
                              type="button"
                              disabled={!canAffordAshAndSouls}
                              onClick={() => onTransmuteBossAsh(recipe.ashId, 'spell')}
                              className={`px-3 py-1.5 border text-xs font-display font-bold tracking-wider whitespace-nowrap shrink-0 ${
                                canAffordAshAndSouls
                                  ? 'bg-[#7a161e] hover:bg-[#991c26] border-[#e0b865] text-[#fff4db] cursor-pointer'
                                  : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                              }`}
                            >
                              Luyện Phép Thuật
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#24160b] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
